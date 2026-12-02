import test from "node:test";
import assert from "node:assert/strict";
import { coveragePlan } from "../scripts/seoul-coverage-plan.mjs";

test("같은 교차로는 한 번만 계획하고 API 제공과 지도 검토·공개를 구분", () => {
  const now = Date.parse("2026-12-02T12:00:00Z");
  const c = (facilityId, field, id = "100") => ({ facilityId, intersections: [{ intersectionId: id, name: "합성 교차로" }], mapping: { intersectionId: id, suggestedSignalDirection: field, reviewPriority: "rule-match", reasons: [] } });
  const mapping = { candidates: [c("a", "nt"), c("b", "et"), c("c", "st"), c("d", "wt", "200")] };
  const check = { intersectionId: "100", checkedAt: "2026-12-02T11:00:00Z", httpStatus: 200, directions: { nt: { available: true }, et: { available: false } } };
  const plan = coveragePlan(mapping, [check], [{ status: "approved", facilityId: "c" }], now);
  assert.equal(plan.intersections.length, 2);
  assert.equal(plan.intersections[0].intersectionId, "200");
  assert.deepEqual(plan.facilities.map(c => c.state), ["geometry-review", "observed-unavailable", "published", "needs-signal-check"]);
  assert.equal(plan.summary.pendingIntersections, 1);
  const historical = coveragePlan(mapping, [{ ...check, checkedAt: "2026-11-30T11:00:00Z" }], [], now);
  assert.equal(historical.summary.checkedIntersections, 1);
  assert.equal(historical.summary.freshIntersections, 0);
  assert.equal(historical.facilities[0].state, "needs-refresh");
  assert.equal(coveragePlan(mapping, [{ ...check, checkedAt: "2026-12-03T11:00:00Z" }], [], now).summary.checkedIntersections, 0);
});
