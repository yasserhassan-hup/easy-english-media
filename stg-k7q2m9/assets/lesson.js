// Easy English — lesson page creativity (companion, display only).
// Scoped strictly to lesson routes (#/g7a/u1/vocab ...) via a body class.
// No routes/content/logic/audio changed.
(function () {
  'use strict';
  var COLORS = {1:'#0e7c86',2:'#0e7c86',3:'#0e7c86',4:'#0e7c86',5:'#f47220',
    6:'#22a85c',7:'#805ad5',8:'#0e7c86',9:'#2696dc',10:'#12355b',11:'#12355b',12:'#c9930a'};
  var AR = {1:'الأول',2:'الثاني',3:'الثالث',4:'الرابع',5:'الخامس',6:'السادس',7:'السابع',
    8:'الثامن',9:'التاسع',10:'العاشر',11:'الحادي عشر',12:'الثاني عشر'};
  var ICONS = {vocab:'📚',vocabulary:'📚',listen:'🎧',listening:'🎧',read:'📖',reading:'📖',
    grammar:'✏️',write:'✍️',writing:'✍️',speak:'🗣️',speaking:'🗣️',quiz:'🏆',test:'🏆',
    summary:'🌟',dialogue:'💬',talk:'💬',dict:'🔤',dictionary:'🔤',game:'🎮',games:'🎮',
    song:'🎵',story:'📜',exam:'🏆',review:'🔁',practice:'🎯',exercise:'🎯',
    // Station ids as the unit rail writes them (short, not the long words above).
    // Note for anyone editing a rail: Term 1 unit pages carry the Grammar 1 station
    // as "gram" and Term 2 unit pages carry the same station as "g1". Both are mapped
    // here to the same pencil, so they look identical, but the two ids differ and a
    // rail copied from one term to the other will miss its icon if one is renamed.
    vprac:'🎯',dlg:'💬',g1:'✏️',g2:'✏️',gram:'✏️',r1:'📖',r2:'📖',
    lis:'🎧',w:'✍️',rev:'🔁',sum:'🌟',udict:'🔤'};

  function route() {
    var m = (location.hash || '').match(/^#\/g(1[0-2]|[1-9])(a|b|s1|s2)\/u(\d+)\/([a-z0-9-]+)/i);
    if (!m) return null;
    return { g: +m[1], term: (m[2] === 'a' || m[2] === 's1') ? 1 : 2,
             unit: +m[3], skill: m[4].toLowerCase() };
  }

  var CSS = [
    'body.ee-lesson{background:linear-gradient(180deg,#e8f4f5,#f7fbfb 420px,#fff)}',
    'body.ee-lesson .ehub main{max-width:1180px!important;margin-left:auto!important;margin-right:auto!important;width:100%;box-sizing:border-box;padding-left:22px;padding-right:22px}',
    'body.ee-lesson .ehub .top .in{max-width:1180px!important;margin-left:auto!important;margin-right:auto!important}',
    'body.ee-lesson .ehub .crumbs{font-size:14.5px;font-weight:700;margin:4px 0 14px}',
    'body.ee-lesson .ehub .crumbs a{color:var(--gc,#0e7c86)}',
    // lesson header
    '.ee-lhead{position:relative;border-radius:26px;overflow:hidden;margin:0 0 22px;padding:26px 26px 34px;color:#fff;background:linear-gradient(120deg,#0a2240,#12355b 52%,var(--gc,#0e4a63));box-shadow:0 18px 40px rgba(10,34,64,.25);animation:ee-lrise .5s both}',
    '.ee-lhead::after{content:"";position:absolute;left:-4%;right:-4%;bottom:13px;height:9px;border-radius:99px;background:repeating-linear-gradient(90deg,#5fd3dd 0 16px,#bfeef3 16px 32px);opacity:.85}',
    '.ee-lhead .ee-lh-kids{font-size:32px;line-height:1.1}',
    '.ee-lhead .ee-lh-title{font-size:clamp(23px,3.8vw,34px);font-weight:900;line-height:1.25;text-shadow:0 2px 10px rgba(0,0,0,.35)}',
    '.ee-lhead .ee-lh-ar{margin-top:3px;font-size:clamp(17px,2.6vw,21px);color:#ffe9a8;font-weight:800;line-height:1.5;text-shadow:0 1px 6px rgba(0,0,0,.35)}',
    '.ee-lhead .ee-lh-sub{margin-top:5px;font-size:clamp(14px,2.1vw,16.5px);color:#dff3f5;font-weight:700}',
    'body.ee-lesson .ehub .ee-lh-ar-hide{display:none!important}',
    'body.ee-lesson .ehub .spk.ee-spk{margin-inline-end:9px;vertical-align:middle;cursor:pointer;border:none;border-radius:50%}',
    '.ee-lhead .ee-lh-badge{display:inline-block;margin-top:11px;background:#f2b705;color:#3d2900;border-radius:99px;padding:5px 16px;font-weight:900;font-size:14px}',
    '.ee-lhead .ee-lh-prog{margin-top:16px;max-width:560px}',
    '.ee-lhead .ee-lh-bar{height:12px;border-radius:99px;background:#ffffff33;overflow:hidden;box-shadow:inset 0 0 0 1px #ffffff44}',
    '.ee-lhead .ee-lh-bar b{display:block;height:100%;border-radius:99px;background:linear-gradient(90deg,#5fd3dd,#f2b705);transition:width .5s}',
    '.ee-lhead .ee-lh-plabel{font-size:13.5px;font-weight:800;color:#eaf7f8;margin-top:6px}',
    'body.ee-lesson .ehub h1.ee-lh-hide{position:absolute!important;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}',
    // layout + skills stations
    'body.ee-lesson .ehub .layout{grid-template-columns:288px 1fr;gap:22px}',
    'body.ee-lesson .ehub .steps{position:sticky;top:76px;gap:9px;padding:14px 12px 14px 20px;border-radius:24px;background:linear-gradient(180deg,#fff,#f4fafb);border:2px solid #e1edf0;box-shadow:0 14px 32px rgba(18,53,91,.12)}',
    'body.ee-lesson .ehub .steps::before{content:"";position:absolute;top:26px;bottom:26px;inset-inline-start:38px;width:7px;border-radius:99px;background:repeating-linear-gradient(180deg,#5fd3dd 0 13px,#bfeef3 13px 26px);opacity:.65}',
    'body.ee-lesson .ehub .steps a{position:relative;border-radius:17px!important;border:2px solid #e4eff2!important;padding:12px 14px!important;box-shadow:0 6px 16px rgba(18,53,91,.07);transition:transform .18s,box-shadow .18s,border-color .18s}',
    'body.ee-lesson .ehub .steps a:hover{transform:translateX(4px);border-color:var(--gc,#0e7c86)!important;box-shadow:0 12px 24px rgba(18,53,91,.14)}',
    'body.ee-lesson .ehub .steps a.on{background:linear-gradient(120deg,#12355b,var(--gc,#0e7c86))!important;border-color:#f2b705!important;color:#fff!important;box-shadow:0 14px 30px rgba(18,53,91,.28)}',
    'body.ee-lesson .ehub .steps a .sn{width:34px!important;height:34px!important;border-radius:50% 50% 50% 12px!important;background:radial-gradient(circle at 32% 28%,#ffffff55,transparent 55%),var(--gc,#0e7c86)!important;color:#fff!important;font-size:15px!important;box-shadow:0 7px 15px rgba(18,53,91,.22),inset 0 0 0 2px #ffffff66;z-index:1}',
    'body.ee-lesson .ehub .steps a.on .sn{background:radial-gradient(circle at 32% 28%,#ffffff66,transparent 55%),linear-gradient(145deg,#f2b705,#c9930a)!important;color:#3d2900!important}',
    'body.ee-lesson .ehub .steps a .stx b{font-size:16px}',
    'body.ee-lesson .ehub .steps a .stx small{font-size:12px}',
    'body.ee-lesson .ehub .steps a.on .stx small{color:#dff3f5!important}',
    '.ee-skill-ic{font-size:21px;line-height:1;flex:none}',
    // content panel
    'body.ee-lesson .ehub .panel{border-radius:26px!important;border:2px solid #e1edf0!important;padding:26px 26px 24px!important;box-shadow:0 16px 38px rgba(18,53,91,.12);position:relative;overflow:hidden;animation:ee-lrise .55s both}',
    'body.ee-lesson .ehub .panel::before{content:"";position:absolute;inset:0 0 auto 0;height:7px;background:linear-gradient(90deg,var(--gc,#0e7c86),#f2b705)}',
    'body.ee-lesson .ehub .panel h2{color:#12355b;font-size:clamp(21px,3.2vw,27px)}',
    'body.ee-lesson .ehub .panel h2::after{content:"";display:block;width:66px;height:5px;border-radius:99px;margin-top:7px;background:linear-gradient(90deg,#f2b705,var(--gc,#0e7c86))}',
    'body.ee-lesson .ehub .panel h3{color:#12355b}',
    // vocabulary table + audio
    'body.ee-lesson .ehub table.v{border-collapse:separate;border-spacing:0 7px}',
    'body.ee-lesson .ehub table.v th{color:#12355b;font-size:13.5px;text-transform:uppercase;letter-spacing:.04em;border-bottom:3px solid var(--gc,#0e7c86);padding:8px 10px}',
    'body.ee-lesson .ehub table.v td{background:#fbfdfe;border-top:1px solid #e4eff2;border-bottom:1px solid #e4eff2;padding:12px 10px;font-size:16.5px}',
    'body.ee-lesson .ehub table.v td:first-child{border-inline-start:5px solid var(--gc,#0e7c86);border-start-start-radius:14px;border-end-start-radius:14px;color:#12355b;font-size:18px}',
    'body.ee-lesson .ehub table.v td:last-child{border-inline-end:1px solid #e4eff2;border-start-end-radius:14px;border-end-end-radius:14px}',
    'body.ee-lesson .ehub table.v tr:hover td{background:#f2fafb}',
    'body.ee-lesson .ehub .spk{width:42px!important;height:42px!important;font-size:19px!important;background:linear-gradient(145deg,var(--gc,#0e7c86),#12355b)!important;color:#fff!important;box-shadow:0 8px 18px rgba(18,53,91,.25);transition:transform .15s,box-shadow .15s;flex:none}',
    'body.ee-lesson .ehub .spk:hover{transform:scale(1.12)}',
    'body.ee-lesson .ehub .spk:active{transform:scale(.94)}',
    // examples / notes / reading highlight
    'body.ee-lesson .ehub .ex{background:linear-gradient(120deg,#fff8e1,#fef3c7)!important;border-inline-start:6px solid #f2b705;border-radius:16px!important;padding:14px 16px 14px 38px!important;font-size:17px;line-height:1.75;box-shadow:0 8px 20px rgba(201,147,10,.12)}',
    'body.ee-lesson .ehub .note{border-radius:16px!important;border-inline-start:6px solid #f2b705!important;padding:14px 16px!important;box-shadow:0 8px 20px rgba(201,147,10,.10)}',
    'body.ee-lesson .ehub .read{border-radius:20px!important;border:2px solid #f1e0a8!important;background:linear-gradient(180deg,#fffdf5,#fffaf0)!important;padding:14px 22px!important;box-shadow:0 10px 24px rgba(18,53,91,.08)}',
    'body.ee-lesson .ehub .model{border-radius:16px!important;padding:12px 16px!important;border-inline-start:6px solid #2e9e5b}',
    // questions / options / pills / inputs
    'body.ee-lesson .ehub .q{border-radius:20px!important;border:2px solid #e1edf0!important;padding:18px!important;background:linear-gradient(180deg,#fff,#fbfdfe)!important;box-shadow:0 10px 24px rgba(18,53,91,.08)}',
    'body.ee-lesson .ehub .opt{border-radius:15px!important;padding:13px 16px!important;min-height:50px;transition:transform .15s,border-color .15s,background .15s}',
    'body.ee-lesson .ehub .opt:hover:not(:disabled){border-color:var(--gc,#0e7c86)!important;transform:translateX(4px)}',
    'body.ee-lesson .ehub .pill{min-height:46px;padding:9px 17px!important;border-radius:99px!important}',
    'body.ee-lesson .ehub .pill:hover:not(:disabled){border-color:var(--gc,#0e7c86)!important}',
    'body.ee-lesson .ehub input.ty,body.ee-lesson .ehub textarea{border-radius:15px!important;padding:12px 14px!important}',
    'body.ee-lesson .ehub input.ty:focus,body.ee-lesson .ehub textarea:focus{border-color:var(--gc,#0e7c86)!important;box-shadow:0 0 0 4px rgba(14,124,134,.14)}',
    'body.ee-lesson .ehub .result{border-radius:22px!important;box-shadow:0 14px 32px rgba(46,158,91,.16)}',
    'body.ee-lesson .ehub .fc .fcc{border-radius:26px!important;background:linear-gradient(140deg,#12355b,var(--gc,#0e7c86))!important;box-shadow:0 18px 40px rgba(18,53,91,.25)}',
    // buttons + prev/next nav
    'body.ee-lesson .ehub .btn{border-radius:99px!important;padding:13px 24px!important;min-height:50px;background:linear-gradient(120deg,#12355b,var(--gc,#0e7c86))!important;box-shadow:0 10px 24px rgba(18,53,91,.22);transition:transform .15s,box-shadow .15s}',
    'body.ee-lesson .ehub .btn:hover{transform:translateY(-2px);box-shadow:0 16px 32px rgba(18,53,91,.28)}',
    'body.ee-lesson .ehub .btn.ghost{background:#eef6f7!important;color:#12355b!important;border:2px solid #d7e8ea;box-shadow:none}',
    'body.ee-lesson .ehub .btn.amber{background:linear-gradient(120deg,#f2b705,#c9930a)!important;color:#3d2900!important}',
    'body.ee-lesson .ehub .nav{margin-top:26px;gap:14px}',
    'body.ee-lesson .ehub .nav .btn{flex:1;max-width:320px;font-size:17px}',
    'body.ee-lesson .ehub .nav .btn:last-child{margin-inline-start:auto;background:linear-gradient(120deg,var(--gc,#0e7c86),#12355b)!important}',
    '@keyframes ee-lrise{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:none}}',
    // mobile: horizontal skills rail
    '@media(max-width:820px){body.ee-lesson .ehub main{padding-left:14px;padding-right:14px}body.ee-lesson .ehub .layout{grid-template-columns:1fr}body.ee-lesson .ehub .steps{position:static;flex-direction:row;overflow-x:auto;padding:12px;-webkit-overflow-scrolling:touch;scrollbar-width:none}body.ee-lesson .ehub .steps::-webkit-scrollbar{display:none}body.ee-lesson .ehub .steps::before{top:auto;bottom:30px;inset-inline:18px;width:auto;height:7px;background:repeating-linear-gradient(90deg,#5fd3dd 0 13px,#bfeef3 13px 26px)}body.ee-lesson .ehub .steps a{flex:0 0 auto;white-space:nowrap}body.ee-lesson .ehub .steps a:hover{transform:translateY(-3px)}body.ee-lesson .ehub .panel{padding:20px 16px!important}.ee-lhead{padding:22px 18px 32px}body.ee-lesson .ehub .nav .btn{max-width:none}}',
    '@media(prefers-reduced-motion:reduce){body.ee-lesson .ehub .panel,.ee-lhead{animation:none!important}body.ee-lesson .ehub .steps a,body.ee-lesson .ehub .btn,body.ee-lesson .ehub .opt,body.ee-lesson .ehub .spk{transition:none!important}}'
  ].join('\n');
  var style = document.createElement('style');
  style.id = 'ee-lesson-style';
  style.textContent = CSS;
  document.head.appendChild(style);

  function skillName(r, app) {
    var on = app.querySelector('.steps a.on .stx b') || app.querySelector('.steps a.on');
    var t = on ? (on.textContent || '').replace(/\s+/g, ' ').trim() : '';
    return t || r.skill;
  }

  function spkButton(text) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'spk ee-spk';
    b.dataset.s = text;
    b.title = 'Listen';
    b.setAttribute('aria-label', 'Listen: ' + text);
    b.textContent = '🔊';
    return b;
  }

  // Vocabulary lists rendered without audio buttons (e.g. Grade 7 word
  // blocks): add the same .spk TTS button Grade 5 tables already use.
  // The platform's own click handler speaks data-s (en-GB) and shows its
  // fallback note when computer voice is unavailable.
  function addVocabAudio(app, r) {
    if (r.skill !== 'vocab' && r.skill !== 'vocabulary') return;
    var panel = app.querySelector('.panel');
    if (!panel) return;
    // a) text word blocks: <div><div><b>word</b> · <span class="ar">…</span></div><div>example</div></div>
    var blocks = panel.querySelectorAll('div');
    for (var i = 0; i < blocks.length; i++) {
      var blk = blocks[i];
      if (blk.dataset.eeSpk || blk.children.length !== 2) continue;
      var line = blk.children[0], ex = blk.children[1];
      if (!line || !ex || line.tagName !== 'DIV' || ex.tagName !== 'DIV') continue;
      var bold = line.querySelector('b'), ar = line.querySelector('.ar');
      if (!bold || !ar || line.querySelector('.spk')) continue;
      var word = (bold.textContent || '').replace(/\s+/g, ' ').trim();
      var example = (ex.textContent || '').replace(/\s+/g, ' ').trim();
      if (!word || !/[A-Za-z]/.test(word)) continue;
      blk.dataset.eeSpk = '1';
      line.insertBefore(spkButton(word), line.firstChild);
      if (example && /[A-Za-z]/.test(example) && !ex.querySelector('.spk')) {
        ex.appendChild(document.createTextNode(' '));
        ex.appendChild(spkButton(example));
      }
    }
    // b) vocabulary tables whose rows have no .spk yet
    var rows = panel.querySelectorAll('table.v tbody tr');
    for (var j = 0; j < rows.length; j++) {
      var cells = rows[j].children;
      if (!cells.length || rows[j].dataset.eeSpk) continue;
      rows[j].dataset.eeSpk = '1';
      var first = cells[0];
      var w = (first.textContent || '').replace(/\s+/g, ' ').trim();
      if (w && /[A-Za-z]/.test(w) && !first.querySelector('.spk')) {
        first.insertBefore(spkButton(w), first.firstChild);
      }
      if (cells.length > 2) {
        var last = cells[cells.length - 1];
        var exText = (last.textContent || '').replace(/\s+/g, ' ').trim();
        if (exText && /[A-Za-z]/.test(exText) && !last.querySelector('.spk')) {
          last.appendChild(document.createTextNode(' '));
          last.appendChild(spkButton(exText));
        }
      }
    }
    // c) example lists without buttons
    var items = panel.querySelectorAll('ul.ex li');
    for (var k = 0; k < items.length; k++) {
      var li = items[k];
      if (li.dataset.eeSpk || li.querySelector('.spk')) continue;
      var t = (li.textContent || '').replace(/\s+/g, ' ').trim();
      if (!t || !/[A-Za-z]/.test(t)) continue;
      li.dataset.eeSpk = '1';
      li.appendChild(document.createTextNode(' '));
      li.appendChild(spkButton(t));
    }
  }

  function decorate() {
    var r = route();
    if (!r || !document.body.classList.contains('ee-lesson')) return;
    var app = document.getElementById('app') || document.querySelector('.ehub main');
    if (!app) return;
    var color = COLORS[r.g] || '#0e7c86';
    document.body.style.setProperty('--gc', color);

    // skill icons on the stations rail
    var links = app.querySelectorAll('.steps a');
    for (var i = 0; i < links.length; i++) {
      var a = links[i];
      if (a.dataset.eeL) continue;
      var seg = ((a.getAttribute('href') || '').split('/').pop() || '').toLowerCase();
      var ic = document.createElement('span');
      ic.className = 'ee-skill-ic';
      ic.setAttribute('aria-hidden', 'true');
      ic.textContent = ICONS[seg] || '⛵';
      var stx = a.querySelector('.stx');
      if (stx) a.insertBefore(ic, stx); else a.appendChild(ic);
      a.dataset.eeL = '1';
    }

    // progress from stations: position + completed checks
    var total = links.length, pos = 0, done = 0;
    for (var j = 0; j < links.length; j++) {
      if (links[j].classList.contains('on')) pos = j + 1;
      if (links[j].querySelector('.ck')) done++;
    }
    var pct = total ? Math.round(((done || pos) / total) * 100) : 0;

    var h1 = app.querySelector('h1');
    var title = h1 ? (h1.textContent || '').replace(/\s+/g, ' ').trim() : '';
    // Arabic unit title sits in a faint div.ar right after the h1, outside
    // the header card: lift it into the card and hide the faint original.
    var arDiv = null, arTitle = '';
    if (h1) {
      var sib = h1.nextElementSibling;
      if (sib && sib.classList.contains('ar') && !sib.classList.contains('ee-lhead')) {
        arDiv = sib;
        arTitle = (sib.textContent || '').replace(/\s+/g, ' ').trim();
        if (arTitle && title.indexOf(arTitle) !== -1) arTitle = '';
      }
    }
    var sig = r.g + '-' + r.term + '-' + r.unit + '-' + r.skill + '-' + title + '-' + arTitle + '-' + pct;
    var head = app.querySelector('.ee-lhead');
    if (!head) {
      head = document.createElement('div');
      head.className = 'ee-lhead';
      var layout = app.querySelector('.layout');
      if (layout && layout.parentNode === app) app.insertBefore(head, layout);
      else if (h1 && h1.parentNode === app) app.insertBefore(head, h1.nextSibling);
      else app.insertBefore(head, app.firstChild);
    }
    if (head.dataset.sig !== sig) {
      head.dataset.sig = sig;
      head.style.setProperty('--gc', color);
      head.innerHTML =
        '<div class="ee-lh-kids" aria-hidden="true">🧒 👧 ⛵</div>' +
        '<div class="ee-lh-title"></div>' +
        (arTitle ? '<div class="ee-lh-ar" dir="rtl" lang="ar"></div>' : '') +
        '<div class="ee-lh-sub">📍 محطة الصف ' + (AR[r.g] || r.g) + ' · Grade ' + r.g +
          ' — Unit ' + r.unit + ' · ' + skillName(r, app) + '</div>' +
        '<span class="ee-lh-badge">' + (r.term === 1 ? 'الفصل الأول · Term 1' : 'الفصل الثاني · Term 2') + '</span>' +
        (total ? '<div class="ee-lh-prog"><div class="ee-lh-bar"><b style="width:' + pct + '%"></b></div>' +
          '<div class="ee-lh-plabel">رحلتك في الوحدة · Your unit journey: ' +
          (done ? done + ' ✓ · ' : '') + 'محطة ' + pos + ' من ' + total + ' · ' + pct + '%</div></div>' : '');
    }
    var tt=head.querySelector('.ee-lh-title'); if(tt) tt.textContent=title||('Unit '+r.unit);
    var at=head.querySelector('.ee-lh-ar'); if(at) at.textContent=arTitle;
    if (h1) h1.classList.add('ee-lh-hide');
    if (arDiv) arDiv.classList.add('ee-lh-ar-hide');
    addVocabAudio(app, r);
  }

  function apply() {
    document.body.classList.toggle('ee-lesson', !!route());
    decorate();
  }
  window.addEventListener('hashchange', function () { setTimeout(apply, 60); setTimeout(apply, 300); });
  var busy = false;
  new MutationObserver(function () {
    if (busy || !document.body.classList.contains('ee-lesson')) return;
    busy = true;
    requestAnimationFrame(function () { decorate(); busy = false; });
  }).observe(document.documentElement, { childList: true, subtree: true });
  apply();
})();
