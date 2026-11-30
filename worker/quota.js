import { koreaDate } from "./guide.js";

// 제공기관 한도 1,000회 중 50회는 계정 밖 호출 및 집계 차이에 대비해 남겨 둔다.
export const SEOUL_DAILY_STOP = 950;

export async function reserveSeoulCall(db, now = Date.now()) {
  const row = await db.prepare("INSERT INTO provider_daily_calls (provider, day, used) VALUES (?, ?, 1) ON CONFLICT(provider, day) DO UPDATE SET used = used + 1 WHERE used < ? RETURNING used")
    .bind("seoul", koreaDate(now), SEOUL_DAILY_STOP).first();
  return row ? { allowed: true, used: row.used } : { allowed: false, used: SEOUL_DAILY_STOP };
}
