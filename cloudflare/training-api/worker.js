/* 5041 Training API — Cloudflare Worker
 *
 * Setup steps are in README.md in this folder.
 *
 * Binding:  DB = the 5041-training D1 database
 * Secrets:  ADMIN_PASSWORD   the mentor password for training-admin.html
 *           SESSION_SECRET   long random text; signs logins
 *           CODE_SECRET      long random text; protects stored access codes
 *
 * Never put the secrets in this file. This repository is public.
 */

const ALLOWED_ORIGINS = new Set(["https://5041cybears.github.io"]);

const STUDENT_SESSION_HOURS = 24 * 30;
const ADMIN_SESSION_HOURS = 8;
const FAILURE_WINDOW_SECONDS = 15 * 60;
const STUDENT_MAX_FAILURES = 10;
const ADMIN_MAX_FAILURES = 10;
const PASSING_FRACTION = 0.85;
const MAX_BODY_CHARS = 60000;

// No 0/O, 1/I/L or U, so codes are easy to read aloud and copy by hand.
const CODE_ALPHABET = "23456789ABCDEFGHJKMNPQRSTVWXYZ";

class HttpError extends Error {
  constructor(status, message) { super(message); this.status = status; }
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin") || "";
    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: corsHeaders(origin) });
    }
    try {
      return json(await route(request, env), 200, origin);
    } catch (error) {
      if (error instanceof HttpError) {
        return json({ ok: false, error: error.message }, error.status, origin);
      }
      console.error(error);
      return json({ ok: false, error: "Server error. Try again in a minute." }, 500, origin);
    }
  }
};

async function route(request, env) {
  const { pathname } = new URL(request.url);
  const method = request.method;

  if (pathname === "/health" && method === "GET") {
    const row = await env.DB.prepare("SELECT COUNT(*) AS n FROM sqlite_master WHERE type = 'table' AND name IN ('students','module_progress','module_completions','mentor_signoffs','login_failures')").first();
    return {
      ok: true,
      databaseReady: row.n === 5,
      secretsReady: Boolean(env.ADMIN_PASSWORD && env.SESSION_SECRET && env.CODE_SECRET)
    };
  }

  if (!env.ADMIN_PASSWORD || !env.SESSION_SECRET || !env.CODE_SECRET) {
    throw new HttpError(503, "The training server is not set up yet.");
  }

  if (pathname === "/login" && method === "POST") return studentLogin(request, env);
  if (pathname === "/admin/login" && method === "POST") return adminLogin(request, env);

  if (pathname.startsWith("/admin/")) {
    const session = await readSession(request, env);
    if (!session || session.role !== "admin") throw new HttpError(401, "Mentor sign-in required.");
    return adminRoute(request, env, pathname, method);
  }

  const student = await requireStudent(request, env);
  return studentRoute(request, env, pathname, method, student);
}

/* ---------- Student sign-in and progress ---------- */

async function studentLogin(request, env) {
  const body = await readBody(request);
  const username = clean(body.username, 40).toLowerCase();
  const code = normalizeCode(body.code);
  if (!username || !code) throw new HttpError(400, "Enter your username and access code.");

  const bucket = "student:" + username;
  await checkFailures(env, bucket, STUDENT_MAX_FAILURES);

  const student = await env.DB.prepare("SELECT * FROM students WHERE username = ?1").bind(username).first();
  // Hash even when the username is unknown, so both cases look the same.
  const hash = await hashCode(code, student ? student.code_salt : "none", env);
  if (!student || !student.active || !safeEqual(hash, student.code_hash)) {
    await recordFailure(env, bucket);
    throw new HttpError(401, "That username and access code don't match. Ask a mentor if you need a new code.");
  }

  await env.DB.batch([
    env.DB.prepare("DELETE FROM login_failures WHERE bucket = ?1").bind(bucket),
    env.DB.prepare("UPDATE students SET last_seen_at = CURRENT_TIMESTAMP WHERE id = ?1").bind(student.id)
  ]);
  const token = await signSession(
    { role: "student", id: student.id, v: student.session_version }, STUDENT_SESSION_HOURS, env);
  return { ok: true, token, student: publicStudent(student) };
}

async function requireStudent(request, env) {
  const session = await readSession(request, env);
  if (!session || session.role !== "student") throw new HttpError(401, "Please sign in.");
  const student = await env.DB.prepare("SELECT * FROM students WHERE id = ?1").bind(session.id).first();
  if (!student || !student.active || student.session_version !== session.v) {
    throw new HttpError(401, "Your sign-in has ended. Please sign in again.");
  }
  return student;
}

async function studentRoute(request, env, pathname, method, student) {
  if (pathname === "/me" && method === "GET") {
    const [progress, completions, signoffs] = await env.DB.batch([
      env.DB.prepare("SELECT module_id AS moduleId, steps_done AS stepsDone, steps_total AS stepsTotal, updated_at AS updatedAt FROM module_progress WHERE student_id = ?1 ORDER BY updated_at DESC").bind(student.id),
      env.DB.prepare("SELECT module_id AS moduleId, score, total, completed_at AS completedAt FROM module_completions WHERE student_id = ?1").bind(student.id),
      env.DB.prepare("SELECT module_id AS moduleId, skill_id AS skillId, mentor_name AS mentorName, signed_at AS signedAt FROM mentor_signoffs WHERE student_id = ?1").bind(student.id)
    ]);
    return {
      ok: true, student: publicStudent(student),
      progress: progress.results, completions: completions.results, signoffs: signoffs.results
    };
  }

  const progressMatch = pathname.match(/^\/progress\/([^/]+)$/);
  if (progressMatch) {
    const moduleId = checkId(progressMatch[1]);
    if (method === "GET") {
      const row = await env.DB.prepare("SELECT state FROM module_progress WHERE student_id = ?1 AND module_id = ?2").bind(student.id, moduleId).first();
      return { ok: true, state: row ? JSON.parse(row.state) : null };
    }
    if (method === "PUT") {
      const body = await readBody(request);
      if (!body.state || typeof body.state !== "object" || Array.isArray(body.state)) throw new HttpError(400, "Invalid progress.");
      await env.DB.prepare(`
        INSERT INTO module_progress (student_id, module_id, state, steps_done, steps_total)
        VALUES (?1, ?2, ?3, ?4, ?5)
        ON CONFLICT (student_id, module_id) DO UPDATE SET
          state = excluded.state, steps_done = excluded.steps_done,
          steps_total = excluded.steps_total, updated_at = CURRENT_TIMESTAMP
      `).bind(student.id, moduleId, JSON.stringify(body.state), count(body.stepsDone), count(body.stepsTotal)).run();
      return { ok: true };
    }
  }

  const completeMatch = pathname.match(/^\/complete\/([^/]+)$/);
  if (completeMatch && method === "POST") {
    const moduleId = checkId(completeMatch[1]);
    const body = await readBody(request);
    const score = count(body.score);
    const total = count(body.total);
    if (total < 5 || score > total || score / total < PASSING_FRACTION) throw new HttpError(400, "That is not a passing score.");
    // Keep the date of the first pass and the best score.
    await env.DB.prepare(`
      INSERT INTO module_completions (student_id, module_id, score, total) VALUES (?1, ?2, ?3, ?4)
      ON CONFLICT (student_id, module_id) DO UPDATE SET score = excluded.score, total = excluded.total
      WHERE excluded.score * module_completions.total > module_completions.score * excluded.total
    `).bind(student.id, moduleId, score, total).run();
    return { ok: true };
  }

  throw new HttpError(404, "Not found.");
}

/* ---------- Mentor admin ---------- */

async function adminLogin(request, env) {
  const body = await readBody(request);
  const bucket = "admin:" + (request.headers.get("CF-Connecting-IP") || "unknown");
  await checkFailures(env, bucket, ADMIN_MAX_FAILURES);
  // Compare hashes so the check takes the same time for any password.
  const [given, expected] = await Promise.all([
    hmacHex(String(body.password || ""), env.SESSION_SECRET),
    hmacHex(env.ADMIN_PASSWORD, env.SESSION_SECRET)
  ]);
  if (!safeEqual(given, expected)) {
    await recordFailure(env, bucket);
    throw new HttpError(401, "Incorrect mentor password.");
  }
  await env.DB.prepare("DELETE FROM login_failures WHERE bucket = ?1").bind(bucket).run();
  return { ok: true, token: await signSession({ role: "admin" }, ADMIN_SESSION_HOURS, env) };
}

async function adminRoute(request, env, pathname, method) {
  if (pathname === "/admin/overview" && method === "GET") {
    const [students, progress, completions, signoffs] = await env.DB.batch([
      env.DB.prepare("SELECT id, username, display_name AS name, program, active, created_at AS createdAt, last_seen_at AS lastSeenAt FROM students ORDER BY display_name COLLATE NOCASE"),
      env.DB.prepare("SELECT student_id AS studentId, module_id AS moduleId, steps_done AS stepsDone, steps_total AS stepsTotal, updated_at AS updatedAt FROM module_progress"),
      env.DB.prepare("SELECT student_id AS studentId, module_id AS moduleId, score, total, completed_at AS completedAt FROM module_completions"),
      env.DB.prepare("SELECT id, student_id AS studentId, module_id AS moduleId, skill_id AS skillId, mentor_name AS mentorName, signed_at AS signedAt FROM mentor_signoffs")
    ]);
    return {
      ok: true,
      students: students.results.map((s) => ({ ...s, active: Boolean(s.active) })),
      progress: progress.results, completions: completions.results, signoffs: signoffs.results
    };
  }

  // Create up to 15 logins per call; the admin page sends longer lists in groups.
  if (pathname === "/admin/students" && method === "POST") {
    const body = await readBody(request);
    const program = checkProgram(body.program);
    const names = (Array.isArray(body.names) ? body.names : []).map((n) => clean(n, 60)).filter(Boolean);
    if (!names.length || names.length > 15) throw new HttpError(400, "Send between 1 and 15 names.");

    const existing = await env.DB.prepare("SELECT username FROM students").all();
    const taken = new Set(existing.results.map((r) => r.username.toLowerCase()));
    const created = [];
    const statements = [];
    for (const name of names) {
      const username = makeUsername(name, taken);
      const { code, salt, hash } = await newCode(env);
      created.push({ name, username, code });
      statements.push(env.DB.prepare("INSERT INTO students (username, display_name, program, code_salt, code_hash) VALUES (?1, ?2, ?3, ?4, ?5)").bind(username, name, program, salt, hash));
    }
    await env.DB.batch(statements);
    return { ok: true, created };
  }

  const codeMatch = pathname.match(/^\/admin\/students\/(\d+)\/new-code$/);
  if (codeMatch && method === "POST") {
    const student = await findStudent(env, codeMatch[1]);
    const { code, salt, hash } = await newCode(env);
    await env.DB.batch([
      env.DB.prepare("UPDATE students SET code_salt = ?1, code_hash = ?2, session_version = session_version + 1 WHERE id = ?3").bind(salt, hash, student.id),
      env.DB.prepare("DELETE FROM login_failures WHERE bucket = ?1").bind("student:" + student.username.toLowerCase())
    ]);
    return { ok: true, name: student.display_name, username: student.username, code };
  }

  const studentMatch = pathname.match(/^\/admin\/students\/(\d+)$/);
  if (studentMatch) {
    const student = await findStudent(env, studentMatch[1]);
    if (method === "PATCH") {
      const body = await readBody(request);
      const name = body.name === undefined ? student.display_name : clean(body.name, 60);
      const program = body.program === undefined ? student.program : checkProgram(body.program);
      const active = typeof body.active === "boolean" ? Number(body.active) : student.active;
      if (!name) throw new HttpError(400, "Name cannot be blank.");
      const endSessions = student.active && !active ? 1 : 0;
      await env.DB.prepare("UPDATE students SET display_name = ?1, program = ?2, active = ?3, session_version = session_version + ?4 WHERE id = ?5").bind(name, program, active, endSessions, student.id).run();
      return { ok: true };
    }
    if (method === "DELETE") {
      await env.DB.batch([
        ...["module_progress", "module_completions", "mentor_signoffs"].map((table) =>
          env.DB.prepare(`DELETE FROM ${table} WHERE student_id = ?1`).bind(student.id)),
        env.DB.prepare("DELETE FROM students WHERE id = ?1").bind(student.id)
      ]);
      return { ok: true };
    }
  }

  if (pathname === "/admin/signoffs" && method === "POST") {
    const body = await readBody(request);
    const student = await findStudent(env, body.studentId);
    const mentor = clean(body.mentorName, 60);
    if (!mentor) throw new HttpError(400, "Enter the name of the mentor signing off.");
    await env.DB.prepare(`
      INSERT INTO mentor_signoffs (student_id, module_id, skill_id, mentor_name) VALUES (?1, ?2, ?3, ?4)
      ON CONFLICT (student_id, module_id, skill_id) DO NOTHING
    `).bind(student.id, checkId(body.moduleId), checkId(body.skillId), mentor).run();
    return { ok: true };
  }

  const signoffMatch = pathname.match(/^\/admin\/signoffs\/(\d+)$/);
  if (signoffMatch && method === "DELETE") {
    await env.DB.prepare("DELETE FROM mentor_signoffs WHERE id = ?1").bind(Number(signoffMatch[1])).run();
    return { ok: true };
  }

  throw new HttpError(404, "Not found.");
}

async function findStudent(env, id) {
  const student = await env.DB.prepare("SELECT * FROM students WHERE id = ?1").bind(Number(id) || 0).first();
  if (!student) throw new HttpError(404, "Student not found.");
  return student;
}

/* ---------- Failed sign-in limits ---------- */

async function checkFailures(env, bucket, limit) {
  const row = await env.DB.prepare("SELECT failures, window_start FROM login_failures WHERE bucket = ?1").bind(bucket).first();
  if (row && row.failures >= limit && nowSeconds() - row.window_start < FAILURE_WINDOW_SECONDS) {
    throw new HttpError(429, "Too many tries. Wait 15 minutes, or ask a mentor for a new code.");
  }
}

async function recordFailure(env, bucket) {
  const now = nowSeconds();
  const cutoff = now - FAILURE_WINDOW_SECONDS;
  await env.DB.batch([
    env.DB.prepare("DELETE FROM login_failures WHERE window_start <= ?1").bind(cutoff),
    env.DB.prepare("INSERT INTO login_failures (bucket, failures, window_start) VALUES (?1, 1, ?2) ON CONFLICT (bucket) DO UPDATE SET failures = failures + 1").bind(bucket, now)
  ]);
}

/* ---------- Access codes and sessions ---------- */

// Codes are random (about 39 bits), never chosen by students, so a keyed hash
// is enough and stays inside the free plan's small CPU limit.
async function newCode(env) {
  let raw = "";
  while (raw.length < 8) {
    for (const byte of crypto.getRandomValues(new Uint8Array(16))) {
      // Skip the uneven tail so every character is equally likely.
      if (byte < 240 && raw.length < 8) raw += CODE_ALPHABET[byte % CODE_ALPHABET.length];
    }
  }
  const salt = crypto.randomUUID();
  return { code: raw.slice(0, 4) + "-" + raw.slice(4), salt, hash: await hashCode(raw, salt, env) };
}

function normalizeCode(value) {
  return String(value || "").toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 20);
}

function hashCode(code, salt, env) {
  return hmacHex(salt + ":" + code, env.CODE_SECRET);
}

async function signSession(data, hours, env) {
  const payload = base64Url(JSON.stringify({ ...data, exp: nowSeconds() + hours * 3600 }));
  return payload + "." + await hmacHex(payload, env.SESSION_SECRET);
}

async function readSession(request, env) {
  const [, token = ""] = (request.headers.get("Authorization") || "").match(/^Bearer (.+)$/) || [];
  const [payload, signature] = token.split(".");
  if (!payload || !signature || !safeEqual(signature, await hmacHex(payload, env.SESSION_SECRET))) return null;
  const session = JSON.parse(atob(payload.replaceAll("-", "+").replaceAll("_", "/")));
  return session.exp > nowSeconds() ? session : null;
}

async function hmacHex(value, secret) {
  const encoder = new TextEncoder();
  const key = await crypto.subtle.importKey("raw", encoder.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const signature = await crypto.subtle.sign("HMAC", key, encoder.encode(value));
  return [...new Uint8Array(signature)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

function safeEqual(a, b) {
  if (typeof a !== "string" || typeof b !== "string" || a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

/* ---------- Small helpers ---------- */

function makeUsername(name, taken) {
  const parts = name.normalize("NFKD").replace(/[^\p{L}\p{N}\s-]/gu, "").toLowerCase().split(/[\s-]+/)
    .map((p) => p.replace(/[^a-z0-9]/g, "")).filter(Boolean);
  const base = (parts.length ? parts[0] + (parts.length > 1 ? parts[parts.length - 1][0] : "") : "student").slice(0, 30);
  let username = base;
  for (let n = 2; taken.has(username); n++) username = base + n;
  taken.add(username);
  return username;
}

async function readBody(request) {
  const text = await request.text();
  if (text.length > MAX_BODY_CHARS) throw new HttpError(413, "That request is too large.");
  try {
    const body = JSON.parse(text);
    if (body && typeof body === "object") return body;
  } catch { /* handled below */ }
  throw new HttpError(400, "Invalid request.");
}

function checkId(value) {
  if (!/^[a-z0-9-]{1,80}$/i.test(String(value || ""))) throw new HttpError(400, "Invalid module or skill.");
  return String(value);
}

function checkProgram(value) {
  if (!["FRC", "FTC"].includes(value)) throw new HttpError(400, "Program must be FRC or FTC.");
  return value;
}

function count(value) {
  const n = Math.floor(Number(value));
  return Number.isFinite(n) && n >= 0 ? Math.min(n, 1000) : 0;
}

function publicStudent(s) { return { id: s.id, username: s.username, name: s.display_name, program: s.program }; }
function clean(value, max) { return value == null ? "" : String(value).replace(/\s+/g, " ").trim().slice(0, max); }
function nowSeconds() { return Math.floor(Date.now() / 1000); }
function base64Url(text) { return btoa(text).replaceAll("+", "-").replaceAll("/", "_").replace(/=+$/, ""); }

function corsHeaders(origin) {
  const headers = {
    "Access-Control-Allow-Methods": "GET, POST, PUT, PATCH, DELETE, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, Authorization",
    "Access-Control-Max-Age": "86400",
    "Vary": "Origin"
  };
  if (ALLOWED_ORIGINS.has(origin)) headers["Access-Control-Allow-Origin"] = origin;
  return headers;
}

function json(data, status, origin) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=UTF-8",
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
      ...corsHeaders(origin)
    }
  });
}
