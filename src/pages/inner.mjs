import { wa, btn, ROUTES, PHONE_DISPLAY, PRIVACY_EMAIL } from "../layout.mjs";
import { pageHero, ledger, bullets, section, ctaBand, confirm, ideasForm } from "../blocks.mjs";

const CTA = { es: "Escríbenos por WhatsApp", en: "Message us on WhatsApp" };
const QUOTE = { es: "Pide una cotización", en: "Get a quote" };

/* ---------------- Soluciones ---------------- */
export function solutions(lang) {
  const es = lang === "es";
  const items = es
    ? [
        ["Apps para tus procesos", "Rastreo de lotes, inventario, pedidos, embarques, finanzas y portal para inversionistas. Funciona en tablet, celular y computadora. Tu equipo captura una vez y todos ven lo mismo."],
        ["Sitios web y 3D", "Sitios rápidos que explican qué haces y cómo contactarte. Si tu negocio lo pide, lo hacemos en 3D o con animación, con reservas en línea."],
        ["CRM y agente de ventas con IA", "Un asistente que contesta en WhatsApp y Messenger a cualquier hora. Guarda cada contacto, da seguimiento y te avisa cuando alguien está listo para comprar."],
        ["Tienda en línea y catálogo de exportación", "Vende en línea o manda a tus compradores un catálogo con tus productos, presentaciones y una forma rápida de pedir cotización."],
        ["Diseño y marca", "Logotipo, identidad, tarjetas, rotulación de vehículos y anuncios para redes."],
      ]
    : [
        ["Process apps", "Lot tracking, inventory, orders, shipments, finances and an investor portal. Works on tablet, phone and computer. Your team enters data once and everyone sees the same thing."],
        ["Websites and 3D", "Fast sites that explain what you do and how to reach you. When your business calls for it, we build it in 3D or with animation, with online booking."],
        ["CRM and AI sales agent", "An assistant that answers on WhatsApp and Messenger at any hour. It saves every contact, follows up and hands you the buyers who are ready."],
        ["Online store and export catalog", "Sell online, or send buyers a catalog with your products, pack sizes and a quick way to ask for a quote."],
        ["Design and brand", "Logo, identity, business cards, vehicle graphics and social ads."],
      ];
  const withCta = items.map((it, i) => [it[0], it[1], `<p class="item-cta"><a class="link-arrow" href="${wa(lang, i === 4 ? "design" : "default")}" target="_blank" rel="noopener">${QUOTE[lang]}</a></p>`]);
  return {
    key: "solutions",
    title: es ? "Soluciones · Apps, sitios web, CRM con IA y catálogos | BSS" : "Solutions · Apps, websites, AI CRM and catalogs | BSS",
    description: es
      ? "Apps de procesos, sitios web y 3D, CRM con agente de ventas con IA, tienda en línea, catálogo de exportación y diseño de marca. Hechos a la medida en Ensenada."
      : "Process apps, websites and 3D, CRM with an AI sales agent, online stores, export catalogs and brand design. Custom built in Ensenada.",
    body:
      pageHero({ label: es ? "Soluciones" : "Solutions", h1: es ? "Lo que construimos para tu negocio." : "What we build for your business.", lead: es ? "Cada sistema se hace a la medida. Primero entendemos tu operación, después construimos." : "Every system is custom. First we learn how you operate, then we build." }) +
      section({ body: ledger(withCta, { h: "h2" }) }) +
      ctaBand({ lang, title: es ? "¿Cuál necesitas primero?" : "Which one do you need first?", text: es ? "Cuéntanos por WhatsApp y te decimos por dónde empezar." : "Tell us on WhatsApp and we'll tell you where to start.", button: CTA[lang] }),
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
      pageHero({ label: es ? "Cómo trabajamos" : "How we work", h1: es ? "Cuatro pasos, de la primera plática a la capacitación." : "Four steps, from the first conversation to training." }) +
      section({ body: ledger(es
        ? [["Conversación", "Nos escribes por WhatsApp. Platicamos de tu operación y, si hace falta, vamos a verla."], ["Propuesta", "Te mandamos por escrito qué vamos a construir, en qué orden y cuánto cuesta."], ["Construcción", "Te enseñamos avances seguido. Tú decides antes de seguir."], ["Capacitación y soporte", "Entrenamos a tu equipo y nos quedamos contigo después de entregar."]]
        : [["Conversation", "You message us on WhatsApp. We talk about your operation and, if needed, come see it."], ["Proposal", "We send in writing what we'll build, in what order and what it costs."], ["Build", "We show you progress often. You decide before we move on."], ["Training and support", "We train your team and stay with you after delivery."]], { h: "h2" }) }) +
      section({ soft: true, title: es ? "Plan mensual" : "Monthly plan", intro: es ? "Después de entregar, tu sistema sigue con nosotros. El plan mensual incluye:" : "After delivery, your system stays with us. The monthly plan includes:", body: bullets(es
        ? ["Hosting y dominio funcionando.", "Actualizaciones de seguridad y respaldos.", "Cambios pequeños cada mes.", "Soporte por WhatsApp.", "Capacitación para personal nuevo."]
        : ["Hosting and domain kept running.", "Security updates and backups.", "Small changes every month.", "WhatsApp support.", "Training for new staff."]) }) +
      ctaBand({ lang, title: es ? "Empecemos por la conversación." : "Let's start with the conversation.", button: QUOTE[lang] }),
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
      pageHero({ label: es ? "Contacto" : "Contact", h1: es ? "Escríbenos. Te contestamos." : "Send us a message. We'll write back.", lead: es ? "Por ahora atendemos solo por WhatsApp, las 24 horas." : "We take messages on WhatsApp, 24 hours a day. It works from any US phone: tap the button and the chat opens with our number already filled in.", ctaLang: lang, ctaText: `${CTA[lang]}` }) +
      section({ body: `<dl class="contact-dl reveal">
        <div><dt>WhatsApp</dt><dd><a href="${wa(lang)}" target="_blank" rel="noopener">${PHONE_DISPLAY}</a></dd></div>
        <div><dt>${es ? "Ubicación" : "Location"}</dt><dd>Ensenada, Baja California, ${es ? "México" : "Mexico"}</dd></div>
        <div><dt>${es ? "Horario" : "Hours"}</dt><dd>${es ? "24 horas" : "24 hours"}</dd></div>
        <div><dt>${es ? "Privacidad" : "Privacy"}</dt><dd><a href="mailto:${PRIVACY_EMAIL}">${PRIVACY_EMAIL}</a> · <a href="${ROUTES.privacy[lang]}">${es ? "Aviso de privacidad" : "Privacy notice"}</a></dd></div>
      </dl>` }) +
      ideasForm(lang),
  };
}

/* ---------------- Aviso de privacidad ---------------- */
export function privacy(lang) {
  const es = lang === "es";
  const bodyEs = `
<div class="legal reveal">
  <p>Última actualización: 14 de diciembre de 2026.${confirm("CONFIRM: fecha de lanzamiento")}</p>
  <h2>1. Responsable</h2>
  <p>Better Software Solutions S.A. de C.V. ("BSS"), con domicilio en Ensenada, Baja California, México${confirm("CONFIRM: domicilio completo")}, es responsable del tratamiento de tus datos personales.</p>
  <h2>2. Datos que tratamos</h2>
  <p>Nombre, número de teléfono, empresa y el contenido de los mensajes que nos envías por WhatsApp. No solicitamos datos personales sensibles.</p>
  <h2>3. Finalidades</h2>
  <p>Usamos tus datos para contestar tu mensaje, preparar una propuesta y dar seguimiento a tu solicitud. No usamos tus datos para finalidades secundarias.</p>
  <h2>4. Transferencias</h2>
  <p>No compartimos tus datos personales con terceros, salvo en los casos que exija la ley.</p>
  <h2>5. Sitio web</h2>
  <p>Este sitio no tiene formularios. Podemos usar analítica básica que no te identifica.${confirm("CONFIRM: si se usa analítica")}</p>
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
