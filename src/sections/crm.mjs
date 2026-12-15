// CRM demo: a customer's phone (WhatsApp / Messenger style chat with the virtual
// receptionist) beside the business's CRM on a laptop, updating in sync.
// Sample data only. The markup here is the static scaffold; public/assets/js/crm.js
// plays the scenarios from the JSON embedded at the end of the section.

const I = {
  wa: `<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 1.6a6.3 6.3 0 0 0-5.4 9.6L1.8 14.4l3.3-.8A6.3 6.3 0 1 0 8 1.6Z" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/><path d="M5.9 5.2c.2-.3.5-.3.7 0l.5 1c.1.2 0 .4-.1.6l-.3.3c.4.8 1 1.4 1.9 1.9l.3-.3c.2-.1.4-.2.6-.1l1 .5c.3.2.3.5 0 .8-.5.6-1.3.7-2 .3a6 6 0 0 1-2.9-2.9c-.4-.8-.3-1.5.3-2.1Z" fill="currentColor"/></svg>`,
  ms: `<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 1.5C4.3 1.5 1.5 4.2 1.5 7.7c0 1.9.8 3.5 2.2 4.6v2.2l2-1.1c.7.2 1.5.3 2.3.3 3.7 0 6.5-2.7 6.5-6.1S11.7 1.5 8 1.5Z" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/><path d="m4.4 9.6 2.4-2.5 1.3 1.3 2.5-1.3-2.4 2.5-1.3-1.3Z" fill="currentColor"/></svg>`,
  web: `<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.2" fill="none" stroke="currentColor" stroke-width="1.3"/><path d="M1.8 8h12.4M8 1.8c1.8 2 1.8 10.4 0 12.4M8 1.8c-1.8 2-1.8 10.4 0 12.4" fill="none" stroke="currentColor" stroke-width="1.1"/></svg>`,
  cal: `<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="2" y="3" width="12" height="11" rx="2" fill="none" stroke="currentColor" stroke-width="1.3"/><path d="M2 6.5h12M5.5 1.5v3M10.5 1.5v3" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/></svg>`,
  car: `<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2.5 10.5V8.2l1.4-3.4c.2-.5.6-.8 1.1-.8h6c.5 0 .9.3 1.1.8l1.4 3.4v2.3" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/><path d="M1.8 8.4h12.4v2.8H1.8z" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/><circle cx="4.6" cy="12.2" r="1.1" fill="currentColor"/><circle cx="11.4" cy="12.2" r="1.1" fill="currentColor"/></svg>`,
  grid: `<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="2" y="2.5" width="3" height="11" rx="1" fill="none" stroke="currentColor" stroke-width="1.3"/><rect x="6.5" y="2.5" width="3" height="7" rx="1" fill="none" stroke="currentColor" stroke-width="1.3"/><rect x="11" y="2.5" width="3" height="9" rx="1" fill="none" stroke="currentColor" stroke-width="1.3"/></svg>`,
  chat: `<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2.5 3.5h11v7.5H7l-3 2.5V11H2.5z" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/></svg>`,
  chart: `<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2.5 13.5h11M4.5 11V8M8 11V4.5M11.5 11V6.5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>`,
  search: `<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="7" cy="7" r="4.3" fill="none" stroke="currentColor" stroke-width="1.3"/><path d="m10.2 10.2 3.3 3.3" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/></svg>`,
  replay: `<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8a5 5 0 1 0 1.6-3.7" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/><path d="M3.2 1.8v3h3" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  pause: `<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M5.5 3.5v9M10.5 3.5v9" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`,
  play: `<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M5 3.2v9.6L12.6 8Z" fill="currentColor"/></svg>`,
  back: `<svg viewBox="0 0 16 16" aria-hidden="true"><path d="m10 3-5 5 5 5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  tick: `<svg viewBox="0 0 18 12" aria-hidden="true"><path d="m1.5 6.5 3 3 6-7M7.5 9.5l6-7" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  photo: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 18V9.5a3 3 0 0 1 3-3h1.5L11 4h2l1.5 2.5H16a3 3 0 0 1 3 3V18" fill="none" stroke="currentColor" stroke-width="1.3"/><path d="M4 18h16M8 18v-4.5a4 4 0 0 1 8 0V18" fill="none" stroke="currentColor" stroke-width="1.3"/></svg>`,
};

const C = {
  es: {
    h: "Un cliente escribe a las once de la noche. Tu CRM ya lo tiene.",
    lead: "Así funciona en una yarda de autos: la recepcionista virtual contesta en WhatsApp y Messenger a cualquier hora, agenda la prueba de manejo y guarda cada cliente en tu CRM. Sin libreta y sin mensajes perdidos.",
    sample: "Demo con datos de ejemplo",
    pick: "Elige una conversación",
    replay: "Repetir",
    pause: "Pausar",
    play: "Reproducir",
    summary: "Demostración animada con datos de ejemplo. A la izquierda, el teléfono de un cliente que escribe por WhatsApp a una yarda de autos; la recepcionista virtual le contesta, le ofrece horarios y agenda una prueba de manejo. A la derecha, el CRM de la yarda: el cliente aparece como prospecto nuevo, pasa a contactado y luego a cita agendada, con el vehículo, el origen del mensaje y la hora de la cita.",
    biz: "Tu Yarda de Autos",
    online: "Recepcionista virtual · en línea",
    typing: "escribiendo…",
    today: "Hoy",
    inputPh: "Mensaje",
    chooseHint: "Toca un horario",
    app: "Yarda · CRM",
    nav: ["Pipeline", "Conversaciones", "Inventario", "Citas", "Reportes"],
    view: "Pipeline de ventas",
    searchPh: "Buscar cliente o vehículo",
    live: "En vivo",
    kpi: ["Prospectos hoy", "Citas esta semana"],
    stages: ["Nuevo", "Contactado", "Cita agendada", "Vendido"],
    detail: { empty: "Selecciona un prospecto", vehicle: "Vehículo", appt: "Cita", source: "Origen", owner: "Vendedor", activity: "Actividad", pending: "Por agendar", stock: "Disponible" },
    sync: "Guardado en el CRM",
    srStage: "CRM: {name} pasó a {stage}.",
    ai: "IA",
  },
  en: {
    h: "A customer writes at eleven at night. Your CRM already has them.",
    lead: "Here is how it works at a car lot: the virtual receptionist answers on WhatsApp and Messenger at any hour, books the test drive and saves every customer in your CRM. No notebook and no lost messages.",
    sample: "Demo with sample data",
    pick: "Pick a conversation",
    replay: "Replay",
    pause: "Pause",
    play: "Play",
    summary: "Animated demo with sample data. On the left, the phone of a customer messaging a car lot on WhatsApp; the virtual receptionist answers, offers times and books a test drive. On the right, the lot's CRM: the customer appears as a new lead, moves to contacted and then to appointment booked, with the vehicle, the message source and the appointment time.",
    biz: "Your Car Lot",
    online: "Virtual receptionist · online",
    typing: "typing…",
    today: "Today",
    inputPh: "Message",
    chooseHint: "Tap a time",
    app: "Lot · CRM",
    nav: ["Pipeline", "Conversations", "Inventory", "Appointments", "Reports"],
    view: "Sales pipeline",
    searchPh: "Search customer or vehicle",
    live: "Live",
    kpi: ["Leads today", "Appointments this week"],
    stages: ["New", "Contacted", "Appointment", "Sold"],
    detail: { empty: "Select a lead", vehicle: "Vehicle", appt: "Appointment", source: "Source", owner: "Salesperson", activity: "Activity", pending: "Not booked yet", stock: "Available" },
    sync: "Saved to the CRM",
    srStage: "CRM: {name} moved to {stage}.",
    ai: "AI",
  },
};

// Seed board: [name, vehicle, source, meta, stage]
const SEED = {
  es: [
    ["Lucía Mora", "Mazda 3 2017", "ms", "10:12", 0],
    ["Raúl Peña", "Ford Lobo 2016", "wa", "Ayer", 1],
    ["Sofía Ruiz", "Kia Rio 2021", "web", "Ayer", 1],
    ["Iván Castro", "Jeep Compass 2019", "wa", "Hoy 17:30", 2],
    ["Paola Vega", "Nissan Versa 2019", "wa", "$198,000", 3],
    ["Tomás Ortiz", "Toyota RAV4 2017", "ms", "$335,000", 3],
  ],
  en: [
    ["Lucía Mora", "Mazda 3 2017", "ms", "10:12", 0],
    ["Raúl Peña", "Ford Lobo 2016", "wa", "Yesterday", 1],
    ["Sofía Ruiz", "Kia Rio 2021", "web", "Yesterday", 1],
    ["Iván Castro", "Jeep Compass 2019", "wa", "Today 17:30", 2],
    ["Paola Vega", "Nissan Versa 2019", "wa", "$198,000", 3],
    ["Tomás Ortiz", "Toyota RAV4 2017", "ms", "$335,000", 3],
  ],
};

// Scenarios. Steps: c = customer, b = receptionist. {x} = the time the customer picks.
// st = pipeline stage after the step; log = CRM activity line; appt = appointment label.
const S = {
  es: [
    {
      tab: "CR-V 2018", tabSub: "Messenger · 11:47", chan: "ms", chanName: "Messenger",
      name: "Mariana López", ini: "ML", phone: "Facebook Messenger", owner: "Ana S.", clock: "11:47",
      car: "Honda CR-V EX 2018", inv: "INV-0388", km: "81,200 km", price: "$369,000", color: "Blanco",
      steps: [
        { w: "c", t: "11:47", text: "Buenas, ¿la CR-V 2018 se puede sacar a crédito?", st: 0, log: "Mensaje entrante por Messenger" },
        { w: "b", t: "11:47", text: "¡Hola, Mariana! Sí, trabajamos con financieras y un asesor te cotiza con tu enganche. ¿Quieres verla en persona este sábado?", st: 1, log: "Contestó la recepcionista virtual · interés en crédito", car: 1 },
        { w: "c", t: "11:48", text: "Sí, ¿a qué hora abren?" },
        { w: "b", t: "11:48", text: "El sábado abrimos de 9:00 a 15:00. Tengo libre:", ch: ["9:30", "11:00", "13:30"], pick: 1 },
        { w: "c", t: "11:49", text: "A las {x}" },
        { w: "b", t: "11:49", text: "Agendado: sábado 19 a las {x} con Ana. Trae tu INE y un comprobante de domicilio para la precalificación.", st: 2, log: "Cita agendada · Ana S. · precalificación", appt: "Sáb 19 dic · {x}" },
      ],
    },
    {
      tab: "Tacoma 2019", tabSub: "WhatsApp · 16:02", chan: "wa", chanName: "WhatsApp",
      name: "Daniel Ríos", ini: "DR", phone: "+52 664 ••• 4821", owner: "Jorge A.", clock: "16:02",
      car: "Toyota Tacoma TRD Sport 2019", inv: "INV-0419", km: "68,400 km", price: "$489,000", color: "Gris",
      steps: [
        { w: "c", t: "16:02", text: "Hola, ¿sigue disponible la Tacoma 2019 gris?", st: 0, log: "Mensaje entrante por WhatsApp" },
        { w: "b", t: "16:02", text: "¡Hola, Daniel! Sí, sigue disponible: Tacoma TRD Sport 2019, 68,400 km, $489,000. ¿Te gustaría venir a manejarla?", st: 1, log: "Contestó la recepcionista virtual", car: 1 },
        { w: "c", t: "16:03", text: "Sí, ¿qué horarios tienen mañana?" },
        { w: "b", t: "16:03", text: "Mañana martes tengo libre:", ch: ["10:30", "12:00", "17:00"], pick: 1 },
        { w: "c", t: "16:04", text: "A las {x}, porfa" },
        { w: "b", t: "16:04", text: "Listo, Daniel. Tu prueba de manejo quedó el martes 15 a las {x}. Te mando la ubicación y un recordatorio una hora antes.", st: 2, log: "Prueba de manejo agendada · Jorge A.", appt: "Mar 15 dic · {x}" },
      ],
    },
    {
      tab: "Sentra 2020", tabSub: "WhatsApp · 23:47", chan: "wa", chanName: "WhatsApp",
      name: "Héctor Gil", ini: "HG", phone: "+52 664 ••• 1307", owner: "Jorge A.", clock: "23:47",
      car: "Nissan Sentra Advance 2020", inv: "INV-0452", km: "54,900 km", price: "$279,000", color: "Rojo",
      steps: [
        { w: "c", t: "23:47", text: "¿Me mandan fotos del interior del Sentra rojo?", st: 0, log: "Mensaje entrante por WhatsApp · fuera de horario" },
        { w: "b", t: "23:47", text: "Claro, aquí están. Asientos de tela sin detalles, 54,900 km, un solo dueño.", photos: 3, st: 1, log: "Contestó la recepcionista virtual · envió 3 fotos", car: 1 },
        { w: "c", t: "23:49", text: "Se ve bien. ¿Puedo ir mañana temprano?" },
        { w: "b", t: "23:49", text: "Abrimos a las 9:00. Mañana tengo libre:", ch: ["9:30", "10:00", "11:30"], pick: 0 },
        { w: "c", t: "23:50", text: "{x} está bien" },
        { w: "b", t: "23:50", text: "Te espero el martes 15 a las {x}. Pregunta por Jorge en la entrada.", st: 2, log: "Prueba de manejo agendada · Jorge A.", appt: "Mar 15 dic · {x}" },
      ],
    },
  ],
  en: [
    {
      tab: "CR-V 2018", tabSub: "Messenger · 11:47 am", chan: "ms", chanName: "Messenger",
      name: "Mariana López", ini: "ML", phone: "Facebook Messenger", owner: "Ana S.", clock: "11:47",
      car: "Honda CR-V EX 2018", inv: "INV-0388", km: "81,200 km", price: "$369,000", color: "White",
      steps: [
        { w: "c", t: "11:47", text: "Hello, can I finance the 2018 CR-V?", st: 0, log: "Incoming Messenger message" },
        { w: "b", t: "11:47", text: "Hi Mariana! Yes, we work with lenders and an advisor will quote you based on your down payment. Want to see it in person this Saturday?", st: 1, log: "Virtual receptionist replied · financing interest", car: 1 },
        { w: "c", t: "11:48", text: "Sure, what time do you open?" },
        { w: "b", t: "11:48", text: "On Saturday we're open 9:00 to 15:00. I have:", ch: ["9:30", "11:00", "13:30"], pick: 1 },
        { w: "c", t: "11:49", text: "{x} works" },
        { w: "b", t: "11:49", text: "Booked: Saturday the 19th at {x} with Ana. Bring your ID and a proof of address for pre-approval.", st: 2, log: "Appointment booked · Ana S. · pre-approval", appt: "Sat Dec 19 · {x}" },
      ],
    },
    {
      tab: "Tacoma 2019", tabSub: "WhatsApp · 4:02 pm", chan: "wa", chanName: "WhatsApp",
      name: "Daniel Ríos", ini: "DR", phone: "+52 664 ••• 4821", owner: "Jorge A.", clock: "16:02",
      car: "Toyota Tacoma TRD Sport 2019", inv: "INV-0419", km: "68,400 km", price: "$489,000", color: "Gray",
      steps: [
        { w: "c", t: "16:02", text: "Hi, is the gray 2019 Tacoma still available?", st: 0, log: "Incoming WhatsApp message" },
        { w: "b", t: "16:02", text: "Hi Daniel! Yes, it is: 2019 Tacoma TRD Sport, 68,400 km, $489,000 MXN. Would you like to come test drive it?", st: 1, log: "Virtual receptionist replied", car: 1 },
        { w: "c", t: "16:03", text: "Yes, what times do you have tomorrow?" },
        { w: "b", t: "16:03", text: "Tomorrow, Tuesday, I have:", ch: ["10:30", "12:00", "17:00"], pick: 1 },
        { w: "c", t: "16:04", text: "{x} please" },
        { w: "b", t: "16:04", text: "Done, Daniel. Your test drive is set for Tuesday the 15th at {x}. I'll send the location and a reminder one hour before.", st: 2, log: "Test drive booked · Jorge A.", appt: "Tue Dec 15 · {x}" },
      ],
    },
    {
      tab: "Sentra 2020", tabSub: "WhatsApp · 11:47 pm", chan: "wa", chanName: "WhatsApp",
      name: "Héctor Gil", ini: "HG", phone: "+52 664 ••• 1307", owner: "Jorge A.", clock: "23:47",
      car: "Nissan Sentra Advance 2020", inv: "INV-0452", km: "54,900 km", price: "$279,000", color: "Red",
      steps: [
        { w: "c", t: "23:47", text: "Can you send photos of the red Sentra's interior?", st: 0, log: "Incoming WhatsApp message · after hours" },
        { w: "b", t: "23:47", text: "Of course, here they are. Cloth seats in great shape, 54,900 km, one owner.", photos: 3, st: 1, log: "Virtual receptionist replied · sent 3 photos", car: 1 },
        { w: "c", t: "23:49", text: "Looks good. Can I come tomorrow morning?" },
        { w: "b", t: "23:49", text: "We open at 9:00. Tomorrow I have:", ch: ["9:30", "10:00", "11:30"], pick: 0 },
        { w: "c", t: "23:50", text: "{x} is fine" },
        { w: "b", t: "23:50", text: "See you Tuesday the 15th at {x}. Ask for Jorge at the entrance.", st: 2, log: "Test drive booked · Jorge A.", appt: "Tue Dec 15 · {x}" },
      ],
    },
  ],
};

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const seedCard = ([name, car, src, meta, stage]) => `<li class="crm-card" data-stage="${stage}">
  <span class="crm-card-name">${esc(name)}</span>
  <span class="crm-card-car">${esc(car)}</span>
  <span class="crm-card-meta"><span class="crm-src crm-src-${src}">${I[src]}</span><span class="crm-num">${esc(meta)}</span></span>
</li>`;

export const crmDemo = (lang) => {
  const c = C[lang];
  const seed = SEED[lang];
  const { h, lead, summary, nav, kpi, searchPh, ...ui } = c;
  const data = { ui, icons: { wa: I.wa, ms: I.ms, web: I.web, cal: I.cal, car: I.car, tick: I.tick, photo: I.photo, play: I.play, pause: I.pause }, scenarios: S[lang] };
  const json = JSON.stringify(data).replace(/</g, "\\u003c");
  const navIcons = [I.grid, I.chat, I.car, I.cal, I.chart];

  return `<section class="section dark crm-section" id="demo" aria-labelledby="demo-h">
  <div class="wrap">
    <div class="crm-head reveal">
      <h2 id="demo-h">${c.h}</h2>
      <p class="lead">${c.lead}</p>
    </div>

    <p class="sr-only">${c.summary}</p>

    <div class="crm-stage" data-crm data-scenario="0" data-chan="${S[lang][0].chan}">
      <div class="crm-phone" aria-label="${esc(c.biz)} · ${esc(c.online)}" role="group">
        <div class="phone-frame">
          <div class="phone-screen">
            <div class="phone-status" aria-hidden="true">
              <span class="crm-num" data-clock>${S[lang][0].clock}</span>
              <span class="phone-island"></span>
              <span class="phone-sys"><i class="sig"><b></b><b></b><b></b><b></b></i><i class="bat"><b></b></i></span>
            </div>
            <div class="chat-head">
              <span class="chat-back" aria-hidden="true">${I.back}</span>
              <span class="chat-avatar" aria-hidden="true">${I.car}</span>
              <span class="chat-who"><strong>${c.biz}</strong><span>${c.online}</span></span>
              <span class="chat-chan" data-chan-name aria-hidden="true">${S[lang][0].chanName}</span>
            </div>
            <div class="chat-body">
              <div class="chat-log" role="log" aria-live="polite" aria-relevant="additions" data-log>
                <p class="chat-day"><span>${c.today}</span></p>
              </div>
            </div>
            <div class="chat-choices" data-choices aria-label="${esc(c.chooseHint)}" role="group"></div>
            <div class="chat-input" aria-hidden="true">
              <span class="chat-field">${c.inputPh}</span>
              <span class="chat-mic"><svg viewBox="0 0 16 16"><rect x="5.5" y="1.8" width="5" height="8" rx="2.5" fill="none" stroke="currentColor" stroke-width="1.3"/><path d="M3.5 8a4.5 4.5 0 0 0 9 0M8 12.5v2" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/></svg></span>
            </div>
          </div>
        </div>
      </div>

      <div class="crm-sync" aria-hidden="true" data-sync><span class="crm-sync-dot"></span><span>${c.sync}</span> <span class="crm-num" data-sync-t></span></div>

      <div class="crm-laptop" role="group" aria-label="${esc(c.app)}">
        <div class="laptop-lid">
          <div class="laptop-screen">
            <div class="app">
              <aside class="app-side" aria-hidden="true">
                <span class="app-logo">B</span>
                <ul>${c.nav.map((n, i) => `<li${i === 0 ? ' class="on"' : ""}>${navIcons[i]}<span>${n}</span>${i === 1 ? '<em class="crm-num" data-convos>3</em>' : ""}</li>`).join("")}</ul>
              </aside>
              <div class="app-main">
                <div class="app-top">
                  <div class="app-title"><strong>${c.view}</strong><span class="app-live"><i></i>${c.live}</span></div>
                  <div class="app-search" aria-hidden="true">${I.search}<span>${c.searchPh}</span></div>
                </div>
                <div class="app-kpis">
                  <div><span>${c.kpi[0]}</span><strong class="crm-num" data-kpi="0">6</strong></div>
                  <div><span>${c.kpi[1]}</span><strong class="crm-num" data-kpi="1">11</strong></div>
                </div>
                <div class="app-work">
                  <div class="pipe" data-pipe>
                    ${c.stages.map((s, i) => `<section class="pipe-col" data-col="${i}" aria-label="${esc(s)}">
                      <h3><span>${s}</span><span class="crm-num" data-count>${seed.filter((x) => x[4] === i).length}</span></h3>
                      <ol class="pipe-list">${seed.filter((x) => x[4] === i).map(seedCard).join("")}</ol>
                    </section>`).join("")}
                  </div>
                  <aside class="lead-panel" data-panel aria-live="off">
                    <p class="lead-empty">${c.detail.empty}</p>
                  </aside>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="laptop-base" aria-hidden="true"><span></span></div>
      </div>
    </div>

    <div class="crm-controls">
      <div class="crm-pick" role="group" aria-label="${esc(c.pick)}">
        ${S[lang].map((s, i) => `<button type="button" class="crm-tab" data-pick="${i}" aria-pressed="${i === 0}"><span class="crm-tab-ic crm-src-${s.chan}">${I[s.chan]}</span><span><strong>${s.tab}</strong><span class="crm-num">${s.tabSub}</span></span></button>`).join("")}
      </div>
      <div class="crm-actions">
        <button type="button" class="crm-btn" data-toggle aria-label="${esc(c.pause)}"><span data-toggle-ic>${I.pause}</span><span data-toggle-t>${c.pause}</span></button>
        <button type="button" class="crm-btn" data-replay>${I.replay}<span>${c.replay}</span></button>
      </div>
      <p class="crm-note">${c.sample}</p>
      <p class="sr-only" aria-live="polite" data-sr></p>
    </div>
  </div>
  <script type="application/json" id="crm-data">${json}</script>
</section>`;
};
