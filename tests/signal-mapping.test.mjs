import test from "node:test";
import assert from "node:assert/strict";
import { directionForBearing, mapDirections } from "../scripts/map-signal-directions.mjs";

const center = { intersectionId: "100", name: "합성 사거리", latitude: 37.6, longitude: 127, distanceMeters: 30 };
const candidate = (id, latitude = 37.6, longitude = 126.99966) => ({ facilityId: id, latitude, longitude, intersections: [center] });
const connections = ["10", "20", "30", "40", "50", "60", "70", "80"].map(group => ({ ITST_ID: "100", SIGNL_PERM_MUVR_NM: "maneuverStraightAllowed", SIGNLGROUP_CD: group }));

test("공식 PDF의 8방향 코드와 비균등 경계 및 북쪽 순환", () => {
  for (const [angle, group, field] of [[0,"10","nt"],[45,"50","ne"],[90,"20","et"],[135,"60","se"],[180,"30","st"],[225,"70","sw"],[270,"40","wt"],[315,"80","nw"]]) {
    assert.equal(directionForBearing(angle).group, group);
    assert.equal(directionForBearing(angle).field, field);
  }
  assert.equal(directionForBearing(25).field, "nt"); // An equal 45° sector would be wrong.
  for (const [angle, left, right] of [[27.5,"nt","ne"],[62.5,"ne","et"],[117.5,"et","se"],[152.5,"se","st"],[207.5,"st","sw"],[242.5,"sw","wt"],[297.5,"wt","nw"],[332.5,"nw","nt"]]) {
    assert.equal(directionForBearing(angle - .001).field, left);
    assert.equal(directionForBearing(angle).field, right);
  }
  assert.equal(directionForBearing(-1).field, "nt");
  assert.equal(directionForBearing(720).field, "nt");
  assert.throws(() => directionForBearing(NaN));
});

test("공식 도식의 물리적 서·북·동·남과 대각 횡단보도에 오른쪽 규칙 적용", () => {
  const points = [[37.6,126.99966,"nt"],[37.60027,127,"et"],[37.6,127.00034,"st"],[37.59973,127,"wt"],
    [37.6002,126.99975,"ne"],[37.6002,127.00025,"se"],[37.5998,127.00025,"sw"],[37.5998,126.99975,"nw"]];
  // Separate runs prevent intentionally repeated field checks from colliding.
  for (const [lat, lon, expected] of points) {
    const result = mapDirections({ candidates: [candidate("a", lat, lon)] }, connections).candidates[0];
    assert.equal(result.mapping.suggestedSignalDirection, expected);
    assert.equal(result.mapping.reviewPriority, "rule-match");
    assert.equal(result.signalDirection, null);
    assert.equal(result.verified, false);
    assert.equal(result.status, "needs-review");
  }
});

test("중심점·경합·직진 누락·중복 필드를 자동 지원으로 승격하지 않음", () => {
  const near = { ...candidate("near"), intersections: [{ ...center, distanceMeters: 3.3 }, { ...center, intersectionId: "101", distanceMeters: 18 }] };
  const report = mapDirections({ candidates: [near, candidate("duplicate"), candidate("duplicate")] }, []);
  assert.equal(report.summary.ruleMatches, 0);
  assert.ok(report.candidates[0].mapping.reasons.includes("near-center"));
  assert.ok(report.candidates[0].mapping.reasons.includes("competing-intersection"));
  assert.ok(report.candidates[0].mapping.reasons.includes("no-straight-group"));
  assert.ok(report.candidates[0].mapping.reasons.includes("shared-field"));
  assert.ok(report.candidates[1].mapping.reasons.includes("duplicate-facility"));
  assert.ok(report.candidates.every(c => c.signalDirection === null && !c.verified));
  assert.throws(() => mapDirections({ candidates: [{ ...near, latitude: null }] }, connections));
});
