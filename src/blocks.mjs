// Small building blocks shared by the inner pages.
import { wa, btn } from "./layout.mjs";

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
