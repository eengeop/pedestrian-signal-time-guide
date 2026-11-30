import test from "node:test";
import assert from "node:assert/strict";
import { webcrypto } from "node:crypto";
import worker from "../worker/index.js";
import { reserveSeoulCall, SEOUL_DAILY_STOP } from "../worker/quota.js";

globalThis.crypto = webcrypto;

function database() {
  const calls = new Map();
  return {
    calls,
    prepare(sql) { return { bind(...args) { return {
      first: async () => {
        if (sql.startsWith("SELECT users.id")) return { id: "member", username: "김민수" };
        if (sql.startsWith("INSERT INTO provider_daily_calls")) {
          const [provider, day, limit] = args, key = provider + ":" + day, used = calls.get(key) || 0;
          if (used >= limit) return null;
          calls.set(key, used + 1);
          return { used: used + 1 };
        }
        return null;
      },
      all: async () => ({ results: [] }),
    }; } }; },
  };
}

test("전체 사용자 일일 예약은 경계에서 멈추고 한국 날짜에 갱신", async () => {
  const db = database(), beforeMidnight = Date.parse("2026-11-30T14:59:59Z"), afterMidnight = Date.parse("2026-11-30T15:00:00Z");
  const reservations = await Promise.all(Array.from({ length: SEOUL_DAILY_STOP + 20 }, () => reserveSeoulCall(db, beforeMidnight)));
  assert.equal(reservations.filter(item => item.allowed).length, SEOUL_DAILY_STOP);
  assert.equal(db.calls.get("seoul:2026-11-30"), SEOUL_DAILY_STOP);
  assert.deepEqual(await reserveSeoulCall(db, afterMidnight), { allowed: true, used: 1 });
});

test("한도 도달 시 신호 제공기관을 호출하지 않음", async () => {
  const db = database(), day = new Date(Date.now() + 9 * 3600000).toISOString().slice(0, 10);
  db.calls.set("seoul:" + day, SEOUL_DAILY_STOP);
  const originalFetch = globalThis.fetch;
  let upstreamCalls = 0;
  globalThis.fetch = async () => { upstreamCalls++; throw Error("상위 호출 금지"); };
  try {
    const headers = { cookie: "__Host-pedestrian_session=" + "a".repeat(64) };
    const request = path => worker.fetch(new Request("https://signals.example" + path, { headers }), { DB: db, SEOUL_API_KEY: "test-key" });
    assert.equal((await request("/")).status, 200);
    assert.equal((await request("/api/crosswalks?bbox=37.60,127.07,37.62,127.09")).status, 200);
    assert.equal((await request("/api/my-crosswalks")).status, 200);
    const signal = await request("/api/signal?signal=mega");
    assert.equal(signal.status, 429);
    assert.match((await signal.json()).error, /내일 다시/);
    assert.equal(upstreamCalls, 0);
  } finally { globalThis.fetch = originalFetch; }
});

test("한 번의 수동 조회는 상위 API를 한 번만 호출하고 예약 1회를 기록", async () => {
  const db = database(), originalFetch = globalThis.fetch;
  let upstreamCalls = 0;
  globalThis.fetch = async () => {
    upstreamCalls++;
    return Response.json({ itstId: "20883", etPdsgStatNm: "stop-And-Remain", etPdsgRmdrCs: 400, trsmUtcTime: Date.now() });
  };
  try {
    const request = new Request("https://signals.example/api/signal?signal=mega", { headers: { cookie: "__Host-pedestrian_session=" + "a".repeat(64) } });
    const response = await worker.fetch(request, { DB: db, SEOUL_API_KEY: "test-key" });
    assert.equal(response.status, 200);
    assert.equal(upstreamCalls, 1);
    const day = new Date(Date.now() + 9 * 3600000).toISOString().slice(0, 10);
    assert.equal(db.calls.get("seoul:" + day), 1);
  } finally { globalThis.fetch = originalFetch; }
});
