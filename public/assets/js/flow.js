// Lights the how-we-work steps one after another while the diagram is on screen.
(function () {
  var flow = document.querySelector("[data-flow]");
  if (!flow || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var steps = [].slice.call(flow.querySelectorAll(".hwf-step"));
  var loop = [].slice.call(flow.querySelectorAll(".hwf-loop li"));
  var n = steps.length, i = -1, timer = null, sub = 0;
  flow.classList.add("js");
  function set(k) {
    steps.forEach(function (s, j) { s.classList.toggle("lit", j <= k); s.classList.toggle("now", j === k); });
    flow.style.setProperty("--p", n > 1 ? Math.max(0, k) / (n - 1) : 1);
  }
  set(-1); flow.style.setProperty("--p", 0);
  function tick() {
    var cur = steps[i];
    // The build step cycles its review loop before moving on.
    if (cur && cur.classList.contains("has-loop") && sub < loop.length) {
      loop.forEach(function (l, j) { l.classList.toggle("on", j === sub); });
      sub++; timer = setTimeout(tick, 900); return;
    }
    loop.forEach(function (l) { l.classList.remove("on"); });
    sub = 0;
    i = (i + 1) % (n + 1);
    if (i === n) { timer = setTimeout(function () { i = -1; set(-1); flow.style.setProperty("--p", 0); timer = setTimeout(tick, 700); }, 2200); return; }
    set(i);
    timer = setTimeout(tick, i === n - 1 ? 2600 : 1700);
  }
  new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (e.isIntersecting && !timer) timer = setTimeout(tick, 300);
      else if (!e.isIntersecting && timer) { clearTimeout(timer); timer = null; }
    });
  }, { threshold: 0.35 }).observe(flow);
})();
