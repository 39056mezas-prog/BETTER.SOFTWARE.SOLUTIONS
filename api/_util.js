// Shared helpers for the /api functions (files starting with "_" are not deployed as routes).
const buckets = new Map();

// Basic in-memory rate limit per IP (per warm instance; good enough against casual abuse).
export function limited(req, name, max, windowMs) {
  const ip = String(req.headers["x-forwarded-for"] || req.socket?.remoteAddress || "?").split(",")[0].trim();
  const key = name + ":" + ip;
  const now = Date.now();
  const b = buckets.get(key);
  if (!b || now > b.reset) {
    buckets.set(key, { n: 1, reset: now + windowMs });
    if (buckets.size > 5000) for (const [k, v] of buckets) if (now > v.reset) buckets.delete(k);
    return false;
  }
  b.n++;
  return b.n > max;
}

export function send(res, code, obj) {
  res.statusCode = code;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  res.end(JSON.stringify(obj));
}

// Reads a JSON body with a size cap. Works with Vercel's parsed req.body or a raw stream.
export async function readJson(req, maxBytes) {
  const len = Number(req.headers["content-length"] || 0);
  if (len > maxBytes) throw Object.assign(new Error("too large"), { code: 413 });
  let body = req.body;
  if (body === undefined) {
    const chunks = [];
    let size = 0;
    for await (const c of req) {
      size += c.length;
      if (size > maxBytes) throw Object.assign(new Error("too large"), { code: 413 });
      chunks.push(c);
    }
    body = Buffer.concat(chunks).toString("utf8");
  }
  if (Buffer.isBuffer(body)) body = body.toString("utf8");
  if (typeof body === "string") {
    if (body.length > maxBytes) throw Object.assign(new Error("too large"), { code: 413 });
    try { body = JSON.parse(body || "{}"); } catch { throw Object.assign(new Error("bad json"), { code: 400 }); }
  }
  if (!body || typeof body !== "object" || Array.isArray(body)) throw Object.assign(new Error("bad body"), { code: 400 });
  if (JSON.stringify(body).length > maxBytes) throw Object.assign(new Error("too large"), { code: 413 });
  return body;
}

// Plain text only: drop tags and control characters, collapse whitespace, cap length.
export function clean(v, max, multiline = false) {
  if (v == null) return "";
  let s = String(v).replace(/<[^>]*>/g, "").replace(/[<>]/g, "");
  s = s.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "");
  s = multiline ? s.replace(/[ \t]+/g, " ").replace(/\n{3,}/g, "\n\n") : s.replace(/\s+/g, " ");
  return s.trim().slice(0, max);
}

export async function fetchWithTimeout(url, opts, ms) {
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), ms);
  try { return await fetch(url, { ...opts, signal: ctrl.signal }); } finally { clearTimeout(t); }
}
