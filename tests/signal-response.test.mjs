import test from "node:test";
import assert from "node:assert/strict";
import { parseSeoulSignal } from "../worker/signal-response.js";

const crosswalk = { intersectionId: "20883", signalDirection: "et" };
const now = Date.now();
const record = { itstId: "20883", etPdsgStatNm: "stop-And-Remain", etPdsgRmdrCs: 400, trsmUtcTime: now };

test("교차로와 지정한 보행 방향이 일치하는 응답만 표시", () => {
  assert.deepEqual(parseSeoulSignal({ rows: [record] }, crosswalk, now), {
    state: "stop-And-Remain", remainingTenths: 400, transmittedAt: now,
  });
  assert.throws(() => parseSeoulSignal({ rows: [{ ...record, itstId: "99999" }] }, crosswalk, now));
  assert.throws(() => parseSeoulSignal({ rows: [record, record] }, crosswalk, now));
  assert.throws(() => parseSeoulSignal({ rows: [{ ...record, etPdsgStatNm: null, ntPdsgStatNm: "stop-And-Remain" }] }, crosswalk, now));
});

test("누락되거나 오래된 잔여시간은 표시하지 않음", () => {
  assert.throws(() => parseSeoulSignal({ ...record, etPdsgRmdrCs: null }, crosswalk, now));
  assert.throws(() => parseSeoulSignal({ ...record, etPdsgRmdrCs: "invalid" }, crosswalk, now));
  assert.throws(() => parseSeoulSignal({ ...record, trsmUtcTime: now - 8000 }, crosswalk, now));
  assert.throws(() => parseSeoulSignal({ ...record, etPdsgStatNm: "unknown" }, crosswalk, now));
});

test("정확한 정수 잔여시간만 표시하고 특수 범위·소수·빈 값은 숨김", () => {
  for (const value of [0, 1, 35999, "400", " 400 "]) {
    assert.equal(parseSeoulSignal({...record, etPdsgRmdrCs:value},crosswalk,now).remainingTenths,Number(value));
  }
  for (const value of [36000, 36001, 36002, "36001", 99999, -1, 1.5, "1.5", "", "  ", false, true, [], [400], {}, Infinity, NaN]) {
    assert.throws(()=>parseSeoulSignal({...record, etPdsgRmdrCs:value},crosswalk,now),/확정할 수 없습니다/);
  }
  assert.throws(()=>parseSeoulSignal({ITST_ID:'20883',ET_PDSG_STAT_NM:'stop-And-Remain',ET_PDSG_RMDR_CS:36001,TRSM_UTC_TIME:now},crosswalk,now));
});
