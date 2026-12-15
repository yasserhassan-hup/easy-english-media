// Easy English — My Journey v2: smart path, falaj challenge, exam review,
// speak & record (on-device only), deep search, parent page, word of the
// day, friends challenge, smart mistakes, story, certificate, offline.
// progress saved on the student's device (localStorage). No school mention.
(function () {
  'use strict';
  var KEY = 'ee:journey';
  var QUIZ = {
    A: [['مفردات','I see a ___ in the sky.',['bird','book','chair'],0],
        ['قواعد','She ___ happy today.',['is','are','am'],0],
        ['مفردات','The opposite of hot is ___.',['cold','big','fast'],0],
        ['قراءة','Ali has a red ball. The ball is ___.',['red','blue','green'],0],
        ['قواعد','We ___ to school every day.',['go','goes','going'],0],
        ['كتابة','Choose the correct sentence.',['I like apples.','I likes apples.','I apple like.'],0]],
    B: [['قواعد','She ___ her homework yesterday.',['did','does','do'],0],
        ['مفردات','A place where we borrow books is a ___.',['library','market','garden'],0],
        ['قواعد','If it rains, we ___ at home.',['will stay','stays','stayed'],0],
        ['قراءة','The falaj carries water to farms. It helps ___.',['farmers','pilots','singers'],0],
        ['مفردات','To protect nature means to ___ it.',['keep it safe','sell it','hide it'],0],
        ['كتابة','Choose the best connector: I was tired, ___ I finished my work.',['but','because','so'],0]],
    C: [['قواعد','The report ___ by the students last week.',['was written','writes','is write'],0],
        ['مفردات','A significant change is an ___ change.',['important','invisible','ordinary'],0],
        ['قواعد','Had I known, I ___ earlier.',['would have come','will come','come'],0],
        ['قراءة','The writer mainly argues that technology should ___.',['serve people wisely','replace teachers','be avoided'],0],
        ['مفردات','To evaluate an idea is to ___ it.',['judge its value','copy it','forget it'],0],
        ['كتابة','Which sentence is most formal?',['I would appreciate your reply.','Reply me quick.','Hey, answer!'],0]]
  };
  var REVIEW = {
    A: {g:['am / is / are','have / has','can + verb'], v:['school','friend','water','happy','play'],
        q:[['He ___ my friend.',['is','are','am'],0],['I ___ a book.',['have','has','is'],0]]},
    B: {g:['Past simple','will / going to','comparatives'], v:['journey','protect','invention','healthy','future'],
        q:[['We ___ Muscat last year.',['visited','visit','visits'],0],['This book is ___ than that one.',['better','good','best'],0]]},
    C: {g:['Passive voice','Conditionals','Reported speech'], v:['significant','evaluate','consequence','approach','evidence'],
        q:[['The bridge ___ in 2010.',['was built','builds','is build'],0],['She said she ___ tired.',['was','is','be'],0]]}
  };
  var PHRASES = ['I can speak English with confidence.',
    'The falaj brings water to our farms.',
    'Reading every day makes me stronger.',
    'I will do my best in the exam.'];
  var DAYS = ['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس'];
  var TASKS = { 'مفردات':'راجع 8 كلمات من دروسك واكتب جملة بكل كلمة جديدة.',
    'قواعد':'حل تمرين قواعد قصيراً ودوّن خطأً واحداً تعلمت منه.',
    'قراءة':'اقرأ نصاً قصيراً وأجب: من؟ أين؟ ماذا حدث؟',
    'استماع':'استمع إلى مقطع الدرس واكتب خمس كلمات سمعتها.',
    'كتابة':'اكتب أربع جمل عن يومك مستخدماً كلمات هذا الأسبوع.' };
  var BADGES = [['🌱','أول خطوة'],['🧭','مستكشف المستوى'],['💧','أول مهمة'],
    ['🔥','سلسلة 3 أيام'],['🏆','بطل الفلج']];

  function fresh(){return{grade:0,term:1,qi:-1,answers:[],score:-1,level:'',weak:[],
    done:{},streak:0,lastDay:'',bonus:0,skills:{},last:'',mistakes:[],wordDay:'',storyWeek:'',certName:''};}
  var S = fresh();
  try { var p = JSON.parse(localStorage.getItem(KEY)); if (p) S = Object.assign(fresh(), p); } catch (e) {}
  function save(){ try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }
  function band(){ return S.grade <= 4 ? 'A' : S.grade <= 8 ? 'B' : 'C'; }
  function doneCount(){ return Object.keys(S.done).length; }
  function points(){ return (S.score > 0 ? S.score * 10 : 0) + doneCount() * 20 + (S.bonus || 0); }
  function today(){ var d = new Date(); return d.getFullYear() + '-' + (d.getMonth()+1) + '-' + d.getDate(); }
  function touch(label){
    var t = today();
    if (S.lastDay !== t) {
      var y = new Date(); y.setDate(y.getDate() - 1);
      var yk = y.getFullYear() + '-' + (y.getMonth()+1) + '-' + y.getDate();
      S.streak = (S.lastDay === yk) ? (S.streak || 0) + 1 : 1;
      S.lastDay = t;
    }
    if (label) S.last = label;
    save();
  }
  function record(skill, ok){
    if (!S.skills[skill]) S.skills[skill] = {ok:0,total:0};
    S.skills[skill].total++; if (ok) S.skills[skill].ok++;
    touch(skill); save();
  }
  function esc(s){ return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;'); }
  function speak(text, rate){
    if (!('speechSynthesis' in window)) { toast('هذا الجهاز لا يدعم النطق المدمج.'); return; }
    try {
      speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(text);
      u.lang = 'en-US'; u.rate = rate || 0.95;
      var v = speechSynthesis.getVoices().filter(function(x){return /^en/i.test(x.lang);});
      if (v.length) u.voice = v[0];
      speechSynthesis.speak(u);
    } catch (e) { toast('تعذر تشغيل النطق على هذا الجهاز.'); }
  }

  var host = null, root = null, toastEl = null, phraseI = 0, recorder = null, chunks = [], searchIndex = null;
  function toast(msg){
    if (!toastEl) return;
    toastEl.textContent = msg; toastEl.classList.add('show');
    clearTimeout(toastEl._h);
    toastEl._h = setTimeout(function(){ toastEl.classList.remove('show'); }, 3200);
  }

  var CSS = [
    ':host{font-family:Rubik,system-ui,sans-serif;color:#16324a}',
    '*{box-sizing:border-box}',
    '.j-wrap{position:fixed;inset:0;z-index:2147483500;overflow-y:auto;background:linear-gradient(180deg,#e8f4f5,#fff 460px);padding:18px 14px 70px}',
    '.j-card{max-width:900px;margin:0 auto}',
    '.j-head{background:linear-gradient(150deg,#081a30,#12355b 55%,#0e7c86 135%);color:#fff;border-radius:26px;padding:26px 20px;text-align:center;box-shadow:0 18px 40px rgba(10,34,64,.28)}',
    '.j-head h2{margin:0;font-size:clamp(26px,5vw,40px);font-weight:900}',
    '.j-head p{margin:8px 0 0;color:#cfeef2;font-weight:700}',
    '.j-stats{display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:16px}',
    '.j-stat{background:#ffffff1c;border:1px solid #ffffff38;border-radius:16px;padding:8px 18px;font-weight:900}',
    '.j-sec{background:#fff;border:3px solid #e1edf0;border-radius:22px;margin-top:16px;overflow:hidden;box-shadow:0 12px 28px rgba(18,53,91,.1)}',
    '.j-sec-head{width:100%;display:flex;align-items:center;gap:12px;background:none;border:0;cursor:pointer;font:inherit;text-align:right;padding:18px 20px;font-size:19px;font-weight:900;color:#12355b;min-height:60px}',
    '.j-sec-head .ic{font-size:28px}.j-sec-head .chev{margin-inline-start:auto;transition:transform .25s;color:#0e7c86}',
    '.j-sec.open .chev{transform:rotate(180deg)}',
    '.j-sec-body{display:none;padding:4px 20px 22px}',
    '.j-sec.open .j-sec-body{display:block}',
    '.j-btn{border:0;cursor:pointer;font:inherit;font-weight:900;border-radius:999px;padding:12px 24px;min-height:48px;background:linear-gradient(135deg,#12355b,#0e7c86);color:#fff}',
    '.j-btn.gold{background:linear-gradient(180deg,#ffd84d,#f2b705);color:#3a2a00}',
    '.j-btn.ghost{background:#fff;color:#12355b;border:2px solid #d5e3e8}',
    '.j-btn:disabled{opacity:.55;cursor:default}',
    '.j-row{display:flex;gap:10px;flex-wrap:wrap;align-items:center;margin-top:14px}',
    '.j-grades{display:grid;grid-template-columns:repeat(6,1fr);gap:10px;margin-top:12px}',
    '.j-grade{cursor:pointer;font:inherit;font-weight:900;background:#f4fafa;border:3px solid #d5e3e8;border-radius:16px;padding:12px 4px;color:#12355b;min-height:52px}',
    '.j-grade.sel{border-color:#f2b705;background:#fff7dd}',
    '.j-note{background:#fff7dd;border:2px solid #f2b705;border-radius:14px;padding:12px 16px;font-weight:700;margin-top:12px}',
    '.j-q{font-size:20px;font-weight:900;direction:ltr;text-align:left;margin:16px 0 10px}',
    '.j-opt{display:block;width:100%;text-align:left;direction:ltr;cursor:pointer;font:inherit;font-weight:800;background:#f4fafa;border:3px solid #d5e3e8;border-radius:16px;padding:13px 16px;margin-top:9px;min-height:50px}',
    '.j-opt.right{border-color:#22a85c;background:#e7f7ee}.j-opt.wrong{border-color:#c8102e;background:#fdecec}',
    '.j-chip{display:inline-block;background:#e8f4f5;border-radius:999px;padding:6px 14px;font-weight:800;margin:4px 2px}',
    '.j-plan{display:grid;gap:10px;margin-top:14px}',
    '.j-day{display:flex;gap:12px;align-items:center;background:#f4fafa;border-radius:16px;padding:14px 16px}',
    '.j-day b{color:#0e7c86;white-space:nowrap}.j-day.done{opacity:.65}.j-day .j-btn{margin-inline-start:auto;padding:9px 18px;min-height:44px}',
    '.j-badges{display:flex;gap:10px;flex-wrap:wrap;margin-top:14px}',
    '.j-badge{text-align:center;background:#f4fafa;border-radius:16px;padding:14px 12px;min-width:104px;font-weight:800;opacity:.45}',
    '.j-badge.on{opacity:1;border:2px solid #f2b705;background:#fff7dd}',
    '.j-badge .ic{font-size:32px;display:block}',
    '.j-vocab{display:flex;gap:8px;flex-wrap:wrap;margin-top:10px}',
    '.j-word{cursor:pointer;font:inherit;font-weight:900;direction:ltr;background:#e8f4f5;border:2px solid #0e7c86;color:#12355b;border-radius:999px;padding:9px 16px;min-height:44px}',
    '.j-phrase{font-size:22px;font-weight:900;direction:ltr;text-align:center;background:#f4fafa;border-radius:18px;padding:22px 16px;margin-top:14px}',
    '.j-search{width:100%;font:inherit;font-size:17px;font-weight:700;border:3px solid #d5e3e8;border-radius:16px;padding:14px 16px;margin-top:12px}',
    '.j-result{display:block;width:100%;text-align:right;cursor:pointer;font:inherit;font-weight:800;background:#f4fafa;border:2px solid #e1edf0;border-radius:14px;padding:13px 16px;margin-top:9px;min-height:48px}',
    '.j-bar{height:14px;background:#e8f4f5;border-radius:999px;overflow:hidden;margin:6px 0 12px}',
    '.j-bar i{display:block;height:100%;background:linear-gradient(90deg,#0e7c86,#f2b705)}',
    '.j-close{display:block;margin:24px auto 0}',
    '.j-word-big{font-size:40px;font-weight:900;color:#12355b;text-align:center;margin-top:8px}',
    '.j-feed{font-weight:800;margin-top:10px;min-height:26px}',
    '.j-code{text-align:center;font-size:26px;font-weight:900;letter-spacing:2px;background:#e8f4f5;border:2px dashed #0e7c86;border-radius:14px;padding:12px;margin:12px 0;color:#12355b}',
    '.j-toast{position:fixed;bottom:22px;left:50%;transform:translateX(-50%) translateY(80px);background:#12355b;color:#fff;font-weight:800;border-radius:999px;padding:13px 24px;z-index:2147483600;transition:transform .3s;max-width:92vw;text-align:center}',
    '.j-toast.show{transform:translateX(-50%)}',
    '@media(max-width:640px){.j-grades{grid-template-columns:repeat(4,1fr)}}',
    '@media(prefers-reduced-motion:reduce){*{transition:none!important}}'
  ].join('\n');

  function gradePicker(){
    var h = '<div class="j-grades">';
    for (var g = 1; g <= 12; g++) {
      h += '<button type="button" class="j-grade' + (S.grade === g ? ' sel' : '') +
        '" data-g="' + g + '">الصف ' + g + '</button>';
    }
    h += '</div><div class="j-row">' +
      '<button type="button" class="j-btn' + (S.term === 1 ? ' gold' : ' ghost') + '" data-term="1">الفصل الأول</button>' +
      '<button type="button" class="j-btn' + (S.term === 2 ? ' gold' : ' ghost') + '" data-term="2">الفصل الثاني</button></div>';
    if (S.grade === 9 && S.term === 2) {
      h += '<div class="j-note">مسار الصف التاسع — الفصل الثاني قيد الإعداد، وسيفتح مع بداية الفصل الثاني بإذن الله. جرّب الفصل الأول الآن.</div>';
    }
    return h;
  }
  function bindPicker(box){
    box.querySelectorAll('.j-grade').forEach(function(b){
      b.onclick = function(){
        var g = +b.dataset.g;
        if (S.grade !== g) { S.grade = g; S.qi = -1; S.answers = []; S.score = -1; S.level = ''; S.weak = []; S.done = {}; }
        touch('اختيار الصف ' + g); save(); renderAll();
      };
    });
    box.querySelectorAll('[data-term]').forEach(function(b){
      b.onclick = function(){ S.term = +b.dataset.term; save(); renderAll(); };
    });
  }

  function renderPath(box){
    var h = '<p>اختر صفك وفصلك، ثم اختبار مستوى قصير، وخطتك الأسبوعية تُبنى على نتيجتك.</p>' + gradePicker();
    if (!S.grade) { box.innerHTML = h + '<div class="j-note">اختر صفك أولاً ليظهر اختبارك.</div>'; bindPicker(box); return; }
    if (S.grade === 9 && S.term === 2) { box.innerHTML = h; bindPicker(box); return; }
    var qs = QUIZ[band()];
    if (S.score >= 0) {
      h += '<div class="j-note" style="text-align:center"><b style="font-size:22px">' + esc(S.level) + '</b><br>' +
        'أجبت عن ' + S.score + ' من ' + qs.length + ' وكسبت ' + (S.score * 10) + ' نقطة.</div>';
      if (S.weak.length) h += '<div>' + S.weak.map(function(w){return '<span class="j-chip">تقوية: ' + esc(w) + '</span>';}).join('') + '</div>';
      var skills = S.weak.slice();
      ['مفردات','قواعد','قراءة','استماع','كتابة'].forEach(function(s){ if (skills.length < 5 && skills.indexOf(s) < 0) skills.push(s); });
      h += '<div class="j-plan">' + DAYS.map(function(d, i){
        var done = !!S.done[i];
        return '<div class="j-day' + (done ? ' done' : '') + '"><b>' + d + '</b><span>' +
          esc(skills[i]) + ': ' + esc(TASKS[skills[i]]) + '</span>' +
          '<button type="button" class="j-btn' + (done ? ' ghost' : ' gold') + '" data-day="' + i + '"' +
          (done ? ' disabled' : '') + '>' + (done ? 'أنجزتها ✓' : 'أنجزت') + '</button></div>';
      }).join('') + '</div><div class="j-row"><button type="button" class="j-btn ghost" id="jRetake">إعادة الاختبار</button></div>';
      box.innerHTML = h; bindPicker(box);
      box.querySelectorAll('[data-day]').forEach(function(b){
        b.onclick = function(){
          S.done[b.dataset.day] = 1; S.bonus = (S.bonus || 0) + 0;
          record(skills[+b.dataset.day], true); touch('مهمة ' + DAYS[+b.dataset.day]);
          save(); toast('أحسنت! +20 نقطة'); renderAll();
        };
      });
      var r = box.querySelector('#jRetake');
      if (r) r.onclick = function(){ S.qi = 0; S.answers = []; S.score = -1; S.done = {}; save(); renderAll(); };
      return;
    }
    if (S.qi < 0) {
      h += '<div class="j-row"><button type="button" class="j-btn gold" id="jStart">ابدأ اختبار المستوى (6 أسئلة)</button></div>';
      box.innerHTML = h; bindPicker(box);
      box.querySelector('#jStart').onclick = function(){ S.qi = 0; S.answers = []; save(); renderAll(); };
      return;
    }
    var q = qs[S.qi], answered = S.answers.length > S.qi;
    h += '<p><b>السؤال ' + (S.qi + 1) + ' من ' + qs.length + '</b> · ' + esc(q[0]) + '</p>' +
      '<p class="j-q">' + esc(q[1]) + '</p>';
    q[2].forEach(function(o, i){
      var cls = 'j-opt';
      if (answered) { if (i === q[3]) cls += ' right'; else if (i === S.answers[S.qi]) cls += ' wrong'; }
      h += '<button type="button" class="' + cls + '" data-i="' + i + '"' + (answered ? ' disabled' : '') + '>' + esc(o) + '</button>';
    });
    if (answered) {
      h += '<div class="j-row"><b>' + (S.answers[S.qi] === q[3] ? 'إجابة صحيحة — أحسنت!' : 'ليست الصحيحة، لكنها خطوة للتعلم.') + '</b>' +
        '<button type="button" class="j-btn" id="jNext">' + (S.qi === qs.length - 1 ? 'شاهد نتيجتي وخطتي' : 'السؤال التالي') + '</button></div>';
    }
    box.innerHTML = h; bindPicker(box);
    box.querySelectorAll('.j-opt').forEach(function(b){
      b.onclick = function(){
        S.answers[S.qi] = +b.dataset.i;
        if (+b.dataset.i !== q[3]) rememberMistake([q[1], q[2], q[3], '']);
        record(q[0], +b.dataset.i === q[3]);
        save(); renderAll();
      };
    });
    var nx = box.querySelector('#jNext');
    if (nx) nx.onclick = function(){
      if (S.qi < qs.length - 1) S.qi++;
      else {
        S.score = 0; var weak = {};
        qs.forEach(function(qq, i){ if (S.answers[i] === qq[3]) S.score++; else weak[qq[0]] = 1; });
        S.weak = Object.keys(weak);
        S.level = S.score >= 5 ? 'بطل الفلج 🏆' : S.score >= 3 ? 'مستكشف الفلج 🧭' : 'بداية المسار 🌱';
        S.qi = -1; touch('اختبار المستوى'); toast('اكتمل الاختبار — خطتك جاهزة');
      }
      save(); renderAll();
    };
  }

  function renderChallenge(box){
    var on = [!!S.grade, S.score >= 0, doneCount() > 0, (S.streak || 0) >= 3, doneCount() >= 5];
    box.innerHTML = '<p>نقاطك وشاراتك وسلسلة أيامك محفوظة على هذا الجهاز، فارجع كل يوم وأكمل رحلتك.</p>' +
      '<div class="j-stats" style="justify-content:flex-start">' +
      '<span class="j-stat" style="background:#e8f4f5;border-color:#d5e3e8">⭐ ' + points() + ' نقطة</span>' +
      '<span class="j-stat" style="background:#e8f4f5;border-color:#d5e3e8">🔥 ' + (S.streak || 0) + ' يوم متتالٍ</span></div>' +
      '<div class="j-badges">' + BADGES.map(function(b, i){
        return '<div class="j-badge' + (on[i] ? ' on' : '') + '"><span class="ic">' + b[0] + '</span>' + b[1] + '</div>';
      }).join('') + '</div>' +
      '<div class="j-row"><button type="button" class="j-btn gold" id="jDaily">مهمة اليوم: اقرأ جملة بصوت عالٍ (+10)</button></div>';
    var d = box.querySelector('#jDaily');
    if (S.lastDaily === today()) { d.disabled = true; d.textContent = 'مهمة اليوم أنجزتها ✓ عد غداً'; }
    d.onclick = function(){
      S.lastDaily = today(); S.bonus = (S.bonus || 0) + 10;
      touch('مهمة اليوم'); save(); toast('أحسنت! +10 نقاط'); renderAll();
    };
  }

  function renderReview(box){
    var h = '<p>أهم القواعد والمفردات وأسئلة سريعة حسب صفك وفصلك. اضغط الكلمة لتسمع نطقها.</p>' + gradePicker();
    if (!S.grade) { box.innerHTML = h + '<div class="j-note">اختر صفك أولاً.</div>'; bindPicker(box); return; }
    if (S.grade === 9 && S.term === 2) { box.innerHTML = h; bindPicker(box); return; }
    var r = REVIEW[band()];
    h += '<h3>أهم القواعد</h3><div>' + r.g.map(function(x){return '<span class="j-chip" dir="ltr">' + esc(x) + '</span>';}).join('') + '</div>' +
      '<h3>مفردات مهمة</h3><div class="j-vocab">' + r.v.map(function(w){
        return '<button type="button" class="j-word" data-w="' + esc(w) + '">🔊 ' + esc(w) + '</button>'; }).join('') + '</div>' +
      '<h3>أسئلة سريعة</h3>' + r.q.map(function(q, qi){
        return '<p class="j-q">' + esc(q[0]) + '</p>' + q[1].map(function(o, i){
          return '<button type="button" class="j-opt" data-q="' + qi + '" data-i="' + i + '">' + esc(o) + '</button>';
        }).join('');
      }).join('');
    box.innerHTML = h; bindPicker(box);
    box.querySelectorAll('.j-word').forEach(function(b){ b.onclick = function(){ speak(b.dataset.w); }; });
    box.querySelectorAll('.j-opt').forEach(function(b){
      b.onclick = function(){
        var q = r.q[+b.dataset.q], ok = +b.dataset.i === q[2];
        b.classList.add(ok ? 'right' : 'wrong');
        if (!ok) rememberMistake([q[0], q[1], q[2], '']);
        record('قواعد', ok); touch('مراجعة الامتحان'); save();
        toast(ok ? 'صحيحة — أحسنت!' : 'حاول مرة أخرى');
        renderStats();
      };
    });
  }

  function renderSpeak(box){
    box.innerHTML = '<p>اسمع الجملة بصوت جهازك، ثم سجّل صوتك وقارن. تسجيلك يبقى على جهازك فقط ولا يُرفع أبداً.</p>' +
      '<div class="j-phrase">' + esc(PHRASES[phraseI]) + '</div>' +
      '<div class="j-row">' +
      '<button type="button" class="j-btn" id="jListen">🔊 اسمع</button>' +
      '<button type="button" class="j-btn ghost" id="jSlow">🐢 ببطء</button>' +
      '<button type="button" class="j-btn gold" id="jRec">🎙️ سجّل صوتي</button>' +
      '<button type="button" class="j-btn ghost" id="jNextPhrase">جملة أخرى</button></div>' +
      '<div class="j-row" id="jAudioRow"></div>';
    box.querySelector('#jListen').onclick = function(){ speak(PHRASES[phraseI], 0.95); };
    box.querySelector('#jSlow').onclick = function(){ speak(PHRASES[phraseI], 0.6); };
    box.querySelector('#jNextPhrase').onclick = function(){ phraseI = (phraseI + 1) % PHRASES.length; renderSpeak(box); };
    box.querySelector('#jRec').onclick = function(){
      var btn = this;
      if (recorder && recorder.state === 'recording') { recorder.stop(); return; }
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || typeof MediaRecorder === 'undefined') {
        toast('هذا الجهاز لا يدعم التسجيل من المتصفح.'); return;
      }
      navigator.mediaDevices.getUserMedia({audio:true}).then(function(stream){
        chunks = []; recorder = new MediaRecorder(stream);
        recorder.ondataavailable = function(e){ if (e.data.size) chunks.push(e.data); };
        recorder.onstop = function(){
          stream.getTracks().forEach(function(t){ t.stop(); });
          btn.textContent = '🎙️ سجّل صوتي';
          var url = URL.createObjectURL(new Blob(chunks, {type: recorder.mimeType || 'audio/webm'}));
          box.querySelector('#jAudioRow').innerHTML =
            '<audio controls src="' + url + '" style="width:100%"></audio>' +
            '<span class="j-chip">تسجيلك على جهازك فقط ✓</span>';
          record('استماع', true); touch('انطق وسجل'); save(); renderStats();
        };
        recorder.start(); btn.textContent = '⏹️ أوقف التسجيل';
      }).catch(function(){ toast('لم يُسمح بالميكروفون. اسمح به من إعدادات المتصفح لتسجل.'); });
    };
  }

  function buildIndex(){
    if (searchIndex) return searchIndex;
    searchIndex = [];
    for (var g = 1; g <= 12; g++) {
      searchIndex.push({t:'الصف ' + g + ' · Grade ' + g, k:'grade ' + g + ' صف ' + g, hash:'#/g' + g});
    }
    [['بنك القواعد · Grammar Bank','grammar قواعد','# /grammar'],
     ['دروس تفاعلية صف ثامن · Interactive Lessons','interactive دروس تفاعلية inventions','# /g8']
    ].forEach(function(x){ searchIndex.push({t:x[0], k:x[1], hash:x[2].replace(' ','')}); });
    ['present simple','past simple','future','passive','comparatives','conditionals'].forEach(function(x){
      searchIndex.push({t:'قواعد: ' + x, k:x + ' grammar قواعد', hash:'#/grammar'});
    });
    return searchIndex;
  }
  function renderSearch(box){
    box.innerHTML = '<p>ابحث بالعربية أو الإنجليزية في الصفوف والأقسام والقواعد.</p>' +
      '<input class="j-search" id="jSearchInput" type="search" placeholder="مثال: الصف الخامس · present simple · قاموس" aria-label="بحث">' +
      '<div id="jSearchResults"></div>';
    var input = box.querySelector('#jSearchInput'), out = box.querySelector('#jSearchResults');
    function run(){
      var q = input.value.trim().toLowerCase();
      var idx = buildIndex();
      var hits = idx.filter(function(x){ return !q || (x.t + ' ' + x.k).toLowerCase().indexOf(q) >= 0; }).slice(0, 10);
      out.innerHTML = hits.length ? hits.map(function(x){
        return '<button type="button" class="j-result" data-hash="' + x.hash + '">' + esc(x.t) + '</button>';
      }).join('') : '<div class="j-note">لا نتائج — جرّب كلمة أخرى.</div>';
      out.querySelectorAll('.j-result').forEach(function(b){
        b.onclick = function(){ closeJourney(); location.hash = b.dataset.hash; };
      });
    }
    input.addEventListener('input', run); run();
  }

  function renderParent(box){
    var skills = ['مفردات','قواعد','قراءة','استماع','كتابة'];
    var bars = skills.map(function(s){
      var v = S.skills[s] || {ok:0,total:0};
      var pct = v.total ? Math.round(v.ok / v.total * 100) : 0;
      return '<div><b>' + s + '</b> · ' + pct + '% (' + v.ok + '/' + v.total + ')</div>' +
        '<div class="j-bar"><i style="width:' + pct + '%"></i></div>';
    }).join('');
    var strong = skills.filter(function(s){ var v=S.skills[s]; return v && v.total && v.ok/v.total >= .7; });
    var weak = skills.filter(function(s){ var v=S.skills[s]; return v && v.total && v.ok/v.total < .5; });
    box.innerHTML = '<p>متابعة بسيطة من بيانات محفوظة على جهاز الطالب نفسه.</p>' +
      '<div class="j-stats" style="justify-content:flex-start">' +
      '<span class="j-stat" style="background:#e8f4f5;border-color:#d5e3e8">⭐ ' + points() + ' نقطة</span>' +
      '<span class="j-stat" style="background:#e8f4f5;border-color:#d5e3e8">🔥 ' + (S.streak||0) + ' يوم متتالٍ</span>' +
      '<span class="j-stat" style="background:#e8f4f5;border-color:#d5e3e8">آخر نشاط: ' + esc(S.last || '—') + '</span></div>' +
      '<div style="margin-top:16px">' + bars + '</div>' +
      '<div>' + (strong.length ? strong.map(function(s){return '<span class="j-chip">💪 قوة: ' + s + '</span>';}).join('') : '') +
      (weak.length ? weak.map(function(s){return '<span class="j-chip">🎯 يحتاج تقوية: ' + s + '</span>';}).join('') : '') +
      (!strong.length && !weak.length ? '<span class="j-chip">ابدأ نشاطاً لتظهر نقاط القوة والضعف</span>' : '') + '</div>' +
      '<div class="j-row"><button type="button" class="j-btn ghost" id="jReset">تصفير تقدمي</button></div>';
    box.querySelector('#jReset').onclick = function(){
      S = fresh(); try { localStorage.removeItem(KEY); } catch (e) {}
      save(); toast('تم تصفير التقدم'); renderAll();
    };
  }


  // --- New ideas: word of the day, friends challenge, smart mistakes,
  // story of the week, certificate, offline mode. All on-device.
  var BANK = [
    ['She ___ to school every day.',['go','goes','going'],1,'مع he/she/it نضيف s للفعل'],
    ['I have lived here ___ 2020.',['for','since','from'],1,'since مع نقطة بداية محددة'],
    ['The falaj carries ___ to the farms.',['water','sand','books'],0,'الفلج يحمل الماء إلى المزارع'],
    ['Which word means «سريع»?',['slow','fast','quiet'],1,'fast = سريع'],
    ['They ___ playing football now.',['is','am','are'],2,'مع they نستخدم are'],
    ['Yesterday we ___ a nice story.',['read','reads','reading'],0,'read في الماضي تُنطق red'],
    ['My bag is ___ than yours.',['big','bigger','biggest'],1,'المقارنة بين اثنين: bigger than'],
    ['___ you help me, please?',['Can','Does','Is'],0,'Can you…? لطلب المساعدة'],
    ['The opposite of «hot» is…',['warm','cold','dry'],1,'cold عكس hot'],
    ['He gets up ___ six o\u2019clock.',['in','on','at'],2,'at مع الساعات'],
    ['There are three ___ on the table.',['book','books','bookes'],1,'الجمع بإضافة s'],
    ['I ___ never been to Salalah.',['have','has','am'],0,'I have never been…']
  ];
  var WORDS = [
    ['brave','/breɪv/','شجاع','The brave boy helped his friend.','الولد الشجاع ساعد صديقه.',['خائف','سريع']],
    ['harvest','/ˈhɑːvɪst/','حصاد','Farmers collect the harvest in summer.','يجمع المزارعون الحصاد في الصيف.',['مطر','بذرة']],
    ['journey','/ˈdʒɜːni/','رحلة','Our journey to the mountains was fun.','كانت رحلتنا إلى الجبال ممتعة.',['بيت','درس']],
    ['clever','/ˈklevə/','ذكي','The clever girl solved the puzzle.','حلّت البنت الذكية اللغز.',['بطيء','متعب']],
    ['stream','/striːm/','جدول ماء','A small stream runs through the village.','جدول صغير يجري في القرية.',['جبل','طريق']],
    ['whisper','/ˈwɪspə/','يهمس','Please whisper in the library.','من فضلك اهمس في المكتبة.',['يصرخ','يضحك']],
    ['ancient','/ˈeɪnʃənt/','قديم جداً','We visited an ancient fort.','زرنا حصناً قديماً جداً.',['جديد','صغير']],
    ['generous','/ˈdʒenərəs/','كريم','My generous neighbour shares his dates.','جاري الكريم يشارك تمره.',['بخيل','غاضب']],
    ['shadow','/ˈʃædəʊ/','ظل','The palm tree gives us shadow.','النخلة تعطينا الظل.',['ضوء','صوت']],
    ['promise','/ˈprɒmɪs/','وعد','I promise to study every day.','أعد أن أذاكر كل يوم.',['سؤال','هدية']],
    ['gentle','/ˈdʒentl/','لطيف / رقيق','Be gentle with the little cat.','كن لطيفاً مع القطة الصغيرة.',['قاسٍ','سريع']],
    ['treasure','/ˈtreʒə/','كنز','Books are a real treasure.','الكتب كنز حقيقي.',['حجر','ورقة']],
    ['curious','/ˈkjʊəriəs/','محب للمعرفة','Curious students ask many questions.','الطلاب المحبون للمعرفة يسألون كثيراً.',['كسول','نعسان']],
    ['meadow','/ˈmedəʊ/','مرج أخضر','Goats eat grass in the meadow.','الماعز يأكل العشب في المرج.',['صحراء','بحر']]
  ];
  var STORY = { title:'The Little Falaj Keeper',
    paras:['Salim was ten years old. Every morning, he walked with his grandfather to the falaj. The water ran clear and cool between the palm trees.',
      'One hot day, Salim saw leaves and stones blocking the water. The farms at the end of the falaj were dry. "We must clean the channel," said his grandfather.',
      'Salim worked all morning. He moved the stones and cleared the leaves. Slowly, the water began to flow again, shining in the sun.',
      'That evening, the farmers smiled. "Thank you, little keeper," they said. Salim felt proud. He learned that small hands can do big work.'],
    qs:[['Where did Salim walk every morning?',['To the market','To the falaj','To school'],1,''],
      ['What blocked the water?',['Leaves and stones','A big fish','Sand only'],0,''],
      ['How did Salim feel at the end?',['Sad','Angry','Proud'],2,'']] };

  function rememberMistake(q){
    if (!S.mistakes) S.mistakes = [];
    var found = null;
    S.mistakes.forEach(function(m){ if (m.q === q[0]) found = m; });
    if (found) { found.right = 0; found.due = Date.now() + 864e5; }
    else S.mistakes.push({q:q[0], opts:q[1], ans:q[2], ar:q[3] || '', right:0, due:Date.now() + 864e5});
    save();
  }
  function shuffle(a, rnd){
    a = a.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor((rnd ? rnd() : Math.random()) * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  function mulberry(seed){
    return function(){
      seed |= 0; seed = seed + 0x6D2B79F5 | 0;
      var t = Math.imul(seed ^ seed >>> 15, 1 | seed);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }
  // Generic quiz runner: qs = [[question, [opts], answerIndex, arabicNote], ...]
  function runQuiz(el, qs, onDone, recordMistakes, onAnswer){
    var i = 0, score = 0;
    function show(){
      if (i >= qs.length) { el.innerHTML = ''; onDone(score, qs.length); return; }
      var q = qs[i];
      el.innerHTML = '<p><b>سؤال ' + (i + 1) + ' من ' + qs.length + '</b></p>' +
        '<p class="j-q">' + esc(q[0]) + '</p><div class="j-quiz-opts"></div>' +
        '<p class="j-feed" aria-live="polite"></p>';
      var box = el.querySelector('.j-quiz-opts'), feed = el.querySelector('.j-feed');
      q[1].forEach(function(o, idx){
        var b = document.createElement('button');
        b.type = 'button'; b.className = 'j-opt'; b.textContent = o;
        b.onclick = function(){
          box.querySelectorAll('.j-opt').forEach(function(x){ x.disabled = true; });
          var right = idx === q[2];
          if (right) { b.classList.add('right'); score++; feed.textContent = 'أحسنت! إجابة صحيحة ✓'; }
          else {
            b.classList.add('wrong'); box.children[q[2]].classList.add('right');
            feed.textContent = 'ليست الإجابة الصحيحة. ' + (q[3] || '');
            if (recordMistakes) rememberMistake(q);
          }
          if (onAnswer) onAnswer(q, right);
          var nx = document.createElement('button');
          nx.type = 'button'; nx.className = 'j-btn';
          nx.textContent = i + 1 < qs.length ? 'السؤال التالي' : 'النتيجة';
          nx.onclick = function(){ i++; show(); };
          var r = document.createElement('div'); r.className = 'j-row'; r.appendChild(nx);
          el.appendChild(r); nx.focus();
        };
        box.appendChild(b);
      });
    }
    show();
  }
  function addBonus(n, label){
    S.bonus = (S.bonus || 0) + n;
    touch(label); save(); renderStats();
  }

  function renderWord(box){
    var w = WORDS[Math.floor(Date.now() / 864e5) % WORDS.length];
    var done = S.wordDay === today();
    var opts = shuffle([w[2]].concat(w[5]));
    box.innerHTML = '<div class="j-word-big" dir="ltr">' + esc(w[0]) + '</div>' +
      '<p style="text-align:center;color:#5b7387" dir="ltr">' + esc(w[1]) + '</p>' +
      '<p style="text-align:center;font-size:20px;font-weight:900;color:#0e7c86">' + esc(w[2]) + '</p>' +
      '<div class="j-phrase" style="font-size:18px">' + esc(w[3]) +
      '<div dir="rtl" style="font-size:15px;color:#5b7387;font-weight:700">' + esc(w[4]) + '</div></div>' +
      '<div class="j-row"><button type="button" class="j-btn" id="jSayWord">🔊 اسمع النطق</button>' +
      '<button type="button" class="j-btn ghost" id="jSayEx">اسمع المثال</button></div>' +
      '<p><b>اختبر نفسك: ما معنى <span dir="ltr">' + esc(w[0]) + '</span>؟</b> <span class="j-chip">+10 نقاط</span></p>' +
      '<div id="jWordOpts"></div><p class="j-feed" aria-live="polite"></p>' +
      (done ? '<div class="j-note">أنجزت كلمة اليوم ✓ عد غداً لكلمة جديدة.</div>' : '');
    box.querySelector('#jSayWord').onclick = function(){ speak(w[0]); };
    box.querySelector('#jSayEx').onclick = function(){ speak(w[3]); };
    var obox = box.querySelector('#jWordOpts'), feed = box.querySelector('.j-feed');
    opts.forEach(function(o){
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'j-opt'; b.style.direction = 'rtl'; b.style.textAlign = 'right';
      b.textContent = o;
      b.onclick = function(){
        obox.querySelectorAll('.j-opt').forEach(function(x){ x.disabled = true; });
        if (o === w[2]) {
          b.classList.add('right');
          if (!done) { S.wordDay = today(); done = true; addBonus(10, 'كلمة اليوم'); feed.textContent = 'صحيح! حصلت على 10 نقاط ✓'; }
          else feed.textContent = 'صحيح! (نقاط اليوم أخذتها من قبل)';
        } else { b.classList.add('wrong'); feed.textContent = 'المعنى الصحيح: ' + w[2] + ' — جرّب كلمة الغد.'; }
      };
      obox.appendChild(b);
    });
  }

  function renderFriends(box){
    box.innerHTML = '<p>العب ٥ أسئلة، ثم انسخ <b>كود التحدي</b> وأرسله لصديقك. سيلعب نفس الأسئلة بالضبط ويقارن نتيجته بنتيجتك — دون حسابات.</p>' +
      '<div class="j-row"><button type="button" class="j-btn" id="jNewCh">ابدأ تحدياً جديداً</button></div>' +
      '<p><b>عندك كود من صديق؟ الصقه هنا</b></p>' +
      '<input class="j-search" id="jCodeIn" dir="ltr" placeholder="EE-XXXXXX" autocomplete="off" aria-label="كود التحدي">' +
      '<div class="j-row"><button type="button" class="j-btn gold" id="jJoinCh">العب تحدي صديقي</button></div>' +
      '<div id="jChArea"></div>';
    var area = box.querySelector('#jChArea');
    function pickQs(seed){ return shuffle(BANK, mulberry(seed)).slice(0, 5); }
    function encode(seed, score){ return 'EE-' + (seed * 10 + score).toString(36).toUpperCase(); }
    function decode(code){
      var m = /^EE-([0-9A-Z]+)$/i.exec(String(code).trim());
      if (!m) return null;
      var n = parseInt(m[1], 36);
      return {seed: Math.floor(n / 10), score: n % 10};
    }
    box.querySelector('#jNewCh').onclick = function(){
      var seed = Math.floor(Math.random() * 90000) + 1000;
      runQuiz(area, pickQs(seed), function(score, total){
        addBonus(score * 5, 'تحدي الأصدقاء');
        var code = encode(seed, score);
        area.innerHTML = '<p><b>نتيجتك: ' + score + ' من ' + total + '</b> <span class="j-chip">+' + (score * 5) + ' نقطة</span></p>' +
          '<p>أرسل هذا الكود لصديقك ليلعب نفس الأسئلة:</p>' +
          '<div class="j-code" dir="ltr">' + code + '</div>' +
          '<div class="j-row"><button type="button" class="j-btn" id="jCopyCode">انسخ الكود</button></div>' +
          '<p class="j-feed" aria-live="polite"></p>';
        area.querySelector('#jCopyCode').onclick = function(){
          var f = area.querySelector('.j-feed');
          function ok(){ f.textContent = 'تم النسخ ✓ الصقه في رسالة لصديقك.'; }
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(code).then(ok, function(){ f.textContent = 'انسخ الكود يدوياً: ' + code; });
          } else f.textContent = 'انسخ الكود يدوياً: ' + code;
        };
      }, true);
    };
    box.querySelector('#jJoinCh').onclick = function(){
      var d = decode(box.querySelector('#jCodeIn').value);
      if (!d || d.score > 5) { area.innerHTML = '<div class="j-note">الكود غير صحيح — تأكد أنه يبدأ بـ EE-</div>'; return; }
      runQuiz(area, pickQs(d.seed), function(score, total){
        addBonus(score * 5, 'تحدي الأصدقاء');
        var msg = score > d.score ? 'فزت على صديقك! 🏆'
          : score === d.score ? 'تعادل! العبوا تحدياً جديداً لحسم النتيجة.'
          : 'صديقك فاز هذه المرة — حاول في تحدي جديد!';
        area.innerHTML = '<p><b>نتيجتك: ' + score + ' من ' + total + ' — نتيجة صديقك: ' + d.score + ' من ' + total + '</b></p>' +
          '<div class="j-note">' + msg + '</div>';
      }, true);
    };
  }

  function renderMistakes(box){
    var list = S.mistakes || [];
    var due = list.filter(function(m){ return m.due <= Date.now(); }).length;
    box.innerHTML = '<p>كل سؤال تخطئ فيه في رحلتي يُحفظ هنا على جهازك، ويرجع إليك للمراجعة. إذا أجبته صحيحاً مرتين يخرج من القائمة — هكذا تتقنه.</p>' +
      '<p><b>أخطاء محفوظة: ' + list.length + (due ? ' — منها ' + due + ' جاهزة للمراجعة الآن' : '') + '</b></p>' +
      '<div class="j-row"><button type="button" class="j-btn" id="jTrain">تدرّب (٥ أسئلة)</button>' +
      '<button type="button" class="j-btn gold" id="jReviewMist"' + (list.length ? '' : ' disabled') + '>راجع أخطائي</button></div>' +
      '<div id="jMistArea"></div>';
    var area = box.querySelector('#jMistArea');
    box.querySelector('#jTrain').onclick = function(){
      runQuiz(area, shuffle(BANK).slice(0, 5), function(score, total){
        addBonus(score * 5, 'أخطائي الذكية');
        area.innerHTML = '<p><b>نتيجتك: ' + score + ' من ' + total + '</b></p><p>الأخطاء حُفظت هنا لترجع إليها.</p>';
      }, true);
    };
    var rv = box.querySelector('#jReviewMist');
    if (rv) rv.onclick = function(){
      var qs = (S.mistakes || []).map(function(m){ return [m.q, m.opts, m.ans, m.ar]; });
      runQuiz(area, qs, function(score, total){
        area.innerHTML = '<p><b>راجعت ' + total + ' سؤالاً وأصبت ' + score + '.</b></p>' +
          '<p>الأسئلة التي أتقنتها مرتين خرجت من قائمتك.</p>';
        renderStats();
      }, false, function(q, right){
        if (right) {
          S.mistakes = (S.mistakes || []).filter(function(m){
            if (m.q !== q[0]) return true;
            m.right = (m.right || 0) + 1; m.due = Date.now() + 2 * 864e5;
            return m.right < 2;
          });
        } else {
          (S.mistakes || []).forEach(function(m){ if (m.q === q[0]) { m.right = 0; m.due = Date.now() + 864e5; } });
        }
        save();
      });
    };
  }

  function renderStory(box){
    var weekKey = today().slice(0, 4) + '-' + Math.floor(Date.now() / (7 * 864e5));
    var done = S.storyWeek === weekKey;
    box.innerHTML = '<p class="j-q">' + esc(STORY.title) + '</p>' +
      '<div dir="ltr" style="text-align:left;font-size:17px;line-height:1.9">' +
      STORY.paras.map(function(p){ return '<p style="margin:10px 0">' + esc(p) + '</p>'; }).join('') + '</div>' +
      '<div class="j-row"><button type="button" class="j-btn" id="jListenStory">🔊 اسمع القصة بصوت الجهاز</button>' +
      '<button type="button" class="j-btn ghost" id="jStopStory">إيقاف</button></div>' +
      '<p><b>أسئلة الفهم</b> <span class="j-chip">+5 لكل إجابة صحيحة</span></p>' +
      '<div id="jStoryQs"><button type="button" class="j-btn gold" id="jStartStory">ابدأ أسئلة الفهم</button></div>' +
      (done ? '<div class="j-note">أنجزت قصة هذا الأسبوع ✓ قصة جديدة كل أسبوع.</div>' : '');
    box.querySelector('#jListenStory').onclick = function(){ speak(STORY.title + '. ' + STORY.paras.join(' '), 0.9); };
    box.querySelector('#jStopStory').onclick = function(){
      try { speechSynthesis.cancel(); } catch (e) {}
    };
    box.querySelector('#jStartStory').onclick = function(){
      var area = box.querySelector('#jStoryQs');
      runQuiz(area, STORY.qs, function(score, total){
        if (!done) { S.storyWeek = weekKey; done = true; addBonus(score * 5, 'قصة الأسبوع'); }
        area.innerHTML = '<p><b>أصبت ' + score + ' من ' + total + ' في قصة الأسبوع ✓</b></p>' +
          '<p>قصة جديدة كل أسبوع، بصوت الجهاز دون أي ملفات صوت.</p>';
      }, true);
    };
  }

  function renderCert(box){
    box.innerHTML = '<p>اكتب اسمك واختر إنجازك، وستُرسَم الشهادة على جهازك وتُحفظ صورةً عندك — دون رفع أي شيء.</p>' +
      '<p><b>اسم الطالب</b></p>' +
      '<input class="j-search" id="jCertName" placeholder="مثال: سالم بن محمد" maxlength="40" value="' + esc(S.certName || '') + '">' +
      '<p><b>الإنجاز</b></p>' +
      '<select class="j-search" id="jCertWhat">' +
      '<option>إكمال تحدي الفلج لهذا الأسبوع</option><option>إتقان كلمات اليوم لسبعة أيام</option>' +
      '<option>إنهاء قصة الأسبوع وأسئلتها</option><option>تصفية قائمة أخطائي الذكية</option></select>' +
      '<div class="j-row"><button type="button" class="j-btn gold" id="jMakeCert">اصنع شهادتي</button>' +
      '<button type="button" class="j-btn" id="jDlCert" disabled>احفظها على جهازي</button></div>' +
      '<canvas id="jCertCanvas" width="1000" height="700" aria-label="معاينة الشهادة" ' +
      'style="width:100%;height:auto;border:2px solid #e1edf0;border-radius:16px;margin-top:12px;background:#fff"></canvas>';
    var cv = box.querySelector('#jCertCanvas'), ctx = cv.getContext('2d');
    function draw(){
      var name = box.querySelector('#jCertName').value.trim() || 'طالبنا المجتهد';
      S.certName = name; save();
      var what = box.querySelector('#jCertWhat').value;
      ctx.fillStyle = '#fdfbf4'; ctx.fillRect(0, 0, 1000, 700);
      ctx.strokeStyle = '#12355b'; ctx.lineWidth = 10; ctx.strokeRect(24, 24, 952, 652);
      ctx.strokeStyle = '#f2b705'; ctx.lineWidth = 3; ctx.strokeRect(46, 46, 908, 608);
      ctx.beginPath(); ctx.moveTo(46, 600);
      for (var x = 46; x <= 954; x += 8) ctx.lineTo(x, 600 + Math.sin(x / 55) * 16);
      ctx.lineTo(954, 654); ctx.lineTo(46, 654); ctx.closePath();
      ctx.fillStyle = 'rgba(14,124,134,.3)'; ctx.fill();
      ctx.textAlign = 'center';
      ctx.fillStyle = '#0e7c86'; ctx.font = 'bold 30px Tahoma,Arial';
      ctx.fillText('Easy English with Yasser Hassan', 500, 118);
      ctx.fillStyle = '#12355b'; ctx.font = 'bold 58px Tahoma,Arial';
      ctx.fillText('شهادة إنجاز', 500, 196);
      ctx.fillStyle = '#5b7387'; ctx.font = '26px Tahoma,Arial';
      ctx.fillText('تُمنح هذه الشهادة إلى', 500, 258);
      ctx.fillStyle = '#b8860b'; ctx.font = 'bold 52px Tahoma,Arial';
      ctx.fillText(name, 500, 340);
      ctx.fillStyle = '#16324a'; ctx.font = '28px Tahoma,Arial';
      ctx.fillText('تقديراً لـ: ' + what, 500, 412);
      ctx.fillStyle = '#5b7387'; ctx.font = '24px Tahoma,Arial';
      ctx.fillText('نقاطي حتى اليوم: ' + points() + ' نقطة', 500, 468);
      ctx.fillText(new Date().toLocaleDateString('ar-EG'), 500, 516);
      ctx.beginPath(); ctx.arc(838, 512, 56, 0, 7); ctx.fillStyle = '#f2b705'; ctx.fill();
      ctx.beginPath(); ctx.arc(838, 512, 46, 0, 7); ctx.strokeStyle = '#fff'; ctx.lineWidth = 3; ctx.stroke();
      ctx.fillStyle = '#3a2a00'; ctx.font = 'bold 22px Tahoma,Arial'; ctx.fillText('أحسنت', 838, 520);
      box.querySelector('#jDlCert').disabled = false;
    }
    box.querySelector('#jMakeCert').onclick = draw;
    box.querySelector('#jDlCert').onclick = function(){
      var a = document.createElement('a');
      a.download = 'easy-english-certificate.png';
      a.href = cv.toDataURL('image/png');
      document.body.appendChild(a); a.click(); a.remove();
      touch('شهادة إنجاز'); save();
    };
    draw();
  }

  function renderOffline(box){
    var supported = 'serviceWorker' in navigator && 'caches' in window;
    box.innerHTML = '<p>آخر دروس وصفحات فتحتها وأنت متصل تُحفظ تلقائياً على جهازك، فتفتح دون إنترنت إذا انقطع. الملفات الثقيلة (PDF والصوت والفيديو) لا تُحفظ، حتى لا تمتلئ مساحة جهازك.</p>' +
      '<div class="j-note" id="jOffStatus">' + (supported
        ? (navigator.onLine ? 'أنت متصل الآن — الصفحات التي تفتحها تُحفظ لوقت انقطاع الإنترنت.'
                             : 'أنت دون إنترنت الآن — المحفوظ على جهازك ما زال يعمل.')
        : 'هذا المتصفح لا يدعم الحفظ دون إنترنت.') + '</div>' +
      '<div class="j-row"><button type="button" class="j-btn" id="jOffCheck">تحقق مما حُفظ على جهازي</button></div>' +
      '<p class="j-feed" aria-live="polite"></p>';
    box.querySelector('#jOffCheck').onclick = function(){
      var feed = box.querySelector('.j-feed');
      if (!supported) { feed.textContent = 'غير مدعوم على هذا المتصفح.'; return; }
      caches.keys().then(function(keys){
        var ours = keys.filter(function(k){ return k.indexOf('ee-student-') === 0; });
        if (!ours.length) { feed.textContent = 'لم يُحفظ شيء بعد — افتح دروسك وأنت متصل ثم عد.'; return null; }
        return Promise.all(ours.map(function(k){
          return caches.open(k).then(function(c){ return c.keys(); });
        })).then(function(lists){
          var n = lists.reduce(function(a, l){ return a + l.length; }, 0);
          feed.textContent = 'محفوظ على جهازك الآن: ' + n + ' صفحة وملفاً خفيفاً تعمل دون إنترنت ✓';
        });
      }).catch(function(){ feed.textContent = 'تعذر التحقق على هذا الجهاز.'; });
    };
  }

  // Register the lightweight offline worker (network-first, so platform
  // updates always win while online). Same folder as the student platform.
  function registerOffline(){
    if (!('serviceWorker' in navigator)) return;
    if (location.protocol !== 'https:' && location.hostname !== 'localhost') return;
    try {
      var base = location.pathname.replace(/[^/]*$/, '');
      navigator.serviceWorker.register(base + 'sw.js').catch(function(){});
    } catch (e) {}
  }
  if (document.readyState === 'complete') registerOffline();
  else window.addEventListener('load', registerOffline);


  var SECTIONS = [
    ['🧭','مساري الذكي','path', renderPath],
    ['🌊','تحدي الفلج','challenge', renderChallenge],
    ['🏆','مراجعة الامتحان','review', renderReview],
    ['🎙️','انطق وسجل','speak', renderSpeak],
    ['🔍','ابحث','search', renderSearch],
    ['👨‍👩‍👧','صفحة ولي الأمر','parent', renderParent],
    ['📖','كلمة اليوم','word', renderWord],
    ['👥','تحدي الأصدقاء','friends', renderFriends],
    ['🎯','أخطائي الذكية','mistakes', renderMistakes],
    ['🌴','قصة الأسبوع','story', renderStory],
    ['🏅','شهادة إنجاز','cert', renderCert],
    ['📴','بدون إنترنت','offline', renderOffline]
  ];
  function renderStats(){
    if (!root) return;
    var el = root.getElementById('jStats');
    if (el) el.innerHTML =
      '<span class="j-stat">⭐ ' + points() + ' نقطة</span>' +
      '<span class="j-stat">🔥 ' + (S.streak || 0) + ' يوم متتالٍ</span>' +
      '<span class="j-stat">' + esc(S.level || 'ابدأ رحلتك') + '</span>';
  }
  function renderAll(){
    if (!root) return;
    renderStats();
    SECTIONS.forEach(function(s){
      var box = root.getElementById('jBody-' + s[2]);
      if (box) s[3](box);
    });
  }
  function closeJourney(){
    if (host) { host.remove(); host = null; root = null; }
    var w = document.getElementById('ee-welcome');
    if (!w) document.documentElement.style.overflow = '';
  }
  function openJourney(){
    if (host) return;
    touch('');
    host = document.createElement('div');
    host.id = 'ee-journey';
    document.body.appendChild(host);
    root = host.attachShadow({mode:'open'});
    root.innerHTML = '<style>' + CSS + '</style>' +
      '<div class="j-wrap" dir="rtl" lang="ar"><div class="j-card">' +
      '<div class="j-head"><h2>رحلتي · <span dir="ltr">My Journey</span></h2>' +
      '<p>مسارك ونقاطك ومراجعتك في مكان واحد — تقدمك محفوظ على جهازك</p>' +
      '<div class="j-stats" id="jStats"></div></div>' +
      SECTIONS.map(function(s){
        return '<section class="j-sec" id="jSec-' + s[2] + '">' +
          '<button type="button" class="j-sec-head" aria-expanded="false">' +
          '<span class="ic" aria-hidden="true">' + s[0] + '</span>' + s[1] +
          '<span class="chev" aria-hidden="true">▾</span></button>' +
          '<div class="j-sec-body" id="jBody-' + s[2] + '"></div></section>';
      }).join('') +
      '<button type="button" class="j-btn ghost j-close" id="jClose">← عودة لاختيار الصف</button>' +
      '</div></div><div class="j-toast" role="status" aria-live="polite"></div>';
    toastEl = root.querySelector('.j-toast');
    root.querySelector('#jClose').onclick = closeJourney;
    root.querySelectorAll('.j-sec').forEach(function(sec){
      sec.querySelector('.j-sec-head').onclick = function(){
        var open = sec.classList.contains('open');
        root.querySelectorAll('.j-sec').forEach(function(x){
          x.classList.remove('open');
          x.querySelector('.j-sec-head').setAttribute('aria-expanded','false');
        });
        if (!open) {
          sec.classList.add('open');
          sec.querySelector('.j-sec-head').setAttribute('aria-expanded','true');
          sec.scrollIntoView({behavior:'smooth', block:'nearest'});
        }
      };
    });
    renderAll();
    host.querySelector('.j-wrap') && 0;
  }

  // Inject the My Journey icon beside the three grade-group icons on the
  // welcome step-2 page (inside its shadow DOM), re-asserting as needed.
  function inject(){
    var w = document.getElementById('ee-welcome');
    if (!w || !w.shadowRoot) return;
    var sr = w.shadowRoot;
    if (sr.getElementById('ee-journey-card')) return;
    var groups = sr.querySelector('.w-groups');
    if (!groups) return;
    var style = document.createElement('style');
    style.textContent =
      '.w-groups{grid-template-columns:repeat(4,1fr)!important;max-width:1180px!important}' +
      '@media(max-width:900px){.w-groups{grid-template-columns:repeat(2,1fr)!important}}' +
      '@media(max-width:520px){.w-groups{grid-template-columns:1fr!important}}';
    sr.appendChild(style);
    var card = document.createElement('button');
    card.type = 'button';
    card.id = 'ee-journey-card';
    card.className = 'w-group';
    card.style.setProperty('--gc', '#c8102e');
    card.setAttribute('aria-label', 'رحلتي My Journey');
    card.innerHTML = '<span class="ic" aria-hidden="true">🧭</span>' +
      '<span class="range">My Journey</span>' +
      '<span class="ar" lang="ar">رحلتي</span>' +
      '<span class="sub">مساري ونقاطي ومراجعتي</span>';
    card.addEventListener('click', openJourney);
    groups.appendChild(card);
  }
  inject();
  document.addEventListener('DOMContentLoaded', inject);
  window.addEventListener('load', inject);
  var tries = 0;
  var heal = setInterval(function(){
    tries++;
    inject();
    if (tries > 120) clearInterval(heal);
  }, 500);
  if ('MutationObserver' in window) {
    new MutationObserver(inject).observe(document.body, {childList:true});
  }
})();
