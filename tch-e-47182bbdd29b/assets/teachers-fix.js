/* Easy English teachers platform — companion fixes v9 — unified icon system — teacher desk interior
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
  function labelNav() {
    /* v37 radical fix: NEVER guess which numbered buttons are the nav.
       v35/v36 guessing still opened platform evaluation for the user.
       The original nav stays exactly as authored; only the teacher's
       own tap operates it. Hub tiles embed section content instead. */
    return;
    /* v36 root fix: v35 still labelled numbered buttons that merely sat
       outside <main> — e.g. a platform-evaluation popup appended to
       <body> — so hub tiles for Preparation/Records/Students could
       click the evaluation instead of the real drawer. Now ONLY one
       complete set counts as the nav: a single container holding
       exactly the seven values 1..7, each once. Among such sets the
       best-scoring wins (semantic nav/footer, fixed/sticky, near the
       bottom of the screen); sets inside main/article/form/dialog or
       mentioning evaluation/rating are penalised. Every other numbered
       button is never labelled, and any stale label is stripped. */
    var numbered = [];
    document.querySelectorAll('button,a').forEach(function (el) {
      var t = (el.textContent || '').trim();
      /* already-labelled drawers carry icon+label text; recover digit */
      if (el.dataset.eeNum && /^[1-7]$/.test(el.dataset.eeNum)) t = el.dataset.eeNum;
      if (!/^[1-7]$/.test(t)) return;
      if (el.closest && el.closest('#ee-hub,#ee-seq,.ee-search-ov,#ee-prep-groups,#ee-g5-prep')) return;
      numbered.push({ el: el, n: t });
    });
    var containers = [];
    numbered.forEach(function (x) {
      var a = x.el.parentElement, depth = 0;
      while (a && a !== document.body && depth < 6) {
        if (containers.indexOf(a) === -1) containers.push(a);
        a = a.parentElement; depth++;
      }
    });
    var best = null, bestScore = -Infinity;
    containers.forEach(function (c, ci) {
      var members = numbered.filter(function (x) { return c.contains(x.el); });
      if (members.length !== 7) return;
      var seen = {};
      for (var i = 0; i < members.length; i++) {
        if (seen[members[i].n]) return;
        seen[members[i].n] = 1;
      }
      var score = ci / 1000;
      if (c.closest && c.closest('nav,footer,header')) score += 50;
      var node = c, fixed = false;
      while (node && node !== document.body) {
        try {
          var p = getComputedStyle(node).position;
          if (p === 'fixed' || p === 'sticky') { fixed = true; break; }
        } catch (e) {}
        node = node.parentElement;
      }
      if (fixed) score += 40;
      try {
        var r = c.getBoundingClientRect();
        if (r.height > 0 && r.top > innerHeight * 0.5 &&
            Math.abs(r.bottom - innerHeight) < 160) score += 30;
      } catch (e) {}
      if (!(c.closest && c.closest('main'))) score += 20;
      if (c.closest && c.closest('main,article,section,form,dialog,[role="dialog"]')) score -= 60;
      if (/تقييم|قيّم|evaluation|rating/i.test(c.textContent || '')) score -= 80;
      /* prefer the smallest (deepest) exact container */
      var d = 0, up = c;
      while (up && up !== document.body) { d++; up = up.parentElement; }
      score += d;
      if (score > bestScore) { bestScore = score; best = members; }
    });
    var real = best || [];
    numbered.forEach(function (x) {
      var el = x.el, t = x.n;
      var isReal = real.some(function (y) { return y.el === el; });
      if (!isReal) {
        if (el.classList.contains('ee-drawer')) {
          el.classList.remove('ee-drawer', 'ee-active');
          delete el.dataset.eeNum; delete el.dataset.eeNavReal; delete el.dataset.ee;
          el.querySelectorAll('.ee-nav-icon,.ee-nav-label').forEach(function (s) { s.remove(); });
          el.removeAttribute('aria-label');
        }
        return;
      }
      el.dataset.eeNavReal = '1';
      if (el.dataset.ee) return;
      el.dataset.ee = '1';
      el.classList.add('ee-drawer');
      el.style.setProperty('--ee-c', DRAWER_COLORS[+t - 1] || '#0e7c86');
      var ic = document.createElement('span');
      ic.className = 'ee-nav-icon'; ic.textContent = DRAWER_ICONS[+t - 1] || '•';
      el.insertBefore(ic, el.firstChild);
      var s = document.createElement('span');
      s.className = 'ee-nav-label';
      s.textContent = LABELS[+t - 1] || '';
      el.appendChild(s);
      el.setAttribute('aria-label', s.textContent); el.dataset.eeNum = t;
      el.addEventListener('click', function () { markActive(t); });
      try { if (sessionStorage.getItem('ee:drawer') === t) el.classList.add('ee-active'); } catch (e) {}
    });
  }

  /* 4) Broken internal PDF links -> dated in-preparation badge, no 404 */
  var checked = {};
  function guardLinks() {
    document.querySelectorAll('a[href$=".pdf"]').forEach(function (a) {
      var href = a.getAttribute('href');
      if (!href || /^https?:\/\//.test(href) || checked[href]) return;
      checked[href] = true;
      fetch(href, { method: 'HEAD' }).then(function (r) {
        if (!r.ok) {
          a.classList.add('ee-coming');
          var b = document.createElement('span');
          b.className = 'ee-badge'; b.textContent = COMING;
          a.appendChild(b);
        }
      }).catch(function () { /* offline: leave link as-is */ });
    });
  }

  /* 5) Planner persistence: save table inputs/checkboxes locally by route.
        Generic and additive; never touches grade-recording data. */
  function planner() {
    var key = 'ee:planner:' + location.hash;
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
    var h1 = document.querySelector('main h1, h1');
    if (h1 && !h1.dataset.eeWelcome) {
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
      if (el.dataset.eeIcon || el.classList.contains('ee-drawer')) return;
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
    document.querySelectorAll('.ee-drawer').forEach(function(d){d.classList.toggle('ee-active',d.dataset.eeNum===String(n));});}
  var SECTIONS=[
    {n:'1',t:'Guides · أدلة المعلم',k:'guides teacher guide أدلة دليل المعلم مكتبة',c:'#12355b'},
    {n:'2',t:'Noor · منصة نور',k:'noor نور منصة نور دخول',c:'#0e7c86'},
    {n:'3',t:'Preparation · مكتبة التحاضير',k:'preparation تحضير تحاضير إعداد دروس مخطط وحدة',c:'#e07b1f'},
    {n:'4',t:'Records · رصد الدرجات',k:'records grades رصد درجات طلابي علامات',c:'#7b4fa6'},
    {n:'5',t:'Record Files · ملفات رصد جاهزة',k:'record files ملفات رصد جاهزة طباعة سجلات',c:'#2e9e5b'},
    {n:'6',t:'Writing · أنواع الكتابة',k:'writing كتابة أنواع الكتابة تعبير',c:'#2696dc'},
    {n:'7',t:'Students · منصة الطالب',k:'students student طلاب طالب منصة الطلاب',c:'#c9930a'},
    {n:'',t:'Listening · نصوص الاستماع',k:'listening استماع نصوص صوت',c:'#0e7c86'},
    {n:'',t:'Planner · مخطط الوحدة',k:'planner مخطط وحدة توزيع أسابيع',c:'#12355b'}
  ];
  function norm(x){return (x||'').toLowerCase().replace(/[ً-ٰٟ]/g,'').replace(/[إأآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').trim();}
  function clickDrawer(n){/* v37: never synthetically click numbered/unknown buttons */return false;}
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
        if(el.closest('.ee-search-ov')||el.classList.contains('ee-drawer'))return;
        var t=(el.textContent||'').replace(/\s+/g,' ').trim();
        if(!t||t.length<3||t.length>90||seen[t])return;seen[t]=1;
        out.push({t:t,k:t,c:'#0e7c86',el:el,sub:'في هذه الصفحة · On this page'});
      });return out.slice(0,60);
    }
    function render(){
      var q=norm(inp.value),items=SECTIONS.map(function(x){return{t:x.t,k:x.t+' '+x.k,c:x.c,n:x.n,sub:x.n?('قسم '+x.n+' · Section '+x.n):'كلمة مفتاحية'};}).concat(pageItems());
      var hits=q?items.filter(function(x){return norm(x.k).indexOf(q)>-1||q.split(/\s+/).every(function(w){return norm(x.k).indexOf(w)>-1;});}):items.slice(0,9);
      box.innerHTML=hits.length?'':'<p style="margin-top:14px">لا نتائج · No results</p>';
      hits.slice(0,24).forEach(function(x){
        var b=document.createElement('button');b.type='button';b.className='ee-res';b.style.setProperty('--ee-c',x.c);
        b.innerHTML='<span><b></b><small></small></span>';
        b.querySelector('b').textContent=x.t;b.querySelector('small').textContent=x.sub;
        b.onclick=function(){close();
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
    document.querySelectorAll('.ee-drawer').forEach(function(d){
      if(d.getAttribute('aria-current')||d.classList.contains('active'))markActive(d.dataset.eeNum);});
  }
  document.addEventListener('keydown',function(e){
    if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'&&!document.getElementById('gate')){e.preventDefault();openSearch();}});


  /* 7) Interactive Lessons card (after login only) — v24: grades grouped
        in fours (1-4, 5-8, 9-12) to keep the home page organised. */
  function lessonsCard(){
    if(document.getElementById('gate')||document.getElementById('ee-lessons'))return;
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
  function run() { fixLogo(); labelNav(); guardLinks(); planner(); decorate(); v7ui(); lessonsCard(); }
  new MutationObserver(run).observe(document.body, { childList: true, subtree: true });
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
  var tick = false;
  new MutationObserver(function () {
    if (tick) return; tick = true;
    requestAnimationFrame(function () { tick = false; lazy(); });
  }).observe(document.body, { childList: true, subtree: true });
})();

/* v25 approved entry sequence — password gate first (untouched), then after
   login: welcome chalkboard -> platform mission -> seven numbered icons.
   Overlay only; search, Interactive Lessons and all sections stay intact. */
(function () {
  'use strict';
  var LABELS = ['Guides','Noor','Preparation','Records','Record Files','Writing','Students'];
  var AR = ['أدلة المعلم','منصة نور','التحضير','رصد الدرجات','ملفات رصد جاهزة','أنواع الكتابة','منصة الطالب'];
  var ICONS = ['📘','🌙','✎','☰','🗂️','✒️','🎓'];
  var COLORS = ['#12355b','#0e7c86','#e07b1f','#7b4fa6','#2e9e5b','#2696dc','#c9930a'];
  var shown = false;
  function done(){ try{sessionStorage.setItem('ee:seq','1');}catch(e){} var o=document.getElementById('ee-seq'); if(o)o.remove(); }
  function stepDots(n){ return [1,2,3].map(function(i){return '<span style="width:11px;height:11px;border-radius:50%;display:inline-block;margin:0 4px;background:'+(i===n?'#f2b705':'rgba(255,255,255,.35)')+'"></span>';}).join(''); }
  function shell(step, inner){
    var o=document.getElementById('ee-seq');
    if(!o){ o=document.createElement('div'); o.id='ee-seq'; document.body.appendChild(o); }
    o.setAttribute('dir','rtl');
    o.style.cssText='position:fixed;inset:0;z-index:10003;overflow:auto;background:linear-gradient(160deg,#fdf6e7,#eef5f6);display:flex;align-items:center;justify-content:center;padding:18px;font-family:inherit';
    o.innerHTML='<div style="max-width:860px;width:100%;text-align:center">'
      +'<div aria-hidden="true" style="margin-bottom:14px">'+stepDots(step)+'</div>'+inner+'</div>';
    var b=o.querySelector('[data-ee-next]'); if(b)b.focus();
    return o;
  }
  var BTN='background:linear-gradient(135deg,#f2b705,#e07b1f);color:#12355b;border:0;border-radius:999px;padding:15px 34px;font-size:18px;font-weight:900;cursor:pointer;box-shadow:0 12px 26px rgba(18,53,91,.28);min-height:54px';
  var SKIP='<div style="margin-top:16px"><button type="button" data-ee-skip style="background:none;border:0;color:#55707f;font-size:14px;font-weight:700;cursor:pointer;text-decoration:underline">تخطي والدخول مباشرة</button></div>';
  function welcome(){
    var q=['«التعليم هو أقوى سلاح يمكنك استخدامه لتغيير العالم.»','«المعلم الجيد يلهم الأمل ويشعل الخيال ويغرس حب التعلم.»','«ازرع اليوم في طلابك ما تريد أن تحصده غداً.»'][new Date().getDate()%3];
    var o=shell(1,'<div style="background:linear-gradient(120deg,#12355b,#0e4a63 60%,#0e7c86);border:8px solid #8a5a2b;outline:2px dashed rgba(255,255,255,.35);outline-offset:-16px;border-radius:28px;padding:clamp(28px,6vw,52px);color:#fff;box-shadow:0 22px 48px rgba(18,53,91,.32)">'
      +'<div style="font-size:52px" aria-hidden="true">🍎</div>'
      +'<h1 style="color:#fff !important;margin:8px 0 6px;font-size:clamp(30px,6vw,46px)">أهلاً بك، أستاذ ياسر</h1>'
      +'<p style="color:#ffe9a8;font-size:19px;margin:0 0 14px" dir="ltr">Welcome, Mr. Yasser · Easy English Teachers Platform</p>'
      +'<p style="color:#fff;font-size:17px;line-height:1.9;margin:0 auto 26px;max-width:560px">'+q+'</p>'
      +'<button type="button" data-ee-next style="'+BTN+'">ادخل المنصة ←</button></div>'+SKIP);
    o.querySelector('[data-ee-next]').onclick=mission;
    o.querySelector('[data-ee-skip]').onclick=done;
  }
  function mission(){
    var o=shell(2,'<div style="background:#fff;border:1px solid #e3ebef;border-top:8px solid #f2b705;border-radius:28px;padding:clamp(28px,6vw,48px);box-shadow:0 22px 48px rgba(18,53,91,.16)">'
      +'<div style="font-size:48px" aria-hidden="true">🎯</div>'
      +'<h1 style="color:#12355b !important;margin:8px 0 6px;font-size:clamp(28px,5vw,40px)">رسالة المنصة</h1>'
      +'<p style="color:#0e7c86;font-weight:800;margin:0 0 18px" dir="ltr">Our Mission</p>'
      +'<p style="color:#16324a;font-size:18px;line-height:2;margin:0 auto 14px;max-width:620px">أن نجعل تعليم اللغة الإنجليزية أوضح وأمتع وأقرب إلى الطالب، وأن نضع بين يدي المعلم كل ما يحتاجه في مكان واحد: الأدلة، والتحضير، والرصد، والكتابة، والدروس التفاعلية.</p>'
      +'<p style="color:#55707f;font-size:15px;line-height:1.8;margin:0 auto 26px;max-width:620px" dir="ltr">Making English teaching clearer and more joyful, with everything the teacher needs in one place.</p>'
      +'<button type="button" data-ee-next style="'+BTN+'">إلى أقسام المنصة ←</button></div>'+SKIP);
    o.querySelector('[data-ee-next]').onclick=icons;
    o.querySelector('[data-ee-skip]').onclick=done;
  }
  function icons(){
    var G=[['prep','✎','التحاضير والدروس','Preparation & Lessons','#e07b1f'],
           ['store','🛍️','Activity Store','متجر الأنشطة','#0e7c86'],
           ['today','🗓️','لوحة اليوم','Today Board','#12355b'],
           ['records','🗂️','السجلات والأدوات','Records & Tools','#7b4fa6'],
           ['students','🎓','الطلاب','Students','#c9930a']];
    var tiles=G.map(function(g){
      return '<button type="button" data-ee-group="'+g[0]+'" style="background:#fff;border:1px solid #e0e9ed;border-top:6px solid '+g[4]+';border-radius:22px;padding:22px 10px 18px;cursor:pointer;box-shadow:0 10px 24px rgba(18,53,91,.12);min-height:140px;color:#12355b">'
        +'<span style="display:block;font-size:38px;line-height:1.1" aria-hidden="true">'+g[1]+'</span>'
        +'<span style="display:block;font-weight:900;font-size:18px;margin-top:6px">'+g[2]+'</span>'
        +'<small style="display:block;color:#55707f;margin-top:3px" dir="ltr">'+g[3]+'</small></button>';
    }).join('');
    var o=shell(3,'<h1 style="color:#12355b !important;margin:0 0 6px;font-size:clamp(28px,5vw,40px)">أقسام المنصة</h1>'
      +'<p style="color:#55707f;margin:0 0 22px">اختر قسماً للبدء · <span dir="ltr">Choose a section</span></p>'
      +'<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:14px">'+tiles+'</div>'+SKIP);
    o.querySelectorAll('[data-ee-group]').forEach(function(b){
      b.onclick=function(){
        try{sessionStorage.setItem('ee:hubGroup',b.getAttribute('data-ee-group'));}catch(e){}
        done();
      };
    });
    o.querySelector('[data-ee-skip]').onclick=done;
  }
  function check(){
    if(document.getElementById('gate')){ shown=false; try{sessionStorage.removeItem('ee:seq');}catch(e){} return; }
    if(shown||document.getElementById('ee-seq'))return;
    try{ if(sessionStorage.getItem('ee:seq')==='1')return; }catch(e){}
    shown=true; welcome();
  }
  new MutationObserver(check).observe(document.body,{childList:true,subtree:true});
  check();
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
    /* sequence overlay polish */
    '#ee-seq>div{animation:eeRise .45s ease both}' +
    '#ee-seq button{transition:transform .2s ease,box-shadow .2s ease}' +
    '@media(hover:hover){#ee-seq button:hover{transform:translateY(-3px)}}' +
    '#ee-seq button:focus-visible{outline:3px solid #f2b705;outline-offset:3px}' +
    /* search + fabs */
    '.ee-fab{min-height:54px;font-size:16px;border-width:3px}' +
    '.ee-search-box{border-radius:28px;border-top:8px solid #f2b705;animation:eeRise .3s ease both}' +
    '.ee-res{min-height:56px;border-radius:18px}' +
    'body.ee-inside input,body.ee-inside select,body.ee-inside textarea{min-height:48px;font-size:16px}' +
    'body.ee-inside table{border-radius:22px;overflow:hidden}' +
    'body.ee-inside th{background:linear-gradient(120deg,#12355b,#0e4a63)}' +
    '@media(prefers-reduced-motion:reduce){body.ee-inside main,#ee-lessons,#ee-seq>div,.ee-search-box{animation:none}body.ee-inside .ee-welcome{animation:none}}';
  document.head.appendChild(css);
  /* navigation: keep active drawer in view, announce current section */
  function navPolish(){
    document.querySelectorAll('.ee-drawer').forEach(function(d){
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
      '<a href="' + URL + '" target="_blank" rel="noopener" style="display:inline-flex;align-items:center;gap:10px;background:linear-gradient(135deg,#e07b1f,#c45f0e);color:#fff;font-weight:900;font-size:17px;padding:14px 22px;border-radius:18px;text-decoration:none;border:2px solid #f2b705;min-height:54px;direction:ltr">📘 Grade 5 · Term 1 Lesson Preparation <span style="font-size:13px;font-weight:700">106 pages · Protected PDF ⬇</span></a>';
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
    var d = document.querySelector('.ee-drawer.ee-active');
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
    } else {
      if (lessons) lessons.style.display = '';
      if (coverage) coverage.style.display = '';
      if (prep) prep.style.display = (a === '' ? '' : 'none');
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
    'body.ee-prep-view #ee-g5-prep{display:block !important}';
  document.head.appendChild(css);

  var intent = ''; /* 'prep' | 'other' | 'home' from last navigation click */
  function norm(x){return (x||'').replace(/\s+/g,' ').trim().toLowerCase();}
  var PREP_RE = /preparation|مكتبة التحاضير|التحاضير|التحضير/;
  var OTHER_RE = /guides|أدلة المعلم|noor|منصة نور|records|رصد الدرجات|record files|ملفات رصد|writing|أنواع الكتابة|students|منصة الطالب|listening|الاستماع|planner|مخطط الوحدة|exam|بنك الامتحانات/;
  var HOME_RE = /أهلاً بك|welcome|teacher library|مكتبة المعلم|sources and tools|المصادر والأدوات/;

  function headingView() {
    var heads = document.querySelectorAll('main h1, main h2');
    for (var i = 0; i < heads.length; i++) {
      var h = heads[i];
      if (h.closest('#ee-g5-prep,#ee-lessons,#ee-coverage,#ee-seq,.ee-search-ov')) continue;
      var t = norm(h.textContent);
      if (!t) continue;
      if (PREP_RE.test(t)) return 'prep';
      if (HOME_RE.test(t)) return 'home';
      if (OTHER_RE.test(t)) return 'other';
      return ''; /* first real heading is something else: not definitive */
    }
    return '';
  }
  function drawerView() {
    var d = document.querySelector('.ee-drawer.ee-active');
    if (d && d.dataset.eeNum) return d.dataset.eeNum === '3' ? 'prep' : 'other';
    return '';
  }
  function hashView() {
    var h = norm(location.hash);
    if (/prep|تحضير/.test(h)) return 'prep';
    return '';
  }
  function resolveView() {
    return headingView() || hashView() || intent || drawerView() || '';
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
      '<a href="' + URL + '" target="_blank" rel="noopener" style="display:inline-flex;align-items:center;gap:10px;background:linear-gradient(135deg,#e07b1f,#c45f0e);color:#fff;font-weight:900;font-size:17px;padding:14px 22px;border-radius:18px;text-decoration:none;border:2px solid #f2b705;min-height:54px;direction:ltr">📘 Grade 5 · Term 1 Lesson Preparation <span style="font-size:13px;font-weight:700">106 pages · Protected PDF ⬇</span></a>';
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
      if (view === 'prep') {
        document.body.classList.add('ee-prep-view');
        if (lessons) lessons.style.setProperty('display', 'none', 'important');
        if (coverage) coverage.style.setProperty('display', 'none', 'important');
        prep.style.removeProperty('display');
        if (!document.getElementById('ee-prep-groups') &&
            (prep.parentNode !== main || main.firstChild !== prep)) {
          main.insertBefore(prep, main.firstChild);
        }
      } else {
        document.body.classList.remove('ee-prep-view');
        if (lessons) lessons.style.removeProperty('display');
        if (coverage) coverage.style.removeProperty('display');
        /* prep card: visible on home/unknown, hidden in other sections */
        prep.style.display = (view === 'other') ? 'none' : '';
      }
    } finally { applying = false; }
  }

  document.addEventListener('click', function (e) {
    var el = e.target.closest && e.target.closest('button,a,[data-ee-go]');
    if (el && !el.closest('#ee-g5-prep,#ee-lessons,#ee-coverage,.ee-search-ov')) {
      var go = el.getAttribute && el.getAttribute('data-ee-go');
      if (go) intent = (go === '3') ? 'prep' : 'other';
      else if (el.classList && el.classList.contains('ee-drawer') && el.dataset.eeNum) {
        intent = (el.dataset.eeNum === '3') ? 'prep' : 'other';
      } else {
        var t = norm(el.textContent);
        if (t.length <= 140 && PREP_RE.test(t)) intent = 'prep';
        else if (t.length <= 140 && OTHER_RE.test(t)) intent = 'other';
        else if (t.length <= 140 && HOME_RE.test(t)) intent = 'home';
      }
    }
    [0, 80, 300, 800].forEach(function (ms) { setTimeout(sync, ms); });
  }, true);
  window.addEventListener('hashchange', function () { setTimeout(sync, 60); setTimeout(sync, 350); });

  var t = false;
  new MutationObserver(function () {
    if (t) return; t = true;
    requestAnimationFrame(function () { t = false; sync(); });
  }).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] });
  setInterval(sync, 700);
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

  function chip(grade, term) {
    if (grade === 5 && term === 1) {
      return '<a class="ee-pg-chip" href="' + G5_URL + '" target="_blank" rel="noopener">' +
        '📘 Grade 5 · Term 1 — 106 pages · Protected PDF ⬇</a>';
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
  setInterval(sync, 700);
  sync();
})();

/* v35 records/evaluation click fix + v34 grouped homepage (inside only, after login + entry sequence).
   Five big icons only; each opens its own page. The seven drawers keep
   reaching their real current content; Activity Store (worksheet
   generator first, then the eight sections) and the Today Board live
   in ./hub/ embedded isolated. Gate and locked exam bank untouched.
   The old v33 Today card and its supervisor notice are removed. */
(function () {
  'use strict';
  var GROUPS = [
    { id:'prep', icon:'✎', ar:'التحاضير والدروس', en:'Preparation & Lessons', c:'#e07b1f',
      tiles:[['1','📘','Guides','أدلة المعلم'],['2','🌙','Noor','منصة نور'],
             ['3','✎','Preparation','التحضير'],['6','✒️','Writing','أنواع الكتابة'],
             ['lessons','🎬','Interactive Lessons','الدروس التفاعلية']] },
    { id:'store', icon:'🛍️', ar:'Activity Store', en:'متجر الأنشطة', c:'#0e7c86', frame:'./hub/?view=store' },
    { id:'today', icon:'🗓️', ar:'لوحة اليوم', en:'Today Board', c:'#12355b', frame:'./hub/?view=today' },
    { id:'records', icon:'🗂️', ar:'السجلات والأدوات', en:'Records & Tools', c:'#7b4fa6',
      tiles:[['4','☰','Records','رصد الدرجات'],['5','🗂️','Record Files','ملفات رصد جاهزة']] },
    { id:'students', icon:'🎓', ar:'الطلاب', en:'Students', c:'#c9930a',
      tiles:[['7','🎓','Students','منصة الطالب']] }
  ];
  var LESSONS = [['🌱','Grades 1–4','الصفوف 1 إلى 4','./lessons/grades-1-4/','قيد الإعداد'],
                 ['🌿','Grades 5–8','الصفوف 5 إلى 8','./lessons/grades-5-8/','Grade 8 · Unit 4 + Unit 5 ▶'],
                 ['🌳','Grades 9–12','الصفوف 9 إلى 12','./lessons/grades-9-12/','قيد الإعداد']];
  var stack = ['home'], pos = 0, shownOnce = false;

  var css = document.createElement('style');
  css.id = 'ee-hub-css';
  css.textContent =
    '#ee-hub{position:fixed;inset:0;z-index:10004;overflow:auto;direction:rtl;' +
    'background:linear-gradient(160deg,#fdf6e7,#eef5f6);padding:14px;font-family:inherit}' +
    '#ee-hub .ee-hub-in{max-width:980px;margin:0 auto}' +
    '#ee-hub .ee-hub-nav{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-bottom:8px}' +
    '#ee-hub .ee-hub-nav button{background:#fff;border:2px solid #0e7c86;color:#12355b;' +
    'border-radius:999px;padding:10px 20px;font-weight:900;font-size:16px;cursor:pointer;min-height:48px}' +
    '#ee-hub .ee-hub-nav button:disabled{opacity:.4;cursor:default}' +
    '#ee-hub .ee-hub-crumbs{color:#55707f;font-weight:700;font-size:15px;margin-bottom:14px}' +
    '#ee-hub h1{color:#12355b !important;text-align:center;margin:10px 0 4px;font-size:clamp(26px,5vw,38px)}' +
    '#ee-hub .ee-hub-sub{text-align:center;color:#55707f;margin:0 0 22px;font-size:16px}' +
    '#ee-hub .ee-hub-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:14px}' +
    '#ee-hub .ee-hub-card{background:#fff;border:1px solid #e0e9ed;border-top:7px solid var(--ee-c,#0e7c86);' +
    'border-radius:24px;padding:26px 12px 20px;cursor:pointer;box-shadow:0 12px 28px rgba(18,53,91,.13);' +
    'min-height:168px;color:#12355b;text-align:center;text-decoration:none;display:block}' +
    '#ee-hub .ee-hub-card .ic{display:block;font-size:46px;line-height:1.1}' +
    '#ee-hub .ee-hub-card b{display:block;font-size:20px;font-weight:900;margin-top:8px}' +
    '#ee-hub .ee-hub-card small{display:block;color:#55707f;margin-top:4px;font-size:14px}' +
    '#ee-hub iframe{width:100%;height:calc(100vh - 150px);min-height:560px;border:0;' +
    'border-radius:20px;background:#eef3f7;box-shadow:0 12px 28px rgba(18,53,91,.13)}' +
    '#ee-hub-btn{position:fixed;top:14px;inset-inline-start:14px;z-index:10001;' +
    'background:linear-gradient(135deg,#12355b,#0e7c86);color:#fff;border:2px solid #f2b705;' +
    'border-radius:999px;padding:10px 18px;font-weight:900;font-size:15px;cursor:pointer;' +
    'box-shadow:0 10px 24px rgba(18,53,91,.3);min-height:48px}';
  document.head.appendChild(css);

  function group(id){ for (var i=0;i<GROUPS.length;i++) if (GROUPS[i].id===id) return GROUPS[i]; return null; }
  function tileOf(view){
    if (!view || view.indexOf('tile:')!==0) return null;
    var t = view.slice(5);
    for (var i=0;i<GROUPS.length;i++){ var g=GROUPS[i]; if(!g.tiles) continue;
      for (var j=0;j<g.tiles.length;j++) if (g.tiles[j][0]===t) return {g:g,t:g.tiles[j]}; }
    return null;
  }
  function title(view){
    if (view==='home') return 'الرئيسية';
    if (view==='lessons') return 'Interactive Lessons';
    var tv = tileOf(view); if (tv) return tv.t[2];
    var g = group(view); return g ? g.ar : view;
  }
  function crumbs(){
    var parts = [];
    for (var i=0;i<=pos;i++) parts.push(title(stack[i]));
    return parts.join(' ‹ ');
  }

  /* v37: tile pages live INSIDE the hub. Section content is embedded
     by matching its real heading text (labels confirmed by Yasser);
     numbered buttons are never clicked, evaluation is never touched.
     Interactive tools that only exist in the encrypted interior get
     an honest reveal button: the teacher taps the original nav icon
     himself, which always works. */
  var TILE_KEYS = {
    '1':['guides','أدلة المعلم','دليل المعلم'],
    '2':['noor','منصة نور','نور'],
    '3':['preparation','التحضير','التحاضير'],
    '4':['records','رصد الدرجات','السجلات'],
    '5':['record files','ملفات رصد','ملفات السجلات'],
    '6':['writing','أنواع الكتابة','الكتابة'],
    '7':['students','منصة الطالب','الطلاب']
  };
  function badText(t){ return /تقييم|قيّم|evaluation|rating|بنك الامتحانات|exam bank/i.test(t||''); }
  function sectionClone(t){
    var keys = TILE_KEYS[t] || [], heads = document.querySelectorAll('h1,h2,h3,h4');
    for (var i=0;i<heads.length;i++){
      var h = heads[i];
      if (h.closest && h.closest('#ee-hub,#ee-seq,.ee-search-ov,#ee-prep-groups,#ee-lessons,#ee-coverage')) continue;
      var ht = (h.textContent||'').replace(/\s+/g,' ').trim().toLowerCase();
      if (!ht || ht.length>90 || badText(ht)) continue;
      var hit = keys.some(function(k){ return ht.indexOf(k.toLowerCase())>-1; });
      if (!hit) continue;
      var node = h, best = null, depth = 0;
      while (node && node !== document.body && depth < 5){
        node = node.parentElement; depth++;
        if (!node || node.tagName==='MAIN' || node.tagName==='BODY') break;
        if (badText(node.textContent)) break;
        var links = node.querySelectorAll('a[href]').length;
        var txt = (node.textContent||'').length;
        if (links>=1 && txt>80 && txt<30000) best = node;
        if (txt>=30000) break;
      }
      if (!best) continue;
      var clone = best.cloneNode(true);
      clone.querySelectorAll('script,iframe,object,embed').forEach(function(x){ x.remove(); });
      clone.querySelectorAll('[id]').forEach(function(x){ x.removeAttribute('id'); });
      clone.removeAttribute('id');
      clone.querySelectorAll('button').forEach(function(b){
        /* cloned buttons have no handlers; make them honest links-free labels */
        if (!b.closest('a')) { b.disabled = true; b.title = 'افتح القسم في المنصة الأصلية لاستخدام الأدوات'; }
      });
      return clone;
    }
    return null;
  }
  function restorePrep(){
    var pg = document.getElementById('ee-prep-groups');
    if (pg && pg.closest && pg.closest('#ee-hub')){
      pg.style.display = '';
      var main = document.querySelector('main') || document.body;
      main.insertBefore(pg, main.firstChild);
    }
  }
  function revealOriginal(t, label){
    close(); restorePrep();
    var old = document.getElementById('ee-reveal-note'); if (old) old.remove();
    var note = document.createElement('div'); note.id = 'ee-reveal-note';
    note.setAttribute('role','status');
    note.style.cssText = 'position:fixed;top:14px;left:50%;transform:translateX(-50%);z-index:10005;'+
      'background:#12355b;color:#fff;border:2px solid #f2b705;border-radius:16px;padding:14px 18px;'+
      'font-weight:800;font-size:16px;box-shadow:0 14px 34px rgba(18,53,91,.4);max-width:min(92vw,560px);text-align:center;direction:rtl';
    note.innerHTML = 'اضغط أيقونة <b dir="ltr">' + t + ' · ' + label + '</b> في شريط التنقل الأصلي بنفسك لفتح القسم كاملاً ' +
      '<button type="button" style="margin-inline-start:10px;background:#f2b705;border:0;border-radius:999px;padding:6px 16px;font-weight:900;cursor:pointer">حاضر</button>';
    note.querySelector('button').onclick = function(){ note.remove(); };
    document.body.appendChild(note);
    setTimeout(function(){ if (note.parentNode) note.remove(); }, 25000);
    window.scrollTo({top:0,behavior:'smooth'});
  }
  function render(){
    var o = document.getElementById('ee-hub'); if (!o) return;
    var view = stack[pos], g = group(view), body = '', tv = tileOf(view);
    if (view !== 'tile:3') restorePrep();
    if (view === 'home') {
      body = '<h1>أقسام المنصة</h1><p class="ee-hub-sub">اختر قسماً · <span dir="ltr">Choose a section</span></p>' +
        '<div class="ee-hub-grid">' + GROUPS.map(function (x) {
          return '<button type="button" class="ee-hub-card" data-ee-hub-go="' + x.id + '" style="--ee-c:' + x.c + '">' +
            '<span class="ic">' + x.icon + '</span><b>' + x.ar + '</b><small dir="ltr">' + x.en + '</small></button>';
        }).join('') + '</div>';
    } else if (g && g.frame) {
      body = '<h1>' + g.icon + ' ' + g.ar + '</h1><p class="ee-hub-sub" dir="ltr">' + g.en + '</p>' +
        '<iframe title="' + g.ar + '" src="' + g.frame + '"></iframe>';
    } else if (view === 'lessons') {
      body = '<h1>🎬 Interactive Lessons</h1><p class="ee-hub-sub">دروس ويب خفيفة تفاعلية — كل أربع صفوف في أيقونة</p>' +
        '<div class="ee-hub-grid">' + LESSONS.map(function (l) {
          return '<a class="ee-hub-card" href="' + l[3] + '" style="--ee-c:#0e7c86">' +
            '<span class="ic">' + l[0] + '</span><b dir="ltr">' + l[1] + '</b><small>' + l[2] + ' · ' + l[4] + '</small></a>';
        }).join('') + '</div>';
    } else if (tv) {
      body = '<h1>' + tv.t[1] + ' <span dir="ltr">' + tv.t[0] + ' · ' + tv.t[2] + '</span></h1>' +
        '<p class="ee-hub-sub">' + tv.t[3] + '</p>' +
        '<div id="ee-tile-body" style="background:#fff;border:1px solid #e0e9ed;border-radius:20px;padding:18px;box-shadow:0 12px 28px rgba(18,53,91,.1)"></div>' +
        '<p style="text-align:center;margin:18px 0 0"><button type="button" data-ee-reveal style="background:linear-gradient(135deg,#12355b,#0e7c86);color:#fff;border:2px solid #f2b705;border-radius:999px;padding:12px 26px;font-weight:900;font-size:16px;cursor:pointer;min-height:52px">افتح القسم كاملاً في المنصة الأصلية</button></p>';
    } else if (g) {
      body = '<h1>' + g.icon + ' ' + g.ar + '</h1><p class="ee-hub-sub" dir="ltr">' + g.en + '</p>' +
        '<div class="ee-hub-grid">' + g.tiles.map(function (t) {
          return '<button type="button" class="ee-hub-card" data-ee-hub-tile="' + t[0] + '" style="--ee-c:' + g.c + '">' +
            '<span class="ic">' + t[1] + '</span><b dir="ltr">' + (t[0].length===1 ? t[0] + ' · ' : '') + t[2] + '</b>' +
            '<small>' + t[3] + '</small></button>';
        }).join('') + '</div>';
    }
    o.innerHTML = '<div class="ee-hub-in">' +
      '<div class="ee-hub-nav">' +
      '<button type="button" data-ee-hub-back' + (pos<=0?' disabled':'') + '>→ رجوع</button>' +
      '<button type="button" data-ee-hub-fwd' + (pos>=stack.length-1?' disabled':'') + '>تقدّم ←</button>' +
      '<button type="button" data-ee-hub-home>⌂ رئيسية</button></div>' +
      '<div class="ee-hub-crumbs">' + crumbs() + '</div>' + body + '</div>';
    o.querySelector('[data-ee-hub-back]').onclick = function(){ if (pos>0){ pos--; render(); } };
    o.querySelector('[data-ee-hub-fwd]').onclick = function(){ if (pos<stack.length-1){ pos++; render(); } };
    o.querySelector('[data-ee-hub-home]').onclick = function(){ go('home'); };
    o.querySelectorAll('[data-ee-hub-go]').forEach(function (b) {
      b.onclick = function(){ go(b.getAttribute('data-ee-hub-go')); };
    });
    o.querySelectorAll('[data-ee-hub-tile]').forEach(function (b) {
      b.onclick = function(){
        var t = b.getAttribute('data-ee-hub-tile');
        if (t === 'lessons') { go('lessons'); return; }
        /* v37: embedded section page inside the hub; no synthetic
           click on any numbered button, evaluation never opened. */
        try { sessionStorage.setItem('ee:drawer', t); } catch (e) {}
        go('tile:' + t);
      };
    });
    var revealBtn = o.querySelector('[data-ee-reveal]');
    if (revealBtn && tv) revealBtn.onclick = function(){ revealOriginal(tv.t[0], tv.t[2]); };
    if (tv) {
      var host = o.querySelector('#ee-tile-body');
      var pg = tv.t[0]==='3' ? document.getElementById('ee-prep-groups') : null;
      if (pg) { pg.style.display = 'block'; host.appendChild(pg); }
      else {
        var clone = sectionClone(tv.t[0]);
        if (clone) host.appendChild(clone);
        else host.innerHTML = '<p style="margin:0;font-size:17px;line-height:1.9;color:#43586b">قسم <b dir="ltr">' +
          tv.t[2] + '</b> يعيش داخل المنصة الأصلية بأدواته التفاعلية. اضغط الزر تحت، ثم اضغط أيقونة <b dir="ltr">' +
          tv.t[0] + ' · ' + tv.t[2] + '</b> في شريط التنقل الأصلي بنفسك — ولن يفتح تقييم المنصة.</p>';
      }
    }
    o.scrollTop = 0;
  }
  function go(view){
    if (view === stack[pos]) { render(); return; }
    stack = stack.slice(0, pos + 1); stack.push(view); pos++;
    render();
  }
  function open(view){
    if (!document.getElementById('ee-hub')) {
      var o = document.createElement('div'); o.id = 'ee-hub';
      o.setAttribute('role','dialog'); o.setAttribute('aria-label','أقسام منصة المعلمين');
      document.body.appendChild(o);
    }
    if (view && view !== 'home') { stack = ['home', view]; pos = 1; }
    else if (view === 'home') { stack = ['home']; pos = 0; }
    render();
  }
  function close(){ restorePrep(); var o = document.getElementById('ee-hub'); if (o) o.remove(); }
  function homeBtn(){
    var inside = !document.getElementById('gate') && document.body.classList.contains('ee-inside');
    var b = document.getElementById('ee-hub-btn');
    if (!inside) { if (b) b.remove(); close(); shownOnce = false; return; }
    if (!b) {
      b = document.createElement('button'); b.type = 'button'; b.id = 'ee-hub-btn';
      b.textContent = '⌂ الرئيسية';
      b.onclick = function(){ open('home'); };
      document.body.appendChild(b);
    }
    /* first entry: after the welcome/mission sequence finishes,
       the grouped homepage is what the teacher lands on */
    if (!shownOnce && !document.getElementById('ee-seq')) {
      var seqDone = false, target = '';
      try {
        seqDone = sessionStorage.getItem('ee:seq') === '1';
        target = sessionStorage.getItem('ee:hubGroup') || '';
        if (target) sessionStorage.removeItem('ee:hubGroup');
      } catch (e) {}
      if (seqDone) { shownOnce = true; open(target || 'home'); }
    }
  }
  var t = false;
  new MutationObserver(function () {
    if (t) return; t = true;
    requestAnimationFrame(function () { t = false; homeBtn(); });
  }).observe(document.body, { childList: true, subtree: true });
  setInterval(homeBtn, 700);
  homeBtn();
})();
