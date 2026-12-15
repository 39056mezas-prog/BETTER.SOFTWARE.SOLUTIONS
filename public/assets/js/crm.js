/* CRM demo: phone chat + CRM pipeline in sync. Sample data. No dependencies. */
(function () {
  "use strict";
  var root = document.querySelector("[data-crm]");
  var dataEl = document.getElementById("crm-data");
  if (!root || !dataEl) return;
  var D = JSON.parse(dataEl.textContent), U = D.ui, IC = D.icons, SC = D.scenarios;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var sec = root.closest("section");
  var q = function (s, el) { return (el || sec).querySelector(s); };
  var qa = function (s, el) { return Array.prototype.slice.call((el || sec).querySelectorAll(s)); };
  var log = q("[data-log]"), body = q(".chat-body"), choices = q("[data-choices]"), panel = q("[data-panel]"),
    pipe = q("[data-pipe]"), clock = q("[data-clock]"), sync = q("[data-sync]"), syncT = q("[data-sync-t]"),
    chanName = q("[data-chan-name]"), sr = q("[data-sr]"), toggle = q("[data-toggle]");
  var STOP = {}, run = 0, cur = 0, visible = false, userPaused = false, interacted = false, started = false,
    finished = false, pickFn = null, cards = {}, leads = {}, syncTimer = 0;
  var KPI0 = [+q('[data-kpi="0"]').textContent, +q('[data-kpi="1"]').textContent];

  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var fill = function (t, x) { return t.replace("{x}", x); };
  var paused = function () { return userPaused || !visible; };

  function sleep(ms, tok) {
    return new Promise(function (res, rej) {
      var left = ms, last = performance.now();
      (function tick(now) {
        if (tok !== run) return rej(STOP);
        if (!paused()) left -= now - last;
        last = now;
        if (left <= 0) res(); else requestAnimationFrame(tick);
      })(last);
    });
  }

  /* ---------- Phone ---------- */
  function scrollChat(instant) {
    body.scrollTo({ top: body.scrollHeight, behavior: instant || reduce ? "auto" : "smooth" });
  }
  function bubble(st, s, x, instant) {
    var out = st.w === "c", el = document.createElement("div");
    el.className = "b " + (out ? "b-out" : "b-in") + (instant ? "" : " enter");
    var ph = "";
    if (st.photos) {
      ph = '<span class="b-photos" aria-hidden="true">';
      for (var i = 0; i < st.photos; i++) ph += "<span>" + IC.photo + "</span>";
      ph += "</span>";
    }
    el.innerHTML = '<span class="sr-only">' + esc(out ? s.name : U.biz) + ": </span>" + ph +
      '<span class="b-t">' + esc(fill(st.text, x)) + '</span><span class="b-meta"><span class="crm-num">' + st.t + "</span>" +
      (out ? '<span class="b-tick">' + IC.tick + "</span>" : "") + "</span>";
    log.appendChild(el);
    clock.textContent = st.t;
    scrollChat(instant);
  }
  function typing(on) {
    var t = q(".b-typing", log);
    if (on && !t) {
      t = document.createElement("div");
      t.className = "b b-in b-typing enter";
      t.setAttribute("aria-hidden", "true");
      t.innerHTML = "<i></i><i></i><i></i>";
      log.appendChild(t);
      scrollChat();
    } else if (!on && t) t.remove();
  }
  function showChoices(st, tok) {
    choices.innerHTML = st.ch.map(function (c, i) {
      return '<button type="button" class="chip" data-x="' + esc(c) + '" style="--i:' + i + '">' + IC.cal + "<span>" + esc(c) + "</span></button>";
    }).join("");
    choices.classList.add("on");
    return new Promise(function (res, rej) {
      var done = false;
      var pick = pickFn = function (x, auto) {
        if (done) return;
        done = true;
        var b = q('[data-x="' + x + '"]', choices);
        if (b) b.classList.add("pressed");
        setTimeout(function () { res(x); }, auto ? 260 : 120);
      };
      sleep(2800, tok).then(function () { pick(st.ch[st.pick], true); }, function (e) { if (!done) { done = true; rej(e); } });
    });
  }
  function clearChoices() { choices.classList.remove("on"); choices.innerHTML = ""; pickFn = null; }

  /* ---------- CRM ---------- */
  function cardHTML(s, L) {
    return '<span class="crm-card-name"><span>' + esc(s.name) + '</span><em class="crm-ai">' + U.ai + '</em></span><span class="crm-card-car">' +
      esc(L.car ? s.car.replace(/ (TRD Sport|EX|Advance)/, "") : s.tab) + '</span><span class="crm-card-meta"><span class="crm-src crm-src-' + s.chan + '">' +
      IC[s.chan] + '</span><span class="crm-num">' + esc(L.appt ? L.appt.replace(/ \d+ dic| Dec \d+/, "") : L.t) + "</span></span>";
  }
  function flip(mutate) {
    var els = qa(".crm-card", pipe), before = els.map(function (e) { return e.getBoundingClientRect(); });
    mutate();
    if (reduce) return;
    els.forEach(function (e, i) {
      var a = before[i], b = e.getBoundingClientRect(), dx = a.left - b.left, dy = a.top - b.top;
      if (!dx && !dy) return;
      e.style.transition = "none";
      e.style.transform = "translate(" + dx + "px," + dy + "px)";
      e.getBoundingClientRect();
      e.style.transition = "";
      e.style.transform = "";
    });
  }
  function colList(st) { return q('[data-col="' + st + '"] .pipe-list', pipe); }
  function recount() {
    qa(".pipe-col", pipe).forEach(function (c) { q("[data-count]", c).textContent = qa(".crm-card", c).length; });
    var n = 0, a = 0;
    for (var k in leads) { n++; if (leads[k].st >= 2) a++; }
    setKpi(0, KPI0[0] + n); setKpi(1, KPI0[1] + a);
  }
  function setKpi(i, v) {
    var el = q('[data-kpi="' + i + '"]');
    if (+el.textContent === v) return;
    el.textContent = v;
    el.classList.remove("pop"); el.getBoundingClientRect(); el.classList.add("pop");
  }
  function scrollPipe(st, instant) {
    var col = q('[data-col="' + st + '"]', pipe);
    if (pipe.scrollWidth <= pipe.clientWidth + 2) return;
    pipe.scrollTo({ left: col.offsetLeft - 8, behavior: instant || reduce ? "auto" : "smooth" });
  }
  function panelHTML(s, L, fresh) {
    var f = function (k) { return fresh[k] ? " fresh" : ""; };
    var steps = "";
    for (var i = 0; i < 4; i++) steps += '<i class="' + (i <= L.st ? "on" : "") + '"></i>';
    var veh = L.car
      ? '<div class="lp-veh' + f("car") + '"><span class="lp-veh-ic">' + IC.car + "</span><div><strong>" + esc(s.car) +
        '</strong><span class="crm-num">' + s.inv + " · " + s.km + " · " + esc(s.color) + '</span><span class="lp-veh-row"><span class="crm-num lp-price">' +
        s.price + '</span><span class="lp-ok">' + U.detail.stock + "</span></span></div></div>"
      : '<div class="lp-veh lp-skel" aria-hidden="true"><span></span><span></span></div>';
    var acts = L.logs.slice().reverse().map(function (l, i) {
      return '<li class="' + (i === 0 && fresh.log ? "fresh" : "") + '"><span class="crm-num">' + l[0] + "</span>" + esc(l[1]) + "</li>";
    }).join("");
    return '<div class="lp-head"><span class="lp-av">' + s.ini + "</span><div><strong>" + esc(s.name) + '</strong><span class="crm-num">' +
      esc(s.phone) + '</span></div></div><div class="lp-stage' + f("st") + '"><span>' + U.stages[L.st] + '</span><span class="lp-steps">' + steps +
      '</span></div><dl class="lp-dl"><div><dt>' + U.detail.source + '</dt><dd><span class="crm-src crm-src-' + s.chan + '">' + IC[s.chan] + "</span>" +
      s.chanName + "</dd></div><div><dt>" + U.detail.owner + "</dt><dd>" + esc(s.owner) + '</dd></div><div class="' + f("appt").trim() + '"><dt>' + U.detail.appt +
      "</dt><dd" + (L.appt ? ' class="crm-num lp-appt"' : ' class="lp-muted"') + ">" + esc(L.appt || U.detail.pending) + "</dd></div></dl>" +
      "<h4>" + U.detail.vehicle + "</h4>" + veh + "<h4>" + U.detail.activity + '</h4><ol class="lp-act">' + acts + "</ol>";
  }
  function crmStep(i, st, x, instant) {
    var s = SC[i], L = leads[i], fresh = {};
    if (!L) {
      L = leads[i] = { st: 0, car: 0, appt: "", t: st.t, logs: [] };
      var card = cards[i] = document.createElement("li");
      card.className = "crm-card is-lead" + (instant ? "" : " enter");
      card.dataset.lead = i;
      card.innerHTML = cardHTML(s, L);
      flip(function () { var l = colList(0); l.insertBefore(card, l.firstChild); });
      fresh.st = 1;
    }
    if (st.car) { L.car = 1; fresh.car = 1; }
    if (st.appt) { L.appt = fill(st.appt, x); fresh.appt = 1; }
    if (st.log) { L.logs.push([st.t, st.log]); fresh.log = 1; }
    if (st.st != null && st.st !== L.st) {
      L.st = st.st; fresh.st = 1;
      var c = cards[i];
      flip(function () { var l = colList(L.st); l.insertBefore(c, l.firstChild); });
      if (!instant) sr.textContent = U.srStage.replace("{name}", s.name).replace("{stage}", U.stages[L.st]);
    }
    cards[i].innerHTML = cardHTML(s, L);
    cards[i].classList.toggle("is-booked", L.st >= 2);
    panel.innerHTML = panelHTML(s, L, instant ? {} : fresh);
    recount();
    scrollPipe(L.st, instant);
    if (!instant) {
      syncT.textContent = st.t;
      sync.classList.add("on");
      clearTimeout(syncTimer);
      syncTimer = setTimeout(function () { sync.classList.remove("on"); }, 1900);
    }
  }

  /* ---------- Scenario control ---------- */
  function resetBoard() {
    for (var k in cards) cards[k].remove();
    cards = {}; leads = {};
    recount();
  }
  function prepare(i) {
    run++;
    cur = i; finished = false;
    var s = SC[i];
    qa("[data-pick]").forEach(function (b) { b.setAttribute("aria-pressed", String(+b.dataset.pick === i)); });
    root.dataset.chan = s.chan;
    chanName.textContent = s.chanName;
    clock.textContent = s.clock;
    qa(".b", log).forEach(function (b) { b.remove(); });
    clearChoices();
    if (cards[i]) { flip(function () { cards[i].remove(); }); delete cards[i]; delete leads[i]; recount(); }
    qa(".crm-card.is-active", pipe).forEach(function (c) { c.classList.remove("is-active"); });
    panel.innerHTML = '<p class="lead-empty">' + U.detail.empty + "</p>";
    return run;
  }
  function final(i) {
    prepare(i);
    var s = SC[i], x = "";
    s.steps.forEach(function (st) {
      if (st.ch) x = st.ch[st.pick];
      bubble(st, s, x, true);
      if (st.st != null || st.log) crmStep(i, st, x, true);
    });
    cards[i].classList.add("is-active");
    finished = true;
    setToggle();
  }
  function play(i) {
    if (reduce) return final(i);
    var tok = prepare(i), s = SC[i], x = "";
    setToggle();
    var started = performance.now();
    var k = 0;
    var next = function () {
      if (k >= s.steps.length) return done();
      var st = s.steps[k++], isB = st.w === "b", len = fill(st.text, x).length;
      var pre = isB ? sleep(450, tok).then(function () { typing(true); return sleep(700 + Math.min(1500, len * 14), tok); })
        : sleep(k === 1 ? 300 : 600 + Math.min(1200, len * 22), tok);
      return pre.then(function () {
        typing(false);
        bubble(st, s, x);
        if (st.st == null && !st.log) return;
        return sleep(380, tok).then(function () {
          crmStep(i, st, x);
          if (cards[i]) cards[i].classList.add("is-active");
        });
      }).then(function () {
        if (!st.ch) return;
        return sleep(400, tok).then(function () { return showChoices(st, tok); }).then(function (v) { x = v; clearChoices(); });
      }).then(next);
    };
    var done = function () {
      finished = true;
      setToggle();
      if (interacted) return;
      // Each conversation stays on screen about 30 s before the next channel takes over.
      return sleep(Math.max(5200, 30000 - (performance.now() - started)), tok).then(function () {
        var n = (i + 1) % SC.length;
        if (n === 0) resetBoard();
        play(n);
      });
    };
    next().catch(function (e) { typing(false); if (e !== STOP) throw e; });
  }

  function setToggle() {
    var showPlay = userPaused || finished;
    toggle.setAttribute("aria-label", showPlay ? (finished ? U.replay : U.play) : U.pause);
    q("[data-toggle-t]").textContent = showPlay ? U.play : U.pause;
    q("[data-toggle-ic]").innerHTML = showPlay ? IC.play : IC.pause;
    root.classList.toggle("is-paused", paused());
  }

  qa("[data-pick]").forEach(function (b) {
    b.addEventListener("click", function () { interacted = true; userPaused = false; started = true; play(+b.dataset.pick); });
  });
  q("[data-replay]").addEventListener("click", function () { interacted = true; userPaused = false; started = true; resetBoard(); play(cur); });
  toggle.addEventListener("click", function () {
    interacted = true;
    if (finished) { userPaused = false; play(cur); return; }
    userPaused = !userPaused;
    setToggle();
  });
  choices.addEventListener("click", function (e) {
    var b = e.target.closest("[data-x]");
    if (b && pickFn) { interacted = true; pickFn(b.dataset.x); }
  });

  if (reduce) {
    q(".crm-actions").hidden = true;
    final(0);
    return;
  }
  if (!("IntersectionObserver" in window)) { visible = true; started = true; play(0); return; }
  new IntersectionObserver(function (en) {
    visible = en[0].isIntersecting;
    root.classList.toggle("is-paused", paused());
    if (visible && !started) { started = true; play(0); }
  }, { threshold: 0.3 }).observe(root);
})();
