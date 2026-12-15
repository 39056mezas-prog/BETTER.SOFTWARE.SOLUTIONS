// Soluciones / Solutions: services first, each shown in an anonymized example. Replaces Casos, Portafolio and Servicios.
// No client names or logos. Every "screenshot" is an HTML/SVG recreation with sample data.
// Old URLs redirect here: #pesquera, #robot, #marcas must keep existing in both languages.
import { wa, btn } from "../layout.mjs";
import { ctaBand, ideasForm } from "../blocks.mjs";
import { robotDiagram } from "../art.mjs";

const ARROW = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg>`;
const DOWN = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 5v14M6 13l6 6 6-6"/></svg>`;
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/* ---------- Copy ---------- */
const C = {
  es: {
    title: "Soluciones | BSS",
    description: "Software a la medida: apps de procesos, CRM con IA, reservas y tiendas en línea, y automatización.",
    h1: "Software a la medida para dejar el papel.",
    lead: "Lo que construimos y cómo se ve en negocios que ya lo usan. No mostramos nombres ni logos: el negocio es de ellos. Aquí te enseñamos el cambio.",
    indexLabel: "Soluciones en esta página",
    note: "Las pantallas están recreadas con datos de ejemplo y sin marcas. El restaurante y el consultorio son ejemplos ilustrativos de lo que hacemos.",
    before: "Antes", now: "Ahora", built: "Lo que construimos", sample: "Pantallas recreadas con datos de ejemplo.",
    example: "Ejemplo ilustrativo",
    index: [
      ["pesquera", "Apps para tus procesos", "Inventario, lotes, pedidos y embarques en un solo sistema. Ejemplo: exportadora de langosta."],
      ["autos", "CRM y agente de ventas con IA", "Contesta WhatsApp y Messenger a cualquier hora y guarda cada prospecto. Ejemplo: yarda de autos."],
      ["club", "Reservas, tienda y catálogo en línea", "Tus clientes reservan, compran o cotizan sin llamarte. Ejemplo: club de pádel."],
      ["robot", "Automatización a la medida", "Cuando el trabajo manual es físico: clasificar por peso y tamaño. Ejemplo: robot clasificador."],
      ["ejemplos", "Pedidos y citas en línea", "Para restaurantes, consultorios y negocios de servicio."],
      ["marcas", "Sitio web y marca", "Lo complementamos con un sitio claro y una imagen seria."],
    ],
    fish: {
      h: "Una exportadora de langosta viva que dejó de buscar sus lotes entre papeles.",
      lead: "En Baja California. Cada lote de langosta roja viva se anotaba a mano y se pasaba a varias hojas de Excel. Hoy una sola app lo sigue de la recepción al embarque: tablets en planta, computadoras en la oficina.",
      before: ["Cada lote anotado en papel y vuelto a capturar en varias hojas de Excel.", "Para saber dónde estaba un lote había que preguntar o buscar en carpetas.", "Los papeles del embarque se armaban desde cero cada vez."],
      after: ["Una app sigue cada lote de la recepción al embarque.", "En planta se captura en la tablet; en la oficina se ve en la computadora.", "Todo el equipo ve el mismo lote al mismo tiempo."],
      built: [
        ["Dónde está cada lote", "Entrada, clasificación, almacén, pedido y embarque, con hora y responsable."],
        ["Captura en planta", "Desde una tablet, sin volver a pasar nada a Excel."],
        ["Embarques listos", "La información del embarque sale armada de los mismos datos."],
        ["Vista para socios", "Socios e inversionistas ven cómo va la operación sin pedir reportes."],
        ["Catálogo de exportación", "Para contestar a compradores con producto, presentaciones y tallas."],
      ],
      tryIt: "Toca un lote en la tablet: la computadora de la oficina marca el mismo.",
      cta: "Tengo una pesquera",
    },
    cars: {
      h: "Una yarda de autos que dejó el papel y ahora vende más.",
      lead: "Llevaban inventario, prospectos y ventas en libretas y hojas sueltas, y muchos mensajes se quedaban sin contestar. Se acercaron a nosotros, cambiaron su sistema a mano por uno automatizado y sumaron un recepcionista virtual en WhatsApp. Sus ventas subieron.",
      before: ["Inventario, prospectos y ventas en libretas y hojas sueltas.", "Llamadas y WhatsApps perdidos, sobre todo de noche y en fin de semana.", "Prospectos que nadie volvía a buscar."],
      after: ["Cada mensaje se contesta a cualquier hora.", "Cada prospecto queda registrado y con seguimiento.", "Más ventas."],
      built: ["Sistema de control: inventario, prospectos y ventas", "Catálogo público con los autos disponibles", "Recepcionista virtual en WhatsApp que contesta, agenda la cita y pasa el prospecto al sistema"],
    },
    club: {
      h: "Un club de pádel que ya no reserva canchas por teléfono.",
      lead: "Nueve canchas y un restaurante-bar. Las reservas llegaban por llamadas y mensajes. Capturamos el terreno real con dron, lo convertimos en un sitio web en 3D y le pusimos reservas en línea.",
      before: ["Reservas por teléfono y por mensaje.", "Quien escribía de noche esperaba a la mañana siguiente.", "Para ver qué cancha estaba libre había que preguntar."],
      after: ["Reservas en línea a cualquier hora.", "El cliente elige cancha y horario él mismo.", "El sitio muestra el club tal como es, en 3D."],
      built: ["Sitio web en 3D del terreno real, capturado con dron", "Reservas en línea por cancha y horario", "El restaurante-bar dentro del mismo sitio"],
    },
    robot: {
      h: "Un robot que separa por tamaño y peso, con los rangos que tú pongas.",
      lead: "En desarrollo. Hoy separa langosta. Tú defines los grupos, le das a cada uno un rango de tamaño y de peso, y el robot mide cada pieza y la manda a su grupo.",
      before: ["Separar a mano, pieza por pieza.", "Cada persona clasifica un poco distinto.", "Cambiar de producto o de comprador es volver a entrenar a todos."],
      after: ["Los grupos y sus rangos los pones tú.", "Cada pieza se mide y va a su grupo.", "Nuevo producto o nuevo comprador: cambias los rangos, no la máquina."],
      panelH: "Grupos", panelMeta: "Langosta · rangos de ejemplo", reading: "En la charola", goes: "va a",
      edit: "Editar rangos",
      groups: [["Chica", "300–499 g", "17–21 cm"], ["Mediana", "500–699 g", "21–25 cm"], ["Grande", "700–950 g", "25–30 cm"]],
      cta: "Quiero saber del robot",
    },
    brands: {
      h: "Negocios de servicio que ahora se ven tan serios como su trabajo.",
      lead: "Una empresa de pintura, una de servicios marinos, un electricista, un taller de autos de alto desempeño y una arena de eventos, en Estados Unidos y México. A cada uno le hicimos su logo, tarjetas, rotulación de vehículos y sitio web.",
      before: ["Un logo hecho a la carrera, o ninguno.", "Tarjetas, camionetas y redes que no se parecían entre sí."],
      after: ["Una sola marca en el logo, las tarjetas, los vehículos y el sitio.", "Se ven como lo que son: negocios serios."],
      marks: ["Pintura", "Servicios marinos", "Electricista", "Taller de alto desempeño", "Arena de eventos"],
      cta: "Quiero mi marca",
    },
    more: {
      h: "Dos ejemplos más de lo que se puede dejar de hacer a mano.",
      lead: "No son clientes: son ideas que proponemos seguido, para que veas cómo se aplica a tu negocio.",
      rest: { h: "Un restaurante que cambió la libreta de pedidos por una app.", before: "El mesero anota en libreta y la cocina descifra la letra.", after: "El pedido llega a la pantalla de cocina en orden, y la cuenta sale sola." },
      clinic: { h: "Un consultorio que dejó de agendar citas por teléfono.", before: "Citas por teléfono en una agenda de papel; pacientes que olvidan su cita.", after: "Citas en línea y un recordatorio por WhatsApp un día antes." },
    },
    closing: { title: "¿Qué sigue haciéndose en papel en tu negocio?", text: "Cuéntanos por WhatsApp. Te decimos qué podemos digitalizar y por dónde empezar.", button: "Agenda una demo" },
  },
  en: {
    title: "Solutions | BSS",
    description: "Custom software: process apps, AI CRM, online booking and stores, and automation.",
    h1: "Custom software to leave paper behind.",
    lead: "What we build and how it looks in businesses already using it. We don't show names or logos: the business is theirs. What we show you is the change.",
    indexLabel: "Solutions on this page",
    note: "Screens are recreated with sample data and no branding. The restaurant and the clinic are illustrative examples of what we do.",
    before: "Before", now: "Now", built: "What we built", sample: "Screens recreated with sample data.",
    example: "Illustrative example",
    index: [
      ["pesquera", "Process apps", "Inventory, lots, orders and shipments in one system. Example: lobster exporter."],
      ["autos", "CRM and AI sales agent", "Answers WhatsApp and Messenger at any hour and keeps every lead. Example: car lot."],
      ["club", "Online booking, store and catalog", "Customers book, buy or request a quote without calling. Example: padel club."],
      ["robot", "Custom automation", "When the manual work is physical: sorting by weight and size. Example: sorting robot."],
      ["ejemplos", "Online orders and appointments", "For restaurants, clinics and service businesses."],
      ["marcas", "Website and brand", "We round it out with a clear site and a serious look."],
    ],
    fish: {
      h: "A live lobster exporter that stopped hunting for its lots through paperwork.",
      lead: "In Baja California. Every lot of live red lobster was written down by hand and retyped into several spreadsheets. Now one app follows it from intake to shipment: tablets on the plant floor, computers in the office.",
      before: ["Every lot written on paper, then retyped into several spreadsheets.", "Finding a lot meant asking around or digging through folders.", "Shipping paperwork was put together from scratch every time."],
      after: ["One app follows every lot from intake to shipment.", "The floor enters data on a tablet; the office sees it on a computer.", "The whole team sees the same lot at the same time."],
      built: [
        ["Where every lot is", "Intake, grading, storage, order and shipment, with time and who did it."],
        ["Data entry on the floor", "From a tablet, with nothing retyped into a spreadsheet."],
        ["Shipments ready to go", "Shipment information comes straight from the same data."],
        ["A view for partners", "Partners and investors see how operations are going without asking for reports."],
        ["Export catalog", "To answer buyers with product, pack sizes and grades."],
      ],
      tryIt: "Tap a lot on the tablet: the office computer highlights the same one.",
      cta: "I run a seafood company",
    },
    cars: {
      h: "A car lot that left paper behind and now sells more.",
      lead: "They kept inventory, leads and sales in notebooks and loose spreadsheets, and plenty of messages went unanswered. They came to us, swapped their manual system for an automated one and added a virtual receptionist on WhatsApp. Their sales went up.",
      before: ["Inventory, leads and sales in notebooks and loose spreadsheets.", "Missed calls and WhatsApps, especially at night and on weekends.", "Leads nobody followed up on."],
      after: ["Every message gets answered, at any hour.", "Every lead is recorded and followed up.", "More sales."],
      built: ["Control system: inventory, leads and sales", "Public catalog of the cars available", "Virtual receptionist on WhatsApp that answers, books the visit and adds the lead to the system"],
    },
    club: {
      h: "A padel club that no longer books courts by phone.",
      lead: "Nine courts and a restaurant-bar. Bookings came in by calls and messages. We captured the real grounds with a drone, turned them into a 3D website and added online booking.",
      before: ["Bookings by phone and by message.", "Anyone who wrote at night waited until morning.", "Seeing which court was free meant asking."],
      after: ["Online bookings at any hour.", "Players pick the court and time themselves.", "The site shows the club as it really is, in 3D."],
      built: ["3D website of the real grounds, captured by drone", "Online booking by court and time", "The restaurant-bar inside the same site"],
    },
    robot: {
      h: "A robot that sorts by size and weight, with the ranges you set.",
      lead: "In development. Today it sorts lobster. You define the groups, give each one a size and weight range, and the robot measures every piece and sends it to its group.",
      before: ["Sorting by hand, piece by piece.", "Every person grades a little differently.", "A new product or buyer means retraining everyone."],
      after: ["You set the groups and their ranges.", "Every piece is measured and goes to its group.", "New product or new buyer: change the ranges, not the machine."],
      panelH: "Groups", panelMeta: "Lobster · sample ranges", reading: "On the tray", goes: "goes to",
      edit: "Edit ranges",
      groups: [["Small", "300–499 g", "17–21 cm"], ["Medium", "500–699 g", "21–25 cm"], ["Large", "700–950 g", "25–30 cm"]],
      cta: "Tell me about the robot",
    },
    brands: {
      h: "Service businesses that now look as serious as their work.",
      lead: "A painting company, a marine services company, an electrician, a performance car shop and an event arena, in the US and Mexico. For each one we made the logo, business cards, vehicle graphics and website.",
      before: ["A logo made in a rush, or none at all.", "Cards, trucks and social media that didn't match."],
      after: ["One brand across the logo, the cards, the vehicles and the site.", "They look like what they are: serious businesses."],
      marks: ["Painting", "Marine services", "Electrician", "Performance shop", "Event arena"],
      cta: "I want my brand",
    },
    more: {
      h: "Two more examples of what you can stop doing by hand.",
      lead: "These aren't clients: they're ideas we often suggest, so you can see how it applies to your business.",
      rest: { h: "A restaurant that swapped the order notebook for an app.", before: "The waiter writes in a notebook and the kitchen deciphers the handwriting.", after: "Orders reach the kitchen screen in sequence, and the bill adds itself up." },
      clinic: { h: "A clinic that stopped booking appointments by phone.", before: "Bookings by phone in a paper diary; patients forget their appointment.", after: "Online booking and a WhatsApp reminder the day before." },
    },
    closing: { title: "What is your business still doing on paper?", text: "Tell us on WhatsApp. We'll tell you what we can digitize and where to start.", button: "Book a demo" },
  },
};

/* ---------- Shared pieces ---------- */
// Before / Now: the paper note on the left, the clean result on the right.
const WHY = {"es": {"fish": [["Una sola app en lugar de varias hojas de Excel", "Se captura una vez y nadie vuelve a pasar datos; se acaban los errores de copiar y pegar."], ["Tablets en el piso de la planta", "El dato se registra donde pasa, en el momento, no al final del turno de memoria."], ["El mismo lote en la tablet y en la oficina", "Planta y oficina dejan de llamarse para preguntar; todos ven el mismo estado."], ["Papeles de embarque armados desde el sistema", "La información ya está lista; preparar un embarque toma menos tiempo y sale sin huecos."]], "cars": [["Un sistema para inventario, prospectos y ventas", "Se sabe qué auto hay, quién preguntó por él y en qué va cada venta, sin buscar en libretas."], ["Catálogo público de autos disponibles", "El cliente ve el inventario antes de llamar y llega con un auto en mente."], ["Recepcionista virtual en WhatsApp", "Contesta de noche y en fin de semana, cuando más se perdían clientes, y agenda la visita sola."], ["Cada mensaje entra al sistema como prospecto", "Nadie se queda sin seguimiento, y eso se nota en las ventas."]], "club": [["Reservas en línea por cancha y horario", "El jugador reserva a cualquier hora sin esperar respuesta, y el personal deja de contestar el teléfono para eso."], ["El sitio en 3D con el terreno real, tomado con dron", "Quien no conoce el club lo recorre antes de ir; da confianza y antojo de visitarlo."], ["El restaurante-bar en el mismo sitio", "Una visita al sitio vende la cancha y también la comida."]], "robot": [["Rangos que define el usuario", "La misma máquina sirve para otra especie, otra talla u otro comprador sin reprogramarla."], ["Medir cada pieza en lugar de clasificar a ojo", "Todas las piezas se clasifican con el mismo criterio, sin depender de quién esté en la línea."], ["Grupos visibles y ajustables", "El encargado cambia los grupos en minutos cuando cambia el pedido."]], "brands": [["Un logo diseñado para usarse en todo", "Se ve bien en una tarjeta, en una camioneta y en el celular, sin deformarse."], ["La misma imagen en tarjetas, vehículos, redes y sitio web", "El cliente reconoce el negocio en la calle y en internet; se ve serio y confiable."], ["Camionetas rotuladas", "Cada vuelta por la ciudad funciona como anuncio sin pagar más."]], "rest": "Por qué: la cocina recibe pedidos claros y en orden, hay menos platos equivocados y la cuenta no se calcula a mano.", "clinic": "Por qué: el paciente agenda cuando le conviene, la recepción deja de vivir en el teléfono y el recordatorio reduce las citas olvidadas.", "h": "Por qué lo hicimos así"}, "en": {"fish": [["One app instead of several spreadsheets", "Data is entered once and nobody retypes it, so copy-and-paste errors go away."], ["Tablets on the plant floor", "Data is recorded where and when it happens, not from memory at the end of the shift."], ["The same lot on the tablet and in the office", "The floor and the office stop calling each other to ask; everyone sees the same status."], ["Shipping paperwork built from the system", "The information is already there, so preparing a shipment is faster and nothing is missing."]], "cars": [["One system for inventory, leads and sales", "You know which cars you have, who asked about each one and where every sale stands, without digging through notebooks."], ["Public catalog of available cars", "Customers see the inventory before calling and show up with a car in mind."], ["Virtual receptionist on WhatsApp", "It answers at night and on weekends, when most customers used to slip away, and books the visit itself."], ["Every message becomes a lead in the system", "Nobody goes without a follow-up, and it shows in sales."]], "club": [["Online booking by court and time", "Players book at any hour without waiting for a reply, and staff stop answering the phone for it."], ["A 3D site of the real grounds, captured by drone", "People who don't know the club can walk through it before they come; it builds trust and makes them want to visit."], ["The restaurant-bar on the same site", "One visit to the site sells the court and the food."]], "robot": [["Ranges set by the user", "The same machine works for another species, size or buyer without reprogramming."], ["Measuring every piece instead of grading by eye", "Every piece is sorted by the same rule, no matter who is on the line."], ["Visible, adjustable groups", "The supervisor changes the groups in minutes when the order changes."]], "brands": [["A logo designed to be used everywhere", "It looks right on a card, a truck and a phone screen, without getting distorted."], ["The same look on cards, vehicles, social media and the website", "Customers recognize the business on the street and online; it looks serious and trustworthy."], ["Wrapped work vehicles", "Every drive around town works as an ad at no extra cost."]], "rest": "Why: the kitchen gets clear orders in sequence, fewer dishes come out wrong and nobody adds up the bill by hand.", "clinic": "Why: patients book when it suits them, reception stops living on the phone and the reminder cuts forgotten appointments.", "h": "Why we built it this way"}};
const whyBlock = (lang, key) => {
  const w = WHY[lang];
  return `<div class="pf-why reveal"><h3 class="pf-why-h">${w.h}</h3><dl>${w[key].map((x) => `<div><dt>${x[0]}</dt><dd>${x[1]}</dd></div>`).join("")}</dl></div>`;
};
const beforeAfter = (t, before, after, { dark = false } = {}) => `
<div class="pf-ba${dark ? " on-dark" : ""} reveal">
  <div class="pf-before">
    <h3 class="pf-ba-h">${t.before}</h3>
    <ul>${before.map((x) => `<li>${x}</li>`).join("")}</ul>
  </div>
  <div class="pf-ba-arrow" aria-hidden="true">${ARROW}</div>
  <div class="pf-after">
    <h3 class="pf-ba-h">${t.now}</h3>
    <ul>${after.map((x) => `<li>${x}</li>`).join("")}</ul>
  </div>
</div>`;

const builtList = (t, items) => `
<div class="pf-built reveal">
  <h3 class="pf-built-h">${t.built}</h3>
  <ul>${items.map((x) => `<li>${x}</li>`).join("")}</ul>
</div>`;

const laptop = (screen, cls = "") => `<div class="pf-laptop ${cls}"><div class="pf-laptop-lid"><div class="pf-screen">${screen}</div></div><div class="pf-laptop-base"></div></div>`;
const tablet = (screen, cls = "") => `<div class="pf-tablet ${cls}"><div class="pf-screen">${screen}</div></div>`;
const phone = (screen, cls = "") => `<div class="pf-phone ${cls}"><div class="pf-screen"><span class="pf-island"></span>${screen}</div></div>`;
const browser = (url, screen, cls = "") => `<div class="pf-browser ${cls}"><div class="pf-browser-bar"><i></i><i></i><i></i><span>${url}</span></div><div class="pf-screen">${screen}</div></div>`;

/* ---------- Lobster lots: tablet (interactive) + office laptop ---------- */
const LOTS = {
  es: {
    labels: { origin: "Origen", units: "Cajas", grade: "Talla", dest: "Destino", register: "Registrar paso" },
    lots: [
      { id: "LT-0418", product: "Langosta roja viva", origin: "Cooperativa Norte", units: "42", grade: "Mediana", dest: "Embarque 7", at: 2, state: "En almacén",
        steps: [["Recepción", "08:10"], ["Clasificación", "09:25"], ["En almacén", "10:02"], ["Asignado a pedido", ""], ["Embarcado", ""]] },
      { id: "LT-0417", product: "Langosta roja viva", origin: "Campo pesquero Sur", units: "36", grade: "Grande", dest: "Embarque 7", at: 3, state: "Asignado",
        steps: [["Recepción", "Ayer 07:40"], ["Clasificación", "Ayer 08:55"], ["En almacén", "Ayer 09:30"], ["Asignado a pedido", "11:15"], ["Embarcado", ""]] },
      { id: "LT-0416", product: "Langosta roja viva", origin: "Cooperativa Norte", units: "51", grade: "Chica", dest: "Embarque 6", at: 4, state: "Embarcado",
        steps: [["Recepción", "Lun 07:20"], ["Clasificación", "Lun 08:30"], ["En almacén", "Lun 09:05"], ["Asignado a pedido", "Lun 15:00"], ["Embarcado", "Mar 06:10"]] },
      { id: "LT-0419", product: "Langosta roja viva", origin: "Campo pesquero Sur", units: "28", grade: "Por clasificar", dest: "Por asignar", at: 0, state: "Recepción",
        steps: [["Recepción", "11:42"], ["Clasificación", ""], ["En almacén", ""], ["Asignado a pedido", ""], ["Embarcado", ""]] },
    ],
    tabletTitle: "Lotes", tabletMeta: "Planta · Tablet 2", listLabel: "Lotes de ejemplo",
    office: { nav: ["Lotes", "Embarques", "Catálogo", "Socios"], h: "Embarque 7", sub: "Cierre hoy, 17:00", cols: ["Lote", "Origen", "Cajas", "Estado"], side: "Cajas por embarque", bars: ["E3", "E4", "E5", "E6", "E7"], docs: "Documentos del embarque", docsItems: ["Lista de empaque", "Factura comercial", "Certificado de origen"] },
  },
  en: {
    labels: { origin: "Origin", units: "Boxes", grade: "Grade", dest: "Destination", register: "Log step" },
    lots: [
      { id: "LT-0418", product: "Live red lobster", origin: "North co-op", units: "42", grade: "Medium", dest: "Shipment 7", at: 2, state: "In storage",
        steps: [["Intake", "08:10"], ["Grading", "09:25"], ["In storage", "10:02"], ["Assigned to order", ""], ["Shipped", ""]] },
      { id: "LT-0417", product: "Live red lobster", origin: "South fishing camp", units: "36", grade: "Large", dest: "Shipment 7", at: 3, state: "Assigned",
        steps: [["Intake", "Yesterday 07:40"], ["Grading", "Yesterday 08:55"], ["In storage", "Yesterday 09:30"], ["Assigned to order", "11:15"], ["Shipped", ""]] },
      { id: "LT-0416", product: "Live red lobster", origin: "North co-op", units: "51", grade: "Small", dest: "Shipment 6", at: 4, state: "Shipped",
        steps: [["Intake", "Mon 07:20"], ["Grading", "Mon 08:30"], ["In storage", "Mon 09:05"], ["Assigned to order", "Mon 15:00"], ["Shipped", "Tue 06:10"]] },
      { id: "LT-0419", product: "Live red lobster", origin: "South fishing camp", units: "28", grade: "To grade", dest: "To assign", at: 0, state: "Intake",
        steps: [["Intake", "11:42"], ["Grading", ""], ["In storage", ""], ["Assigned to order", ""], ["Shipped", ""]] },
    ],
    tabletTitle: "Lots", tabletMeta: "Plant · Tablet 2", listLabel: "Sample lots",
    office: { nav: ["Lots", "Shipments", "Catalog", "Partners"], h: "Shipment 7", sub: "Closes today, 5:00 pm", cols: ["Lot", "Origin", "Boxes", "Status"], side: "Boxes per shipment", bars: ["S3", "S4", "S5", "S6", "S7"], docs: "Shipment documents", docsItems: ["Packing list", "Commercial invoice", "Certificate of origin"] },
  },
};
const stateClass = (at) => ["s-in", "s-grade", "s-store", "s-assigned", "s-shipped"][at] || "s-in";

const lotDetail = (d, l) => `
  <div class="la-head"><div><p class="la-id">${l.id}</p><p class="la-prod">${l.product}</p></div><span class="la-pill ${stateClass(l.at)}">${l.state}</span></div>
  <dl class="la-facts">
    <div><dt>${d.labels.origin}</dt><dd>${l.origin}</dd></div>
    <div><dt>${d.labels.units}</dt><dd>${l.units}</dd></div>
    <div><dt>${d.labels.grade}</dt><dd>${l.grade}</dd></div>
    <div><dt>${d.labels.dest}</dt><dd>${l.dest}</dd></div>
  </dl>
  <ol class="la-steps">${l.steps.map((s, k) => `<li class="${k < l.at ? "done" : k === l.at ? "now" : ""}"><span>${s[0]}</span><time>${s[1] || "—"}</time></li>`).join("")}</ol>
  <span class="la-btn" aria-hidden="true">${d.labels.register}</span>`;

const lotApp = (lang) => {
  const d = LOTS[lang];
  const json = JSON.stringify(d).replace(/</g, "\\u003c");
  return `<div class="lotapp" data-lotapp>
  <script type="application/json">${json}</script>
  <div class="la-top"><b>${d.tabletTitle}</b><span>${d.tabletMeta}</span></div>
  <div class="la-body">
    <ul class="la-list" role="tablist" aria-label="${d.listLabel}">
      ${d.lots.map((l, i) => `<li role="presentation"><button type="button" class="la-lot" role="tab" id="la-tab-${i}" aria-controls="la-panel" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}"><b>${l.id}</b><span class="la-pill ${stateClass(l.at)}">${l.state}</span><small>${l.units} ${d.labels.units.toLowerCase()} · ${l.origin}</small></button></li>`).join("")}
    </ul>
    <div class="la-detail" id="la-panel" role="tabpanel" aria-labelledby="la-tab-0" aria-live="polite">${lotDetail(d, d.lots[0])}</div>
  </div>
</div>`;
};

const officeScreen = (lang) => {
  const d = LOTS[lang], o = d.office;
  const heights = [52, 64, 58, 78, 70];
  return `<div class="ofc" aria-hidden="true">
  <aside class="ofc-nav"><span class="ofc-dot"></span>${o.nav.map((n, i) => `<span class="${i === 1 ? "on" : ""}">${n}</span>`).join("")}</aside>
  <div class="ofc-main">
    <div class="ofc-head"><div><b>${o.h}</b><small>${o.sub}</small></div><span class="la-pill s-assigned">${lang === "es" ? "En preparación" : "Being prepared"}</span></div>
    <table class="ofc-table"><thead><tr>${o.cols.map((c) => `<th>${c}</th>`).join("")}</tr></thead>
    <tbody>${d.lots.map((l, i) => `<tr data-lot="${i}" class="${i === 0 ? "is-on" : ""}"><td>${l.id}</td><td>${l.origin}</td><td>${l.units}</td><td><span class="la-pill ${stateClass(l.at)}">${l.state}</span></td></tr>`).join("")}</tbody></table>
    <div class="ofc-row">
      <div class="ofc-card"><p>${o.docs}</p><ul>${o.docsItems.map((x, i) => `<li><span class="ofc-check${i < 2 ? " ok" : ""}"></span>${x}</li>`).join("")}</ul></div>
      <div class="ofc-card"><p>${o.side}</p><div class="ofc-bars">${heights.map((h, i) => `<span style="--h:${h}%"${i === 4 ? ' class="on"' : ""}><i>${o.bars[i]}</i></span>`).join("")}</div></div>
    </div>
  </div>
</div>`;
};

/* ---------- Car lot: laptop inventory/CRM + phone chat ---------- */
const carSil = `<svg viewBox="0 0 64 28" aria-hidden="true"><path d="M4 20 L6 13 Q8 9 13 9 L22 9 Q27 3 34 3 L44 3 Q49 3 53 9 L58 11 Q61 12 61 16 L61 20" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><circle cx="16" cy="21" r="4.5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="48" cy="21" r="4.5" fill="none" stroke="currentColor" stroke-width="2"/></svg>`;
const carsScreen = (lang) => {
  const es = lang === "es";
  const rows = es
    ? [["Toyota Tacoma 2018", "4x4 · 92,000 km", "Disponible", "s-ok", 4], ["Nissan Versa 2020", "Automático · 48,000 km", "Apartado", "s-hold", 2], ["Ford F-150 2017", "Cabina doble · 120,000 km", "Disponible", "s-ok", 3], ["Honda CR-V 2019", "Automático · 66,000 km", "Vendido", "s-sold", 0], ["Chevrolet Aveo 2021", "Estándar · 31,000 km", "Disponible", "s-ok", 1]]
    : [["Toyota Tacoma 2018", "4x4 · 57,000 mi", "Available", "s-ok", 4], ["Nissan Versa 2020", "Automatic · 30,000 mi", "On hold", "s-hold", 2], ["Ford F-150 2017", "Crew cab · 75,000 mi", "Available", "s-ok", 3], ["Honda CR-V 2019", "Automatic · 41,000 mi", "Sold", "s-sold", 0], ["Chevrolet Aveo 2021", "Manual · 19,000 mi", "Available", "s-ok", 1]];
  const nav = es ? ["Inventario", "Prospectos", "Ventas", "Catálogo público", "Recepcionista"] : ["Inventory", "Leads", "Sales", "Public catalog", "Receptionist"];
  const pipe = es ? [["Nuevos", 6], ["Cita", 3], ["Prueba", 2], ["Cierre", 1]] : [["New", 6], ["Visit", 3], ["Test drive", 2], ["Closing", 1]];
  return `<div class="crm" aria-hidden="true">
  <aside class="crm-nav"><span class="ofc-dot"></span>${nav.map((n, i) => `<span class="${i === 0 ? "on" : ""}">${n}</span>`).join("")}</aside>
  <div class="crm-main">
    <div class="crm-head"><b>${es ? "Inventario" : "Inventory"}</b><span class="crm-search">${es ? "Buscar unidad" : "Search vehicle"}</span></div>
    <div class="crm-chips"><span class="on">${es ? "Todos" : "All"}</span><span>Pickups</span><span>${es ? "Sedán" : "Sedan"}</span><span>SUV</span></div>
    <ul class="crm-list">${rows.map((r) => `<li><span class="crm-car">${carSil}</span><span class="crm-name"><b>${r[0]}</b><small>${r[1]}</small></span><span class="crm-state ${r[3]}">${r[2]}</span><span class="crm-leads">${r[4] ? `${r[4]} ${es ? (r[4] === 1 ? "prospecto" : "prospectos") : (r[4] === 1 ? "lead" : "leads")}` : "—"}</span></li>`).join("")}</ul>
    <div class="crm-pipe"><p>${es ? "Prospectos esta semana" : "Leads this week"}</p><div>${pipe.map((p, i) => `<span class="${i === 1 ? "on" : ""}"><b>${p[1]}</b>${p[0]}</span>`).join("")}</div></div>
  </div>
</div>`;
};
const chatScreen = (lang) => {
  const es = lang === "es";
  const m = es
    ? [["in", "Buenas noches, ¿sigue disponible la Tacoma 2018?", "11:47 p.m."], ["out", "¡Hola! Sí, sigue disponible: 4x4, 92,000 km, un solo dueño. ¿Quieres verla mañana? Tengo 10:00 o 12:30.", "11:47 p.m."], ["in", "A las 10 está bien", "11:49 p.m."], ["out", "Listo, te esperamos mañana a las 10:00. Te mando la ubicación.", "11:49 p.m."]]
    : [["in", "Hi, is the 2018 Tacoma still available?", "11:47 pm"], ["out", "Hi! Yes, it's available: 4x4, 57,000 mi, one owner. Want to see it tomorrow? I have 10:00 or 12:30.", "11:47 pm"], ["in", "10 works", "11:49 pm"], ["out", "Done, see you tomorrow at 10:00. I'll send you the location.", "11:49 pm"]];
  return `<div class="chat" aria-hidden="true">
  <div class="chat-top"><span class="chat-av">${carSil}</span><span><b>${es ? "Ventas" : "Sales"}</b><small>${es ? "Recepcionista virtual · en línea" : "Virtual receptionist · online"}</small></span></div>
  <div class="chat-body">
    ${m.map((x) => `<p class="msg ${x[0]}">${x[1]}<time>${x[2]}</time></p>`).join("")}
    <p class="chat-sys">${es ? "Prospecto guardado · Cita mañana 10:00" : "Lead saved · Visit tomorrow 10:00"}</p>
  </div>
  <div class="chat-input"><span>${es ? "Mensaje" : "Message"}</span></div>
</div>`;
};

/* ---------- Padel club: isometric map of the grounds + booking panel ---------- */
const iso = (x, y, h = 0) => `${((x - y) * 0.866).toFixed(1)},${((x + y) * 0.5 - h).toFixed(1)}`;
const poly = (pts, h, cls) => `<polygon class="${cls}" points="${pts.map(([x, y]) => iso(x, y, h)).join(" ")}"/>`;
const line = (a, b, cls = "cl") => `<polyline class="${cls}" points="${iso(...a)} ${iso(...b)}"/>`;
const clubMap = (lang) => {
  const W = 104, H = 56, G = 14; // court 20 x 10 m, drawn 104 x 56
  let courts = "";
  let n = 0;
  for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) {
    n++;
    const x = c * (W + G), y = r * (H + G);
    const sel = n === 5;
    courts += `<g class="court${sel ? " sel" : ""}">${poly([[x, y], [x + W, y], [x + W, y + H], [x, y + H]], 0, "cs")}
      ${line([x + W / 2, y], [x + W / 2, y + H], "net")}
      ${line([x + W * 0.2, y], [x + W * 0.2, y + H])}${line([x + W * 0.8, y], [x + W * 0.8, y + H])}
      ${line([x + W * 0.2, y + H / 2], [x + W * 0.8, y + H / 2])}
      <text x="${((x + W / 2 - (y + H / 2)) * 0.866).toFixed(1)}" y="${((x + W / 2 + y + H / 2) * 0.5 + 4).toFixed(1)}" text-anchor="middle">${n}</text></g>`;
  }
  // Clubhouse (restaurant-bar): extruded block to the right of the courts
  const bx = 3 * (W + G) + 10, by = 20, bw = 78, bd = 150, bh = 34;
  const house = `<g class="house">
    <polygon class="hs" points="${iso(bx, by + bd)} ${iso(bx + bw, by + bd)} ${iso(bx + bw, by + bd, bh)} ${iso(bx, by + bd, bh)}"/>
    <polygon class="hs2" points="${iso(bx + bw, by)} ${iso(bx + bw, by + bd)} ${iso(bx + bw, by + bd, bh)} ${iso(bx + bw, by, bh)}"/>
    ${poly([[bx, by], [bx + bw, by], [bx + bw, by + bd], [bx, by + bd]], bh, "ht")}
    <text x="${((bx + bw / 2 - (by + bd / 2)) * 0.866).toFixed(1)}" y="${((bx + bw / 2 + by + bd / 2) * 0.5 - bh + 4).toFixed(1)}" text-anchor="middle">${lang === "es" ? "Restaurante-bar" : "Restaurant-bar"}</text>
  </g>`;
  const trees = [[-24, 40], [-24, 120], [-24, 190], [120, -26], [250, -26], [440, 200], [380, 236], [60, 236]]
    .map(([x, y]) => { const [px, py] = iso(x, y).split(",").map(Number); return `<g class="tree"><ellipse cx="${px}" cy="${py}" rx="9" ry="5"/><circle cx="${px}" cy="${py - 9}" r="9"/></g>`; }).join("");
  const ground = poly([[-40, -40], [470, -40], [470, 250], [-40, 250]], 0, "ground");
  return `<svg class="club-map" viewBox="-250 -40 700 420" aria-hidden="true">${ground}${courts}${house}${trees}</svg>`;
};
const bookingPanel = (lang) => {
  const es = lang === "es";
  const days = es ? ["Lun 14", "Mar 15", "Mié 16", "Jue 17", "Vie 18"] : ["Mon 14", "Tue 15", "Wed 16", "Thu 17", "Fri 18"];
  const slots = ["07:00", "08:30", "10:00", "11:30", "13:00", "16:00", "17:30", "19:00", "20:30", "22:00"];
  const taken = new Set(["08:30", "10:00", "17:30", "20:30"]);
  const pick = "19:00";
  return `<div class="book" data-booking>
  <p class="book-h">${es ? "Reserva tu cancha" : "Book your court"}</p>
  <div class="book-days" aria-hidden="true">${days.map((d, i) => `<span class="${i === 1 ? "on" : ""}">${d}</span>`).join("")}</div>
  <p class="book-court" aria-hidden="true">${es ? "Cancha 5 · 90 min" : "Court 5 · 90 min"}</p>
  <div class="book-slots" role="group" aria-label="${es ? "Horarios de ejemplo" : "Sample times"}">${slots.map((s) => taken.has(s)
    ? `<button type="button" class="slot taken" disabled aria-label="${s} ${es ? "ocupado" : "taken"}">${s}</button>`
    : `<button type="button" class="slot" aria-pressed="${s === pick}">${s}</button>`).join("")}</div>
  <p class="book-cta"><span data-book-label data-tpl="${es ? "Reservar a las {t}" : "Book at {t}"}">${es ? "Reservar a las" : "Book at"} ${pick}</span></p>
</div>`;
};

/* ---------- Robot: ranges control panel ---------- */
const robotPanel = (lang) => {
  const t = C[lang].robot;
  const scale = (g) => { const [a, b] = g[1].replace(" g", "").split("–").map(Number); return [((a - 250) / 750) * 100, ((b - a) / 750) * 100]; };
  return `<div class="rp" data-robot>
  <div class="rp-top"><b>${t.panelH}</b><span>${t.panelMeta}</span></div>
  <ul class="rp-groups">${t.groups.map((g, i) => { const [l, w] = scale(g); return `<li data-g="${i}"><span class="rp-name">${g[0]}</span><span class="rp-vals"><span>${g[1]}</span><span>${g[2]}</span></span><span class="rp-track"><span style="left:${l.toFixed(1)}%;width:${w.toFixed(1)}%"></span></span></li>`; }).join("")}</ul>
  <div class="rp-read" aria-live="off"><span class="rp-label">${t.reading}</span><b data-rp-w>486 g</b><b data-rp-l>20.8 cm</b><span class="rp-goes">${t.goes} <b data-rp-g>${t.groups[0][0]}</b></span></div>
  <span class="rp-edit" aria-hidden="true">${t.edit}</span>
</div>`;
};

/* ---------- Brand marks (generic, invented) ---------- */
const MARKS = [
  // painting: roller
  `<svg viewBox="0 0 64 64" aria-hidden="true"><rect x="10" y="12" width="36" height="14" rx="4" fill="currentColor"/><path d="M46 19h6v12H31v8" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linejoin="round"/><rect x="27" y="39" width="8" height="16" rx="2" fill="currentColor"/></svg>`,
  // marine: wave + hull
  `<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M10 30h44l-7 12H17z" fill="currentColor"/><path d="M30 30V12l14 14" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linejoin="round"/><path d="M6 50c6 0 6-4 13-4s7 4 13 4 7-4 13-4 6 4 13 4" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round"/></svg>`,
  // electrician: bolt in a circle
  `<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="24" fill="none" stroke="currentColor" stroke-width="3.5"/><path d="M35 12 21 36h11l-3 16 14-24H32z" fill="currentColor"/></svg>`,
  // performance shop: speed chevrons
  `<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M8 18h18l14 14-14 14H8l14-14z" fill="currentColor"/><path d="M32 18h10l14 14-14 14H32l14-14z" fill="currentColor" opacity=".55"/></svg>`,
  // arena: arch
  `<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M8 50V34a24 24 0 0 1 48 0v16" fill="none" stroke="currentColor" stroke-width="3.5"/><path d="M20 50V36a12 12 0 0 1 24 0v14" fill="none" stroke="currentColor" stroke-width="3.5"/><path d="M4 52h56" stroke="currentColor" stroke-width="3.5" stroke-linecap="round"/></svg>`,
];
const van = (lang) => `<svg class="van" viewBox="0 0 520 220" aria-hidden="true">
  <path class="van-body" d="M24 170 V70 Q24 44 50 44 H330 Q352 44 366 60 L420 116 L470 128 Q496 134 496 160 V170 Z"/>
  <path class="van-glass" d="M344 64 L398 118 H344 Z"/>
  <path class="van-stripe" d="M24 132 H496 V146 H24 Z"/>
  <path class="van-stripe2" d="M24 150 H496 V156 H24 Z"/>
  <g transform="translate(64 70) scale(0.82)" class="van-mark">${MARKS[0].replace(/<\/?svg[^>]*>/g, "")}</g>
  <text class="van-word" x="128" y="94">${lang === "es" ? "Pintura" : "Painting"}</text>
  <text class="van-sub" x="129" y="116">${lang === "es" ? "Residencial y comercial" : "Residential & commercial"}</text>
  <circle class="van-wheel" cx="110" cy="172" r="30"/><circle class="van-hub" cx="110" cy="172" r="12"/>
  <circle class="van-wheel" cx="410" cy="172" r="30"/><circle class="van-hub" cx="410" cy="172" r="12"/>
  <path class="van-shadow" d="M40 206 H480"/>
</svg>`;

/* ---------- Small extra examples ---------- */
const kitchenScreen = (lang) => {
  const es = lang === "es";
  const o = es
    ? [["Mesa 4", "3 tacos al pastor · 1 quesadilla · 2 aguas", "En cocina", "s-assigned"], ["Mesa 7", "2 pozoles · 1 tostada", "Listo", "s-ok"], ["Para llevar", "Orden de 6 tacos · 1 refresco", "Nuevo", "s-in"]]
    : [["Table 4", "3 al pastor tacos · 1 quesadilla · 2 aguas frescas", "Cooking", "s-assigned"], ["Table 7", "2 pozoles · 1 tostada", "Ready", "s-ok"], ["Takeout", "6 tacos · 1 soda", "New", "s-in"]];
  return `<div class="mini-app" aria-hidden="true"><div class="ma-top"><b>${es ? "Pedidos" : "Orders"}</b><span>${es ? "Cocina" : "Kitchen"}</span></div>
  ${o.map((x) => `<div class="ma-card"><div><b>${x[0]}</b><span class="la-pill ${x[3]}">${x[2]}</span></div><p>${x[1]}</p></div>`).join("")}
  <div class="ma-total"><span>${es ? "Cuenta mesa 4" : "Table 4 bill"}</span><b>${es ? "Lista" : "Ready"}</b></div></div>`;
};
const clinicScreen = (lang) => {
  const es = lang === "es";
  return `<div class="mini-app" aria-hidden="true"><div class="ma-top"><b>${es ? "Agenda" : "Schedule"}</b><span>${es ? "Martes" : "Tuesday"}</span></div>
  ${(es ? [["09:00", "Consulta general", "Confirmada"], ["09:30", "Seguimiento", "Confirmada"], ["10:30", "Primera vez", "Recordatorio enviado"], ["11:00", "Libre", ""]] : [["09:00", "General visit", "Confirmed"], ["09:30", "Follow-up", "Confirmed"], ["10:30", "First visit", "Reminder sent"], ["11:00", "Open", ""]])
    .map((x) => `<div class="ma-slot${x[2] ? "" : " free"}"><time>${x[0]}</time><span>${x[1]}</span>${x[2] ? `<small>${x[2]}</small>` : ""}</div>`).join("")}
  <p class="ma-remind">${es ? "Hola, te recordamos tu cita mañana a las 10:30. Responde 1 para confirmar." : "Hi, a reminder of your appointment tomorrow at 10:30. Reply 1 to confirm."}</p></div>`;
};

/* ---------- Page ---------- */
export function portfolio(lang) {
  const t = C[lang];
  const es = lang === "es";

  const hero = `
<section class="pf-hero">
  <div class="wrap pf-hero-grid">
    <div class="reveal">
      <h1>${t.h1}</h1>
      <p class="lead">${t.lead}</p>
    </div>
    <nav class="pf-index reveal" aria-label="${t.indexLabel}">
      <ul>${t.index.map(([id, biz, change]) => `<li><a href="#${id}"><span class="pf-ix-biz">${biz}</span><span class="pf-ix-change">${change}</span><span class="pf-ix-go">${DOWN}</span></a></li>`).join("")}</ul>
      <p class="pf-note">${t.note}</p>
    </nav>
  </div>
</section>`;

  const fish = `
<section class="pf-story pf-fish" id="pesquera" aria-labelledby="pesquera-h">
  <div class="wrap">
    <div class="pf-fish-head reveal">
      <h2 id="pesquera-h">${t.fish.h}</h2>
      <p class="lead">${t.fish.lead}</p>
    </div>
    ${beforeAfter(t, t.fish.before, t.fish.after)}${whyBlock(lang, "fish")}
  </div>
  <div class="pf-stage pf-fish-stage">
    <div class="wrap">
      <figure class="pf-duo reveal">
        ${laptop(officeScreen(lang), "pf-duo-laptop")}
        ${tablet(lotApp(lang), "pf-duo-tablet")}
        <figcaption>${t.fish.tryIt} ${t.sample}</figcaption>
      </figure>
    </div>
  </div>
  <div class="wrap">
    <div class="pf-fish-built reveal">
      <h3 class="pf-built-h">${t.built}</h3>
      <dl>${t.fish.built.map((b) => `<div><dt>${b[0]}</dt><dd>${b[1]}</dd></div>`).join("")}</dl>
      <p class="pf-cta-line">${btn(wa(lang, "seafood"), t.fish.cta)}</p>
    </div>
  </div>
</section>`;

  const cars = `
<section class="pf-story pf-cars dark" id="autos" aria-labelledby="autos-h">
  <div class="wrap pf-cars-grid">
    <figure class="pf-cars-shot reveal">
      ${laptop(carsScreen(lang), "pf-cars-laptop")}
      ${phone(chatScreen(lang), "pf-cars-phone")}
      <figcaption>${es ? "Inventario y prospectos en la computadora; el recepcionista virtual contesta en WhatsApp a las 11:47 de la noche." : "Inventory and leads on the computer; the virtual receptionist answers on WhatsApp at 11:47 at night."} ${t.sample}</figcaption>
    </figure>
    <div class="pf-cars-text">
      <h2 id="autos-h" class="reveal">${t.cars.h}</h2>
      <p class="lead reveal">${t.cars.lead}</p>
      ${builtList(t, t.cars.built)}
    </div>
  </div>
  <div class="wrap">${beforeAfter(t, t.cars.before, t.cars.after, { dark: true })}${whyBlock(lang, "cars")}</div>
</section>`;

  const club = `
<section class="pf-story pf-club" id="club" aria-labelledby="club-h">
  <div class="pf-club-grid">
    <div class="pf-club-text">
      <h2 id="club-h" class="reveal">${t.club.h}</h2>
      <p class="lead reveal">${t.club.lead}</p>
      ${builtList(t, t.club.built)}
    </div>
    <figure class="pf-club-shot reveal">
      ${browser(es ? "…/reservar" : "…/book", `<div class="club-site">${clubMap(lang)}${bookingPanel(lang)}</div>`)}
      <figcaption>${es ? "Vista del sitio: el terreno en 3D y la reserva al lado. Toca un horario." : "The site: the grounds in 3D with booking alongside. Tap a time."} ${t.sample}</figcaption>
    </figure>
  </div>
  <div class="wrap">${beforeAfter(t, t.club.before, t.club.after)}${whyBlock(lang, "club")}</div>
</section>`;

  const robot = `
<section class="pf-story pf-robot dark" id="robot" aria-labelledby="robot-h">
  <div class="wrap">
    <div class="pf-robot-head">
      <h2 id="robot-h" class="reveal">${t.robot.h}</h2>
      <p class="lead reveal">${t.robot.lead}</p>
    </div>
    ${robotDiagram(lang)}
    <div class="pf-robot-grid">
      <figure class="pf-robot-panel reveal">${robotPanel(lang)}<figcaption>${es ? "Panel de rangos, recreado con valores de ejemplo." : "Range panel, recreated with sample values."}</figcaption></figure>
      <div class="reveal">
        ${beforeAfter(t, t.robot.before, t.robot.after, { dark: true }).replace(" reveal", "")}${whyBlock(lang, "robot").replace(" reveal", "")}
        <p class="pf-cta-line">${btn(wa(lang, "robot"), t.robot.cta)}</p>
      </div>
    </div>
  </div>
</section>`;

  const brands = `
<section class="pf-story pf-brands" id="marcas" aria-labelledby="marcas-h">
  <div class="wrap">
    <div class="pf-brands-head">
      <h2 id="marcas-h" class="reveal">${t.brands.h}</h2>
      <p class="lead reveal">${t.brands.lead}</p>
    </div>
    <figure class="pf-brand-board reveal">
      <div class="pf-van">${van(lang)}</div>
      <div class="pf-cards" aria-hidden="true">
        <div class="bcard front">${MARKS[2]}<b>${es ? "Electricidad" : "Electrical"}</b><span>${es ? "Residencial · Comercial · Industrial" : "Residential · Commercial · Industrial"}</span></div>
        <div class="bcard back"><b>${es ? "Nombre Apellido" : "First Last"}</b><span>${es ? "Electricista certificado" : "Licensed electrician"}</span><span class="bc-line">(000) 000-0000</span><span class="bc-line">${es ? "hola@ejemplo.com" : "hello@example.com"}</span><i>${MARKS[2]}</i></div>
      </div>
      <ul class="pf-marks">${t.brands.marks.map((m, i) => `<li><span class="mk">${MARKS[i]}</span><span>${m}</span></li>`).join("")}</ul>
      <figcaption>${es ? "Marcas recreadas para mostrar el tipo de trabajo; no son los logos de los clientes." : "Marks recreated to show the kind of work; they are not the clients' logos."}</figcaption>
    </figure>
    ${beforeAfter(t, t.brands.before, t.brands.after)}${whyBlock(lang, "brands")}
    <p class="pf-cta-line reveal">${btn(wa(lang, "design"), t.brands.cta)}</p>
  </div>
</section>`;

  const exRow = (h, ex, screen, flip) => `
    <article class="pf-ex${flip ? " flip" : ""} reveal">
      <div class="pf-ex-shot">${phone(screen, "pf-ex-phone")}</div>
      <div class="pf-ex-text">
        <p class="pf-ex-tag">${t.example}</p>
        <h3>${h}</h3>
        <dl class="pf-ex-ba"><div><dt>${t.before}</dt><dd>${ex.before}</dd></div><div><dt>${t.now}</dt><dd>${ex.after}</dd></div></dl>
        <p class="pf-ex-why">${ex.why}</p>
      </div>
    </article>`;
  const more = `
<section class="pf-story pf-more" id="ejemplos" aria-labelledby="ejemplos-h">
  <div class="wrap">
    <h2 id="ejemplos-h" class="reveal">${t.more.h}</h2>
    <p class="lead reveal">${t.more.lead}</p>
    <div class="pf-ex-list">
      ${exRow(t.more.rest.h, { ...t.more.rest, why: WHY[lang].rest }, kitchenScreen(lang), false)}
      ${exRow(t.more.clinic.h, { ...t.more.clinic, why: WHY[lang].clinic }, clinicScreen(lang), true)}
    </div>
  </div>
</section>`;

  const body = hero + fish + cars + club + robot + more + brands + ideasForm(lang) +
    ctaBand({ lang, title: t.closing.title, text: t.closing.text, button: t.closing.button });

  return { key: "portfolio", title: t.title, description: t.description, body, css: ["/assets/css/portfolio.css"], js: ["/assets/js/portfolio.js"] };
}
