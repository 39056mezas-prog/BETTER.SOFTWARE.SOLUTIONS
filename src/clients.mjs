// Client logos and work images. Drop files into public/assets/clients/<slug>/ and rebuild.
// Naming (see _LEEME.txt in each folder):
//   logo.svg|png|webp        logo on light backgrounds
//   logo-light.svg|png|webp  optional white logo for dark backgrounds
//   work-1 ... work-8        .jpg|.jpeg|.png|.webp  screenshots, photos, mockups
// Nothing is shown for files that are missing, so the site never has empty boxes.
import { existsSync, readdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
export const CLIENT_DIR = join(here, "..", "public", "assets", "clients");
const IMG = ["svg", "png", "webp", "jpg", "jpeg"];

// kind: "software" = case study with its own entry; "brand" = design and web projects
export const CLIENTS = [
  { slug: "propesa", plate: true, name: "PROPESA", kind: "software", role: { es: "App de lotes y embarques", en: "Lot and shipment app" } },
  { slug: "las-palmas", plate: true, name: { es: "Club de Pádel Las Palmas", en: "Las Palmas Padel Club" }, kind: "software", role: { es: "Sitio 3D con reservas", en: "3D site with booking" } },
  { slug: "autos-frontera", name: "Autos Frontera", kind: "software", role: { es: "Sistema de control y catálogo", en: "Control system and catalog" } },
  { slug: "lunar-painting", name: "Lunar Painting", kind: "brand", role: { es: "Sitio web", en: "Website" } },
  { slug: "key-lime-maritime", name: "Key Lime Maritime", kind: "brand", role: { es: "Tarjetas, rotulación de vehículo y sitio web", en: "Business cards, vehicle graphics and website" } },
  { slug: "metz-mods", plate: true, name: "Metz Mods", kind: "brand", role: { es: "Logotipo, sitio web y anuncios", en: "Logo, website and ads" } },
  { slug: "yahweh-arena", name: "Yahweh Arena", kind: "brand", role: { es: "Logotipo y sitio web", en: "Logo and website" } },
  { slug: "am-electrical", name: "AM Electrical", kind: "brand", role: { es: "Logotipo y sitio web", en: "Logo and website" }, confirm: true },
];

const nameOf = (c, lang) => (typeof c.name === "string" ? c.name : c.name[lang]);
const find = (slug, base) => {
  for (const ext of IMG) if (existsSync(join(CLIENT_DIR, slug, `${base}.${ext}`))) return `/assets/clients/${slug}/${base}.${ext}`;
  return null;
};
export const logoOf = (slug, light = false) => (light && find(slug, "logo-light")) || find(slug, "logo");
export const worksOf = (slug) => Array.from({ length: 8 }, (_, i) => find(slug, `work-${i + 1}`)).filter(Boolean);
export const clientsOf = (kind) => CLIENTS.filter((c) => c.kind === kind);

export const gallery = (c, lang) => {
  const w = worksOf(c.slug);
  if (!w.length) return "";
  return `<ul class="gallery">${w.map((src, i) => `<li><img src="${src}" alt="${nameOf(c, lang)} ${i + 1}" loading="lazy" decoding="async"></li>`).join("")}</ul>`;
};

export const logoWall = (lang, title) => {
  const items = CLIENTS.map((c) => ({ c, src: logoOf(c.slug) })).filter((x) => x.src);
  if (!items.length) return "";
  return `<section class="section soft" aria-labelledby="wall-h"><div class="wrap">
  <h2 id="wall-h" class="reveal section-title">${title}</h2>
  <ul class="logo-wall reveal">${items.map(({ c, src }) => `<li><img${c.plate ? ' class="plate"' : ""} src="${src}" alt="${nameOf(c, lang)}" loading="lazy" decoding="async"></li>`).join("")}</ul>
</div></section>`;
};

// Brand cards show only BSS deliverables: the logo and, when there is one, the site screenshot.
// The work-N photos in brand folders show the clients' own trades, so they stay out until BSS deliverables replace them.
export const brandCard = (c, lang) => {
  const logo = logoOf(c.slug);
  const site = find(c.slug, "site");
  return `<article class="brand-card reveal" id="${c.slug}">
  ${logo ? `<img class="brand-logo${c.plate ? " plate" : ""}" src="${logo}" alt="${nameOf(c, lang)}" loading="lazy" decoding="async">` : ""}
  <h3>${nameOf(c, lang)}</h3>
  <p class="role">${c.role[lang]}</p>
  ${site ? `<img class="brand-site" src="${site}" alt="${lang === "es" ? "Sitio web de" : "Website for"} ${nameOf(c, lang)}" loading="lazy" decoding="async">` : ""}
</article>`;
};

export function slotReport() {
  const lines = [];
  for (const c of CLIENTS) {
    const missing = [];
    if (!logoOf(c.slug)) missing.push("logo");
    const n = worksOf(c.slug).length;
    if (n === 0) missing.push("work-1..8 (0 images)");
    lines.push(`${missing.length ? "  [ ]" : "  [x]"} ${c.slug.padEnd(18)} ${missing.length ? "missing: " + missing.join(", ") : "logo + " + n + " image(s)"}`);
  }
  return lines.join("\n");
}


// ---------------- Sites carousel ----------------
// Centered, looping carousel: the selected site is full size, neighbours shrink and angle inward (concave).
// Pattern follows the Animate UI / Embla carousel Sam supplied (scale, loop, arrows, dots, counter), in plain HTML/JS.
// A panel needs clients/<slug>/site.jpg (1600x1000). `url` is optional: without it the panel is not clickable.
export const SITES = [
  { slug: "propesa", url: "https://propesa.org/" },
  { slug: "las-palmas", url: "https://padelpalmas.vercel.app/" }, // temporary Vercel address: replace when the club has its own domain
  { slug: "key-lime-maritime", url: "https://www.keylimemaritime.com/" },
  { slug: "lunar-painting", url: "https://lunarpainting.com/" },
];
const domainOf = (u) => (u ? u.replace(/^https?:\/\//, "").replace(/^www\./, "").replace(/\/$/, "") : "");
const ICON_PREV = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg>`;
const ICON_NEXT = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>`;
const ICON_OUT = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg>`;

export function siteCarousel(lang, t) {
  const panels = SITES.map((s) => ({ s, c: CLIENTS.find((x) => x.slug === s.slug), shot: find(s.slug, "site") })).filter((p) => p.shot);
  if (panels.length < 3) return "";
  const n = panels.length;
  const items = panels.map(({ s, c, shot }, i) => {
    const name = nameOf(c, lang), dom = domainOf(s.url);
    const inner = `<img src="${shot}" alt="${name}" ${i === 0 ? "" : 'loading="lazy" '}decoding="async" draggable="false"><span class="chrome" aria-hidden="true"><i></i><i></i><i></i><em>${dom || t.soon}</em></span>`;
    const panel = s.url
      ? `<a class="site-panel" href="${s.url}" target="_blank" rel="noopener" aria-label="${name}, ${t.openLabel}" tabindex="-1">${inner}</a>`
      : `<div class="site-panel">${inner}</div>`;
    return `<li role="group" aria-roledescription="slide" aria-label="${i + 1} / ${n}" data-name="${name}" data-domain="${dom}" data-url="${s.url || ""}">${panel}</li>`;
  }).join("");
  const dots = panels.map((_, i) => `<button type="button" class="dot" aria-label="${t.go} ${i + 1}"></button>`).join("");
  return `<section class="sites dark" data-sites aria-roledescription="carousel" aria-labelledby="sites-h">
  <div class="wrap sites-head"><h2 id="sites-h">${t.title}</h2>${t.hint ? `<p class="sites-hint">${t.hint}</p>` : ""}</div>
  <div class="sites-stage" tabindex="0" aria-label="${t.title}">
    <ul class="sites-ring" role="list">${items}</ul>
    <button type="button" class="sites-arrow prev glass" data-prev aria-label="${t.prev}">${ICON_PREV}</button>
    <button type="button" class="sites-arrow next glass" data-next aria-label="${t.next}">${ICON_NEXT}</button>
  </div>
  <div class="sites-foot">
    <div class="dots" role="group">${dots}</div>
    <p class="count" data-count aria-live="polite"></p>
    <a class="sites-now glass" data-active-link data-soon="${t.soon}" href="#" target="_blank" rel="noopener"><span class="t"><b data-active-name></b><small data-active-domain></small></span><span class="go"><span data-go-label>${t.openLabel}</span>${ICON_OUT}<span class="sr-only"> ${t.newTab}</span></span></a>
  </div>
</section>`;
}
