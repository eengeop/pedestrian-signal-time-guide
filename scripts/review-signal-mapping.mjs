import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { reviewReasons } from "./map-signal-directions.mjs";
import { mapClient } from "../worker/map-client.js";
const path = process.argv[2];
if (!path) throw Error("사용법: node scripts/review-signal-mapping.mjs <매핑.json> [카카오JavaScript키파일]");
const key = (process.argv[3] ? await readFile(process.argv[3], "utf8") : process.env.KAKAO_MAP_JS_KEY || "").trim();
if (key && !/^[a-f0-9]{32}$/i.test(key)) throw Error("카카오 JavaScript 키 형식을 확인하세요. 키만 들어 있는 파일이 필요합니다.");
const report = JSON.parse(await readFile(path, "utf8"));
if (!report.mappingSources || !report.candidates?.every(c => c.mapping)) throw Error("방향 매핑 결과 파일이 필요합니다.");
const html = await readFile(new URL("./mapping-review.html", import.meta.url));
const body = JSON.stringify({ ...report, reviewReasons });
const server = createServer((req, res) => {
  res.setHeader("Cache-Control", "no-store");
  res.setHeader("X-Content-Type-Options", "nosniff");
  // Fixed resources only; no arbitrary file paths and no upstream signal requests.
  const resources = {"/": ["text/html",html],"/report": ["application/json",body],"/config": ["application/json",JSON.stringify({kakaoMapJsKey:key || null})],"/map.js": ["text/javascript",mapClient]};
  if (req.method !== "GET" || !Object.hasOwn(resources, req.url)) { res.writeHead(404).end(); return; }
  res.setHeader("Content-Type", resources[req.url][0] + "; charset=utf-8");
  res.end(resources[req.url][1]);
});
server.listen(4174, "127.0.0.1", () => console.log("매핑 검토 지도: http://127.0.0.1:4174 (신호 API 호출 없음)"));
