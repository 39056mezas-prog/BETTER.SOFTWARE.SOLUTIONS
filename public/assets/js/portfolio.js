/* Portfolio page: lot app (tablet + office), court booking slots, robot range panel. Sample data only. */
(function () {
  "use strict";
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var STATE = ["s-in", "s-grade", "s-store", "s-assigned", "s-shipped"];
  var escapeHtml = function (s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); };

  // Lot tracking: tablet tabs drive the detail and highlight the same row on the office laptop.
  document.querySelectorAll("[data-lotapp]").forEach(function (app) {
    var d = JSON.parse(app.querySelector("script[type='application/json']").textContent);
    var tabs = app.querySelectorAll(".la-lot");
    var panel = app.querySelector(".la-detail");
    var scope = app.closest("figure") || document;
    var rows = scope.querySelectorAll("tr[data-lot]");
    var render = function (i, focus) {
      var l = d.lots[i], L = d.labels;
      tabs.forEach(function (b, j) { b.setAttribute("aria-selected", String(i === j)); b.tabIndex = i === j ? 0 : -1; });
      rows.forEach(function (r) { r.classList.toggle("is-on", Number(r.getAttribute("data-lot")) === i); });
      panel.setAttribute("aria-labelledby", "la-tab-" + i);
      var steps = l.steps.map(function (s, k) {
        var c = k < l.at ? "done" : k === l.at ? "now" : "";
        return '<li class="' + c + '"><span>' + escapeHtml(s[0]) + "</span><time>" + escapeHtml(s[1] || "—") + "</time></li>";
      }).join("");
      var fact = function (k, v) { return "<div><dt>" + escapeHtml(k) + "</dt><dd>" + escapeHtml(v) + "</dd></div>"; };
      panel.innerHTML =
        '<div class="la-head"><div><p class="la-id">' + escapeHtml(l.id) + '</p><p class="la-prod">' + escapeHtml(l.product) + '</p></div><span class="la-pill ' + STATE[l.at] + '">' + escapeHtml(l.state) + "</span></div>" +
        '<dl class="la-facts">' + fact(L.origin, l.origin) + fact(L.units, l.units) + fact(L.grade, l.grade) + fact(L.dest, l.dest) + "</dl>" +
        '<ol class="la-steps">' + steps + "</ol>" +
        '<span class="la-btn" aria-hidden="true">' + escapeHtml(L.register) + "</span>";
      if (!reduce) { panel.removeAttribute("data-anim"); void panel.offsetWidth; panel.setAttribute("data-anim", ""); }
      if (focus) tabs[i].focus();
    };
    tabs.forEach(function (b, i) {
      b.addEventListener("click", function () { render(i); });
      b.addEventListener("keydown", function (e) {
        var n = tabs.length, k = null;
        if (e.key === "ArrowDown" || e.key === "ArrowRight") k = (i + 1) % n;
        if (e.key === "ArrowUp" || e.key === "ArrowLeft") k = (i - 1 + n) % n;
        if (e.key === "Home") k = 0;
        if (e.key === "End") k = n - 1;
        if (k !== null) { e.preventDefault(); render(k, true); }
      });
    });
  });

  // Court booking: pick a free time; the button label follows.
  document.querySelectorAll("[data-booking]").forEach(function (box) {
    var label = box.querySelector("[data-book-label]");
    var tpl = label.getAttribute("data-tpl");
    var slots = box.querySelectorAll(".slot:not(:disabled)");
    slots.forEach(function (s) {
      s.addEventListener("click", function () {
        slots.forEach(function (o) { o.setAttribute("aria-pressed", String(o === s)); });
        label.textContent = tpl.replace("{t}", s.textContent);
      });
    });
  });

  // Robot range panel: sample pieces land on the tray and light up their group.
  document.querySelectorAll("[data-robot]").forEach(function (panel) {
    var groups = panel.querySelectorAll(".rp-groups li");
    var names = [].map.call(groups, function (g) { return g.querySelector(".rp-name").textContent; });
    var w = panel.querySelector("[data-rp-w]"), l = panel.querySelector("[data-rp-l]"), g = panel.querySelector("[data-rp-g]");
    var pieces = [[486, 20.8, 0], [612, 23.4, 1], [781, 26.9, 2], [455, 19.7, 0], [538, 22.1, 1], [702, 25.3, 2]];
    var i = 0, timer = 0;
    var show = function (p) {
      w.textContent = p[0] + " g"; l.textContent = p[1].toFixed(1) + " cm"; g.textContent = names[p[2]];
      groups.forEach(function (li, k) { li.classList.toggle("on", k === p[2]); });
    };
    show(pieces[0]);
    if (reduce || !("IntersectionObserver" in window)) return;
    new IntersectionObserver(function (e) {
      if (e[0].isIntersecting && !timer) timer = setInterval(function () { i = (i + 1) % pieces.length; show(pieces[i]); }, 2200);
      else if (!e[0].isIntersecting && timer) { clearInterval(timer); timer = 0; }
    }).observe(panel);
  });
})();
