// Stage 1: Top 10 Priority Notifications
const log = require("./logger");

const API_URL = "http://4.224.186.213/evaluation-service/notifications";
const AUTH_TOKEN = process.env.AUTH_TOKEN || "YOUR_TOKEN_HERE";
const WEIGHT = { Placement: 3, Result: 2, Event: 1 };

const SAMPLE = [
  { ID: "d146095a-0d86-4a34-9e69-3900a14576bc", Type: "Result", Message: "mid-sem", Timestamp: "2026-04-22 17:51:30" },
  { ID: "b283218f-ea5a-4b7c-93a9-1f2f240d64b0", Type: "Placement", Message: "CSX Corporation hiring", Timestamp: "2026-04-22 17:51:18" },
  { ID: "81589ada-0ad3-4f77-9554-f52fb558e09d", Type: "Event", Message: "farewell", Timestamp: "2026-04-22 17:51:06" },
  { ID: "0005513a-142b-4bbc-8678-eefec65e1ede", Type: "Result", Message: "mid-sem", Timestamp: "2026-04-22 17:50:54" },
  { ID: "ea836726-c25e-4f21-a72f-544a6af8a37f", Type: "Result", Message: "project-review", Timestamp: "2026-04-22 17:50:42" },
  { ID: "003cb427-8fc6-47f7-bb00-be228f6b0d2c", Type: "Result", Message: "external", Timestamp: "2026-04-22 17:50:30" },
  { ID: "e5c4ff20-31bf-4d40-8f02-72fda59e8918", Type: "Result", Message: "project-review", Timestamp: "2026-04-22 17:50:18" },
  { ID: "1cfce5ee-ad37-4894-8946-d707627176a5", Type: "Event", Message: "tech-fest", Timestamp: "2026-04-22 17:50:06" },
  { ID: "cf2885a6-45ac-4ba0-b548-6e9e9d4c52c8", Type: "Result", Message: "project-review", Timestamp: "2026-04-22 17:49:54" },
  { ID: "8a7412bd-6065-4d09-8501-a37f11cc848b", Type: "Placement", Message: "Advanced Micro Devices Inc. hiring", Timestamp: "2026-04-22 17:49:42" },
  { ID: "f1a2b3c4-d5e6-4f70-8901-abcdef123456", Type: "Event", Message: "annual-day", Timestamp: "2026-04-22 17:49:30" },
  { ID: "a9b8c7d6-e5f4-4321-0987-fedcba654321", Type: "Placement", Message: "Google LLC hiring", Timestamp: "2026-04-22 17:49:18" },
  { ID: "11223344-5566-4778-8990-aabbccddeeff", Type: "Result", Message: "end-sem", Timestamp: "2026-04-22 17:49:06" },
  { ID: "ffeeddcc-bbaa-4998-8776-665544332211", Type: "Event", Message: "hackathon", Timestamp: "2026-04-22 17:48:54" },
  { ID: "abcdef12-3456-4789-abcd-ef1234567890", Type: "Placement", Message: "Microsoft hiring", Timestamp: "2026-04-22 17:48:42" },
];

async function fetchNotifications() {
  try {
    log.info("Fetching notifications from API...");
    const res = await fetch(API_URL, { headers: { Authorization: `Bearer ${AUTH_TOKEN}` } });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    log.info(`Fetched ${data.notifications.length} notifications from API`);
    return data.notifications;
  } catch (e) {
    log.warn(`API failed: ${e.message} — using sample data`);
    return SAMPLE;
  }
}

function getTop10(notifications) {
  log.info("Sorting by priority (Placement > Result > Event) then recency...");
  return [...notifications]
    .sort((a, b) => {
      const w = (WEIGHT[b.Type] || 0) - (WEIGHT[a.Type] || 0);
      return w !== 0 ? w : new Date(b.Timestamp) - new Date(a.Timestamp);
    })
    .slice(0, 10);
}

(async () => {
  const all = await fetchNotifications();
  const top10 = getTop10(all);
  log.info("\n===== TOP 10 PRIORITY NOTIFICATIONS =====\n");
  top10.forEach((n, i) => log.info(`${i + 1}. [${n.Type}] ${n.Message} — ${n.Timestamp}`));
  log.info(`\nTotal processed: ${all.length}`);
})();
