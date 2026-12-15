import { wa, btn, ROUTES, ICON } from "../layout.mjs";
import { ideasForm } from "../blocks.mjs";
import { heroSection } from "../sections/hero.mjs";
import { crmDemo } from "../sections/crm.mjs";

const C = {
  es: {
    title: "Saca el papel de tu negocio | BSS",
    description: "Software a la medida para dejar el papel: apps, CRM con IA y automatización.",
    eyebrow: "Procesos modernos para negocios tradicionales",
    h1: "Saca el papel de tu negocio.",
    sub: "Lo que hoy haces en libretas, papeles o Excel, lo convertimos en sistemas digitales que todo tu equipo usa. ¿No sabes qué se puede hacer? Cuéntanos de tu negocio y te mostramos cómo.",
    cta: "Agenda una demo",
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
      ["02", "Sitios web, 3D y marca", "Un sitio que explica qué hace tu empresa y cómo contactarla, con el logotipo y la imagen que lo acompañan."],
      ["03", "CRM y agente de ventas con IA", "Contesta en WhatsApp y Messenger y guarda cada contacto."],
    ],
    mini: [["Lotes", "Recepción → Embarque"], ["Inventario", "En tiempo real"], ["Pedidos", "Por cliente"], ["Finanzas", "Por lote"]],
    allSolutions: "Ver todos los servicios",
    pillars: [["A la medida", "Se construye sobre cómo ya trabaja tu equipo."], ["Un solo sistema", "Inventario, ventas y clientes en el mismo lugar."], ["Te acompañamos", "Instalamos, capacitamos y damos soporte."]],
    diffH: "Lo que nos hace distintos",
    diff: [["Primero vamos a tu negocio", "Vemos cómo trabajas hoy, en tu planta u oficina, antes de proponer nada."], ["Un sistema, no cinco herramientas", "Lo que hoy vive en libretas, Excel y WhatsApp queda en un solo lugar."], ["Hecho para tu giro", "Pesqueras, yardas de autos, clubes, talleres: cada sistema se arma para ese negocio."], ["Tu equipo lo usa desde el día uno", "Capacitamos a quien lo va a usar y lo ajustamos con lo que vemos."], ["Seguimos contigo", "Después de entregar, un plan mensual con soporte, respaldos y cambios."]],
    closeStart: "Empieza ahora",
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
    localP: "Visitamos tu planta o tu oficina para ver cómo trabajas antes de construir. Si algo falla, nos escribes y te contestamos.",
    localList: ["Vamos a tu planta o a tu oficina.", "Hablamos tu idioma y conocemos la región.", "Lo que acordamos, va por escrito."],
    closeH: "Evolucionemos los sistemas de tu negocio.",
    closeP: "Agenda una demo y te enseñamos cómo se vería tu negocio sin papel.",
  },
  en: {
    title: "Take the paper out of your business | BSS",
    description: "Custom software to leave paper behind: apps, AI CRM and automation.",
    eyebrow: "Modern processes for traditional businesses",
    h1: "Take the paper out of your business.",
    sub: "What you track today in notebooks, paperwork or spreadsheets, we turn into digital systems your whole team uses. Not sure what's possible? Tell us about your business and we'll show you how.",
    cta: "Book a demo",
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
      ["02", "Websites, 3D and brand", "A site that explains what your company does and how to reach you, with the logo and look that go with it."],
      ["03", "CRM and AI sales agent", "Answers on WhatsApp and Messenger and keeps a record of every lead."],
    ],
    mini: [["Lots", "Intake → Shipment"], ["Inventory", "Real time"], ["Orders", "By client"], ["Finances", "By lot"]],
    allSolutions: "See all services",
    pillars: [["Custom built", "Built around how your team already works."], ["One system", "Inventory, sales and customers in one place."], ["We stay with you", "We install, train and support."]],
    diffH: "What makes us different",
    diff: [["We visit your business first", "We see how you work today, at your plant or office, before proposing anything."], ["One system, not five tools", "What lives in notebooks, spreadsheets and WhatsApp today ends up in one place."], ["Built for your industry", "Seafood plants, car lots, clubs, shops: each system is shaped for that business."], ["Your team uses it from day one", "We train the people who will use it and adjust it from what we see."], ["We stay with you", "After delivery, a monthly plan with support, backups and changes."]],
    closeStart: "Get started",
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
    localP: "We visit your plant or office to see how you work before we build anything. If something breaks, message us and we answer.",
    localList: ["We come to your plant or office.", "We work in English and Spanish, on both sides of the border.", "What we agree goes in writing."],
    closeH: "Let's bring your business systems up to date.",
    closeP: "Book a demo and we'll show you what your business looks like without paper.",
  },
};


export function home(lang) {
  const c = C[lang];
  const es = lang === "es";
  const body = `
${heroSection(lang)}

<section class="pillars" aria-label="${es ? "Lo que obtienes" : "What you get"}">
  <ul class="wrap pillars-list">${c.pillars.map((p) => `<li><b>${p[0]}</b><span>${p[1]}</span></li>`).join("")}</ul>
</section>

${crmDemo(lang)}

${ideasForm(lang)}

<section class="section" aria-labelledby="offers-h">
  <div class="wrap">
    <h2 id="offers-h" class="reveal" style="margin-bottom:clamp(2.5rem,6vw,4rem)">${c.offersH}</h2>
    <div class="offers">
      ${c.offers.map((o) => `<article class="offer reveal"><h3>${o[1]}</h3><p>${o[2]}</p></article>`).join("")}
    </div>
    <p class="reveal" style="margin-top:clamp(2.5rem,6vw,3.5rem)"><a class="link-arrow" href="${ROUTES.services[lang]}">${c.allSolutions}</a></p>
  </div>
</section>

<section class="section soft" aria-labelledby="pf-h">
  <div class="wrap narrow reveal">
    <h2 id="pf-h">${es ? "Negocios que ya dejaron el papel." : "Businesses that already left paper behind."}</h2>
    <p class="lead" style="margin-top:1.5rem">${es ? "Una exportadora de langosta, una yarda de autos, un club deportivo. Mira qué tenían antes y qué cambió." : "A lobster exporter, a car lot, a sports club. See what they had before and what changed."}</p>
    <a class="link-arrow" href="${ROUTES.portfolio[lang]}">${es ? "Ver las soluciones" : "See the solutions"}</a>
  </div>
</section>

<section class="section" aria-labelledby="diff-h">
  <div class="wrap diff">
    <h2 id="diff-h" class="reveal">${c.diffH}</h2>
    <ol class="diff-list reveal">${c.diff.map((d) => `<li><h3>${d[0]}</h3><p>${d[1]}</p></li>`).join("")}</ol>
  </div>
</section>

<section class="section dark closing" aria-labelledby="close-h" data-closing>
  <div class="wrap reveal">
    <h2 id="close-h">${c.closeH}</h2>
    <p class="lead">${c.closeP}</p>
    <div class="close-actions">${btn(wa(lang), c.cta)}<a class="link-arrow" href="#ideas">${c.closeStart}</a></div>
  </div>
</section>`;
  return { key: "home", title: c.title, description: c.description, body, css: ["/assets/css/hero.css", "/assets/css/crm.css"], js: ["/assets/js/hero.js", "/assets/js/crm.js"] };
}
