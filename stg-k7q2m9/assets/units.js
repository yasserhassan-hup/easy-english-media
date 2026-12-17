// Easy English — "Falaj Journey" units page (companion, display only).
// Scoped strictly to grade+term routes (#/g7a, #/g5b, #/g9s2 ...) via a body
// class; lesson pages (#/g7a/u1/...) are never touched. No routes/content/logic changed.
(function () {
  'use strict';
  var COLORS = {1:'#0e7c86',2:'#0e7c86',3:'#0e7c86',4:'#0e7c86',5:'#f47220',
    6:'#22a85c',7:'#805ad5',8:'#0e7c86',9:'#2696dc',10:'#12355b',11:'#12355b',12:'#c9930a'};
  var AR = {1:'الأول',2:'الثاني',3:'الثالث',4:'الرابع',5:'الخامس',6:'السادس',7:'السابع',
    8:'الثامن',9:'التاسع',10:'العاشر',11:'الحادي عشر',12:'الثاني عشر'};

  function route() {
    var m = (location.hash || '').match(/^#\/g(1[0-2]|[1-9])(a|b|s1|s2)$/);
    if (!m) return null;
    var term = (m[2] === 'a' || m[2] === 's1') ? 1 : 2;
    if (+m[1] === 9 && m[2] === 'b') term = 1; /* grade 9: #/g9b is the 9A (Semester One) route */
    return { g: +m[1], term: term };
  }

  var CSS = [
    'body.ee-units{background:linear-gradient(180deg,#e8f4f5,#f7fbfb 380px,#fff)}',
    'body.ee-units .ehub main{max-width:1180px!important;margin-left:auto!important;margin-right:auto!important;width:100%;box-sizing:border-box;padding-left:22px;padding-right:22px}',
    'body.ee-units .ehub .top .in{max-width:1180px!important;margin-left:auto!important;margin-right:auto!important}',
    'body.ee-units #app{max-width:100%}',
    // station header
    '.ee-station{position:relative;border-radius:26px;overflow:hidden;margin:6px 0 24px;padding:28px 24px 30px;color:#fff;background:linear-gradient(120deg,#0a2240,#12355b 55%,var(--gc,#0e4a63));box-shadow:0 18px 40px rgba(10,34,64,.25)}',
    '.ee-station::after{content:"";position:absolute;left:-4%;right:-4%;bottom:14px;height:9px;border-radius:99px;background:repeating-linear-gradient(90deg,#5fd3dd 0 16px,#bfeef3 16px 32px);opacity:.8}',
    '.ee-station .ee-st-kids{font-size:34px;line-height:1.1}',
    '.ee-station .ee-st-title{font-size:clamp(24px,4vw,36px);font-weight:900;text-shadow:0 2px 10px rgba(0,0,0,.35)}',
    '.ee-station .ee-st-sub{margin-top:6px;font-size:clamp(14px,2.2vw,17px);color:#dff3f5;font-weight:600}',
    '.ee-station .ee-st-badge{display:inline-block;margin-top:12px;background:#f2b705;color:#3d2900;border-radius:99px;padding:5px 16px;font-weight:900;font-size:14px}',
    // headings
    'body.ee-units #app h1{color:#12355b;font-size:clamp(26px,4.2vw,38px)}',
    'body.ee-units #app h2{color:#12355b;font-size:clamp(21px,3.4vw,28px);margin-top:30px}',
    'body.ee-units #app h2::after{content:"";display:block;width:72px;height:5px;border-radius:99px;margin-top:8px;background:linear-gradient(90deg,#f2b705,var(--gc,#0e7c86))}',
    // falaj track + unit station cards
    'body.ee-units #app .grid{position:relative;gap:20px;grid-template-columns:repeat(auto-fill,minmax(240px,1fr))!important}',
    'body.ee-units #app .grid::before{content:"";position:absolute;left:4%;right:4%;top:46px;height:8px;border-radius:99px;background:repeating-linear-gradient(90deg,#5fd3dd 0 14px,#bfeef3 14px 28px);opacity:.5;z-index:0}',
    'body.ee-units #app a.card{position:relative;z-index:1;border-radius:24px!important;border:2px solid #e1edf0!important;padding:26px 20px 22px!important;background:linear-gradient(180deg,#fff,#fbfdfd)!important;box-shadow:0 12px 28px rgba(18,53,91,.11);transition:transform .2s,box-shadow .2s,border-color .2s;overflow:hidden;animation:ee-urise .55s both;text-decoration:none}',
    'body.ee-units #app a.card::before{content:"";position:absolute;inset:0 0 auto 0;height:7px;background:linear-gradient(90deg,var(--gc,#0e7c86),#f2b705)}',
    'body.ee-units #app a.card::after{content:"⛵";position:absolute;inset-inline-end:14px;top:16px;font-size:20px;opacity:0;transition:opacity .2s,transform .2s}',
    'body.ee-units #app a.card:hover{transform:translateY(-6px);box-shadow:0 22px 42px rgba(18,53,91,.18);border-color:var(--gc,#0e7c86)!important}',
    'body.ee-units #app a.card:hover::after{opacity:1;transform:translateY(-3px)}',
    'body.ee-units #app a.card:active{transform:scale(.985)}',
    'body.ee-units #app a.card .num{background:radial-gradient(circle at 32% 28%,#ffffff55,transparent 55%),var(--gc,#0e7c86)!important;color:#fff!important;width:64px;height:64px;border-radius:50% 50% 50% 14px;display:flex;align-items:center;justify-content:center;font-size:29px;font-weight:900;box-shadow:0 10px 20px rgba(18,53,91,.22),inset 0 0 0 3px #ffffff66;margin-bottom:14px}',
    'body.ee-units #app a.card h3{color:#12355b;font-size:21px;margin:4px 0 6px;line-height:1.35}',
    'body.ee-units #app a.card .ar{font-size:16.5px}',
    'body.ee-units #app a.card .tag{display:inline-block;margin-top:10px;background:#eef6f7;border:1px solid #d7e8ea;color:#0b5a63;border-radius:99px;padding:4px 12px;font-size:13.5px;font-weight:700}',
    'body.ee-units #app a.card .bar{height:10px;border-radius:99px;background:#e6eff1;overflow:hidden;margin:14px 0 6px}',
    'body.ee-units #app a.card .bar b{display:block;height:100%;border-radius:99px;background:linear-gradient(90deg,var(--gc,#0e7c86),#f2b705)}',
    '.ee-skill{display:inline-block;margin-top:10px;margin-inline-start:6px;background:linear-gradient(90deg,#12355b,var(--gc,#0e7c86));color:#fff;border-radius:99px;padding:4px 12px;font-size:12.5px;font-weight:800}',
    // golden exam / review cards
    'body.ee-units #app a.card.ee-gold{border-color:#f2b705!important;background:linear-gradient(165deg,#fffdf4,#fff6da)!important}',
    'body.ee-units #app a.card.ee-gold::before{background:linear-gradient(90deg,#f2b705,#c9930a,#f2b705)}',
    'body.ee-units #app a.card.ee-gold .num{background:radial-gradient(circle at 32% 28%,#ffffff66,transparent 55%),linear-gradient(145deg,#f2b705,#c9930a)!important;color:#3d2900!important}',
    'body.ee-units #app a.card.ee-gold:hover{border-color:#c9930a!important;box-shadow:0 22px 42px rgba(201,147,10,.28)}',
    '@keyframes ee-urise{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:none}}',
    'body.ee-units #app a.card:nth-child(2){animation-delay:.06s}body.ee-units #app a.card:nth-child(3){animation-delay:.12s}body.ee-units #app a.card:nth-child(4){animation-delay:.18s}body.ee-units #app a.card:nth-child(5){animation-delay:.24s}body.ee-units #app a.card:nth-child(6){animation-delay:.3s}',
    '@media(max-width:640px){body.ee-units .ehub main{padding-left:14px;padding-right:14px}body.ee-units #app .grid{grid-template-columns:1fr!important}.ee-station{padding:22px 18px 28px}}',
    '@media(prefers-reduced-motion:reduce){body.ee-units #app a.card{animation:none!important;transition:none!important}}'
  ].join('\n');
  var style = document.createElement('style');
  style.id = 'ee-units-style';
  style.textContent = CSS;
  document.head.appendChild(style);

  function decorate() {
    var r = route();
    if (!r || !document.body.classList.contains('ee-units')) return;
    var app = document.getElementById('app');
    if (!app) return;
    document.body.style.setProperty('--gc', COLORS[r.g] || '#0e7c86');
    if (!app.querySelector('.ee-station')) {
      var d = document.createElement('div');
      d.className = 'ee-station';
      d.style.setProperty('--gc', COLORS[r.g] || '#0e7c86');
      d.innerHTML = '<div class="ee-st-kids" aria-hidden="true">🧒 👧 ⛵</div>' +
        '<div class="ee-st-title">📍 محطة الصف ' + (AR[r.g] || r.g) + ' · Grade ' + r.g + ' Station</div>' +
        '<div class="ee-st-sub">كل وحدة محطة على الفلج — أكملها وانتقل للمحطة التالية · Every unit is a station on the falaj</div>' +
        '<span class="ee-st-badge">' + (r.term === 1 ? 'الفصل الأول · Term 1' : 'الفصل الثاني · Term 2') + '</span>';
      var h1 = app.querySelector('h1');
      if (h1 && h1.parentNode === app) app.insertBefore(d, h1);
      else app.insertBefore(d, app.firstChild);
    }
    var cards = app.querySelectorAll('a.card');
    for (var i = 0; i < cards.length; i++) {
      var a = cards[i];
      if (a.dataset.eeU) continue;
      var href = a.getAttribute('href') || '';
      var txt = (a.textContent || '');
      a.style.setProperty('--gc', COLORS[r.g] || '#0e7c86');
      if (/exam|test|mock|review|اختبار|مراجعة/i.test(href + ' ' + txt) && !/\/u\d+\//.test(href)) {
        a.classList.add('ee-gold');
      }
      if (/^#\/g\d{1,2}[a-z]\/u\d+$/.test(href) || /\/u\d+$/.test(href)) {
        var b = document.createElement('span');
        b.className = 'ee-skill';
        b.textContent = '🎧 📖 ✍️ استمع · اقرأ · اكتب';
        a.appendChild(b);
      }
      a.dataset.eeU = '1';
    }
  }
  function apply() {
    document.body.classList.toggle('ee-units', !!route());
    decorate();
  }
  window.addEventListener('hashchange', function () { setTimeout(apply, 60); setTimeout(apply, 300); });
  var busy = false;
  new MutationObserver(function () {
    if (busy || !document.body.classList.contains('ee-units')) return;
    busy = true;
    requestAnimationFrame(function () { decorate(); busy = false; });
  }).observe(document.documentElement, { childList: true, subtree: true });
  apply();
})();
