(function () {
  "use strict";
  var doc = document.documentElement;
  doc.classList.add("js");
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Mobile menu
  var btn = document.querySelector(".menu-btn");
  var menu = document.getElementById("mobile-menu");
  if (btn && menu) {
    var setOpen = function (open) {
      doc.classList.toggle("menu-open", open);
      btn.setAttribute("aria-expanded", String(open));
      menu.setAttribute("aria-hidden", String(!open));
      menu.inert = !open;
      document.body.style.overflow = open ? "hidden" : "";
    };
    menu.inert = true;
    btn.addEventListener("click", function () { setOpen(!doc.classList.contains("menu-open")); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") setOpen(false); });
    menu.addEventListener("click", function (e) { if (e.target.closest("a")) setOpen(false); });
  }

  // Solutions dropdown: hover opens it on desktop (CSS); the chevron button opens it for keyboard and touch.
  document.querySelectorAll(".has-dd").forEach(function (li) {
    var b = li.querySelector(".dd-btn");
    var set = function (o) { li.classList.toggle("open", o); b.setAttribute("aria-expanded", String(o)); };
    b.addEventListener("click", function (e) { e.stopPropagation(); set(!li.classList.contains("open")); });
    li.addEventListener("keydown", function (e) { if (e.key === "Escape" && li.classList.contains("open")) { set(false); b.focus(); } });
    li.addEventListener("focusout", function (e) { if (!li.contains(e.relatedTarget)) set(false); });
    document.addEventListener("click", function (e) { if (!li.contains(e.target)) set(false); });
  });

  // Scroll reveals (IntersectionObserver, no scroll listeners)
  var els = document.querySelectorAll(".reveal");
  if (reduce || !("IntersectionObserver" in window)) {
    els.forEach(function (el) { el.classList.add("in"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      });
    }, { rootMargin: "0px 0px -10% 0px" });
    els.forEach(function (el) { io.observe(el); });
  }

  // Lot-tracking demo (fake data, labelled "demo")
  var demo = document.querySelector("[data-demo]");
  if (demo) {
    var data = JSON.parse(demo.querySelector("script[type='application/json']").textContent);
    var buttons = demo.querySelectorAll(".lot-btn");
    var detail = demo.querySelector(".lot-detail");
    var labels = data.labels;
    var render = function (i) {
      var lot = data.lots[i];
      buttons.forEach(function (b, j) {
        b.setAttribute("aria-selected", String(i === j));
        b.tabIndex = i === j ? 0 : -1;
      });
      var steps = lot.steps.map(function (s, k) {
        var cls = k < lot.at ? "done" : k === lot.at ? "now" : "";
        return '<li class="' + cls + '"><time>' + (s[1] || "—") + "</time>" + s[0] + "</li>";
      }).join("");
      detail.innerHTML =
        '<h3>' + lot.id + "</h3>" +
        '<p style="margin:0">' + lot.product + "</p>" +
        '<dl class="lot-facts">' +
        '<div class="fact"><dt>' + labels.origin + "</dt><dd>" + lot.origin + "</dd></div>" +
        '<div class="fact"><dt>' + labels.units + "</dt><dd>" + lot.units + "</dd></div>" +
        '<div class="fact"><dt>' + labels.dest + "</dt><dd>" + lot.dest + "</dd></div>" +
        "</dl>" +
        '<ol class="timeline">' + steps + "</ol>";
      if (!reduce) { detail.removeAttribute("data-anim"); void detail.offsetWidth; detail.setAttribute("data-anim", ""); }
    };
    buttons.forEach(function (b, i) {
      b.addEventListener("click", function () { render(i); });
      b.addEventListener("keydown", function (e) {
        var n = buttons.length, k = null;
        if (e.key === "ArrowDown" || e.key === "ArrowRight") k = (i + 1) % n;
        if (e.key === "ArrowUp" || e.key === "ArrowLeft") k = (i - 1 + n) % n;
        if (k !== null) { e.preventDefault(); buttons[k].focus(); render(k); }
      });
    });
    render(0);
  }

  // Sticky WhatsApp (mobile): only after the hero button scrolls away, hidden at the closing CTA and footer.
  var sticky = document.querySelector(".wa-sticky");
  if (sticky && "IntersectionObserver" in window) {
    var heroCta = document.querySelector("[data-hero-cta]");
    var ends = document.querySelectorAll("[data-closing], .site-footer, [data-ideas]");
    var heroVisible = !!heroCta, endVisible = 0;
    var update = function () { sticky.classList.toggle("show", !heroVisible && endVisible === 0); };
    if (heroCta) new IntersectionObserver(function (e) { heroVisible = e[0].isIntersecting; update(); }).observe(heroCta);
    var endIo = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { endVisible += e.isIntersecting ? 1 : (e.target._seen ? -1 : 0); e.target._seen = e.isIntersecting; });
      endVisible = Math.max(0, endVisible); update();
    });
    ends.forEach(function (el) { endIo.observe(el); });
    update();
  } else if (sticky) { sticky.classList.add("show"); }

})();


/* Centered looping carousel: selected site full size, neighbours scaled and angled inward (concave). Drag, arrows, dots, keys. */
(function () {
  "use strict";
  var secs = document.querySelectorAll("[data-sites]");
  if (!secs.length) return;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.documentElement.classList.add("sites-js");
  secs.forEach(function (sec) {
    var stage = sec.querySelector(".sites-stage"), ring = sec.querySelector(".sites-ring");
    var items = [].slice.call(ring.children), n = items.length;
    var dots = [].slice.call(sec.querySelectorAll(".dot"));
    var nameEl = sec.querySelector("[data-active-name]"), domEl = sec.querySelector("[data-active-domain]");
    var linkEl = sec.querySelector("[data-active-link]"), goEl = sec.querySelector("[data-go-label]"), countEl = sec.querySelector("[data-count]");
    var SCALE = 0.8, STEP = 0.74, ANG = 26;     // scale per step out, spacing in panel widths, inward angle
    var cur = 0, target = 0, raf = 0, shown = -1;
    var mod = function (a) { return ((a % n) + n) % n; };
    function layout() {
      var w = items[0].offsetWidth, best = 1e9, act = 0;
      for (var i = 0; i < n; i++) {
        var d = i - cur; d = d - n * Math.round(d / n);          // shortest loop distance
        var ad = Math.abs(d), s = Math.pow(SCALE, ad);
        var x = Math.sign(d) * w * STEP * (ad <= 1 ? ad : 1 + (ad - 1) * 0.62) * (1 - 0.05 * Math.min(ad, 2));
        var o = ad <= 1.6 ? 1 : Math.max(0, 1 - (ad - 1.6) / 0.6);
        var li = items[i];
        li.style.transform = "translate3d(" + x.toFixed(1) + "px,0," + (-ad * 90).toFixed(1) + "px) rotateY(" + (-d * ANG).toFixed(2) + "deg) scale(" + s.toFixed(3) + ")";
        li.style.opacity = o.toFixed(2);
        li.style.zIndex = String(100 - Math.round(ad * 10));
        li.style.visibility = o < 0.02 ? "hidden" : "visible";
        if (ad < best) { best = ad; act = i; }
      }
      if (act !== shown) {
        shown = act;
        items.forEach(function (li, i) {
          var a = li.querySelector("a.site-panel");
          if (a) a.tabIndex = i === act ? 0 : -1;
          li.setAttribute("aria-current", String(i === act));
        });
        dots.forEach(function (b, i) { b.setAttribute("aria-current", String(i === act)); });
        var u = items[act].getAttribute("data-url");
        nameEl.textContent = items[act].getAttribute("data-name");
        domEl.textContent = items[act].getAttribute("data-domain");
        countEl.textContent = (act + 1) + " / " + n;
        if (u) { linkEl.href = u; linkEl.removeAttribute("aria-disabled"); linkEl.removeAttribute("tabindex"); goEl.textContent = linkEl.getAttribute("data-open") || goEl.textContent; }
        else { linkEl.removeAttribute("href"); linkEl.setAttribute("aria-disabled", "true"); linkEl.tabIndex = -1; goEl.textContent = linkEl.getAttribute("data-soon"); }
      }
    }
    function tick() {
      var diff = target - cur;
      if (reduce || Math.abs(diff) < 0.001) { cur = target; layout(); raf = 0; return; }
      cur += diff * 0.16; layout(); raf = requestAnimationFrame(tick);
    }
    function go(i) { target = i; if (!raf) raf = requestAnimationFrame(tick); }
    function next(k) { go(Math.round(target) + k); }
    linkEl.setAttribute("data-open", goEl.textContent);
    sec.querySelector("[data-prev]").addEventListener("click", function () { next(-1); });
    sec.querySelector("[data-next]").addEventListener("click", function () { next(1); });
    dots.forEach(function (b, i) { b.addEventListener("click", function () { var d = i - mod(Math.round(target)); d = d - n * Math.round(d / n); next(d); }); });
    stage.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") { e.preventDefault(); next(-1); }
      if (e.key === "ArrowRight") { e.preventDefault(); next(1); }
    });
    // Drag / swipe. Click selects a side panel; click on the centre panel follows its link.
    var sx = 0, st = 0, drag = false, moved = 0, startedOn = null;
    stage.addEventListener("pointerdown", function (e) {
      if (e.target.closest(".sites-arrow")) return;
      drag = true; moved = 0; sx = e.clientX; st = target; startedOn = e.target.closest("li");
      stage.setPointerCapture(e.pointerId);
    });
    stage.addEventListener("pointermove", function (e) {
      if (!drag) return;
      var dx = e.clientX - sx; moved = Math.max(moved, Math.abs(dx));
      target = st - dx / (items[0].offsetWidth * STEP); if (!raf) raf = requestAnimationFrame(tick);
    });
    function end(e) {
      if (!drag) return; drag = false;
      if (moved < 6 && startedOn) {
        var i = items.indexOf(startedOn);
        if (i === shown) { var a = startedOn.querySelector("a.site-panel"); if (a) window.open(a.href, "_blank", "noopener"); }
        else { var d = i - mod(Math.round(target)); d = d - n * Math.round(d / n); next(d); }
      } else go(Math.round(target));
    }
    stage.addEventListener("pointerup", end); stage.addEventListener("pointercancel", end);
    window.addEventListener("resize", layout);
    layout();
  });
})();

/* "Tell us about your business" form: compose a WhatsApp message from the fields. Nothing is stored. */
(function () {
  "use strict";
  document.querySelectorAll("[data-ideas]").forEach(function (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!form.reportValidity()) return;
      var m = JSON.parse(form.getAttribute("data-msg"));
      var v = function (n) { return (form.elements[n].value || "").trim(); };
      var lines = [m.intro, m.biz + ": " + v("biz"), m.paper + ": " + v("text")];
      if (v("q")) lines.push(m.q + ": " + v("q"));
      window.open(form.action + "?text=" + encodeURIComponent(lines.join("\n")), "_blank", "noopener");
    });
  });
})();
