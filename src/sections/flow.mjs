// How-we-work flow diagram: six steps on a track. A pulse travels the track and
// lights each step in turn; the build step shows its review loop. flow.js drives
// it; without JS or with reduced motion every step shows at once.
const F = {
  es: {
    label: "Diagrama de cómo trabajamos",
    loop: ["Te mostramos avances", "Tú revisas", "Ajustamos"],
    steps: [
      ["Plática", "Nos escribes por el chat o WhatsApp y nos cuentas qué hace tu negocio.", "Día 1"],
      ["Diagnóstico", "Vemos cómo trabajas hoy: qué está en papel, en Excel o en mensajes.", "Primera semana"],
      ["Propuesta", "Te mandamos por escrito qué vamos a construir, en qué orden y cuánto cuesta.", "Tú apruebas"],
      ["Construcción", "Construimos por partes y te enseñamos avances seguido.", "Por etapas"],
      ["Capacitación", "Entrenamos a quien lo va a usar, en tu planta u oficina.", "Arranque"],
      ["Soporte", "Plan mensual con respaldos, cambios y soporte.", "Siempre"],
    ],
  },
  en: {
    label: "Diagram of how we work",
    loop: ["We show progress", "You review", "We adjust"],
    steps: [
      ["Conversation", "Message us in the chat or on WhatsApp and tell us what your business does.", "Day 1"],
      ["Diagnosis", "We look at how you work today: what lives on paper, in spreadsheets or in messages.", "First week"],
      ["Proposal", "We send in writing what we'll build, in what order and what it costs.", "You approve"],
      ["Build", "We build in stages and show you progress often.", "In stages"],
      ["Training", "We train the people who will use it, at your plant or office.", "Launch"],
      ["Support", "A monthly plan with backups, changes and support.", "Ongoing"],
    ],
  },
};

export function flowDiagram(lang) {
  const f = F[lang];
  return `
<section class="section hwf-sec" aria-label="${f.label}">
  <div class="wrap">
    <ol class="hwf" data-flow>
      <span class="hwf-track" aria-hidden="true"><span class="hwf-fill"></span></span>
      ${f.steps.map((s, i) => `
      <li class="hwf-step${i === 3 ? " has-loop" : ""}" style="--i:${i}">
        <span class="hwf-node" aria-hidden="true">${String(i + 1).padStart(2, "0")}</span>
        <div class="hwf-card">
          <span class="hwf-when">${s[2]}</span>
          <h2>${s[0]}</h2>
          <p>${s[1]}</p>
          ${i === 3 ? `<ul class="hwf-loop" aria-label="${s[0]}">${f.loop.map((l) => `<li>${l}</li>`).join("")}</ul>` : ""}
        </div>
      </li>`).join("")}
    </ol>
  </div>
</section>`;
}
