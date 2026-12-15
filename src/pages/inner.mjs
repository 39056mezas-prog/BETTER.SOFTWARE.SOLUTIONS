import { wa, btn, ROUTES, PRIVACY_EMAIL } from "../layout.mjs";
import { flowDiagram } from "../sections/flow.mjs";
import { pageHero, ledger, bullets, section, ctaBand, confirm, ideasForm } from "../blocks.mjs";

const CTA = { es: "Agenda una demo", en: "Book a demo" };
const QUOTE = { es: "Pide una cotización", en: "Get a quote" };

/* ---------------- Cómo trabajamos ---------------- */
export function process(lang) {
  const es = lang === "es";
  return {
    key: "process",
    css: ["/assets/css/flow.css"], js: ["/assets/js/flow.js"],
    title: es ? "Cómo trabajamos | BSS" : "How we work | BSS",
    description: es
      ? "Así trabajamos: plática, diagnóstico, propuesta, construcción, capacitación y soporte."
      : "How we work: conversation, diagnosis, proposal, build, training and support.",
    body:
      pageHero({ label: es ? "Cómo trabajamos" : "How we work", h1: es ? "De la primera plática a tu equipo usando el sistema." : "From the first conversation to your team using the system.", lead: es ? "Así trabajamos contigo, paso a paso. Ves avances seguido y nada se construye sin que lo apruebes." : "This is how we work with you, step by step. You see progress often and nothing gets built without your approval." }) +
      flowDiagram(lang) +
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
    title: es ? "Contacto | BSS" : "Contact | BSS",
    description: es ? "Habla con nuestro asistente o agenda una demo." : "Talk to our assistant or book a demo.",
    body:
      pageHero({ label: es ? "Contacto" : "Contact", h1: es ? "Cuéntanos qué necesitas." : "Tell us what you need.", lead: es ? "Nuestro asistente te contesta a cualquier hora, toma tus datos y un asesor te busca. Si prefieres, agenda una demo por WhatsApp." : "Our assistant answers any time, takes your details and someone from our team follows up. Or book a demo on WhatsApp.", ctaLang: lang, ctaText: `${CTA[lang]}` }) +
      section({ body: `<dl class="contact-dl reveal">
        <div><dt>${es ? "Asistente" : "Assistant"}</dt><dd><button type="button" class="link-arrow as-link" data-open-chat>${es ? "Abrir el chat" : "Open the chat"}</button></dd></div>
        <div><dt>WhatsApp</dt><dd><a href="${wa(lang)}" target="_blank" rel="noopener">${es ? "Escríbenos por WhatsApp" : "Message us on WhatsApp"}</a></dd></div>
        <div><dt>${es ? "Ubicación" : "Location"}</dt><dd>Baja California, ${es ? "México" : "Mexico"}</dd></div>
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
  <p>Better Software Solutions S.A. de C.V. ("BSS"), con domicilio en Baja California, México${confirm("CONFIRM: domicilio completo")}, es responsable del tratamiento de tus datos personales.</p>
  <h2>2. Datos que tratamos</h2>
  <p>Nombre, número de teléfono, empresa y el contenido de los mensajes que nos envías por WhatsApp o por el chat de este sitio. No solicitamos datos personales sensibles.</p>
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
  <p>Better Software Solutions S.A. de C.V. uses your name, phone, company and the messages you send on WhatsApp or through this site's chat only to answer you, prepare a proposal and follow up. We don't share your data except where the law requires.</p>
  <p>To access, correct or delete your data, or to withdraw consent, write to <a href="mailto:${PRIVACY_EMAIL}">${PRIVACY_EMAIL}</a>.</p>
</div>`;
  return {
    key: "privacy",
    title: es ? "Aviso de privacidad | BSS" : "Privacy notice | BSS",
    description: es ? "Aviso de privacidad de Better Software Solutions S.A. de C.V., conforme a la LFPDPPP." : "Privacy notice summary for Better Software Solutions S.A. de C.V.",
    body: pageHero({ h1: es ? "Aviso de privacidad" : "Privacy notice" }) + section({ narrow: true, body: es ? bodyEs : bodyEn }),
  };
}
