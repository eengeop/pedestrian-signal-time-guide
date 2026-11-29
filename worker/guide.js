import { sameOrigin } from "./auth.js";

const json = (body, status = 200) => Response.json(body, { status, headers: { "cache-control": "no-store" } });
export const koreaDate = (now = Date.now()) => new Date(now + 9 * 60 * 60 * 1000).toISOString().slice(0, 10);

export const guidePage = '<!doctype html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>서비스 이용 가이드</title></head><body></body></html>';

export async function handleGuidePopup(request, db, user) {
  if (request.method === "GET") {
    const row = await db.prepare("SELECT hidden_on_date FROM guide_popup_dismissals WHERE user_id = ?")
      .bind(user.id).first();
    return json({ show: row?.hidden_on_date !== koreaDate() });
  }
  if (request.method !== "POST") return json({ error: "허용되지 않은 요청입니다." }, 405);
  if (!sameOrigin(request)) return json({ error: "요청 출처를 확인할 수 없습니다." }, 403);
  await db.prepare("INSERT INTO guide_popup_dismissals (user_id, hidden_on_date) VALUES (?, ?) ON CONFLICT(user_id) DO UPDATE SET hidden_on_date = excluded.hidden_on_date")
    .bind(user.id, koreaDate()).run();
  return json({ show: false });
}
