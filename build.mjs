// Static build: renders every page in ES and EN into public/, plus sitemap and robots.
// Run: node build.mjs   (no dependencies; ring3d bundle is prebuilt into public/assets/js)
import { mkdirSync, writeFileSync, readdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { layout, ROUTES, SITE } from "./src/layout.mjs";
import { slotReport } from "./src/clients.mjs";

const root = dirname(fileURLToPath(import.meta.url));
const out = join(root, "public");

const pageModules = readdirSync(join(root, "src/pages")).filter((f) => f.endsWith(".mjs"));
const pages = [];
for (const f of pageModules) {
  const mod = await import(`./src/pages/${f}`);
  for (const fn of Object.values(mod)) if (typeof fn === "function") pages.push(fn);
}

const written = [];
for (const fn of pages) {
  for (const lang of ["es", "en"]) {
    const p = fn(lang);
    const html = layout({ lang, ...p });
    const path = ROUTES[p.key][lang];
    const file = join(out, path, "index.html");
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, html);
    written.push({ key: p.key, lang, path });
  }
}

// 404 page (Vercel serves public/404.html for unknown paths)
{
  const body = `
<section class="page-hero"><div class="wrap">
  <p class="label">404</p>
  <h1>Esta página no existe.</h1>
  <p class="lead">Puede que el enlace esté mal escrito o que la página se haya movido. <span lang="en">This page doesn't exist.</span></p>
  <div class="hero-actions" data-hero-cta><a class="btn" href="/">Ir al inicio</a> <a class="link-arrow" href="/en/" lang="en">Go to the English site</a></div>
</div></section>`;
  writeFileSync(join(out, "404.html"), layout({ lang: "es", key: "home", title: "Página no encontrada | BSS", description: "Esta página no existe.", body, noindex: true }));
}

const today = new Date().toISOString().slice(0, 10);
const keys = [...new Set(written.map((w) => w.key))];
const urls = keys.flatMap((k) =>
  ["es", "en"].map((lang) => `  <url>
    <loc>${SITE}${ROUTES[k][lang]}</loc>
    <lastmod>${today}</lastmod>
    <xhtml:link rel="alternate" hreflang="es-MX" href="${SITE}${ROUTES[k].es}"/>
    <xhtml:link rel="alternate" hreflang="en" href="${SITE}${ROUTES[k].en}"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE}${ROUTES[k].es}"/>
  </url>`)
);
writeFileSync(join(out, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join("\n")}
</urlset>
`);
writeFileSync(join(out, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);

console.log(`Built ${written.length} pages:`);
for (const w of written) console.log(`  ${w.lang}  ${w.path}`);

console.log("\nClient assets (drop files in public/assets/clients/<slug>/, then rebuild):\n" + slotReport());
