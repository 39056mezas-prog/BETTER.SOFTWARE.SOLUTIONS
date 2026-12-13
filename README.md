# BSS website (bettersoftwaresolutions.org)

Static, bilingual (ES/EN) site for Better Software Solutions S.A. de C.V. No framework, no runtime dependencies.

## Structure
- `src/layout.mjs` — head, nav, footer, WhatsApp links, routes, SEO tags, LocalBusiness schema. Social links go in `SOCIAL`.
- `src/pages/home.mjs` — home page (ES + EN copy at the top of the file).
- `src/pages/inner.mjs` — all other pages.
- `src/blocks.mjs` — shared page blocks.
- `src/ring3d.js` — 3D hero ring source (Three.js). Bundled to `public/assets/js/ring3d.js`.
- `public/` — the deployable site. `node build.mjs` writes every page, `sitemap.xml` and `robots.txt` here.

## Build locally
```
node build.mjs
cd public && python3 -m http.server 8765   # open http://localhost:8765
```

Rebuild the 3D bundle only if you change `src/ring3d.js`:
```
npm i three esbuild
npx esbuild src/ring3d.js --bundle --format=esm --minify --outfile=public/assets/js/ring3d.js
```

## Deploy to Vercel
1. Push this folder to a GitHub repo.
2. In Vercel: Add New → Project → import the repo. Settings come from `vercel.json` (build `node build.mjs`, output `public`).
3. Every push gives a preview URL; `main` goes to production.

## Connect bettersoftwaresolutions.org (at launch)
In Vercel → Project → Settings → Domains, add `bettersoftwaresolutions.org` and `www.bettersoftwaresolutions.org`. Then at your DNS provider add the records Vercel shows. Typically:

| Type | Name | Value |
|------|------|-------|
| A | @ | 76.76.21.21 |
| CNAME | www | cname.vercel-dns.com |

Use the exact values Vercel shows on the Domains screen if they differ.

## Tuning
- Colors, fonts and spacing: top of `public/assets/css/site.css` and the "Material pass" block.
- WhatsApp number and prefilled messages: `src/layout.mjs` (`PHONE`, `MSG`).
- 3D ring is skipped on reduced motion, data saver, low-memory or slow devices, and falls back to the SVG ring.
