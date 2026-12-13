import { wa, btn, ROUTES, PHONE_DISPLAY, PRIVACY_EMAIL } from "../layout.mjs";
import { pageHero, ledger, bullets, section, ctaBand, confirm } from "../blocks.mjs";

const CTA = { es: "Escríbenos por WhatsApp", en: "Message us on WhatsApp" };
const QUOTE = { es: "Pide una cotización", en: "Get a quote" };

/* ---------------- Soluciones ---------------- */
export function solutions(lang) {
  const es = lang === "es";
  const items = es
    ? [
        ["Apps para tus procesos", "Rastreo de lotes, inventario, pedidos, embarques, finanzas y portal para inversionistas. Funciona en tablet, celular y computadora. Tu equipo captura una vez y todos ven lo mismo."],
        ["Sitios web y 3D", "Sitios rápidos que explican qué haces y cómo contactarte. Si tu negocio lo pide, lo hacemos en 3D o con animación, con reservas en línea."],
        ["CRM y agente de ventas con IA", "Un asistente que contesta en WhatsApp y Messenger a cualquier hora. Guarda cada contacto, da seguimiento y te pasa a los clientes listos para comprar."],
        ["Tienda en línea y catálogo de exportación", "Vende en línea o manda a tus compradores un catálogo con tus productos, presentaciones y una forma rápida de pedir cotización."],
      ]
    : [
        ["Process apps", "Lot tracking, inventory, orders, shipments, finances and an investor portal. Works on tablet, phone and computer. Your team enters data once and everyone sees the same thing."],
        ["Websites and 3D", "Fast sites that explain what you do and how to reach you. When your business calls for it, we build it in 3D or with animation, with online booking."],
        ["CRM and AI sales agent", "An assistant that answers on WhatsApp and Messenger at any hour. It saves every contact, follows up and hands you the buyers who are ready."],
        ["Online store and export catalog", "Sell online, or send buyers a catalog with your products, pack sizes and a quick way to ask for a quote."],
      ];
  const withCta = items.map((it) => [it[0], it[1], `<p class="item-cta"><a class="link-arrow" href="${wa(lang)}" target="_blank" rel="noopener">${QUOTE[lang]}</a></p>`]);
  return {
    key: "solutions",
    title: es ? "Soluciones · Apps, sitios web, CRM con IA y catálogos | BSS" : "Solutions · Apps, websites, AI CRM and catalogs | BSS",
    description: es
      ? "Apps de procesos, sitios web y 3D, CRM con agente de ventas con IA, tienda en línea y catálogo de exportación. Hechos a la medida en Ensenada."
      : "Process apps, websites and 3D, CRM with an AI sales agent, online stores and export catalogs. Custom built in Ensenada.",
    body:
      pageHero({ label: es ? "Soluciones" : "Solutions", h1: es ? "Cuatro cosas que hacemos bien." : "Four things we do well.", lead: es ? "Cada sistema se hace a la medida. Primero entendemos tu operación, después construimos." : "Every system is custom. First we learn how you operate, then we build." }) +
      section({ body: ledger(withCta) }) +
      ctaBand({ lang, title: es ? "¿Cuál necesitas primero?" : "Which one do you need first?", text: es ? "Cuéntanos por WhatsApp y te decimos por dónde empezar." : "Tell us on WhatsApp and we'll tell you where to start.", button: CTA[lang] }),
  };
}

/* ---------------- Casos ---------------- */
export function cases(lang) {
  const es = lang === "es";
  const L = es ? { p: "Problema", b: "Lo que construimos", c: "Qué cambió" } : { p: "Problem", b: "What we built", c: "What changed" };
  const caseBlock = (id, label, title, p, b, c, note) => `
<article class="case-entry reveal" id="${id}">
  <p class="label">${label}</p>
  <h2>${title}</h2>
  <dl class="case-dl">
    <div><dt>${L.p}</dt><dd>${p}</dd></div>
    <div><dt>${L.b}</dt><dd>${b}</dd></div>
    <div><dt>${L.c}</dt><dd>${c}</dd></div>
  </dl>
  ${note ? `<p class="note">${note}</p>` : ""}
</article>`;
  const mg = es
    ? [["Lunar Painting", "Sitio web."], ["Key Lime Maritime", "Tarjetas de presentación, rotulación de vehículo y sitio web."], ["Metz Mods", "Logotipo, sitio web y anuncios."], ["Yahweh Arena", "Logotipo y sitio web."]]
    : [["Lunar Painting", "Website."], ["Key Lime Maritime", "Business cards, vehicle graphics and website."], ["Metz Mods", "Logo, website and ads."], ["Yahweh Arena", "Logo and website."]];
  return {
    key: "cases",
    title: es ? "Casos · PROPESA, Las Palmas y más | BSS" : "Cases · PROPESA, Las Palmas and more | BSS",
    description: es
      ? "Trabajo real para empresas reales: app de lotes para PROPESA, sitio 3D para Club de Pádel Las Palmas, sistema automotriz y proyectos de Master Graphics."
      : "Real work for real companies: a lot-tracking app for PROPESA, a 3D site for Las Palmas Padel Club, a vehicle system and Master Graphics projects.",
    body:
      pageHero({ label: es ? "Casos" : "Cases", h1: es ? "Trabajo real, para empresas reales." : "Real work, for real companies.", lead: es ? "Cada caso cuenta el problema, lo que construimos y lo que cambió." : "Each case covers the problem, what we built and what changed." }) +
      `<section class="section" style="padding-top:0"><div class="wrap cases-list">` +
      caseBlock("propesa", es ? "Exportadora de langosta roja viva · Ensenada" : "Live red lobster exporter · Ensenada", "PROPESA",
        (es ? "Seguir cada lote a mano, entre hojas de cálculo y papel. " : "Tracking every lot by hand, across spreadsheets and paper. ") + confirm(),
        es ? "Una app que sigue cada lote desde la recepción hasta el embarque. La usan en tablets en planta y en computadoras en oficina." : "An app that follows every lot from intake to shipment. Used on tablets on the plant floor and on office computers.",
        (es ? "Todo el equipo ve el mismo lote, en el mismo momento. " : "The whole team sees the same lot at the same time. ") + confirm(es ? "CONFIRM: resultado aprobado por PROPESA" : "CONFIRM: result approved by PROPESA"),
        es ? "Sin datos internos. Las imágenes usan datos de ejemplo." : "No internal data. Images use sample data.") +
      caseBlock("las-palmas", "Ensenada", es ? "Club de Pádel Las Palmas" : "Las Palmas Padel Club",
        (es ? "Un club con 9 canchas y restaurante-bar necesitaba mostrarse y recibir reservas en línea. " : "A club with 9 courts and a restaurant-bar needed to show itself and take bookings online. ") + confirm(),
        es ? "Un sitio web en 3D con el terreno real del club, tomado con dron, y reservas en línea." : "A 3D website of the club's real terrain, captured by drone, with online booking.",
        confirm()) +
      caseBlock("autos-frontera", es ? "Importación de autos · nombre de ejemplo" : "Car imports · sample name", "Autos Frontera",
        (es ? "Un negocio de importación de autos llevaba su control en hojas sueltas. " : "A car import business ran its records on loose spreadsheets. ") + confirm(),
        es ? "Un sistema de control interno y un catálogo público de autos disponibles." : "An internal control system and a public catalog of available cars.",
        confirm(),
        es ? "Todas las imágenes usan datos de ejemplo." : "All images use sample data.") +
      `<article class="case-entry reveal" id="master-graphics"><p class="label">${es ? "Diseño y marketing" : "Design and marketing"}</p><h2>Master Graphics</h2>${ledger(mg)}<p><a class="link-arrow" href="${ROUTES.mg[lang]}">${es ? "Conocer Master Graphics" : "About Master Graphics"}</a></p></article>` +
      `</div></section>` +
      ctaBand({ lang, title: es ? "¿Tu empresa podría ser el próximo caso?" : "Could your company be the next case?", button: CTA[lang] }),
  };
}

/* ---------------- Pesqueras ---------------- */
export function seafood(lang) {
  const es = lang === "es";
  return {
    key: "seafood",
    title: es ? "Sistemas para empresas pesqueras en Baja California | BSS" : "Systems for seafood companies in Baja California | BSS",
    description: es
      ? "Rastreo de lotes, captura en planta, embarques y catálogos de exportación para empacadoras, exportadoras y cooperativas pesqueras. Desde Ensenada."
      : "Lot tracking, floor data entry, shipments and export catalogs for seafood packers, exporters and cooperatives. From Ensenada.",
    schema: [{
      "@context": "https://schema.org", "@type": "Service",
      name: es ? "Sistemas para empresas pesqueras" : "Systems for seafood companies",
      provider: { "@id": "https://bettersoftwaresolutions.org/#org" },
      areaServed: "Baja California, México",
      serviceType: es ? "Software de rastreo de lotes y embarques" : "Lot and shipment tracking software",
    }],
    body:
      pageHero({ label: es ? "Para empresas pesqueras" : "For seafood companies", h1: es ? "Sistemas para empacadoras, exportadoras y cooperativas." : "Systems for packers, exporters and cooperatives.", lead: es ? "Empezamos en la industria pesquera de Baja California. Conocemos el ritmo de una planta: producto vivo, poco tiempo y mucho papel." : "We started in the Baja California seafood industry. We know how a plant runs: live product, little time and lots of paper.", ctaLang: lang, ctaKey: "seafood", ctaText: CTA[lang] }) +
      section({ title: es ? "Lo que resolvemos" : "What we solve", body: ledger(es
        ? [["Saber dónde está cada lote, en todo momento."], ["Capturar en planta desde una tablet, sin volver a escribir en Excel."], ["Preparar embarques con la información lista."], ["Dar a socios e inversionistas una vista clara, sin mandar archivos."], ["Responder a compradores con un catálogo de exportación."]]
        : [["Know where every lot is, at all times."], ["Enter data on the plant floor from a tablet, with no retyping into Excel."], ["Prepare shipments with the information ready."], ["Give partners and investors a clear view, without emailing files."], ["Answer buyers with an export catalog."]]) }) +
      section({ soft: true, title: es ? "Cómo empezamos contigo" : "How we start with you", body: ledger(es
        ? [["Vamos a tu planta.", "Vemos cómo trabajan hoy."], ["Te proponemos por escrito.", "Qué construir primero y en qué orden."], ["Capacitamos en el piso.", "No solo en la oficina."]]
        : [["We visit your plant.", "We see how you work today."], ["We propose in writing.", "What to build first and in what order."], ["We train on the floor.", "Not just in the office."]]) }) +
      section({ body: `<div class="split-links reveal"><div><p class="label">${es ? "Caso" : "Case"}</p><h3>PROPESA</h3><p>${es ? "Exportadora de langosta roja viva en Ensenada." : "Live red lobster exporter in Ensenada."}</p><a class="link-arrow" href="${ROUTES.cases[lang]}#propesa">${es ? "Leer el caso" : "Read the case"}</a></div><div><p class="label accent">${es ? "En desarrollo" : "In development"}</p><h3>${es ? "Robot clasificador" : "Sorting robot"}</h3><p>${es ? "Clasifica con los rangos que tú defines." : "Sorts by the ranges you set."}</p><a class="link-arrow" href="${ROUTES.robot[lang]}">${es ? "Conocer el robot" : "Meet the robot"}</a></div></div>` }) +
      ctaBand({ lang, key: "seafood", title: es ? "Cuéntanos cómo se mueve tu planta." : "Tell us how your plant runs.", button: CTA[lang] }),
  };
}

/* ---------------- Cómo trabajamos ---------------- */
export function process(lang) {
  const es = lang === "es";
  return {
    key: "process",
    title: es ? "Cómo trabajamos · Cuatro pasos y plan mensual | BSS" : "How we work · Four steps and a monthly plan | BSS",
    description: es
      ? "Conversación, propuesta, construcción, capacitación y soporte. Después de entregar, un plan mensual con hosting, respaldos, cambios y soporte."
      : "Conversation, proposal, build, training and support. After delivery, a monthly plan with hosting, backups, changes and support.",
    body:
      pageHero({ label: es ? "Cómo trabajamos" : "How we work", h1: es ? "Cuatro pasos. Sin sorpresas." : "Four steps. No surprises." }) +
      section({ body: ledger(es
        ? [["Conversación", "Nos escribes por WhatsApp. Platicamos de tu operación y, si hace falta, vamos a verla."], ["Propuesta", "Te mandamos por escrito qué vamos a construir, en qué orden y cuánto cuesta."], ["Construcción", "Te enseñamos avances seguido. Tú decides antes de seguir."], ["Capacitación y soporte", "Entrenamos a tu equipo y nos quedamos contigo después de entregar."]]
        : [["Conversation", "You message us on WhatsApp. We talk about your operation and, if needed, come see it."], ["Proposal", "We send in writing what we'll build, in what order and what it costs."], ["Build", "We show you progress often. You decide before we move on."], ["Training and support", "We train your team and stay with you after delivery."]]) }) +
      section({ soft: true, title: es ? "Plan mensual" : "Monthly plan", intro: es ? "Después de entregar, tu sistema sigue con nosotros. El plan mensual incluye:" : "After delivery, your system stays with us. The monthly plan includes:", body: bullets(es
        ? ["Hosting y dominio funcionando.", "Actualizaciones de seguridad y respaldos.", "Cambios pequeños cada mes.", "Soporte por WhatsApp.", "Capacitación para personal nuevo."]
        : ["Hosting and domain kept running.", "Security updates and backups.", "Small changes every month.", "WhatsApp support.", "Training for new staff."]) }) +
      ctaBand({ lang, title: es ? "Empecemos por la conversación." : "Let's start with the conversation.", button: QUOTE[lang] }),
  };
}

/* ---------------- Robot ---------------- */
const robotDiagram = (lang) => {
  const es = lang === "es";
  const bins = es ? ["Chica", "Mediana", "Grande"] : ["Small", "Medium", "Large"];
  const yr = es ? "tu rango" : "your range";
  return `<figure class="robot-diagram reveal">
  <svg class="d-h" viewBox="0 0 640 300" role="img" aria-label="${es ? "Diagrama conceptual: las piezas pasan por una medición y salen a tres grupos según los rangos del usuario." : "Concept diagram: pieces pass a measurement and exit to three groups by the user's ranges."}">
    <defs>
      <path id="p-a" d="M20 150 H300 C360 150 380 60 440 60 H560"/>
      <path id="p-b" d="M20 150 H560"/>
      <path id="p-c" d="M20 150 H300 C360 150 380 240 440 240 H560"/>
    </defs>
    <g fill="none" stroke="currentColor" stroke-width="1" opacity="0.5">
      <use href="#p-a"/><use href="#p-b"/><use href="#p-c"/>
    </g>
    <g stroke="currentColor" stroke-width="1" fill="none">
      <rect x="196" y="112" width="70" height="76" rx="6"/>
    </g>
    <text x="231" y="104" text-anchor="middle" class="d-label">${es ? "medición" : "measure"}</text>
    ${bins.map((b, i) => `<g transform="translate(566 ${[60, 150, 240][i]})"><rect x="0" y="-22" width="64" height="44" rx="6" fill="none" stroke="currentColor"/><text x="32" y="-2" text-anchor="middle" class="d-bin">${b}</text><text x="32" y="13" text-anchor="middle" class="d-label">${yr}</text></g>`).join("")}
    <circle class="piece piece-a" r="7"/>
    <circle class="piece piece-b" r="10"/>
    <circle class="piece piece-c" r="13"/>
  </svg>
  <svg class="d-v" viewBox="0 0 320 470" role="img" aria-label="${es ? "Diagrama conceptual vertical." : "Vertical concept diagram."}">
    <g fill="none" stroke="currentColor" stroke-width="1" opacity="0.5">
      <path d="M160 10 V230 C160 300 55 300 55 360 V400"/><path d="M160 10 V400"/><path d="M160 10 V230 C160 300 265 300 265 360 V400"/>
    </g>
    <rect x="125" y="90" width="70" height="76" rx="6" fill="none" stroke="currentColor"/>
    <text x="205" y="132" class="d-label">${es ? "medición" : "measure"}</text>
    ${bins.map((b, i) => `<g transform="translate(${[55, 160, 265][i]} 400)"><rect x="-44" y="0" width="88" height="52" rx="6" fill="none" stroke="currentColor"/><text x="0" y="22" text-anchor="middle" class="d-bin">${b}</text><text x="0" y="40" text-anchor="middle" class="d-label">${yr}</text></g>`).join("")}
    <circle class="piece pv-a" r="7"/><circle class="piece pv-b" r="10"/><circle class="piece pv-c" r="13"/>
  </svg>
  <figcaption class="concept">${es ? "Concepto · ilustración. No representa velocidad ni precisión reales." : "Concept · illustration. Does not represent real speed or accuracy."}</figcaption>
</figure>`;
};

export function robot(lang) {
  const es = lang === "es";
  return {
    key: "robot",
    title: es ? "Robot clasificador configurable · En desarrollo | BSS" : "Configurable sorting robot · In development | BSS",
    description: es
      ? "Un robot que clasifica por tamaño y peso con los rangos que tú defines. Sirve para cualquier especie o producto. Hoy clasifica langosta. En desarrollo."
      : "A robot that sorts by size and weight using the ranges you set. Works for any species or product. Today it sorts lobster. In development.",
    body:
      pageHero({ label: { text: es ? "En desarrollo" : "In development", accent: true }, h1: es ? "Un robot que clasifica con tus reglas." : "A robot that sorts by your rules.", lead: es ? "Tú defines los rangos de tamaño y peso. El robot separa cada pieza en su grupo. Por eso sirve para cualquier especie o producto. Hoy clasifica langosta." : "You set the size and weight ranges. The robot sends each piece to its group. That's why it works for any species or product. Today it sorts lobster.", ctaLang: lang, ctaKey: "robot", ctaText: es ? "Pregunta por el robot" : "Ask about the robot" }) +
      section({ dark: true, body: robotDiagram(lang) }) +
      section({ title: es ? "Cómo funcionan los rangos" : "How the ranges work", body: ledger(es
        ? [["Defines tus grupos.", "Por ejemplo: chica, mediana, grande."], ["Pones un rango a cada grupo.", "De tamaño y de peso."], ["El robot mide cada pieza.", "Y la manda al grupo que le toca."], ["¿Cambia el producto o el cliente?", "Cambias los rangos, no la máquina."]]
        : [["Define your groups.", "For example: small, medium, large."], ["Give each group a range.", "Size and weight."], ["The robot measures each piece.", "And sends it to the right group."], ["New product or new buyer?", "Change the ranges, not the machine."]]) }) +
      section({ soft: true, title: es ? "Detalles técnicos" : "Technical details", body: `<p class="reveal">${es ? "Velocidad, precisión, precio y disponibilidad se publican solo con datos confirmados." : "Speed, accuracy, price and availability are published only with confirmed data."} ${confirm()}</p>` }) +
      ctaBand({ lang, key: "robot", title: es ? "¿Te interesa para tu planta?" : "Interested for your plant?", button: es ? "Pregunta por el robot" : "Ask about the robot" }),
  };
}

/* ---------------- Master Graphics ---------------- */
export function mg(lang) {
  const es = lang === "es";
  return {
    key: "mg",
    title: es ? "Master Graphics · Diseño y marketing, una línea de BSS" : "Master Graphics · Design and marketing, a BSS line",
    description: es
      ? "Logotipos, identidad de marca, impresos, rotulación de vehículos, sitios web y anuncios. Master Graphics es el área de diseño y marketing de BSS."
      : "Logos, brand identity, print, vehicle graphics, websites and ads. Master Graphics is the design and marketing side of BSS.",
    body:
      pageHero({ label: es ? "Una línea de servicio de BSS" : "A BSS service line", h1: es ? "Diseño y marketing para que te conozcan." : "Design and marketing that gets you known.", lead: es ? "Master Graphics es el área de diseño y marketing de BSS. Hacemos la imagen de tu marca y la ponemos a trabajar." : "Master Graphics is the design and marketing side of BSS. We build your brand's look and put it to work.", ctaLang: lang, ctaKey: "mg", ctaText: CTA[lang] }) +
      section({ title: es ? "Qué hacemos" : "What we do", body: bullets(es
        ? ["Logotipos e identidad de marca.", "Tarjetas de presentación e impresos.", "Rotulación de vehículos.", "Sitios web.", "Anuncios para redes sociales."]
        : ["Logos and brand identity.", "Business cards and print.", "Vehicle graphics.", "Websites.", "Social media ads."]) }) +
      section({ soft: true, title: es ? "Trabajos" : "Work", body: ledger(es
        ? [["Lunar Painting", "Sitio web."], ["Key Lime Maritime", "Tarjetas, rotulación de vehículo y sitio web."], ["Metz Mods", "Logotipo, sitio web y anuncios."], ["Yahweh Arena", "Logotipo y sitio web."]]
        : [["Lunar Painting", "Website."], ["Key Lime Maritime", "Cards, vehicle graphics and website."], ["Metz Mods", "Logo, website and ads."], ["Yahweh Arena", "Logo and website."]]) }) +
      ctaBand({ lang, key: "mg", title: es ? "¿Tu marca necesita verse como tu trabajo?" : "Does your brand need to look like your work?", button: CTA[lang] }),
  };
}

/* ---------------- Nosotros ---------------- */
export function about(lang) {
  const es = lang === "es";
  return {
    key: "about",
    title: es ? "Nosotros · Better Software Solutions, Ensenada | BSS" : "About · Better Software Solutions, Ensenada | BSS",
    description: es
      ? "Empresa de software y diseño en Ensenada, Baja California. Hacemos sistemas para empresas mexicanas que hoy trabajan en Excel y WhatsApp."
      : "A software and design company in Ensenada, Baja California. We build systems for Mexican companies that run on Excel and WhatsApp today.",
    body:
      pageHero({ label: es ? "Nosotros" : "About", h1: es ? "Better Software Solutions. Ensenada, Baja California." : "Better Software Solutions. Ensenada, Baja California.", lead: es ? "Somos una empresa de software y diseño. Hacemos sistemas para empresas mexicanas que hoy trabajan en Excel y WhatsApp." : "We are a software and design company. We build systems for Mexican companies that run on Excel and WhatsApp today." }) +
      section({ title: es ? "Por qué un equipo local" : "Why a local team", body: ledger(es
        ? [["Podemos ir a tu planta o a tu oficina."], ["Hablamos tu idioma y conocemos la región."], ["Si algo falla, nos escribes y te contestamos."]]
        : [["We can come to your plant or office."], ["We speak your language and know the region."], ["If something breaks, you message us and we answer."]]) }) +
      section({ soft: true, title: es ? "Cómo somos" : "How we work with people", body: ledger(es
        ? [["Primero escuchamos. Después construimos."], ["Te decimos qué sí y qué no conviene hacer."], ["Lo que acordamos, va por escrito."]]
        : [["We listen first, then build."], ["We tell you what is and isn't worth doing."], ["What we agree goes in writing."]]) }) +
      section({ title: es ? "Nuestras líneas" : "Our lines", body: ledger([["BSS", es ? "Apps, sitios web, CRM y robótica." : "Apps, websites, CRM and robotics."], ["Master Graphics", es ? "Diseño y marketing." : "Design and marketing."]], { numerals: false }) }) +
      ctaBand({ lang, title: es ? "Platiquemos." : "Let's talk.", button: CTA[lang] }),
  };
}

/* ---------------- Contacto ---------------- */
export function contact(lang) {
  const es = lang === "es";
  return {
    key: "contact",
    title: es ? "Contacto · WhatsApp +52 646 344 3435 | BSS" : "Contact · WhatsApp +52 646 344 3435 | BSS",
    description: es ? "Escríbenos por WhatsApp, las 24 horas. Ensenada, Baja California, México." : "Message us on WhatsApp, 24 hours a day. Ensenada, Baja California, Mexico.",
    body:
      pageHero({ label: es ? "Contacto" : "Contact", h1: es ? "Escríbenos. Te contestamos." : "Message us. We answer.", lead: es ? "Por ahora atendemos solo por WhatsApp, las 24 horas." : "For now we only take messages on WhatsApp, 24 hours a day.", ctaLang: lang, ctaText: `${CTA[lang]}` }) +
      section({ body: `<dl class="contact-dl reveal">
        <div><dt>WhatsApp</dt><dd><a href="${wa(lang)}" target="_blank" rel="noopener">${PHONE_DISPLAY}</a></dd></div>
        <div><dt>${es ? "Ubicación" : "Location"}</dt><dd>Ensenada, Baja California, ${es ? "México" : "Mexico"}</dd></div>
        <div><dt>${es ? "Horario" : "Hours"}</dt><dd>${es ? "24 horas" : "24 hours"}</dd></div>
        <div><dt>${es ? "Privacidad" : "Privacy"}</dt><dd><a href="mailto:${PRIVACY_EMAIL}">${PRIVACY_EMAIL}</a> · <a href="${ROUTES.privacy[lang]}">${es ? "Aviso de privacidad" : "Privacy notice"}</a></dd></div>
      </dl>` }),
  };
}

/* ---------------- Aviso de privacidad ---------------- */
export function privacy(lang) {
  const es = lang === "es";
  const bodyEs = `
<div class="legal reveal">
  <p>Última actualización: ${confirm("CONFIRM: fecha de lanzamiento")}</p>
  <h2>1. Responsable</h2>
  <p>Better Software Solutions S.A. de C.V. ("BSS"), con domicilio en Ensenada, Baja California, México ${confirm("CONFIRM: domicilio completo")}, es responsable del tratamiento de tus datos personales.</p>
  <h2>2. Datos que tratamos</h2>
  <p>Nombre, número de teléfono, empresa y el contenido de los mensajes que nos envías por WhatsApp. No solicitamos datos personales sensibles.</p>
  <h2>3. Finalidades</h2>
  <p>Usamos tus datos para contestar tu mensaje, preparar una propuesta y dar seguimiento a tu solicitud. No usamos tus datos para finalidades secundarias.</p>
  <h2>4. Transferencias</h2>
  <p>No compartimos tus datos personales con terceros, salvo en los casos que exija la ley.</p>
  <h2>5. Sitio web</h2>
  <p>Este sitio no tiene formularios. Podemos usar analítica básica que no te identifica. ${confirm("CONFIRM: si se usa analítica")}</p>
  <h2>6. Derechos ARCO y revocación</h2>
  <p>Puedes pedir acceso, rectificación, cancelación u oposición al uso de tus datos, o revocar tu consentimiento, escribiendo a <a href="mailto:${PRIVACY_EMAIL}">${PRIVACY_EMAIL}</a>. Te responderemos en los plazos que marca la Ley Federal de Protección de Datos Personales en Posesión de los Particulares.</p>
  <h2>7. Cambios a este aviso</h2>
  <p>Publicaremos cualquier cambio en esta página.</p>
</div>`;
  const bodyEn = `
<div class="legal reveal">
  <p>The legal privacy notice is in Spanish, under Mexican law. <a href="${ROUTES.privacy.es}" hreflang="es" lang="es">Leer el aviso de privacidad en español</a>.</p>
  <h2>Summary</h2>
  <p>Better Software Solutions S.A. de C.V. uses your name, phone, company and WhatsApp messages only to answer you, prepare a proposal and follow up. We don't share your data except where the law requires.</p>
  <p>To access, correct or delete your data, or to withdraw consent, write to <a href="mailto:${PRIVACY_EMAIL}">${PRIVACY_EMAIL}</a>.</p>
</div>`;
  return {
    key: "privacy",
    title: es ? "Aviso de privacidad | BSS" : "Privacy notice | BSS",
    description: es ? "Aviso de privacidad de Better Software Solutions S.A. de C.V., conforme a la LFPDPPP." : "Privacy notice summary for Better Software Solutions S.A. de C.V.",
    body: pageHero({ h1: es ? "Aviso de privacidad" : "Privacy notice" }) + section({ narrow: true, body: es ? bodyEs : bodyEn }),
  };
}
