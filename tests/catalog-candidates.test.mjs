import test from "node:test";
import assert from "node:assert/strict";
import { parseCsv, buildCandidates } from "../scripts/catalog-candidates.mjs";

test("원본 CSV의 BOM·한글·쉼표·개행·이스케이프와 열 오류 처리", () => {
  assert.deepEqual(parseCsv('\uFEFFid,name\r\n1,"가,나\n""다"""\r\n'), [{ id: "1", name: '가,나\n"다"' }]);
  assert.throws(() => parseCsv('id,name\n1,"열림'));
  assert.throws(() => parseCsv('id,name\n1'));
});
test("근접 교차로는 후보로만 생성하며 미지원·좌표 누락을 제외", () => {
  const crossing = { 시도명: "서울특별시", 보행등유무: "Y", 횡단보도관리번호: "sample", 위도: "37.6", 경도: "127" };
  const intersection = { ITST_ID: "100", ITST_NM: "합성 교차로", MAP_CTPT_INT_LAT: "37.6001", MAP_CTPT_INT_LOT: "127" };
  const report = buildCandidates([crossing, { ...crossing, 위도: "" }, { ...crossing, 보행등유무: "N" }, { ...crossing, 시도명: "경기도" }], [intersection]);
  assert.equal(report.summary.candidateCount, 1);
  assert.equal(report.summary.invalidCrosswalks, 1);
  assert.equal(report.candidates[0].verified, false);
  assert.equal(report.candidates[0].signalDirection, null);
  assert.equal(report.candidates[0].intersections[0].intersectionId, "100");
  assert.ok(report.candidates[0].intersections[0].distanceMeters > 0);
  assert.equal(buildCandidates([{ ...crossing, 위도: "35" }], [intersection]).candidates.length, 0);
  assert.throws(() => buildCandidates([crossing], [intersection, intersection]));
});
