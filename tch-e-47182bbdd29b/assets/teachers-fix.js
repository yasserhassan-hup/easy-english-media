/* Easy English teachers platform — companion fixes v71: Home always returns to the CLEANED mission — clean detection mirrors decorate()/pageIdentity() with no hash gate, re-clean scheduled after every Home/back-to-home and on a slow tick so a late re-render cannot revive the old page, home identity normalised in the nav stack; v70: CLEAN mission page — mission + seven small circles only, injected lessons/prep/store/search/nav cards hidden on that page alone, sections keep their nav; v69: ONE mission only — injected mission card without circles removed, original mission with its seven small circles is home, fresh nav stack; v68: nav review (guided back/forward keeps stack; unknown pages get no home cards/identity); v67: entry+welcome one page, mission with its seven small circles IS home; v66: icons page cancelled; v65: revert of v64; v61: icon paths reviewed; v60: visible-only home/search; v59: back never jumps home unless truly previous; v58: back/forward one step; v57: tiles by verified route; v56: protected
   Grade 5-8 preparation files (both terms) published in Preparation
   Grades 5-8; v55 — restored original icons and small circular numbers, fast entry, Activity Store/Today card + back/forward/search in-flow, no added fixed bars — unified icon system — teacher desk interior
   Loaded from index.html after approval. Works from outside the encrypted
   bundle: DOM observation only, no code entry, no exam-bank access. */
(function () {
  'use strict';
  var LABELS = ['Guides', 'Noor', 'Preparation', 'Records', 'Record Files', 'Writing', 'Students'];
  var DRAWER_ICONS = ['📘','🌙','✎','☰','🗂️','✒️','🎓'];
  var DRAWER_COLORS = ['#12355b','#0e7c86','#e07b1f','#7b4fa6','#2e9e5b','#2696dc','#c9930a'];
  var COMING = 'قيد الإعداد · بداية الفصل الثاني';

  /* 1) Contrast: dark navy headings instead of low-contrast gold on light */
  var css = document.createElement('style');
  css.textContent =
    'h1,h2,h3{color:#12355b !important}' +
    '.ee-coming{opacity:.55;pointer-events:none}' +
    '.ee-badge{display:inline-block;background:#f2b705;color:#12355b;font-size:11px;' +
    'font-weight:700;border-radius:20px;padding:1px 8px;margin-inline-start:6px}' +
    '.ee-nav-label{display:block;font-size:10px;line-height:1.2;font-weight:700;letter-spacing:.02em}' +
    /* v5 teacher-desk interior: only after the gate is gone */
    'body.ee-inside{background:linear-gradient(180deg,#fdf6e7 0,#f4f8fa 340px,#eef5f6 100%) !important;color:#16324a}' +
    'body.ee-inside main{max-width:1180px;margin-inline:auto;padding-inline:clamp(12px,3vw,28px)}' +
    'body.ee-inside h1{font-size:clamp(26px,4vw,40px);line-height:1.2}' +
    'body.ee-inside h2{font-size:clamp(21px,3vw,30px);padding-bottom:8px;border-bottom:3px solid transparent;border-image:linear-gradient(90deg,#f2b705,#0e7c86) 1}' +
    'body.ee-inside .ee-welcome{background:linear-gradient(120deg,#12355b,#0e4a63 60%,#0e7c86);border:6px solid #8a5a2b;outline:2px dashed rgba(255,255,255,.35);outline-offset:-14px;border-radius:26px;padding:clamp(18px,3vw,32px);box-shadow:0 16px 36px rgba(18,53,91,.25);margin:16px 0 22px;position:relative;overflow:hidden}' +
    'body.ee-inside .ee-welcome::after{content:"✎ ▤ ☰";position:absolute;inset-inline-end:18px;top:10px;font-size:30px;color:rgba(242,183,5,.55);letter-spacing:10px}' +
    'body.ee-inside .ee-welcome h1,body.ee-inside .ee-welcome h2,body.ee-inside .ee-welcome p{color:#fff !important;border:0}' +
    'body.ee-inside .card,body.ee-inside article,body.ee-inside .tool,body.ee-inside .tile{background:#fff;border:1px solid #e3ebef;border-top:5px solid #f2b705;border-radius:22px;box-shadow:0 10px 26px rgba(18,53,91,.10);padding:clamp(14px,2.4vw,22px);transition:transform .18s ease,box-shadow .18s ease}' +
    'body.ee-inside a.card:hover,body.ee-inside .tool:hover,body.ee-inside .tile:hover{transform:translateY(-4px);box-shadow:0 18px 34px rgba(18,53,91,.16);border-top-color:#0e7c86}' +
    'body.ee-inside [data-ee-icon]::before{content:attr(data-ee-icon);display:inline-grid;place-items:center;width:52px;height:52px;flex:0 0 52px;border-radius:16px 16px 16px 5px;background:linear-gradient(135deg,var(--ee-c,#12355b),#0e7c86);color:#fff;font-size:25px;line-height:1;margin-bottom:10px;box-shadow:0 8px 18px rgba(18,53,91,.22);border:2px solid rgba(242,183,5,.65)}' +'body.ee-inside .ee-drawer .ee-nav-icon{display:inline-grid;place-items:center;width:34px;height:34px;border-radius:11px 11px 11px 4px;background:color-mix(in srgb,var(--ee-c,#0e7c86) 16%,#fff);font-size:19px;line-height:1}' +'body.ee-inside .ee-drawer.ee-active .ee-nav-icon{background:rgba(255,255,255,.16)}' +'body.ee-inside a.card[data-ee-icon],body.ee-inside .tool[data-ee-icon],body.ee-inside .tile[data-ee-icon]{text-align:start}' +'@media(max-width:640px){body.ee-inside [data-ee-icon]::before{width:46px;height:46px;font-size:22px}body.ee-inside .ee-drawer .ee-nav-icon{width:30px;height:30px;font-size:17px}}' +
    'body.ee-inside button{border-radius:14px;transition:transform .15s ease,box-shadow .15s ease}' +
    'body.ee-inside button:hover{transform:translateY(-2px);box-shadow:0 10px 20px rgba(18,53,91,.18)}' +
    'body.ee-inside a{color:#0e6b74;font-weight:600}' +
    'body.ee-inside input,body.ee-inside select,body.ee-inside textarea{border-radius:12px;border:1.5px solid #c9d8de;padding:8px 10px;background:#fff}' +
    'body.ee-inside input:focus,body.ee-inside select:focus,body.ee-inside textarea:focus{outline:3px solid rgba(14,124,134,.35);border-color:#0e7c86}' +
    '@media screen{body.ee-inside table{display:block;overflow-x:auto;border-collapse:separate;border-spacing:0;background:#fff;border-radius:18px;box-shadow:0 10px 26px rgba(18,53,91,.10)}' +
    'body.ee-inside th{background:#12355b;color:#fff;padding:11px 12px;text-align:start;white-space:nowrap}' +
    'body.ee-inside td{padding:9px 12px;border-bottom:1px solid #e7eef1}' +
    'body.ee-inside tr:nth-child(even) td{background:#f6fafb}' +
    'body.ee-inside tr:hover td{background:#fff7dd}}' +
    'body.ee-inside .ee-drawer{display:inline-flex !important;flex-direction:column;align-items:center;gap:1px;min-width:52px;padding:7px 6px 6px !important;background:#fff !important;color:#12355b !important;border:1px solid #e0e9ed !important;border-top:4px solid var(--ee-c,#0e7c86) !important;border-radius:14px 14px 6px 6px !important;box-shadow:0 6px 16px rgba(18,53,91,.12);font-weight:800}' +
    'body.ee-inside .ee-drawer .ee-nav-icon{font-size:17px;line-height:1;color:var(--ee-c,#0e7c86)}' +
    'body.ee-inside .ee-drawer:hover{background:#fffaf0 !important}' +
    '@media(max-width:640px){body.ee-inside .ee-drawer{min-width:44px;padding-inline:3px !important}body.ee-inside .ee-nav-label{font-size:9px}body.ee-inside .card,body.ee-inside article{border-radius:18px}}' +
    '@media(prefers-reduced-motion:reduce){body.ee-inside *{transition:none !important;animation:none !important}}' +
    'body.ee-inside .ee-drawer{min-height:56px;min-width:58px}body.ee-inside .ee-drawer.ee-active{background:linear-gradient(160deg,#12355b,#0e4a63) !important;color:#fff !important;border-color:#f2b705 !important;border-top-color:#f2b705 !important;box-shadow:0 12px 24px rgba(18,53,91,.35);transform:translateY(-3px)}body.ee-inside .ee-drawer.ee-active .ee-nav-icon{color:#ffd84d}.ee-fab{position:fixed;bottom:18px;inset-inline-start:18px;z-index:10001;background:linear-gradient(135deg,#12355b,#0e7c86);color:#fff;border:2px solid #f2b705;border-radius:999px;padding:12px 20px;font-weight:800;font-size:15px;cursor:pointer;box-shadow:0 12px 28px rgba(18,53,91,.35);min-height:48px}.ee-top{position:fixed;bottom:18px;inset-inline-end:18px;z-index:10001;width:48px;height:48px;border-radius:50%;background:#fff;color:#12355b;border:2px solid #f2b705;font-size:20px;font-weight:900;cursor:pointer;box-shadow:0 10px 24px rgba(18,53,91,.28);display:none}.ee-search-ov{position:fixed;inset:0;z-index:10002;background:rgba(8,26,48,.62);display:flex;align-items:flex-start;justify-content:center;padding:8vh 14px 14px}.ee-search-box{background:#fff;border-radius:24px;max-width:620px;width:100%;max-height:78vh;overflow:auto;padding:20px;box-shadow:0 24px 60px rgba(0,0,0,.35);border-top:6px solid #f2b705}.ee-search-box h2{margin:0 0 4px;color:#12355b}.ee-search-box p{margin:0 0 14px;color:#55707f;font-size:14px}.ee-search-in{width:100%;box-sizing:border-box;padding:14px 16px;font-size:17px;border:2px solid #0e7c86;border-radius:16px}.ee-res{display:flex;gap:12px;align-items:center;width:100%;text-align:start;background:#f6fafb;border:1px solid #e0e9ed;border-inline-start:5px solid var(--ee-c,#0e7c86);border-radius:16px;padding:12px 14px;margin-top:10px;cursor:pointer;font-size:15px;color:#16324a;min-height:52px}.ee-res:hover{background:#fff7dd}.ee-res b{color:#12355b}.ee-res small{color:#55707f;display:block}@media(max-width:640px){body.ee-inside .ee-drawer{min-width:46px;min-height:52px;padding-inline:2px !important}.ee-fab{bottom:84px;padding:10px 16px}}' +
    '@media print{body.ee-inside{background:#fff !important}body.ee-inside .card,body.ee-inside table{box-shadow:none}}';
  document.head.appendChild(css);

  /* 2) New horizontal logo on the gate (old circular logo.png) */
  function fixLogo() {
    var img = document.querySelector('#gate img[src$="logo.png"]');
    if (img && !img.dataset.ee) {
      img.dataset.ee = '1';
      img.src = './assets/logo-horizontal.svg';
      img.style.width = '220px'; img.style.height = 'auto';
      img.style.padding = '10px 14px'; img.style.objectFit = 'contain';
    }
  }

  /* 3) Label numbered bottom-nav buttons 1..7 (mapping to verify inside) */
  /* v38 natural-path nav: ONLY a sibling set 1..7 in order, visible,
     inside a fixed/sticky bar at the bottom of the viewport, counts as
     the original navigation. Evaluation/rating buttons live in page
     flow (not a fixed bottom bar) and are never labelled or clicked.
     If no such set exists, nothing is guessed. */
  function realNavSet() {
    var els = document.querySelectorAll('button,a,[role="button"],div,span,li');
    var byParent = new Map();
    els.forEach(function (el) {
      if (el.closest && el.closest('#ee-hub,.ee-search-ov,#ee-prep-groups,#ee-lessons,#ee-coverage')) return;
      var t = (el.dataset && el.dataset.eeNum) || (el.textContent || '').trim();
      if (!/^[1-7]$/.test(t)) return;
      /* leaf-ish: no element children except our own icon/label spans */
      var kids = [].filter.call(el.children, function (c) {
        return !c.classList.contains('ee-nav-icon') && !c.classList.contains('ee-nav-label');
      });
      if (kids.length) return;
      var parent = el.parentElement;
      if (!parent) return;
      if (!byParent.has(parent)) byParent.set(parent, []);
      byParent.get(parent).push({ el: el, n: t });
    });
    /* v44: score EVERY candidate 1-7 set and keep the best, instead
       of the first found. A decoy numbered set elsewhere on the page
       (levels, ratings, cards) could win before, so our Noor label
       sat on an element that opened Guides while the original
       numbers themselves were correct. The original bar is the
       fixed/sticky one near the bottom, in nav/footer, made of
       real buttons/links. */
    var best = null, bestScore = -1;
    byParent.forEach(function (members, parent) {
      if (members.length !== 7) return;
      if (members.map(function (m) { return m.n; }).join('') !== '1234567') return;
      if (parent.closest && parent.closest('main,[role="dialog"],[aria-modal="true"],' +
          '[class*="eval"],[id*="eval"],[class*="rating"],[id*="rating"]')) return;
      var ctx = parent.parentElement;
      if (ctx) {
        var ctxText = (ctx.textContent || '').replace(/\s+/g, ' ').trim();
        if (ctxText.length < 300 && /تقييم|evaluation|rating|قيّم|قيم المنصة/i.test(ctxText)) return;
      }
      /* v46: a set we already labelled on the home page stays the
         original set even when a section view hides it */
      var labelled = members.every(function (m) {
        return m.el.dataset.eeNavReal === '1' && m.el.dataset.eeNum === m.n;
      });
      var r = parent.getBoundingClientRect();
      if (!labelled && !(r.height > 0 && r.width > 0)) return;
      var visible = members.every(function (m) {
        var b = m.el.getBoundingClientRect();
        return b.width >= 24 && b.height >= 24;
      });
      if (!visible && !labelled) return;
      var score = 0, node = parent;
      while (node && node !== document.body) {
        var pos = '';
        try { pos = getComputedStyle(node).position; } catch (e) {}
        if (pos === 'fixed' || pos === 'sticky') { score += 50; break; }
        node = node.parentElement;
      }
      if (r.bottom > window.innerHeight * 0.6) score += 40;
      if (parent.closest && parent.closest('nav,footer,[role="navigation"]')) score += 30;
      if (members.every(function (m) {
        return m.el.tagName === 'BUTTON' || m.el.tagName === 'A' ||
               m.el.getAttribute('role') === 'button';
      })) score += 20;
      if (r.height <= 140) score += 10;
      if (score > bestScore) { bestScore = score; best = members; }
    });
    return best || [];
  }
  /* v56 verified section routes. Root cause of "sections page opens
     most tiles wrong": a numbered tile only closed the overlay and
     outlined the original circle, revealing whatever page was
     underneath. Now a tile navigates by the section's REAL route,
     obtained only from verified sources, never guessed:
       (a) the href of the original numbered element itself, when it
           is a link;
       (b) the hash observed after the teacher's OWN press on the
           original circle (learned once, kept on his device);
       (c) Guides '#/tbooks', verified from the teacher's own
           screenshot inside Guides.
     No synthetic click on any original control is ever made. */
  var SEED_ROUTES = { '1': '#/tbooks' };
  function loadRoutes() {
    var r;
    try { r = JSON.parse(localStorage.getItem('ee:routes') || '{}') || {}; }
    catch (e) { return {}; }
    /* v59: purge poisoned learned routes. Before v59 a press on an
       original circle learned whatever hash was in the address bar
       afterwards — for a hashless section that was the PREVIOUS
       page's route, so one route ended up assigned to several
       sections and back/forward opened that previous page (often
       home/Guides) instead of the section itself. One real route
       belongs to one section: drop duplicates (Guides keeps its
       verified seed), empty and home hashes. */
    var seen = {}, clean = {}, dirty = false;
    Object.keys(r).forEach(function (n) {
      var h = r[n];
      if (!/^[1-7]$/.test(n) || !h || h === '#' || h === '#home') { dirty = true; return; }
      if (seen[h] && seen[h] !== n) {
        dirty = true;
        if (n === '1' && h === SEED_ROUTES['1']) { delete clean[seen[h]]; clean[n] = h; seen[h] = n; }
        return;
      }
      seen[h] = n; clean[n] = h;
    });
    if (dirty) {
      try { localStorage.setItem('ee:routes', JSON.stringify(clean)); } catch (e) {}
    }
    return clean;
  }
  function learnRoute() {
    /* v63 root fix: learned routes are abolished. A press followed
       quickly by another press taught the first section the second
       section's hash, so tiles/search/back opened a random wrong
       section. Purge every learned route; only the documented
       Guides seed below may ever be navigated to by us. Every
       other section is opened by the teacher's own press on the
       original circle, which he confirmed works. */
    try { localStorage.removeItem('ee:routes'); } catch (e) {}
  }
  window.eeLearnRoute = learnRoute;
  window.eeRouteFor = function (n) {
    learnRoute();
    return SEED_ROUTES[String(n)] || '';
  };
  function labelNav() {
    /* v52 restore: identify the platform's own numbered icons only.
       Never add spans, classes or styling to them: the original small
       circular numbers stay exactly as the platform renders them and
       keep working with the teacher's own tap. */
    var set = realNavSet();
    document.querySelectorAll('[data-ee-nav-real]').forEach(function (el) {
      el.classList.remove('ee-drawer', 'ee-active');
      el.querySelectorAll('.ee-nav-icon,.ee-nav-label').forEach(function (x) { x.remove(); });
    });
    set.forEach(function (m) {
      var el = m.el, t = m.n;
      el.dataset.eeNavReal = '1'; el.dataset.eeNum = t;
      el.setAttribute('aria-label', t + ' ' + (LABELS[+t - 1] || ''));
      /* v56: route read from the original element's own link */
      var href = el.getAttribute && el.getAttribute('href');
      if (href && href.charAt(0) === '#' && href.length > 1) learnRoute(t, href);
      if (!el.dataset.ee) {
        el.dataset.ee = '1';
        el.addEventListener('click', function () {
          markActive(t);
          /* v59: learn this section's real route from the teacher's
             own press on the original circle ONLY if the hash
             actually changed — an unchanged hash is the previous
             page's route, and learning it poisoned back/forward */
          var beforeHash = location.hash || '';
          [120, 450, 1000].forEach(function (ms) {
            setTimeout(function () {
              if ((location.hash || '') !== beforeHash) learnRoute(t, location.hash);
            }, ms);
          });
        });
      }
    });
  }

  /* 4) Broken internal PDF links -> dated in-preparation badge, no 404 */
  var checked = {};
  try { checked = JSON.parse(localStorage.getItem('ee:pdfcheck') || '{}'); } catch (e) {}
  function badgeBroken(a) {
    if (a.classList.contains('ee-coming')) return;
    a.classList.add('ee-coming');
    var b = document.createElement('span');
    b.className = 'ee-badge'; b.textContent = COMING;
    a.appendChild(b);
  }
  var guardQueued = false;
  function guardLinks() {
    /* v38 speed: PDF HEAD checks never compete with entry. They run
       once, in idle time, a few at a time, and results are cached. */
    if (guardQueued || document.getElementById('gate')) return;
    var pending = [];
    document.querySelectorAll('a[href$=".pdf"]').forEach(function (a) {
      var href = a.getAttribute('href');
      if (!href || /^https?:\/\//.test(href)) return;
      var c = checked[href];
      var fresh = c && typeof c === 'object' && (Date.now() - c.t < 7 * 864e5);
      if ((c === 0) || (c && c.v === 0)) badgeBroken(a);
      if (!fresh) pending.push({ a: a, href: href });
    });
    if (!pending.length) return;
    guardQueued = true;
    var idle = window.requestIdleCallback || function (fn) { return setTimeout(fn, 2500); };
    idle(function step() {
      pending.splice(0, 4).forEach(function (x) {
        var cx = checked[x.href];
        if (cx && typeof cx === 'object' && Date.now() - cx.t < 7 * 864e5) return;
        checked[x.href] = { v: 1, t: Date.now() };
        fetch(x.href, { method: 'HEAD' }).then(function (r) {
          checked[x.href] = { v: r.ok ? 1 : 0, t: Date.now() };
          if (!r.ok) badgeBroken(x.a);
          try { localStorage.setItem('ee:pdfcheck', JSON.stringify(checked)); } catch (e) {}
        }).catch(function () { /* offline: leave link as-is */ });
      });
      if (pending.length) idle(step); else guardQueued = false;
    }, { timeout: 6000 });
  }

  /* 5) Planner persistence: save table inputs/checkboxes locally by route.
        Generic and additive; never touches grade-recording data. */
  function planner() {
    var head = document.querySelector('main h1, main h2, h1');
    var key = 'ee:planner:' + location.hash + ':' +
      (head ? head.textContent.replace(/\s+/g, ' ').trim().slice(0, 60) : '');
    var fields = document.querySelectorAll('table input, table select');
    if (!fields.length) return;
    try {
      var saved = JSON.parse(localStorage.getItem(key) || '[]');
      fields.forEach(function (f, i) {
        if (saved[i] == null) return;
        if (f.type === 'checkbox') f.checked = !!saved[i];
        else if (!f.value) f.value = saved[i];
      });
    } catch (e) {}
    fields.forEach(function (f) {
      if (f.dataset.eeSave) return; f.dataset.eeSave = '1';
      f.addEventListener('change', function () {
        var vals = Array.prototype.map.call(
          document.querySelectorAll('table input, table select'),
          function (x) { return x.type === 'checkbox' ? x.checked : x.value; });
        try { localStorage.setItem(key, JSON.stringify(vals)); } catch (e) {}
      });
    });
  }

  /* 6) v5 interior decoration: desk-drawer nav, welcome band, tool icons.
        Activates only once the gate is removed; generic, guarded, additive. */
  /* v9 unified icons: one distinct icon + colour per section/tool,
     matching the drawers. Order matters: specific before generic. */
  var TOOL_ICONS = [
    [/noor|نور/i, '🌙', '#0e7c86'],
    [/record files|ملفات رصد|سجلات جاهزة/i, '🗂️', '#2e9e5b'],
    [/records|grades|رصد|درجات/i, '☰', '#7b4fa6'],
    [/preparation|تحضير|تحاضير|إعداد/i, '✎', '#e07b1f'],
    [/writing|كتابة/i, '✒️', '#2696dc'],
    [/students|student platform|منصة الطالب|طلاب/i, '🎓', '#c9930a'],
    [/guides|guide|أدلة|دليل/i, '📘', '#12355b'],
    [/planner|مخطط|توزيع/i, '📅', '#12355b'],
    [/listening|استماع/i, '🎧', '#0e7c86'],
    [/library|مكتبة/i, '📚', '#0e7c86'],
    [/sources|مصادر|روابط/i, '🔗', '#2696dc'],
    [/exam|اختبار|بنك|مراجعة/i, '🏆', '#c9930a'],
    [/print|طباعة/i, '🖨️', '#55707f'],
    [/home|رئيسية/i, '🏠', '#12355b']
  ];
  function decorate() {
    var inside = !document.getElementById('gate');
    document.body.classList.toggle('ee-inside', inside);
    if (!inside) return;
    var h1 = null, h1s = document.querySelectorAll('main h1');
    for (var hi = 0; hi < h1s.length; hi++)
      if (!h1s[hi].closest('#ee-mission-home,#ee-store-links,#ee-nav-tools')) { h1 = h1s[hi]; break; }
    /* v40 audit: the welcome band was re-created atop EVERY section
       (Records, Students, ...). Only decorate a home-like heading. */
    var h1t = h1 ? h1.textContent.replace(/\s+/g, ' ').trim() : '';
    var isSection = /guides|أدلة|library|مكتبة|sources|مصادر|noor|نور|preparation|تحضير|records|رصد|writing|كتابة|students|طالب|listening|استماع|planner|مخطط|exam|بنك/i.test(h1t);
    var isHomeHead = /أهلاً بك|welcome|easy english|منصة المعلمين|رسالة المنصة/i.test(h1t);
    if (h1 && isHomeHead && !isSection && !h1.closest('#ee-mission-home') && !h1.dataset.eeWelcome) {
      h1.dataset.eeWelcome = '1';
      var band = h1.closest('section,header,div');
      if (band && band !== document.body && band.children.length <= 8) {
        band.classList.add('ee-welcome');
        if (!band.querySelector('.ee-greet')) {
          var QUOTES=[
            ['«التعليم هو أقوى سلاح يمكنك استخدامه لتغيير العالم.»','Education is the most powerful weapon to change the world.'],
            ['«المعلم الجيد يلهم الأمل ويشعل الخيال ويغرس حب التعلم.»','A good teacher inspires hope and a love of learning.'],
            ['«كل طالب يستطيع أن يتعلم، فقط ليس في اليوم نفسه ولا بالطريقة نفسها.»','Every student can learn, just not on the same day or in the same way.'],
            ['«ازرع اليوم في طلابك ما تريد أن تحصده غداً.»','Plant today in your students what you wish to harvest tomorrow.']
          ];
          var q=QUOTES[new Date().getDate()%QUOTES.length];
          var g=document.createElement('div');
          g.innerHTML='<p class="ee-greet">🍎 أهلاً بك أستاذ ياسر · Welcome, Mr. Yasser</p>'
            +'<p class="ee-quote"></p><div class="ee-tools-row" aria-hidden="true">🖍️ 📓 ✏️ ⏰ 📚</div>';
          g.querySelector('.ee-quote').textContent=q[0];
          var sm=document.createElement('small');sm.textContent=q[1];g.querySelector('.ee-quote').appendChild(sm);
          band.insertBefore(g,band.firstChild);
        }
      }
    }
    document.querySelectorAll('a.card, .tool, .tile, article a, main a').forEach(function (el) {
      if (el.dataset.eeIcon || el.dataset.eeNavReal==='1') return;
      if (el.closest('[data-ee-icon]')) return; /* one icon per card, no nesting */
      var t = (el.textContent || '').replace(/\s+/g, ' ').trim();
      if (!t || t.length > 90) return;
      for (var i = 0; i < TOOL_ICONS.length; i++) {
        if (TOOL_ICONS[i][0].test(t)) {
          el.dataset.eeIcon = TOOL_ICONS[i][1];
          el.style.setProperty('--ee-c', TOOL_ICONS[i][2]);
          break;
        }
      }
    });
  }


  /* 7) v7: active drawer, in-platform search, back-to-top (inside only) */
  function markActive(n){try{sessionStorage.setItem('ee:drawer',n);}catch(e){}
    document.querySelectorAll('[data-ee-nav-real]').forEach(function(d){d.classList.toggle('ee-active',d.dataset.eeNum===String(n));});}
  var SECTIONS=[
    {n:'1',t:'Guides · أدلة المعلم',k:'guides teacher guide أدلة دليل المعلم مكتبة',c:'#12355b'},
    {n:'2',t:'Noor · منصة نور',k:'noor نور منصة نور دخول',c:'#0e7c86'},
    {n:'3',t:'Preparation · مكتبة التحاضير',k:'preparation تحضير تحاضير إعداد دروس مخطط وحدة',c:'#e07b1f'},
    {n:'4',t:'Records · رصد الدرجات',k:'records grades رصد درجات طلابي علامات',c:'#7b4fa6'},
    {n:'5',t:'Record Files · ملفات رصد جاهزة',k:'record files ملفات رصد جاهزة طباعة سجلات',c:'#2e9e5b'},
    {n:'6',t:'Writing · أنواع الكتابة',k:'writing كتابة أنواع الكتابة تعبير',c:'#2696dc'},
    {n:'7',t:'Students · منصة الطالب',k:'students student طلاب طالب منصة الطلاب',c:'#c9930a'},
    {n:'',t:'Listening · نصوص الاستماع',k:'listening استماع نصوص صوت',c:'#0e7c86'},
    {n:'',t:'Planner · مخطط الوحدة',k:'planner مخطط وحدة توزيع أسابيع',c:'#12355b'},
    {n:'',act:'store',t:'Activity Store · متجر الأنشطة',k:'activity store متجر أنشطة أوراق عمل worksheet short test reading writing quiz',c:'#0e7c86'},
    {n:'',act:'today',t:'لوحة اليوم · Today Board',k:'today board لوحة اليوم حصص درس اليوم',c:'#12355b'},
    {n:'',act:'lessons',t:'Interactive Lessons · الدروس التفاعلية',k:'interactive lessons دروس تفاعلية grade 8 unit',c:'#e07b1f'}
  ];
  function norm(x){return (x||'').toLowerCase().replace(/[ً-ٰٟ]/g,'').replace(/[إأآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').trim();}
  function searchVisible(el){if(!el||!el.getClientRects||!el.getClientRects().length)return false;
    for(var n=el;n&&n!==document.body;n=n.parentElement){var cs=null;
      try{cs=getComputedStyle(n);}catch(e){}
      if(cs&&(cs.display==='none'||cs.visibility==='hidden'))return false;}
    return true;}
  /* v39: never press a numbered element ourselves — simulations did
     not match the real decrypted page and tiles landed elsewhere.
     Guide the teacher to tap the original icon himself: that is the
     only guaranteed natural path. */
  function clickDrawer(n){
    /* v56: open directly by the section's verified real route */
    var route=window.eeRouteFor?window.eeRouteFor(n):'';
    if(route){window.__eeChosen=String(n);markActive(n);
      if(location.hash!==route)location.hash=route;
      else window.dispatchEvent(new HashChangeEvent('hashchange'));return true;}
    var sec=SECTIONS.filter(function(x){return x.n===String(n);})[0];
    var old=document.getElementById('ee-guide-note');if(old)old.remove();
    var note=document.createElement('div');note.id='ee-guide-note';note.setAttribute('role','status');
    note.style.cssText='position:fixed;top:14px;left:50%;transform:translateX(-50%);z-index:10005;background:#12355b;color:#fff;border:2px solid #f2b705;border-radius:16px;padding:14px 18px;font-weight:800;font-size:16px;box-shadow:0 14px 34px rgba(18,53,91,.4);max-width:min(92vw,560px);text-align:center;direction:rtl';
    note.innerHTML='اضغط أيقونة <b dir="ltr">'+n+(sec?' · '+sec.t.split('·')[0].trim():'')+'</b> من الأرقام الدائرية الأصلية لفتح القسم في مكانه الطبيعي <button type="button" style="margin-inline-start:10px;background:#f2b705;border:0;border-radius:999px;padding:6px 16px;font-weight:900;cursor:pointer">حاضر</button>';
    note.querySelector('button').onclick=function(){note.remove();};
    document.body.appendChild(note);
    setTimeout(function(){if(note.parentNode)note.remove();},25000);
    document.addEventListener('click',function h(e){
      if(e.target.closest&&e.target.closest('[data-ee-nav-real]')){note.remove();document.removeEventListener('click',h);}
    },true);
    var d=document.querySelector('[data-ee-nav-real][data-ee-num="'+n+'"]');
    if(d){d.scrollIntoView({behavior:'smooth',block:'nearest'});
      var oldOutline=d.style.outline;d.style.outline='4px solid #f2b705';
      setTimeout(function(){d.style.outline=oldOutline;},3500);}
    else window.scrollTo({top:0});
    return true;}
  function openSearch(){
    if(document.querySelector('.ee-search-ov'))return;
    var ov=document.createElement('div');ov.className='ee-search-ov';
    ov.innerHTML='<div class="ee-search-box" role="dialog" aria-label="بحث داخل منصة المعلمين"><h2>🔍 بحث المعلم · Teacher Search</h2><p>ابحث في الأقسام السبعة وعناوين وروابط الصفحة الحالية · Search sections and this page</p><input class="ee-search-in" type="search" placeholder="مثال: رصد، نور، تحضير، writing…" aria-label="بحث"><div class="ee-results"></div></div>';
    document.body.appendChild(ov);
    var inp=ov.querySelector('input'),box=ov.querySelector('.ee-results');
    function close(){ov.remove();document.removeEventListener('keydown',esc);}
    function esc(e){if(e.key==='Escape')close();}
    document.addEventListener('keydown',esc);
    ov.addEventListener('click',function(e){if(e.target===ov)close();});
    function pageItems(){
      var seen={},out=[];
      document.querySelectorAll('main a,main button,main h1,main h2,main h3').forEach(function(el){
        if(el.closest('.ee-search-ov,#ee-nav-tools,#ee-store-links,#ee-mission-home,#ee-lessons,#ee-coverage,#ee-prep-groups,#ee-chosen-note')||el.dataset.eeNavReal==='1'||!searchVisible(el))return;
        var t=(el.textContent||'').replace(/\s+/g,' ').trim();
        if(!t||t.length<3||t.length>90||seen[t])return;seen[t]=1;
        out.push({t:t,k:t,c:'#0e7c86',el:el,sub:'في هذه الصفحة · On this page'});
      });return out.slice(0,60);
    }
    function render(){
      var q=norm(inp.value),items=SECTIONS.map(function(x){return{t:x.t,k:x.t+' '+x.k,c:x.c,n:x.n,act:x.act,sub:x.n?('قسم '+x.n+' · Section '+x.n):'يفتح مباشرة · Opens directly'};}).concat(pageItems());
      var hits=q?items.filter(function(x){return norm(x.k).indexOf(q)>-1||q.split(/\s+/).every(function(w){return norm(x.k).indexOf(w)>-1;});}):items.slice(0,9);
      box.innerHTML=hits.length?'':'<p style="margin-top:14px">لا نتائج · No results</p>';
      hits.slice(0,24).forEach(function(x){
        var b=document.createElement('button');b.type='button';b.className='ee-res';b.style.setProperty('--ee-c',x.c);
        b.innerHTML='<span><b></b><small></small></span>';
        b.querySelector('b').textContent=x.t;b.querySelector('small').textContent=x.sub;
        b.onclick=function(){close();
          if(x.act==='store'||x.act==='today'){window.dispatchEvent(new CustomEvent('ee:open-frame',{detail:x.act}));return;}
          if(x.act==='lessons'){var lc=document.getElementById('ee-lessons');if(lc){lc.style.removeProperty('display');lc.scrollIntoView({behavior:'smooth',block:'start'});}return;}
          if(x.n&&clickDrawer(x.n))return;
          if(x.el){x.el.scrollIntoView({behavior:'smooth',block:'center'});}
          else if(x.n){/* drawer not on this page */}
          else{var q2=norm(x.t.split('·')[0]);var cand=[].slice.call(document.querySelectorAll('main a,main button')).filter(function(el){return norm(el.textContent).indexOf(q2)>-1;})[0];
            if(cand){cand.scrollIntoView({behavior:'smooth',block:'center'});}}};
        box.appendChild(b);
      });
    }
    inp.addEventListener('input',render);render();inp.focus();
  }
  window.eeOpenSearch=openSearch;
  function v7ui(){
    var inside=!document.getElementById('gate');
    var fab=document.querySelector('.ee-fab'),top=document.querySelector('.ee-top');
    if(!inside){if(fab)fab.remove();if(top)top.remove();return;}
    if(!fab){fab=document.createElement('button');fab.type='button';fab.className='ee-fab';
      fab.textContent='🔍 بحث · Search';fab.onclick=openSearch;document.body.appendChild(fab);}
    if(!top){top=document.createElement('button');top.type='button';top.className='ee-top';
      top.textContent='↑';top.setAttribute('aria-label','رجوع للأعلى');
      top.onclick=function(){window.scrollTo({top:0,behavior:'smooth'});};
      document.body.appendChild(top);
      window.addEventListener('scroll',function(){var t=document.querySelector('.ee-top');if(t)t.style.display=window.scrollY>600?'block':'none';},{passive:true});}
    document.querySelectorAll('[data-ee-nav-real]').forEach(function(d){
      if(d.getAttribute('aria-current')||d.classList.contains('active'))markActive(d.dataset.eeNum);});
  }
  document.addEventListener('keydown',function(e){
    if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'&&!document.getElementById('gate')){e.preventDefault();openSearch();}});


  /* 7) Interactive Lessons card (after login only) — v24: grades grouped
        in fours (1-4, 5-8, 9-12) to keep the home page organised. */
  function lessonsCard(){
    if(document.getElementById('gate')||document.getElementById('ee-lessons'))return;
    if(document.body.classList.contains('ee-mission-clean'))return; /* v70 */
    var main=document.querySelector('main')||document.body;
    var d=document.createElement('div');d.id='ee-lessons';
    d.style.cssText='max-width:1180px;margin:18px auto;padding:20px;background:linear-gradient(120deg,#12355b,#0e4a63);border-radius:22px;color:#fff;box-shadow:0 12px 30px rgba(18,53,91,.25)';
    var G=[['🌱','Grades 1–4','الصفوف 1 إلى 4','./lessons/grades-1-4/','قيد الإعداد'],
           ['🌿','Grades 5–8','الصفوف 5 إلى 8','./lessons/grades-5-8/','Grade 8 · Unit 4 + Unit 5 ▶'],
           ['🌳','Grades 9–12','الصفوف 9 إلى 12','./lessons/grades-9-12/','قيد الإعداد']];
    d.innerHTML='<h2 style="color:#fff;margin:0 0 6px">🎬 Interactive Lessons</h2>'
      +'<p style="margin:0 0 14px;color:#ffe9a8">دروس ويب خفيفة تفاعلية — كل أربع صفوف في أيقونة · الأصول الثقيلة محفوظة في الأرشيف</p>'
      +'<div style="display:flex;gap:12px;flex-wrap:wrap">'
      +G.map(function(g){return '<a href="'+g[3]+'" style="flex:1 1 200px;display:inline-flex;align-items:center;gap:14px;background:#fff;color:#12355b;font-weight:800;padding:16px 20px;border-radius:20px;text-decoration:none;border:3px solid #f2b705;min-height:76px"><span style="font-size:38px;line-height:1">'+g[0]+'</span><span style="font-size:19px;direction:ltr">'+g[1]+'<small style="display:block;color:#0e7c86;font-size:13px;margin-top:3px;direction:rtl;text-align:start">'+g[2]+' · '+g[4]+'</small></span></a>';}).join('')
      +'</div>';
    main.insertBefore(d,main.firstChild);
  }
  var runQueued=false,lastRun=0;
  function run() { lastRun=Date.now(); fixLogo(); labelNav(); guardLinks(); planner(); decorate(); v7ui(); lessonsCard(); }
  function scheduleRun(records){
    if(records&&records.every(function(r){return r.target.closest&&r.target.closest('#ee-hub,.ee-search-ov');}))return;
    if(runQueued)return;runQueued=true;
    var wait=Math.max(0,250-(Date.now()-lastRun));
    setTimeout(function(){requestAnimationFrame(function(){runQueued=false;run();});},wait);
  }
  new MutationObserver(scheduleRun).observe(document.body, { childList: true, subtree: true });
  run();
})();

/* v22 luxury desk finish — inside only (body.ee-inside); gate untouched.
   Warm wood-and-gold sheen, lifted tool cards, gold focus rings. */
(function () {
  'use strict';
  var css = document.createElement('style');
  css.id = 'ee-luxury';
  css.textContent =
    'body.ee-inside .card,body.ee-inside article,body.ee-inside .tool,body.ee-inside .tile' +
    '{transition:transform .25s ease,box-shadow .25s ease}' +
    '@media(hover:hover){body.ee-inside .card:hover,body.ee-inside article:hover,' +
    'body.ee-inside .tool:hover,body.ee-inside .tile:hover{transform:translateY(-4px);' +
    'box-shadow:0 20px 42px rgba(18,53,91,.20),0 4px 10px rgba(242,183,5,.18)}}' +
    'body.ee-inside .ee-welcome{box-shadow:0 20px 44px rgba(18,53,91,.30),' +
    'inset 0 0 0 2px rgba(242,183,5,.35),inset 0 -28px 44px rgba(242,183,5,.10)}' +
    'body.ee-inside a,body.ee-inside button{transition:transform .2s ease,box-shadow .2s ease,filter .2s ease}' +
    '@media(hover:hover){body.ee-inside a:hover,body.ee-inside button:hover{' +
    'transform:translateY(-2px);filter:brightness(1.04)}}' +
    'body.ee-inside :focus-visible{outline:3px solid #f2b705 !important;outline-offset:2px;border-radius:8px}' +
    'body.ee-inside ::selection{background:#f2b705;color:#12355b}' +
    'body.ee-inside{scrollbar-color:#b07d2b #fdf6e7;-webkit-tap-highlight-color:rgba(242,183,5,.20)}' +
    '@media(prefers-reduced-motion:no-preference){html{scroll-behavior:smooth}}' +
    '@media(prefers-reduced-motion:reduce){body.ee-inside .card,body.ee-inside article,' +
    'body.ee-inside .tool,body.ee-inside .tile,body.ee-inside a,body.ee-inside button{transition:none}}';
  document.head.appendChild(css);
  function lazy() {
    document.querySelectorAll('img:not([loading])').forEach(function (img) {
      if (img.getBoundingClientRect().top > innerHeight) img.loading = 'lazy';
      img.decoding = 'async';
    });
  }
  lazy();
  var fabCss = document.createElement('style');
  fabCss.textContent = '.ee-fab{display:none !important}';
  document.head.appendChild(fabCss);
  var tick = false;
  new MutationObserver(function () {
    if (tick) return; tick = true;
    requestAnimationFrame(function () { tick = false; lazy(); });
  }).observe(document.body, { childList: true, subtree: true });
})();

/* v67: two pages only — entry+welcome one page (gate/code untouched,
   greeting inside the code card), then the mission page IS home:
   mission card in front, original seven small circles untouched where
   the platform renders them, store/today+search quietly below. No
   separate welcome/home, icons page stays cancelled; Home/back
   return to the mission. */
(function () {
  'use strict';
  var QUOTES = ['«التعليم هو أقوى سلاح يمكنك استخدامه لتغيير العالم.»',
    '«المعلم الجيد يلهم الأمل ويشعل الخيال ويغرس حب التعلم.»',
    '«ازرع اليوم في طلابك ما تريد أن تحصده غداً.»'];
  function gateWelcome() {
    var gate = document.getElementById('gate');
    if (!gate || document.getElementById('ee-gate-welcome')) return;
    var title = gate.querySelector('#gateTitle');
    if (!title || !title.parentNode) return;
    var box = document.createElement('div');
    box.id = 'ee-gate-welcome';
    box.setAttribute('dir', 'rtl');
    box.style.cssText = 'background:linear-gradient(120deg,#12355b,#0e4a63 60%,#0e7c86);' +
      'border:5px solid #8a5a2b;border-radius:22px;padding:18px 20px;margin:0 0 18px;' +
      'color:#fff;text-align:center;box-shadow:0 12px 28px rgba(18,53,91,.28)';
    box.innerHTML = '<div style="font-size:34px" aria-hidden="true">🍎</div>' +
      '<p style="margin:4px 0 2px;font-size:clamp(22px,4vw,30px);font-weight:900;color:#fff">أهلاً بك، أستاذ ياسر</p>' +
      '<p dir="ltr" style="margin:0 0 8px;color:#ffe9a8;font-weight:700">Welcome, Mr. Yasser · Easy English Teachers Platform</p>' +
      '<p style="margin:0;font-size:15px;line-height:1.9;color:#fff">' +
      QUOTES[new Date().getDate() % 3] + '</p>';
    title.parentNode.insertBefore(box, title);
  }
  /* v69: the platform's own mission (with its seven small circles)
     IS home. The v67 injected mission card had no circles and sat
     back-to-back with the original, so it is gone: no second
     mission in the sequence or the nav stack. Store/today, search
     and back/home/forward keep working below the original. */
  var entered = false;
  function missionHome() {
    gateWelcome();
    if (document.getElementById('gate')) return;
    if (!document.body.classList.contains('ee-inside')) return;
    var stale = document.getElementById('ee-mission-home');
    if (stale) stale.remove();
    if (!entered) { entered = true; window.scrollTo({ top: 0 }); }
  }
  var tick = false;
  new MutationObserver(function () {
    if (tick) return; tick = true;
    requestAnimationFrame(function () { tick = false; missionHome(); });
  }).observe(document.body, { childList: true, subtree: true,
    attributes: true, attributeFilter: ['class'] });
  document.addEventListener('click', function () {
    [0, 150, 450].forEach(function (ms) { setTimeout(missionHome, ms); });
  }, true);
  window.addEventListener('hashchange', function () {
    setTimeout(missionHome, 60); setTimeout(missionHome, 350);
  });
  missionHome();
})();

/* v26 luxury teacher-desk design + navigation polish — inside only.
   Gate/decryption/exam bank untouched; sequence, search and sections intact.
   Warm wood, gold trim, chalkboard welcome, desk drawers, big touch targets. */
(function () {
  'use strict';
  var css = document.createElement('style');
  css.id = 'ee-luxury-v26';
  css.textContent =
    '@keyframes eeRise{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}' +
    '@keyframes eeGlow{0%,100%{box-shadow:0 18px 42px rgba(18,53,91,.30),inset 0 0 0 2px rgba(242,183,5,.35)}50%{box-shadow:0 22px 50px rgba(18,53,91,.38),inset 0 0 0 2px rgba(242,183,5,.6),0 0 26px rgba(242,183,5,.25)}}' +
    'body.ee-inside{background:linear-gradient(180deg,#f7e8c8 0,#fdf6e7 220px,#eef5f6 560px) !important;background-attachment:fixed}' +
    'body.ee-inside::before{content:"";position:fixed;inset:0 0 auto;height:10px;z-index:10000;background:linear-gradient(90deg,#8a5a2b,#f2b705,#0e7c86,#12355b,#f2b705,#8a5a2b);pointer-events:none}' +
    'body.ee-inside main{animation:eeRise .45s ease both;padding-bottom:110px}' +
    'body.ee-inside .ee-welcome{border:8px solid #8a5a2b;border-radius:30px;animation:eeGlow 5s ease-in-out infinite}' +
    'body.ee-inside .ee-greet{font-size:clamp(22px,3.4vw,32px);font-weight:900;margin:0 0 6px}' +
    'body.ee-inside .ee-quote{font-size:17px;line-height:1.9}body.ee-inside .ee-quote small{display:block;color:#ffe9a8;margin-top:4px}' +
    'body.ee-inside .ee-tools-row{font-size:26px;letter-spacing:8px;margin-top:12px}' +
    'body.ee-inside .card,body.ee-inside article,body.ee-inside .tool,body.ee-inside .tile{border-radius:24px;border:1px solid #e8dcc0;border-top:6px solid #f2b705;box-shadow:0 14px 32px rgba(90,58,20,.14);min-height:56px}' +
    '@media(hover:hover){body.ee-inside .card:hover,body.ee-inside article:hover,body.ee-inside .tool:hover,body.ee-inside .tile:hover{transform:translateY(-5px);box-shadow:0 24px 46px rgba(18,53,91,.22),0 6px 14px rgba(242,183,5,.22);border-top-color:#0e7c86}}' +
    'body.ee-inside .card:active,body.ee-inside .tool:active,body.ee-inside .tile:active,body.ee-inside button:active{transform:scale(.98)}' +
    'body.ee-inside [data-ee-icon]::before{width:58px;height:58px;font-size:28px;border-radius:18px 18px 18px 6px;border:2px solid #f2b705;box-shadow:0 10px 22px rgba(18,53,91,.28)}' +
    /* desk drawers: bigger, clearer active state */
    'body.ee-inside .ee-drawer{min-width:64px;min-height:62px;border-radius:16px 16px 8px 8px !important;border-top-width:6px !important;box-shadow:0 8px 20px rgba(90,58,20,.18);transition:transform .2s ease,box-shadow .2s ease,background .2s ease}' +
    'body.ee-inside .ee-drawer .ee-nav-label{font-size:11px}' +
    '@media(hover:hover){body.ee-inside .ee-drawer:hover{transform:translateY(-3px);box-shadow:0 14px 28px rgba(18,53,91,.24)}}' +
    'body.ee-inside .ee-drawer.ee-active{outline:3px solid #f2b705;outline-offset:2px}' +
    'body.ee-inside .ee-drawer.ee-active .ee-nav-label{color:#ffe9a8}' +
    '@media(max-width:640px){body.ee-inside .ee-drawer{min-width:48px;min-height:56px}body.ee-inside .ee-drawer .ee-nav-label{font-size:9px}}' +
    /* Interactive Lessons card */
    '#ee-lessons{border:3px solid #f2b705 !important;border-radius:28px !important;box-shadow:0 22px 48px rgba(18,53,91,.32) !important;animation:eeRise .5s ease both}' +
    '#ee-lessons a{transition:transform .2s ease,box-shadow .2s ease}' +
    '@media(hover:hover){#ee-lessons a:hover{transform:translateY(-4px);box-shadow:0 16px 32px rgba(0,0,0,.28)}}' +
    /* search + fabs */
    '.ee-fab{min-height:54px;font-size:16px;border-width:3px}' +
    '.ee-search-box{border-radius:28px;border-top:8px solid #f2b705;animation:eeRise .3s ease both}' +
    '.ee-res{min-height:56px;border-radius:18px}' +
    'body.ee-inside input,body.ee-inside select,body.ee-inside textarea{min-height:48px;font-size:16px}' +
    'body.ee-inside table{border-radius:22px;overflow:hidden}' +
    'body.ee-inside th{background:linear-gradient(120deg,#12355b,#0e4a63)}' +
    '@media(prefers-reduced-motion:reduce){body.ee-inside main,#ee-lessons,.ee-search-box{animation:none}body.ee-inside .ee-welcome{animation:none}}';
  document.head.appendChild(css);
  /* navigation: keep active drawer in view, announce current section */
  function navPolish(){
    document.querySelectorAll('[data-ee-nav-real]').forEach(function(d){
      var on=d.classList.contains('ee-active');
      if(on)d.setAttribute('aria-current','page');else d.removeAttribute('aria-current');
    });
  }
  var t=false;
  new MutationObserver(function(){if(t)return;t=true;requestAnimationFrame(function(){t=false;navPolish();});})
    .observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['class']});
  navPolish();
})();

/* v27 content-coverage gaps panel + broken-PDF click guard.
   Display only; gate/exam bank untouched. No invented content:
   states exactly what exists and what is in preparation. */
(function () {
  var css = document.createElement('style');
  css.textContent =
    '#ee-coverage{background:#fffdf6;border:2px solid #f2b705;border-radius:24px;padding:18px 20px;margin:16px 0;box-shadow:0 14px 32px rgba(18,53,91,.14);direction:rtl;text-align:right}' +
    '#ee-coverage h3{margin:0 0 10px;color:#12355b;font-size:20px}' +
    '#ee-coverage ul{margin:0;padding:0;list-style:none;display:grid;gap:8px}' +
    '#ee-coverage li{background:#fff;border:1px solid #eee3c2;border-radius:14px;padding:10px 14px;font-size:15px;line-height:1.7;color:#243447}' +
    '#ee-coverage b{color:#12355b}' +
    '#ee-coverage .ok{color:#1e7d46;font-weight:700}' +
    '#ee-coverage .soon{color:#b26a00;font-weight:700}' +
    'a.ee-coming{opacity:.75;cursor:not-allowed}';
  document.head.appendChild(css);

  /* broken internal PDFs: badge already added by guardLinks; now also
     stop the click so teachers never land on a 404 page */
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a.ee-coming');
    if (a) { e.preventDefault(); a.setAttribute('aria-disabled', 'true'); }
  }, true);

  function coverage() {
    if (document.getElementById('gate')) return;          /* gate untouched */
    if (!document.body.classList.contains('ee-inside')) return;
    if (document.body.classList.contains('ee-mission-clean')) return; /* v70 */
    if (document.getElementById('ee-coverage')) return;
    var anchor = document.getElementById('ee-lessons') ||
                 document.querySelector('.ee-welcome');
    if (!anchor || !anchor.parentNode) return;
    var box = document.createElement('section');
    box.id = 'ee-coverage';
    box.setAttribute('aria-label', 'حالة محتوى المنصة');
    box.innerHTML =
      '<h3>📌 حالة المحتوى · Content Coverage</h3><ul>' +
      '<li><b>✎ Preparation التحاضير:</b> <span class="ok">متاحة للصفوف 5–11</span> · الصف 12 <span class="soon">قيد الإعداد · بداية الفصل الثاني</span> · الصفوف 1–4 <span class="soon">قيد الإعداد</span></li>' +
      '<li><b>🎧 Listening الاستماع:</b> <span class="ok">متاح للصفوف 5–9 و12</span> · الصفان 10 و11 <span class="soon">قيد الإعداد · بداية الفصل الثاني</span></li>' +
      '<li><b>📘 Guides الأدلة:</b> <span class="ok">متاحة للصفوف 5–12</span></li>' +
      '<li><b>🎬 Interactive Lessons:</b> <span class="ok">Grade 8 — Unit 4 + Unit 5 كاملتان</span> · باقي الصفوف <span class="soon">قيد الإعداد</span></li>' +
      '<li>أي رابط ملف غير جاهز يظهر بوسم «قيد الإعداد» ولا يفتح صفحة خطأ.</li>' +
      '</ul>';
    anchor.parentNode.insertBefore(box, anchor.nextSibling);
  }
  var t = false;
  new MutationObserver(function () {
    if (t) return; t = true;
    requestAnimationFrame(function () { t = false; coverage(); });
  }).observe(document.body, { childList: true, subtree: true });
  coverage();
})();

/* v28 Grade 5 Term 1 protected lesson preparation (inside only).
   New unified-cover file replaces any older Grade 5 Term 1 preparation.
   Gate and exam bank untouched; platform stays closed as before. */
(function () {
  var URL = 'https://drive.google.com/file/d/1okadEXxFU5hm6rRcj-bseTlOYuDVFPPs/view?usp=drivesdk';
  function card() {
    if (document.getElementById('gate')) return;
    if (!document.body.classList.contains('ee-inside')) return;
    if (document.body.classList.contains('ee-mission-clean')) return; /* v70 */
    if (document.getElementById('ee-g5-prep')) return;
    var anchor = document.getElementById('ee-coverage') ||
                 document.getElementById('ee-lessons') ||
                 document.querySelector('.ee-welcome');
    if (!anchor || !anchor.parentNode) return;
    var box = document.createElement('section');
    box.id = 'ee-g5-prep';
    box.setAttribute('aria-label', 'Grade 5 Term 1 Lesson Preparation');
    box.style.cssText = 'background:linear-gradient(120deg,#fff7ed,#ffffff);border:2px solid #e07b1f;border-radius:24px;padding:18px 20px;margin:16px 0;box-shadow:0 14px 32px rgba(18,53,91,.14);direction:rtl;text-align:right';
    box.innerHTML =
      '<h3 style="margin:0 0 6px;color:#12355b;font-size:21px">✎ Preparation · التحضير</h3>' +
      '<p style="margin:0 0 12px;color:#43586b;font-size:15px;line-height:1.7">ملف التحضير الجديد المحمي بغلاف موحد ولون الصف البرتقالي — يحل محل أي تحضير قديم لصف خامس فصل أول. فتح وطباعة فقط.</p>' +
      '<a href="' + URL + '" target="_blank" rel="noopener" style="display:inline-flex;align-items:center;gap:10px;background:linear-gradient(135deg,#e07b1f,#c45f0e);color:#fff;font-weight:900;font-size:17px;padding:14px 22px;border-radius:18px;text-decoration:none;border:2px solid #f2b705;min-height:54px;direction:ltr">📘 Grade 5 · Term 1 Lesson Preparation <span style="font-size:13px;font-weight:700">107 pages · Protected PDF ⬇</span></a>';
    anchor.parentNode.insertBefore(box, anchor.nextSibling);
  }
  var t = false;
  new MutationObserver(function () {
    if (t) return; t = true;
    requestAnimationFrame(function () { t = false; card(); });
  }).observe(document.body, { childList: true, subtree: true });
  card();
})();

/* v29 preparation file lives INSIDE drawer 3 (Preparation) itself:
   - In Preparation view: Grade 5 Term 1 card is first in main;
     Interactive Lessons + coverage cards are hidden there.
   - Elsewhere: lessons/coverage show as before; prep card only on home. */
(function () {
  function activeDrawer() {
    var d = document.querySelector('[data-ee-nav-real].ee-active');
    if (d && d.dataset.eeNum) return d.dataset.eeNum;
    try { return sessionStorage.getItem('ee:drawer') || ''; } catch (e) { return ''; }
  }
  function sync() {
    if (document.getElementById('gate')) return;
    if (!document.body.classList.contains('ee-inside')) return;
    var main = document.querySelector('main') || document.body;
    var prep = document.getElementById('ee-g5-prep');
    var lessons = document.getElementById('ee-lessons');
    var coverage = document.getElementById('ee-coverage');
    var a = activeDrawer();
    if (a === '3') {
      if (lessons) lessons.style.display = 'none';
      if (coverage) coverage.style.display = 'none';
      if (prep) {
        prep.style.display = '';
        /* v32: groups box owns the top inside Preparation; moving the
           hidden prep card here too caused constant DOM churn that
           cancelled clicks on the Grade 5 file link */
        if (!document.getElementById('ee-prep-groups') &&
            (prep.parentNode !== main || main.firstChild !== prep)) {
          main.insertBefore(prep, main.firstChild);
        }
      }
    } else if (a) {
      /* v43: a numbered section (incl. 1 Guides) never gets home cards */
      if (lessons) lessons.style.setProperty('display','none','important');
      if (coverage) coverage.style.setProperty('display','none','important');
      if (prep) prep.style.display = 'none';
    } else if (document.body.classList.contains('ee-other-view') ||
               document.body.classList.contains('ee-prep-view') ||
               document.body.classList.contains('ee-mismatch')) {
      /* v45: do not fight the section view; home cards stay hidden */
      if (lessons) lessons.style.setProperty('display','none','important');
      if (coverage) coverage.style.setProperty('display','none','important');
      if (prep) prep.style.display = 'none';
    } else if (document.body.classList.contains('ee-mission-clean')) {
      /* v70: mission page shows mission + circles only */
      if (lessons) lessons.style.setProperty('display','none','important');
      if (coverage) coverage.style.setProperty('display','none','important');
      if (prep) prep.style.setProperty('display','none','important');
    } else {
      if (lessons) lessons.style.display = '';
      if (coverage) coverage.style.display = '';
      if (prep) prep.style.display = '';
    }
  }
  var t = false;
  new MutationObserver(function () {
    if (t) return; t = true;
    requestAnimationFrame(function () { t = false; sync(); });
  }).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] });
  document.addEventListener('click', function () { setTimeout(sync, 60); setTimeout(sync, 350); }, true);
  sync();
})();

/* v30 robust Preparation-view fix (inside only; gate/exam bank untouched).
   Root cause of v29 failure: view detection relied only on an .ee-active
   drawer / sessionStorage, so entering Preparation via a home card or the
   sequence tiles (or a re-rendered nav) was not detected, while the
   Interactive Lessons card is re-created at the top of EVERY view.
   v30 detects the view from several signals (section heading, drawer,
   click intent, hash), hides lessons/coverage with !important CSS that
   survives re-creation, and guarantees the Grade 5 card exists and is
   first inside Preparation. */
(function () {
  'use strict';
  var URL = 'https://drive.google.com/file/d/1okadEXxFU5hm6rRcj-bseTlOYuDVFPPs/view?usp=drivesdk';
  var css = document.createElement('style');
  css.id = 'ee-prep-view-css';
  css.textContent =
    'body.ee-prep-view #ee-lessons,body.ee-prep-view #ee-coverage{display:none !important}' +
    'body.ee-prep-view #ee-g5-prep{display:block !important}' +
    /* v40 audit: these home cards were re-created atop every section */
    'body.ee-other-view #ee-lessons,body.ee-other-view #ee-coverage,' +
    'body.ee-other-view .ee-greet,body.ee-other-view .ee-quote,body.ee-other-view .ee-tools-row,' +
    'body.ee-prep-view .ee-greet,body.ee-prep-view .ee-quote,body.ee-prep-view .ee-tools-row{display:none !important}' +
    /* v45: chosen section != page underneath (e.g. Preparation tile
       tapped while Teacher Library is still showing): hide the wrong
       section and home cards entirely, whatever their structure.
       Only our prep groups / chosen note stay visible. */
    'body.ee-mismatch #ee-lessons,body.ee-mismatch #ee-coverage,' +
    'body.ee-mismatch .ee-greet,body.ee-mismatch .ee-quote,body.ee-mismatch .ee-tools-row{display:none !important}' +

    '#ee-chosen-note{background:#fff;border:3px solid #f2b705;border-radius:24px;padding:26px 22px;margin:16px 0;text-align:center;direction:rtl;box-shadow:0 14px 32px rgba(18,53,91,.16)}' +
    '#ee-chosen-note h3{margin:0 0 8px;color:#12355b;font-size:24px}' +
    '#ee-chosen-note p{margin:0;color:#43586b;font-size:17px;line-height:1.9}';
  document.head.appendChild(css);

  var intent = ''; /* 'prep' | 'other' | 'home' from last navigation click */
  function norm(x){return (x||'').replace(/\s+/g,' ').trim().toLowerCase();}
  /* v44: one explicit classifier for the seven sections, ordered so
     sections never overlap: Record Files before Records, Noor before
     Guides/Library, Preparation (مكتبة التحاضير) before generic
     مكتبة, and Guides/Teacher Library only for section 1. */
  var SECTION_RE = [
    ['5', /record files|ملفات رصد|ملفات الرصد|سجلات جاهزة/],
    ['2', /\bnoor\b|منصة نور|نور/],
    ['3', /preparation|مكتبة التحاضير|التحاضير|التحضير/],
    ['4', /records|رصد الدرجات|الرصد|رصد/],
    ['6', /writing|أنواع الكتابة|الكتابة/],
    ['7', /students|student platform|منصة الطالب|الطلاب|طالب/],
    ['1', /guides|teacher guide|أدلة المعلم|الأدلة|أدلة|teacher library|مكتبة المعلم|library|مكتبة|sources and tools|المصادر والأدوات|مصادر/],
    ['x', /listening|الاستماع|planner|مخطط الوحدة|exam|بنك الامتحانات|بنك الاختبارات/]
  ];
  function sectionOf(t) {
    t = norm(t);
    if (!t) return '';
    for (var i = 0; i < SECTION_RE.length; i++)
      if (SECTION_RE[i][1].test(t)) return SECTION_RE[i][0];
    if (/listening|الاستماع|planner|مخطط الوحدة|exam|بنك الامتحانات/.test(t)) return 'x';
    return '';
  }
  var PREP_RE = SECTION_RE[2][1];
  var OTHER_RE = /guides|أدلة|teacher library|مكتبة المعلم|library|مكتبة|sources and tools|المصادر والأدوات|noor|منصة نور|records|رصد الدرجات|record files|ملفات رصد|writing|أنواع الكتابة|students|منصة الطالب|listening|الاستماع|planner|مخطط الوحدة|exam|بنك الامتحانات/;
  var HOME_RE = /أهلاً بك|welcome, mr|easy english teachers|منصة المعلمين الرئيسية/;
  function headVisible(el){if(!el.getClientRects||!el.getClientRects().length)return false;
    for(var n=el;n&&n!==document.body;n=n.parentElement){var cs=null;
      try{cs=getComputedStyle(n);}catch(e){}
      if(cs&&(cs.display==='none'||cs.visibility==='hidden'))return false;}
    return true;}

  function headingView() {
    /* v44: main h1 decides first, then h2; the ordered classifier
       keeps Noor (2) from ever reading as Guides/Library (1) */
    var sels = ['main h1', 'main h2'];
    for (var s = 0; s < sels.length; s++) {
      var heads = document.querySelectorAll(sels[s]);
      for (var i = 0; i < heads.length; i++) {
        var h = heads[i];
        if (h.closest('#ee-g5-prep,#ee-lessons,#ee-coverage,#ee-mission-home,.ee-search-ov,#ee-store-links,#ee-nav-tools') || !headVisible(h)) continue;
        var t = norm(h.textContent);
        if (!t) continue;
        var sec = sectionOf(t);
        if (sec === '3') return 'prep';
        if (sec) return 'other';
        if (HOME_RE.test(t)) return 'home';
        if (s === 0) return 'other'; /* unknown h1 is a section */
      }
    }
    return '';
  }
  function headingSection() {
    var sels = ['main h1', 'main h2'];
    for (var s = 0; s < sels.length; s++) {
      var heads = document.querySelectorAll(sels[s]);
      for (var i = 0; i < heads.length; i++) {
        var h = heads[i];
        if (h.closest('#ee-g5-prep,#ee-lessons,#ee-coverage,#ee-mission-home,.ee-search-ov,#ee-prep-groups,#ee-chosen-note,#ee-store-links,#ee-nav-tools') || !headVisible(h)) continue;
        var sec = sectionOf(h.textContent);
        if (sec && sec !== 'x') return sec;
        if (s === 0 && norm(h.textContent)) return '';
      }
    }
    return '';
  }
  var SECTION_NAMES = {'1':'1 · Guides أدلة المعلم','2':'2 · Noor منصة نور',
    '3':'3 · Preparation التحضير','4':'4 · Records رصد الدرجات',
    '5':'5 · Record Files ملفات رصد جاهزة','6':'6 · Writing أنواع الكتابة',
    '7':'7 · Students منصة الطالب'};
  function chosenNote(main, chosen) {
    var box = document.getElementById('ee-chosen-note');
    if (!chosen) { if (box) box.remove(); return; }
    if (!box) { box = document.createElement('section'); box.id = 'ee-chosen-note'; }
    box.innerHTML = '<h3>' + (SECTION_NAMES[chosen] || chosen) + '</h3>' +
      '<p>اضغط أيقونة <b dir="ltr">' + (SECTION_NAMES[chosen] || chosen) +
      '</b> من الأرقام الدائرية الأصلية لفتح القسم في مكانه الطبيعي.</p>';
    if (box.parentNode !== main) main.insertBefore(box, main.firstChild);
  }
  function drawerView() {
    var d = document.querySelector('[data-ee-nav-real].ee-active');
    if (d && d.dataset.eeNum) return d.dataset.eeNum === '3' ? 'prep' : 'other';
    return '';
  }
  function hashView() {
    var h = norm(location.hash);
    if (/prep|تحضير/.test(h)) return 'prep';
    return '';
  }
  function resolveView() {
    return headingView() || intent || hashView() || drawerView() || '';
  }

  function ensurePrepCard(main) {
    var box = document.getElementById('ee-g5-prep');
    if (box) return box;
    box = document.createElement('section');
    box.id = 'ee-g5-prep';
    box.setAttribute('aria-label', 'Grade 5 Term 1 Lesson Preparation');
    box.style.cssText = 'background:linear-gradient(120deg,#fff7ed,#ffffff);border:2px solid #e07b1f;border-radius:24px;padding:18px 20px;margin:16px 0;box-shadow:0 14px 32px rgba(18,53,91,.14);direction:rtl;text-align:right';
    box.innerHTML =
      '<h3 style="margin:0 0 6px;color:#12355b;font-size:21px">✎ Preparation · التحضير</h3>' +
      '<p style="margin:0 0 12px;color:#43586b;font-size:15px;line-height:1.7">ملف التحضير الجديد المحمي بغلاف موحد ولون الصف البرتقالي — يحل محل أي تحضير قديم لصف خامس فصل أول. فتح وطباعة فقط.</p>' +
      '<a href="' + URL + '" target="_blank" rel="noopener" style="display:inline-flex;align-items:center;gap:10px;background:linear-gradient(135deg,#e07b1f,#c45f0e);color:#fff;font-weight:900;font-size:17px;padding:14px 22px;border-radius:18px;text-decoration:none;border:2px solid #f2b705;min-height:54px;direction:ltr">📘 Grade 5 · Term 1 Lesson Preparation <span style="font-size:13px;font-weight:700">107 pages · Protected PDF ⬇</span></a>';
    main.insertBefore(box, main.firstChild);
    return box;
  }

  var applying = false;
  function sync() {
    if (applying) return;
    if (document.getElementById('gate') || !document.body.classList.contains('ee-inside')) {
      document.body.classList.remove('ee-prep-view');
      return;
    }
    applying = true;
    try {
      var main = document.querySelector('main') || document.body;
      var view = resolveView();
      var prep = ensurePrepCard(main);
      var lessons = document.getElementById('ee-lessons');
      var coverage = document.getElementById('ee-coverage');
      document.body.classList.toggle('ee-other-view', view === 'other');
      if (view === 'prep') {
        document.body.classList.add('ee-prep-view');
        if (lessons) lessons.style.setProperty('display', 'none', 'important');
        if (coverage) coverage.style.setProperty('display', 'none', 'important');
        prep.style.removeProperty('display');
        if (!document.getElementById('ee-prep-groups') &&
            (prep.parentNode !== main || main.firstChild !== prep)) {
          main.insertBefore(prep, main.firstChild);
        }
      } else if (view === 'other') {
        document.body.classList.remove('ee-prep-view');
        if (lessons) lessons.style.setProperty('display', 'none', 'important');
        if (coverage) coverage.style.setProperty('display', 'none', 'important');
        prep.style.display = 'none';
      } else if (document.body.classList.contains('ee-mission-clean')) {
        /* v70: mission page shows mission + circles only */
        document.body.classList.remove('ee-prep-view');
        if (lessons) lessons.style.setProperty('display', 'none', 'important');
        if (coverage) coverage.style.setProperty('display', 'none', 'important');
        prep.style.setProperty('display', 'none', 'important');
      } else {
        document.body.classList.remove('ee-prep-view');
        if (lessons) lessons.style.removeProperty('display');
        if (coverage) coverage.style.removeProperty('display');
        prep.style.display = '';
      }
      /* v45 mismatch guard */
      var chosen = window.__eeChosen || '';
      var hsec = headingSection();
      if (chosen && hsec === chosen) { window.__eeChosen = ''; chosen = ''; }
      /* v49: only a KNOWN different section counts as mismatch.
         An unknown heading must never hide the section's own
         content — that made whole sections look empty. */
      var mismatch = false; /* v63: never hide the page under a stale chosen section */
      if (chosen && !hsec) { window.__eeChosen = ''; chosen = ''; }
      document.body.classList.toggle('ee-mismatch', mismatch);
      chosenNote(main, mismatch && chosen !== '3' ? chosen : '');
      if (mismatch && chosen === '3') {
        document.body.classList.add('ee-prep-view');
        if (lessons) lessons.style.setProperty('display', 'none', 'important');
        if (coverage) coverage.style.setProperty('display', 'none', 'important');
      }
    } finally { applying = false; }
  }

  document.addEventListener('click', function (e) {
    var el = e.target.closest && e.target.closest('button,a,[data-ee-go]');
    if (el && !el.closest('#ee-g5-prep,#ee-lessons,#ee-coverage,.ee-search-ov')) {
      var go = el.getAttribute && el.getAttribute('data-ee-go');
      if (el.id === 'ee-back-btn') window.__eeChosen = '';
      if (el.classList && el.dataset.eeNavReal==='1' && el.dataset.eeNum)
        window.__eeChosen = el.dataset.eeNum;
      if (go) intent = (go === '3') ? 'prep' : 'other';
      else if (el.classList && el.dataset.eeNavReal==='1' && el.dataset.eeNum) {
        intent = (el.dataset.eeNum === '3') ? 'prep' : 'other';
      } else if (el.id === 'ee-back-btn') intent = 'home';
      /* v63: no intent guessed from arbitrary button text */
    }
    [0, 80, 300, 800].forEach(function (ms) { setTimeout(sync, ms); });
  }, true);
  window.addEventListener('hashchange', function () { setTimeout(sync, 60); setTimeout(sync, 350); });

  var t = false;
  new MutationObserver(function () {
    if (t) return; t = true;
    requestAnimationFrame(function () { t = false; sync(); });
  }).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] });
  sync();
})();

/* v32: all three groups CLOSED on entering Preparation (no default
   open); DOM churn removed so the Grade 5 link click activates.
   v31 Preparation divided into three grade-group icons (inside only;
   gate/exam bank untouched): Grades 1-4 / 5-8 / 9-12, each opens its
   grades with Term 1 / Term 2. Grade 5 Term 1 protected file lives
   inside Grades 5-8; not-ready terms show in-preparation, no dead links.
   Interactive Lessons stay hidden inside Preparation (v30 rule kept). */
(function () {
  'use strict';
  var G5_URL = 'https://drive.google.com/file/d/1okadEXxFU5hm6rRcj-bseTlOYuDVFPPs/view?usp=drivesdk';
  var css = document.createElement('style');
  css.id = 'ee-prep-groups-css';
  css.textContent =
    '#ee-prep-groups{display:none}' +
    'body.ee-prep-view #ee-prep-groups{display:block !important}' +
    'body.ee-prep-view #ee-g5-prep{display:none !important}' +
    '#ee-prep-groups{background:linear-gradient(120deg,#fff7ed,#ffffff);border:2px solid #e07b1f;border-radius:24px;padding:18px 20px;margin:16px 0;box-shadow:0 14px 32px rgba(18,53,91,.14);direction:rtl;text-align:right}' +
    '#ee-prep-groups h3{margin:0 0 6px;color:#12355b;font-size:21px}' +
    '#ee-prep-groups .ee-pg-note{margin:0 0 14px;color:#43586b;font-size:15px;line-height:1.7}' +
    '.ee-pg-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}' +
    '@media(max-width:640px){.ee-pg-grid{grid-template-columns:1fr}}' +
    '.ee-pg-btn{display:flex;flex-direction:column;align-items:center;gap:4px;padding:18px 10px;border-radius:20px;border:2px solid var(--ee-c,#0e7c86);background:#fff;color:#12355b;cursor:pointer;font-family:inherit;min-height:104px;box-shadow:0 8px 20px rgba(18,53,91,.10)}' +
    '.ee-pg-btn .ee-pg-ic{font-size:34px;line-height:1}' +
    '.ee-pg-btn b{font-size:18px;direction:ltr}' +
    '.ee-pg-btn small{font-size:13px;color:#55707f;font-weight:700}' +
    '.ee-pg-btn[aria-expanded="true"]{background:linear-gradient(160deg,#12355b,#0e4a63);color:#fff;border-color:#f2b705}' +
    '.ee-pg-btn[aria-expanded="true"] small{color:#ffd84d}' +
    '.ee-pg-panel{margin-top:14px;background:#fff;border:1px solid #eee3c2;border-radius:18px;padding:14px 16px}' +
    '.ee-pg-panel[hidden]{display:none !important}' +
    '.ee-pg-panel h4{margin:0 0 10px;color:#12355b;font-size:17px;direction:ltr;text-align:left}' +
    '.ee-pg-row{display:flex;flex-wrap:wrap;align-items:center;gap:8px;padding:9px 0;border-top:1px solid #eef3f5}' +
    '.ee-pg-row:first-of-type{border-top:0}' +
    '.ee-pg-grade{font-weight:900;color:#12355b;min-width:86px;direction:ltr;text-align:left}' +
    '.ee-pg-chip{display:inline-flex;align-items:center;gap:6px;border-radius:999px;padding:8px 14px;font-size:14px;font-weight:800;min-height:40px}' +
    'a.ee-pg-chip{background:linear-gradient(135deg,#e07b1f,#c45f0e);color:#fff !important;text-decoration:none;border:2px solid #f2b705;direction:ltr;cursor:pointer;pointer-events:auto !important;position:relative;z-index:2}' +
    '.ee-pg-soon{background:#f4f6f7;color:#8a6d1a;border:1.5px dashed #d9c27a;cursor:not-allowed}';
  document.head.appendChild(css);

  var GROUPS = [
    { id: '1-4', icon: '🌱', color: '#2e9e5b', grades: [1, 2, 3, 4] },
    { id: '5-8', icon: '⛵', color: '#e07b1f', grades: [5, 6, 7, 8] },
    { id: '9-12', icon: '🏆', color: '#12355b', grades: [9, 10, 11, 12] }
  ];

  /* v56: protected preparation files, Grades 5-8 both terms,
     hosted on Drive (anyone-with-link, view/download only) so the
     platform stays light. Grade 5 Term 1 was already published. */
  var PREP_FILES = {
    '5-1': [G5_URL, 107],
    '5-2': ['https://drive.google.com/file/d/1GGdudhlk-RD_QegLNJ4My0fCW7By3u8R/view?usp=drivesdk', 100],
    '6-1': ['https://drive.google.com/file/d/1kaX6PGB0kXNh8w5suhgZe5R8Hfx9k5Zn/view?usp=drivesdk', 89],
    '6-2': ['https://drive.google.com/file/d/1fTn46wxAYxINozJ6jDpaYcS25ROFWVLz/view?usp=drivesdk', 83],
    '7-1': ['https://drive.google.com/file/d/1t-hFAJc0iq7HOuBIPP7AtpwZ3h4THnq9/view?usp=drivesdk', 90],
    '7-2': ['https://drive.google.com/file/d/1HRGVv8wIj3WzTsvBJg7vOg-EVK4ER8_I/view?usp=drivesdk', 86],
    '8-1': ['https://drive.google.com/file/d/1enmDpiMTZ1PaSD-Aqv6-3GQJ-ORxvNvP/view?usp=drivesdk', 89],
    '8-2': ['https://drive.google.com/file/d/1Q8FyRw6Ld6VXGbUh26ZhJ3E_WlCbrlpI/view?usp=drivesdk', 84]
  };
  function chip(grade, term) {
    var f = PREP_FILES[grade + '-' + term];
    if (f) {
      return '<a class="ee-pg-chip" href="' + f[0] + '" target="_blank" rel="noopener">' +
        '📘 Grade ' + grade + ' · Term ' + term + ' — ' + f[1] + ' pages · Protected PDF ⬇</a>';
    }
    return '<span class="ee-pg-chip ee-pg-soon" aria-disabled="true">Term ' + term +
      ' · الملف المحمي قيد الإعداد</span>';
  }
  function panel(g) {
    var rows = g.grades.map(function (gr) {
      return '<div class="ee-pg-row"><span class="ee-pg-grade">Grade ' + gr + '</span>' +
        chip(gr, 1) + chip(gr, 2) + '</div>';
    }).join('');
    return '<div class="ee-pg-panel" id="ee-pg-panel-' + g.id + '" hidden>' +
      '<h4>Grades ' + g.id.replace('-', '–') + ' · Lesson Preparation</h4>' + rows + '</div>';
  }
  function build() {
    var box = document.createElement('section');
    box.id = 'ee-prep-groups';
    box.setAttribute('aria-label', 'Preparation grade groups');
    box.innerHTML =
      '<h3>✎ Preparation · التحضير</h3>' +
      '<p class="ee-pg-note">اختر مجموعة الصفوف لعرض تحاضيرها. الملفات الجديدة محمية بغلاف موحد ولون لكل صف — فتح وطباعة فقط، وتحل محل التحاضير القديمة.</p>' +
      '<div class="ee-pg-grid">' + GROUPS.map(function (g) {
        return '<button type="button" class="ee-pg-btn" data-ee-pg="' + g.id + '" aria-expanded="false" ' +
          'aria-controls="ee-pg-panel-' + g.id + '" style="--ee-c:' + g.color + '">' +
          '<span class="ee-pg-ic">' + g.icon + '</span><b>Grades ' + g.id.replace('-', '–') + '</b>' +
          '<small>الصفوف ' + g.grades[0] + '–' + g.grades[3] + '</small></button>';
      }).join('') + '</div>' +
      GROUPS.map(panel).join('');
    box.addEventListener('click', function (e) {
      var btn = e.target.closest && e.target.closest('.ee-pg-btn');
      if (!btn) return;
      var id = btn.getAttribute('data-ee-pg');
      var open = btn.getAttribute('aria-expanded') === 'true';
      box.querySelectorAll('.ee-pg-btn').forEach(function (b) {
        b.setAttribute('aria-expanded', 'false');
      });
      box.querySelectorAll('.ee-pg-panel').forEach(function (p) { p.hidden = true; });
      if (!open) {
        btn.setAttribute('aria-expanded', 'true');
        var p = box.querySelector('#ee-pg-panel-' + id);
        if (p) p.hidden = false;
      }
    });
    /* v32: all groups start closed; contents show only after a tap */
    return box;
  }

  var applying = false;
  var wasInPrep = false;
  function closeAll(box) {
    box.querySelectorAll('.ee-pg-btn').forEach(function (b) {
      b.setAttribute('aria-expanded', 'false');
    });
    box.querySelectorAll('.ee-pg-panel').forEach(function (p) { p.hidden = true; });
  }
  function sync() {
    if (applying) return;
    if (document.getElementById('gate') || !document.body.classList.contains('ee-inside')) { wasInPrep = false; return; }
    if (!document.body.classList.contains('ee-prep-view')) { wasInPrep = false; return; }
    applying = true;
    try {
      var main = document.querySelector('main') || document.body;
      var box = document.getElementById('ee-prep-groups') || build();
      /* v32: entering Preparation always starts with all groups closed */
      if (!wasInPrep) closeAll(box);
      wasInPrep = true;
      /* v32: insert once only; never re-insert for position, so a tap
         on the Grade 5 link is never cancelled by DOM churn */
      if (box.parentNode !== main) {
        main.insertBefore(box, main.firstChild);
      }
      var lessons = document.getElementById('ee-lessons');
      if (lessons) lessons.style.setProperty('display', 'none', 'important');
    } finally { applying = false; }
  }
  document.addEventListener('click', function () {
    [0, 120, 350, 900].forEach(function (ms) { setTimeout(sync, ms); });
  }, true);
  var t = false;
  new MutationObserver(function () {
    if (t) return; t = true;
    requestAnimationFrame(function () { t = false; sync(); });
  }).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] });
  sync();
})();

/* v62: back no longer goes dead after a quick press or a reload
   (leaving page recorded at press time; stack kept for the tab
   session), plus an always-on Home button and a you-are-here
   chip so navigation is as easy as the student platform.
   v55: back/forward walk the platform's own visited-page stack
   one step at a time (browser history alone sometimes jumped
   straight home because section changes replace history entries).
   v54: smooth navigation motion — press/hover feedback, gentle
   toolbar/card/frame entrances and a short page transition.
   v53: Activity Store / Today Board card clearly at the top of the
   home page, plus simple in-flow back / forward / search buttons.
   No fixed top/bottom bars: the platform's own icons and small
   circular numbers are left exactly as they were.
   v52 cause fixed: the card was gated on body view classes, and an
   unknown home heading classified the home page as "other", so the
   card never appeared. Home is now recognised by its welcome/greet
   block or by the absence of a known section heading. */
(function () {
  'use strict';
  function hubUrl(view) {
    var path = location.pathname, base;
    if (/\/$/.test(path)) base = path;
    else if (/\.[^\/]+$/.test(path)) base = path.replace(/[^\/]*$/, '');
    else base = path + '/';
    return location.origin + base + 'hub/?view=' + view;
  }
  var FRAMES = {
    store: ['Activity Store · متجر الأنشطة', hubUrl('store')],
    today: ['لوحة اليوم · Today Board', hubUrl('today')]
  };

  /* v59: back STILL jumped home on the teacher's own entry, so the
     v58 identity/stack had deeper flaws, all fixed here:
       (a) pageIdentity read the FIRST h1/h2 in DOM order and any
           .ee-welcome/.ee-greet anywhere in main — hidden sections
           and a hidden home band therefore classified every page
           as the same page (often "home"), so intermediate visits
           were never recorded and every stack entry opened home.
           Identity now comes only from VISIBLE headings/bands.
       (b) navCommit seeded a synthetic "home" entry before the
           first section even when home was never visited (entry
           goes welcome -> mission -> home), so
           back from that section landed home by construction.
           No synthetic entry any more: back is disabled on the
           first truly visited page.
       (c) navCommit collapsed a revisit: arriving at the page
           equal to stack[idx-1] moved idx back instead of pushing,
           so home -> A -> B -> A left idx on A with home before
           it, and back jumped home instead of returning to B.
           Every fresh visit now pushes; only our own back/forward
           (or browser popstate) arrival moves the index.
       (d) recording was blocked forever while body.ee-mismatch
           was set, and a transient home render while a section
           loads could be committed as a real home visit between
           two sections. Recording no longer blocks on mismatch
           (hidden headings are simply not visible), and after
           the teacher presses a section circle/tile only that
           section's identity is committed for a few seconds.
       (e) learned routes could be poisoned by an unchanged hash
           (see loadRoutes/labelNav); a recorded hash is trusted
           only when it belongs to that section.
     Back/forward move exactly one entry and open it by its
     verified route; with no verified route they guide to the
     original circle instead of opening the wrong place. No
     synthetic click is ever made. */
  var NAV_SECTION_RE = [
    ['5', /record files|ملفات رصد|ملفات الرصد|سجلات جاهزة/],
    ['2', /\bnoor\b|منصة نور|نور/],
    ['3', /preparation|مكتبة التحاضير|التحاضير|التحضير/],
    ['4', /records|رصد الدرجات|الرصد|رصد/],
    ['6', /writing|أنواع الكتابة|الكتابة/],
    ['7', /students|student platform|منصة الطالب|الطلاب|طالب/],
    ['1', /guides|teacher guide|أدلة المعلم|الأدلة|أدلة|teacher library|مكتبة المعلم|library|مكتبة|sources and tools|المصادر والأدوات|مصادر/],
    ['x', /listening|الاستماع|planner|مخطط الوحدة|exam|بنك الامتحانات|بنك الاختبارات/]
  ];
  var NAV_HOME_RE = /أهلاً بك|welcome, mr|easy english|منصة المعلمين|رسالة المنصة/;
  var NAV_OURS = '#ee-mission-home,#ee-store-links,#ee-lessons,#ee-coverage,#ee-g5-prep,' +
    '#ee-prep-groups,#ee-chosen-note,#ee-nav-tools,.ee-search-ov';
  function navNorm(x) { return (x || '').replace(/\s+/g, ' ').trim().toLowerCase(); }
  function navSectionOf(t) {
    t = navNorm(t);
    if (!t) return '';
    for (var i = 0; i < NAV_SECTION_RE.length; i++)
      if (NAV_SECTION_RE[i][1].test(t)) return NAV_SECTION_RE[i][0];
    return '';
  }
  function navVisible(el) {
    if (!el || !el.getClientRects || !el.getClientRects().length) return false;
    var node = el;
    while (node && node !== document.body) {
      var cs = null;
      try { cs = getComputedStyle(node); } catch (e) {}
      if (cs && (cs.display === 'none' || cs.visibility === 'hidden')) return false;
      node = node.parentElement;
    }
    return true;
  }
  function pageIdentity() {
    var main = document.querySelector('main');
    if (!main) return null;
    var hash = location.hash || '';
    var sec = '', title = '', home = false;
    /* v59: only a VISIBLE welcome/greet band means home; a hidden
       home band kept in the DOM must not label every section home */
    var bands = main.querySelectorAll('.ee-welcome,.ee-greet');
    for (var b = 0; b < bands.length; b++)
      if (navVisible(bands[b]) && !bands[b].closest('#ee-mission-home')) { home = true; break; }
    var mission = document.getElementById('ee-mission-home');
    if (mission && navVisible(mission)) home = true;
    /* v59: only VISIBLE headings decide, h1 first. A visible h1 is
       the page title: classified section, home, or an unknown page.
       With no visible h1, scan visible h2s for a section heading. */
    var h1s = main.querySelectorAll('h1');
    for (var i = 0; i < h1s.length; i++) {
      if (h1s[i].closest(NAV_OURS) || !navVisible(h1s[i])) continue;
      var t1 = navNorm(h1s[i].textContent);
      if (!t1) continue;
      sec = navSectionOf(t1);
      if (NAV_HOME_RE.test(t1)) home = true;
      title = t1.slice(0, 80);
      break;
    }
    if (!title) {
      var h2s = main.querySelectorAll('h2');
      for (var j = 0; j < h2s.length; j++) {
        if (h2s[j].closest(NAV_OURS) || !navVisible(h2s[j])) continue;
        var t2 = navNorm(h2s[j].textContent);
        if (!t2) continue;
        if (!title) title = t2.slice(0, 80);
        var s2 = navSectionOf(t2);
        if (s2) { sec = s2; title = t2.slice(0, 80); break; }
        if (NAV_HOME_RE.test(t2)) home = true;
      }
    }
    if (home && !sec) sec = 'home';
    /* v59: trust the address-bar hash as this page's route only
       when it belongs to this section (or the page is home/an
       unknown page); a leftover hash from the previous page must
       never be recorded as this section's route */
    var trustedHash = hash;
    if (/^[1-7]$/.test(sec) && hash && hash !== '#home') {
      var own = window.eeRouteFor ? window.eeRouteFor(sec) : '';
      if (own && hash.indexOf(own) !== 0) trustedHash = '';
      else if (!own) {
        var other = false;
        for (var n = 1; n <= 7; n++) {
          if (String(n) === sec) continue;
          var r = window.eeRouteFor ? window.eeRouteFor(String(n)) : '';
          if (r && hash.indexOf(r) === 0) { other = true; break; }
        }
        if (other) trustedHash = '';
      }
    }
    /* v71: home is one page — the cleaned mission. A leftover
       hash must not record the old page as a second home. */
    var key = sec === 'home' ? '|home' :
      trustedHash + '|' + (sec || ('page:' + title));
    return { k: key, h: trustedHash, s: sec, t: title };
  }
  var navStack = [], navIdx = -1, navTimer = null, navPending = '';
  var navGoingUntil = 0, navTargetKey = '';
  var navIntentSec = '', navIntentUntil = 0, navPopUntil = 0;
  var navPendingGo = null, navGuidedIdx = -1;
  /* v62: the visited stack survives a reload/re-entry in the same
     tab session, so back does not suddenly go dead mid-journey */
  try {
    var savedNav = JSON.parse(sessionStorage.getItem('ee:nav69') || 'null');
    if (savedNav && Array.isArray(savedNav.s) && savedNav.s.length &&
        savedNav.s.every(function (e) { return e && e.k; })) {
      navStack = savedNav.s.slice(-60).map(function (e) {
        return e.s === 'home' ? { k: '|home', h: '', s: 'home', t: e.t } : e;
      });
      navIdx = Math.min(Math.max(savedNav.i | 0, 0), navStack.length - 1);
    }
  } catch (e) {}
  var NAV_NAMES = { home: '🏠 الرسالة · الرئيسية', '1': '1 · Guides · الأدلة',
    '2': '2 · Noor · نور', '3': '3 · Preparation · التحضير',
    '4': '4 · Records · الرصد', '5': '5 · Record Files · ملفات الرصد',
    '6': '6 · Writing · الكتابة', '7': '7 · Students · الطلاب' };
  function navSave() {
    try {
      sessionStorage.setItem('ee:nav69',
        JSON.stringify({ s: navStack, i: navIdx }));
    } catch (e) {}
  }
  function navButtons() {
    navSave();
    var chip = document.getElementById('ee-nav-here');
    if (chip) {
      var cur = navStack[navIdx];
      var label = cur ? (NAV_NAMES[cur.s] || cur.t || 'المنصة') : 'المنصة';
      var text = '📍 أنت هنا: ' + label;
      if (chip.textContent !== text) chip.textContent = text;
    }
    document.querySelectorAll('[data-ee-tool="back"]').forEach(function (b) {
      b.disabled = false; /* v63: back always works; at the first page it goes home */
      b.style.opacity = '1';
      b.style.pointerEvents = 'auto';
    });
    document.querySelectorAll('[data-ee-tool="forward"]').forEach(function (f) {
      var off = navIdx >= navStack.length - 1;
      f.disabled = off;
      f.style.opacity = off ? '.45' : '1';
      f.style.pointerEvents = 'auto';
    });
  }
  function navCommit(id) {
    /* v59: no synthetic home seed, and no revisit collapse. The
       first truly visited page starts the stack (back disabled
       there); every fresh visit pushes, even back to a section
       visited before, so back always returns to the page the
       teacher was actually on before this one. Arrival from our
       own back/forward is handled in navRecord/navGo and never
       reaches here as a fresh push. */
    if (navStack[navIdx] && navStack[navIdx].k === id.k) { navButtons(); return; }
    navStack = navStack.slice(0, navIdx + 1);
    navStack.push(id); navIdx++;
    if (navStack.length > 60) { navStack.shift(); navIdx--; }
    navButtons();
  }
  function navRecord() {
    navTimer = null;
    if (document.getElementById('gate')) return;
    if (!document.body.classList.contains('ee-inside')) return;
    /* v59: ee-mismatch no longer blocks recording forever; hidden
       content simply yields no visible heading below */
    var id = pageIdentity();
    if (!id || (!id.s && !id.t)) { navSchedule(); return; }
    /* confirm the same identity twice, 180ms apart, so a transient
       heading mid-render never becomes a stack entry */
    if (id.k !== navPending) { navPending = id.k; navSchedule(); return; }
    /* arrival from our own back/forward: index already moved in
       navGo; never push it again as a fresh visit */
    if (Date.now() < navGoingUntil) {
      if (id.k === navTargetKey) { navGoingUntil = 0; navTargetKey = ''; navButtons(); }
      else navSchedule();
      return;
    }
    /* browser back/forward arrival: move the index to the matching
       adjacent entry instead of pushing a duplicate visit */
    if (Date.now() < navPopUntil) {
      navPopUntil = 0;
      if (navStack[navIdx - 1] && navStack[navIdx - 1].k === id.k) { navIdx--; navButtons(); return; }
      if (navStack[navIdx + 1] && navStack[navIdx + 1].k === id.k) { navIdx++; navButtons(); return; }
    }
    /* v68: guided back/forward arrival moves index, no duplicate push */
    if (navGuidedIdx >= 0 && id.s === navIntentSec) {
      navIdx = Math.min(navGuidedIdx, navStack.length - 1);
      navStack[navIdx] = id;
      navGuidedIdx = -1; navPendingGo = null;
      navIntentSec = ''; navIntentUntil = 0;
      navButtons(); return;
    }
    /* v59: right after the teacher presses a section circle/tile,
       only that section may be committed — a transient home or
       previous-section render while it loads must not become a
       stack entry that back later lands on */
    if (navIntentSec && Date.now() < navIntentUntil && id.s !== navIntentSec) {
      navSchedule(); return;
    }
    if (id.s === navIntentSec) { navIntentSec = ''; navIntentUntil = 0; }
    navCommit(id);
  }
  function navSchedule() {
    if (navTimer) return; /* never starve the timer by resetting it */
    navTimer = setTimeout(navRecord, 180);
  }
  function navNote(sec) {
    var old = document.getElementById('ee-nav-note'); if (old) old.remove();
    var names = { '1': '1 · Guides', '2': '2 · Noor', '3': '3 · Preparation',
      '4': '4 · Records', '5': '5 · Record Files', '6': '6 · Writing',
      '7': '7 · Students' };
    var note = document.createElement('div');
    note.id = 'ee-nav-note'; note.setAttribute('role', 'status');
    note.style.cssText = 'position:fixed;top:14px;left:50%;transform:translateX(-50%);z-index:10005;background:#12355b;color:#fff;border:2px solid #f2b705;border-radius:16px;padding:14px 18px;font-weight:800;font-size:16px;box-shadow:0 14px 34px rgba(18,53,91,.4);max-width:min(92vw,560px);text-align:center;direction:rtl';
    note.innerHTML = 'اضغط الرقم الدائري الأصلي <b dir="ltr">' +
      (names[sec] || sec) + '</b> مرة واحدة لفتح القسم، وبعدها يشتغل ' +
      'رجوع وأمام عليه مباشرة ' +
      '<button type="button" style="margin-inline-start:10px;background:#f2b705;border:0;border-radius:999px;padding:6px 16px;font-weight:900;cursor:pointer">حاضر</button>';
    note.querySelector('button').onclick = function () { note.remove(); };
    document.body.appendChild(note);
    setTimeout(function () { if (note.parentNode) note.remove(); }, 12000);
  }
  function navGo(delta) {
    var stale = document.getElementById('ee-nav-note');
    if (stale) stale.remove();
    var next = navIdx + delta;
    if (delta < 0 && next < 0) {
      var curId = pageIdentity();
      if (curId && curId.s === 'home') { navButtons(); return; }
      /* v68: record leaving page + home arrival */
      if (curId && (curId.s || curId.t)) navCommit(curId);
      navIntentSec = 'home'; navIntentUntil = Date.now() + 3500;
      navPending = '';
      window.__eeChosen = '';
      if (location.hash) location.hash = '';
      else window.dispatchEvent(new HashChangeEvent('hashchange'));
      if (window.eeCleanMission) window.eeCleanMission();
      navButtons(); return;
    }
    if (next < 0 || next >= navStack.length) { navButtons(); return; }
    var target = navStack[next];
    var before = pageIdentity();
    var route = '';
    if (target.s === 'home') route = '';
    else {
      /* the section's verified route wins over a recorded hash that
         belonged to the previous page (hashless section changes) */
      var verified = (target.s && window.eeRouteFor) ?
        window.eeRouteFor(target.s) : '';
      if (verified) route = verified;
      else if (!/^[2-7]$/.test(target.s || '') &&
               target.h && target.h !== '#home') route = target.h;
      /* v63: sections 2-7 have no documented route; a recorded
         hash may belong to another page, so guide to the original
         circle instead of opening a wrong section */
    }
    if (target.s !== 'home' && !route) { navPendingGo = { idx: next, sec: target.s, until: Date.now() + 60000 }; navNote(target.s); navButtons(); return; }
    var prevIdx = navIdx;
    navIdx = next;
    navTargetKey = target.k;
    /* v59: a section may take longer than the old 1.4s to render
       (decrypt/render); while travelling, only the target identity
       may be recorded, never a transient home in between */
    navGoingUntil = Date.now() + 3000;
    navIntentSec = ''; navIntentUntil = 0;
    navPending = '';
    if (target.s && target.s !== 'home') window.__eeChosen = target.s;
    if (target.s === 'home') window.__eeChosen = '';
    if ((location.hash || '') !== route) location.hash = route;
    else window.dispatchEvent(new HashChangeEvent('hashchange'));
    if (target.s === 'home' && window.eeCleanMission) window.eeCleanMission();
    navButtons();
    [60, 350, 800].forEach(function (ms) { setTimeout(run, ms); });
    /* if the page truly did not move, restore the index and guide
       instead of leaving back/forward pointing at a phantom step */
    setTimeout(function () {
      var now = pageIdentity();
      if (now && before && now.k === before.k && target.k !== before.k) {
        navIdx = prevIdx; navGoingUntil = 0; navTargetKey = '';
        navButtons();
        if (target.s && target.s !== 'home') navNote(target.s);
      }
    }, 3200);
  }
  var reduced = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  function closeFrame() {
    var o = document.getElementById('ee-frame');
    document.removeEventListener('keydown', onKey);
    if (!o) return;
    if (reduced) { o.remove(); return; }
    o.style.transition = 'opacity .18s ease, transform .18s ease';
    o.style.opacity = '0'; o.style.transform = 'translateY(8px)';
    setTimeout(function () { if (o.parentNode) o.remove(); }, 190);
  }
  function onKey(e) { if (e.key === 'Escape') closeFrame(); }
  function openFrame(id) {
    var f = FRAMES[id]; if (!f) return;
    closeFrame();
    var o = document.createElement('div');
    o.id = 'ee-frame';
    o.setAttribute('dir', 'rtl');
    o.style.cssText = 'position:fixed;inset:0;z-index:10004;overflow:auto;' +
      'background:linear-gradient(160deg,#fdf6e7,#eef5f6);padding:18px;font-family:inherit;' +
      (reduced ? '' : 'animation:eeNavIn .28s ease both');
    o.innerHTML = '<div style="max-width:980px;margin:0 auto">' +
      '<button type="button" class="ee-frame-back">→ رجوع للمنصة</button> ' +
      '<a class="ee-frame-back" style="text-decoration:none;display:inline-block" href="' + f[1] +
      '" target="_blank" rel="noopener">فتح في صفحة كاملة ↗</a>' +
      '<h1 style="color:#12355b;text-align:center;margin:10px 0 14px">' + f[0] + '</h1>' +
      '<iframe title="' + f[0] + '" src="' + f[1] + '" loading="lazy" ' +
      'style="width:100%;height:calc(100vh - 170px);min-height:560px;border:0;' +
      'border-radius:24px;background:#fff;box-shadow:0 18px 44px rgba(18,53,91,.18);' +
      'opacity:0;transition:opacity .3s ease"></iframe></div>';
    var css = document.createElement('style');
    css.textContent = '#ee-frame .ee-frame-back{background:#fff;border:2px solid #0e7c86;' +
      'color:#12355b;border-radius:999px;padding:10px 18px;font-weight:900;cursor:pointer}';
    css.textContent += '@keyframes eeNavIn{from{opacity:0;transform:translateY(10px)}' +
      'to{opacity:1;transform:none}}#ee-frame .ee-frame-back{transition:transform .15s ease,' +
      'box-shadow .15s ease}#ee-frame .ee-frame-back:hover{transform:translateY(-2px);' +
      'box-shadow:0 8px 18px rgba(18,53,91,.18)}#ee-frame .ee-frame-back:active{' +
      'transform:scale(.96)}@media(prefers-reduced-motion:reduce){#ee-frame,' +
      '#ee-frame .ee-frame-back{animation:none;transition:none}}';
    o.appendChild(css);
    document.body.appendChild(o);
    var fr = o.querySelector('iframe');
    if (fr) fr.addEventListener('load', function () { fr.style.opacity = '1'; });
    o.querySelector('.ee-frame-back').onclick = closeFrame;
    document.addEventListener('keydown', onKey);
    o.querySelector('.ee-frame-back').focus();
  }
  window.eeOpenFrame = openFrame;
  window.eeCloseFrame = closeFrame;
  window.addEventListener('ee:open-frame', function (e) { openFrame(e.detail); });

  /* v60: same visible-only identity as v59 back/forward, so hidden
     home/section nodes cannot misplace the store/today card. */
  function knownSection(main) {
    var heads = main.querySelectorAll('h1,h2');
    for (var i = 0; i < heads.length; i++) {
      if (heads[i].closest(NAV_OURS) || !navVisible(heads[i])) continue;
      if (navSectionOf(heads[i].textContent)) return true;
    }
    return false;
  }
  function isHome(main) {
    if (knownSection(main)) return false;
    var mission = document.getElementById('ee-mission-home');
    if (mission && navVisible(mission)) return true;
    var h1s = main.querySelectorAll('h1');
    for (var i = 0; i < h1s.length; i++) {
      if (h1s[i].closest(NAV_OURS) || !navVisible(h1s[i])) continue;
      var t = navNorm(h1s[i].textContent);
      if (t && !NAV_HOME_RE.test(t)) return false; /* unknown page */
    }
    return true;
  }
  function show(el) {
    el.style.setProperty('display', 'block', 'important');
    el.style.setProperty('visibility', 'visible', 'important');
    el.style.setProperty('opacity', '1', 'important');
  }
  function toolbar(main) {
    var bar = document.getElementById('ee-nav-tools');
    if (!bar) {
      bar = document.createElement('nav');
      bar.id = 'ee-nav-tools';
      bar.setAttribute('dir', 'rtl');
      bar.setAttribute('aria-label', 'التنقل والبحث');
      bar.style.cssText = 'display:flex;gap:8px;flex-wrap:wrap;justify-content:center;' +
        'margin:12px 0;padding:0;background:transparent;border:0;box-shadow:none';
      var btn = 'background:linear-gradient(135deg,#fff,#eef7f7);color:#12355b;' +
        'border:2px solid #0e7c86;border-radius:999px;padding:11px 20px;' +
        'font-weight:900;font-size:16px;cursor:pointer;font-family:inherit;' +
        'min-height:48px;box-shadow:0 6px 16px rgba(18,53,91,.12)';
      bar.innerHTML =
        '<button type="button" data-ee-tool="back" style="' + btn + '">↩️ رجوع</button>' +
        '<button type="button" data-ee-tool="home" style="' + btn +
          ';border-color:#f2b705;background:linear-gradient(135deg,#fff8e1,#fff)">🏠 الرئيسية</button>' +
        '<button type="button" data-ee-tool="forward" style="' + btn + '">أمام ↪️</button>' +
        '<button type="button" data-ee-tool="search" style="' + btn + '">🔍 بحث</button>' +
        '<span id="ee-nav-here" style="align-self:center;background:#12355b;color:#fff;' +
          'border-radius:999px;padding:8px 16px;font-weight:800;font-size:14px"></span>';
      var st = document.createElement('style');
      st.textContent = '@keyframes eeNavIn{from{opacity:0;transform:translateY(8px)}' +
        'to{opacity:1;transform:none}}#ee-nav-tools{animation:eeNavIn .3s ease both}' +
        '#ee-nav-tools button,#ee-store-links a{transition:transform .15s ease,' +
        'box-shadow .15s ease,filter .15s ease}#ee-nav-tools button:hover,' +
        '#ee-store-links a:hover{transform:translateY(-2px);' +
        'box-shadow:0 8px 18px rgba(18,53,91,.18)}#ee-nav-tools button:active,' +
        '#ee-store-links a:active{transform:scale(.95)}#ee-nav-tools button:focus-visible,' +
        '#ee-store-links a:focus-visible{outline:3px solid #f2b705;outline-offset:2px}' +
        '#ee-store-links{animation:eeNavIn .35s ease both}' +
        'main.ee-page-in{animation:eeNavIn .3s ease both}' +
        '@media(prefers-reduced-motion:reduce){#ee-nav-tools,#ee-store-links,' +
        'main.ee-page-in{animation:none}#ee-nav-tools button,#ee-store-links a{transition:none}}';
      bar.appendChild(st);
      bar.querySelector('[data-ee-tool="back"]').onclick = function () { navGo(-1); };
      bar.querySelector('[data-ee-tool="forward"]').onclick = function () { navGo(1); };
      bar.querySelector('[data-ee-tool="home"]').onclick = function () {
        var stale = document.getElementById('ee-nav-note');
        if (stale) stale.remove(); navPendingGo = null; navGuidedIdx = -1;
        var id = pageIdentity();
        if (id && id.s === 'home') {
          if (window.eeCleanMission) window.eeCleanMission();
          window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
          return;
        }
        if (id && (id.s || id.t)) navCommit(id);
        navIntentSec = 'home'; navIntentUntil = Date.now() + 3500;
        navGoingUntil = 0; navTargetKey = ''; navPending = '';
        window.__eeChosen = '';
        if (location.hash) location.hash = '';
        else window.dispatchEvent(new HashChangeEvent('hashchange'));
        if (window.eeCleanMission) window.eeCleanMission();
        [60, 350, 800].forEach(function (ms) { setTimeout(run, ms); });
      };
      bar.querySelector('[data-ee-tool="search"]').onclick = function () {
        if (window.eeOpenSearch) { window.eeOpenSearch(); return; }
        var fab = document.querySelector('.ee-fab');
        if (fab) fab.click();
      };
    }
    show(bar); bar.style.setProperty('display', 'flex', 'important');
    navButtons();
    /* v58: never move the toolbar once placed — reinserting it during
       a press can cancel the click and leave back/forward dead */
    if (bar.parentNode !== main)
      main.insertBefore(bar, main.firstChild);
    return bar;
  }
  function homeCard(main, after) {
    var card = document.getElementById('ee-store-links');
    if (!isHome(main)) { if (card) card.remove(); return; }
    if (!card) {
      card = document.createElement('section');
      card.id = 'ee-store-links';
      card.setAttribute('dir', 'rtl');
      card.style.cssText = 'background:#fff;border:1px solid #e3ebef;border-top:6px solid #f2b705;' +
        'border-radius:24px;padding:18px;margin:12px 0 16px;text-align:center;' +
        'box-shadow:0 12px 30px rgba(18,53,91,.12)';
      card.innerHTML =
        '<h2 style="color:#12355b;margin:0 0 12px;border:0;padding:0">🛍️ Activity Store · متجر الأنشطة</h2>' +
        '<div style="display:flex;gap:12px;flex-wrap:wrap;justify-content:center">' +
        '<a href="' + FRAMES.store[1] + '" data-ee-open="store" style="background:linear-gradient(135deg,#12355b,#0e7c86);color:#fff;text-decoration:none;border:2px solid #f2b705;border-radius:999px;padding:13px 24px;font-weight:900">🛍️ Activity Store</a>' +
        '<a href="' + FRAMES.today[1] + '" data-ee-open="today" style="background:linear-gradient(135deg,#12355b,#0e7c86);color:#fff;text-decoration:none;border:2px solid #f2b705;border-radius:999px;padding:13px 24px;font-weight:900">🗓️ لوحة اليوم</a>' +
        '</div>';
      card.querySelectorAll('[data-ee-open]').forEach(function (a) {
        a.addEventListener('click', function (e) {
          e.preventDefault(); openFrame(a.getAttribute('data-ee-open'));
        });
      });
    }
    show(card);
    if (card.parentNode !== main)
      main.insertBefore(card, after ? after.nextSibling : main.firstChild);
  }
  function place() {
    if (document.getElementById('gate')) return;
    if (!document.body.classList.contains('ee-inside')) return;
    var main = document.querySelector('main');
    if (!main) return;
    /* v70: clean mission page — no nav/search toolbar, no store
       card there; inside sections both keep working as in v69 */
    var pid = pageIdentity();
    if (document.body.classList.contains('ee-mission-clean') ||
        (pid && pid.s === 'home')) {
      var oldBar = document.getElementById('ee-nav-tools');
      if (oldBar) oldBar.remove();
      var oldCard = document.getElementById('ee-store-links');
      if (oldCard) oldCard.remove();
      return;
    }
    var bar = toolbar(main);
    homeCard(main, bar);
  }
  var tick = false;
  function run() { place(); navSchedule(); }
  new MutationObserver(function () {
    if (tick) return; tick = true;
    requestAnimationFrame(function () { tick = false; run(); });
  }).observe(document.body, { childList: true, subtree: true,
    attributes: true, attributeFilter: ['class'] });
  document.addEventListener('click', function (e) {
    /* v59: the teacher's own press on an original circle, a
       sections tile or a search section result declares the
       intended section; until it renders, no transient home or
       previous page may be committed to the visited stack */
    var el = e.target && e.target.closest ?
      e.target.closest('[data-ee-nav-real],[data-ee-go]') : null;
    if (el) {
      var n = el.dataset.eeNum || el.getAttribute('data-ee-go') || '';
      if (/^[1-7]$/.test(n)) {
        var noteEl = document.getElementById('ee-nav-note');
        if (noteEl) noteEl.remove();
        if (navPendingGo && navPendingGo.sec === n &&
            Date.now() < navPendingGo.until) {
          navGuidedIdx = navPendingGo.idx;
        } else { navPendingGo = null; navGuidedIdx = -1;
        /* v62: record the page being left right now. It needed two
           confirmations 180ms apart, so a quick press could leave
           it unrecorded and back stayed disabled on the next page */
        if (Date.now() >= navGoingUntil &&
            !document.getElementById('gate') &&
            document.body.classList.contains('ee-inside')) {
          var leaving = pageIdentity();
          if (leaving && (leaving.s || leaving.t) && leaving.s !== n)
            navCommit(leaving);
        } }
        navIntentSec = n; navIntentUntil = Date.now() + 3500;
        navGoingUntil = 0; navTargetKey = ''; navPending = '';
      }
    }
    [0, 150, 450].forEach(function (ms) { setTimeout(run, ms); });
  }, true);
  window.addEventListener('popstate', function () {
    navPopUntil = Date.now() + 2500;
    setTimeout(run, 60); setTimeout(run, 350);
  });
  window.addEventListener('hashchange', function () {
    setTimeout(run, 60); setTimeout(run, 350);
    if (!reduced) setTimeout(function () {
      if (document.getElementById('gate')) return;
      var m = document.querySelector('main');
      if (!m) return;
      m.classList.remove('ee-page-in'); void m.offsetWidth;
      m.classList.add('ee-page-in');
      setTimeout(function () { m.classList.remove('ee-page-in'); }, 340);
    }, 70);
  });
  run();
})();


(function () {
  'use strict';
  var css = document.createElement('style');
  css.id = 'ee-mission-clean-css';
  css.textContent =
    'body.ee-mission-clean #ee-lessons,body.ee-mission-clean #ee-coverage,' +
    'body.ee-mission-clean #ee-g5-prep,body.ee-mission-clean #ee-store-links,' +
    'body.ee-mission-clean #ee-nav-tools,body.ee-mission-clean #ee-prep-groups,' +
    'body.ee-mission-clean #ee-chosen-note,body.ee-mission-clean .ee-fab,' +
    'body.ee-mission-clean .ee-top,body.ee-mission-clean .ee-greet,' +
    'body.ee-mission-clean .ee-quote,body.ee-mission-clean .ee-tools-row' +
    '{display:none !important}' +
    'body.ee-mission-clean main{padding-bottom:24px !important}';
  document.head.appendChild(css);
  var OURS = '#ee-lessons,#ee-coverage,#ee-g5-prep,#ee-store-links,' +
    '#ee-nav-tools,#ee-prep-groups,#ee-chosen-note,#ee-mission-home,.ee-search-ov';
  var MISSION_RE = /رسالة المنصة|platform mission|our mission/i;
  /* v71: same home/section signals decorate()/pageIdentity() use;
     v70's narrower regex + '#home' hash gate missed the real page. */
  var HOME_RE = /أهلاً بك|welcome|easy english|منصة المعلمين|رسالة المنصة/i;
  var SECTION_RE = /guides|أدلة|library|مكتبة|sources|مصادر|noor|نور|preparation|تحضير|records|رصد|writing|كتابة|students|طالب|listening|استماع|planner|مخطط|exam|بنك/i;
  function visible(el) {
    if (!el || !el.getClientRects || !el.getClientRects().length) return false;
    for (var n = el; n && n !== document.body; n = n.parentElement) {
      var cs = null;
      try { cs = getComputedStyle(n); } catch (e) {}
      if (cs && (cs.display === 'none' || cs.visibility === 'hidden')) return false;
    }
    return true;
  }
  function norm(x) { return (x || '').replace(/\s+/g, ' ').trim(); }
  function missionHeading(main) {
    /* v71: no hash gate — the app routes by SPA hash (Guides is
       '#/tbooks'), so home is not '#home'. The first visible h1
       decides, exactly as decorate()/pageIdentity() read it:
       section h1 = not home, home h1 = mission/home page. */
    var h1s = main.querySelectorAll('h1');
    for (var i = 0; i < h1s.length; i++) {
      var h1 = h1s[i];
      if (h1.closest(OURS) || !visible(h1)) continue;
      var t1 = norm(h1.textContent);
      if (!t1) continue;
      if (SECTION_RE.test(t1) && !MISSION_RE.test(t1)) return null;
      if (HOME_RE.test(t1)) return h1;
      break;
    }
    var band = main.querySelector('.ee-welcome');
    if (band && visible(band)) return band;
    var heads = main.querySelectorAll('h2,h3');
    for (var j = 0; j < heads.length; j++) {
      var h = heads[j];
      if (h.closest(OURS) || !visible(h)) continue;
      if (MISSION_RE.test(norm(h.textContent))) return h;
    }
    return null;
  }
  function hide(el) {
    if (!el || el.dataset.eeClean === '1') return;
    el.dataset.eeClean = '1';
    el.style.setProperty('display', 'none', 'important');
  }
  function restore() {
    document.querySelectorAll('[data-ee-clean="1"]').forEach(function (el) {
      el.removeAttribute('data-ee-clean');
      el.style.removeProperty('display');
    });
  }
  var applying = false;
  function clean() {
    if (applying) return;
    applying = true;
    try {
      var main = document.querySelector('main');
      var inside = main && !document.getElementById('gate') &&
        document.body.classList.contains('ee-inside');
      var head = inside ? missionHeading(main) : null;
      if (!head) {
        if (document.body.classList.contains('ee-mission-clean')) {
          document.body.classList.remove('ee-mission-clean');
          restore();
        }
        return;
      }
      document.body.classList.add('ee-mission-clean');
      ['ee-lessons', 'ee-coverage', 'ee-g5-prep', 'ee-prep-groups',
       'ee-chosen-note', 'ee-mission-home'].forEach(function (id) {
        var el = document.getElementById(id);
        if (el) hide(el);
      });
      ['ee-nav-tools', 'ee-store-links'].forEach(function (id) {
        var el = document.getElementById(id);
        if (el) el.remove(); 
      });
      document.querySelectorAll('.ee-fab,.ee-top,.ee-greet,.ee-quote,.ee-tools-row')
        .forEach(hide);
      var block = head.parentElement;
      if (block && block !== main && !block.querySelector('p') &&
          block.parentElement && block.parentElement !== main) {
        block = block.parentElement;
      }
      var node = block;
      while (node && node !== main && node.parentElement) {
        var parent = node.parentElement;
        [].forEach.call(parent.children, function (sib) {
          if (sib === node) return;
          if (sib.contains(head)) return;
          if (sib.querySelector && sib.querySelector('[data-ee-nav-real]')) return;
          /* v71: never hide the mission block itself when it sits
             beside the home heading band */
          if (!sib.matches(OURS) && MISSION_RE.test(norm(sib.textContent))) return;
          hide(sib);
        });
        node = parent;
      }
    } finally { applying = false; }
  }
  var tick = false;
  new MutationObserver(function () {
    if (tick) return; tick = true;
    requestAnimationFrame(function () { tick = false; clean(); });
  }).observe(document.body, { childList: true, subtree: true,
    attributes: true, attributeFilter: ['class'] });
  /* v71: Home returned to the old uncleaned page (late re-render
     after the last scheduled clean). Re-clean long + slow tick. */
  window.eeCleanMission = function () {
    [0, 150, 450, 900, 1600, 2600].forEach(function (ms) {
      setTimeout(clean, ms);
    });
  };
  document.addEventListener('click', function () {
    window.eeCleanMission();
  }, true);
  window.addEventListener('hashchange', function () {
    window.eeCleanMission();
  });
  setInterval(clean, 800);
  clean();
})();
