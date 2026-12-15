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
    document.querySelectorAll('button,a').forEach(function (el) {
      var t = (el.textContent || '').trim();
      if (/^[1-7]$/.test(t) && !el.dataset.ee) {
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
        el.setAttribute('aria-label', s.textContent); el.dataset.eeNum=t; el.addEventListener('click',function(){markActive(t);}); if(sessionStorage.getItem('ee:drawer')===t)el.classList.add('ee-active');
      }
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
  function clickDrawer(n){var d=document.querySelector('.ee-drawer[data-ee-num="'+n+'"]');if(d){markActive(n);d.click();return true;}return false;}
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
          if(x.el){x.el.scrollIntoView({behavior:'smooth',block:'center'});
            if(x.el.tagName==='A'||x.el.tagName==='BUTTON')setTimeout(function(){x.el.click();},350);}
          else if(x.n){/* drawer not on this page */}
          else{var q2=norm(x.t.split('·')[0]);var cand=[].slice.call(document.querySelectorAll('main a,main button')).filter(function(el){return norm(el.textContent).indexOf(q2)>-1;})[0];
            if(cand){cand.scrollIntoView({behavior:'smooth',block:'center'});setTimeout(function(){cand.click();},350);}}};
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
    var tiles=LABELS.map(function(l,i){
      return '<button type="button" data-ee-go="'+(i+1)+'" style="background:#fff;border:1px solid #e0e9ed;border-top:6px solid '+COLORS[i]+';border-radius:22px;padding:20px 10px 16px;cursor:pointer;box-shadow:0 10px 24px rgba(18,53,91,.12);min-height:132px;color:#12355b">'
        +'<span style="display:block;font-size:34px;line-height:1.1" aria-hidden="true">'+ICONS[i]+'</span>'
        +'<span style="display:block;font-size:30px;font-weight:900;line-height:1.2">'+(i+1)+'</span>'
        +'<span style="display:block;font-weight:800" dir="ltr">'+l+'</span>'
        +'<small style="display:block;color:#55707f;margin-top:3px">'+AR[i]+'</small></button>';
    }).join('');
    var o=shell(3,'<h1 style="color:#12355b !important;margin:0 0 6px;font-size:clamp(28px,5vw,40px)">أقسام المنصة</h1>'
      +'<p style="color:#55707f;margin:0 0 22px">اختر قسماً للبدء · <span dir="ltr">Choose a section</span></p>'
      +'<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:14px">'+tiles+'</div>'+SKIP);
    o.querySelectorAll('[data-ee-go]').forEach(function(b){
      b.onclick=function(){
        var n=b.getAttribute('data-ee-go'); done();
        var d=document.querySelector('.ee-drawer[data-ee-num="'+n+'"]');
        if(d)d.click();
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

/* v33 Today Board + Worksheet Generator (inside only, after login).
   Approved sample embedded isolated in an iframe (srcdoc) so its styles,
   ids and print view never clash with the platform. Sections inside stay
   closed until tapped. Gate, seven drawers, Preparation and the locked
   exam bank are untouched; hidden inside the Preparation view. */
(function () {
  'use strict';
  var SAMPLE = "<!doctype html>\n<html lang=\"ar\" dir=\"rtl\">\n<head>\n<meta charset=\"utf-8\">\n<meta name=\"viewport\" content=\"width=device-width, initial-scale=1, viewport-fit=cover\">\n<meta name=\"color-scheme\" content=\"light dark\">\n<link rel=\"icon\" href=\"data:,\">\n<title>لوحة اليوم ومولّد أوراق العمل</title>\n<style>\n:root{\n  --navy:#12355b; --teal:#0e7c86; --gold:#f2b705;\n  --bg:#eef3f7; --card:#ffffff; --ink:#17324e; --muted:#5b7186;\n  --line:#d7e2ec; --soft:#e8f2f4; --goldsoft:#fdf3d3;\n  --shadow:0 10px 28px rgba(18,53,91,.13);\n}\n@media (prefers-color-scheme:dark){\n  :root{ --bg:#0b1c2e; --card:#12293f; --ink:#eaf2f8; --muted:#a7bccd;\n    --line:#24425e; --soft:#14303c; --goldsoft:#3a2f0d; --shadow:0 10px 28px rgba(0,0,0,.4); }\n}\n*{box-sizing:border-box}\nhtml{scroll-behavior:smooth}\nbody{margin:0;font-family:\"Cairo\",system-ui,sans-serif;background:var(--bg);color:var(--ink);\n  padding-bottom:max(env(safe-area-inset-bottom,0px),var(--bottom-padding,0px));}\nbutton{font-family:inherit;cursor:pointer;min-height:44px}\n.wrap{max-width:980px;margin:0 auto;padding:14px 14px 40px}\n\n/* ---------- header ---------- */\n.top{background:linear-gradient(135deg,var(--navy) 55%,var(--teal));color:#fff;border-radius:20px;\n  padding:20px 22px;box-shadow:var(--shadow);position:relative;overflow:hidden}\n.top::after{content:\"\";position:absolute;inset-inline-end:-46px;bottom:-70px;width:190px;height:190px;\n  border-radius:50%;background:rgba(242,183,5,.22)}\n.brand{display:flex;align-items:center;gap:14px;position:relative;z-index:1}\n.brand .logo{background:#fff;border-radius:14px;padding:7px 10px;display:flex;align-items:center}\n.brand .name{direction:ltr;text-align:left;font-weight:900;font-size:clamp(19px,4.6vw,27px);line-height:1.15}\n.brand .name small{display:block;font-weight:700;font-size:13px;color:var(--gold);letter-spacing:.4px}\n.top h1{margin:14px 0 4px;font-size:clamp(22px,5.4vw,32px);font-weight:900;position:relative;z-index:1}\n.top p{margin:0;color:#d7e7f2;font-size:15px;position:relative;z-index:1;max-width:640px}\n.chips{display:flex;flex-wrap:wrap;gap:8px;margin-top:14px;position:relative;z-index:1}\n.chips span{background:rgba(255,255,255,.14);border:1px solid rgba(255,255,255,.35);\n  padding:5px 12px;border-radius:999px;font-size:13px;font-weight:700}\n.notice{margin-top:12px;background:var(--goldsoft);border:1.5px solid var(--gold);color:var(--ink);\n  border-radius:14px;padding:11px 16px;font-weight:800;font-size:15px;display:flex;gap:9px;align-items:center}\n.notice .dot{flex:0 0 auto;width:26px;height:26px;border-radius:50%;background:var(--gold);color:var(--navy);\n  display:grid;place-items:center;font-weight:900}\n\n/* ---------- accordions ---------- */\n.acc{margin-top:16px;background:var(--card);border:1px solid var(--line);border-radius:18px;\n  box-shadow:var(--shadow);overflow:hidden}\n.acc-head{width:100%;border:0;background:transparent;color:var(--ink);display:flex;align-items:center;\n  gap:13px;padding:17px 18px;text-align:right}\n.acc-head .num{flex:0 0 auto;width:44px;height:44px;border-radius:13px;display:grid;place-items:center;\n  background:var(--navy);color:#fff;font-weight:900;font-size:19px}\n.acc-head.teal .num{background:var(--teal)}\n.acc-head .t{flex:1}\n.acc-head .t b{display:block;font-size:19px;font-weight:900}\n.acc-head .t small{color:var(--muted);font-size:13.5px;font-weight:600}\n.acc-head .chev{flex:0 0 auto;width:34px;height:34px;border-radius:50%;background:var(--soft);\n  display:grid;place-items:center;transition:transform .25s;color:var(--teal);font-weight:900}\n.acc.open .acc-head .chev{transform:rotate(180deg)}\n.panel{display:none;padding:4px 18px 20px;border-top:1px dashed var(--line)}\n.acc.open .panel{display:block;animation:fade .3s ease}\n@keyframes fade{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}\n@media (prefers-reduced-motion:reduce){.acc.open .panel{animation:none}html{scroll-behavior:auto}}\n\n.sub{border:1px solid var(--line);border-radius:14px;margin-top:12px;overflow:hidden;background:var(--card)}\n.sub-head{width:100%;border:0;background:var(--soft);color:var(--ink);display:flex;align-items:center;\n  gap:10px;padding:12px 15px;font-weight:800;font-size:16px;text-align:right}\n.sub-head .chev{margin-inline-start:auto;color:var(--teal);transition:transform .25s;font-weight:900}\n.sub.open .sub-head .chev{transform:rotate(180deg)}\n.sub-panel{display:none;padding:14px 16px}\n.sub.open .sub-panel{display:block;animation:fade .3s ease}\n\n/* ---------- today board ---------- */\n.date-line{font-weight:800;color:var(--teal);margin:12px 0 4px;font-size:15px}\n.seg{display:flex;flex-wrap:wrap;gap:8px;margin:10px 0}\n.seg button{border:2px solid var(--line);background:var(--card);color:var(--ink);border-radius:999px;\n  padding:8px 18px;font-weight:800;font-size:15px}\n.seg button.on{background:var(--navy);border-color:var(--navy);color:#fff}\n.seg button.on.teal-on{background:var(--teal);border-color:var(--teal)}\n.seg button.on.gold-on{background:var(--gold);border-color:var(--gold);color:var(--navy)}\n.lesson-card{margin-top:12px;border-radius:16px;padding:18px;color:#fff;position:relative;overflow:hidden;\n  background:linear-gradient(120deg,var(--navy),var(--teal))}\n.lesson-card::after{content:\"\";position:absolute;inset-inline-end:-30px;top:-50px;width:140px;height:140px;\n  border-radius:50%;background:rgba(242,183,5,.25)}\n.lesson-card .g{font-weight:800;color:var(--gold);font-size:14px}\n.lesson-card h2{direction:ltr;text-align:left;margin:2px 0;font-size:clamp(22px,5vw,30px);font-weight:900}\n.lesson-card .focus{direction:ltr;text-align:left;color:#d7e7f2;font-weight:700}\n.vocab-chips{display:flex;flex-wrap:wrap;gap:7px;margin-top:13px;position:relative;z-index:1}\n.vocab-chips span{direction:ltr;background:rgba(255,255,255,.16);border:1px solid rgba(255,255,255,.4);\n  border-radius:999px;padding:4px 12px;font-weight:700;font-size:14px}\n.en{direction:ltr;text-align:left}\n.en h4{margin:14px 0 5px;color:var(--navy);font-size:16px}\n@media (prefers-color-scheme:dark){.en h4{color:var(--gold)}}\n.en h4:first-child{margin-top:0}\n.en ul{margin:4px 0;padding-left:20px}\n.en li,.en p{line-height:1.65;font-size:15px}\n.en p{margin:4px 0}\n.rule{background:var(--goldsoft);border:1.5px solid var(--gold);border-radius:12px;padding:11px 15px;\n  font-weight:700}\n.flash{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px}\n.flash button{border:2px solid var(--teal);background:var(--card);color:var(--ink);border-radius:14px;\n  padding:14px 10px;font-weight:800;font-size:16px;direction:ltr;min-height:64px}\n.flash button.flipped{background:var(--teal);color:#fff;font-size:13.5px;font-weight:600;line-height:1.45}\n.timer{display:flex;align-items:center;gap:12px;flex-wrap:wrap}\n.timer .clock{direction:ltr;font-size:34px;font-weight:900;color:var(--navy);min-width:104px;text-align:center;\n  background:var(--soft);border-radius:14px;padding:4px 10px}\n@media (prefers-color-scheme:dark){.timer .clock{color:var(--gold)}}\n.btn{border:0;border-radius:12px;padding:11px 20px;font-weight:800;font-size:15.5px;\n  background:var(--teal);color:#fff;display:inline-flex;align-items:center;gap:8px}\n.btn.navy{background:var(--navy)}\n.btn.gold{background:var(--gold);color:var(--navy)}\n.btn.ghost{background:transparent;border:2px solid var(--line);color:var(--ink)}\n.btn:active{transform:scale(.98)}\n.actions{display:flex;flex-wrap:wrap;gap:10px;margin-top:16px}\n\n/* ---------- generator controls ---------- */\n.ctrl label{display:block;font-weight:900;margin:14px 0 2px;font-size:15.5px}\n.ctrl .hint{color:var(--muted);font-size:13.5px;font-weight:600;margin:2px 0 0}\nselect{width:100%;min-height:48px;border:2px solid var(--line);border-radius:12px;padding:9px 13px;\n  font-family:inherit;font-size:16px;font-weight:700;background:var(--card);color:var(--ink);\n  direction:ltr;text-align:left}\n.spec{display:flex;flex-wrap:wrap;gap:7px;margin-top:14px}\n.spec span{direction:ltr;background:var(--soft);border-radius:999px;padding:5px 13px;font-weight:800;font-size:13.5px}\n.spec span.total{background:var(--navy);color:#fff}\n.spec span.extra{background:var(--gold);color:var(--navy)}\n\n/* ---------- worksheet paper ---------- */\n.sheet-scroll{margin-top:16px}\n.paper{background:#fff;color:#1c2b3a;border-radius:8px;box-shadow:0 14px 34px rgba(18,53,91,.22);\n  padding:26px 28px 20px;direction:ltr;text-align:left;font-family:\"Segoe UI\",Verdana,system-ui,sans-serif;\n  border:1px solid #cfdce8}\n.paper .p-head{background:var(--navy);color:#fff;border-radius:10px;padding:13px 17px;\n  display:flex;align-items:center;gap:13px;flex-wrap:wrap}\n.paper .p-head .plogo{background:#fff;border-radius:9px;padding:4px 7px;display:flex}\n.paper .p-head .pname{font-weight:900;font-size:19px;line-height:1.15}\n.paper .p-head .pname small{display:block;color:var(--gold);font-size:11.5px;font-weight:700;letter-spacing:.6px}\n.paper .p-head .pmeta{margin-left:auto;text-align:right;font-weight:800;font-size:13.5px;line-height:1.5}\n.paper .p-head .pmeta .lvl{color:var(--gold)}\n.paper h2.p-title{text-align:center;margin:16px 0 2px;font-size:21px;color:var(--navy)}\n.paper .p-sub{text-align:center;margin:0 0 14px;color:#47617a;font-weight:700;font-size:14px}\n.student{display:grid;grid-template-columns:2fr 1fr 1fr auto;gap:12px;margin-bottom:6px}\n.student div{font-weight:700;font-size:14px;color:var(--navy)}\n.student .blank{display:block;border-bottom:2px dotted #8fa9bf;height:22px}\n.student .score{border:2px solid var(--gold);border-radius:10px;padding:3px 12px;text-align:center;background:#fdf6dd}\n.student .score b{font-size:17px}\n.qsec{margin-top:18px}\n.qsec h3{margin:0 0 4px;font-size:16.5px;color:#fff;background:var(--teal);border-radius:8px;\n  padding:6px 13px;display:flex;justify-content:space-between;align-items:center}\n.qsec.challenge h3{background:var(--gold);color:var(--navy)}\n.qsec h3 .marks{font-size:13px;font-weight:800;opacity:.95}\n.qsec .inst{font-style:italic;color:#47617a;margin:7px 0 9px;font-size:14px}\n.match{display:grid;grid-template-columns:1fr 1.35fr;gap:6px 34px;font-size:15px}\n.match div{padding:4.5px 0;border-bottom:1px solid #e3ecf3}\n.match b{color:var(--navy)}\nol.qs{margin:0;padding-left:22px}\nol.qs li{margin:9px 0;line-height:1.6;font-size:15px}\nol.qs .opts{display:block;color:#33506c;font-size:14.5px;margin-top:2px}\n.passage{background:#f2f7fa;border:1px solid #d7e2ec;border-radius:10px;padding:12px 16px;line-height:1.75;font-size:15px}\n.passage b{color:var(--navy)}\n.bank{display:flex;flex-wrap:wrap;gap:7px;margin:8px 0}\n.bank span{border:1.5px solid var(--teal);color:var(--navy);border-radius:999px;padding:3px 12px;font-weight:700;font-size:13.5px}\n.lines div{border-bottom:1.5px solid #b9cbdb;height:31px}\n.check{font-size:13.5px;color:#47617a;margin-top:8px}\n.p-foot{margin-top:20px;border-top:2px solid var(--gold);padding-top:9px;text-align:center;\n  font-size:12.5px;color:#47617a;font-weight:700}\n.p-foot .ar{font-family:\"Cairo\",sans-serif}\n.key-body{direction:ltr;text-align:left;font-size:14.5px;line-height:1.8}\n.key-body b{color:var(--teal)}\n.key-body .model{background:var(--soft);border-radius:10px;padding:10px 14px;margin-top:6px}\n.print-bar{display:none}\nbody.printing .print-bar{display:flex;gap:10px;align-items:center;flex-wrap:wrap;\n  background:var(--goldsoft);border:1.5px solid var(--gold);border-radius:14px;padding:12px 16px;\n  margin-bottom:14px;font-weight:800}\nbody.printing .hide-print{display:none!important}\nbody.printing .panel{display:block!important;border-top:0;padding:0}\nbody.printing .acc{box-shadow:none;border:0;background:transparent;margin-top:0}\n@media (max-width:560px){\n  .paper{padding:18px 15px 14px}\n  .student{grid-template-columns:1fr 1fr}\n  .match{gap:4px 16px;font-size:14px}\n  .acc-head .t b{font-size:17px}\n}\n@media print{\n  body{background:#fff;padding:0}\n  .wrap{max-width:none;padding:0}\n  .hide-print,.print-bar{display:none!important}\n  .panel{display:block!important;border-top:0;padding:0}\n  .acc{box-shadow:none;border:0;margin:0;background:#fff}\n  .paper{box-shadow:none;border:0;border-radius:0;padding:6px 4px}\n  .qsec{break-inside:avoid}\n}\n</style>\n</head>\n<body>\n<div class=\"wrap\">\n\n  <div class=\"print-bar hide-print-off\">\n    <span>معاينة الطباعة: الورقة فقط. اطبع من متصفحك (Ctrl + P) أو من زر المشاركة ← طباعة.</span>\n    <button class=\"btn navy\" id=\"backBtn\" type=\"button\">رجوع للمولّد</button>\n  </div>\n\n  <header class=\"top hide-print\">\n    <div class=\"brand\">\n      <span class=\"logo\" aria-hidden=\"true\">\n        <svg width=\"52\" height=\"34\" viewBox=\"0 0 52 34\"><path d=\"M26 7 C20 2.5 11 2 4 4.5 V28 C11 25.5 20 26 26 30.5 C32 26 41 25.5 48 28 V4.5 C41 2 32 2.5 26 7 Z\" fill=\"#0e7c86\"/><path d=\"M26 7 C20 2.5 11 2 4 4.5 V28 C11 25.5 20 26 26 30.5 Z\" fill=\"#12355b\"/><path d=\"M26 7 V30.5\" stroke=\"#f2b705\" stroke-width=\"2.4\"/><path d=\"M9 9.5 C13 8.2 18 8.4 22 10.4 M9 14.5 C13 13.2 18 13.4 22 15.4 M30 10.4 C34 8.4 39 8.2 43 9.5 M30 15.4 C34 13.4 39 13.2 43 14.5\" stroke=\"#fff\" stroke-width=\"1.8\" fill=\"none\" stroke-linecap=\"round\"/></svg>\n      </span>\n      <span class=\"name\">Easy English<small>with Yasser Hassan</small></span>\n    </div>\n    <h1>لوحة اليوم ومولّد أوراق العمل</h1>\n    <p>للمعلم: درس اليوم وتحضيره وأدواته في مكان واحد، وورقة عمل جاهزة للطباعة بمواصفات الاختبار القصير 1 و2 — بمستوى أساسي، ومتقدم يضيف تدريبات أعلى مستوى دون حذف الأساسي.</p>\n    <div class=\"chips\">\n      <span>الصفوف 5 – 8</span><span>Team Together — Oman</span>\n      <span>أساسي + متقدم</span><span>Vocabulary • Grammar • Reading • Writing</span>\n    </div>\n  </header>\n\n  <div class=\"notice hide-print\"><span class=\"dot\">!</span><span>من يريد عملاً خاصاً يتواصل مع مشرف المنصة.</span></div>\n\n  <!-- ============ 1) TODAY BOARD ============ -->\n  <section class=\"acc hide-print\" id=\"accToday\">\n    <button class=\"acc-head\" type=\"button\" aria-expanded=\"false\">\n      <span class=\"num\">1</span>\n      <span class=\"t\"><b>لوحة اليوم</b><small>درس اليوم وتحضيره وأدواته — اضغط للفتح</small></span>\n      <span class=\"chev\">▾</span>\n    </button>\n    <div class=\"panel\">\n      <div class=\"date-line\" id=\"todayDate\"></div>\n      <div class=\"seg\" id=\"todayGrades\" role=\"group\" aria-label=\"اختر الصف\"></div>\n      <div class=\"seg\" id=\"todayLessons\" role=\"group\" aria-label=\"اختر الدرس\"></div>\n      <div class=\"lesson-card\">\n        <div class=\"g\" id=\"lcGrade\"></div>\n        <h2 id=\"lcTitle\"></h2>\n        <div class=\"focus\" id=\"lcFocus\"></div>\n        <div class=\"vocab-chips\" id=\"lcVocab\"></div>\n      </div>\n\n      <div class=\"sub\" id=\"subPrep\">\n        <button class=\"sub-head\" type=\"button\" aria-expanded=\"false\">تحضير الدرس <span class=\"chev\">▾</span></button>\n        <div class=\"sub-panel en\" id=\"prepBody\"></div>\n      </div>\n\n      <div class=\"sub\" id=\"subTools\">\n        <button class=\"sub-head\" type=\"button\" aria-expanded=\"false\">أدوات الدرس <span class=\"chev\">▾</span></button>\n        <div class=\"sub-panel\">\n          <div class=\"en\"><h4>Quick Rule</h4><p class=\"rule\" id=\"ruleBody\"></p>\n          <h4>Word Cards — tap a card to see its meaning</h4></div>\n          <div class=\"flash\" id=\"flashCards\" style=\"margin-top:8px\"></div>\n          <div class=\"en\"><h4>Activity Timer</h4></div>\n          <div class=\"timer\">\n            <span class=\"clock\" id=\"clock\">05:00</span>\n            <div class=\"seg\" style=\"margin:0\" id=\"timerMins\">\n              <button type=\"button\" data-min=\"2\">2 د</button>\n              <button type=\"button\" data-min=\"5\" class=\"on\">5 د</button>\n              <button type=\"button\" data-min=\"10\">10 د</button>\n            </div>\n            <button class=\"btn\" id=\"timerBtn\" type=\"button\">ابدأ</button>\n            <button class=\"btn ghost\" id=\"timerReset\" type=\"button\">تصفير</button>\n          </div>\n        </div>\n      </div>\n\n      <div class=\"actions\">\n        <button class=\"btn gold\" id=\"todayToSheet\" type=\"button\">إنشاء ورقة عمل لهذا الدرس</button>\n      </div>\n    </div>\n  </section>\n\n  <!-- ============ 2) WORKSHEET GENERATOR ============ -->\n  <section class=\"acc\" id=\"accGen\">\n    <button class=\"acc-head teal hide-print\" type=\"button\" aria-expanded=\"false\">\n      <span class=\"num\">2</span>\n      <span class=\"t\"><b>مولّد أوراق العمل</b><small>اختر الصف والدرس والمستوى — ورقة جاهزة للطباعة باسم المنصة</small></span>\n      <span class=\"chev\">▾</span>\n    </button>\n    <div class=\"panel\">\n      <div class=\"ctrl hide-print\">\n        <label>الصف</label>\n        <div class=\"seg\" id=\"genGrades\" role=\"group\" aria-label=\"صف ورقة العمل\"></div>\n        <label for=\"genLesson\">الدرس</label>\n        <select id=\"genLesson\"></select>\n        <label>المستوى</label>\n        <div class=\"seg\" id=\"genLevel\" role=\"group\" aria-label=\"المستوى\">\n          <button type=\"button\" data-level=\"basic\" class=\"on\">أساسي</button>\n          <button type=\"button\" data-level=\"advanced\">متقدم — تدريبات إضافية أعلى مستوى</button>\n        </div>\n        <p class=\"hint\">المستوى المتقدم يحافظ على الورقة الأساسية كاملة ويضيف قسم Challenge بأسئلة أعلى مستوى.</p>\n        <label>نوع الورقة</label>\n        <div class=\"seg\" id=\"genQuiz\" role=\"group\" aria-label=\"نوع الورقة\">\n          <button type=\"button\" data-quiz=\"1\" class=\"on teal-on\">اختبار قصير 1</button>\n          <button type=\"button\" data-quiz=\"2\">اختبار قصير 2</button>\n        </div>\n        <p class=\"hint\">الاختبار القصير 2 نسخة موازية بنفس المواصفات وبترتيب مختلف للأسئلة.</p>\n        <div class=\"spec\" id=\"specLine\"></div>\n        <div class=\"actions\">\n          <button class=\"btn navy\" id=\"genBtn\" type=\"button\">توليد ورقة جديدة</button>\n          <button class=\"btn gold\" id=\"printBtn\" type=\"button\">\n            <svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\"><path d=\"M6 9V3h12v6M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2\"/><rect x=\"6\" y=\"14\" width=\"12\" height=\"8\"/></svg>\n            طباعة الورقة فقط\n          </button>\n        </div>\n      </div>\n\n      <div class=\"sheet-scroll\"><article class=\"paper\" id=\"sheet\" aria-label=\"ورقة العمل\"></article></div>\n\n      <div class=\"sub hide-print\" id=\"subKey\">\n        <button class=\"sub-head\" type=\"button\" aria-expanded=\"false\">مفتاح الإجابة — للمعلم فقط <span class=\"chev\">▾</span></button>\n        <div class=\"sub-panel\"><div class=\"key-body\" id=\"keyBody\"></div></div>\n      </div>\n    </div>\n  </section>\n</div>\n\n<script>\n\"use strict\";\n/* ================= DATA: sample lessons, Grades 5-8, Team Together (Oman) ================= */\nvar LESSONS = {\n5:[\n{title:\"The Talent Show\", focus:\"Grammar: can / can’t for ability\",\n vocab:[[\"sing\",\"make music with your voice\"],[\"dance\",\"move your body to music\"],[\"jump\",\"go up into the air\"],[\"draw\",\"make a picture with a pencil\"],[\"play the piano\",\"make music with piano keys\"]],\n grammar:[\n  [\"Sara has a beautiful voice. She ___ sing very well.\",[\"can\",\"can’t\",\"is\"],0],\n  [\"I ___ swim. I am afraid of water.\",[\"can\",\"can’t\",\"am\"],1],\n  [\"___ you play the guitar?\",[\"Is\",\"Are\",\"Can\"],2],\n  [\"Birds ___ fly, but penguins ___.\",[\"can / can’t\",\"can / can\",\"can’t / can’t\"],0],\n  [\"He ___ ride a bike yet. He is only three.\",[\"can\",\"can’t\",\"does\"],1]],\n reading:{title:\"A Special Day at School\",\n  text:\"The school talent show is on Thursday. Mariam can sing, and her brother Khalid can play the piano. Salim can’t sing, but he can draw beautiful pictures. The teacher says, “Everyone can do something special.” The students practise every day after school. They are happy and excited.\",\n  qs:[[\"When is the talent show?\",[\"On Monday\",\"On Thursday\",\"On Friday\"],1],\n      [\"What can Khalid do?\",[\"Play the piano\",\"Dance\",\"Jump\"],0],\n      [\"Salim can’t ___.\",[\"draw\",\"sing\",\"practise\"],1],\n      [\"The students practise ___.\",[\"in the morning\",\"at night\",\"after school\"],2],\n      [\"How do the students feel?\",[\"Sad\",\"Happy and excited\",\"Tired\"],1]]},\n writing:{prompt:\"Write 4–5 sentences about you and your friend. What can you do? What can’t you do?\",\n  bank:[\"I can …\",\"I can’t …\",\"My friend can …\",\"but\",\"and\"],\n  model:\"I can swim and I can draw. I can’t play the piano. My friend Ahmed can play football very well, but he can’t sing. We are happy together.\"},\n challenge:[\n  [\"Correct the mistake: “She can to dance very well.”\",\"She can dance very well.\"],\n  [\"Rewrite with can: “Ali is able to swim fast.”\",\"Ali can swim fast.\"],\n  [\"Make a question: “you / play / tennis?”\",\"Can you play tennis?\"],\n  [\"Write one sentence: something you want to learn, and why.\",\"e.g. I want to learn to play the piano because I love music.\"],\n  [\"Odd one out — and say why: sing, dance, piano, draw.\",\"Piano — it is a thing, the others are actions.\"]],\n outcomes:[\"Use can / can’t to talk about ability.\",\"Name five talent words and use them in sentences.\",\"Ask and answer: Can you …?\"],\n warmup:\"Mime a talent (sing, swim, draw). Students guess: “You can …!”\",\n present:\"Show two pictures: a bird flying / a penguin. Say: “Birds can fly. Penguins can’t fly.” Write the rule on the board and drill with actions.\",\n practice:\"Pair work: ask your partner “Can you …?” five times and tick the answers. Then report one sentence about your partner.\",\n exit:\"Exit ticket: write one thing you can do and one thing you can’t do.\",\n rule:\"can / can’t + verb (no “to”): I can swim. She can’t dance. Can you sing?\"},\n{title:\"My Busy Day\", focus:\"Grammar: present simple for daily routines\",\n vocab:[[\"wake up\",\"stop sleeping in the morning\"],[\"get dressed\",\"put on your clothes\"],[\"have breakfast\",\"eat in the morning\"],[\"go to school\",\"travel to your school\"],[\"do homework\",\"study at home after school\"]],\n grammar:[\n  [\"Ahmed ___ up at six o’clock.\",[\"get\",\"gets\",\"getting\"],1],\n  [\"They ___ to school by bus.\",[\"go\",\"goes\",\"going\"],0],\n  [\"She doesn’t ___ TV in the morning.\",[\"watches\",\"watch\",\"watching\"],1],\n  [\"___ you get up early every day?\",[\"Does\",\"Is\",\"Do\"],2],\n  [\"My father ___ in a hospital.\",[\"work\",\"works\",\"working\"],1]],\n reading:{title:\"Fatma’s Day\",\n  text:\"Fatma wakes up at half past five. She has breakfast with her family, then she goes to school by bus. At school she studies English, Maths and Science. In the afternoon she does her homework and helps her mother. She goes to bed at nine o’clock.\",\n  qs:[[\"Fatma wakes up at ___.\",[\"five\",\"half past five\",\"six\"],1],\n      [\"She goes to school ___.\",[\"by bus\",\"by car\",\"on foot\"],0],\n      [\"Which subject does she NOT study?\",[\"English\",\"Maths\",\"Art\"],2],\n      [\"In the afternoon she ___.\",[\"watches TV\",\"does her homework\",\"sleeps\"],1],\n      [\"She goes to bed at ___.\",[\"eight\",\"nine\",\"ten\"],1]]},\n writing:{prompt:\"Write 4–5 sentences about your day. Use times.\",\n  bank:[\"I wake up at …\",\"then\",\"after school\",\"I go to bed at …\"],\n  model:\"I wake up at six o’clock. I have breakfast, then I go to school by bus. After school I do my homework and play with my brother. I go to bed at nine.\"},\n challenge:[\n  [\"Correct the mistake: “She go to school by bus.”\",\"She goes to school by bus.\"],\n  [\"Make it negative: “He watches TV at night.”\",\"He doesn’t watch TV at night.\"],\n  [\"Make a question: “your sister / get up / early?”\",\"Does your sister get up early?\"],\n  [\"Write a sentence with always or never about your day.\",\"e.g. I always do my homework after school.\"],\n  [\"Put in order: do homework – wake up – have breakfast – go to school.\",\"wake up → have breakfast → go to school → do homework\"]],\n outcomes:[\"Talk about daily routines in the present simple.\",\"Use he/she + verb-s correctly.\",\"Tell the time of daily activities.\"],\n warmup:\"Point to a clock: “I wake up at six. What about you?” Take three answers.\",\n present:\"Draw a day line on the board. Model: I get up / He gets up. Highlight the -s with he/she and doesn’t + verb.\",\n practice:\"Students write three true sentences about their day, then read them to a partner who asks one question.\",\n exit:\"Exit ticket: one sentence about your partner’s day with he/she + verb-s.\",\n rule:\"I/you/we/they go — he/she goes. He doesn’t go. Does he go?\"}],\n6:[\n{title:\"Amazing Animals\", focus:\"Grammar: comparatives and superlatives\",\n vocab:[[\"giraffe\",\"a tall animal with a long neck\"],[\"elephant\",\"a very big grey animal with a trunk\"],[\"cheetah\",\"a fast wild cat with spots\"],[\"whale\",\"the biggest animal in the sea\"],[\"owl\",\"a bird that flies at night\"]],\n grammar:[\n  [\"A cheetah is ___ than a horse.\",[\"fast\",\"faster\",\"fastest\"],1],\n  [\"The elephant is ___ land animal.\",[\"bigger\",\"big\",\"the biggest\"],2],\n  [\"A giraffe is taller ___ a camel.\",[\"then\",\"than\",\"that\"],1],\n  [\"A whale is ___ than a dolphin.\",[\"heavy\",\"heavier\",\"heaviest\"],1],\n  [\"This story is ___ than that one.\",[\"interesting\",\"more interesting\",\"most interesting\"],1]],\n reading:{title:\"The Arabian Oryx\",\n  text:\"The Arabian oryx is a beautiful white animal that lives in Oman. It has two long, straight horns. The oryx is smaller than a camel, but it can live without water for a long time. People in Oman protect the oryx because it is a special animal. Today there are more oryx than before.\",\n  qs:[[\"The oryx lives in ___.\",[\"Oman\",\"the sea\",\"the mountains\"],0],\n      [\"The oryx has ___.\",[\"one horn\",\"two long horns\",\"no horns\"],1],\n      [\"The oryx is ___ than a camel.\",[\"bigger\",\"smaller\",\"taller\"],1],\n      [\"The oryx can live without ___ for a long time.\",[\"food\",\"water\",\"sleep\"],1],\n      [\"Today there are ___ oryx than before.\",[\"fewer\",\"no\",\"more\"],2]]},\n writing:{prompt:\"Write 4–5 sentences comparing two animals.\",\n  bank:[\"bigger than\",\"faster than\",\"the tallest\",\"but\"],\n  model:\"A cheetah is faster than a horse, but a horse is bigger than a cheetah. The giraffe is the tallest animal. I think the owl is more interesting than the whale because it flies at night.\"},\n challenge:[\n  [\"Correct the mistake: “A cheetah is more faster than a lion.”\",\"A cheetah is faster than a lion.\"],\n  [\"Rewrite with the superlative: “No animal is bigger than the blue whale.”\",\"The blue whale is the biggest animal.\"],\n  [\"Compare Oman and another country in one sentence.\",\"e.g. Oman is hotter than England.\"],\n  [\"Write a question with which + comparative.\",\"e.g. Which is faster, a cheetah or a horse?\"],\n  [\"Give a reason: “The oryx is special because …”\",\"e.g. … because it can live without water for a long time.\"]],\n outcomes:[\"Compare two animals with -er than / more … than.\",\"Use the superlative for the biggest/tallest/fastest.\",\"Describe an Omani animal.\"],\n warmup:\"Show two animal pictures: “Which is bigger?” Elicit a full sentence.\",\n present:\"Board: big → bigger than → the biggest; interesting → more interesting. Drill with animal pairs.\",\n practice:\"Animal cards in pairs: make three comparison sentences, then challenge another pair to guess the animals.\",\n exit:\"Exit ticket: one comparative and one superlative sentence.\",\n rule:\"short adjective + -er than (faster than); long adjective: more … than; the + -est (the fastest).\"},\n{title:\"Healthy Eating\", focus:\"Grammar: some / any, much / many\",\n vocab:[[\"healthy\",\"good for your body\"],[\"fresh\",\"new and not old, like fruit from the tree\"],[\"sweet\",\"with a taste like sugar\"],[\"salty\",\"with a taste like salt\"],[\"hungry\",\"wanting to eat\"]],\n grammar:[\n  [\"There is ___ water in the bottle.\",[\"some\",\"any\",\"many\"],0],\n  [\"Are there ___ apples in the kitchen?\",[\"some\",\"any\",\"much\"],1],\n  [\"How ___ sugar do you put in tea?\",[\"many\",\"much\",\"any\"],1],\n  [\"How ___ eggs do we need?\",[\"much\",\"many\",\"some\"],1],\n  [\"There aren’t ___ oranges left.\",[\"some\",\"much\",\"any\"],2]],\n reading:{title:\"A Healthy Lunchbox\",\n  text:\"Noura takes a healthy lunchbox to school. There is a sandwich, some dates and an apple. She drinks water, not juice, because juice has a lot of sugar. Her friend eats chips every day. Noura says, “Fresh food gives you energy to learn and play.”\",\n  qs:[[\"Noura’s lunchbox has ___.\",[\"chips\",\"dates and an apple\",\"sweets\"],1],\n      [\"She drinks ___.\",[\"juice\",\"milk\",\"water\"],2],\n      [\"Juice has a lot of ___.\",[\"salt\",\"sugar\",\"water\"],1],\n      [\"Her friend eats ___ every day.\",[\"chips\",\"dates\",\"apples\"],0],\n      [\"Fresh food gives you ___.\",[\"energy\",\"sugar\",\"salt\"],0]]},\n writing:{prompt:\"Write 4–5 sentences about a healthy meal. Use some / any.\",\n  bank:[\"There is some …\",\"There are some …\",\"There isn’t any …\",\"healthy\"],\n  model:\"For lunch there is some rice and some fish. There are some fresh vegetables and an orange. There isn’t any sugar in my drink. This meal is healthy and gives me energy.\"},\n challenge:[\n  [\"Correct the mistake: “How many water do you drink?”\",\"How much water do you drink?\"],\n  [\"Make a question: “there / any / milk / in the fridge?”\",\"Is there any milk in the fridge?\"],\n  [\"Write advice with should about eating.\",\"e.g. You should eat fresh fruit every day.\"],\n  [\"Countable or uncountable? bread, egg, rice, banana — sort them.\",\"Countable: egg, banana. Uncountable: bread, rice.\"],\n  [\"Write one sentence with a lot of.\",\"e.g. Dates have a lot of energy.\"]],\n outcomes:[\"Use some in positive sentences and any in questions/negatives.\",\"Ask How much / How many correctly.\",\"Talk about healthy food choices.\"],\n warmup:\"Hold up a lunchbox: “There is some … Is there any …?” Students answer.\",\n present:\"Two columns: countable (apples → many) / uncountable (water → much). Model some/any with the lunchbox items.\",\n practice:\"In pairs, plan a healthy lunchbox and present it: “There is some …, there aren’t any …”\",\n exit:\"Exit ticket: one How much and one How many question.\",\n rule:\"some + positive; any + question/negative. How many + countable; How much + uncountable.\"}],\n7:[\n{title:\"A Trip to Muscat\", focus:\"Grammar: past simple\",\n vocab:[[\"museum\",\"a building where you see old and special things\"],[\"souq\",\"a traditional market\"],[\"fort\",\"an old strong building for protection\"],[\"beach\",\"land with sand next to the sea\"],[\"mountain\",\"very high land\"]],\n grammar:[\n  [\"We ___ Muscat last week.\",[\"visit\",\"visited\",\"visits\"],1],\n  [\"She ___ buy anything at the souq.\",[\"didn’t\",\"doesn’t\",\"isn’t\"],0],\n  [\"___ you see the fort yesterday?\",[\"Do\",\"Did\",\"Are\"],1],\n  [\"They ___ at the beach all day.\",[\"was\",\"were\",\"are\"],1],\n  [\"He ___ many photos of the mountains.\",[\"take\",\"takes\",\"took\"],2]],\n reading:{title:\"A Day in Mutrah\",\n  text:\"Last Friday, Salim and his family went to Mutrah. They walked in the old souq and bought frankincense. Then they visited a museum and learned about old ships. In the afternoon they sat by the sea and ate fish. Salim took photos and said, “It was the best day!”\",\n  qs:[[\"When did the family go to Mutrah?\",[\"Last Friday\",\"Yesterday\",\"Last year\"],0],\n      [\"In the souq they bought ___.\",[\"fish\",\"frankincense\",\"photos\"],1],\n      [\"At the museum they learned about ___.\",[\"old ships\",\"mountains\",\"animals\"],0],\n      [\"In the afternoon they ate ___.\",[\"dates\",\"fish\",\"rice\"],1],\n      [\"Salim thought the day was ___.\",[\"boring\",\"the best\",\"too long\"],1]]},\n writing:{prompt:\"Write 5–6 sentences about a trip you took. Use the past simple.\",\n  bank:[\"Last … I went to …\",\"We visited …\",\"Then we …\",\"It was …\"],\n  model:\"Last month I went to Nizwa with my family. We visited the fort and walked in the souq. Then we ate lunch near the falaj. I took many photos. It was a wonderful day.\"},\n challenge:[\n  [\"Correct the mistake: “We didn’t went to the beach.”\",\"We didn’t go to the beach.\"],\n  [\"Rewrite in the past: “She buys a gift and takes a photo.”\",\"She bought a gift and took a photo.\"],\n  [\"Make a question: “you / see / the museum / yesterday?”\",\"Did you see the museum yesterday?\"],\n  [\"Write two sentences with first / then / finally about a trip.\",\"e.g. First we visited the fort. Then we ate lunch. Finally we went home.\"],\n  [\"Give the past forms: go, buy, see, eat, write.\",\"went, bought, saw, ate, wrote\"]],\n outcomes:[\"Narrate a past trip with regular and irregular verbs.\",\"Use didn’t + verb and Did you …? correctly.\",\"Sequence events with first / then / finally.\"],\n warmup:\"“Yesterday I …” chain: each student adds one past action.\",\n present:\"Timeline on the board: today → yesterday. Highlight visited/went/took and didn’t go (not didn’t went).\",\n practice:\"Pairs interview: “Where did you go? What did you see?” then report two sentences about your partner.\",\n exit:\"Exit ticket: three past sentences about last weekend.\",\n rule:\"past simple: visited, went, took. Negative: didn’t + verb. Question: Did you go?\"},\n{title:\"My Future Job\", focus:\"Grammar: will / going to for the future\",\n vocab:[[\"doctor\",\"a person who helps sick people\"],[\"engineer\",\"a person who designs buildings and machines\"],[\"pilot\",\"a person who flies a plane\"],[\"farmer\",\"a person who grows food\"],[\"teacher\",\"a person who helps students learn\"]],\n grammar:[\n  [\"Look at the clouds! It ___ rain.\",[\"is going to\",\"will to\",\"rains\"],0],\n  [\"I think Oman ___ have more solar energy in the future.\",[\"is going\",\"will\",\"goes\"],1],\n  [\"Watch out! You ___ drop your phone.\",[\"will to\",\"are going to\",\"drop\"],1],\n  [\"I promise I ___ help you with your homework.\",[\"am go to\",\"will\",\"going\"],1],\n  [\"We have tickets. We ___ travel on Friday.\",[\"are going to\",\"will to\",\"travels\"],0]],\n reading:{title:\"Salim’s Dream\",\n  text:\"Salim wants to be an engineer. He is going to study hard at school, especially Maths and Science. His uncle is an engineer and builds roads in Oman. Salim says, “One day I will build a bridge in my town. I am going to start by reading about famous engineers.”\",\n  qs:[[\"Salim wants to be ___.\",[\"a pilot\",\"an engineer\",\"a teacher\"],1],\n      [\"He is going to study ___.\",[\"Art and Music\",\"Maths and Science\",\"History\"],1],\n      [\"His uncle builds ___.\",[\"bridges\",\"schools\",\"roads\"],2],\n      [\"Salim will build ___ one day.\",[\"a bridge\",\"a hospital\",\"a farm\"],0],\n      [\"He is going to start by ___.\",[\"travelling\",\"reading about engineers\",\"building a road\"],1]]},\n writing:{prompt:\"Write 5–6 sentences about your future job and your plans.\",\n  bank:[\"I want to be …\",\"I am going to …\",\"One day I will …\",\"because\"],\n  model:\"I want to be a doctor because I like helping people. I am going to study Science hard at school. One day I will work in a hospital in my town and help sick children feel better.\"},\n challenge:[\n  [\"Correct the mistake: “I am go to be a pilot.”\",\"I am going to be a pilot.\"],\n  [\"Choose and explain: “I’ve decided — I ___ (will / am going to) study medicine.”\",\"am going to — it is a plan already decided.\"],\n  [\"Make a prediction with will about Oman in 2040.\",\"e.g. Oman will have more green energy in 2040.\"],\n  [\"Write a question: “what / you / going to / do / after school?”\",\"What are you going to do after school?\"],\n  [\"Write one sentence with because about your dream job.\",\"e.g. I want to be a teacher because I love helping children learn.\"]],\n outcomes:[\"Use going to for plans and will for predictions/promises.\",\"Talk about future jobs and study plans.\",\"Give reasons with because.\"],\n warmup:\"Mime a job; students guess: “You are going to be a …!”\",\n present:\"Contrast: plan already decided (going to) vs prediction/promise (will). Use the ticket and clouds examples.\",\n practice:\"“Future interview” in pairs: What are you going to be? What will you do?\",\n exit:\"Exit ticket: one plan with going to and one prediction with will.\",\n rule:\"going to = plan decided; will = prediction or promise. I am going to study. I will help you.\"}],\n8:[\n{title:\"Our Planet\", focus:\"Grammar: should / shouldn’t for advice\",\n vocab:[[\"recycle\",\"use old things again, like paper and plastic\"],[\"pollution\",\"dirty air, water or land\"],[\"rubbish\",\"things we throw away\"],[\"plant trees\",\"put young trees in the ground\"],[\"save water\",\"use less water and not waste it\"]],\n grammar:[\n  [\"We ___ recycle paper and plastic.\",[\"should\",\"shouldn’t\",\"are\"],0],\n  [\"You ___ throw rubbish in the sea.\",[\"should\",\"shouldn’t\",\"do\"],1],\n  [\"___ we plant more trees in our town?\",[\"Do\",\"Are\",\"Should\"],2],\n  [\"People ___ waste water in summer.\",[\"should\",\"shouldn’t\",\"is\"],1],\n  [\"Everyone ___ keep Oman clean and beautiful.\",[\"should\",\"shouldn’t\",\"does\"],0]],\n reading:{title:\"Cleaning the Beach\",\n  text:\"Last Saturday, students from a school in Al Khaburah cleaned the beach. They collected plastic bottles and old fishing nets. Their teacher said, “We should protect our sea because fish and turtles live here. We shouldn’t leave rubbish on the sand.” Now the beach is clean, and the students want to plant trees near their school.\",\n  qs:[[\"The students cleaned ___.\",[\"a park\",\"the beach\",\"a falaj\"],1],\n      [\"They collected ___.\",[\"shells\",\"plastic bottles and nets\",\"fish\"],1],\n      [\"Fish and turtles live in ___.\",[\"the sea\",\"the desert\",\"the mountains\"],0],\n      [\"We shouldn’t leave ___ on the sand.\",[\"trees\",\"rubbish\",\"water\"],1],\n      [\"Next, the students want to ___.\",[\"plant trees\",\"build a school\",\"catch fish\"],0]]},\n writing:{prompt:\"Write 5–6 sentences of advice to protect our planet. Use should / shouldn’t and because.\",\n  bank:[\"We should …\",\"We shouldn’t …\",\"because\",\"for example\"],\n  model:\"We should recycle paper and plastic because pollution hurts animals. We shouldn’t throw rubbish in the sea. For example, turtles can die if they eat plastic bags. Everyone should save water and plant trees to keep Oman beautiful.\"},\n challenge:[\n  [\"Correct the mistake: “You should to save water.”\",\"You should save water.\"],\n  [\"Rewrite with should: “Don’t waste water.”\",\"You shouldn’t waste water.\"],\n  [\"Give advice + reason: your friend throws plastic on the ground.\",\"e.g. You shouldn’t throw plastic on the ground because it pollutes our town.\"],\n  [\"Write a question asking for advice with should.\",\"e.g. Should we recycle glass bottles?\"],\n  [\"In your opinion, what is the most important thing to protect in Oman? Why?\",\"Open answer — accept any reasoned opinion with because.\"]],\n outcomes:[\"Give advice with should / shouldn’t.\",\"Support advice with because and examples.\",\"Discuss protecting Oman’s environment.\"],\n warmup:\"Show a photo of a clean and a dirty beach: “What should we do?”\",\n present:\"Model advice sentences; highlight should + verb (no to) and shouldn’t for negative advice.\",\n practice:\"Groups make a mini-poster: three should and two shouldn’t sentences for the school.\",\n exit:\"Exit ticket: one advice sentence with because.\",\n rule:\"should / shouldn’t + verb (no “to”): We should recycle. You shouldn’t waste water.\"},\n{title:\"Smart Technology\", focus:\"Grammar: present perfect with ever / never / already / yet\",\n vocab:[[\"smartphone\",\"a phone that can use apps and the internet\"],[\"app\",\"a programme on a phone or tablet\"],[\"screen\",\"the part of a phone or computer you look at\"],[\"password\",\"a secret word that protects your account\"],[\"online\",\"connected to the internet\"]],\n grammar:[\n  [\"Have you ___ used a tablet in class?\",[\"ever\",\"never\",\"yet\"],0],\n  [\"She has ___ finished her homework.\",[\"yet\",\"already\",\"ever\"],1],\n  [\"I have never ___ a real robot.\",[\"see\",\"saw\",\"seen\"],2],\n  [\"Has he sent the email ___?\",[\"already\",\"yet\",\"never\"],1],\n  [\"We have lived in this town ___ 2020.\",[\"for\",\"since\",\"from\"],1]],\n reading:{title:\"Learning with Apps\",\n  text:\"Many students in Oman use apps to learn English. Aisha has used a reading app since January, and she has already read twenty stories. Her teacher says, “Apps can help you, but you should also read books and talk with people.” Aisha has never shared her password with anyone, because she wants to stay safe online.\",\n  qs:[[\"Aisha uses an app to ___.\",[\"play games\",\"read stories\",\"take photos\"],1],\n      [\"She has read ___ stories.\",[\"ten\",\"twenty\",\"two\"],1],\n      [\"The teacher says students should also ___.\",[\"read books\",\"buy phones\",\"stay online\"],0],\n      [\"Aisha has never shared her ___.\",[\"app\",\"password\",\"stories\"],1],\n      [\"She wants to stay ___ online.\",[\"famous\",\"safe\",\"busy\"],1]]},\n writing:{prompt:\"Write 5–6 sentences about technology in your life. Use ever / never / already.\",\n  bank:[\"I have used …\",\"I have never …\",\"I have already …\",\"online\"],\n  model:\"I have used a tablet for learning English, and I have already finished three reading levels. I have never shared my password online. Technology helps me learn, but I also like reading real books with my family.\"},\n challenge:[\n  [\"Correct the mistake: “I have went to Muscat twice.”\",\"I have gone / been to Muscat twice.\"],\n  [\"Rewrite with never: “I don’t have any experience of coding.”\",\"I have never coded. / I have never tried coding.\"],\n  [\"Make a question: “you / ever / use / an English app?”\",\"Have you ever used an English app?\"],\n  [\"Write a sentence with since or for about your school.\",\"e.g. I have studied at this school since 2021.\"],\n  [\"Give one advantage and one disadvantage of smartphones for students.\",\"Open answer — accept reasoned points.\"]],\n outcomes:[\"Use present perfect with ever/never/already/yet.\",\"Use since + point in time and for + period.\",\"Talk about safe and useful technology.\"],\n warmup:\"“Have you ever …?” quick survey: three questions, hands up.\",\n present:\"Board timeline: past experience → now. Highlight have/has + past participle and the position of ever/never/already/yet.\",\n practice:\"Find someone who…: students ask Have you ever …? and record two answers.\",\n exit:\"Exit ticket: one true sentence with never and one with already.\",\n rule:\"have/has + past participle. ever (questions), never/already (positive), yet (questions/negatives).\"}]\n};\n\n/* ================= state & helpers ================= */\nvar state={todayGrade:5,todayLesson:0,grade:5,lesson:0,level:\"basic\",quiz:1,salt:0};\nvar $=function(id){return document.getElementById(id)};\nfunction esc(s){return s.replace(/&/g,\"&amp;\").replace(/</g,\"&lt;\")}\nfunction rng(seed){return function(){seed|=0;seed=seed+0x6D2B79F5|0;var t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}\nfunction shuffled(arr,seed){var a=arr.slice(),r=rng(seed);for(var i=a.length-1;i>0;i--){var j=Math.floor(r()*(i+1));var t=a[i];a[i]=a[j];a[j]=t}return a}\nvar LOGO='<svg width=\"44\" height=\"29\" viewBox=\"0 0 52 34\" aria-hidden=\"true\"><path d=\"M26 7 C20 2.5 11 2 4 4.5 V28 C11 25.5 20 26 26 30.5 C32 26 41 25.5 48 28 V4.5 C41 2 32 2.5 26 7 Z\" fill=\"#0e7c86\"/><path d=\"M26 7 C20 2.5 11 2 4 4.5 V28 C11 25.5 20 26 26 30.5 Z\" fill=\"#12355b\"/><path d=\"M26 7 V30.5\" stroke=\"#f2b705\" stroke-width=\"2.4\"/><path d=\"M9 9.5 C13 8.2 18 8.4 22 10.4 M9 14.5 C13 13.2 18 13.4 22 15.4 M30 10.4 C34 8.4 39 8.2 43 9.5 M30 15.4 C34 13.4 39 13.2 43 14.5\" stroke=\"#fff\" stroke-width=\"1.8\" fill=\"none\" stroke-linecap=\"round\"/></svg>';\n\n/* accordions: closed, open on tap */\ndocument.querySelectorAll(\".acc-head,.sub-head\").forEach(function(h){\n  h.addEventListener(\"click\",function(){\n    var box=h.parentElement, open=box.classList.toggle(\"open\");\n    h.setAttribute(\"aria-expanded\",open?\"true\":\"false\");\n  });\n});\n\n/* ================= today board ================= */\nfunction gradeSeg(el,current,cb,cls){\n  el.innerHTML=[5,6,7,8].map(function(g){\n    return '<button type=\"button\" data-g=\"'+g+'\" class=\"'+(g===current?(\"on \"+(cls||\"\")):\"\")+'\">الصف '+g+'</button>';\n  }).join(\"\");\n  el.querySelectorAll(\"button\").forEach(function(b){b.addEventListener(\"click\",function(){cb(+b.dataset.g)})});\n}\nfunction renderToday(){\n  var L=LESSONS[state.todayGrade][state.todayLesson];\n  gradeSeg($(\"todayGrades\"),state.todayGrade,function(g){state.todayGrade=g;state.todayLesson=0;renderToday()});\n  $(\"todayLessons\").innerHTML=LESSONS[state.todayGrade].map(function(l,i){\n    return '<button type=\"button\" data-i=\"'+i+'\" class=\"'+(i===state.todayLesson?\"on teal-on\":\"\")+'\">'+esc(l.title)+'</button>';\n  }).join(\"\");\n  $(\"todayLessons\").querySelectorAll(\"button\").forEach(function(b){\n    b.addEventListener(\"click\",function(){state.todayLesson=+b.dataset.i;renderToday()});\n  });\n  $(\"lcGrade\").textContent=\"Grade \"+state.todayGrade+\" • Team Together — Oman\";\n  $(\"lcTitle\").textContent=L.title;\n  $(\"lcFocus\").textContent=L.focus;\n  $(\"lcVocab\").innerHTML=L.vocab.map(function(v){return \"<span>\"+esc(v[0])+\"</span>\"}).join(\"\");\n  $(\"prepBody\").innerHTML=\n    \"<h4>Learning Outcomes</h4><ul>\"+L.outcomes.map(function(o){return \"<li>\"+esc(o)+\"</li>\"}).join(\"\")+\"</ul>\"+\n    \"<h4>Warm-up / Prior Learning</h4><p>\"+esc(L.warmup)+\"</p>\"+\n    \"<h4>Presentation</h4><p>\"+esc(L.present)+\"</p>\"+\n    \"<h4>Practice</h4><p>\"+esc(L.practice)+\"</p>\"+\n    \"<h4>Formative Assessment</h4><p>\"+esc(L.exit)+\"</p>\";\n  $(\"ruleBody\").textContent=L.rule;\n  $(\"flashCards\").innerHTML=L.vocab.map(function(v){\n    return '<button type=\"button\" data-def=\"'+esc(v[1])+'\" data-word=\"'+esc(v[0])+'\">'+esc(v[0])+'</button>';\n  }).join(\"\");\n  $(\"flashCards\").querySelectorAll(\"button\").forEach(function(b){\n    b.addEventListener(\"click\",function(){\n      var f=b.classList.toggle(\"flipped\");\n      b.textContent=f?b.dataset.def:b.dataset.word;\n    });\n  });\n}\n(function(){\n  var now=new Date();\n  try{$(\"todayDate\").textContent=\"اليوم: \"+now.toLocaleDateString(\"ar-OM\",{weekday:\"long\",day:\"numeric\",month:\"long\",year:\"numeric\"});}\n  catch(e){$(\"todayDate\").textContent=\"درس اليوم\";}\n  var start=new Date(now.getFullYear(),0,0);\n  var day=Math.floor((now-start)/86400000);\n  state.todayLesson=day%2; /* rotates between the two sample lessons */\n})();\n\n/* timer */\nvar timer={left:300,total:300,id:null};\nfunction showClock(){var m=Math.floor(timer.left/60),s=timer.left%60;\n  $(\"clock\").textContent=(m<10?\"0\":\"\")+m+\":\"+(s<10?\"0\":\"\")+s;}\nfunction beep(){try{var C=window.AudioContext||window.webkitAudioContext;if(!C)return;\n  var ctx=new C(),o=ctx.createOscillator(),g=ctx.createGain();\n  o.frequency.value=880;g.gain.value=.15;o.connect(g);g.connect(ctx.destination);\n  o.start();o.stop(ctx.currentTime+.6);}catch(e){}}\n$(\"timerMins\").querySelectorAll(\"button\").forEach(function(b){\n  b.addEventListener(\"click\",function(){\n    $(\"timerMins\").querySelectorAll(\"button\").forEach(function(x){x.classList.remove(\"on\")});\n    b.classList.add(\"on\");stopTimer();timer.left=timer.total=+b.dataset.min*60;showClock();\n  });\n});\nfunction stopTimer(){if(timer.id){clearInterval(timer.id);timer.id=null}$(\"timerBtn\").textContent=\"ابدأ\"}\n$(\"timerBtn\").addEventListener(\"click\",function(){\n  if(timer.id){stopTimer();return}\n  if(timer.left<=0)timer.left=timer.total;\n  $(\"timerBtn\").textContent=\"إيقاف مؤقت\";\n  timer.id=setInterval(function(){\n    timer.left--;showClock();\n    if(timer.left<=0){stopTimer();beep();$(\"timerBtn\").textContent=\"انتهى الوقت — ابدأ من جديد\";}\n  },1000);\n});\n$(\"timerReset\").addEventListener(\"click\",function(){stopTimer();timer.left=timer.total;showClock()});\nshowClock();\n\n$(\"todayToSheet\").addEventListener(\"click\",function(){\n  state.grade=state.todayGrade;state.lesson=state.todayLesson;\n  renderGenControls();generate();\n  var acc=$(\"accGen\");\n  if(!acc.classList.contains(\"open\"))acc.querySelector(\".acc-head\").click();\n  acc.scrollIntoView({behavior:\"smooth\",block:\"start\"});\n});\n\n/* ================= generator ================= */\nfunction renderGenControls(){\n  gradeSeg($(\"genGrades\"),state.grade,function(g){state.grade=g;state.lesson=0;renderGenControls();generate()});\n  $(\"genLesson\").innerHTML=LESSONS[state.grade].map(function(l,i){\n    return '<option value=\"'+i+'\"'+(i===state.lesson?\" selected\":\"\")+'>'+esc(l.title)+\" — \"+esc(l.focus.replace(\"Grammar: \",\"\"))+\"</option>\";\n  }).join(\"\");\n  $(\"genLevel\").querySelectorAll(\"button\").forEach(function(b){\n    b.className=b.dataset.level===state.level?(\"on\"+(state.level===\"advanced\"?\" gold-on\":\"\")):\"\";\n  });\n  $(\"genQuiz\").querySelectorAll(\"button\").forEach(function(b){\n    b.className=+b.dataset.quiz===state.quiz?\"on teal-on\":\"\";\n  });\n  var adv=state.level===\"advanced\";\n  $(\"specLine\").innerHTML=\n    \"<span>Vocabulary 5</span><span>Grammar 5</span><span>Reading 5</span><span>Writing 5</span>\"+\n    (adv?\"<span class='extra'>Challenge +10</span>\":\"\")+\n    \"<span class='total'>Total \"+(adv?30:20)+\" marks</span>\";\n}\n$(\"genLesson\").addEventListener(\"change\",function(){state.lesson=+this.value;generate()});\n$(\"genLevel\").querySelectorAll(\"button\").forEach(function(b){\n  b.addEventListener(\"click\",function(){state.level=b.dataset.level;renderGenControls();generate()});\n});\n$(\"genQuiz\").querySelectorAll(\"button\").forEach(function(b){\n  b.addEventListener(\"click\",function(){state.quiz=+b.dataset.quiz;renderGenControls();generate()});\n});\n$(\"genBtn\").addEventListener(\"click\",function(){state.salt++;generate()});\n$(\"printBtn\").addEventListener(\"click\",function(){\n  document.body.classList.add(\"printing\");window.scrollTo({top:0,behavior:\"smooth\"});\n});\n$(\"backBtn\").addEventListener(\"click\",function(){document.body.classList.remove(\"printing\")});\n\nfunction optsHTML(q){\n  return '<span class=\"opts\">'+q[1].map(function(o,i){return \"abcd\"[i]+\") \"+esc(o)}).join(\"&nbsp;&nbsp;&nbsp;\")+\"</span>\";\n}\nfunction generate(){\n  var L=LESSONS[state.grade][state.lesson], adv=state.level===\"advanced\";\n  var seed=state.grade*1000+state.lesson*100+state.quiz*17+state.salt*131;\n  /* vocabulary matching: definitions shuffled */\n  var defs=shuffled(L.vocab.map(function(v,i){return {d:v[1],i:i}}),seed+1);\n  var vocabKey=L.vocab.map(function(v,i){\n    return (i+1)+\"-\"+\"ABCDE\"[defs.findIndex(function(x){return x.i===i})];\n  }).join(\" &nbsp; \");\n  var matchHTML='<div class=\"match\"><div>'+\n    L.vocab.map(function(v,i){return \"<div><b>\"+(i+1)+\".</b> \"+esc(v[0])+\" &nbsp;( &nbsp;&nbsp; )</div>\"}).join(\"\")+\n    \"</div><div>\"+\n    defs.map(function(x,i){return \"<div><b>\"+\"ABCDE\"[i]+\".</b> \"+esc(x.d)+\"</div>\"}).join(\"\")+\n    \"</div></div>\";\n  /* grammar + reading shuffled for parallel forms */\n  var gram=shuffled(L.grammar,seed+2), read=shuffled(L.reading.qs,seed+3);\n  var gramKey=gram.map(function(q,i){return (i+1)+\"-\"+\"abcd\"[q[2]]}).join(\" &nbsp; \");\n  var readKey=read.map(function(q,i){return (i+1)+\"-\"+\"abcd\"[q[2]]}).join(\" &nbsp; \");\n\n  $(\"sheet\").innerHTML=\n   '<div class=\"p-head\"><span class=\"plogo\">'+LOGO+'</span>'+\n   '<span class=\"pname\">Easy English<small>with Yasser Hassan</small></span>'+\n   '<span class=\"pmeta\">Grade '+state.grade+\" • Short Quiz \"+state.quiz+\n   '<br><span class=\"lvl\">'+(adv?\"Advanced Level\":\"Basic Level\")+\"</span></span></div>\"+\n   '<h2 class=\"p-title\">'+esc(L.title)+'</h2>'+\n   '<p class=\"p-sub\">'+esc(L.focus)+\" • Team Together — Oman</p>\"+\n   '<div class=\"student\"><div>Name<span class=\"blank\"></span></div>'+\n   '<div>Class<span class=\"blank\"></span></div><div>Date<span class=\"blank\"></span></div>'+\n   '<div class=\"score\">Score<br><b>___ / '+(adv?30:20)+\"</b></div></div>\"+\n\n   '<section class=\"qsec\"><h3>1. Vocabulary <span class=\"marks\">5 marks</span></h3>'+\n   '<p class=\"inst\">Match each word with its meaning. Write the letter in the brackets.</p>'+matchHTML+\"</section>\"+\n\n   '<section class=\"qsec\"><h3>2. Grammar <span class=\"marks\">5 marks</span></h3>'+\n   '<p class=\"inst\">Choose the correct answer.</p><ol class=\"qs\">'+\n   gram.map(function(q){return \"<li>\"+esc(q[0])+optsHTML(q)+\"</li>\"}).join(\"\")+\"</ol></section>\"+\n\n   '<section class=\"qsec\"><h3>3. Reading <span class=\"marks\">5 marks</span></h3>'+\n   '<p class=\"inst\">Read the text, then choose the correct answer.</p>'+\n   '<div class=\"passage\"><b>'+esc(L.reading.title)+\"</b><br>\"+esc(L.reading.text)+\"</div>\"+\n   '<ol class=\"qs\">'+read.map(function(q){return \"<li>\"+esc(q[0])+optsHTML(q)+\"</li>\"}).join(\"\")+\"</ol></section>\"+\n\n   '<section class=\"qsec\"><h3>4. Writing <span class=\"marks\">5 marks</span></h3>'+\n   '<p class=\"inst\">'+esc(L.writing.prompt)+\"</p>\"+\n   '<div class=\"bank\">'+L.writing.bank.map(function(w){return \"<span>\"+esc(w)+\"</span>\"}).join(\"\")+\"</div>\"+\n   '<div class=\"lines\"><div></div><div></div><div></div><div></div><div></div><div></div></div>'+\n   '<p class=\"check\">Check: capital letters ✓ &nbsp; full stops ✓ &nbsp; neat handwriting ✓</p></section>'+\n\n   (adv?'<section class=\"qsec challenge\"><h3>5. Challenge — Extra Practice <span class=\"marks\">10 marks</span></h3>'+\n   '<p class=\"inst\">Higher-level tasks for advanced learners. Answer on the lines.</p><ol class=\"qs\">'+\n   L.challenge.map(function(c){return \"<li>\"+esc(c[0])+'<div class=\"lines\"><div></div></div></li>'}).join(\"\")+\n   \"</ol></section>\":\"\")+\n\n   '<div class=\"p-foot\">Easy English with Yasser Hassan &nbsp;•&nbsp; <span class=\"ar\" dir=\"rtl\">من يريد عملاً خاصاً يتواصل مع مشرف المنصة</span></div>';\n\n  $(\"keyBody\").innerHTML=\n   \"<b>Vocabulary:</b> \"+vocabKey+\"<br><b>Grammar:</b> \"+gramKey+\"<br><b>Reading:</b> \"+readKey+\n   '<br><b>Writing — model answer:</b><div class=\"model\">'+esc(L.writing.model)+\"</div>\"+\n   (adv?\"<br><b>Challenge:</b><ol style='margin:4px 0;padding-left:20px'>\"+\n     L.challenge.map(function(c){return \"<li>\"+esc(c[1])+\"</li>\"}).join(\"\")+\"</ol>\":\"\");\n}\n\nrenderToday();\nrenderGenControls();\ngenerate();\n</script>\n</body>\n</html>\n";
  var css = document.createElement('style');
  css.id = 'ee-today-css';
  css.textContent =
    '#ee-today{background:linear-gradient(120deg,#eef6f7,#ffffff);border:2px solid #0e7c86;border-radius:24px;padding:18px 20px;margin:16px 0;box-shadow:0 14px 32px rgba(18,53,91,.14);direction:rtl;text-align:right}' +
    '#ee-today h3{margin:0 0 6px;color:#12355b;font-size:21px}' +
    '#ee-today p{margin:0 0 12px;color:#43586b;font-size:15px;line-height:1.7}' +
    '#ee-today .ee-today-note{margin:0 0 12px;background:#fdf3d3;border:1px solid #f2b705;border-radius:14px;padding:10px 14px;color:#6b5200;font-weight:700}' +
    '#ee-today iframe{width:100%;height:820px;border:0;border-radius:18px;background:#eef3f7}' +
    'body.ee-prep-view #ee-today{display:none !important}';
  document.head.appendChild(css);
  function card() {
    if (document.getElementById('gate')) return;
    if (!document.body.classList.contains('ee-inside')) return;
    if (document.getElementById('ee-today')) return;
    var anchor = document.getElementById('ee-lessons') ||
                 document.getElementById('ee-coverage') ||
                 document.querySelector('.ee-welcome');
    if (!anchor || !anchor.parentNode) return;
    var box = document.createElement('section');
    box.id = 'ee-today';
    box.setAttribute('aria-label', 'لوحة اليوم ومولّد أوراق العمل');
    box.innerHTML =
      '<h3>🗓️ لوحة اليوم ومولّد أوراق العمل</h3>' +
      '<p>درس اليوم وتحضيره وأدواته، وورقة عمل جاهزة للطباعة تحمل اسم وشعار Easy English with Yasser Hassan بمواصفات الاختبار القصير 1 و2 — الأساسي محفوظ والمتقدم يضيف Challenge أعلى مستوى، مع مفتاح إجابة وطباعة الورقة فقط. الأقسام مقفولة وتفتح بالضغط.</p>' +
      '<p class="ee-today-note">من يريد عملاً خاصاً يتواصل مع مشرف المنصة.</p>';
    var frame = document.createElement('iframe');
    frame.title = 'لوحة اليوم ومولّد أوراق العمل';
    frame.loading = 'lazy';
    frame.srcdoc = SAMPLE;
    box.appendChild(frame);
    anchor.parentNode.insertBefore(box, anchor.nextSibling);
  }
  var t = false;
  new MutationObserver(function () {
    if (t) return; t = true;
    requestAnimationFrame(function () { t = false; card(); });
  }).observe(document.body, { childList: true, subtree: true });
  card();
})();
