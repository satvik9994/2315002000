"use client";
import { useState, useEffect } from "react";
import Link from "next/link";

export default function Home() {
  const [notifs, setNotifs] = useState([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [type, setType] = useState("");
  const [read, setRead] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try { setRead(JSON.parse(localStorage.getItem("read") || "{}")); } catch {}
  }, []);

  useEffect(() => {
    setLoading(true);
    let url = `/api/notifications?page=${page}&limit=10`;
    if (type) url += `&notification_type=${type}`;
    fetch(url).then(r => r.json()).then(d => {
      setNotifs(d.notifications || []);
      setTotal(d.total || 0);
      setLoading(false);
    });
  }, [page, type]);

  function mark(id) {
    const r = { ...read, [id]: true };
    setRead(r);
    localStorage.setItem("read", JSON.stringify(r));
  }

  return (
    <>
      <div className="nav">
        <h1>Campus Notifications</h1>
        <div>
          <Link href="/">All</Link>
          <Link href="/priority">Priority</Link>
        </div>
      </div>
      <div className="box">
        <h2>All Notifications</h2>
        <select value={type} onChange={e => { setType(e.target.value); setPage(1); }}>
          <option value="">All</option>
          <option value="Placement">Placement</option>
          <option value="Result">Result</option>
          <option value="Event">Event</option>
        </select>

        {loading ? <div className="msg">Loading...</div> :
         notifs.length === 0 ? <div className="msg">No notifications</div> :
         notifs.map(n => (
          <div key={n.ID} className={`card ${read[n.ID] ? "read" : ""}`} onClick={() => mark(n.ID)}>
            <span className={`dot ${read[n.ID] ? "hide" : ""}`}></span>
            <span className={`tag tag-${n.Type}`}>{n.Type}</span>
            {n.Message}
            <div className="time">{n.Timestamp}</div>
          </div>
        ))}

        {!loading && notifs.length > 0 && (
          <div className="pages">
            <button disabled={page <= 1} onClick={() => setPage(page - 1)}>Prev</button>
            <span> {page} / {Math.ceil(total / 10)} </span>
            <button disabled={page >= Math.ceil(total / 10)} onClick={() => setPage(page + 1)}>Next</button>
          </div>
        )}
      </div>
    </>
  );
}
