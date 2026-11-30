import test from "node:test";
import assert from "node:assert/strict";
import { webcrypto } from "node:crypto";
import worker from "../worker/index.js";

globalThis.crypto = webcrypto;

function database() {
  const users = new Map(), sessions = new Map(), limits = new Map();
  function query(sql, args, mode) {
    if (sql.startsWith("INSERT INTO auth_limits")) {
      const [key, end, now] = args, previous = limits.get(key);
      limits.set(key, { attempts: !previous || previous.window_end <= now ? 1 : previous.attempts + 1, window_end: !previous || previous.window_end <= now ? end : previous.window_end });
    } else if (sql.startsWith("SELECT attempts")) return limits.get(args[0]);
    else if (sql.startsWith("SELECT id FROM users")) return users.get(args[0]) || null;
    else if (sql.startsWith("INSERT INTO users")) {
      const [id, username, password_salt, password_hash, password_iterations, created_at] = args;
      if (users.has(username)) throw Error("UNIQUE constraint failed: users.username");
      users.set(username, { id, username, password_salt, password_hash, password_iterations, created_at });
    } else if (sql.startsWith("SELECT password_hash")) return users.get(args[0]) || null;
    else if (sql.startsWith("SELECT id, password_hash")) return users.get(args[0]) || null;
    else if (sql.startsWith("INSERT INTO sessions")) sessions.set(args[0], { user_id: args[1], expires_at: args[2] });
    else if (sql.startsWith("SELECT users.id")) {
      const session = sessions.get(args[0]);
      return session?.expires_at > args[1] ? [...users.values()].find(user => user.id === session.user_id) || null : null;
    } else if (sql.startsWith("DELETE FROM sessions")) sessions.delete(args[0]);
    else throw Error(`Unexpected query: ${sql}`);
    return mode === "run" ? { success: true } : null;
  }
  return {
    prepare(sql) { return { bind(...args) { return { run: async () => query(sql, args, "run"), first: async () => query(sql, args, "first") }; } }; },
    inspect(username) { return users.get(username); },
  };
}

test("회원가입, 로그인, 접근 차단과 로그아웃", async () => {
    const db = database();
    const env = { DB: db, AUTH_PEPPER: "P".repeat(64) };
    const url = "https://signals.example";
    const request = (path, options = {}) => worker.fetch(new Request(url + path, options), env);
    const post = (path, body, cookie, origin = url) => request(path, {
      method: "POST", headers: { origin, "content-type": "application/json", ...(cookie ? { cookie } : {}) },
      body: JSON.stringify(body),
    });
    const postPassword = async (path, username, password) => {
      const saltResponse = await post("/api/auth/salt", { username });
      assert.equal(saltResponse.status, 200);
      const { salt, iterations } = await saltResponse.json();
      const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveBits"]);
      const proof = Array.from(new Uint8Array(await crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt: Uint8Array.from(salt.match(/.{2}/g), pair => parseInt(pair, 16)), iterations }, key, 256)), byte => byte.toString(16).padStart(2, "0")).join("");
      return post(path, { username, proof });
    };

    assert.match(await (await request("/")).text(), /회원가입/);
    assert.match(await (await request("/guide")).text(), /로그인/);
    assert.equal((await request("/api/guide-popup")).status, 401);
    assert.equal((await request("/api/crosswalks?bbox=37.60,127.07,37.62,127.09")).status, 401);
    assert.equal((await request("/api/my-crosswalks")).status, 401);
    assert.equal((await request("/app.js")).status, 401);
    assert.equal((await request("/api/signal?signal=mega")).status, 401);
    assert.equal((await request("/api/config")).status, 401);
    const existingSalt = await (await post("/api/auth/salt", { username: "김민수" })).json();
    const unknownSalt = await (await post("/api/auth/salt", { username: "박민수" })).json();
    assert.equal(existingSalt.salt.length, unknownSalt.salt.length);
    assert.equal(existingSalt.iterations, unknownSalt.iterations);
    assert.equal((await post("/api/auth/register", { username: "김민수", proof: "a".repeat(64) }, null, "https://other.example")).status, 403);
    assert.equal((await post("/api/auth/register", { username: "김민수", password: "x" })).status, 400);
    const registered = await postPassword("/api/auth/register", "김민수", "x");
    assert.equal(registered.status, 201);
    assert.match(registered.headers.get("set-cookie"), /__Host-pedestrian_session=.*HttpOnly; SameSite=Strict; Secure/);
    const account = db.inspect("김민수");
    assert.notEqual(account.password_hash, "x");
    assert.equal(account.password_salt.length, 32);
    assert.deepEqual(await (await post("/api/auth/salt", { username: "김민수" })).json(), existingSalt);
    const duplicate = await postPassword("/api/auth/register", " 김민수 ", "another");
    assert.equal(duplicate.status, 409);
    assert.deepEqual(await duplicate.json(), { error: "동명이인이 존재합니다." });
    assert.equal((await post("/api/auth/register", { username: "Kim", proof: "a".repeat(64) })).status, 400);
    const bad = await postPassword("/api/auth/login", "김민수", "wrong");
    const unknown = await postPassword("/api/auth/login", "박민수", "wrong");
    assert.equal(bad.status, 401);
    assert.deepEqual(await bad.json(), await unknown.json());
    const loggedIn = await postPassword("/api/auth/login", "김민수", "x");
    assert.equal(loggedIn.status, 200);
    const cookie = loggedIn.headers.get("set-cookie").split(";")[0];
    assert.deepEqual(await (await request("/api/auth/me", { headers: { cookie } })).json(), { username: "김민수" });
    const another = await postPassword("/api/auth/register", "박민수", "두번째");
    assert.equal(another.status, 201);
    const anotherCookie = another.headers.get("set-cookie").split(";")[0];
    assert.deepEqual(await (await request("/api/auth/me", { headers: { cookie: anotherCookie } })).json(), { username: "박민수" });
    assert.match(await (await request("/", { headers: { cookie } })).text(), /로그아웃/);
    assert.equal((await request("/api/signal?signal=unknown", { headers: { cookie } })).status, 404);
    assert.equal((await request("/api/signal?signal=mega", { headers: { cookie, "x-seoul-api-key": "browser-key" } })).status, 503);
    const logout = await request("/api/auth/logout", { method: "POST", headers: { origin: url, cookie } });
    assert.equal(logout.status, 303);
    assert.equal((await request("/api/auth/me", { headers: { cookie } })).status, 401);
    assert.equal((await request("/api/auth/me", { headers: { cookie: anotherCookie } })).status, 200);
    assert.equal((await worker.fetch(new Request(url + "/api/auth/salt", { method: "POST", headers: { origin: url, "content-type": "application/json" }, body: JSON.stringify({ username: "김민수" }) }), { DB: db })).status, 503);
});
