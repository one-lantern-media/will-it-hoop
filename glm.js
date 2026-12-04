/* GL motion kit v1 - glm.js. One Lantern Media. No dependencies, no outside requests.
   Opt in per element with a class (GL keeps classes, strips data-*):
     .glm-carousel  carousel progress bar + controls   (or data-glm="carousel")
     .glm-marquee   slow link strip                    (or data-glm="marquee")
     .glm-reveal    fade-up on scroll                  (or data-glm="reveal")
     .glm-reveal-kids  each child fades up, staggered  (or data-glm="reveal-kids")
     .glm-index     01 / 02 / 03 list (CSS only, no JS needed)
   Site-wide options (footer, before the loader):  window.glm={cursor:true,reveal:"css selector",label:"Featured"}
   Per element (block css field): --glm-ms:6500ms on a carousel, --glm-speed:30 (px/s) on a marquee.
   Rules kept: native scrolling only; prefers-reduced-motion = no motion; nothing is hidden
   unless this file has run; no numbers are animated. */
(function () {
  if (window.__glmKit) return; window.__glmKit = 1;
  var W = window, D = document, cfg = W.glm || {};
  var mm = function (q) { return W.matchMedia ? W.matchMedia(q) : { matches: false, addEventListener: function () {} }; };
  var RM = mm('(prefers-reduced-motion: reduce)');
  var reduce = function () { return RM.matches; };
  var sel = function (n) { return '.glm-' + n + ',[data-glm~="' + n + '"]'; };
  var once = function (el, k) { if (el['__glm' + k]) return false; el['__glm' + k] = 1; return true; };
  var cssVar = function (el, n, d) { var v = parseFloat(getComputedStyle(el).getPropertyValue(n)); return isNaN(v) ? d : v; };
  var btn = function (cls, txt, label) {
    var b = D.createElement('button'); b.type = 'button'; b.className = 'glm-btn ' + cls; b.textContent = txt;
    if (label) b.setAttribute('aria-label', label); return b;
  };
  /* visible verb + hidden context, so two Pause buttons on one page have distinct names (label-in-name kept) */
  var say = function (b, verb, ctx) {
    b.textContent = verb; var s = D.createElement('span'); s.className = 'glm-sr'; s.textContent = ' ' + ctx; b.appendChild(s);
  };

  /* ---------- 1. Carousel progress bar ---------- */
  function carousel(root) {
    if (!once(root, 'car')) return;
    var trk = root.querySelector('.glm-track') || root.querySelector('[class*="-trk"]') || root.firstElementChild;
    if (!trk) return;
    var sl = trk.children, n = sl.length; if (n < 2) return;
    root.classList.add('glm-car'); trk.classList.add('glm-trk-on');
    if (!root.getAttribute('role')) root.setAttribute('role', 'region');
    root.setAttribute('aria-roledescription', 'carousel');
    if (!root.getAttribute('aria-label')) root.setAttribute('aria-label', cfg.label || 'Featured');
    [].forEach.call(sl, function (s, i) {
      if (s.tagName === 'A') return;            /* a link slide keeps its link role and its own name */
      s.setAttribute('role', 'group'); s.setAttribute('aria-roledescription', 'slide');
      s.setAttribute('aria-label', (i + 1) + ' of ' + n);
    });
    var ms = cssVar(root, '--glm-ms', cfg.interval || 6500);
    root.style.setProperty('--glm-ms', ms + 'ms');
    var ui = D.createElement('div'); ui.className = 'glm-car-ui';
    var prev = btn('glm-car-arw', '\u2039', 'Previous slide'), next = btn('glm-car-arw', '\u203A', 'Next slide');
    var bar = D.createElement('div'); bar.className = 'glm-car-bar'; bar.setAttribute('aria-hidden', 'true');
    bar.appendChild(D.createElement('i'));
    var num = D.createElement('span'); num.className = 'glm-car-n'; num.setAttribute('aria-hidden', 'true');
    var live = D.createElement('span'); live.className = 'glm-sr'; live.setAttribute('aria-live', 'off');
    var pp = btn('glm-car-pp', ''); say(pp, 'Pause', 'carousel');
    ui.appendChild(prev); ui.appendChild(next); ui.appendChild(bar); ui.appendChild(num); ui.appendChild(pp); ui.appendChild(live);
    root.appendChild(ui);

    var cur = -1, stopped = false, why = {};
    var pad = function (k) { return (k < 9 ? '0' : '') + (k + 1); };
    var idx = function () { return Math.max(0, Math.min(n - 1, Math.round(trk.scrollLeft / (trk.clientWidth || 1)))); };
    function restart() { bar.classList.remove('glm-run'); void bar.offsetWidth; if (!stopped && !reduce()) bar.classList.add('glm-run'); }
    function paint() {
      var k = idx(); if (k === cur) return; cur = k;
      num.textContent = pad(k) + ' / ' + pad(n - 1);
      live.textContent = 'Slide ' + (k + 1) + ' of ' + n;
      restart();
    }
    function go(k) {
      k = (k + n) % n;
      var b = reduce() ? 'instant' : 'smooth';
      try { trk.scrollTo({ left: k * trk.clientWidth, behavior: b }); } catch (e) { trk.scrollLeft = k * trk.clientWidth; }
      if (b === 'instant') paint();
    }
    function hold() {
      var h = false; for (var k in why) if (why[k]) h = true;
      root.classList.toggle('glm-hold', h);
      /* APG: announce slide changes whenever rotation is not actually running */
      live.setAttribute('aria-live', (h || stopped || reduce()) ? 'polite' : 'off');
    }
    function setStop(v) {
      stopped = v; root.classList.toggle('glm-stop', v); say(pp, v ? 'Play' : 'Pause', 'carousel');
      hold(); restart();
    }
    function setRM() { root.classList.toggle('glm-rm', reduce()); setStop(reduce() || stopped); }
    bar.addEventListener('animationend', function () { if (!stopped && !reduce()) go(idx() + 1); });
    var t; trk.addEventListener('scroll', function () { clearTimeout(t); t = setTimeout(paint, 90); }, { passive: true });
    prev.onclick = function () { go(idx() - 1); };
    next.onclick = function () { go(idx() + 1); };
    pp.onclick = function () { setStop(!stopped); };
    root.addEventListener('keydown', function (e) {
      if (/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return;
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); go(idx() + (e.key === 'ArrowRight' ? 1 : -1)); }
    });
    root.addEventListener('mouseenter', function () { why.hover = 1; hold(); });
    root.addEventListener('mouseleave', function () { why.hover = 0; hold(); });
    root.addEventListener('focusin', function () { why.focus = 1; hold(); });
    root.addEventListener('focusout', function (e) { if (!root.contains(e.relatedTarget)) { why.focus = 0; hold(); } });
    D.addEventListener('visibilitychange', function () { why.tab = D.hidden ? 1 : 0; hold(); });
    if (W.IntersectionObserver) new IntersectionObserver(function (es) { why.off = es[0].isIntersecting ? 0 : 1; hold(); }).observe(root);
    if (RM.addEventListener) RM.addEventListener('change', setRM);
    setRM(); paint();
  }

  /* ---------- 2. Slow marquee strip ---------- */
  function marquee(root) {
    if (!once(root, 'mq')) return;
    if (reduce()) { root.__glmmq = 0; return; }   /* stays a plain row of links */
    root.classList.add('glm-mq');
    var kids = [].slice.call(root.children);
    if (!kids.length) return;
    var g;
    if (kids.length === 1 && kids[0].children.length > 1) g = kids[0];
    else { g = D.createElement('div'); kids.forEach(function (k) { g.appendChild(k); }); }
    g.classList.add('glm-mq-g');
    var vp = D.createElement('div'); vp.className = 'glm-mq-vp';
    var trk = D.createElement('div'); trk.className = 'glm-mq-trk';
    trk.appendChild(g); vp.appendChild(trk); root.appendChild(vp);
    root.classList.add('glm-mq-on');
    var pp = btn('glm-mq-pp', ''); say(pp, 'Pause', 'link strip');
    root.appendChild(pp);
    function build() {
      [].slice.call(trk.children).forEach(function (c) { if (c !== g) trk.removeChild(c); });
      var gw = g.getBoundingClientRect().width; if (!gw) return;
      var copies = Math.max(1, Math.ceil(vp.clientWidth / gw)) ;
      for (var i = 0; i < copies; i++) {
        var c = g.cloneNode(true); c.setAttribute('aria-hidden', 'true');
        [].forEach.call(c.querySelectorAll('a,button,input,select,textarea,[tabindex]'), function (f) { f.setAttribute('tabindex', '-1'); });
        [].forEach.call(c.querySelectorAll('[id]'), function (f) { f.removeAttribute('id'); });
        trk.appendChild(c);
      }
      var sp = cssVar(root, '--glm-speed', cfg.speed || 30);
      root.style.setProperty('--glm-mq-d', (-gw) + 'px');
      root.style.setProperty('--glm-mq-s', Math.max(8, gw / sp) + 's');
    }
    build();
    if (D.fonts && D.fonts.ready) D.fonts.ready.then(build);   /* re-measure after web fonts swap in */
    var rt; W.addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(build, 200); });
    var stopped = false;
    pp.onclick = function () { stopped = !stopped; root.classList.toggle('glm-stop', stopped); say(pp, stopped ? 'Play' : 'Pause', 'link strip'); };
    root.addEventListener('focusin', function (e) {
      root.classList.add('glm-hold');
      var kb = true; try { kb = e.target.matches(':focus-visible'); } catch (x) {}
      if (kb && e.target !== pp) {
        root.classList.add('glm-kbd');
        var r = e.target.getBoundingClientRect(), v = vp.getBoundingClientRect();   /* keep the focused link in view */
        if (r.right > v.right || r.left < v.left) vp.scrollLeft += r.left - v.left - 16;
      }
    });
    root.addEventListener('focusout', function (e) {
      if (!root.contains(e.relatedTarget)) { root.classList.remove('glm-hold', 'glm-kbd'); vp.scrollLeft = 0; }
    });
    if (RM.addEventListener) RM.addEventListener('change', function () { if (reduce()) { stopped = true; root.classList.add('glm-stop'); say(pp, 'Play', 'link strip'); } });
  }

  /* ---------- 3. Scroll reveal (no blank screens) ---------- */
  var io, waiting = [];
  function show(el, delay) {
    var i = waiting.indexOf(el); if (i < 0) return; waiting.splice(i, 1);
    if (io) io.unobserve(el);
    el.style.setProperty('--glm-d', (delay || 0) + 'ms');
    el.classList.add('glm-rv-in'); el.classList.remove('glm-rv-wait');
    setTimeout(function () { el.classList.remove('glm-rv-in'); el.style.removeProperty('--glm-d'); }, 700 + (delay || 0));
  }
  function revealUpTo(el) {   /* never leave a hidden block above one that is showing */
    waiting.slice().forEach(function (w) {
      if (w !== el && (w.compareDocumentPosition(el) & 4)) show(w, 0);
    });
  }
  function reveal(list) {
    if (reduce() || !W.IntersectionObserver) return;
    if (!io) io = new IntersectionObserver(function (es) {
      var k = 0;
      es.forEach(function (e) {
        if (e.isIntersecting || e.boundingClientRect.top < 0) { revealUpTo(e.target); show(e.target, Math.min(k++, 4) * 70); }
      });
    }, { rootMargin: '0px 0px 40px 0px', threshold: 0 });
    var fold = W.innerHeight || D.documentElement.clientHeight;
    list.forEach(function (el) {
      if (!once(el, 'rv')) return;
      if (el.getBoundingClientRect().top < fold) return;   /* on screen or above at start: never hidden */
      el.classList.add('glm-rv-wait'); waiting.push(el); io.observe(el);
    });
  }
  if (RM.addEventListener) RM.addEventListener('change', function () { if (reduce()) waiting.slice().forEach(function (w) { show(w, 0); }); });
  W.addEventListener('beforeprint', function () { waiting.slice().forEach(function (w) { show(w, 0); }); });

  /* ---------- 4. Dot cursor (desktop only, native cursor stays) ---------- */
  var dot;
  function cursor() {
    if (dot || !cfg.cursor) return;
    if (reduce() || !mm('(pointer: fine)').matches || !mm('(hover: hover)').matches) return;
    dot = D.createElement('div'); dot.className = 'glm-dot'; dot.setAttribute('aria-hidden', 'true');
    D.body.appendChild(dot);
    var x = 0, y = 0, cx = 0, cy = 0, raf = 0, hot = 'a,button,input,select,textarea,label,summary,[role="button"],[tabindex]:not([tabindex="-1"])';
    function step() {
      cx += (x - cx) * 0.35; cy += (y - cy) * 0.35;
      dot.style.transform = 'translate3d(' + cx.toFixed(1) + 'px,' + cy.toFixed(1) + 'px,0)';
      raf = (Math.abs(x - cx) + Math.abs(y - cy) > 0.3) ? requestAnimationFrame(step) : 0;
    }
    D.addEventListener('mousemove', function (e) {
      x = e.clientX; y = e.clientY;
      if (!dot.classList.contains('glm-show')) { cx = x; cy = y; dot.classList.add('glm-show'); }
      var t = e.target; dot.classList.toggle('glm-big', !!(t && t.closest && t.closest(hot)));
      if (!raf) raf = requestAnimationFrame(step);
    }, { passive: true });
    D.addEventListener('mouseout', function (e) { if (!e.relatedTarget) dot.classList.remove('glm-show'); });
    if (RM.addEventListener) RM.addEventListener('change', function () { if (reduce() && dot) { dot.remove(); dot = null; } });
  }

  /* ---------- scan: idempotent, re-run on GL (Inertia) page changes ---------- */
  function scan() {
    [].forEach.call(D.querySelectorAll(sel('carousel')), carousel);
    [].forEach.call(D.querySelectorAll(sel('marquee')), marquee);
    var r = [].slice.call(D.querySelectorAll(sel('reveal') + (cfg.reveal ? ',' + cfg.reveal : '')));
    [].forEach.call(D.querySelectorAll(sel('reveal-kids')), function (p) { r = r.concat([].slice.call(p.children)); });
    reveal(r);
    cursor();
  }
  var st; function soon() { clearTimeout(st); st = setTimeout(scan, 80); }
  function start() {
    scan();
    D.addEventListener('inertia:finish', soon);
    W.addEventListener('popstate', function () { setTimeout(scan, 300); });
    new MutationObserver(function (ms) {
      for (var i = 0; i < ms.length; i++) if (ms[i].addedNodes.length) { soon(); return; }
    }).observe(D.body, { childList: true, subtree: true });
  }
  W.glmScan = scan;
  function ready(n) {   /* wait for GL's Vue app to mount, as the footer loader does */
    var a = D.getElementById('app');
    if (a && !a.__vue_app__ && (n || 0) < 50) return setTimeout(function () { ready((n || 0) + 1); }, 100);
    start();
  }
  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', function () { ready(); }); else ready();
})();
