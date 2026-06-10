const API_URL = process.env.API_URL || "http://4.224.186.213/evaluation-service/notifications";
const TOKEN = process.env.AUTH_TOKEN || "";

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
  { ID: "22334455-6677-4889-9900-112233445566", Type: "Result", Message: "quiz-1", Timestamp: "2026-04-22 17:48:30" },
  { ID: "99887766-5544-4332-2110-998877665544", Type: "Event", Message: "seminar", Timestamp: "2026-04-22 17:48:18" },
  { ID: "aabb1122-3344-4556-6778-8990aabb1122", Type: "Placement", Message: "Amazon hiring", Timestamp: "2026-04-22 17:48:06" },
  { ID: "ccdd3344-5566-4778-8990-aabbccddeeff", Type: "Result", Message: "assignment-review", Timestamp: "2026-04-22 17:47:54" },
  { ID: "eeff5566-7788-4990-0011-223344556677", Type: "Event", Message: "workshop", Timestamp: "2026-04-22 17:47:42" },
];

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const page = parseInt(searchParams.get("page") || "1");
  const limit = parseInt(searchParams.get("limit") || "10");
  const type = searchParams.get("notification_type") || "";

  // Try real API first
  try {
    if (TOKEN && TOKEN !== "YOUR_TOKEN_HERE") {
      const url = new URL(API_URL);
      url.searchParams.set("page", page);
      url.searchParams.set("limit", limit);
      if (type) url.searchParams.set("notification_type", type);
      const res = await fetch(url, { headers: { Authorization: `Bearer ${TOKEN}` }, cache: "no-store" });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return Response.json(await res.json());
    }
    throw new Error("No token configured");
  } catch {
    // Fallback: filter + paginate sample data
    let data = [...SAMPLE];
    if (type) data = data.filter((n) => n.Type === type);
    const total = data.length;
    const sliced = data.slice((page - 1) * limit, page * limit);
    return Response.json({ notifications: sliced, total, page, limit });
  }
}
