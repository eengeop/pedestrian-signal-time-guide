import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { reviewReasons } from "./map-signal-directions.mjs";
const path = process.argv[2];
if (!path) throw Error("사용법: node scripts/review-signal-mapping.mjs <매핑.json>");
const report = JSON.parse(await readFile(path, "utf8"));
if (!report.mappingSources || !report.candidates?.every(c => c.mapping)) throw Error("방향 매핑 결과 파일이 필요합니다.");
const html = await readFile(new URL("./mapping-review.html", import.meta.url));
const body = JSON.stringify({ ...report, reviewReasons });
const server = createServer((req, res) => {
  res.setHeader("Cache-Control", "no-store");
  res.setHeader("X-Content-Type-Options", "nosniff");
  // Fixed resources only; no arbitrary file paths and no upstream signal requests.
  if (req.method !== "GET" || !["/", "/report"].includes(req.url)) { res.writeHead(404).end(); return; }
  res.setHeader("Content-Type", req.url === "/" ? "text/html; charset=utf-8" : "application/json; charset=utf-8");
  res.end(req.url === "/" ? html : body);
});
server.listen(4174, "127.0.0.1", () => console.log("매핑 검토 지도: http://127.0.0.1:4174 (신호 API 호출 없음)"));
