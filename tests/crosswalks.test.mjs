import test from "node:test";
import assert from "node:assert/strict";
import { handleCrosswalks, handleSavedCrosswalks } from "../worker/crosswalks.js";
import { appClient } from "../worker/app-client.js";

function database() {
  const saved = new Map();
  return {
    prepare(sql) {
      return { bind(userId, id) {
        if (sql.startsWith("SELECT crosswalk_id")) return { all: async () => ({ results: [...(saved.get(userId) || [])].map(crosswalk_id => ({ crosswalk_id })) }) };
        if (sql.startsWith("INSERT OR IGNORE")) return { run: async () => { const ids = saved.get(userId) || new Set(); ids.add(id); saved.set(userId, ids); } };
        if (sql.startsWith("DELETE FROM saved_crosswalks")) return { run: async () => { saved.get(userId)?.delete(id); } };
        throw Error(`Unexpected query: ${sql}`);
      } };
    },
  };
}

test("지도 범위에 있는 검증된 지점만 반환", async () => {
  assert.doesNotThrow(() => new Function(appClient));
  const request = bounds => new Request(`https://signals.example/api/crosswalks?bbox=${bounds}`);
  const nearby = await handleCrosswalks(request("37.609,127.077,37.610,127.079"));
  assert.deepEqual((await nearby.json()).crosswalks.map(item => item.id), ["mega"]);
  const jamsil=(await (await handleCrosswalks(request("37.50,127.07,37.52,127.09"))).json()).crosswalks;
  assert.equal(jamsil.length,15);
  assert.equal(jamsil.filter(c=>c.intersectionId==="1980").length,4);
  assert.equal(jamsil.filter(c=>c.intersectionId==="4620").length,3);
  assert.equal(jamsil.filter(c=>c.intersectionId==="126").length,2);
  assert.deepEqual(jamsil.filter(c=>c.intersectionId==="4635").map(c=>c.signalDirection),['st']);
  assert.deepEqual(jamsil.filter(c=>c.intersectionId==="800").map(c=>c.signalDirection),['et']);
  assert.deepEqual(jamsil.filter(c=>c.verificationMethod==='single-map-review').map(c=>[c.intersectionId,c.signalDirection]),[['2232','st'],['2818','nt'],['690','st'],['20690','st']]);
  assert.deepEqual((await (await handleCrosswalks(request("35.1,129.0,35.2,129.1"))).json()).crosswalks, []);
  const nationwide = await handleCrosswalks(request("33,124,39,132"));
  assert.equal(nationwide.status, 200);
  const all=(await nationwide.json()).crosswalks;
  assert.equal(all.length,1238);
  assert.equal(all.filter(c=>c.id.startsWith("seoul-")).length,1227);
  assert.equal(new Set(all.map(c=>c.district).filter(Boolean)).size,25);
  assert.equal(all.filter(c=>c.verificationMethod==='single-map-review').length,440);
  assert.ok(all.some(c=>c.id==="hongdae-northeast"));
  const junghwa=(await (await handleCrosswalks(request("37.601,127.079,37.602,127.080"))).json()).crosswalks;
  assert.deepEqual(new Set(junghwa.map(c=>c.signalDirection)),new Set(["nt","et","st","wt"]));
  assert.ok(junghwa.every(c=>c.intersectionId==="1400"));
  const hakdong = (await (await handleCrosswalks(request("37.513,127.030,37.515,127.032"))).json()).crosswalks;
  assert.deepEqual(hakdong.map(item => item.signalDirection), ["et", "st", "wt"]);
  assert.ok(hakdong.every(item => item.verificationMethod === "rule-map-review"));
  assert.deepEqual((await (await handleCrosswalks(request("35,128,36,130"))).json()).crosswalks, []);
  assert.equal((await handleCrosswalks(request("-91,-180,90,180"))).status, 400);
});

test("회원별 등록·중복 방지·해제 및 출처 검사", async () => {
  const db = database(), first = { id: "first" }, second = { id: "second" };
  const request = (method, id = "mega", origin = "https://signals.example") => new Request("https://signals.example/api/my-crosswalks", {
    method, headers: { origin, "content-type": "application/json" }, ...(method === "GET" ? {} : { body: JSON.stringify({ id }) }),
  });
  const ids = async user => (await (await handleSavedCrosswalks(request("GET"), db, user)).json()).crosswalks.map(item => item.id);
  assert.deepEqual(await ids(first), []);
  assert.equal((await handleSavedCrosswalks(request("POST", "mega", "https://other.example"), db, first)).status, 403);
  assert.equal((await handleSavedCrosswalks(request("POST", "unknown"), db, first)).status, 400);
  await handleSavedCrosswalks(request("POST"), db, first);
  await handleSavedCrosswalks(request("POST"), db, first);
  assert.deepEqual(await ids(first), ["mega"]);
  assert.deepEqual(await ids(second), []);
  await handleSavedCrosswalks(request("DELETE"), db, first);
  assert.deepEqual(await ids(first), []);
});
