import test from "node:test";
import assert from "node:assert/strict";
import worker from "../worker/index.js";
import { reserveSeoulCall, SEOUL_DAILY_STOP } from "../worker/quota.js";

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

test("불명확한 잔여시간 응답은 오류만 반환하고 시간·상태를 노출하거나 재시도하지 않음", async () => {
  const db=database(),originalFetch=globalThis.fetch;let calls=0;
  globalThis.fetch=async()=>{calls++;return Response.json({itstId:'20883',etPdsgStatNm:'stop-And-Remain',etPdsgRmdrCs:36001,trsmUtcTime:Date.now()});};
  try{
    const request=new Request('https://signals.example/api/signal?signal=mega',{headers:{cookie:'__Host-pedestrian_session='+'a'.repeat(64)}});
    const response=await worker.fetch(request,{DB:db,SEOUL_API_KEY:'test-key'}),body=await response.json();
    assert.equal(response.status,502);assert.deepEqual(Object.keys(body),['error']);assert.match(body.error,/시간을 숨겼습니다/);
    assert.equal(calls,1);assert.equal([...db.calls.values()].reduce((a,b)=>a+b,0),1);
  }finally{globalThis.fetch=originalFetch;}
});
