import test from "node:test";
import assert from "node:assert/strict";
import { catalogRecords } from "../worker/catalog-data.js";
import { compileCatalog, crosswalks, findSupportedCrosswalk } from "../worker/catalog.js";
import worker from "../worker/index.js";

const sample = () => structuredClone(catalogRecords[0]);
test("검수 완료된 서울 목록만 공개하고 내부 검수 기록은 응답에서 제외", () => {
  const first = sample(), outside = { ...sample(), id: "outside", regionCode: "41" };
  const draft = { id: "draft", status: "needs-review" }, retired = { id: "retired", status: "retired" };
  assert.deepEqual(compileCatalog([first, outside, draft, retired]).map(item => item.id), ["mega"]);
  assert.equal(findSupportedCrosswalk("mega"), crosswalks[0]);
  assert.equal(crosswalks[0].coordinatePrecision, "intersection");
  assert.equal("verification" in crosswalks[0], false);
  assert.equal("locationSource" in crosswalks[0], false);
  assert.equal(findSupportedCrosswalk("draft"), undefined);
});
test("승인 카탈로그의 누락된 근거·잘못된 방향·좌표·중복은 빌드를 차단", () => {
  for (const patch of [{ verification: null }, { signalDirection: "north" }, { latitude: NaN },
    { longitude: 181 }, { locationSource: "javascript:alert(1)" }, { intersectionId: "" },
    { coordinatePrecision: "guess" }]) assert.throws(() => compileCatalog([{ ...sample(), ...patch }]));
  for (const patch of [{ checkedOn: "2026-02-30" }, { checkedBy: "" }, { reference: "" }, { note: "" }]) {
    const record = sample(); Object.assign(record.verification, patch);
    assert.throws(() => compileCatalog([record]));
  }
  assert.throws(() => compileCatalog([sample(), sample()]));
});
test("공개 목록에 없는 ID는 호출량 예약과 상위 API 요청 전에 거절", async () => {
  let reservations = 0;
  const DB = { prepare(sql) { return { bind() { return { first: async () => {
    if (sql.startsWith("SELECT users.id")) return { id: "test-member" };
    reservations++; throw Error("미지원 ID는 예약하면 안 됩니다.");
  } }; } }; } };
  const response = await worker.fetch(new Request("https://signals.example/api/signal?signal=unreviewed", {
    headers: { cookie: "__Host-pedestrian_session=" + "a".repeat(64) },
  }), { DB, SEOUL_API_KEY: "test-key" });
  assert.equal(response.status, 404);
  assert.equal(reservations, 0);
});
