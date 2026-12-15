/* Papelito: BSS sales chat (no dependencies).
   Presets answer instantly; the lead form hands off to WhatsApp and also POSTs /api/lead.
   Free-typed questions go to /api/chat; if that fails, it falls back to the buttons.

   Turn things on in Vercel > Project > Settings > Environment Variables (then redeploy):
   - AI answers:  GEMINI_API_KEY (Google AI Studio key). Optional GEMINI_MODEL (default gemini-flash-latest).
   - Lead email:  RESEND_API_KEY, SALES_TO (inbox, comma separated), SALES_FROM ("BSS Ventas <ventas@your-domain>").
   - CRM:         SUPABASE_URL, SUPABASE_SERVICE_KEY (run api/prospectos.sql first).
   With nothing set, WhatsApp is the hand-off and the bot answers from presets only. */
(function () {
  "use strict";
  if (window.__papelito) return;
  window.__papelito = 1;

  var PHONE = "526463443435";
  var EN = /^en/i.test(document.documentElement.lang || "");
  var KEY = "bss-chat-dismissed";
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var S = EN ? {
    hello: "Need a hand?", open: "Open chat with Papelito", hide: "Hide the chat assistant",
    title: "Papelito · BSS", sub: "Answers right away", close: "Close chat", dialog: "Chat with Papelito, BSS assistant",
    ph: "Type your question…", send: "Send message", typing: "Papelito is typing",
    greet: "Hi! I'm Papelito, the sheet of paper that went digital. I help businesses get paper out of their operation. What would you like to know?",
    q: { what: "What can you do for my business?", price: "How much does it cost?", ex: "See examples", how: "How do you work?", lead: "I want a proposal", wa: "Talk on WhatsApp" },
    a: {
      what: "We build custom process apps (inventory, orders, lots, shipments), a CRM with an AI virtual receptionist on WhatsApp and Messenger, online booking, stores and export catalogs, and automation. Websites and branding too, if you need them. It works on tablet, phone and computer. First we learn how you operate, then we build. <a href=\"/en/solutions/\">See solutions</a>",
      price: "It depends on the project. We don't have list prices: first we understand your business, then we send you a written proposal with what we'll build, in what order and what it costs.",
      ex: "Our solutions page shows what each business did by hand, what we built and how they work today. <a href=\"/en/solutions/\">See solutions</a>",
      how: "Four steps: 1. We talk about your operation. 2. We send a written proposal. 3. We build and show you progress often. 4. We train your team and stay with you. After delivery, the monthly plan covers hosting and domain, security updates and backups, small changes every month and support on WhatsApp."
    },
    more: "Anything else?",
    l: {
      start: "Great. Five quick questions and I'll put your request together. What kind of business do you have?",
      biz: ["Plant or production", "Fishing or export", "Retail or distribution", "Restaurant or services", "Other"],
      bizOther: "Tell me in a few words what your business does.",
      paper: "What do you still do on paper or by hand today?",
      paperOpts: ["Inventory", "Orders", "Lots or shipments", "Appointments or clients", "Honestly, everything"],
      name: "What's your name?",
      contact: "How can we reach you? Type your WhatsApp number or your email.",
      badContact: "I couldn't read that. Type a WhatsApp number (10 digits or more) or an email.",
      badName: "Just your name, please (2 to 80 characters).",
      q: "Any question or detail you want to add? (optional)",
      skip: "Skip", cancel: "Cancel", edit: "Start over", go: "Send",
      sum: "This is your request:", fBiz: "Business", fPaper: "On paper today", fName: "Name", fContact: "Contact", fQ: "Question",
      done: "Done! WhatsApp opened with your request; just press send there and we'll reply on that chat.",
      openWa: "Open WhatsApp", cancelled: "No problem. Anything else?"
    },
    waHead: "Hi, I'd like a proposal (from the website chat).",
    fail: "I can answer you better here:",
    waDefault: "Hi, I'd like a quote for a system for my company."
  } : {
    hello: "¿Te ayudo?", open: "Abrir chat con Papelito", hide: "Ocultar el asistente de chat",
    title: "Papelito · BSS", sub: "Responde al momento", close: "Cerrar chat", dialog: "Chat con Papelito, asistente de BSS",
    ph: "Escribe tu pregunta…", send: "Enviar mensaje", typing: "Papelito está escribiendo",
    greet: "¡Hola! Soy Papelito, la hoja de papel que se volvió digital. Ayudo a los negocios a sacar el papel de su operación. ¿Qué te gustaría saber?",
    q: { what: "¿Qué pueden hacer por mi negocio?", price: "¿Cuánto cuesta?", ex: "Ver ejemplos", how: "¿Cómo trabajan?", lead: "Quiero una propuesta", wa: "Hablar por WhatsApp" },
    a: {
      what: "Hacemos apps de procesos a la medida (inventario, pedidos, lotes, embarques), CRM con recepcionista virtual con IA en WhatsApp y Messenger, reservas, tienda y catálogo en línea, y automatización. También sitio web y marca si los necesitas. Funciona en tablet, celular y computadora. Primero entendemos tu operación, después construimos. <a href=\"/soluciones/\">Ver soluciones</a>",
      price: "Depende del proyecto. No manejamos precios de lista: primero entendemos tu negocio y luego te mandamos una propuesta por escrito con qué vamos a construir, en qué orden y cuánto cuesta.",
      ex: "En Soluciones ves lo que cada negocio hacía a mano, lo que construimos y cómo trabaja hoy. <a href=\"/soluciones/\">Ver soluciones</a>",
      how: "Cuatro pasos: 1. Platicamos de tu operación. 2. Te mandamos una propuesta por escrito. 3. Construimos y te enseñamos avances seguido. 4. Capacitamos a tu equipo y seguimos contigo. Después de entregar, el plan mensual incluye hosting y dominio, actualizaciones de seguridad y respaldos, cambios pequeños cada mes y atención por WhatsApp."
    },
    more: "¿Algo más?",
    l: {
      start: "Va. Son cinco preguntas rápidas y armo tu solicitud. ¿Qué tipo de negocio tienes?",
      biz: ["Planta o producción", "Pesca o exportación", "Comercio o distribución", "Restaurante o servicios", "Otro"],
      bizOther: "Cuéntame en pocas palabras a qué se dedica tu negocio.",
      paper: "¿Qué hacen todavía en papel o a mano?",
      paperOpts: ["Inventario", "Pedidos", "Lotes o embarques", "Citas o clientes", "La verdad, todo"],
      name: "¿Cómo te llamas?",
      contact: "¿Cómo te contactamos? Escribe tu número de WhatsApp o tu correo.",
      badContact: "No lo pude leer. Escribe un número de WhatsApp (10 dígitos o más) o un correo.",
      badName: "Solo tu nombre, por favor (de 2 a 80 caracteres).",
      q: "¿Alguna pregunta o detalle que quieras agregar? (opcional)",
      skip: "Omitir", cancel: "Cancelar", edit: "Empezar de nuevo", go: "Enviar",
      sum: "Esta es tu solicitud:", fBiz: "Negocio", fPaper: "En papel hoy", fName: "Nombre", fContact: "Contacto", fQ: "Pregunta",
      done: "¡Listo! Se abrió WhatsApp con tu solicitud; solo presiona enviar allá y te contestamos por ese chat.",
      openWa: "Abrir WhatsApp", cancelled: "Sin problema. ¿Algo más?"
    },
    waHead: "Hola, quiero una propuesta (desde el chat del sitio).",
    fail: "Te respondo mejor por aquí:",
    waDefault: "Hola, quiero cotizar un sistema para mi empresa."
  };

  var waUrl = function (text) { return "https://wa.me/" + PHONE + "?text=" + encodeURIComponent(text); };

  // ---------- Mascot (inline SVG) ----------
  var MASCOT =
    '<svg class="pc-svg" viewBox="0 0 100 112" aria-hidden="true" focusable="false">' +
    '<g class="pc-body">' +
    '<path d="M38 96 v7 h-5 M62 96 v7 h5 M25 10 H62 L77 25 V92 Q77 96 73 96 H29 Q25 96 25 92 V14 Q25 10 29 10 Z" fill="#fff" stroke="#fff" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>' +
    '<path class="pc-arm pc-halo" d="M23 64 Q12 66 9 57" /><path class="pc-arm" d="M23 64 Q12 66 9 57" />' +
    '<g class="pc-wave"><path class="pc-arm pc-halo" d="M77 60 Q89 56 91 45" /><path class="pc-arm" d="M77 60 Q89 56 91 45" /><circle cx="91" cy="43" r="3.2" fill="#0b0b0c"/></g>' +
    '<path d="M38 96 v7 h-5 M62 96 v7 h5" fill="none" stroke="#0b0b0c" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>' +
    '<path d="M25 10 H62 L77 25 V92 Q77 96 73 96 H29 Q25 96 25 92 V14 Q25 10 29 10 Z" fill="#fff" stroke="#0b0b0c" stroke-width="3.5" stroke-linejoin="round"/>' +
    '<path d="M62 10 V21 Q62 25 66 25 H77" fill="#ece8df" stroke="#0b0b0c" stroke-width="3.5" stroke-linejoin="round"/>' +
    '<g class="pc-eyes"><ellipse cx="42" cy="45" rx="3.3" ry="4.4" fill="#0b0b0c"/><ellipse cx="60" cy="45" rx="3.3" ry="4.4" fill="#0b0b0c"/></g>' +
    '<circle cx="36" cy="55" r="4" fill="#1d3fd6" opacity=".22"/><circle cx="66" cy="55" r="4" fill="#1d3fd6" opacity=".22"/>' +
    '<path d="M45 54 Q51 60 57 54" fill="none" stroke="#0b0b0c" stroke-width="3" stroke-linecap="round"/>' +
    '<path d="M34 72 H52 M34 81 H46" stroke="#0b0b0c" stroke-width="2.6" stroke-linecap="round" opacity=".28"/>' +
    '<path d="M55 78 l5 5 l10 -12" fill="none" stroke="#1d3fd6" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>' +
    "</g></svg>";
  var ICON_X = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M6 6l12 12M18 6 6 18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
  var ICON_SEND = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M5 12h13M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  // ---------- DOM ----------
  var el = function (tag, cls, html) { var n = document.createElement(tag); if (cls) n.className = cls; if (html != null) n.innerHTML = html; return n; };

  var launch = el("div", "pc-launch");
  launch.innerHTML =
    '<button type="button" class="pc-mascot" aria-label="' + S.open + '" aria-haspopup="dialog" aria-expanded="false">' +
    '<span class="pc-bubble" aria-hidden="true">' + S.hello + "</span>" + MASCOT + "</button>" +
    '<button type="button" class="pc-dismiss" aria-label="' + S.hide + '">' + ICON_X + "</button>";
  var panel = el("div", "pc-panel");
  panel.id = "pc-panel";
  panel.setAttribute("role", "dialog");
  panel.setAttribute("aria-label", S.dialog);
  panel.tabIndex = -1;
  panel.hidden = true;
  panel.innerHTML =
    '<div class="pc-head"><span class="pc-avatar">' + MASCOT + '</span><div class="pc-id"><strong>' + S.title + "</strong><span>" + S.sub + "</span></div>" +
    '<button type="button" class="pc-close" aria-label="' + S.close + '">' + ICON_X + "</button></div>" +
    '<div class="pc-log" role="log" aria-live="polite" aria-relevant="additions"></div>' +
    '<div class="pc-quick" role="group"></div>' +
    '<form class="pc-form" autocomplete="on"><input class="pc-input" type="text" maxlength="500" enterkeyhint="send" aria-label="' + S.ph + '" placeholder="' + S.ph + '">' +
    '<button type="submit" class="pc-send" aria-label="' + S.send + '">' + ICON_SEND + "</button></form>";

  var mascotBtn = launch.querySelector(".pc-mascot");
  var log = panel.querySelector(".pc-log");
  var quick = panel.querySelector(".pc-quick");
  var form = panel.querySelector(".pc-form");
  var input = panel.querySelector(".pc-input");
  var sendBtn = panel.querySelector(".pc-send");
  mascotBtn.setAttribute("aria-controls", "pc-panel");

  // ---------- State ----------
  var busy = false, started = false, mode = "menu", step = 0;
  var lead = {}, transcript = [], history = [];
  var LEAD_STEPS = ["biz", "paper", "name", "contact", "q"];

  var setBusy = function (b) {
    busy = b;
    quick.querySelectorAll("button").forEach(function (x) { x.disabled = b; });
    sendBtn.disabled = b;
    panel.setAttribute("aria-busy", String(b));
  };
  var scroll = function () { log.scrollTop = log.scrollHeight; };
  var stripTags = function (h) { var d = document.createElement("div"); d.innerHTML = h; return d.textContent; };

  var addBot = function (html, node) {
    var m = el("div", "pc-msg pc-bot");
    if (node) m.appendChild(node); else m.innerHTML = html;
    log.appendChild(m);
    var t = node ? node.textContent : stripTags(html);
    transcript.push({ r: "bot", t: t });
    history.push({ role: "model", text: t });
    scroll();
    return m;
  };
  var addUser = function (text) {
    var m = el("div", "pc-msg pc-user");
    m.textContent = text;
    log.appendChild(m);
    transcript.push({ r: "user", t: text });
    history.push({ role: "user", text: text });
    scroll();
  };
  var typing = function () {
    var t = el("div", "pc-typing", "<span></span><span></span><span></span>");
    t.setAttribute("role", "status");
    t.setAttribute("aria-label", S.typing);
    log.appendChild(t);
    scroll();
    return t;
  };
  // Bot "types" for 1-2 s depending on length, then says it. Buttons blocked meanwhile.
  var say = function (html, opts, node) {
    setBusy(true);
    quick.innerHTML = "";
    var dots = typing();
    var len = node ? node.textContent.length : stripTags(html).length;
    var ms = Math.min(2000, 1000 + len * 4);
    return new Promise(function (res) {
      setTimeout(function () {
        dots.remove();
        addBot(html, node);
        setBusy(false);
        if (opts) setQuick(opts);
        res();
      }, ms);
    });
  };

  // opts: [{label, fn}] or [{label, href}]
  var setQuick = function (opts) {
    var a = document.activeElement;
    var refocus = !panel.hidden && (!a || a === document.body || quick.contains(a));
    quick.innerHTML = "";
    opts.forEach(function (o) {
      var b;
      if (o.href) {
        b = el("a", "pc-chip pc-chip-wa");
        b.href = o.href; b.target = "_blank"; b.rel = "noopener";
        b.textContent = o.label;
      } else {
        b = el("button", "pc-chip" + (o.primary ? " pc-chip-primary" : ""));
        b.type = "button";
        b.textContent = o.label;
        b.disabled = busy;
        b.addEventListener("click", function () { if (!busy) o.fn(); });
      }
      quick.appendChild(b);
    });
    quick.scrollLeft = 0;
    scroll();
    // keep keyboard users in the flow when the chip they pressed is replaced
    if (refocus && quick.firstChild) quick.firstChild.focus({ preventScroll: true });
  };

  var menu = function () {
    return [
      { label: S.q.what, fn: function () { preset("what"); } },
      { label: S.q.price, fn: function () { preset("price"); } },
      { label: S.q.ex, fn: function () { preset("ex"); } },
      { label: S.q.how, fn: function () { preset("how"); } },
      { label: S.q.lead, fn: startLead, primary: true },
      { label: S.q.wa, href: waUrl(S.waDefault) }
    ];
  };
  var preset = function (k) {
    addUser(S.q[k]);
    say(S.a[k]).then(function () {
      if (k === "price") return say(S.more, menu());
      setQuick(menu());
    });
  };

  // ---------- Lead capture ----------
  var cancelOpt = function () { return { label: S.l.cancel, fn: cancelLead }; };
  var startLead = function () {
    addUser(S.q.lead);
    mode = "lead"; step = 0; lead = {};
    ask();
  };
  var cancelLead = function () {
    addUser(S.l.cancel);
    mode = "menu";
    say(S.l.cancelled, menu());
  };
  var ask = function () {
    var k = LEAD_STEPS[step];
    if (k === "biz") return say(S.l.start, S.l.biz.map(function (b, i) {
      return { label: b, fn: function () { if (i === S.l.biz.length - 1) { addUser(b); say(S.l.bizOther, [cancelOpt()]); } else answer(b); } };
    }).concat(cancelOpt()));
    if (k === "paper") return say(S.l.paper, S.l.paperOpts.map(function (p) { return { label: p, fn: function () { answer(p); } }; }).concat(cancelOpt()));
    if (k === "name") return say(S.l.name, [cancelOpt()]).then(focusInput);
    if (k === "contact") return say(S.l.contact, [cancelOpt()]).then(focusInput);
    if (k === "q") return say(S.l.q, [{ label: S.l.skip, fn: function () { answer(S.l.skip, true); } }, cancelOpt()]).then(focusInput);
  };
  var answer = function (text, skipped) {
    var k = LEAD_STEPS[step];
    text = String(text).trim();
    if (k === "name" && (text.length < 2 || text.length > 80)) { addUser(text); return say(S.l.badName, [cancelOpt()]); }
    if (k === "contact") {
      var email = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(text);
      var digits = text.replace(/\D/g, "");
      if (!email && (digits.length < 10 || digits.length > 15 || /[a-z]/i.test(text))) { addUser(text); return say(S.l.badContact, [cancelOpt()]); }
      lead.email = email ? text : "";
      lead.whatsapp = email ? "" : text;
    }
    addUser(text);
    lead[k] = skipped ? "" : text.slice(0, k === "q" ? 1000 : 300);
    step++;
    if (step < LEAD_STEPS.length) ask(); else summary();
  };
  var rows = function () {
    return [[S.l.fBiz, lead.biz], [S.l.fPaper, lead.paper], [S.l.fName, lead.name], [S.l.fContact, lead.contact], [S.l.fQ, lead.q]]
      .filter(function (r) { return r[1]; });
  };
  var summary = function () {
    var wrap = el("div");
    wrap.appendChild(el("p", "", "")).textContent = S.l.sum;
    var dl = el("dl", "pc-sum");
    rows().forEach(function (r) { dl.appendChild(el("dt")).textContent = r[0]; dl.appendChild(el("dd")).textContent = r[1]; });
    wrap.appendChild(dl);
    say("", [
      { label: S.l.go, fn: submit, primary: true },
      { label: S.l.edit, fn: function () { addUser(S.l.edit); step = 0; lead = {}; ask(); } },
      cancelOpt()
    ], wrap);
  };
  var leadText = function () {
    return S.waHead + "\n" + rows().map(function (r) { return r[0] + ": " + r[1]; }).join("\n");
  };
  var submit = function () {
    addUser(S.l.go);
    var url = waUrl(leadText());
    try { window.open(url, "_blank", "noopener"); } catch (e) { /* popup blocked: link below */ }
    var payload = {
      business: lead.biz, paper_today: lead.paper, name: lead.name, whatsapp: lead.whatsapp, email: lead.email,
      question: lead.q || "", transcript: transcript.slice(-40), lang: EN ? "en" : "es", page: location.pathname, website: ""
    };
    try {
      fetch("/api/lead", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload), keepalive: true })
        .catch(function () {});
    } catch (e) { /* WhatsApp hand-off is the success path */ }
    mode = "menu";
    say(S.l.done, [{ label: S.l.openWa, href: url }].concat(menu().slice(0, 4)));
  };

  // ---------- Free text -> /api/chat (fallback to buttons) ----------
  var ask_ai = function (text) {
    addUser(text);
    setBusy(true);
    quick.innerHTML = "";
    var dots = typing();
    var started_at = Date.now();
    var ctrl = "AbortController" in window ? new AbortController() : null;
    var timer = setTimeout(function () { if (ctrl) ctrl.abort(); }, 15000);
    var done = function (reply) {
      clearTimeout(timer);
      // keep the dots at least ~1 s so it never flickers
      setTimeout(function () {
        dots.remove();
        setBusy(false);
        if (reply) {
          var p = el("p");
          p.textContent = reply;
          addBot("", p);
          setQuick(menu());
        } else {
          addBot(S.fail);
          setQuick(menu());
        }
      }, Math.max(0, 1000 - (Date.now() - started_at)));
    };
    fetch("/api/chat", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages: history.slice(-10), lang: EN ? "en" : "es", page: location.pathname }),
      signal: ctrl ? ctrl.signal : undefined
    })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (d) { done(d && typeof d.reply === "string" && d.reply.trim() ? d.reply.trim().slice(0, 1200) : null); })
      .catch(function () { done(null); });
  };

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var v = input.value.trim();
    if (!v || busy) return;
    input.value = "";
    if (mode === "lead") return answer(v);
    ask_ai(v);
  });
  var focusInput = function () {
    if (window.matchMedia("(hover: hover)").matches) input.focus();
  };

  // ---------- Open / close ----------
  var html = document.documentElement;
  var open = function () {
    panel.hidden = false;
    launch.hidden = true;
    mascotBtn.setAttribute("aria-expanded", "true");
    html.classList.add("pc-open");
    requestAnimationFrame(function () { panel.classList.add("in"); });
    panel.focus();
    if (!started) {
      started = true;
      say(S.greet, menu());
    }
  };
  var close = function () {
    panel.classList.remove("in");
    panel.hidden = true;
    launch.hidden = false;
    mascotBtn.setAttribute("aria-expanded", "false");
    html.classList.remove("pc-open");
    mascotBtn.focus();
  };
  mascotBtn.addEventListener("click", open);
  // Any element with data-open-chat opens the assistant (footer, contact page, CTAs).
  document.addEventListener("click", function (e) {
    var t = e.target.closest && e.target.closest("[data-open-chat]");
    if (!t) return;
    e.preventDefault();
    launch.hidden = false; launch.classList.add("in");
    try { sessionStorage.removeItem("pc-dismissed"); } catch (err) {}
    open();
  });
  panel.querySelector(".pc-close").addEventListener("click", close);
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !panel.hidden) close(); });
  launch.querySelector(".pc-dismiss").addEventListener("click", function () {
    try { sessionStorage.setItem(KEY, "1"); } catch (e) {}
    launch.classList.remove("in");
    launch.hidden = true;
  });

  var dismissed = false;
  try { dismissed = sessionStorage.getItem(KEY) === "1"; } catch (e) {}

  var mount = function () {
    document.body.appendChild(launch);
    document.body.appendChild(panel);
    if (dismissed) { launch.hidden = true; return; }
    setTimeout(function () { launch.classList.add("in"); }, reduce ? 0 : 1000);
    setTimeout(function () { launch.classList.add("quiet"); }, 7000);
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount); else mount();
})();
