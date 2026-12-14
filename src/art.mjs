// Line drawings for hero sections. Stroke-only SVG, uses currentColor; one blue accent element each.
// pathLength="1" on every shape lets CSS draw them in (see .art in site.css).
export const lobsterArt = () => `<div class="art art-lobster" aria-hidden="true">
<svg viewBox="0 0 400 490" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">
  <g class="axis" stroke-dasharray="2 6" opacity=".45"><path pathLength="1" d="M200 14 V486"/></g>
  <g class="body">
    <path pathLength="1" d="M200 70 C160 72 142 110 146 160 C148 190 160 215 200 224 C240 215 252 190 254 160 C258 110 240 72 200 70Z"/>
    <path pathLength="1" d="M152 132 C176 150 224 150 248 132"/>
    <path pathLength="1" d="M200 70 L200 54"/>
    <circle pathLength="1" cx="183" cy="78" r="4"/><circle pathLength="1" cx="217" cy="78" r="4"/>
    <path pathLength="1" d="M188 72 C150 42 108 22 56 10"/><path pathLength="1" d="M212 72 C250 42 292 22 344 10"/>
    <path pathLength="1" d="M193 66 C182 44 172 32 160 24"/><path pathLength="1" d="M207 66 C218 44 228 32 240 24"/>
    <path d="M148 128 C118 122 98 134 80 162"/><path d="M148 152 C118 146 98 158 80 186"/><path d="M148 176 C118 170 98 182 80 210"/><path d="M148 198 C118 192 98 204 80 232"/> <path d="M252 128 C282 122 302 134 320 162"/><path d="M252 152 C282 146 302 158 320 186"/><path d="M252 176 C282 170 302 182 320 210"/><path d="M252 198 C282 192 302 204 320 232"/>
    <rect x="148.0" y="226" width="104" height="27" rx="11"/><rect x="150.0" y="255" width="100" height="27" rx="11"/><rect x="152.0" y="284" width="96" height="27" rx="11"/><rect x="154.0" y="313" width="92" height="27" rx="11"/><rect x="156.0" y="342" width="88" height="27" rx="11"/><rect x="158.0" y="371" width="84" height="27" rx="11"/>
    <path d="M148.0 240 l-13 9"/><path d="M252.0 240 l13 9"/><path d="M150.0 269 l-13 9"/><path d="M250.0 269 l13 9"/><path d="M152.0 298 l-13 9"/><path d="M248.0 298 l13 9"/><path d="M154.0 327 l-13 9"/><path d="M246.0 327 l13 9"/><path d="M156.0 356 l-13 9"/><path d="M244.0 356 l13 9"/><path d="M158.0 385 l-13 9"/><path d="M242.0 385 l13 9"/>
    <path pathLength="1" d="M186 402 C150 407 140 444 160 468 C176 454 186 432 186 402Z"/>
    <path pathLength="1" d="M214 402 C250 407 260 444 240 468 C224 454 214 432 214 402Z"/>
    <ellipse pathLength="1" cx="200" cy="436" rx="13" ry="30"/>
  </g>
  <g class="cota" stroke="var(--blue, #1d3fd6)">
    <path pathLength="1" d="M318 70 V462"/><path pathLength="1" d="M308 70 H328"/><path pathLength="1" d="M308 462 H328"/>
    <path pathLength="1" d="M318 70 l-4 9 M318 70 l4 9 M318 462 l-4 -9 M318 462 l4 -9"/>
  </g>
  <g opacity=".55"><path pathLength="1" d="M22 252 h12 M28 246 v12"/><path pathLength="1" d="M366 252 h12 M372 246 v12"/></g>
</svg></div>`;

// Sorter mechanism sketch (from Sam's sorter_gimbal_stack_spacer_no_stop.svg), redrawn in site style.
// Tray on a load cell, mounted on a tilt bracket and a pan servo. Part numbers and build notes were removed on purpose.
const robotShapes = { es: `<path class="tray" pathLength="1" d="M240 66 Q355 104 470 66"/>
  <rect class="part" pathLength="1" x="385" y="88" width="60" height="18" rx="2"/>
  <rect class="part sense" pathLength="1" x="255" y="110" width="200" height="20" rx="2"/>
  <rect class="part" pathLength="1" x="257" y="132" width="58" height="11" rx="1"/>
  <rect class="part" pathLength="1" x="245" y="145" width="212" height="10" rx="2"/>
  <path class="rail" pathLength="1" d="M247 155 V264 M455 155 V266"/>
  <path class="rail" pathLength="1" d="M258 198 V305 H442 V198"/>
  <rect class="part" pathLength="1" x="266" y="196" width="168" height="104" rx="3"/>
  <circle class="part" pathLength="1" cx="247" cy="276" r="12"/>
  <circle class="part" pathLength="1" cx="455" cy="276" r="9"/>
  <rect class="part" pathLength="1" x="315" y="307" width="70" height="9" rx="2"/>
  <rect class="part" pathLength="1" x="305" y="318" width="90" height="70" rx="3"/>
  <rect class="part" pathLength="1" x="215" y="390" width="270" height="8" rx="2"/>
  <line class="lead" pathLength="1" x1="466" y1="70" x2="484" y2="70"/>
  <line class="lead" pathLength="1" x1="447" y1="97" x2="484" y2="97"/>
  <line class="lead" pathLength="1" x1="457" y1="120" x2="484" y2="120"/>
  <line class="lead" pathLength="1" x1="317" y1="137" x2="484" y2="143"/>
  <line class="lead" pathLength="1" x1="459" y1="152" x2="484" y2="168"/>
  <line class="lead" pathLength="1" x1="458" y1="205" x2="484" y2="202"/>
  <line class="lead" pathLength="1" x1="444" y1="236" x2="484" y2="236"/>
  <line class="lead" pathLength="1" x1="466" y1="276" x2="484" y2="276"/>
  <line class="lead" pathLength="1" x1="387" y1="311" x2="484" y2="311"/>
  <line class="lead" pathLength="1" x1="397" y1="352" x2="484" y2="352"/>
  <line class="lead" pathLength="1" x1="487" y1="394" x2="484" y2="394"/>
  <text class="lab" x="490" y="74">Bandeja</text>
  <text class="lab" x="490" y="101">Separador</text>
  <text class="lab" x="490" y="124">Celda de carga</text>
  <text class="lab" x="490" y="147">Espaciador</text>
  <text class="lab" x="490" y="172">Placa adaptadora</text>
  <text class="lab" x="490" y="206">Soporte en U (inclina)</text>
  <text class="lab" x="490" y="240">Soporte del cuerpo</text>
  <text class="lab" x="490" y="280">Brazo metálico y lado libre</text>
  <text class="lab" x="490" y="315">Disco de giro</text>
  <text class="lab" x="490" y="356">Servo de giro: soporta la carga</text>
  <text class="lab" x="490" y="398">Base</text>
  <text class="in" x="350" y="248" text-anchor="middle" dominant-baseline="central">Inclinación</text>
  <text class="in" x="350" y="353" text-anchor="middle" dominant-baseline="central">Giro</text>`, en: `<path class="tray" pathLength="1" d="M240 66 Q355 104 470 66"/>
  <rect class="part" pathLength="1" x="385" y="88" width="60" height="18" rx="2"/>
  <rect class="part sense" pathLength="1" x="255" y="110" width="200" height="20" rx="2"/>
  <rect class="part" pathLength="1" x="257" y="132" width="58" height="11" rx="1"/>
  <rect class="part" pathLength="1" x="245" y="145" width="212" height="10" rx="2"/>
  <path class="rail" pathLength="1" d="M247 155 V264 M455 155 V266"/>
  <path class="rail" pathLength="1" d="M258 198 V305 H442 V198"/>
  <rect class="part" pathLength="1" x="266" y="196" width="168" height="104" rx="3"/>
  <circle class="part" pathLength="1" cx="247" cy="276" r="12"/>
  <circle class="part" pathLength="1" cx="455" cy="276" r="9"/>
  <rect class="part" pathLength="1" x="315" y="307" width="70" height="9" rx="2"/>
  <rect class="part" pathLength="1" x="305" y="318" width="90" height="70" rx="3"/>
  <rect class="part" pathLength="1" x="215" y="390" width="270" height="8" rx="2"/>
  <line class="lead" pathLength="1" x1="466" y1="70" x2="484" y2="70"/>
  <line class="lead" pathLength="1" x1="447" y1="97" x2="484" y2="97"/>
  <line class="lead" pathLength="1" x1="457" y1="120" x2="484" y2="120"/>
  <line class="lead" pathLength="1" x1="317" y1="137" x2="484" y2="143"/>
  <line class="lead" pathLength="1" x1="459" y1="152" x2="484" y2="168"/>
  <line class="lead" pathLength="1" x1="458" y1="205" x2="484" y2="202"/>
  <line class="lead" pathLength="1" x1="444" y1="236" x2="484" y2="236"/>
  <line class="lead" pathLength="1" x1="466" y1="276" x2="484" y2="276"/>
  <line class="lead" pathLength="1" x1="387" y1="311" x2="484" y2="311"/>
  <line class="lead" pathLength="1" x1="397" y1="352" x2="484" y2="352"/>
  <line class="lead" pathLength="1" x1="487" y1="394" x2="484" y2="394"/>
  <text class="lab" x="490" y="74">Tray</text>
  <text class="lab" x="490" y="101">Standoff</text>
  <text class="lab" x="490" y="124">Load cell</text>
  <text class="lab" x="490" y="147">Spacer</text>
  <text class="lab" x="490" y="172">Adapter plate</text>
  <text class="lab" x="490" y="206">U-bracket (tilts)</text>
  <text class="lab" x="490" y="240">Body bracket</text>
  <text class="lab" x="490" y="280">Metal horn and free side</text>
  <text class="lab" x="490" y="315">Pan disc</text>
  <text class="lab" x="490" y="356">Pan servo: carries the load</text>
  <text class="lab" x="490" y="398">Base</text>
  <text class="in" x="350" y="248" text-anchor="middle" dominant-baseline="central">Tilt</text>
  <text class="in" x="350" y="353" text-anchor="middle" dominant-baseline="central">Pan</text>` };
export const robotArt = (lang = "es") => `<figure class="art art-robot" role="img" aria-label="${lang === "es" ? "Boceto del mecanismo: bandeja sobre celda de carga, con soporte de inclinación y servo de giro." : "Mechanism sketch: tray on a load cell, with a tilt bracket and a pan servo."}">
<svg viewBox="0 52 700 360" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  ${robotShapes[lang]}
</svg>
<figcaption>${lang === "es" ? "Detalle de la charola que pesa y voltea cada pieza hacia su grupo. Boceto, en desarrollo." : "Detail of the tray that weighs each piece and tips it toward its group. Sketch, in development."}</figcaption></figure>`;

/* ---------------- Robot ---------------- */
export const robotDiagram = (lang) => {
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

