import { sameOrigin } from "./auth.js";

// et 방향 매핑은 2026-12-01 사용자 육안 확인 보고로 검증 완료(#16). 별도 기록 자료는 없으며 좌표는 지도 표시용 위치다.
export const crosswalks = Object.freeze([
  Object.freeze({ id: "mega", name: "메가MGC커피 먹골중앙점 앞", latitude: 37.6096353, longitude: 127.0779762, provider: "seoul", intersectionId: "20883", direction: "시범 조회 방향", signalDirection: "et", verified: true }),
]);
const byId = new Map(crosswalks.map(crosswalk => [crosswalk.id, crosswalk]));
const json = (body, status = 200) => Response.json(body, { status, headers: { "cache-control": "no-store" } });

export function inBounds(crosswalk, bounds) {
  return crosswalk.latitude >= bounds[0] && crosswalk.latitude <= bounds[2]
    && crosswalk.longitude >= bounds[1] && crosswalk.longitude <= bounds[3];
}

export async function handleCrosswalks(request) {
  if (request.method !== "GET") return json({ error: "허용되지 않은 요청입니다." }, 405);
  const raw = new URL(request.url).searchParams.get("bbox");
  const bounds = raw?.split(",").map(Number);
  if (!bounds || bounds.length !== 4 || bounds.some(v => !Number.isFinite(v))
    || bounds[0] < -90 || bounds[2] > 90 || bounds[1] < -180 || bounds[3] > 180
    || bounds[0] > bounds[2] || bounds[1] > bounds[3]
    || bounds[2] - bounds[0] > 2 || bounds[3] - bounds[1] > 2) {
    return json({ error: "지도 범위를 확인해 주세요." }, 400);
  }
  return json({ crosswalks: crosswalks.filter(item => item.verified && inBounds(item, bounds)) });
}

export async function handleSavedCrosswalks(request, db, user) {
  if (request.method === "GET") {
    const rows = await db.prepare("SELECT crosswalk_id FROM saved_crosswalks WHERE user_id = ? ORDER BY created_at, crosswalk_id")
      .bind(user.id).all();
    return json({ crosswalks: rows.results.map(row => byId.get(row.crosswalk_id)).filter(item => item?.verified) });
  }
  if (request.method !== "POST" && request.method !== "DELETE") return json({ error: "허용되지 않은 요청입니다." }, 405);
  if (!sameOrigin(request)) return json({ error: "요청 출처를 확인할 수 없습니다." }, 403);
  let body;
  try { body = await request.json(); } catch { return json({ error: "요청 내용을 확인해 주세요." }, 400); }
  if (!body || typeof body.id !== "string" || !byId.get(body.id)?.verified) return json({ error: "지원하지 않는 횡단보도입니다." }, 400);
  if (request.method === "POST") {
    await db.prepare("INSERT OR IGNORE INTO saved_crosswalks (user_id, crosswalk_id, created_at) VALUES (?, ?, ?)")
      .bind(user.id, body.id, Date.now()).run();
  } else {
    await db.prepare("DELETE FROM saved_crosswalks WHERE user_id = ? AND crosswalk_id = ?")
      .bind(user.id, body.id).run();
  }
  return json({ id: body.id, saved: request.method === "POST" });
}
