/* Easy English student platform — global search companion v5
   Lightweight index: sections, grades, terms, grammar topics.
   Does NOT search full lesson content; the panel says so honestly. */
(function () {
  'use strict';
  if (window.__eeSearch) return; window.__eeSearch = 1;

  var SECTIONS = [
    ['🏠', 'Home · الرئيسية', 'الصفوف والمراحل', '#/home', 'home grades stages الرئيسية الصفوف'],
    ['📚', 'Grammar Bank · بنك القواعد', '42 موضوع قواعد', '#/grammar', 'grammar قواعد بنك'],
    ['📖', 'Mini Dictionary · القاموس المصغر', 'كلمات ومعانٍ ونطق', '#/dict', 'dictionary قاموس كلمات معنى'],
    ['💬', 'English Corner · ركن الإنجليزية', 'محادثة وتدريب', '#/talk', 'english corner talk conversation محادثة ركن'],
    ['✍️', 'Writing Types · أنواع الكتابة', 'نماذج كتابة', '#/wtypes', 'writing types كتابة أنواع'],
    ['📈', 'My Progress · تقدمي', 'متابعة إنجازك', '#/progress', 'progress تقدمي إنجاز'],
    ['🎯', 'Diagnostic · اختبار تحديد المستوى', 'اعرف مستواك', '#/diag', 'diagnostic level test مستوى تحديد'],
    ['🌴', 'Welcome · أهلاً بك', 'بداية المنصة', '#/welcome', 'welcome start بداية أهلا']
  ];
  var GRAMMAR = ['Present simple','Present continuous','Past simple','Past continuous','Present perfect','Past perfect','Future simple','Future continuous','Passive voice','First conditional','Zero conditional','Third conditional','Reported speech','Question tags','Relative clauses','Comparatives and superlatives','Modal verbs','Articles a an the','Prepositions','Gerund and infinitive','Question words'];
  var GRAMMAR_AR = {'Present simple':'المضارع البسيط','Past simple':'الماضي البسيط','Present perfect':'المضارع التام','Passive voice':'المبني للمجهول','Reported speech':'الكلام المنقول','Comparatives and superlatives':'المقارنة والتفضيل','Modal verbs':'الأفعال الناقصة','Question tags':'الأسئلة الذيلية','Relative clauses':'جمل الوصل'};
  var AR_GRADES = ['الأول','الثاني','الثالث','الرابع','الخامس','السادس','السابع','الثامن','التاسع','العاشر','الحادي عشر','الثاني عشر'];
  var COLORS = {5:'#f47220',6:'#22a85c',7:'#805ad5',9:'#2696dc',12:'#c9930a'};

  var INDEX = [];
  SECTIONS.forEach(function (s) { INDEX.push({icon:s[0],title:s[1],sub:s[2],href:s[3],keys:s[4],cat:'قسم · Section'}); });
  for (var g = 1; g <= 12; g++) {
    (function (g) {
      INDEX.push({icon:'🎓',title:'Grade ' + g + ' · الصف ' + AR_GRADES[g-1],sub:'اختر الفصل الأول أو الثاني',href:'#/g' + g,keys:'grade ' + g + ' صف ' + AR_GRADES[g-1] + ' ' + g,cat:'صف · Grade',color:COLORS[g]});
      INDEX.push({icon:'📘',title:'Grade ' + g + ' Term 1 · الصف ' + AR_GRADES[g-1] + ' فصل أول',sub:'وحدات الفصل الأول',href:'#/g' + g + 'a',keys:'grade ' + g + ' term 1 فصل اول ' + AR_GRADES[g-1],cat:'فصل · Term',color:COLORS[g]});
      INDEX.push({icon:'📗',title:'Grade ' + g + ' Term 2 · الصف ' + AR_GRADES[g-1] + ' فصل ثانٍ',sub:'وحدات الفصل الثاني',href:'#/g' + g + 'b',keys:'grade ' + g + ' term 2 فصل ثاني ' + AR_GRADES[g-1],cat:'فصل · Term',color:COLORS[g]});
    })(g);
  }
  GRAMMAR.forEach(function (t) {
    INDEX.push({icon:'📚',title:t + (GRAMMAR_AR[t] ? ' · ' + GRAMMAR_AR[t] : ''),sub:'في بنك القواعد',href:'#/grammar',keys:t.toLowerCase() + ' ' + (GRAMMAR_AR[t] || '') + ' grammar قواعد',cat:'قواعد · Grammar'});
  });

  /* Interactive Lessons (Grade 8 Units 4 & 5) — added in content review */
  var IL = [
    ['u4','l1',"Should / Shouldn't"],['u4','l2','Everyday Expressions'],
    ['u4','l3','(not) as … as'],['u4','l4','Feelings & -ment'],
    ['u4','l5','Feelings & Question Tags'],['u4','l6','Communicating without words'],
    ['u4','l7','Opinions & Tag Questions'],['u4','l8','Opinion Essay — Reading'],
    ['u4','l9','Opinion Essay — Writing'],['u4','l10','Unit Review'],
    ['u4','gr1','Graded Reader 1 — The Puzzle Box'],
    ['u5','l1','Great Inventions'],['u5','l2','Inventions: Team Talk'],
    ['u5','l3','Relative Pronouns'],['u5','l4','An Important Discovery'],
    ['u5','l5','Health, Medicine & Discoveries'],['u5','l6','Green Inventions'],
    ['u5','l7','Sure or Not Sure? Great Inventors'],['u5','l8','The Time Capsule'],
    ['u5','l9','Revision & Story Writing'],['u5','l10','Unit Review'],
    ['u5','l11','Exam Practice'],['u5','gr1','Graded Reader 1 — At the Science Fair']
  ];
  IL.forEach(function (l) {
    INDEX.push({icon:'🎬',title:l[2] + ' · Grade 8 ' + l[0].toUpperCase() + ' ' + l[1].toUpperCase(),
      sub:'درس تفاعلي · Interactive Lesson · الصف الثامن',
      href:'../tch-e-47182bbdd29b/lessons/g8b-' + l[0] + '-' + l[1] + '/',
      keys:(l[2] + ' interactive lesson درس تفاعلي صف ثامن grade 8 ' + l[0] + ' ' + l[1]).toLowerCase(),
      cat:'درس تفاعلي · Lesson'});
  });

  function norm(s) {
    return (s || '').toLowerCase()
      .replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي')
      .replace(/[ً-ٰٟ]/g, '').replace(/[^a-z0-9\u0600-\u06FF ]/g, ' ')
      .replace(/\s+/g, ' ').trim();
  }
  INDEX.forEach(function (it) { it._n = norm(it.title + ' ' + it.keys); });

  var css = document.createElement('style');
  css.textContent =
    '#ee-search-btn{position:fixed!important;bottom:14px!important;left:14px!important;z-index:2147483646!important;display:block!important;visibility:visible!important;opacity:1!important;pointer-events:auto!important;background:linear-gradient(135deg,#12355b,#0e7c86);color:#fff;border:2px solid #f2b705;border-radius:999px;padding:10px 18px;font-weight:800;font-size:15px;cursor:pointer;box-shadow:0 8px 22px rgba(10,34,64,.35);font-family:inherit}' +
    '#ee-search-btn:hover{transform:translateY(-2px)}' +
    '#ee-search-overlay{position:fixed!important;inset:0!important;z-index:2147483647!important;background:rgba(8,26,48,.62);backdrop-filter:blur(3px);display:none;align-items:flex-start;justify-content:center;padding:6vh 14px 14px}' +
    '#ee-search-overlay.open{display:flex}' +
    '#ee-search-panel{background:#fff;width:min(640px,100%);max-height:86vh;display:flex;flex-direction:column;border-radius:22px;overflow:hidden;box-shadow:0 24px 60px rgba(0,0,0,.4);font-family:inherit}' +
    '#ee-search-head{background:linear-gradient(90deg,#12355b,#0e7c86);color:#fff;padding:16px 18px}' +
    '#ee-search-head h2{margin:0 0 4px;font-size:20px}' +
    '#ee-search-head p{margin:0;font-size:13px;opacity:.9}' +
    '#ee-search-input{margin:14px 16px 6px;padding:14px 16px;font-size:17px;border:2px solid #0e7c86;border-radius:14px;outline:none;font-family:inherit;width:calc(100% - 32px);box-sizing:border-box}' +
    '#ee-search-input:focus{border-color:#f2b705;box-shadow:0 0 0 3px rgba(242,183,5,.35)}' +
    '#ee-search-results{overflow-y:auto;padding:8px 12px 14px}' +
    '.ee-sr{display:flex;gap:12px;align-items:center;width:100%;text-align:start;background:#f4f8fa;border:1px solid #dbe7ec;border-inline-start:5px solid var(--c,#0e7c86);border-radius:14px;padding:11px 13px;margin:7px 0;cursor:pointer;font-family:inherit}' +
    '.ee-sr:hover,.ee-sr.sel{background:#fff7dd;border-color:#f2b705}' +
    '.ee-sr .ic{font-size:24px}.ee-sr .tt{font-weight:800;color:#12355b;font-size:15.5px}' +
    '.ee-sr .sb{color:#55707f;font-size:13px}.ee-sr .ct{margin-inline-start:auto;font-size:11px;font-weight:700;color:#0e7c86;background:#e3f2f3;border-radius:999px;padding:3px 9px;white-space:nowrap}' +
    '#ee-search-empty{padding:22px;text-align:center;color:#55707f}' +
    '@media(max-width:640px){#ee-search-overlay{padding-top:3vh}#ee-search-btn{padding:9px 14px;font-size:14px}}';
  document.head.appendChild(css);

  var btn = document.createElement('button');
  btn.id = 'ee-search-btn'; btn.type = 'button';
  btn.textContent = '🔍 بحث · Search';
  btn.setAttribute('aria-label', 'بحث شامل · Global search');
  document.body.appendChild(btn);

  var ov = document.createElement('div');
  ov.id = 'ee-search-overlay';
  ov.innerHTML =
    '<div id="ee-search-panel" role="dialog" aria-modal="true" aria-label="بحث شامل">' +
    '<div id="ee-search-head"><h2>🔍 بحث شامل · Global Search</h2>' +
    '<p>ابحث في الأقسام والصفوف والفصول وموضوعات القواعد · Search sections, grades, terms &amp; grammar topics</p></div>' +
    '<input id="ee-search-input" type="search" placeholder="مثال: الصف السابع · present simple · قاموس" autocomplete="off">' +
    '<div id="ee-search-results"></div></div>';
  document.body.appendChild(ov);

  var input = ov.querySelector('#ee-search-input');
  var box = ov.querySelector('#ee-search-results');
  var current = [], sel = 0;

  function dynamic(q) {
    var out = [], m = q.match(/(?:grade|صف|الصف)?\s*(1[0-2]|[1-9])\b.*(?:unit|وحدة|الوحدة)\s*([1-9])/) ||
                     q.match(/(?:unit|وحدة|الوحدة)\s*([1-9]).*(?:grade|صف|الصف)\s*(1[0-2]|[1-9])/);
    if (m) {
      var a = +m[1], b = +m[2];
      var grade = a <= 12 && b <= 9 ? a : b, unit = a <= 12 && b <= 9 ? b : a;
      if (grade >= 1 && grade <= 12) {
        out.push({icon:'⛵',title:'Grade ' + grade + ' Unit ' + unit + ' · الصف ' + AR_GRADES[grade-1] + ' الوحدة ' + unit,sub:'الفصل الأول · Term 1',href:'#/g' + grade + 'a/u' + unit + '/vocab',cat:'وحدة · Unit',color:COLORS[grade]});
        out.push({icon:'⛵',title:'Grade ' + grade + ' Unit ' + unit + ' · الصف ' + AR_GRADES[grade-1] + ' الوحدة ' + unit,sub:'الفصل الثاني · Term 2',href:'#/g' + grade + 'b/u' + unit + '/vocab',cat:'وحدة · Unit',color:COLORS[grade]});
      }
    }
    return out;
  }

  function render(list) {
    current = list; sel = 0;
    if (!list.length) {
      box.innerHTML = '<div id="ee-search-empty">لا نتائج · No results<br>جرّب اسم صف أو قسم أو موضوع قواعد</div>';
      return;
    }
    box.innerHTML = list.map(function (it, i) {
      return '<button type="button" class="ee-sr' + (i === 0 ? ' sel' : '') + '" data-i="' + i + '" style="--c:' + (it.color || '#0e7c86') + '">' +
        '<span class="ic">' + it.icon + '</span><span><span class="tt">' + it.title + '</span><br><span class="sb">' + it.sub + '</span></span>' +
        '<span class="ct">' + it.cat + '</span></button>';
    }).join('');
    box.querySelectorAll('.ee-sr').forEach(function (el) {
      el.addEventListener('click', function () { go(current[+el.dataset.i]); });
    });
  }

  function search() {
    var q = norm(input.value);
    if (!q) { render(INDEX.slice(0, 8)); return; }
    var words = q.split(' ');
    var scored = [];
    INDEX.forEach(function (it) {
      var score = 0;
      words.forEach(function (w) {
        if (it._n.indexOf(w) === 0 || it._n.indexOf(' ' + w) > -1) score += 3;
        else if (it._n.indexOf(w) > -1) score += 1;
      });
      if (score >= words.length) scored.push([score, it]);
    });
    scored.sort(function (a, b) { return b[0] - a[0]; });
    render(dynamic(q).concat(scored.slice(0, 14).map(function (x) { return x[1]; })));
  }

  function go(it) {
    if (!it) return;
    close();
    if (it.href.charAt(0) !== '#') { location.href = it.href; return; }
    if (location.hash === it.href) { location.hash = '#/home'; setTimeout(function () { location.hash = it.href; }, 30); }
    else location.hash = it.href;
  }
  function open() { ov.classList.add('open'); input.value = ''; search(); setTimeout(function () { input.focus(); }, 30); }
  function close() { ov.classList.remove('open'); }

  btn.addEventListener('click', open);
  window.__eeOpenSearch = open;
  /* Welcome layer is recreated/reasserted above the app; keep the real
     search controls as the last body children so no stacking context or
     later overlay can bury them. The welcome shadow also carries its own
     identical button as a belt-and-braces entry point. */
  function ensureSearchOnTop() {
    if (!document.body) return;
    if (btn.parentNode !== document.body || document.body.lastElementChild !== btn) {
      if (!ov.classList.contains('open')) document.body.appendChild(ov);
      document.body.appendChild(btn);
    }
  }
  ensureSearchOnTop();
  if ('MutationObserver' in window) {
    new MutationObserver(ensureSearchOnTop).observe(document.body, { childList: true });
  }
  var ensureTries = 0;
  var ensureTimer = setInterval(function () {
    ensureSearchOnTop();
    if (++ensureTries >= 40) clearInterval(ensureTimer);
  }, 250);
  ov.addEventListener('click', function (e) { if (e.target === ov) close(); });
  input.addEventListener('input', search);
  document.addEventListener('keydown', function (e) {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); open(); }
    if (e.key === 'Escape') close();
    if (!ov.classList.contains('open')) return;
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      sel = Math.max(0, Math.min(current.length - 1, sel + (e.key === 'ArrowDown' ? 1 : -1)));
      box.querySelectorAll('.ee-sr').forEach(function (el, i) { el.classList.toggle('sel', i === sel); });
    }
    if (e.key === 'Enter' && document.activeElement === input) go(current[sel]);
  });
})();
