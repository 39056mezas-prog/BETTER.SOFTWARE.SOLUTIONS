import { logoWall, siteCarousel } from "../clients.mjs";
import { wa, btn, ROUTES, ICON } from "../layout.mjs";
import { ideasForm } from "../blocks.mjs";

const C = {
  es: {
    title: "BSS · Saca el papel de tu negocio: sistemas, apps y sitios web",
    description: "Llevamos procesos modernos a negocios tradicionales. Lo que hoy haces en papel, libretas o Excel, lo convertimos en sistemas digitales. Cuéntanos de tu negocio y te proponemos ideas.",
    eyebrow: "Procesos modernos para negocios tradicionales",
    h1: "Saca el papel de tu negocio.",
    sub: "Lo que hoy haces en libretas, papeles o Excel, lo convertimos en sistemas digitales que todo tu equipo usa. ¿No sabes qué se puede hacer? Cuéntanos de tu negocio y te mostramos cómo.",
    cta: "Escríbenos por WhatsApp",
    heroCta: "Cuéntanos de tu negocio",
    second: "Ver casos",
        demoEyebrow: "Demo · datos de ejemplo",
    demoH: "Así se ve un lote, de la entrada al embarque.",
    demoP: "Toca un lote y mira su historial. Tu equipo lo ve igual en tablet o en computadora.",
    demoBar: "Rastreo de lotes",
    demoTag: "Demo",
    demoListLabel: "Lotes de ejemplo",
    labels: { origin: "Origen", units: "Cajas", dest: "Destino" },
    lots: [
      { id: "LT-0418", product: "Langosta roja viva", origin: "Cooperativa Norte", units: "42", dest: "Embarque 7", at: 2, state: "En almacén",
        steps: [["Recepción", "08:10"], ["Clasificación", "09:25"], ["En almacén", "10:02"], ["Asignado a pedido", ""], ["Embarcado", ""]] },
      { id: "LT-0417", product: "Pulpo congelado", origin: "Planta 2", units: "120", dest: "Pedido 311", at: 3, state: "Asignado",
        steps: [["Recepción", "Ayer 15:40"], ["Clasificación", "Ayer 16:30"], ["En almacén", "Ayer 17:05"], ["Asignado a pedido", "07:45"], ["Embarcado", ""]] },
      { id: "LT-0415", product: "Langosta roja viva", origin: "Cooperativa Sur", units: "36", dest: "Embarque 6", at: 4, state: "Embarcado",
        steps: [["Recepción", "Lun 07:55"], ["Clasificación", "Lun 09:10"], ["En almacén", "Lun 09:40"], ["Asignado a pedido", "Lun 13:20"], ["Embarcado", "Lun 18:05"]] },
      { id: "LT-0412", product: "Erizo fresco", origin: "Planta 1", units: "18", dest: "Tienda local", at: 0, state: "Recepción",
        steps: [["Recepción", "10:31"], ["Clasificación", ""], ["En almacén", ""], ["Asignado a pedido", ""], ["Embarcado", ""]] },
    ],
    offersH: "Qué hacemos",
    offers: [
      ["01", "Apps para tus procesos", "Lotes, inventario, pedidos, embarques y finanzas en un solo lugar."],
      ["02", "Sitios web, 3D y marca", "Un sitio que explica tu empresa y trae clientes, con el logotipo y la imagen que lo acompañan."],
      ["03", "CRM y agente de ventas con IA", "Responde en WhatsApp y Messenger, y no pierde ningún contacto."],
    ],
    mini: [["Lotes", "Recepción → Embarque"], ["Inventario", "En tiempo real"], ["Pedidos", "Por cliente"], ["Finanzas", "Por lote"]],
    allSolutions: "Ver las cinco soluciones",
    caseEyebrow: "Caso destacado",
    caseH: "PROPESA sigue cada lote de langosta, de la recepción al embarque.",
    caseP: "Exportadora de langosta roja viva en Ensenada. Su equipo usa nuestra app en tablets y computadoras todos los días.",
    caseLink: "Leer el caso",
    flow: [["Recepción", "tablet"], ["Seguimiento del lote", "tablet · oficina"], ["Embarque", "oficina"]],
    caseChips: ["Tablets en planta", "Computadoras en oficina", "Un solo historial por lote"],
    robotEyebrow: "En desarrollo",
    robotH: "Un robot que clasifica con tus propios rangos.",
    robotP: "Tú defines los tamaños y pesos. Él separa el producto. Hoy clasifica langosta.",
    robotLink: "Conocer el robot",
    ranges: [["Chica", 8, 30], ["Mediana", 30, 62, true], ["Grande", 62, 92]],
    concept: "Concepto · ilustración. Los rangos los define el usuario.",
    localEyebrow: "Equipo en Ensenada",
    localH: "Estamos aquí, en Ensenada.",
    localP: "Visitamos tu planta, entendemos cómo trabajas y construimos sobre eso. Si algo falla, nos escribes y te contestamos.",
    localList: ["Vamos a tu planta o a tu oficina.", "Hablamos tu idioma y conocemos la región.", "Lo que acordamos, va por escrito."],
    closeH: "Evolucionemos los sistemas de tu negocio.",
    closeP: "Cuéntanos cómo trabajas hoy. Una conversación por WhatsApp basta para empezar.",
  },
  en: {
    title: "BSS · Take the paper out of your business: systems, apps and websites",
    description: "We bring modern processes to traditional businesses in Mexico and the US. What you do today on paper, in notebooks or spreadsheets, we turn into digital systems. Tell us about your business and we'll suggest ideas.",
    eyebrow: "Modern processes for traditional businesses",
    h1: "Take the paper out of your business.",
    sub: "What you track today in notebooks, paperwork or spreadsheets, we turn into digital systems your whole team uses. Not sure what's possible? Tell us about your business and we'll show you how.",
    cta: "Message us on WhatsApp",
    heroCta: "Tell us about your business",
    second: "See our work",
        demoEyebrow: "Demo · sample data",
    demoH: "Follow one lot from intake to shipment.",
    demoP: "Tap a lot to see its history. Your team sees the same thing on a tablet or a computer.",
    demoBar: "Lot tracking",
    demoTag: "Demo",
    demoListLabel: "Sample lots",
    labels: { origin: "Origin", units: "Boxes", dest: "Destination" },
    lots: [
      { id: "LT-0418", product: "Live red lobster", origin: "North co-op", units: "42", dest: "Shipment 7", at: 2, state: "In storage",
        steps: [["Intake", "08:10"], ["Grading", "09:25"], ["In storage", "10:02"], ["Assigned to order", ""], ["Shipped", ""]] },
      { id: "LT-0417", product: "Frozen octopus", origin: "Plant 2", units: "120", dest: "Order 311", at: 3, state: "Assigned",
        steps: [["Intake", "Yesterday 15:40"], ["Grading", "Yesterday 16:30"], ["In storage", "Yesterday 17:05"], ["Assigned to order", "07:45"], ["Shipped", ""]] },
      { id: "LT-0415", product: "Live red lobster", origin: "South co-op", units: "36", dest: "Shipment 6", at: 4, state: "Shipped",
        steps: [["Intake", "Mon 07:55"], ["Grading", "Mon 09:10"], ["In storage", "Mon 09:40"], ["Assigned to order", "Mon 13:20"], ["Shipped", "Mon 18:05"]] },
      { id: "LT-0412", product: "Fresh sea urchin", origin: "Plant 1", units: "18", dest: "Local store", at: 0, state: "Intake",
        steps: [["Intake", "10:31"], ["Grading", ""], ["In storage", ""], ["Assigned to order", ""], ["Shipped", ""]] },
    ],
    offersH: "What we do",
    offers: [
      ["01", "Process apps", "Lots, inventory, orders, shipments and finances in one place."],
      ["02", "Websites, 3D and brand", "A site that explains your company and brings in clients, with the logo and look that go with it."],
      ["03", "CRM and AI sales agent", "Answers on WhatsApp and Messenger and never loses a lead."],
    ],
    mini: [["Lots", "Intake → Shipment"], ["Inventory", "Real time"], ["Orders", "By client"], ["Finances", "By lot"]],
    allSolutions: "See all five solutions",
    caseEyebrow: "Featured case",
    caseH: "PROPESA tracks every lobster lot, from intake to shipment.",
    caseP: "A live red lobster exporter in Ensenada. Their team uses our app every day on tablets and computers.",
    caseLink: "Read the case",
    flow: [["Intake", "tablet"], ["Lot tracking", "tablet · office"], ["Shipment", "office"]],
    caseChips: ["Tablets on the floor", "Computers in the office", "One history per lot"],
    robotEyebrow: "In development",
    robotH: "A robot that sorts by your own ranges.",
    robotP: "You set the sizes and weights. It separates the product. Today it sorts lobster.",
    robotLink: "Meet the robot",
    ranges: [["Small", 8, 30], ["Medium", 30, 62, true], ["Large", 62, 92]],
    concept: "Concept · illustration. The user sets the ranges.",
    localEyebrow: "Team in Ensenada",
    localH: "We're here, in Ensenada.",
    localP: "We visit your plant, learn how you work and build on that. If something breaks, message us and we answer.",
    localList: ["We come to your plant or office.", "We work in English and Spanish, on both sides of the border.", "What we agree goes in writing."],
    closeH: "Let's bring your business systems up to date.",
    closeP: "Tell us how you work today. One WhatsApp conversation is enough to start.",
  },
};

const engraving = `<svg class="engraving" viewBox="0 0 400 400" aria-hidden="true"><g fill="none" stroke="#141312" stroke-width="0.6"><circle cx="200" cy="200" r="192"/><circle cx="200" cy="200" r="150" stroke-dasharray="1 4"/><circle cx="200" cy="200" r="96"/><line x1="200" y1="0" x2="200" y2="400"/><line x1="0" y1="200" x2="400" y2="200"/><line x1="40" y1="300" x2="360" y2="100" stroke-dasharray="2 3"/><rect x="76" y="124" width="248" height="153" stroke-width="0.4"/><line x1="392.0" y1="200.0" x2="376.0" y2="200.0"/><line x1="391.3" y1="216.7" x2="383.3" y2="216.0"/><line x1="389.1" y1="233.3" x2="381.2" y2="232.0"/><line x1="385.5" y1="249.7" x2="377.7" y2="247.6"/><line x1="380.4" y1="265.7" x2="372.9" y2="262.9"/><line x1="374.0" y1="281.1" x2="366.8" y2="277.8"/><line x1="366.3" y1="296.0" x2="352.4" y2="288.0"/><line x1="357.3" y1="310.1" x2="350.7" y2="305.5"/><line x1="347.1" y1="323.4" x2="341.0" y2="318.3"/><line x1="335.8" y1="335.8" x2="330.1" y2="330.1"/><line x1="323.4" y1="347.1" x2="318.3" y2="341.0"/><line x1="310.1" y1="357.3" x2="305.5" y2="350.7"/><line x1="296.0" y1="366.3" x2="288.0" y2="352.4"/><line x1="281.1" y1="374.0" x2="277.8" y2="366.8"/><line x1="265.7" y1="380.4" x2="262.9" y2="372.9"/><line x1="249.7" y1="385.5" x2="247.6" y2="377.7"/><line x1="233.3" y1="389.1" x2="232.0" y2="381.2"/><line x1="216.7" y1="391.3" x2="216.0" y2="383.3"/><line x1="200.0" y1="392.0" x2="200.0" y2="376.0"/><line x1="183.3" y1="391.3" x2="184.0" y2="383.3"/><line x1="166.7" y1="389.1" x2="168.0" y2="381.2"/><line x1="150.3" y1="385.5" x2="152.4" y2="377.7"/><line x1="134.3" y1="380.4" x2="137.1" y2="372.9"/><line x1="118.9" y1="374.0" x2="122.2" y2="366.8"/><line x1="104.0" y1="366.3" x2="112.0" y2="352.4"/><line x1="89.9" y1="357.3" x2="94.5" y2="350.7"/><line x1="76.6" y1="347.1" x2="81.7" y2="341.0"/><line x1="64.2" y1="335.8" x2="69.9" y2="330.1"/><line x1="52.9" y1="323.4" x2="59.0" y2="318.3"/><line x1="42.7" y1="310.1" x2="49.3" y2="305.5"/><line x1="33.7" y1="296.0" x2="47.6" y2="288.0"/><line x1="26.0" y1="281.1" x2="33.2" y2="277.8"/><line x1="19.6" y1="265.7" x2="27.1" y2="262.9"/><line x1="14.5" y1="249.7" x2="22.3" y2="247.6"/><line x1="10.9" y1="233.3" x2="18.8" y2="232.0"/><line x1="8.7" y1="216.7" x2="16.7" y2="216.0"/><line x1="8.0" y1="200.0" x2="24.0" y2="200.0"/><line x1="8.7" y1="183.3" x2="16.7" y2="184.0"/><line x1="10.9" y1="166.7" x2="18.8" y2="168.0"/><line x1="14.5" y1="150.3" x2="22.3" y2="152.4"/><line x1="19.6" y1="134.3" x2="27.1" y2="137.1"/><line x1="26.0" y1="118.9" x2="33.2" y2="122.2"/><line x1="33.7" y1="104.0" x2="47.6" y2="112.0"/><line x1="42.7" y1="89.9" x2="49.3" y2="94.5"/><line x1="52.9" y1="76.6" x2="59.0" y2="81.7"/><line x1="64.2" y1="64.2" x2="69.9" y2="69.9"/><line x1="76.6" y1="52.9" x2="81.7" y2="59.0"/><line x1="89.9" y1="42.7" x2="94.5" y2="49.3"/><line x1="104.0" y1="33.7" x2="112.0" y2="47.6"/><line x1="118.9" y1="26.0" x2="122.2" y2="33.2"/><line x1="134.3" y1="19.6" x2="137.1" y2="27.1"/><line x1="150.3" y1="14.5" x2="152.4" y2="22.3"/><line x1="166.7" y1="10.9" x2="168.0" y2="18.8"/><line x1="183.3" y1="8.7" x2="184.0" y2="16.7"/><line x1="200.0" y1="8.0" x2="200.0" y2="24.0"/><line x1="216.7" y1="8.7" x2="216.0" y2="16.7"/><line x1="233.3" y1="10.9" x2="232.0" y2="18.8"/><line x1="249.7" y1="14.5" x2="247.6" y2="22.3"/><line x1="265.7" y1="19.6" x2="262.9" y2="27.1"/><line x1="281.1" y1="26.0" x2="277.8" y2="33.2"/><line x1="296.0" y1="33.7" x2="288.0" y2="47.6"/><line x1="310.1" y1="42.7" x2="305.5" y2="49.3"/><line x1="323.4" y1="52.9" x2="318.3" y2="59.0"/><line x1="335.8" y1="64.2" x2="330.1" y2="69.9"/><line x1="347.1" y1="76.6" x2="341.0" y2="81.7"/><line x1="357.3" y1="89.9" x2="350.7" y2="94.5"/><line x1="366.3" y1="104.0" x2="352.4" y2="112.0"/><line x1="374.0" y1="118.9" x2="366.8" y2="122.2"/><line x1="380.4" y1="134.3" x2="372.9" y2="137.1"/><line x1="385.5" y1="150.3" x2="377.7" y2="152.4"/><line x1="389.1" y1="166.7" x2="381.2" y2="168.0"/><line x1="391.3" y1="183.3" x2="383.3" y2="184.0"/></g></svg>`;

const ringSvg = `<svg class="ring-fallback" viewBox="0 0 400 400" aria-hidden="true">
  <g transform="rotate(-32 200 200)">
    <ellipse cx="200" cy="200" rx="185" ry="78" fill="none" stroke="#838386" stroke-width="14"/>
    <ellipse cx="200" cy="200" rx="124" ry="52" fill="none" stroke="#0b0b0c" stroke-width="4"/>
    <circle cx="385" cy="200" r="9" fill="#1d3fd6"/>
  </g>
</svg>`;

const SITES_T = {
  es: { title: "Sitios que hemos construido.", hint: "", openLabel: "Abrir sitio", soon: "Próximamente", go: "Ir al sitio", prev: "Sitio anterior", next: "Sitio siguiente", newTab: "(se abre en una pestaña nueva)" },
  en: { title: "Sites we have built.", hint: "", openLabel: "Open site", soon: "Coming soon", go: "Go to site", prev: "Previous site", next: "Next site", newTab: "(opens in a new tab)" },
};

export function home(lang) {
  const c = C[lang];
  const demoData = JSON.stringify({ labels: c.labels, lots: c.lots }).replace(/</g, "\\u003c");
  const body = `
<section class="hero">
  <div class="wrap">
    <div class="hero-grid">
      <div class="reveal">
        <p class="hero-eyebrow"><b>BSS</b> · ${c.eyebrow}</p>
        <h1>${c.h1}</h1>
        <p class="lead">${c.sub}</p>
        <div class="hero-actions" data-hero-cta><a class="btn" href="#ideas">${c.heroCta}<span class="ic">${ICON.arrow.replace('d="M7 17 17 7M8 7h9v9"', 'd="M12 5v14M6 13l6 6 6-6"')}</span></a><a class="link-arrow" href="${wa(lang)}" target="_blank" rel="noopener">${c.cta}</a></div>
      </div>
      <div class="hero-visual" data-ring3d>${engraving}${ringSvg}</div>
    </div>
  </div>
</section>

<section class="section dark" aria-labelledby="demo-h">
  <div class="wrap">
    <div class="demo-head reveal">
      <div>
        <p class="label accent">${c.demoEyebrow}</p>
        <h2 id="demo-h">${c.demoH}</h2>
      </div>
      <p class="lead">${c.demoP}</p>
    </div>
    <div class="core demo reveal" data-demo>
      <script type="application/json">${demoData}</script>
      <ul class="lots" role="tablist" aria-label="${c.demoListLabel}">
        ${c.lots.map((l, i) => `<li role="presentation"><button class="lot-btn" role="tab" id="lot-tab-${i}" aria-controls="lot-panel" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}">
          <span class="lot-id">${l.id}</span><span class="lot-sub">${l.state}</span></button></li>`).join("")}
      </ul>
      <div class="lot-detail" id="lot-panel" role="tabpanel" aria-live="polite"></div>
    </div>
  </div>
</section>

${ideasForm(lang)}

<section class="section" aria-labelledby="offers-h">
  <div class="wrap">
    <h2 id="offers-h" class="reveal" style="margin-bottom:clamp(2.5rem,6vw,4rem)">${c.offersH}</h2>
    <div class="offers">
      ${c.offers.map((o, i) => `<article class="offer reveal"><h3>${o[1]}</h3><p>${o[2]}</p></article>`).join("")}
    </div>
    <p class="reveal" style="margin-top:clamp(2.5rem,6vw,3.5rem)"><a class="link-arrow" href="${ROUTES.solutions[lang]}">${c.allSolutions}</a></p>
  </div>
</section>

${siteCarousel(lang, SITES_T[lang])}

<section class="section soft" aria-labelledby="case-h">
  <div class="wrap narrow reveal">
    <p class="label">${c.caseEyebrow}</p>
    <h2 id="case-h">${c.caseH}</h2>
    <p class="lead" style="margin-top:1.5rem">${c.caseP}</p>
    <ol class="case-flow" aria-label="${lang === "es" ? "Flujo del lote" : "Lot flow"}">${c.flow.map((f) => `<li>${f[0]}<span>${f[1]}</span></li>`).join("")}</ol>
    <p style="margin-top:2rem"><a class="link-arrow" href="${ROUTES.cases[lang]}#propesa">${c.caseLink}</a></p>
  </div>
</section>

<section class="section dark" aria-labelledby="robot-h">
  <div class="wrap robot">
    <div class="reveal">
      <p class="label accent">${c.robotEyebrow}</p>
      <h2 id="robot-h">${c.robotH}</h2>
      <p class="lead" style="margin-top:1.5rem">${c.robotP}</p>
      <a class="link-arrow" href="${ROUTES.robot[lang]}">${c.robotLink}</a>
    </div>
    <figure class="ranges reveal">
      ${c.ranges.map((r) => `<div class="range-row${r[3] ? " hl" : ""}"><span>${r[0]}</span><span class="range-track"><span class="range-fill" style="left:${r[1]}%;right:${100 - r[2]}%"></span></span></div>`).join("")}
      <div class="scale" aria-hidden="true">${Array.from({ length: 21 }, (_, i) => `<i${i % 5 === 0 ? ' class="major"' : ""}></i>`).join("")}</div>
      <figcaption class="concept">${c.concept}</figcaption>
    </figure>
  </div>
</section>

${logoWall(lang, lang === "es" ? "Empresas con las que hemos trabajado" : "Companies we have worked with")}

<section class="section" aria-labelledby="local-h">
  <div class="wrap local">
    <div class="reveal">
      <h2 id="local-h">${c.localH}</h2>
      <p class="lead" style="margin-top:1.5rem">${c.localP}</p>
    </div>
    <ul class="local-list reveal">${c.localList.map((x, i) => `<li>${x}</li>`).join("")}</ul>
  </div>
</section>

<section class="section dark closing" aria-labelledby="close-h" data-closing>
  <div class="wrap reveal">
    <h2 id="close-h">${c.closeH}</h2>
    <p class="lead">${c.closeP}</p>
    ${btn(wa(lang), c.cta)}
  </div>
</section>`;
  return { key: "home", title: c.title, description: c.description, body };
}
