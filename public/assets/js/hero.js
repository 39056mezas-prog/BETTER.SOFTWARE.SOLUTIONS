/* Home hero: the paper stack bursts, the sheets fly on damped springs to their
   authored resting places (set in CSS), and scrolling sweeps them out of frame.
   Transforms only; the loop sleeps when settled or off-screen. */
(function () {
  "use strict";
  var root = document.documentElement;
  var hero = document.querySelector("[data-hero]");
  if (!hero || !root.classList.contains("hero-anim")) return;
  window.__heroLive = 1;

  var stage = hero.querySelector(".hero-stage"), layer = hero.querySelector(".hero-papers");
  var els = [].slice.call(hero.querySelectorAll(".hp"));
  var mq = window.matchMedia("(max-width: 900px)");
  var S = [], W = 0, H = 0, cx = 0, cy = 0;
  var t0 = 0, last = 0, raf = 0, visible = true, settled = false, burst = false, prog = -1;
  var DROP = 240, BURST = 420;

  // Seeded so the composition of the burst is the same on every visit.
  var seed = 7;
  function rand() { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }
  function rnd(a, b) { return a + rand() * (b - a); }
  function sgn() { return rand() < 0.5 ? -1 : 1; }

  function build() {
    seed = 7;
    var mob = mq.matches;
    W = stage.clientWidth; H = stage.clientHeight;
    cx = W * 0.5; cy = mob ? H * 0.4 : H * 0.52;
    S = [];
    var shown = els.filter(function (el) { return el.offsetParent !== null; });
    shown.forEach(function (el, i) {
      var hx = el.offsetLeft + layer.offsetLeft, hy = el.offsetTop + layer.offsetTop;
      var R = parseFloat(getComputedStyle(el).getPropertyValue(mob ? "--mr" : "--r")) || 0;
      var dx = hx - cx, dy = hy - cy, d = Math.sqrt(dx * dx + dy * dy) || 1;
      var ux = dx / d, uy = dy / d, w = rnd(4.2, 5.6), push = rnd(1.0, 1.35), side = rnd(-0.35, 0.35);
      var n = shown.length;
      S.push({
        el: el, hx: hx, hy: hy, R: R,
        // stack: a slightly messy pile that gains height toward the top sheet
        sx: cx + rnd(-7, 7), sy: cy + rnd(-5, 5) - i * (mob ? 0.6 : 0.9), sr: rnd(-5, 5),
        x: 0, y: 0, r: 0, z: 0, vx: 0, vy: 0, vr: 0, vz: 0,
        w: w, zeta: rnd(0.86, 1.0),
        bvx: (ux * push - uy * side) * d * w, bvy: (uy * push + ux * side) * d * w,
        bvr: sgn() * rnd(180, 620), bvz: rnd(420, 980) * (0.6 + 0.4 * (i / n)),
        delay: (n - 1 - i) * rnd(1.5, 3.2), ph: rnd(0, 6.3), fl: rnd(9, 15),
        // scroll sweep: outward and upward, with a spin
        fx: (ux * rnd(0.35, 0.8) + rnd(-0.1, 0.1)) * W, fy: uy * rnd(0.2, 0.5) * H - rnd(0.25, 0.65) * H, fr: sgn() * rnd(25, 90),
        on: false
      });
    });
  }

  function place(s, ox, oy, rot, tilt, sc) {
    s.el.style.transform = "translate(-50%,-50%) translate3d(" + ox.toFixed(1) + "px," + oy.toFixed(1) + "px,0) rotate(" + rot.toFixed(2) + "deg)" +
      (tilt ? " rotateX(" + tilt.toFixed(1) + "deg)" : "") + (sc !== 1 ? " scale(" + sc.toFixed(3) + ")" : "");
  }

  function scrollProg() {
    var top = hero.getBoundingClientRect().top;
    var p = Math.min(1, Math.max(0, -top / (H * 0.85)));
    return p * p * (3 - 2 * p);
  }

  function render(now) {
    var t = now - t0, p = prog;
    for (var i = 0; i < S.length; i++) {
      var s = S[i], x, y, r, tilt = 0, sc = 1;
      if (!burst) {
        // the stack drops onto the desk
        var k = Math.min(1, t / DROP), e = 1 - Math.pow(1 - k, 3);
        x = s.sx; y = s.sy - (1 - e) * 26; r = s.sr;
        sc = 1 + (1 - e) * 0.04;
      } else {
        x = s.x; y = s.y; r = s.r;
        if (s.z > 0.5) {
          sc = 1 + s.z / 1100;
          tilt = Math.sin((now / 1000) * s.fl + s.ph) * Math.min(s.z, 220) * 0.11;
        }
      }
      var ox = x - s.hx + s.fx * p, oy = y - s.hy + s.fy * p;
      place(s, ox, oy, r + s.fr * p, tilt, sc);
    }
  }

  function step(dt, t) {
    var moving = false;
    for (var i = 0; i < S.length; i++) {
      var s = S[i];
      if (!s.on) {
        if (t < s.delay) { moving = true; continue; }
        s.on = true; s.vx = s.bvx; s.vy = s.bvy; s.vr = s.bvr; s.vz = s.bvz;
      }
      var w2 = s.w * s.w, c = 2 * s.zeta * s.w;
      // rotation settles a touch slower than position, like paper catching air
      var wr = s.w * 0.8, wr2 = wr * wr, cr = 1.3 * wr;
      s.vx += (w2 * (s.hx - s.x) - c * s.vx) * dt; s.x += s.vx * dt;
      s.vy += (w2 * (s.hy - s.y) - c * s.vy) * dt; s.y += s.vy * dt;
      s.vr += (wr2 * (s.R - s.r) - cr * s.vr) * dt; s.r += s.vr * dt;
      s.vz -= 3000 * dt; s.z += s.vz * dt;
      if (s.z <= 0) { s.z = 0; s.vz = s.vz < -180 ? -s.vz * 0.22 : 0; }
      if (Math.abs(s.hx - s.x) > 0.3 || Math.abs(s.hy - s.y) > 0.3 || Math.abs(s.vx) + Math.abs(s.vy) > 4 ||
          Math.abs(s.R - s.r) > 0.05 || Math.abs(s.vr) > 2 || s.z > 0) moving = true;
    }
    return moving;
  }

  function frame(now) {
    raf = 0;
    if (!visible) return;
    var t = now - t0;
    if (!burst && t >= BURST) {
      burst = true; hero.classList.add("is-burst");
      for (var i = 0; i < S.length; i++) { var s = S[i]; s.x = s.sx; s.y = s.sy; s.r = s.sr; }
      last = now;
    }
    if (burst && !settled) {
      var dt = Math.min(0.05, (now - last) / 1000), tt = t - BURST, n = Math.ceil(dt / 0.006), moving = false;
      last = now;
      for (var j = 0; j < n; j++) moving = step(dt / n, tt);
      if (n && !moving) {
        settled = true;
        for (var k = 0; k < S.length; k++) { var q = S[k]; q.x = q.hx; q.y = q.hy; q.r = q.R; q.z = 0; }
      }
    }
    prog = scrollProg();
    render(now);
    if (!settled) raf = requestAnimationFrame(frame);
  }

  function kick() { if (!raf && visible) raf = requestAnimationFrame(frame); }

  build();
  t0 = performance.now(); last = t0; prog = scrollProg();
  render(t0);
  hero.classList.add("is-live");
  kick();

  new IntersectionObserver(function (e) {
    visible = e[0].isIntersecting;
    if (visible) { last = performance.now(); kick(); }
  }).observe(hero);

  window.addEventListener("scroll", function () { if (settled || burst) kick(); }, { passive: true });

  var rt = 0;
  window.addEventListener("resize", function () {
    clearTimeout(rt);
    rt = setTimeout(function () {
      if (Math.abs(stage.clientWidth - W) < 2 && Math.abs(stage.clientHeight - H) < 60) return;
      build();
      burst = true; settled = true; hero.classList.add("is-burst");
      S.forEach(function (s) { s.x = s.hx; s.y = s.hy; s.r = s.R; s.on = true; });
      kick();
    }, 150);
  });
})();
