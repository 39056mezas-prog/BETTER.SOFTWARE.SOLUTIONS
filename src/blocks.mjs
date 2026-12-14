// Small building blocks shared by the inner pages.
import { wa, btn, PHONE } from "./layout.mjs";

export const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII"];

export const pageHero = ({ label, h1, lead, ctaLang, ctaKey = "default", ctaText, art }) => {
  const text = `${label ? `<p class="label${label.accent ? " accent" : ""}">${label.text || label}</p>` : ""}
    <h1>${h1}</h1>
    ${lead ? `<p class="lead">${lead}</p>` : ""}
    ${ctaLang ? `<div class="hero-actions" data-hero-cta>${btn(wa(ctaLang, ctaKey), ctaText)}</div>` : ""}`;
  return `
<section class="page-hero${art ? " has-art" : ""}">
  <div class="wrap${art ? " page-hero-grid" : ""} reveal">
    ${art ? `<div>${text}</div>${art}` : text}
  </div>
</section>`;
};

// A ruled ledger of items: [title, text]
export const ledger = (items, { numerals = true, h = "h3" } = {}) => `
<${numerals ? "ol" : "ul"} class="ledger${numerals ? "" : " plain"}">
  ${items.map((it, i) => `<li class="reveal">${numerals ? `<span class="numeral">${ROMAN[i]}</span>` : ""}<div><${h} class="ledger-h">${it[0]}</${h}>${it[1] ? `<p>${it[1]}</p>` : ""}${it[2] || ""}</div></li>`).join("")}
</${numerals ? "ol" : "ul"}>`;

export const bullets = (items) => `<ul class="plain-list">${items.map((x) => `<li>${x}</li>`).join("")}</ul>`;

export const section = ({ id, title, intro, body, dark = false, soft = false, narrow = false }) => `
<section class="section${dark ? " dark" : ""}${soft ? " soft" : ""}"${id ? ` id="${id}"` : ""}>
  <div class="wrap${narrow ? " narrow" : ""}">
    ${title ? `<h2 class="reveal section-title">${title}</h2>` : ""}
    ${intro ? `<p class="lead reveal">${intro}</p>` : ""}
    ${body || ""}
  </div>
</section>`;

export const ctaBand = ({ lang, key = "default", title, text, button }) => `
<section class="section dark closing" data-closing>
  <div class="wrap reveal">
    <h2>${title}</h2>
    ${text ? `<p class="lead">${text}</p>` : ""}
    ${btn(wa(lang, key), button)}
  </div>
</section>`;

// Facts still to approve are never shown on the public site. Set SHOW_CONFIRM=1 to see them in a local build.
export const confirm = (txt = "CONFIRM") => (process.env.SHOW_CONFIRM ? `<span class="confirm">${txt}</span>` : "");

// "Tell us about your business": a short form that opens WhatsApp with the message composed. Nothing is stored on the site.
// Without JS the form still works: the browser sends the main field as ?text= to wa.me.
const IDEAS = {
  es: {
    label: "¿No sabes por dónde empezar?",
    h: "Cuéntanos de tu negocio. Te decimos qué podemos digitalizar.",
    p: "Muchos negocios no saben qué se puede hacer con tecnología. Para eso estamos. Escríbenos qué hace tu negocio y qué haces hoy en papel, libretas o Excel, y te respondemos con ideas concretas.",
    biz: "¿Qué hace tu negocio?", bizPh: "Ej. restaurante, taller, empacadora, clínica",
    paper: "¿Qué haces hoy en papel o a mano?", paperPh: "Ej. pedidos en libreta, inventario en Excel, citas por teléfono",
    q: "¿Alguna pregunta? (opcional)", qPh: "Lo que quieras saber",
    send: "Enviar por WhatsApp",
    fine: "Se abre WhatsApp con tu mensaje listo para enviar. Este sitio no guarda nada.",
    exH: "Ideas que solemos proponer",
    ex: [["Pedidos en libreta", "App de pedidos por cliente"], ["Inventario en Excel", "Inventario en tiempo real"], ["Citas por teléfono", "Reservas en línea"], ["Mensajes sin contestar", "Agente de ventas con IA en WhatsApp"], ["Hojas de embarque a mano", "Rastreo de lotes"]],
    intro: "Hola, quiero ideas para modernizar mi negocio.", lBiz: "Mi negocio", lPaper: "Hoy hacemos en papel o a mano", lQ: "Pregunta",
  },
  en: {
    label: "Not sure where to start?",
    h: "Tell us about your business. We'll tell you what we can digitize.",
    p: "Many businesses don't know what technology can do for them. That's what we're here for. Tell us what your business does and what you still do on paper, in notebooks or in spreadsheets, and we'll reply with concrete ideas.",
    biz: "What does your business do?", bizPh: "E.g. restaurant, repair shop, seafood packer, clinic",
    paper: "What do you do on paper or by hand today?", paperPh: "E.g. orders in a notebook, inventory in Excel, bookings by phone",
    q: "Any questions? (optional)", qPh: "Anything you want to know",
    send: "Send on WhatsApp",
    fine: "WhatsApp opens with your message ready to send. This site doesn't store anything.",
    exH: "Ideas we often suggest",
    ex: [["Orders in a notebook", "Order app by client"], ["Inventory in a spreadsheet", "Real-time inventory"], ["Bookings by phone", "Online booking"], ["Unanswered messages", "AI sales agent on WhatsApp"], ["Handwritten shipping sheets", "Lot tracking"]],
    intro: "Hi, I'd like ideas to modernize my business.", lBiz: "My business", lPaper: "What we do on paper or by hand today", lQ: "Question",
  },
};

export const ideasForm = (lang, { soft = true } = {}) => {
  const t = IDEAS[lang];
  const msg = JSON.stringify({ intro: t.intro, biz: t.lBiz, paper: t.lPaper, q: t.lQ }).replace(/"/g, "&quot;");
  return `
<section class="section${soft ? " soft" : ""} ideas" id="ideas" aria-labelledby="ideas-h">
  <div class="wrap ideas-grid">
    <div class="ideas-intro reveal">
      <p class="label accent">${t.label}</p>
      <h2 id="ideas-h">${t.h}</h2>
      <p class="lead" style="margin-top:1.5rem">${t.p}</p>
    </div>
    <div class="ideas-ex reveal">
        <p class="ideas-ex-h">${t.exH}</p>
        <ul>${t.ex.map((e) => `<li><span>${e[0]}</span><b>${e[1]}</b></li>`).join("")}</ul>
    </div>
    <form class="ideas-form reveal" action="https://wa.me/${PHONE}" method="get" target="_blank" data-ideas data-msg="${msg}">
      <label><span>${t.biz}</span><input name="biz" type="text" required autocomplete="organization" placeholder="${t.bizPh}"></label>
      <label><span>${t.paper}</span><textarea name="text" rows="3" required placeholder="${t.paperPh}"></textarea></label>
      <label><span>${t.q}</span><textarea name="q" rows="2" placeholder="${t.qPh}"></textarea></label>
      <button class="btn" type="submit">${t.send}<span class="sr-only"> ${lang === "es" ? "(se abre en una pestaña nueva)" : "(opens in a new tab)"}</span><span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg></span></button>
      <p class="fine">${t.fine}</p>
    </form>
  </div>
</section>`;
};
