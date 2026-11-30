import test from "node:test";
import assert from "node:assert/strict";
import { guidePage, handleGuidePopup, koreaDate } from "../worker/guide.js";

function database() {
  const hidden = new Map();
  return {
    prepare(sql) {
      if (sql.startsWith("SELECT hidden_on_date")) return {
        bind(userId) { return { first: async () => hidden.has(userId) ? { hidden_on_date: hidden.get(userId) } : null }; },
      };
      if (sql.startsWith("INSERT INTO guide_popup_dismissals")) return {
        bind(userId, date) { return { run: async () => { hidden.set(userId, date); return { success: true }; } }; },
      };
      throw Error(`Unexpected query: ${sql}`);
    },
  };
}

test("안내 팝업의 회원별 오늘 하루 숨김과 출처 검사", async () => {
  const db = database(), url = "https://signals.example/api/guide-popup";
  const request = (method = "GET", origin = "https://signals.example") => new Request(url, { method, ...(method === "POST" ? { headers: { origin } } : {}) });
  const first = { id: "first" }, second = { id: "second" };
  assert.deepEqual(await (await handleGuidePopup(request(), db, first)).json(), { show: true });
  assert.equal((await handleGuidePopup(request("POST", "https://other.example"), db, first)).status, 403);
  assert.deepEqual(await (await handleGuidePopup(request(), db, first)).json(), { show: true });
  assert.deepEqual(await (await handleGuidePopup(request("POST"), db, first)).json(), { show: false });
  assert.deepEqual(await (await handleGuidePopup(request(), db, first)).json(), { show: false });
  assert.deepEqual(await (await handleGuidePopup(request(), db, second)).json(), { show: true });
  assert.match(guidePage, /<body><\/body>/);
  assert.equal(koreaDate(Date.parse("2026-11-30T14:59:59Z")), "2026-11-30");
  assert.equal(koreaDate(Date.parse("2026-11-30T15:00:00Z")), "2026-12-01");
});
