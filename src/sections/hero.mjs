// Home hero: a stack of paperwork bursts and scatters across the stage, and the
// headline is set in the spaces the papers leave. Papers are decorative DOM
// (aria-hidden). Their resting places are authored below as percentages of the
// stage, so the no-JS and reduced-motion views show the same composition.
// hero.js animates them from a single stack to those places, then lets scroll
// carry them out of the frame.
import { wa, ICON } from "../layout.mjs";

const COPY = {
  es: {
    l1: "Saca el <em>papel</em>",
    l2: "de tu negocio.",
    sub: "Lo que hoy haces en libretas, papeles o Excel, lo convertimos en sistemas digitales que todo tu equipo usa. ¿No sabes qué se puede hacer? Cuéntanos de tu negocio y te mostramos cómo.",
    cta: "Cuéntanos de tu negocio",
    wa: "Escríbenos por WhatsApp",
    newTab: "(se abre WhatsApp en otra pestaña)",
    inv: "FACTURA", paid: "PAGADO", order: "PEDIDO", page: "Hoja 1 de 4", rcpt: "TICKET", inventory: "INVENTARIO",
  },
  en: {
    l1: "Take the <em>paper</em>",
    l2: "out of your business.",
    sub: "What you track today in notebooks, paperwork or spreadsheets, we turn into digital systems your whole team uses. Not sure what's possible? Tell us about your business and we'll show you how.",
    cta: "Tell us about your business",
    wa: "Message us on WhatsApp",
    newTab: "(opens WhatsApp in a new tab)",
    inv: "INVOICE", paid: "PAID", order: "ORDER", page: "Page 1 of 4", rcpt: "RECEIPT", inventory: "INVENTORY",
  },
};

// Seeded scribbles: handwriting-like strokes, built once and reused with <use>.
function rng(seed) {
  let s = seed >>> 0;
  return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
}
function scribble(seed, len = 118) {
  const r = rng(seed);
  let x = 1 + r() * 3, d = `M${x.toFixed(1)} 6`;
  while (x < len) {
    const letters = 2 + Math.floor(r() * 6);
    for (let i = 0; i < letters && x < len; i++) {
      const w = 2.2 + r() * 2.2, h = 2.5 + r() * 3.2, tall = r() < 0.18 ? 2.6 : 0;
      d += `c${(w * 0.2).toFixed(1)} ${(-h - tall).toFixed(1)} ${(w * 0.9).toFixed(1)} ${(-h - tall).toFixed(1)} ${w.toFixed(1)} 0`;
      x += w;
    }
    const gap = 3 + r() * 3;
    x += gap;
    if (x < len) d += `m${gap.toFixed(1)} ${(r() * 0.8 - 0.4).toFixed(1)}`;
  }
  return d;
}

const SPRITE = `<svg class="hp-sprite" width="0" height="0" focusable="false">
  ${[11, 23, 37, 41, 53, 67].map((s, i) => `<symbol id="hs${i}" viewBox="0 0 120 9"><path d="${scribble(s, i % 3 === 2 ? 70 : 116)}" fill="none" stroke="currentColor" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round"/></symbol>`).join("")}
  <symbol id="hck" viewBox="0 0 12 12"><path d="M2 6.5 5 9.5 10.5 2" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></symbol>
  <symbol id="hsig" viewBox="0 0 60 20"><path d="M3 14c6-12 9-12 7-2s3 2 6-4 3 6 7 3 4-6 6-2 4 4 9-2 3 6 8 3 5-3 9-4" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></symbol>
  <symbol id="hclip" viewBox="0 0 14 40"><path d="M10 12v18a3.5 3.5 0 0 1-7 0V7a5 5 0 0 1 10 0v24a6.5 6.5 0 0 1-13 0V14" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></symbol>
</svg>`;

const use = (id, cls = "") => `<svg class="${cls}" viewBox="0 0 120 9"><use href="#${id}"/></svg>`;
const lines = (ids) => ids.map((n) => use("hs" + n)).join("");

// Sheet interiors, by type. Units are em of the sheet's font-size.
const BODY = {
  inv: (c, n) => `<b class="hd">${c.inv}</b><i class="no">No. ${n} · 12/03</i><span class="tb"></span><span class="tt"></span>${n % 2 ? `<b class="stamp">${c.paid}</b>` : `<svg class="sig"><use href="#hsig"/></svg>`}`,
  list: (c, n) => `<span class="sc">${lines(n % 2 ? [0, 3, 1, 4, 2] : [4, 1, 5, 0, 3, 2])}</span>`,
  sheet: (c, n) => `<b class="hd">${c.inventory}.xlsx</b><span class="grid"></span><i class="pg">${c.page}</i>`,
  note: (c, n) => `<span class="sc">${lines(n % 2 ? [2, 0, 5] : [1, 5, 3])}</span>`,
  rcpt: (c, n) => `<span class="rc"><b class="hd">${c.rcpt}</b><span class="rl"></span><span class="rt"></span></span>`,
  form: (c, n) => `<b class="hd">${c.order} ${n}</b><span class="fm"><svg><use href="#hck"/></svg><svg><use href="#hck"/></svg><i></i><svg><use href="#hck"/></svg></span><span class="sc">${lines([0, 2])}</span>`,
};

// [type, desktop x%, y%, rotation, mobile x%, y%, rotation (null = desktop only), extras]
// Desktop text sits top-left (line 1) and in the right column (line 2, lead,
// buttons); papers fill the top-right, the lower-left floor and the bottom edge.
const SHEETS = [
  ["inv",   66, 17, -8,   20, 52, -10, "clip"],
  ["list",  82, 14, 7,    56, 46, 6, "blue"],
  ["rcpt",  95, 23, 13,   89, 42, 14, ""],
  ["sheet", 57, 8, -3,    null],
  ["note",  73, 27, 11,   95, 92, -15, "tape"],
  ["inv",   12, 55, -12,  null, 0, 0, "fold"],
  ["sheet", 28, 66, 5,    70, 86, -5, ""],
  ["list",  8, 82, 8,     null, 0, 0, ""],
  ["form",  23, 90, -6,   4, 94, -8, "clip"],
  ["note",  36, 49, -14,  34, 92, 12, ""],
  ["rcpt",  40, 80, 9,    null],
  ["inv",   2, 38, 18,    -4, 34, 9, ""],
  ["list",  33, 99, -10,  null, 0, 0, "blue fold"],
  ["note",  14, 100, 22,  null],
  ["sheet", 3, 98, -4,    null],
  ["inv",   52, 92, 7,    null, 0, 0, "fold"],
  ["form",  64, 99, -9,   null],
  ["note",  76, 87, 15,   null, 0, 0, "tape"],
  ["sheet", 88, 95, -5,   null],
  ["list",  98, 82, 12,   103, 72, -12, ""],
  ["list",  99, 50, -7,   null, 0, 0, "blue"],
  ["note",  94, 66, 6,    null],
  ["note",  3, 13, -10,   null],
  ["list",  44, 5, 4,     null],
  ["inv",   27, 5, -5,    null, 0, 0, "clip"],
  ["rcpt",  45, 100, -14, 40, 40, -6, ""],
  ["form",  100, 33, 9,   null],
  ];

function sheets(lang) {
  const c = COPY[lang];
  return SHEETS.map(([type, x, y, r, mx, my, mr, extra = ""], i) => {
    const n = String(411 + i * 7).padStart(4, "0");
    const mobile = mx !== null && mx !== undefined;
    const pos = `--x:${x}%;--y:${y}%;--r:${r}deg;--mx:${mobile ? mx : x}%;--my:${mobile ? my : y}%;--mr:${mobile ? mr : r}deg`;
    const cls = ["hp", "hp-" + type, mobile ? "" : "hp-d", ...extra.split(" ").filter(Boolean).map((e) => "is-" + e)].filter(Boolean).join(" ");
    const clip = extra.includes("clip") ? `<svg class="pclip"><use href="#hclip"/></svg>` : "";
    return `<div class="${cls}" style="${pos}">${BODY[type](c, n)}${clip}</div>`;
  }).join("");
}

export const heroSection = (lang) => {
  const c = COPY[lang];
  const down = ICON.arrow.replace('d="M7 17 17 7M8 7h9v9"', 'd="M12 5v14M6 13l6 6 6-6"');
  return `<section class="hero hero-paper" data-hero aria-labelledby="hero-h">
<script>(function(d){try{if(!matchMedia("(prefers-reduced-motion: reduce)").matches&&"IntersectionObserver"in window){d.classList.add("hero-anim");setTimeout(function(){if(!window.__heroLive)d.classList.remove("hero-anim")},2500)}}catch(e){}})(document.documentElement)</script>
  <div class="hero-stage" aria-hidden="true">${SPRITE}<div class="hero-papers">${sheets(lang)}</div></div>
  <div class="wrap hero-copy">
    <h1 id="hero-h" class="hero-h"><span class="hl hl1"><span>${c.l1}</span></span> <span class="hl hl2"><span>${c.l2}</span></span></h1>
    <div class="hero-side">
      <p class="hero-lead">${c.sub}</p>
      <div class="hero-cta" data-hero-cta>
        <a class="btn" href="#ideas">${c.cta}<span class="ic">${down}</span></a>
        <a class="link-arrow hero-wa" href="${wa(lang)}" target="_blank" rel="noopener">${ICON.chat}${c.wa}<span class="sr-only"> ${c.newTab}</span></a>
      </div>
    </div>
  </div>
</section>`;
};
