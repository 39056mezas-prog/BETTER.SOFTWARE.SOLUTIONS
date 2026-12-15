// Shared layout: head, nav, footer, sticky WhatsApp. No dependencies.
// Public address of the site. Set SITE_URL once the custom domain is connected in Vercel.
export const SITE = (globalThis.process?.env?.SITE_URL || "https://bssens.vercel.app").replace(/\/$/, "");
export const PHONE = "526463443435";
export const PHONE_DISPLAY = "+52 646 344 3435";
// Social links: add [name, url] pairs when Sam sends them. Hidden while empty.
export const SOCIAL = [];
export const PRIVACY_EMAIL = "privacy@bettersoftwaresolutions.org";

export const MSG = {
  es: {
    default: "Hola, quiero agendar una demo para ver cómo pueden ayudar a mi negocio.",
    quote: "Hola, quiero cotizar un sistema para mi empresa.",
    seafood: "Hola, tengo una empresa pesquera y quiero cotizar un sistema.",
    robot: "Hola, quiero saber más del robot clasificador.",
    design: "Hola, quiero cotizar diseño de marca y sitio web para mi empresa.",
  },
  en: {
    default: "Hi, I'd like to book a demo to see how you can help my business.",
    quote: "Hi, I'd like a quote for a system for my company.",
    seafood: "Hi, I run a seafood company and I'd like a quote for a system.",
    robot: "Hi, I'd like to know more about the sorting robot.",
    design: "Hi, I'd like a quote for brand design and a website for my company.",
  },
};

export const wa = (lang, key = "default") =>
  `https://wa.me/${PHONE}?text=${encodeURIComponent(MSG[lang][key])}`;

// Route table: page key -> path per language
export const ROUTES = {
  home: { es: "/", en: "/en/" },
  portfolio: { es: "/soluciones/", en: "/en/solutions/" },
  services: { es: "/servicios/", en: "/en/services/" },
  process: { es: "/como-trabajamos/", en: "/en/how-we-work/" },
  contact: { es: "/contacto/", en: "/en/contact/" },
  privacy: { es: "/aviso-de-privacidad/", en: "/en/privacy/" },
};

const NAV = {
  es: [["portfolio", "Soluciones"], ["services", "Servicios"], ["process", "Cómo trabajamos"], ["contact", "Contacto"]],
  en: [["portfolio", "Solutions"], ["services", "Services"], ["process", "How we work"], ["contact", "Contact"]],
};

const T = {
  es: {
    cta: "Agenda una demo", start: "Empieza ahora", skip: "Saltar al contenido", menu: "Menú", home: "Inicio",
    langLabel: "Read in English", langShort: "EN",
    footTag: "Software y diseño para empresas en México y Estados Unidos. Ensenada, Baja California.",
    hours: "Atención 24 horas por WhatsApp",
    pages: "Páginas", contact: "Contacto", social: "Redes",
    privacy: "Aviso de privacidad",
    terms: "La información de este sitio es general. Cada proyecto se define por escrito en su propuesta.",
    sticky: "Agenda una demo",
    newTab: "(abre WhatsApp en una pestaña nueva)",
  },
  en: {
    cta: "Book a demo", start: "Get started", skip: "Skip to content", menu: "Menu", home: "Home",
    langLabel: "Leer en español", langShort: "ES",
    footTag: "Software and design for businesses in Mexico and the US. Based in Ensenada, Baja California.",
    hours: "Available 24 hours on WhatsApp",
    pages: "Pages", contact: "Contact", social: "Social",
    privacy: "Privacy notice",
    terms: "The information on this site is general. Every project is defined in writing in its proposal.",
    sticky: "Book a demo",
    newTab: "(opens WhatsApp in a new tab)",
  },
};

export const ICON = {
  arrow: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg>`,
  chat: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19.5 5.3 15A8 8 0 1 1 9 18.7Z"/><path d="M9 10.5h6M9 13.5h4"/></svg>`,
};

// BSS logo (Dec 2026): one transparent PNG used as a CSS mask, so it takes the text color
// (black in the header, white in the footer).
export const logo = (title = "BSS, Better Software Solutions") =>
  `<span class="logo-mark" role="img" aria-label="${title}"></span>`;

export const btn = (href, label, cls = "") => {
  const lang = /[?&]text=Hi/.test(href) ? "en" : "es";
  const sr = href.startsWith("https://wa.me/") ? `<span class="sr-only"> ${T[lang].newTab}</span>` : "";
  return `<a class="btn ${cls}" href="${href}" target="_blank" rel="noopener">${label}${sr}<span class="ic">${ICON.arrow}</span></a>`;
};

export function layout({ lang, key, title, description, body, schema = [], noindex = false, css = [], js = [] }) {
  const t = T[lang];
  const other = lang === "es" ? "en" : "es";
  const path = ROUTES[key][lang];
  const canonical = SITE + path;
  const navItems = NAV[lang]
    .map(([k, label]) => `<li><a href="${ROUTES[k][lang]}"${k === key ? ' aria-current="page"' : ""}>${label}</a></li>`)
    .join("");
  const mobileItems = [["home", t.home], ...NAV[lang]]
    .map(([k, label]) => `<a href="${ROUTES[k][lang]}"${k === key ? ' aria-current="page"' : ""}>${label}</a>`)
    .join("");

  const org = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": SITE + "/#org",
    name: "Better Software Solutions S.A. de C.V.",
    alternateName: "BSS",
    url: SITE + "/",
    logo: SITE + "/assets/img/bss-logo-horizontal.png",
    image: SITE + "/assets/img/og.png",
    telephone: "+" + PHONE,
    address: { "@type": "PostalAddress", addressLocality: "Ensenada", addressRegion: "Baja California", addressCountry: "MX" },
    geo: { "@type": "GeoCoordinates", latitude: 31.8667, longitude: -116.5964 },
    areaServed: [{ "@type": "Country", name: "México" }, { "@type": "Country", name: "United States" }],
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      opens: "00:00", closes: "23:59",
    },
    knowsLanguage: ["es", "en"],
  };
  const ld = [org, ...schema].map((s) => `<script type="application/ld+json">${JSON.stringify(s)}</script>`).join("\n");

  return `<!DOCTYPE html>
<html lang="${lang === "es" ? "es-MX" : "en"}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${title}</title>
<meta name="description" content="${description}">
${noindex ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${canonical}">`}
<link rel="alternate" hreflang="es-MX" href="${SITE + ROUTES[key].es}">
<link rel="alternate" hreflang="en" href="${SITE + ROUTES[key].en}">
<link rel="alternate" hreflang="x-default" href="${SITE + ROUTES[key].es}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="BSS · Better Software Solutions">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${description}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${SITE}/assets/img/og.png?v=3">
<meta property="og:image:secure_url" content="${SITE}/assets/img/og.png?v=3">
<meta property="og:image:type" content="image/png">
<meta property="og:image:alt" content="Better Software Solutions">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:locale" content="${lang === "es" ? "es_MX" : "en_US"}">
<meta property="og:locale:alternate" content="${lang === "es" ? "en_US" : "es_MX"}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${title}">
<meta name="twitter:description" content="${description}">
<meta name="twitter:image" content="${SITE}/assets/img/og.png?v=3">
<meta name="theme-color" content="#f6f3ec">
<link rel="icon" href="/assets/img/favicon-32.png" type="image/png" sizes="32x32">
<link rel="icon" href="/assets/img/icon-512.png" type="image/png" sizes="512x512">
<link rel="apple-touch-icon" href="/assets/img/apple-touch-icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=EB+Garamond:ital,wght@0,400;0,500;1,400&family=Geist:wght@400;500;600;700;800&family=Geist+Mono:wght@400;500&display=swap">
<link rel="stylesheet" href="/assets/css/site.css">
<link rel="stylesheet" href="/assets/css/chat.css">
${css.map((h) => `<link rel="stylesheet" href="${h}">`).join("\n")}
${ld}
</head>
<body>
<a class="skip" href="#main">${t.skip}</a>
<header class="site-header">
  <nav class="nav" aria-label="${lang === "es" ? "Principal" : "Main"}">
    <a class="brand" href="${ROUTES.home[lang]}">${logo()}</a>
    <ul class="nav-links">${navItems}</ul>
    <div class="nav-right">
      <a class="lang" href="${ROUTES[key][other]}" hreflang="${other}" lang="${other}" aria-label="${t.langLabel}">${t.langShort}</a>
      <a class="nav-start" href="${ROUTES.home[lang]}#ideas">${t.start}</a>
      ${btn(wa(lang), t.cta, "small")}
      <button class="menu-btn" type="button" aria-expanded="false" aria-controls="mobile-menu" aria-label="${t.menu}"><span></span><span></span></button>
    </div>
  </nav>
</header>
<div class="mobile-menu" id="mobile-menu" aria-hidden="true">${mobileItems}<a href="${ROUTES[key][other]}" lang="${other}">${lang === "es" ? "English" : "Español"}</a><a href="${ROUTES.home[lang]}#ideas">${t.start}</a><a class="menu-cta" href="${wa(lang)}" target="_blank" rel="noopener">${t.cta}</a></div>
<main id="main">
${body}
</main>
<footer class="site-footer" style="--wm:#a6a6aa">
  <div class="wrap">
    <div class="foot-grid">
      <div>
        <a class="brand" href="${ROUTES.home[lang]}">${logo()}</a>
        <p style="margin-top:1.25rem;max-width:30ch">${t.footTag}</p>
      </div>
      <div>
        <div class="h">${t.pages}</div>
        <ul>${NAV[lang].map(([k, l]) => `<li><a href="${ROUTES[k][lang]}">${l}</a></li>`).join("")}</ul>
      </div>
      <div>
        <div class="h">${t.contact}</div>
        <ul>
          <li><a href="${wa(lang)}" target="_blank" rel="noopener">${PHONE_DISPLAY}</a></li>
          <li><a href="mailto:${PRIVACY_EMAIL}">${PRIVACY_EMAIL}</a></li>
        </ul>
        <p style="margin-top:.5rem">${t.hours}</p>
        ${SOCIAL.length ? `<div class="h" style="margin-top:1.5rem">${t.social}</div><ul>${SOCIAL.map(([n, u]) => `<li><a href="${u}" target="_blank" rel="noopener">${n}</a></li>`).join("")}</ul>` : ""}
      </div>
    </div>
    <div class="foot-legal">
      <p>© 2026 Better Software Solutions S.A. de C.V.</p>
      <p>${t.terms}</p>
      <p><a href="${ROUTES.privacy[lang]}">${t.privacy}</a></p>
    </div>
  </div>
</footer>
<a class="wa-sticky" href="${wa(lang)}" target="_blank" rel="noopener">${ICON.chat}${t.cta}</a>
<script src="/assets/js/site.js" defer></script>
<script src="/assets/js/chat.js" defer></script>
${js.map((h) => `<script src="${h}" defer></script>`).join("\n")}
</body>
</html>`;
}
