// Easy English — student welcome page v8 (new approved design) (approved) as entry layer over the SPA.
// Step 1: welcome. Step 2: main page with three grade-group icons
// (Grades 1-4 / 5-8 / 9-12); each expands to its grades, which enter the
// existing app routes (#/g{n} term choice). Direct #/... links, search,
// lessons and continue-where-you-stopped are untouched.
(function () {
  'use strict';
  function isAppRoute() { var h=location.hash||''; return /^#\//.test(h) && h!=='#/welcome'; }
  var host = null, entered = false, exploring = false, homeGuard = null;

  var COLORS = {1:'#0e7c86',2:'#0e7c86',3:'#0e7c86',4:'#0e7c86',5:'#f47220',
    6:'#22a85c',7:'#805ad5',8:'#0e7c86',9:'#2696dc',10:'#12355b',11:'#12355b',12:'#c9930a'};
  var AR = ['الصف الأول','الصف الثاني','الصف الثالث','الصف الرابع','الصف الخامس',
    'الصف السادس','الصف السابع','الصف الثامن','الصف التاسع','الصف العاشر',
    'الصف الحادي عشر','الصف الثاني عشر'];
  var GROUPS = [
    {from:1, to:4, color:'#0e7c86', icon:'🌱', ar:'الصفوف ١ – ٤', sub:'البداية الممتعة · A fun start'},
    {from:5, to:8, color:'#805ad5', icon:'⛵', ar:'الصفوف ٥ – ٨', sub:'رحلة الفلج · The Falaj Journey'},
    {from:9, to:12, color:'#c9930a', icon:'🏆', ar:'الصفوف ٩ – ١٢', sub:'نحو القمة · Towards the top'}
  ];

  var KIDS =
  '<svg class="w-kids" viewBox="0 0 520 240" role="img" aria-label="Boy and girl in Omani dress by the falaj">' +
    '<path d="M0 196 Q90 168 190 190 T400 186 T520 194 V240 H0 Z" fill="#0e4a63"/>' +
    '<path d="M0 214 Q110 192 230 210 T520 208 V240 H0 Z" fill="#0e7c86"/>' +
    '<path class="w-flow" d="M-6 226 C90 208 180 234 280 220 S450 206 526 222" fill="none" stroke="#bfeef3" stroke-width="4" stroke-linecap="round" stroke-dasharray="2 14"/>' +
    '<g stroke="#0b5a63" stroke-width="6" fill="none" stroke-linecap="round">' +
      '<path d="M52 198 q4-44-8-66"/><path d="M44 132 q-30-16-46-4 M44 132 q-6-30 12-42 M44 132 q26-20 44-10 M44 132 q30-2 40 16"/>' +
      '<path d="M472 198 q-4-44 8-66"/><path d="M480 132 q30-16 46-4 M480 132 q6-30-12-42 M480 132 q-26-20-44-10 M480 132 q-30-2-40 16"/></g>' +
    // boy: white dishdasha + mussar
    '<g><path d="M196 118 L182 200 h56 L224 118 Z" fill="#ffffff"/>' +
    '<path d="M196 118 h28 l-4 82 h-20 Z" fill="#eef3f6"/>' +
    '<circle cx="210" cy="96" r="21" fill="#b5794e"/>' +
    '<path d="M188 92 a22 22 0 0 1 44 0 l-4-16 a24 14 0 0 0-36 0 Z" fill="#c9930a"/>' +
    '<path d="M190 84 q20-12 40 0" stroke="#12355b" stroke-width="5" fill="none" stroke-linecap="round"/>' +
    '<circle cx="203" cy="96" r="2.6" fill="#223"/><circle cx="217" cy="96" r="2.6" fill="#223"/>' +
    '<path d="M203 106 q7 6 14 0" stroke="#223" stroke-width="2.6" fill="none" stroke-linecap="round"/>' +
    '<path d="M194 128 q-22 14-26 34" stroke="#fff" stroke-width="13" fill="none" stroke-linecap="round"/>' +
    '<path d="M226 128 q24-8 34-26" stroke="#fff" stroke-width="13" fill="none" stroke-linecap="round"/>' +
    '<circle cx="262" cy="100" r="7" fill="#b5794e"/></g>' +
    // girl: teal dress + hijab
    '<g><path d="M302 122 L284 200 h64 L330 122 Z" fill="#0e7c86"/>' +
    '<path d="M302 122 h28 l6 78 h-40 Z" fill="#0a5f67" opacity=".55"/>' +
    '<path d="M316 66 a26 30 0 0 1 26 30 l4 34 h-60 l4-34 a26 30 0 0 1 26-30Z" fill="#f2b705"/>' +
    '<circle cx="316" cy="98" r="19" fill="#c98a5a"/>' +
    '<path d="M297 92 a19 19 0 0 1 38 0 l-2-14 a20 12 0 0 0-34 0 Z" fill="#f2b705"/>' +
    '<circle cx="310" cy="98" r="2.6" fill="#223"/><circle cx="323" cy="98" r="2.6" fill="#223"/>' +
    '<path d="M309 108 q7 6 14 0" stroke="#223" stroke-width="2.6" fill="none" stroke-linecap="round"/>' +
    '<path d="M300 134 q-22 8-30 26" stroke="#0e7c86" stroke-width="13" fill="none" stroke-linecap="round"/>' +
    '<path d="M332 134 q20 12 24 30" stroke="#0e7c86" stroke-width="13" fill="none" stroke-linecap="round"/></g>' +
    // open book between them
    '<g><path d="M238 168 q22-12 44 0 v26 q-22-12-44 0 Z" fill="#fff"/>' +
    '<path d="M260 160 v28" stroke="#d5e3e8" stroke-width="3"/>' +
    '<path d="M244 172 q8-4 12-2 M244 180 q8-4 12-2 M266 170 q8-2 12 2 M266 178 q8-2 12 2" stroke="#0e7c86" stroke-width="2.6" fill="none" stroke-linecap="round"/></g>' +
  '</svg>';

  var CSS = [
    ':host{display:block;font-family:Rubik,system-ui,sans-serif;color:#16324a}',
    '*{box-sizing:border-box}',
    '.w-wrap{min-height:100%;background:linear-gradient(180deg,#e8f4f5,#f7fbfb 420px,#fff);padding:18px 16px 88px}',
    '.w-card{max-width:980px;margin:0 auto}',
    '.w-logo{display:block;width:min(340px,78vw);height:auto;margin:6px auto 4px;background:#fff;border-radius:18px;padding:8px 14px;box-shadow:0 10px 26px rgba(18,53,91,.12);direction:ltr}',
    '.w-hero{position:relative;border-radius:28px;overflow:hidden;margin:14px 0 0;background:linear-gradient(150deg,#081a30,#12355b 52%,#0d4a63 82%,#0e7c86 135%);color:#fff;box-shadow:0 20px 44px rgba(10,34,64,.28);text-align:center;padding:34px 20px 0}',
    '.w-hero::before{content:"";position:absolute;inset:0 0 auto 0;height:6px;background:linear-gradient(90deg,#c8102e 0 33.3%,#fff 33.3% 66.6%,#007a3d 66.6% 100%)}',
    '.w-kicker{display:inline-block;background:#ffffff1c;border:1px solid #ffffff38;border-radius:999px;padding:6px 14px;font-weight:700;font-size:.92rem;color:#ffe9a8}',
    '.w-hero h1{font-size:clamp(30px,5.6vw,50px);line-height:1.2;margin:16px 0 6px;font-weight:900}',
    '.w-hero h1 .gold{color:#ffd84d}.w-hero h1 .aqua{color:#5fd3dd}',
    '.w-ar{font-size:clamp(17px,3vw,22px);font-weight:800;color:#eafcff;margin:4px 0 2px}',
    '.w-sub{color:#cfeef2;font-weight:600;font-size:clamp(14px,2.4vw,17px);margin:6px auto 4px;max-width:640px}',
    '.w-kids{display:block;width:min(560px,94%);height:auto;margin:10px auto 0}',
    '.w-flow{animation:w-flow 2.6s linear infinite}@keyframes w-flow{to{stroke-dashoffset:-32}}',
    '.w-cta{display:flex;flex-wrap:wrap;gap:12px;justify-content:center;margin:24px 0 6px}',
    '.w-btn{border:0;cursor:pointer;font:inherit;font-weight:900;border-radius:999px;padding:15px 30px;font-size:18px;min-height:56px;transition:transform .18s,box-shadow .18s}',
    '.w-btn:focus-visible,.w-group:focus-visible,.w-grade:focus-visible{outline:3px solid #f2b705;outline-offset:2px}',
    '.w-start{background:linear-gradient(180deg,#ffd84d,#f2b705);color:#3a2a00;box-shadow:0 14px 30px rgba(242,183,5,.4)}',
    '.w-start:hover{transform:translateY(-3px)}',
    '.w-ghost{background:#fff;color:#12355b;border:2px solid #d5e3e8;box-shadow:0 8px 20px rgba(18,53,91,.1)}',
    '.w-ghost:hover{transform:translateY(-3px);border-color:#0e7c86}',
    '.w-note{text-align:center;color:#55707f;font-weight:600;margin:14px 0 0}',
    '.w-wrap1{background:linear-gradient(180deg,#0b2748,#12355b 46%,#0e4a63);padding-top:26px}',
    '.w-step1{position:relative;margin:14px calc(50% - 50vw) -88px;padding:8px 18px 34px;text-align:center;color:#fff;background:radial-gradient(900px 480px at 85% -10%,#1b6f7d 0,transparent 60%),radial-gradient(700px 420px at 8% 0,#274b7a 0,transparent 55%),linear-gradient(180deg,#0b2748,#12355b 46%,#0e4a63);overflow:hidden}',
    '.w-stars{position:absolute;inset:0;pointer-events:none;opacity:.98;filter:drop-shadow(0 0 7px rgba(255,216,77,.95));background-image:radial-gradient(3.6px 3.6px at 12% 18%,#ffd84d,transparent),radial-gradient(3px 3px at 32% 8%,#fff3c4,transparent),radial-gradient(3.6px 3.6px at 58% 14%,#ffd84d,transparent),radial-gradient(3px 3px at 78% 10%,#fff3c4,transparent),radial-gradient(3.6px 3.6px at 92% 24%,#ffd84d,transparent),radial-gradient(2.8px 2.8px at 44% 26%,#fff3c4,transparent)}',
    '.w-step1>*{position:relative}',
    '.w-step1 .w-kicker{margin-top:18px;border-color:rgba(242,183,5,.55);background:rgba(242,183,5,.08);color:#ffe9a8}',
    '.w-step1 h1{font-size:clamp(34px,6vw,58px);line-height:1.25;margin:14px 0 6px;font-weight:900}',
    '.w-step1 h1 .gold{color:#f2b705}',
    '.w-step1 .w-sub{color:#d7e9f2;font-size:clamp(16px,2.4vw,20px);line-height:1.9;font-weight:600}',
    '.w-arch{max-width:760px;margin:26px auto 0;padding:14px 14px 0;border:2px solid rgba(242,183,5,.65);border-bottom:none;border-radius:240px 240px 0 0;background:linear-gradient(180deg,rgba(255,255,255,.10),rgba(255,255,255,.03));box-shadow:0 -12px 44px rgba(242,183,5,.14) inset}',
    '.w-arch .w-kids{width:100%;margin:0}',
    '.w-step1 .w-cta{max-width:760px;margin:0 auto;background:linear-gradient(180deg,#0e4a63,#0b3a4f);border:2px solid rgba(242,183,5,.65);border-top:none;border-radius:0 0 28px 28px;padding:22px 18px 26px;display:block}',
    '.w-step1 .w-start{display:block;width:min(440px,100%);margin:auto;padding:18px;border-radius:18px;background:linear-gradient(180deg,#ffd34d,#f2b705);color:#12355b;font-size:clamp(20px,3vw,24px);box-shadow:0 14px 30px rgba(242,183,5,.35)}',
    '.w-step1 .w-ghost{display:block;margin:14px auto 0;background:none;border:none;box-shadow:none;color:#bfeef3;font-size:16px;text-decoration:underline;text-underline-offset:5px;padding:8px 14px;min-height:44px}',
    '.w-chips{display:flex;flex-wrap:wrap;gap:10px;justify-content:center;margin:26px auto 0;max-width:820px}',
    '.w-chip{padding:10px 18px;border-radius:999px;background:rgba(255,255,255,.09);border:1px solid rgba(255,255,255,.18);font-weight:700;font-size:15px}',
    '.w-foot{margin:26px 0 0;color:#9fc3d4;font-size:14px;font-weight:600}',
    '@media(max-width:560px){.w-arch{border-radius:150px 150px 0 0;padding:10px 8px 0}.w-step1 .w-cta{padding:18px 14px 22px}}',
    '.w-title{text-align:center;color:#12355b;font-size:clamp(26px,4.6vw,40px);font-weight:900;margin:26px 0 4px}',
    '.w-title-sub{text-align:center;color:#55707f;font-weight:700;margin:0 0 20px}',
    '.w-groups{display:grid;grid-template-columns:repeat(3,1fr);gap:18px;max-width:980px;margin:0 auto}',
    '.w-group{position:relative;cursor:pointer;font:inherit;text-align:center;background:linear-gradient(180deg,#fff,#f4fafa);border:3px solid #e1edf0;border-radius:26px;padding:28px 14px 22px;box-shadow:0 14px 30px rgba(18,53,91,.12);transition:transform .2s,box-shadow .2s,border-color .2s;overflow:hidden;animation:w-rise .55s both}',
    '.w-group::before{content:"";position:absolute;inset:0 0 auto 0;height:8px;background:linear-gradient(90deg,var(--gc),#f2b705)}',
    '.w-group:nth-child(2){animation-delay:.08s}.w-group:nth-child(3){animation-delay:.16s}',
    '@keyframes w-rise{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:none}}',
    '.w-group:hover{transform:translateY(-6px);box-shadow:0 24px 44px rgba(18,53,91,.18);border-color:var(--gc)}',
    '.w-group[aria-expanded="true"]{border-color:var(--gc);box-shadow:0 24px 44px rgba(18,53,91,.2)}',
    '.w-group .ic{font-size:54px;line-height:1.15;display:block}',
    '.w-group .range{display:block;font-size:clamp(22px,3.4vw,30px);font-weight:900;color:#12355b;margin-top:6px;direction:ltr}',
    '.w-group .ar{display:block;font-size:17px;font-weight:800;color:var(--gc);margin-top:2px}',
    '.w-group .sub{display:block;font-size:13.5px;font-weight:700;color:#55707f;margin-top:8px}',
    '.w-grades{display:none;grid-template-columns:repeat(4,1fr);gap:14px;max-width:980px;margin:18px auto 0}',
    '.w-grades.open{display:grid;animation:w-rise .4s both}',
    '.w-grade{cursor:pointer;font:inherit;text-align:center;background:#fff;border:3px solid var(--gc);border-radius:22px;padding:18px 8px 14px;box-shadow:0 12px 26px rgba(18,53,91,.12);transition:transform .18s,box-shadow .18s}',
    '.w-grade:hover{transform:translateY(-5px);box-shadow:0 20px 38px rgba(18,53,91,.18)}',
    '.w-grade .num{display:flex;align-items:center;justify-content:center;width:58px;height:58px;margin:0 auto;border-radius:50% 50% 50% 14px;background:var(--gc);color:#fff;font-size:27px;font-weight:900}',
    '.w-grade .g{display:block;font-weight:900;color:#12355b;margin-top:9px;font-size:16px;direction:ltr}',
    '.w-grade .a{display:block;font-weight:700;color:#55707f;font-size:14px;margin-top:1px}',
    '.w-search{position:fixed;left:14px;bottom:14px;z-index:2147483647;background:linear-gradient(135deg,#12355b,#0e7c86);color:#fff;border:2px solid #f2b705;border-radius:999px;padding:10px 18px;font:inherit;font-weight:800;font-size:15px;cursor:pointer;box-shadow:0 8px 22px rgba(10,34,64,.35)}',
    '.w-search:hover{transform:translateY(-2px)}',
    '.w-search:focus-visible{outline:3px solid #f2b705;outline-offset:2px}',
    '@media(max-width:640px){.w-search{padding:9px 14px;font-size:14px}}',
    '.w-back{display:block;margin:26px auto 0;background:none;border:0;cursor:pointer;font:inherit;font-weight:800;color:#0e7c86;padding:10px 16px;min-height:44px}',
    '@media(max-width:720px){.w-groups{grid-template-columns:1fr}.w-grades{grid-template-columns:repeat(2,1fr)}.w-hero{padding-top:28px}}',
    '@media(prefers-reduced-motion:reduce){.w-group,.w-grades.open,.w-flow{animation:none!important;transition:none!important}}'
  ].join('\n');

  function lastLesson() {
    try {
      var last = JSON.parse(localStorage.getItem('eh:last') || 'null');
      if (last && /^#\//.test(last.hash || '')) return last;
    } catch (e) {}
    return null;
  }

  function enterApp(hash) {
    entered = true;
    if (homeGuard) { homeGuard.disconnect(); homeGuard = null; }
    if (host) { host.remove(); host = null; }
    var home = document.getElementById('ee-home');
    if (home) home.remove();
    document.documentElement.style.overflow = '';
    addBackButton();
    if (location.hash !== hash) location.hash = hash;
  }

  function addBackButton() {
    var b = document.getElementById('ee-home-back');
    if (!b) {
      b = document.createElement('button');
      b.id = 'ee-home-back'; b.type = 'button';
      b.textContent = '⌂ الرئيسية · Home';
      b.style.cssText = 'position:fixed;bottom:14px;inset-inline-end:14px;z-index:9998;background:#12355b;color:#fff;border:2px solid #f2b705;border-radius:999px;padding:9px 16px;font-weight:700;cursor:pointer;box-shadow:0 8px 22px rgba(0,0,0,.25)';
      document.body.appendChild(b);
    }
    b.onclick = function () {
      history.pushState(null, '', location.pathname + location.search);
      entered = false;
      showWelcome(2);
    };
  }

  function groupGrades(g) {
    var html = '';
    for (var n = g.from; n <= g.to; n++) {
      html += '<button type="button" class="w-grade" data-grade="' + n + '" style="--gc:' + COLORS[n] + '"' +
        ' aria-label="Grade ' + n + ' ' + AR[n - 1] + '">' +
        '<span class="num">' + n + '</span><span class="g">Grade ' + n + '</span>' +
        '<span class="a" lang="ar">' + AR[n - 1] + '</span></button>';
    }
    return html;
  }

  function showWelcome(step) {
    if (host || isAppRoute()) return;
    exploring = false;
    host = document.createElement('div');
    host.id = 'ee-welcome';
    host.style.cssText = 'position:fixed;inset:0;z-index:2147483000;overflow-y:auto;background:#f4f8fa';
    document.body.appendChild(host);
    document.documentElement.style.overflow = 'hidden';
    var hideHome = function () {
      var home = document.getElementById('ee-home');
      if (home && !exploring) home.style.display = 'none';
    };
    hideHome();
    if (!homeGuard && 'MutationObserver' in window) {
      homeGuard = new MutationObserver(hideHome);
      homeGuard.observe(document.body, { childList: true });
    }
    var root = host.attachShadow({ mode: 'open' });
    var last = lastLesson();
    var continueBtn = last
      ? '<button type="button" class="w-btn w-ghost w-continue">▶ أكمل من حيث توقفت · Continue</button>' : '';

    var groups = GROUPS.map(function (g, i) {
      return '<button type="button" class="w-group" data-group="' + i + '" style="--gc:' + g.color + '"' +
        ' aria-expanded="false" aria-label="Grades ' + g.from + ' to ' + g.to + '">' +
        '<span class="ic" aria-hidden="true">' + g.icon + '</span>' +
        '<span class="range">Grades ' + g.from + '–' + g.to + '</span>' +
        '<span class="ar" lang="ar">' + g.ar + '</span>' +
        '<span class="sub">' + g.sub + '</span></button>';
    }).join('');
    var panels = GROUPS.map(function (g, i) {
      return '<div class="w-grades" id="wGrades' + i + '">' + groupGrades(g) + '</div>';
    }).join('');

    root.innerHTML =
      '<style>' + CSS + '</style>' +
      '<div class="w-wrap" dir="rtl" lang="ar"><div class="w-card">' +
        '<img class="w-logo" src="./assets/logo-horizontal.svg" alt="Easy English with Yasser Hassan" width="340" height="136">' +
        '<section id="wStep1" class="w-step1"' + (step === 2 ? ' hidden' : '') + '>' +
          '<div class="w-stars" aria-hidden="true"></div>' +
          '<span class="w-kicker">🇴🇲 منصة الإنجليزية لطلاب سلطنة عمان · الصفوف 1 – 12</span>' +
          '<h1>أهلاً بكم في <span class="gold">رحلة الفلج!</span></h1>' +
          '<p class="w-sub">تعلّم الإنجليزية خطوة خطوة على ضفاف الفلج: شرح واضح، تدريبات ممتعة، ونقاط وشارات في رحلتك كل يوم.</p>' +
          '<div class="w-arch">' + KIDS + '</div>' +
          '<div class="w-cta">' +
            '<button type="button" class="w-btn w-start" id="wStart">ابدأ التعلّم الآن · Start Learning ←</button>' +
            continueBtn +
          '</div>' +
          '<div class="w-chips"><span class="w-chip">🎧 اسمع Listen</span><span class="w-chip">✏️ تدرّب Practise</span><span class="w-chip">🏆 اختبر نفسك Test</span><span class="w-chip">🧭 رحلتي My Journey</span></div>' +
          '<p class="w-foot">Easy English with Yasser Hassan · تعليم أوضح… وتعلّم أمتع</p>' +
        '</section>' +
        '<section id="wStep2"' + (step === 2 ? '' : ' hidden') + '>' +
          '<h2 class="w-title">اختر صفّك · Choose Your Grade</h2>' +
          '<p class="w-title-sub">ثلاث محطات على الفلج، وكل محطة فيها صفوفها</p>' +
          '<div class="w-groups">' + groups + '</div>' + panels +
          (continueBtn ? '<div class="w-cta">' + continueBtn + '</div>' : '') +
          '<button type="button" class="w-back" id="wBack">← عودة لصفحة الترحيب</button>' +
        '</section>' +
      '</div></div>' +
      '<button type="button" class="w-search" id="wSearch" aria-label="بحث شامل · Global search">🔍 بحث · Search</button>';

    function goStep(n) {
      root.getElementById('wStep1').hidden = n !== 1;
      root.getElementById('wStep2').hidden = n !== 2;
      root.getElementById('wWrap').classList.toggle('w-wrap1', n === 1);
      host.scrollTop = 0;
    }
    root.getElementById('wSearch').addEventListener('click', function () {
      if (window.__eeOpenSearch) { window.__eeOpenSearch(); return; }
      var b = document.getElementById('ee-search-btn');
      if (b) b.click();
    });
    root.getElementById('wStart').addEventListener('click', function () { goStep(2); });
    root.getElementById('wBack').addEventListener('click', function () { goStep(1); });
    root.querySelectorAll('.w-continue').forEach(function (b) {
      b.addEventListener('click', function () { enterApp(last.hash); });
    });
    root.querySelectorAll('.w-group').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var i = btn.dataset.group;
        var panel = root.getElementById('wGrades' + i);
        var open = panel.classList.contains('open');
        root.querySelectorAll('.w-grades').forEach(function (p) { p.classList.remove('open'); });
        root.querySelectorAll('.w-group').forEach(function (x) { x.setAttribute('aria-expanded', 'false'); });
        if (!open) {
          panel.classList.add('open');
          btn.setAttribute('aria-expanded', 'true');
          panel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
      });
    });
    root.querySelectorAll('.w-grade').forEach(function (btn) {
      btn.addEventListener('click', function () { enterApp('#/g' + btn.dataset.grade); });
    });
  }

  window.addEventListener('hashchange', function () {
    if (isAppRoute() && host) { entered = true; host.remove(); host = null; document.documentElement.style.overflow = ''; addBackButton(); }
    else if (!isAppRoute() && entered && !exploring && !host) { entered = false; showWelcome(2); }
  });

  function boot() { if (!isAppRoute() && !entered) showWelcome(1); }
  boot();
  document.addEventListener('DOMContentLoaded', boot);
  window.addEventListener('load', boot);
  var tries = 0;
  var heal = setInterval(function () {
    tries++;
    if (entered || isAppRoute() || tries > 40) { clearInterval(heal); return; }
    if (!host || !document.body.contains(host)) { host = null; showWelcome(1); }
    var home = document.getElementById('ee-home');
    if (home) home.style.display = 'none';
    if (host) host.style.zIndex = '2147483000';
  }, 250);
})();
