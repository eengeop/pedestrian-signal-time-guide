import { readFile, writeFile } from "node:fs/promises";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { createHash } from "node:crypto";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { koreaDate } from "../worker/guide.js";
import { parseSeoulSignal } from "../worker/signal-response.js";

export const REVIEW_STOP = 800;
export function reviewedRefreshIds(review, checks, attempts, day, now = Date.now()) {
  return [...new Set(review.intersections.filter(it => it.status === "approved").map(it => it.intersectionId))]
    .filter(id => !attempts[day + ":" + id] && (!checks.has(id) || now - Date.parse(checks.get(id).checkedAt) > 86400000));
}
// Reservations are conservative: an interrupted block is not refunded.
export async function runChecks(ids, { reserve, check, saveAttempt, saveResult, day, progress = () => {} }) {
  const initialDay = day(); let done = 0;
  const unique = [...new Set(ids)];
  if (unique.some(id => !/^\d{1,5}$/.test(id))) throw Error("잘못된 교차로 ID입니다.");
  while (done < unique.length) {
    if (day() !== initialDay) return { done, reason: "day-changed" };
    let size = Math.min(20, unique.length - done), used = await reserve(size);
    if (used == null && size > 1) { size = 1; used = await reserve(1); }
    if (used == null) return { done, reason: "quota" };
    if (!Number.isInteger(used) || used < size || used > REVIEW_STOP) throw Error("호출량 예약 결과 오류");
    for (let offset = 0; offset < size; offset++) {
      if (day() !== initialDay) return { done, reason: "day-changed" };
      const id = unique[done], quotaUsed = used - size + offset + 1;
      await saveAttempt(id); // Survives interruption: never automatically retry this ID.
      const result = await check(id);
      await saveResult(id, { ...result, quotaDay: initialDay, quotaUsed, quotaBlockEnd: used, upstreamCalls: 1 });
      done++; progress({ done, intersectionId: id, quotaBlockEnd: used });
    }
  }
  return { done, reason: "finished" };
}

async function main() {
  const [planPath, keyPath, mode] = process.argv.slice(2);
  const refresh = process.argv.includes("--refresh-reviewed");
  if (!planPath) throw Error("사용법: node scripts/check-seoul-coverage.mjs <계획.json> [키파일 --execute]");
  const plan = JSON.parse(await readFile(planPath, "utf8"));
  const checks = new Map();
  if (refresh) for (const entry of plan.intersections.filter(it => it.status === "approved")) {
    if(!/^\d{1,5}$/.test(entry.intersectionId||""))throw Error("잘못된 교차로 ID입니다.");
    try { checks.set(entry.intersectionId, JSON.parse(await readFile(resolve("data-work", "signal-"+entry.intersectionId+".json"),"utf8"))); }
    catch(error) { if(error.code !== "ENOENT") throw Error("기존 관측을 읽지 못해 재확인을 중단합니다."); }
  }
  const ids = refresh ? reviewedRefreshIds(plan,checks,{},koreaDate()) : plan.intersections.filter(it => !it.checkedAt).map(it => it.intersectionId);
  if (mode !== "--execute") { console.log(JSON.stringify({ mode: "dry-run", pending: new Set(ids).size, stopAt: REVIEW_STOP })); return; }
  if (!keyPath) throw Error("키 파일 경로가 필요합니다.");
  const key = (await readFile(keyPath, "utf8")).replace(/^\uFEFF/, "").trim();
  if (!key || key.length > 512 || /\s/.test(key)) throw Error("키 파일 형식 오류. 값은 출력하지 않습니다.");
  const journalPath = resolve(refresh ? "data-work/seoul-reviewed-refresh-attempts.json" : "data-work/seoul-check-attempts.json");
  let attempts = {};
  try { attempts = JSON.parse(await readFile(journalPath, "utf8")); }
  catch (error) { if (error.code !== "ENOENT") throw Error("시도 기록을 읽지 못해 실행을 중단합니다."); }
  const pending = ids.filter(id => !attempts[refresh ? koreaDate()+":"+id : id]);
  console.log(JSON.stringify({ pending: pending.length, skippedAttempts: ids.length - pending.length, stopAt: REVIEW_STOP }));
  const run = promisify(execFile);
  const reserve = async size => {
    const sql = `INSERT INTO provider_daily_calls (provider, day, used) VALUES ('seoul', '${koreaDate()}', ${size}) ON CONFLICT(provider, day) DO UPDATE SET used = used + ${size} WHERE used + ${size} <= ${REVIEW_STOP} RETURNING used`;
    try {
      const { stdout } = await run(process.execPath, ["node_modules/wrangler/bin/wrangler.js", "d1", "execute", "pedestrian-signal-time-guide", "--remote", "--json", "--command", sql], { maxBuffer: 1048576 });
      const parsed = JSON.parse(stdout);
      if (!Array.isArray(parsed) || parsed.length !== 1 || parsed[0].success !== true || !Array.isArray(parsed[0].results)) throw Error();
      return parsed[0].results[0]?.used ?? null;
    } catch { throw Error("운영 호출량 예약 실패. 일괄 검수를 중단합니다."); }
  };
  const check = async intersectionId => {
    const endpoint = new URL("https://t-data.seoul.go.kr/apig/apiman-gateway/tapi/v2xSignalPhaseTimingFusionCurrentInfo/1.0");
    endpoint.search = new URLSearchParams({ apikey: key, itstId: intersectionId, type: "json", pageNo: "1", numOfRows: "1" });
    let payload;
    try {
      const response = await fetch(endpoint, { signal: AbortSignal.timeout(8000), headers: { accept: "application/json" } });
      if (!response.ok) throw Error();
      payload = await response.json();
    } catch { throw Error("서울 API 요청 실패. 재시도 없이 중단하며 시도 기록을 유지합니다."); }
    const now = Date.now(), directions = {};
    for (const signalDirection of ["nt", "ne", "et", "se", "st", "sw", "wt", "nw"]) {
      try { directions[signalDirection] = { available: true, ...parseSeoulSignal(payload, { intersectionId, signalDirection }, now) }; }
      catch (error) { directions[signalDirection] = { available: false, reason: error.message }; }
    }
    return { intersectionId, checkedAt: new Date(now).toISOString(), httpStatus: 200,
      payloadSha256: createHash("sha256").update(JSON.stringify(payload)).digest("hex"), directions };
  };
  const result = await runChecks(pending, { reserve, check, day: () => koreaDate(),
    saveAttempt: async id => { attempts[refresh ? koreaDate()+":"+id : id] = new Date().toISOString(); await writeFile(journalPath, JSON.stringify(attempts, null, 2) + "\n"); },
    saveResult: (id, result) => writeFile(resolve("data-work", `signal-${id}.json`), JSON.stringify(result, null, 2) + "\n"),
    progress: result => { if (result.done % 20 === 0) console.log(JSON.stringify(result)); } });
  console.log(JSON.stringify(result));
}
if (process.argv[1] && pathToFileURL(resolve(process.argv[1])).href === import.meta.url) await main();
