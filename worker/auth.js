const encoder = new TextEncoder();
const ITERATIONS = 600_000;
const SESSION_AGE = 60 * 60 * 24 * 30;
const COOKIE = "__Host-pedestrian_session";
const DEV_COOKIE = "pedestrian_session_dev";
const json = (body, status = 200, headers = {}) => Response.json(body, { status, headers: { "cache-control": "no-store", ...headers } });

function hex(bytes) { return Array.from(bytes, byte => byte.toString(16).padStart(2, "0")).join(""); }
async function digest(value) { return hex(new Uint8Array(await crypto.subtle.digest("SHA-256", encoder.encode(value)))); }
async function keyedHash(secret, value) {
  const key = await crypto.subtle.importKey("raw", encoder.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return hex(new Uint8Array(await crypto.subtle.sign("HMAC", key, encoder.encode(value))));
}
const pepperValid = value => typeof value === "string" && value.length >= 32;
const accountSalt = async (pepper, username) => (await keyedHash(pepper, `salt:${username}`)).slice(0, 32);
const proofHash = (pepper, username, proof) => keyedHash(pepper, `proof:${username}:${proof}`);
function equalHex(a, b) {
  if (typeof a !== "string" || typeof b !== "string" || a.length !== b.length) return false;
  let difference = 0;
  for (let i = 0; i < a.length; i++) difference |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return difference === 0;
}
function usernameOf(value) {
  if (typeof value !== "string") return null;
  const name = value.normalize("NFC").trim().replace(/\s+/gu, " ");
  return name.length <= 40 && /^[가-힣]+(?: [가-힣]+)*$/u.test(name) ? name : null;
}
function cookieName(url) { return url.protocol === "https:" ? COOKIE : DEV_COOKIE; }
function cookieHeader(url, token, maxAge) {
  const name = cookieName(url);
  return `${name}=${token}; Path=/; HttpOnly; SameSite=Strict${url.protocol === "https:" ? "; Secure" : ""}; Max-Age=${maxAge}`;
}
function sessionToken(request) {
  const name = cookieName(new URL(request.url));
  const item = (request.headers.get("cookie") || "").split(";").map(part => part.trim()).find(part => part.startsWith(`${name}=`));
  const token = item?.slice(name.length + 1);
  return token && /^[a-f0-9]{64}$/.test(token) ? token : null;
}
export function sameOrigin(request) {
  const origin = request.headers.get("origin");
  return origin === new URL(request.url).origin && request.headers.get("sec-fetch-site") !== "cross-site";
}
async function limit(db, key, maximum, duration) {
  const now = Date.now();
  await db.prepare("INSERT INTO auth_limits (key, attempts, window_end) VALUES (?, 1, ?) ON CONFLICT(key) DO UPDATE SET attempts = CASE WHEN window_end <= ? THEN 1 ELSE attempts + 1 END, window_end = CASE WHEN window_end <= ? THEN excluded.window_end ELSE window_end END")
    .bind(key, now + duration, now, now).run();
  const row = await db.prepare("SELECT attempts FROM auth_limits WHERE key = ?").bind(key).first();
  return Number(row?.attempts) <= maximum;
}
async function createSession(db, userId, url) {
  const token = hex(crypto.getRandomValues(new Uint8Array(32)));
  const now = Date.now();
  await db.prepare("INSERT INTO sessions (token_hash, user_id, expires_at, created_at) VALUES (?, ?, ?, ?)")
    .bind(await digest(token), userId, now + SESSION_AGE * 1000, now).run();
  return cookieHeader(url, token, SESSION_AGE);
}
export async function currentUser(request, db) {
  const token = sessionToken(request);
  if (!token || !db) return null;
  return db.prepare("SELECT users.id, users.username FROM sessions JOIN users ON users.id = sessions.user_id WHERE sessions.token_hash = ? AND sessions.expires_at > ?")
    .bind(await digest(token), Date.now()).first();
}
export async function handleAuth(request, env) {
  const url = new URL(request.url), path = url.pathname;
  if (!env.DB) return json({ error: "회원 저장소가 연결되지 않았습니다." }, 503);
  if (path === "/api/auth/me" && request.method === "GET") {
    const user = await currentUser(request, env.DB);
    return user ? json({ username: user.username }) : json({ error: "로그인이 필요합니다." }, 401);
  }
  if (request.method !== "POST") return json({ error: "허용되지 않은 요청입니다." }, 405, { allow: "POST" });
  if (!sameOrigin(request)) return json({ error: "요청 출처를 확인할 수 없습니다." }, 403);
  if (path === "/api/auth/logout") {
    const token = sessionToken(request);
    if (token) await env.DB.prepare("DELETE FROM sessions WHERE token_hash = ?").bind(await digest(token)).run();
    return new Response(null, { status: 303, headers: { location: "/", "set-cookie": cookieHeader(url, "", 0), "cache-control": "no-store" } });
  }
  if (path !== "/api/auth/register" && path !== "/api/auth/login" && path !== "/api/auth/salt") return json({ error: "찾을 수 없습니다." }, 404);
  if (!pepperValid(env.AUTH_PEPPER)) return json({ error: "회원 인증 설정이 준비되지 않았습니다." }, 503);
  if (!(request.headers.get("content-type") || "").toLowerCase().startsWith("application/json")) return json({ error: "JSON 요청이 필요합니다." }, 415);
  const length = Number(request.headers.get("content-length") || 0);
  if (length > 16_384) return json({ error: "입력 크기를 확인해 주세요." }, 413);
  let body;
  try { body = JSON.parse(await request.text()); } catch { return json({ error: "입력을 확인해 주세요." }, 400); }
  const username = usernameOf(body?.username);
  if (!username) return json({ error: "한글 이름을 입력해 주세요." }, 400);
  const ip = request.headers.get("cf-connecting-ip") || "unknown";
  const action = path.endsWith("register") ? "register" : path.endsWith("salt") ? "salt" : "login";
  if (!await limit(env.DB, `${action}:${await digest(ip)}`, action === "register" ? 6 : action === "salt" ? 30 : 10, 15 * 60 * 1000))
    return json({ error: "요청이 너무 많습니다. 잠시 후 다시 시도해 주세요." }, 429);
  if (action === "salt") return json({ salt: await accountSalt(env.AUTH_PEPPER, username), iterations: ITERATIONS });
  const proof = body?.proof;
  if (typeof proof !== "string" || !/^[a-f0-9]{64}$/.test(proof)) return json({ error: "비밀번호를 확인해 주세요." }, 400);
  if (action === "register") {
    const existing = await env.DB.prepare("SELECT id FROM users WHERE username = ?").bind(username).first();
    if (existing) return json({ error: "동명이인이 존재합니다." }, 409);
    const salt = await accountSalt(env.AUTH_PEPPER, username);
    const hash = await proofHash(env.AUTH_PEPPER, username, proof);
    const id = crypto.randomUUID();
    try {
      await env.DB.prepare("INSERT INTO users (id, username, password_salt, password_hash, password_iterations, created_at) VALUES (?, ?, ?, ?, ?, ?)")
        .bind(id, username, salt, hash, ITERATIONS, Date.now()).run();
    } catch (error) {
      if (String(error).includes("UNIQUE constraint failed")) return json({ error: "동명이인이 존재합니다." }, 409);
      throw error;
    }
    return json({ username }, 201, { "set-cookie": await createSession(env.DB, id, url) });
  }
  const user = await env.DB.prepare("SELECT id, password_hash, password_iterations FROM users WHERE username = ?").bind(username).first();
  const candidate = await proofHash(env.AUTH_PEPPER, username, proof);
  if (!user || user.password_iterations !== ITERATIONS || !equalHex(candidate, user.password_hash)) return json({ error: "아이디 또는 비밀번호가 올바르지 않습니다." }, 401);
  return json({ username }, 200, { "set-cookie": await createSession(env.DB, user.id, url) });
}
