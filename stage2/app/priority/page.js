"use client";
import { useState, useEffect } from "react";
import Link from "next/link";

const W = { Placement: 3, Result: 2, Event: 1 };

export default function Priority() {
  const [all, setAll] = useState([]);
  const [topN, setTopN] = useState(10);
  const [type, setType] = useState("");
  const [read, setRead] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try { setRead(JSON.parse(localStorage.getItem("read") || "{}")); } catch {}
  }, []);

  useEffect(() => {
    setLoading(true);
    let url = `/api/notifications?page=1&limit=200`;
    if (type) url += `&notification_type=${type}`;
    fetch(url).then(r => r.json()).then(d => {
      setAll(d.notifications || []);
      setLoading(false);
    });
  }, [type]);

  function mark(id) {
    const r = { ...read, [id]: true };
    setRead(r);
    localStorage.setItem("read", JSON.stringify(r));
  }

  // sort by weight then time
  const sorted = [...all]
    .sort((a, b) => {
      const d = (W[b.Type] || 0) - (W[a.Type] || 0);
      return d !== 0 ? d : new Date(b.Timestamp) - new Date(a.Timestamp);
    })
    .slice(0, topN);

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
        <h2>Priority Inbox</h2>
        <select value={type} onChange={e => setType(e.target.value)}>
          <option value="">All</option>
          <option value="Placement">Placement</option>
          <option value="Result">Result</option>
          <option value="Event">Event</option>
        </select>
        <input type="number" min="1" max="50" value={topN}
          onChange={e => setTopN(Math.max(1, parseInt(e.target.value) || 10))} />
        <span style={{ fontSize: 12, color: "#666" }}>show top {topN}</span>

        {loading ? <div className="msg">Loading...</div> :
         sorted.length === 0 ? <div className="msg">No notifications</div> :
         sorted.map((n, i) => (
          <div key={n.ID} className={`card ${read[n.ID] ? "read" : ""}`} onClick={() => mark(n.ID)}>
            <span className="rank">#{i + 1}</span>
            <span className={`dot ${read[n.ID] ? "hide" : ""}`}></span>
            <span className={`tag tag-${n.Type}`}>{n.Type}</span>
            {n.Message}
            <div className="time">{n.Timestamp}</div>
          </div>
        ))}
      </div>
    </>
  );
}
