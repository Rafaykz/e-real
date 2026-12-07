import http from "node:http";
import { DatabaseSync } from "node:sqlite";
import { randomBytes, createHash, scrypt, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";
import { mkdirSync, readdirSync, createReadStream } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.dirname(fileURLToPath(import.meta.url));
const dataDir = process.env.DATA_DIR || path.join(root, "private-data");
mkdirSync(dataDir, { recursive: true, mode: 0o700 });
const db = new DatabaseSync(path.join(dataDir, "accounts.sqlite"));
db.exec(`
  PRAGMA journal_mode=WAL;
  PRAGMA foreign_keys=ON;
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY, email TEXT UNIQUE NOT NULL, name TEXT NOT NULL,
    salt TEXT NOT NULL, hash TEXT NOT NULL
  );
  CREATE TABLE IF NOT EXISTS sessions (
    digest TEXT PRIMARY KEY, user_id INTEGER NOT NULL REFERENCES users(id), expires INTEGER NOT NULL
  );
`);
const derive = promisify(scrypt);
const digest = (value) => createHash("sha256").update(value).digest("hex");
const files = new Set([
  ...readdirSync(root).filter((name) => name.endsWith(".html")),
  ...readdirSync(path.join(root, "assets")).map((name) => "assets/" + name),
]);
const types = {
  html: "text/html; charset=utf-8",
  css: "text/css",
  js: "text/javascript",
  png: "image/png",
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  webp: "image/webp",
  avif: "image/avif",
  svg: "image/svg+xml",
};
const sessionSeconds = 7 * 24 * 3600;
const attempts = new Map();
function fail(status, message) {
  throw Object.assign(new Error(message), { status });
}
function respond(res, status, data) {
  res.writeHead(status, {
    "Content-Type": "application/json",
    "Cache-Control": "no-store",
  });
  res.end(JSON.stringify(data));
}
function tokenFrom(req) {
  return (
    /(?:^|;\s*)cc_session=([0-9a-f]{64})(?:;|$)/.exec(
      req.headers.cookie || "",
    )?.[1] || ""
  );
}
function cookie(res, value, age) {
  const secure =
    process.env.PUBLIC_ORIGIN?.startsWith("https://") ||
    process.env.NODE_ENV === "production";
  res.setHeader(
    "Set-Cookie",
    `cc_session=${value}; HttpOnly; SameSite=Lax; Path=/; Max-Age=${age}${secure ? "; Secure" : ""}`,
  );
}
async function body(req) {
  if (req.headers["content-type"]?.split(";")[0] !== "application/json")
    fail(415, "JSON is required.");
  const origin = process.env.PUBLIC_ORIGIN || "http://" + req.headers.host;
  if (req.headers.origin !== origin)
    fail(403, "Please submit the form from this shop.");
  const chunks = [];
  let length = 0;
  for await (const chunk of req) {
    length += chunk.length;
    if (length > 4096) fail(413, "Form is too large.");
    chunks.push(chunk);
  }
  let payload;
  try {
    payload = JSON.parse(Buffer.concat(chunks).toString());
  } catch {
    fail(400, "Invalid form.");
  }
  if (!payload || typeof payload !== "object" || Array.isArray(payload))
    fail(400, "Invalid form.");
  return payload;
}
function checkName(value) {
  if (typeof value !== "string" || !value.trim() || value.trim().length > 100)
    fail(400, "Enter a name of up to 100 characters.");
  return value.trim();
}
function limitAttempts(req) {
  const key = req.socket.remoteAddress;
  const now = Date.now();
  let entry = attempts.get(key);
  if (!entry || entry.until <= now) {
    entry = { count: 0, until: now + 600000 };
    attempts.set(key, entry);
  }
  if (++entry.count > 30)
    fail(429, "Please wait ten minutes before trying again.");
}
setInterval(() => {
  for (const [key, entry] of attempts)
    if (entry.until <= Date.now()) attempts.delete(key);
  db.prepare("DELETE FROM sessions WHERE expires<=?").run(Date.now());
}, 600000).unref();
let hashing = 0;
async function hashPassword(password, salt) {
  if (hashing >= 4) fail(503, "Please try again in a moment.");
  hashing++;
  try {
    return await derive(password, salt, 64, {
      N: 32768,
      r: 8,
      p: 3,
      maxmem: 64 * 1024 * 1024,
    });
  } finally {
    hashing--;
  }
}
async function api(req, res, route) {
  const session = digest(tokenFrom(req));
  const user = db
    .prepare(
      "SELECT u.id,u.email,u.name FROM users u JOIN sessions s ON s.user_id=u.id WHERE s.digest=? AND s.expires>?",
    )
    .get(session, Date.now());
  if (route === "profile" && req.method === "GET") {
    if (!user) fail(401, "Please sign in.");
    return respond(res, 200, { name: user.name, email: user.email });
  }
  if (req.method !== "POST") fail(405, "Method unavailable.");
  const form = await body(req);
  if (route === "logout") {
    db.prepare("DELETE FROM sessions WHERE digest=?").run(session);
    cookie(res, "", 0);
    return respond(res, 200, { ok: true });
  }
  if (route === "profile") {
    if (!user) fail(401, "Please sign in.");
    const name = checkName(form.name);
    db.prepare("UPDATE users SET name=? WHERE id=?").run(name, user.id);
    return respond(res, 200, { name, email: user.email });
  }
  if (!["login", "register"].includes(route)) fail(404, "Page unavailable.");
  limitAttempts(req);
  const email =
    typeof form.email === "string" ? form.email.trim().toLowerCase() : "";
  const password = form.password;
  if (
    !/^\S+@[^@\s]+\.[^@\s]+$/.test(email) ||
    email.length > 254 ||
    typeof password !== "string" ||
    !password ||
    password.length > 128
  )
    fail(400, "Check your email and password.");
  let id;
  if (route === "register") {
    const name = checkName(form.name);
    if (password.length < 12)
      fail(400, "Use a password of at least 12 characters.");
    const salt = randomBytes(16).toString("hex");
    const hash = await hashPassword(password, salt);
    const result = db
      .prepare(
        "INSERT INTO users(email,name,salt,hash) VALUES(?,?,?,?) ON CONFLICT(email) DO NOTHING",
      )
      .run(email, name, salt, hash.toString("hex"));
    if (!result.changes)
      fail(409, "This email cannot be registered. Try signing in.");
    id = result.lastInsertRowid;
  } else {
    const saved = db
      .prepare("SELECT id,salt,hash FROM users WHERE email=?")
      .get(email);
    const candidate = await hashPassword(
      password,
      saved?.salt || "00000000000000000000000000000000",
    );
    if (!saved || !timingSafeEqual(candidate, Buffer.from(saved.hash, "hex")))
      fail(401, "Email or password is incorrect.");
    id = saved.id;
  }
  const token = randomBytes(32).toString("hex");
  db.prepare("DELETE FROM sessions WHERE digest=?").run(session);
  db.prepare("INSERT INTO sessions VALUES(?,?,?)").run(
    digest(token),
    id,
    Date.now() + sessionSeconds * 1000,
  );
  cookie(res, token, sessionSeconds);
  respond(res, 200, { ok: true });
}
http
  .createServer(async (req, res) => {
    try {
      res.setHeader("X-Content-Type-Options", "nosniff");
      const pathname = new URL(req.url, "http://localhost").pathname;
      if (pathname.startsWith("/api/"))
        return await api(req, res, pathname.slice(5));
      const file = pathname === "/" ? "index.html" : pathname.slice(1);
      if (!["GET", "HEAD"].includes(req.method) || !files.has(file))
        fail(404, "Page unavailable.");
      res.setHeader(
        "Content-Type",
        types[file.split(".").pop()] || "application/octet-stream",
      );
      if (req.method === "HEAD") return res.end();
      createReadStream(path.join(root, file))
        .on("error", () => res.destroy())
        .pipe(res);
    } catch (error) {
      respond(res, error.status || 500, {
        error: error.status
          ? error.message
          : "The shop could not complete this request.",
      });
    }
  })
  .listen(Number(process.env.PORT || 3000), process.env.HOST || "0.0.0.0", () =>
    console.log("Comm Clothing is ready on port " + (process.env.PORT || 3000)),
  );
