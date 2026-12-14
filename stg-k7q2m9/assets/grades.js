// Easy English — "Falaj Journey" grade-selection experience (companion, display only).
// Scoped strictly to #/home, #/gg/* and #/g{n} (term choice) routes via a body
// class; lesson/unit pages are never touched. No routes/content/logic changed.
(function () {
  'use strict';
  var COLORS = {1:'#0e7c86',2:'#0e7c86',3:'#0e7c86',4:'#0e7c86',5:'#f47220',
    6:'#22a85c',7:'#805ad5',8:'#0e7c86',9:'#2696dc',10:'#12355b',11:'#12355b',12:'#c9930a'};
  function cycle(g){return g<=4?'Cycle 1 · الحلقة الأولى':g<=10?'Cycle 2 · الحلقة الثانية':'Post-basic · ما بعد الأساسي';}

  var HERO =
  '<div class="ee-hero" aria-hidden="true">' +
    '<svg class="ee-hero-art" viewBox="0 0 900 190" preserveAspectRatio="xMidYMax slice">' +
      '<path d="M0 118 Q150 60 320 104 T640 96 T900 110 V190 H0 Z" fill="#0e4a63"/>' +
      '<path d="M0 140 Q180 92 380 128 T900 132 V190 H0 Z" fill="#0e7c86"/>' +
      '<path class="ee-falaj" d="M-10 168 C160 138 300 186 470 160 S760 138 910 164" fill="none" stroke="#5fd3dd" stroke-width="10" stroke-linecap="round"/>' +
      '<path class="ee-falaj ee-falaj2" d="M-10 168 C160 138 300 186 470 160 S760 138 910 164" fill="none" stroke="#eafcff" stroke-width="3" stroke-linecap="round" stroke-dasharray="2 16"/>' +
      '<g class="ee-boat"><path d="M428 150 l44 0 -8 12 h-28 Z" fill="#f2b705"/><path d="M450 150 v-34 l22 30 Z" fill="#fff"/><path d="M446 150 v-26 l-16 22 Z" fill="#ffd84d"/></g>' +
      '<g fill="#12355b"><circle cx="120" cy="52" r="4"/><circle cx="760" cy="40" r="4"/><circle cx="660" cy="66" r="3"/><circle cx="230" cy="34" r="3"/></g>' +
      '<g stroke="#0b5a63" stroke-width="5" fill="none" stroke-linecap="round">' +
        '<path d="M84 132 q4-34-8-52"/><path d="M76 80 q-26-14-40-4 M76 80 q-6-26 10-36 M76 80 q22-18 38-10 M76 80 q26-2 34 14"/>' +
        '<path d="M822 130 q-4-32 8-50"/><path d="M830 80 q26-14 40-4 M830 80 q6-26-10-36 M830 80 q-22-18-38-10 M830 80 q-26-2-34 14"/></g>' +
    '</svg>' +
    '<div class="ee-hero-txt"><div class="ee-hero-kids">🧒 👧</div>' +
      '<div class="ee-hero-title">رحلة الفلج · The Falaj Journey</div>' +
      '<div class="ee-hero-sub">اختر محطتك وابدأ رحلة الإنجليزية · Pick your station and start your English journey</div></div>' +
  '</div>';

  var CSS = [
    'body.ee-journey{background:linear-gradient(180deg,#e8f4f5,#f7fbfb 380px,#fff)}',
    // centre + use the width on grade-selection pages only
    'body.ee-journey .ehub main{max-width:1180px!important;margin-left:auto!important;margin-right:auto!important;width:100%;box-sizing:border-box;padding-left:22px;padding-right:22px}',
    'body.ee-journey .ehub .top .in{max-width:1180px!important;margin-left:auto!important;margin-right:auto!important}',
    'body.ee-journey #app{max-width:100%}',
    // hero
    '.ee-hero{position:relative;border-radius:26px;overflow:hidden;margin:6px 0 22px;background:linear-gradient(120deg,#0a2240,#12355b 55%,#0e4a63);box-shadow:0 18px 40px rgba(10,34,64,.25);min-height:168px}',
    '.ee-hero-art{position:absolute;inset:auto 0 0 0;width:100%;height:150px;display:block}',
    '.ee-hero-txt{position:relative;z-index:2;text-align:center;padding:26px 18px 92px;color:#fff}',
    '.ee-hero-kids{font-size:38px;line-height:1.1;filter:drop-shadow(0 4px 8px rgba(0,0,0,.3))}',
    '.ee-hero-title{font-size:clamp(24px,4vw,36px);font-weight:900;letter-spacing:.2px;text-shadow:0 2px 10px rgba(0,0,0,.35)}',
    '.ee-hero-sub{margin-top:6px;font-size:clamp(14px,2.2vw,17px);color:#cfeef2;font-weight:600}',
    '.ee-boat{animation:ee-bob 3.2s ease-in-out infinite;transform-origin:450px 155px}',
    '@keyframes ee-bob{0%,100%{transform:translateY(0) rotate(-1deg)}50%{transform:translateY(-5px) rotate(1.5deg)}}',
    '.ee-falaj2{animation:ee-flow 2.6s linear infinite}',
    '@keyframes ee-flow{to{stroke-dashoffset:-36}}',
    // headings
    'body.ee-journey #app h1{color:#12355b;font-size:clamp(27px,4.5vw,40px)}',
    'body.ee-journey #app h2{color:#12355b;font-size:clamp(21px,3.4vw,28px);margin-top:28px}',
    'body.ee-journey #app h2::after{content:"";display:block;width:72px;height:5px;border-radius:99px;margin-top:8px;background:linear-gradient(90deg,#f2b705,#0e7c86)}',
    // journey track behind card grids
    'body.ee-journey #app .grid{position:relative;gap:20px;grid-template-columns:repeat(auto-fill,minmax(230px,1fr))!important}',
    'body.ee-journey #app .grid::before{content:"";position:absolute;left:4%;right:4%;top:44px;height:8px;border-radius:99px;background:repeating-linear-gradient(90deg,#5fd3dd 0 14px,#bfeef3 14px 28px);opacity:.55;z-index:0}',
    // station cards (grade + term)
    'body.ee-journey #app a.card{position:relative;z-index:1;border-radius:24px!important;border:2px solid #e1edf0!important;padding:26px 20px 22px!important;background:linear-gradient(180deg,#fff,#fbfdfd)!important;box-shadow:0 12px 28px rgba(18,53,91,.11);transition:transform .2s,box-shadow .2s,border-color .2s;overflow:hidden;animation:ee-rise .55s both}',
    'body.ee-journey #app a.card::before{content:"";position:absolute;inset:0 0 auto 0;height:7px;background:linear-gradient(90deg,var(--gc,#0e7c86),#f2b705)}',
    'body.ee-journey #app a.card::after{content:"⛵";position:absolute;inset-inline-end:14px;top:16px;font-size:20px;opacity:.0;transition:opacity .2s,transform .2s}',
    'body.ee-journey #app a.card:hover{transform:translateY(-6px);box-shadow:0 22px 42px rgba(18,53,91,.18);border-color:var(--gc,#0e7c86)!important}',
    'body.ee-journey #app a.card:hover::after{opacity:1;transform:translateY(-3px)}',
    'body.ee-journey #app a.card:active{transform:scale(.985)}',
    'body.ee-journey #app a.card .num{background:radial-gradient(circle at 32% 28%,#ffffff55,transparent 55%),var(--gc,#0e7c86)!important;color:#fff!important;width:64px;height:64px;border-radius:50% 50% 50% 14px;display:flex;align-items:center;justify-content:center;font-size:30px;font-weight:900;box-shadow:0 10px 20px rgba(18,53,91,.22),inset 0 0 0 3px #ffffff66;margin-bottom:14px}',
    'body.ee-journey #app a.card h3{color:#12355b;font-size:22px;margin:4px 0 6px}',
    'body.ee-journey #app a.card .ar{font-size:17px}',
    'body.ee-journey #app a.card .tag{display:inline-block;margin-top:10px;background:#eef6f7;border:1px solid #d7e8ea;color:#0b5a63;border-radius:99px;padding:4px 12px;font-size:13.5px;font-weight:700}',
    '.ee-cycle{display:inline-block;margin-top:10px;margin-inline-start:6px;background:linear-gradient(90deg,#12355b,#0e7c86);color:#fff;border-radius:99px;padding:4px 12px;font-size:12.5px;font-weight:800}',
    '@keyframes ee-rise{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:none}}',
    'body.ee-journey #app a.card:nth-child(2){animation-delay:.06s}body.ee-journey #app a.card:nth-child(3){animation-delay:.12s}body.ee-journey #app a.card:nth-child(4){animation-delay:.18s}body.ee-journey #app a.card:nth-child(5){animation-delay:.24s}',
    // group station cards on #/gg/{n} — plain anchors inside .ee-grades
    'body.ee-journey #app .ee-grades{position:relative;display:grid!important;grid-template-columns:repeat(auto-fit,minmax(160px,1fr))!important;gap:20px!important;margin:22px 0!important}',
    'body.ee-journey #app .ee-grades::before{content:"";position:absolute;left:3%;right:3%;top:52px;height:9px;border-radius:99px;background:repeating-linear-gradient(90deg,#5fd3dd 0 14px,#bfeef3 14px 28px);opacity:.6}',
    'body.ee-journey #app .ee-grades a{position:relative;z-index:1;display:flex!important;flex-direction:column;align-items:center;gap:2px;padding:30px 12px 24px!important;border-radius:26px!important;background:linear-gradient(180deg,#fff,#f4fafa)!important;border:3px solid var(--gc,#0e7c86)!important;color:#12355b!important;font-size:52px!important;font-weight:900;line-height:1!important;box-shadow:0 14px 30px rgba(18,53,91,.14);transition:transform .2s,box-shadow .2s;animation:ee-rise .55s both;overflow:hidden}',
    'body.ee-journey #app .ee-grades a::before{content:"";position:absolute;inset:0 0 auto 0;height:9px;background:linear-gradient(90deg,var(--gc,#0e7c86),#f2b705)}',
    'body.ee-journey #app .ee-grades a small{font-size:15px!important;color:var(--gc,#0e7c86)!important;font-weight:900;letter-spacing:1.5px;text-transform:uppercase;margin-top:8px}',
    'body.ee-journey #app .ee-grades a .ee-cycle{font-size:12px;margin-top:12px}',
    'body.ee-journey #app .ee-grades a:hover{transform:translateY(-7px) scale(1.02);box-shadow:0 24px 44px rgba(18,53,91,.20)}',
    'body.ee-journey #app .ee-grades a:active{transform:scale(.98)}',
    'body.ee-journey #app .ee-grades a:nth-child(2){animation-delay:.07s}body.ee-journey #app .ee-grades a:nth-child(3){animation-delay:.14s}body.ee-journey #app .ee-grades a:nth-child(4){animation-delay:.21s}body.ee-journey #app .ee-grades a:nth-child(5){animation-delay:.28s}',
    // group cards on #/home (inline-styled anchors to #/gg/*)
    'body.ee-journey #app a[href^="#/gg/"]{flex:1 1 240px;width:auto!important;max-width:360px;padding:28px 16px!important;border:3px solid #e1edf0!important;border-radius:26px!important;background:linear-gradient(160deg,#fff,#eef7f8)!important;box-shadow:0 14px 30px rgba(18,53,91,.12);transition:transform .2s,box-shadow .2s,border-color .2s;position:relative;overflow:hidden;animation:ee-rise .55s both}',
    'body.ee-journey #app a[href^="#/gg/"]::before{content:"";position:absolute;inset:0 0 auto 0;height:8px;background:linear-gradient(90deg,#0e7c86,#f2b705,#0e7c86)}',
    'body.ee-journey #app a[href^="#/gg/"]:hover{transform:translateY(-6px);box-shadow:0 22px 42px rgba(18,53,91,.18);border-color:#0e7c86!important}',
    'body.ee-journey #app a[href^="#/gg/"]:active{transform:scale(.98)}',
    'body.ee-journey #app a[href^="#/gg/"] b{font-size:21px!important;color:#12355b}',
    'body.ee-journey #app a[href^="#/gg/"] span:first-child{font-size:52px!important;line-height:1.15}',
    'body.ee-journey #app a[href^="#/gg/"] small{font-size:14px!important}',
    '@media(max-width:640px){body.ee-journey .ehub main{padding-left:14px;padding-right:14px}body.ee-journey #app .grid{grid-template-columns:1fr!important}body.ee-journey #app .ee-grades{grid-template-columns:repeat(auto-fit,minmax(128px,1fr))!important;gap:14px!important}body.ee-journey #app .ee-grades a{font-size:42px!important;padding:24px 8px 18px!important}body.ee-journey #app a[href^="#/gg/"]{max-width:100%}.ee-hero-txt{padding-bottom:84px}}',
    '@media(prefers-reduced-motion:reduce){body.ee-journey #app a.card,body.ee-journey #app .ee-grades a,body.ee-journey #app a[href^="#/gg/"],.ee-boat,.ee-falaj2{animation:none!important;transition:none!important}}'
  ].join('\n');
  var style = document.createElement('style');
  style.id = 'ee-journey-style';
  style.textContent = CSS;
  document.head.appendChild(style);

  function isGradesRoute() {
    var h = location.hash || '';
    return h === '#/home' || h.indexOf('#/home?') === 0 ||
           /^#\/gg\/\d+$/.test(h) || /^#\/g(?:[1-9]|1[0-2])$/.test(h);
  }
  function decorate() {
    if (!document.body.classList.contains('ee-journey')) return;
    var app = document.getElementById('app');
    if (!app) return;
    if (!app.querySelector('.ee-hero')) {
      var d = document.createElement('div');
      d.innerHTML = HERO;
      app.insertBefore(d.firstChild, app.firstChild);
    }
    var anchors = app.querySelectorAll('a.card, .ee-grades a');
    for (var i = 0; i < anchors.length; i++) {
      var a = anchors[i];
      if (a.dataset.eeDone) continue;
      var href = a.getAttribute('href') || '';
      var m = href.match(/^#\/g(\d{1,2})(?:[ab]|s[12])?(?:\/|$)/);
      if (!m) continue;
      var g = +m[1];
      if (COLORS[g]) a.style.setProperty('--gc', COLORS[g]);
      var badge = document.createElement('span');
      badge.className = 'ee-cycle';
      badge.textContent = cycle(g);
      a.appendChild(badge);
      a.dataset.eeDone = '1';
    }
  }
  function apply() {
    document.body.classList.toggle('ee-journey', isGradesRoute());
    decorate();
  }
  window.addEventListener('hashchange', function () { setTimeout(apply, 60); setTimeout(apply, 300); });
  var busy = false;
  new MutationObserver(function () {
    if (busy || !document.body.classList.contains('ee-journey')) return;
    busy = true;
    requestAnimationFrame(function () { decorate(); busy = false; });
  }).observe(document.documentElement, { childList: true, subtree: true });
  apply();
})();
