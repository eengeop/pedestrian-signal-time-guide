// Operator-triggered, one intersection per invocation. Never imported by the app.
import { readFile, writeFile, mkdir } from "node:fs/promises";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { createHash } from "node:crypto";
import { resolve, dirname } from "node:path";
import { koreaDate } from "../worker/guide.js";
import { SEOUL_DAILY_STOP } from "../worker/quota.js";
import { parseSeoulSignal } from "../worker/signal-response.js";

const [intersectionId, keyPath, outputPath] = process.argv.slice(2);
if (!/^\d{1,5}$/.test(intersectionId || "") || !keyPath || !outputPath) throw Error("사용법: node scripts/check-catalog-signal.mjs <교차로ID> <키파일> <data-work/결과.json>");
const output = resolve(outputPath), dataRoot = resolve("data-work");
if (!output.startsWith(dataRoot + "/") && !output.startsWith(dataRoot + "\\")) throw Error("검토 결과는 Git 제외 data-work 폴더에 저장하세요.");
if (output === resolve(keyPath)) throw Error("키 파일을 덮어쓸 수 없습니다.");
const key = (await readFile(keyPath, "utf8")).replace(/^\uFEFF/, "").trim();
if (!key || key.length > 512 || /\s/.test(key)) throw Error("키 파일 형식을 확인하세요. 값은 출력하지 않습니다.");
// Use the exact production quota table, timezone and atomic reservation condition.
const day = koreaDate(Date.now());
const sql = `INSERT INTO provider_daily_calls (provider, day, used) VALUES ('seoul', '${day}', 1) ON CONFLICT(provider, day) DO UPDATE SET used = used + 1 WHERE used < ${SEOUL_DAILY_STOP} RETURNING used`;
let reservation;
try {
  const { stdout } = await promisify(execFile)(process.execPath, ["node_modules/wrangler/bin/wrangler.js", "d1", "execute", "pedestrian-signal-time-guide", "--remote", "--json", "--command", sql], { maxBuffer: 1024 * 1024 });
  const result = JSON.parse(stdout);
  if (!Array.isArray(result) || result.length !== 1 || result[0].success !== true || !Array.isArray(result[0].results)) throw Error();
  reservation = result[0].results[0]?.used;
} catch { throw Error("운영 호출량 예약 실패. 상위 신호 API를 호출하지 않았습니다."); }
if (!Number.isInteger(reservation) || reservation < 1 || reservation > SEOUL_DAILY_STOP) throw Error("오늘의 조회 한도 도달 또는 예약 결과 오류. 상위 API를 호출하지 않았습니다.");
const endpoint = new URL("https://t-data.seoul.go.kr/apig/apiman-gateway/tapi/v2xSignalPhaseTimingFusionCurrentInfo/1.0");
endpoint.search = new URLSearchParams({ apikey: key, itstId: intersectionId, type: "json", pageNo: "1", numOfRows: "1" });
let payload, status;
try {
  const response = await fetch(endpoint, { signal: AbortSignal.timeout(8000), headers: { accept: "application/json" } });
  status = response.status;
  if (!response.ok) throw Error();
  payload = await response.json();
} catch { throw Error("서울시 수동 조회 실패. 호출량 1회는 예약됐으며 자동 재시도하지 않습니다."); }
const now = Date.now(), directions = {};
for (const signalDirection of ["nt", "ne", "et", "se", "st", "sw", "wt", "nw"]) {
  try { directions[signalDirection] = { available: true, ...parseSeoulSignal(payload, { intersectionId, signalDirection }, now) }; }
  catch (error) { directions[signalDirection] = { available: false, reason: error.message }; }
}
const report = { intersectionId, checkedAt: new Date(now).toISOString(), quotaDay: day, quotaUsed: reservation, upstreamCalls: 1,
  httpStatus: status, payloadSha256: createHash("sha256").update(JSON.stringify(payload)).digest("hex"), directions };
await mkdir(dirname(output), { recursive: true });
await writeFile(output, JSON.stringify(report, null, 2) + "\n");
console.log(JSON.stringify(report, null, 2));
