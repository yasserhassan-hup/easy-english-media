// Easy English — Interactive Lessons for students (Grade 8, Units 4 & 5) v1.
// Display-only companion: a 🎬 card/button inside Grade 8 routes opens a
// panel with Unit 4 / Unit 5 web lessons. No PDF/download links for
// students (those stay in the teachers platform). Welcome, grade groups,
// search and app routes are untouched.
(function () {
  'use strict';
  var BASE = '../tch-e-47182bbdd29b/lessons/';
  var UNITS = [
    { id: 'u4', title: 'Unit 4', ar: 'الوحدة الرابعة', color: '#0e7c86', lessons: [
      ['l1', "Should / Shouldn't"], ['l2', 'Everyday Expressions'],
      ['l3', '(not) as … as'], ['l4', 'Feelings & -ment'],
      ['l5', 'Feelings & Question Tags'], ['l6', 'Communicating without words'],
      ['l7', 'Opinions & Tag Questions'], ['l8', 'Opinion Essay — Reading'],
      ['l9', 'Opinion Essay — Writing'], ['l10', 'Unit Review'],
      ['gr1', 'Graded Reader 1 — The Puzzle Box']
    ] },
    { id: 'u5', title: 'Unit 5', ar: 'الوحدة الخامسة', color: '#805ad5', lessons: [
      ['l1', 'Great Inventions'], ['l2', 'Inventions: Team Talk'],
      ['l3', 'Relative Pronouns'], ['l4', 'An Important Discovery'],
      ['l5', 'Health, Medicine & Discoveries'], ['l6', 'Green Inventions'],
      ['l7', 'Sure or Not Sure? Great Inventors'], ['l8', 'The Time Capsule'],
      ['l9', 'Revision & Story Writing'], ['l10', 'Unit Review'],
      ['l11', 'Exam Practice'], ['gr1', 'Graded Reader 1 — At the Science Fair']
    ] }
  ];

  function isGrade8() { return /^#\/g8(\/|$)/.test(location.hash || ''); }

  var btn = null, overlay = null;

  function lessonLabel(code) {
    if (code === 'gr1') return 'GR1';
    return 'L' + code.slice(1);
  }

  function buildPanel() {
    var unitsHtml = UNITS.map(function (u) {
      var cards = u.lessons.map(function (l) {
        return '<a class="ee-il-lesson" href="' + BASE + 'g8b-' + u.id + '-' + l[0] + '/">' +
          '<span class="ee-il-num" style="background:' + u.color + '">' + lessonLabel(l[0]) + '</span>' +
          '<span class="ee-il-name">' + l[1] + '</span>' +
          '<span class="ee-il-go" aria-hidden="true">▶</span></a>';
      }).join('');
      return '<section class="ee-il-unit">' +
        '<h3><span style="color:' + u.color + '">📚 ' + u.title + '</span> ' +
        '<span class="ee-il-ar" lang="ar">' + u.ar + '</span></h3>' +
        '<div class="ee-il-grid">' + cards + '</div></section>';
    }).join('');

    overlay = document.createElement('div');
    overlay.id = 'ee-interactive-overlay';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-label', 'Interactive Lessons Grade 8');
    overlay.innerHTML =
      '<style>' +
      '#ee-interactive-overlay{position:fixed;inset:0;z-index:10003;background:rgba(8,26,48,.66);backdrop-filter:blur(3px);overflow-y:auto;padding:22px 14px 40px;font-family:Rubik,system-ui,sans-serif}' +
      '.ee-il-card{max-width:880px;margin:0 auto;background:linear-gradient(180deg,#f4fafa,#fff 220px);border-radius:28px;padding:26px 20px 30px;box-shadow:0 24px 54px rgba(8,26,48,.4);animation:ee-il-rise .4s both}' +
      '@keyframes ee-il-rise{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:none}}' +
      '.ee-il-head{text-align:center;margin-bottom:6px}' +
      '.ee-il-head .ee-il-ic{font-size:46px;display:block}' +
      '.ee-il-head h2{margin:4px 0 2px;color:#12355b;font-size:clamp(24px,4.4vw,36px);font-weight:900}' +
      '.ee-il-head p{margin:0;color:#55707f;font-weight:700}' +
      '.ee-il-unit h3{margin:24px 0 12px;font-size:21px;font-weight:900;color:#12355b}' +
      '.ee-il-ar{color:#55707f;font-size:16px}' +
      '.ee-il-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:12px}' +
      '.ee-il-lesson{display:flex;align-items:center;gap:12px;background:#fff;border:2px solid #e1edf0;border-radius:18px;padding:13px 14px;text-decoration:none;box-shadow:0 8px 20px rgba(18,53,91,.08);transition:transform .18s,box-shadow .18s,border-color .18s;min-height:58px}' +
      '.ee-il-lesson:hover{transform:translateY(-3px);border-color:#f2b705;box-shadow:0 16px 32px rgba(18,53,91,.16)}' +
      '.ee-il-lesson:focus-visible{outline:3px solid #f2b705;outline-offset:2px}' +
      '.ee-il-num{flex:0 0 auto;color:#fff;font-weight:900;border-radius:12px;padding:8px 10px;font-size:14px;min-width:44px;text-align:center}' +
      '.ee-il-name{flex:1;color:#16324a;font-weight:800;font-size:15px;line-height:1.3}' +
      '.ee-il-go{color:#0e7c86;font-weight:900}' +
      '.ee-il-close{display:block;margin:28px auto 0;background:#12355b;color:#fff;border:2px solid #f2b705;border-radius:999px;padding:12px 28px;font:inherit;font-weight:900;cursor:pointer;min-height:50px}' +
      '@media(prefers-reduced-motion:reduce){.ee-il-card{animation:none}.ee-il-lesson{transition:none}}' +
      '</style>' +
      '<div class="ee-il-card">' +
        '<div class="ee-il-head"><span class="ee-il-ic" aria-hidden="true">🎬</span>' +
        '<h2>Interactive Lessons</h2>' +
        '<p>Grade 8 · <span lang="ar">الصف الثامن — دروس تفاعلية</span></p></div>' +
        unitsHtml +
        '<button type="button" class="ee-il-close" id="ee-il-close">✕ إغلاق · Close</button>' +
      '</div>';
    document.body.appendChild(overlay);
    document.documentElement.style.overflow = 'hidden';
    overlay.querySelector('#ee-il-close').addEventListener('click', closePanel);
    overlay.addEventListener('click', function (e) { if (e.target === overlay) closePanel(); });
  }

  function openPanel() { if (!overlay) buildPanel(); overlay.style.display = 'block'; }
  function closePanel() {
    if (overlay) overlay.style.display = 'none';
    document.documentElement.style.overflow = '';
  }
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && overlay && overlay.style.display !== 'none') closePanel();
  });

  function syncButton() {
    if (isGrade8()) {
      if (!btn) {
        btn = document.createElement('button');
        btn.id = 'ee-interactive-btn';
        btn.type = 'button';
        btn.textContent = '🎬 Interactive Lessons · Grade 8';
        btn.setAttribute('aria-label', 'Interactive Lessons for Grade 8, Units 4 and 5');
        btn.style.cssText = 'position:fixed;bottom:70px;left:50%;transform:translateX(-50%);z-index:10001;' +
          'background:linear-gradient(135deg,#12355b,#0e7c86);color:#fff;border:2px solid #f2b705;' +
          'border-radius:999px;padding:12px 22px;font-weight:900;font-size:15.5px;cursor:pointer;' +
          'box-shadow:0 12px 28px rgba(10,34,64,.38);font-family:inherit;min-height:50px;white-space:nowrap';
        btn.addEventListener('click', openPanel);
        document.body.appendChild(btn);
      }
      btn.style.display = 'block';
    } else if (btn) {
      btn.style.display = 'none';
      closePanel();
    }
  }

  window.addEventListener('hashchange', syncButton);
  document.addEventListener('DOMContentLoaded', syncButton);
  window.addEventListener('load', syncButton);
  syncButton();
})();
