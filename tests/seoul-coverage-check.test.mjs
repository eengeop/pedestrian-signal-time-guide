import test from "node:test";
import assert from "node:assert/strict";
import { runChecks, reviewedRefreshIds } from "../scripts/check-seoul-coverage.mjs";

test("명시적 지도 검토 재확인은 보류·최신·오늘 시도한 교차로를 제외",()=>{
  const now=Date.parse("2026-12-03T14:00:00Z"),review={intersections:[{intersectionId:"1",status:"approved"},{intersectionId:"2",status:"held"},{intersectionId:"3",status:"approved"},{intersectionId:"4",status:"approved"}]};
  const checks=new Map([["1",{checkedAt:"2026-12-02T13:00:00Z"}],["3",{checkedAt:"2026-12-03T13:00:00Z"}],["4",{checkedAt:"2026-12-02T13:00:00Z"}]]);
  assert.deepEqual(reviewedRefreshIds(review,checks,{"2026-12-03:4":"attempted"},"2026-12-03",now),["1"]);
});

test("운영 누계 800회에서 중단하고 동일 교차로·실패 요청을 자동 재시도하지 않음", async () => {
  let used = 798, called = [], attempted = [], saved = [];
  const deps = { reserve: async n => used + n <= 800 ? (used += n) : null,
    check: async id => { called.push(id); return {}; }, day: () => "2026-12-02",
    saveAttempt: async id => attempted.push(id), saveResult: async (id, result) => saved.push(result) };
  const result = await runChecks(["1", "1", "2", "3"], deps);
  assert.deepEqual(called, ["1", "2"]); assert.deepEqual(attempted, called);
  assert.equal(used, 800); assert.equal(result.reason, "quota");
  assert.deepEqual(saved.map(r => r.quotaUsed), [799, 800]);
  called = []; attempted = [];
  await assert.rejects(runChecks(["4", "5"], { ...deps, reserve: async () => 10, check: async id => { called.push(id); throw Error("오류"); } }));
  assert.deepEqual(called, ["4"]); assert.deepEqual(attempted, ["4"]);
});

test("날짜가 바뀌면 예약한 블록이 남아도 다음 API 호출을 하지 않음", async () => {
  let current = "2026-12-02", called = 0;
  const result = await runChecks(["1", "2"], { reserve: async () => 20, day: () => current,
    saveAttempt: async () => {}, saveResult: async () => {},
    check: async () => { called++; current = "2026-12-03"; return {}; } });
  assert.equal(called, 1); assert.equal(result.reason, "day-changed");
});
