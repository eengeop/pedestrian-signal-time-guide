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
    else if (sql.startsWith("SELECT id, password_salt")) return users.get(args[0]) || null;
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
    const env = { DB: db };
    const url = "https://signals.example";
    const request = (path, options = {}) => worker.fetch(new Request(url + path, options), env);
    const post = (path, body, cookie, origin = url) => request(path, {
      method: "POST", headers: { origin, "content-type": "application/json", ...(cookie ? { cookie } : {}) },
      body: JSON.stringify(body),
    });

    assert.match(await (await request("/")).text(), /회원가입/);
    assert.match(await (await request("/guide")).text(), /로그인/);
    assert.equal((await request("/api/guide-popup")).status, 401);
    assert.equal((await request("/api/crosswalks?bbox=37.60,127.07,37.62,127.09")).status, 401);
    assert.equal((await request("/api/my-crosswalks")).status, 401);
    assert.equal((await request("/app.js")).status, 401);
    assert.equal((await request("/api/signal?signal=mega")).status, 401);
    assert.equal((await request("/api/config")).status, 401);
    assert.equal((await post("/api/auth/register", { username: "김민수", password: "x" }, null, "https://other.example")).status, 403);
    const registered = await post("/api/auth/register", { username: "김민수", password: "x" });
    assert.equal(registered.status, 201);
    assert.match(registered.headers.get("set-cookie"), /__Host-pedestrian_session=.*HttpOnly; SameSite=Strict; Secure/);
    const account = db.inspect("김민수");
    assert.notEqual(account.password_hash, "x");
    assert.equal(account.password_salt.length, 32);
    const duplicate = await post("/api/auth/register", { username: " 김민수 ", password: "another" });
    assert.equal(duplicate.status, 409);
    assert.deepEqual(await duplicate.json(), { error: "동명이인이 존재합니다." });
    assert.equal((await post("/api/auth/register", { username: "Kim", password: "x" })).status, 400);
    const bad = await post("/api/auth/login", { username: "김민수", password: "wrong" });
    const unknown = await post("/api/auth/login", { username: "박민수", password: "wrong" });
    assert.equal(bad.status, 401);
    assert.deepEqual(await bad.json(), await unknown.json());
    const loggedIn = await post("/api/auth/login", { username: "김민수", password: "x" });
    assert.equal(loggedIn.status, 200);
    const cookie = loggedIn.headers.get("set-cookie").split(";")[0];
    assert.deepEqual(await (await request("/api/auth/me", { headers: { cookie } })).json(), { username: "김민수" });
    const another = await post("/api/auth/register", { username: "박민수", password: "두번째" });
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
});
