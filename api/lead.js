// POST /api/lead  { business, paper_today, name, whatsapp, email, question, transcript, lang, page }
// Email via Resend if RESEND_API_KEY + SALES_TO + SALES_FROM are set.
// CRM row in Supabase table `prospectos` if SUPABASE_URL + SUPABASE_SERVICE_KEY are set (see prospectos.sql).
// Nothing set: 202 { stored: false } (the widget already handed the lead to WhatsApp).
import { limited, send, readJson, clean, fetchWithTimeout } from "./_util.js";

const EMAIL_RE = /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]{2,}$/;

export default async function handler(req, res) {
  if (req.method !== "POST") { res.setHeader("Allow", "POST"); return send(res, 405, { error: "method" }); }
  if (limited(req, "lead", 5, 10 * 60_000)) return send(res, 429, { error: "rate" });

  let b;
  try { b = await readJson(req, 32_000); } catch (e) { return send(res, e.code || 400, { error: "body" }); }
  if (b.website) return send(res, 202, { stored: false }); // honeypot

  const lead = {
    name: clean(b.name, 80),
    whatsapp: clean(b.whatsapp, 30),
    email: clean(b.email, 120).toLowerCase(),
    business: clean(b.business, 120),
    paper_today: clean(b.paper_today, 300),
    question: clean(b.question, 1000, true),
    lang: b.lang === "en" ? "en" : "es",
    page: clean(b.page, 200),
    transcript: (Array.isArray(b.transcript) ? b.transcript : []).slice(-40)
      .map((m) => ({ r: m && m.r === "user" ? "user" : "bot", t: clean(m && m.t, 1000, true) }))
      .filter((m) => m.t),
  };
  if (lead.email && !EMAIL_RE.test(lead.email)) lead.email = "";
  const digits = lead.whatsapp.replace(/\D/g, "");
  if (digits.length < 10 || digits.length > 15) lead.whatsapp = "";
  if (lead.name.length < 2 || (!lead.email && !lead.whatsapp)) return send(res, 400, { error: "fields" });

  const env = process.env;
  const canMail = env.RESEND_API_KEY && env.SALES_TO && env.SALES_FROM;
  const canDb = env.SUPABASE_URL && env.SUPABASE_SERVICE_KEY;
  if (!canMail && !canDb) return send(res, 202, { stored: false });

  const jobs = [];
  if (canDb) {
    jobs.push(fetchWithTimeout(`${env.SUPABASE_URL.replace(/\/$/, "")}/rest/v1/prospectos`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        apikey: env.SUPABASE_SERVICE_KEY,
        Authorization: `Bearer ${env.SUPABASE_SERVICE_KEY}`,
        Prefer: "return=minimal",
      },
      body: JSON.stringify({ ...lead, whatsapp: lead.whatsapp || null, email: lead.email || null }),
    }, 8000).then((r) => { if (!r.ok) throw new Error("db " + r.status); return "db"; }));
  }
  if (canMail) {
    const mail = (payload) => fetchWithTimeout("https://api.resend.com/emails", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${env.RESEND_API_KEY}` },
      body: JSON.stringify({ from: env.SALES_FROM, ...payload }),
    }, 8000).then((r) => { if (!r.ok) throw new Error("mail " + r.status); return "mail"; });

    const lines = [
      `Nuevo prospecto desde el chat del sitio (${lead.lang.toUpperCase()}, ${lead.page || "/"})`,
      "",
      `Nombre: ${lead.name}`,
      `WhatsApp: ${lead.whatsapp || "-"}`,
      `Correo: ${lead.email || "-"}`,
      `Negocio: ${lead.business || "-"}`,
      `En papel hoy: ${lead.paper_today || "-"}`,
      `Pregunta: ${lead.question || "-"}`,
      "",
      "Conversación:",
      ...lead.transcript.map((m) => `${m.r === "user" ? "Cliente" : "Papelito"}: ${m.t}`),
    ];
    jobs.push(mail({
      to: env.SALES_TO.split(",").map((s) => s.trim()).filter(Boolean),
      subject: `Nuevo prospecto: ${lead.name}${lead.business ? " · " + lead.business : ""}`,
      text: lines.join("\n"),
      ...(lead.email ? { reply_to: lead.email } : {}),
    }));
    if (lead.email) {
      const en = lead.lang === "en";
      jobs.push(mail({
        to: [lead.email],
        subject: en ? "We got your request · BSS" : "Recibimos tu solicitud · BSS",
        text: en
          ? `Hi ${lead.name},\n\nThanks for writing to BSS. We received your request and someone from our team will reach out soon to understand your business. Every project is quoted in writing.\n\nBSS · Better Software Solutions\nEnsenada, Baja California`
          : `Hola ${lead.name}:\n\nGracias por escribir a BSS. Recibimos tu solicitud y alguien del equipo te contactará pronto para entender tu negocio. Cada proyecto se cotiza por escrito.\n\nBSS · Better Software Solutions\nEnsenada, Baja California`,
      }));
    }
  }

  const results = await Promise.allSettled(jobs);
  const ok = results.filter((r) => r.status === "fulfilled").map((r) => r.value);
  results.filter((r) => r.status === "rejected").forEach((r) => console.error("lead:", r.reason?.message));
  if (!ok.length) return send(res, 502, { stored: false });
  return send(res, 200, { stored: ok.includes("db"), emailed: ok.includes("mail") });
}
