// Easy English with Yasser Hassan — Phase 1 companion script.
// Runs beside the published bundle without modifying it. Display and
// navigation only; the only storage write is a new local key "eh:last"
// (last lesson position). Existing progress keys are never touched.
(function () {
  'use strict';

  /* ---------- pure helpers (also exported for local tests) ---------- */

  // Unit routes that open a unit without naming a lesson.
  // Bundle defaults today: g5a -> "gram", g7a/g8a -> "sum" (Summary),
  // the rest already default to "vocab". Normalising all of them to the
  // first lesson (vocab) keeps old links working and behaviour uniform.
  var UNIT_NO_STEP = [
    /^#\/(g[5-8][ab]\/u\d)$/,          // grades 5-8, both terms
    /^#\/(g12[ab]\/u\d+)$/,            // grade 12
    /^#\/(g9b\/(?:u[123]|starter))$/,  // grade 9 term 2 units
    /^#\/(g1[01]\/[ab]\d+)$/           // grades 10-11 units (a1, b3, ...)
  ];

  function normalizeRoute(hash) {
    hash = String(hash || '');
    for (var i = 0; i < UNIT_NO_STEP.length; i++) {
      var m = hash.match(UNIT_NO_STEP[i]);
      if (m) return '#/' + m[1] + '/vocab';
    }
    return null; // no change needed
  }

  // A lesson route worth remembering for "Continue where you stopped".
  function isLessonRoute(hash) {
    return /^#\/(g[5-8][ab]\/u\d|g12[ab]\/u\d+|g9b\/(?:u[123]|starter)|g1[01]\/[ab]\d+)\/[a-z]+$/.test(String(hash || ''));
  }

  // Main nav is injected on inner pages only; home/welcome already have
  // their own ee-nav, so showing ours there would duplicate it.
  function shouldShowNav(hash) {
    var h = String(hash || '').replace(/^#\/?/, '');
    if (!h || h === 'welcome' || h === 'home' || h.indexOf('home?') === 0) return false;
    return true;
  }

  function termify(text) {
    return String(text)
      .replace(/Semesters 1 and 2/g, 'Terms 1 and 2')
      .replace(/Semester (\d)/g, 'Term $1')
      .replace(/\bSemester\b/g, 'Term');
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
      normalizeRoute: normalizeRoute,
      isLessonRoute: isLessonRoute,
      shouldShowNav: shouldShowNav,
      termify: termify
    };
    return;
  }

  /* ---------- 1. logo + navy header (unchanged from phase1-logo.js v5) ---------- */

  var LOGO = './assets/logo-horizontal.svg';
  function styleHeader() {
    var header = document.querySelector('header.top');
    if (!header) return;
    header.style.background = 'linear-gradient(90deg,#12355b,#0e4a63)';
    header.style.color = '#ffffff';
  }
  function swapLogo(img) {
    var src = img.getAttribute('src') || '';
    if (!/logo-(emblem|full|badge-circle|badge-square)\.png/.test(src) &&
        src.indexOf('logo-horizontal.svg') === -1) return;
    if (img.getAttribute('data-ee-logo') === '1') return;
    img.setAttribute('data-ee-logo', '1');
    img.setAttribute('src', LOGO);
    img.style.width = '150px';
    img.style.height = 'auto';
    img.style.maxHeight = '54px';
    img.style.flex = 'none';
    img.style.borderRadius = '12px';
    img.style.background = '#ffffff';
    img.style.padding = '4px 10px';
    img.style.boxSizing = 'content-box';
    img.style.objectFit = 'contain';
    var next = img.nextElementSibling;
    if (next && /Easy English|Yasser Hassan/.test(next.textContent || '')) {
      next.textContent = 'with Yasser Hassan';
      next.style.display = 'inline';
      next.style.color = '#ffffff';
      next.style.fontWeight = '600';
      next.style.marginInlineStart = '10px';
      next.style.whiteSpace = 'nowrap';
    }
    styleHeader();
  }

  /* ---------- injected CSS: nav bar, continue button, card grid cap ---------- */

  function injectCss() {
    if (document.getElementById('ee-phase1-css')) return;
    var st = document.createElement('style');
    st.id = 'ee-phase1-css';
    st.textContent =
      '#ee-mainnav{position:sticky;top:74px;z-index:4;display:flex;gap:8px;' +
      'overflow-x:auto;padding:8px 2px;margin:0 auto 6px;max-width:1100px;' +
      'background:var(--bg,#fff);scrollbar-width:none}' +
      '#ee-mainnav::-webkit-scrollbar{display:none}' +
      '#ee-mainnav a{flex:0 0 auto;text-decoration:none;font-weight:700;' +
      'font-size:15px;padding:9px 14px;border-radius:99px;background:#fff;' +
      'border:2px solid var(--line,#dbe4ec);color:var(--ink,#1c2b3a);white-space:nowrap}' +
      '#ee-mainnav a:hover{border-color:#0e7c86;color:#0e7c86}' +
      '#ee-continue{display:flex;align-items:center;gap:10px;text-decoration:none;' +
      'background:linear-gradient(90deg,#12355b,#0e7c86);color:#fff;' +
      'border-radius:14px;padding:14px 16px;margin:10px 0;font-weight:700}' +
      '#ee-continue small{display:block;font-weight:400;opacity:.9}' +
      '@media (min-width:900px){.grid{grid-template-columns:repeat(4,minmax(0,1fr))}}';
    document.head.appendChild(st);
  }

  /* ---------- 2. fixed main navigation on inner pages ---------- */

  var NAV_LINKS = [
    ['🏠 Home', '#/home'],
    ['🎓 Grades', '#/home?s=grades'],
    ['✎ English Corner', '#/home?s=corner'],
    ['🔊 Dictionary', '#/talk'],
    ['📊 My progress', '#/progress']
  ];

  function ensureNav() {
    var header = document.querySelector('header.top');
    var nav = document.getElementById('ee-mainnav');
    if (!shouldShowNav(location.hash)) {
      if (nav) nav.style.display = 'none';
      return;
    }
    if (!header) return;
    if (!nav) {
      nav = document.createElement('nav');
      nav.id = 'ee-mainnav';
      nav.setAttribute('aria-label', 'Main');
      NAV_LINKS.forEach(function (l) {
        var a = document.createElement('a');
        a.href = l[1];
        a.textContent = l[0];
        nav.appendChild(a);
      });
      header.parentNode.insertBefore(nav, header.nextSibling);
    }
    nav.style.display = 'flex';
  }

  /* ---------- 3. unit opens on first lesson + continue button ---------- */

  function redirectUnit() {
    var target = normalizeRoute(location.hash);
    if (!target) return false;
    try {
      history.replaceState(history.state, '', target);
      window.dispatchEvent(new HashChangeEvent('hashchange'));
    } catch (e) {
      location.hash = target;
    }
    return true;
  }

  var remembered = '';
  function rememberLesson() {
    if (!isLessonRoute(location.hash)) return;
    if (remembered === location.hash) return;
    remembered = location.hash;
    var h1 = document.querySelector('#app h1');
    var label = h1 ? h1.textContent.replace(/\s+/g, ' ').trim().slice(0, 80) : '';
    try {
      localStorage.setItem('eh:last', JSON.stringify({
        hash: location.hash, label: label, ts: Date.now()
      }));
    } catch (e) { /* storage unavailable: continue button simply absent */ }
  }

  function ensureContinue() {
    var app = document.getElementById('app');
    if (!app) return;
    var old = document.getElementById('ee-continue');
    var h = location.hash.replace(/^#\/?/, '');
    var onHome = !h || h === 'welcome' || h === 'home' || h.indexOf('home?') === 0;
    var onGrade = /^g\d{1,2}[ab]?$/.test(h) || h === 'g9s2';
    if (!onHome && !onGrade) { if (old) old.remove(); return; }
    var last = null;
    try { last = JSON.parse(localStorage.getItem('eh:last') || 'null'); } catch (e) {}
    if (!last || !last.hash || last.hash === location.hash) {
      if (old) old.remove();
      return;
    }
    if (old && old.getAttribute('href') === last.hash) return;
    if (old) old.remove();
    var a = document.createElement('a');
    a.id = 'ee-continue';
    a.href = last.hash;
    var span = document.createElement('span');
    span.textContent = '▶ Continue where you stopped · تابع من حيث توقفت';
    if (last.label) {
      var small = document.createElement('small');
      small.textContent = last.label;
      span.appendChild(small);
    }
    a.appendChild(span);
    app.insertBefore(a, app.firstChild);
  }

  /* ---------- 4. breadcrumb de-duplication (Home › Home) ---------- */

  function fixCrumbs(root) {
    if (!root || !root.querySelectorAll) return;
    root.querySelectorAll('.crumbs').forEach(function (crumbs) {
      var links = crumbs.querySelectorAll('a');
      for (var i = 1; i < links.length; i++) {
        var prev = links[i - 1], cur = links[i];
        if (prev.getAttribute('href') === cur.getAttribute('href') &&
            prev.textContent.trim() === cur.textContent.trim()) {
          // remove the separator text node before the duplicate, then it
          var node = cur.previousSibling;
          if (node && node.nodeType === 3) node.remove();
          cur.remove();
        }
      }
    });
  }

  /* ---------- 5. visible "Semester" -> "Term" (labels only) ---------- */

  var TERM_SELECTOR = 'h1,h2,h3,small,.tag,.crumbs,.card p,.note';
  function fixTerms(root) {
    if (!root || !root.querySelectorAll) return;
    var els = [];
    if (root.nodeType === 1 && root.matches && root.matches(TERM_SELECTOR)) els.push(root);
    root.querySelectorAll(TERM_SELECTOR).forEach(function (el) { els.push(el); });
    els.forEach(function (el) {
      el.childNodes.forEach(function (node) {
        if (node.nodeType === 3 && node.nodeValue.indexOf('Semester') !== -1) {
          node.nodeValue = termify(node.nodeValue);
        }
      });
    });
  }

  /* ---------- 6. date "in preparation" items (Yasser: start of Term 2) ---------- */

  function fixPreparation(root) {
    if (!root || !document.createTreeWalker) return;
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    var nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(function (node) {
      var t = node.nodeValue;
      if (t.indexOf('بداية الفصل الثاني') !== -1 || t.indexOf('start of Term 2') !== -1) return;
      if (t.indexOf('قيد الإعداد') !== -1) {
        node.nodeValue = t.replace(/قيد الإعداد/g, 'قيد الإعداد · بداية الفصل الثاني');
      } else if (t.indexOf('In preparation') !== -1) {
        node.nodeValue = t.replace(/In preparation/g, 'In preparation · start of Term 2');
      }
    });
  }

  /* ---------- wiring ---------- */

  var scheduled = false;
  function refresh() {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(function () {
      scheduled = false;
      injectCss();
      styleHeader();
      document.querySelectorAll('header.top img').forEach(swapLogo);
      ensureNav();
      var app = document.getElementById('app');
      if (app) { fixCrumbs(app); fixTerms(app); fixPreparation(app); }
      rememberLesson();
      ensureContinue();
    });
  }

  function onRoute() {
    if (redirectUnit()) return; // hashchange will fire again for the target
    refresh();
  }

  window.addEventListener('hashchange', onRoute);
  new MutationObserver(function (mutations) {
    for (var i = 0; i < mutations.length; i++) {
      if (mutations[i].addedNodes.length) { refresh(); return; }
    }
  }).observe(document.documentElement, { childList: true, subtree: true });

  onRoute();
})();
