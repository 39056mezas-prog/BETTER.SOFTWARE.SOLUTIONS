# BSS website v2: plan

## 1. Master Graphics becomes BSS (decision)
- BSS is the only brand. "Master Graphics" disappears from the nav, footer, page titles and pages. /master-graphics/ redirects to /casos/#diseno.
- Design work stays as a 5th solution: "Diseno y marca" (logos, identity, cards, vehicle graphics, ads, websites).
- Past MG projects (Lunar Painting, Key Lime Maritime, Metz Mods, Yahweh Arena, AM Electrical) show under "Marcas" on /casos/ as BSS work.
- Why: one brand to explain, one WhatsApp message, and design becomes a reason to buy the software, not a separate company.
- Open: keep the Master Graphics name on invoices, Instagram or old clients? Decide, then update. (Your lead-bot plan treated MG as separate; this supersedes it.)

## 2. Site map (18 pages, ES + EN)
Home / Soluciones (5) / Casos (+ carousel + Marcas) / Pesqueras / Robot / Como trabajamos / Nosotros / Contacto / Aviso de privacidad.

## 3. Line-drawing heroes
- /pesqueras/: red spiny lobster, top view, with a blue measuring line (size classes idea, no private data).
- /robot-clasificador/: conveyor, camera gantry, pusher and three output bins. Drawn as a concept illustration.
- Style: 1.4px strokes in the page ink color, one blue element each, draws itself once, static with reduced motion. File: src/art.mjs. To add more (a boat, a tank, a car, a court), copy a function there.

## 4. 3D concave carousel of built sites
- A ring of glass-edged panels curves inward. Page scroll rotates it. Side panels fade. Fallback: swipe row (no JS / reduced motion).
- Content stays opaque. Glass is one floating pill (active site name + "Abrir sitio"), per Apple's rule that Liquid Glass belongs to controls, not content. Reduce Transparency / high contrast get a solid pill.
- A site appears only when it has BOTH a screenshot (clients/<slug>/site.jpg, 1600x1000) and a live URL in src/clients.mjs. Needs 3+ to show. Today only lunarpainting.com has a URL (from your brand guide); the rest are null.
- Tip: use clean screenshots, top of the page, no cookie banners. Only link sites the client agrees to show.

## 5. Where logos and images go
public/assets/clients/<slug>/  with logo, logo-light, work-1..8, site. Each folder has a _LEEME.txt. Run node build.mjs; the end of the build prints a checklist of what is missing. Slots: propesa, las-palmas, autos-frontera, lunar-painting, key-lime-maritime, metz-mods, yahweh-arena, am-electrical.
Where they show: home logo wall (grayscale, color on hover), each case's gallery, brand cards, carousel.

## 6. Rules kept
No private data for PROPESA or the car system (sample data only). No unconfirmed claims; [CONFIRM] stays visible. Autos Frontera is a sample name for Edgar's business: replace or keep.

## 7. Order of work
1. Drop logos (15 min). 2. Screenshot 3-8 live sites and add URLs (30 min). 3. Add work images per case. 4. Build, check at 360px and desktop. 5. Deploy to Vercel, connect bettersoftwaresolutions.org. 6. Replace [CONFIRM] results with approved text.
