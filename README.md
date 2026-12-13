# BSS website (bettersoftwaresolutions.org)

Static site, no dependencies. Node 18+.

## Build
    node build.mjs
Output goes to `public/`. Vercel runs this automatically (`vercel.json`: buildCommand `node build.mjs`, outputDirectory `public`).
The carousel appears when 3+ sites have a `site.jpg`.

## Deploy (GitHub -> Vercel)
1. Create a GitHub repo and upload the CONTENTS of this folder (not the folder itself).
2. In Vercel: Add New Project -> import the repo (or open the existing `bssens` project and connect the repo). Framework: Other. Leave the defaults from vercel.json.
3. Add the domain bettersoftwaresolutions.org in Project -> Settings -> Domains and set the DNS records Vercel shows.
4. Before launch, set SITE in src/layout.mjs to the real domain if it differs.

## Where things are
- `src/pages/home.mjs`, `src/pages/inner.mjs`: page text (ES + EN). `src/layout.mjs`: nav, footer, WhatsApp links. `src/blocks.mjs`: shared blocks. `src/art.mjs`: line-drawing heroes (lobster, robot).
- `src/clients.mjs`: client list, logo wall, case galleries, brand cards and the SITES carousel list.
- `public/assets/clients/<slug>/`: `logo`, `logo-light`, `work-1..8`, `site` (read `_LEEME.txt` there). `node build.mjs` prints what is missing.

## Carousel (src/clients.mjs, SITES)
Centered looping carousel, concave: selected site full size, neighbours at 80% and angled inward. Arrows, dots, counter, drag/swipe, arrow keys. Glass is used only on the arrows and the name pill. Shows when 3+ entries have `site.jpg`.
| Site | Link |
|---|---|
| PROPESA | https://propesa.org/ |
| Las Palmas | https://padelpalmas.vercel.app/ (temporary, replace when the club has a domain) |
| Key Lime Maritime | https://www.keylimemaritime.com/ |
| Lunar Painting | https://lunarpainting.com/ |
Screenshots in `public/assets/clients/<slug>/site.jpg` were taken 13 Dec 2026 (1600x1000). Retake them when a site changes.

## Rules
- BSS is the only brand. Master Graphics pages were removed; /master-graphics/ redirects to /casos/#diseno.
- IsabellaXV is personal: never use it.
- PROPESA and the car system: no private data, sample data only. PROPESA has a logo only on purpose.
- `[CONFIRM]` marks facts still to approve. "Autos Frontera" is the approved client display name. No founder names or bios on the site (corporate voice).
- Contact is WhatsApp only: +52 646 344 3435. Privacy: privacy@bettersoftwaresolutions.org
