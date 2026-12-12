const KEY = 'ee-rt-g7-preview-v1';
const TOTAL_STATIONS = UNITS.reduce((n, u) => n + u.stations.length, 0);
const ALL_STATIONS = UNITS.flatMap(u => u.stations);

const el = (s) => { const d = document.createElement('div'); d.innerHTML = s.trim(); return d.firstElementChild; };
const esc = (s) => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const pad = (n) => String(n).padStart(2, '0');

function load() {
  try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; }
}
let ZOOM = false;
let S = Object.assign({ attempt: 0, history: [], done: [], lastStation: null, session: null, lastResult: null }, load());
const save = () => localStorage.setItem(KEY, JSON.stringify(S));

/* deterministic shuffle so a given attempt always shows the same option order */
function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = (t + Math.imul(t ^ t >>> 7, 61 | t)) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
/* Fisher-Yates: an unbiased option order, so the right answer is not always first */
function shuffle(arr, r) { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

function buildQuestions(bank, attempt) {
  const src = BANKS[bank];
  return src.map((q, i) => {
    const r = rng(1000 + attempt * 97 + i * 13 + (bank === 'B' ? 41 : 0));
    const order = shuffle(q.opts.map((_, k) => k), r);
    const opts = order.map(k => q.opts[k]);
    return { page: q.page, unit: q.unit, tag: q.tag, q: q.q, opts, correct: opts.indexOf(q.opts[q.a]) };
  });
}

/* ---------- views ---------- */
function topbar() {
  return `<div class="topbar">
    <img src="logo.png" alt="Easy English">
    <div class="brand">Easy English<small>with Yasser Hassan</small></div>
    <div class="chip">${BOOK.title}</div>
  </div>`;
}

function navHTML(active) {
  const items = [['Home', 'home', '#/'], ['Review', 'review', '#/'], ['Tests', 'tests', '#/map'], ['My work', 'work', '#/result']];
  return items.map(([label, k, go]) => `<div class="${k === active ? 'on' : ''}" data-go="${go}">
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
      ${k === 'home' ? '<path d="M4 10l8-6 8 6v9a1 1 0 01-1 1h-5v-6H10v6H5a1 1 0 01-1-1z"/>'
        : k === 'review' ? '<path d="M12 3l2.6 5.6 6.1.8-4.5 4.2 1.2 6-5.4-3-5.4 3 1.2-6L3.3 9.4l6.1-.8z"/>'
        : k === 'tests' ? '<path d="M6 4h9l4 4v12H6z"/><path d="M9 12h6M9 16h4"/>'
        : '<circle cx="12" cy="8" r="3.4"/><path d="M5 20c0-3.4 3-5.4 7-5.4s7 2 7 5.4"/>'}
    </svg>${label}</div>`).join('');
}

function unitDone(u) { return u.stations.filter(s => S.done.includes(s.page)).length; }

function viewHub() {
  const doneCount = ALL_STATIONS.filter(s => S.done.includes(s.page)).length;
  const pct = Math.round(doneCount / TOTAL_STATIONS * 100);
  const last = S.lastResult;
  return `
  ${topbar()}
  <div class="body">
    <h1>Review</h1>
    <div class="sub">Not a file you open and close.</div>

    <div class="hero">
      <div class="deco"></div>
      <div class="lbl">Revision Treasure</div>
      <h2>${BOOK.title}</h2>
      <div class="meta">${BOOK.pages} pages · 3 units · 2 mock tests</div>
      <div class="bar"><i style="width:${pct}%"></i></div>
      <div class="row">
        <b>${doneCount} / ${TOTAL_STATIONS} stations</b>
        <span>${last ? '· last check ' + last.when : ''}</span>
        <button class="btn-cream" data-go="#/map">Open
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#1F4E5A" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg>
        </button>
      </div>
    </div>

    <div class="grid2">
      <button class="card" data-go="#/check">
        <div class="ico"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#1F4E5A" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7.5V12l3 1.8"/></svg></div>
        <h3>3-minute check</h3>
        <p>8 questions that tell you which page to open</p>
      </button>
      <button class="card" data-page="${BOOK.nightBefore}">
        <div class="ico"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#1F4E5A" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 4h9l4 4v12H6z"/><path d="M9 12h6M9 16h4"/></svg></div>
        <h3>The night before</h3>
        <p>1 page · 5 minutes · the timing plan and the mark-losers</p>
      </button>
    </div>

    <div class="sect"><h4>Your stations</h4><div class="rule"></div></div>
    ${UNITS.map(u => {
      const d = unitDone(u);
      return `<button class="urow" data-go="#/map">
        <div class="num">${u.n}</div>
        <div class="t"><b>${u.name}</b><span>${d === 0 ? 'not started yet' : d + ' of ' + u.stations.length + ' stations done'}</span></div>
        <div class="dots">${u.stations.map(s => `<i class="${S.done.includes(s.page) ? 'on' : ''}"></i>`).join('')}</div>
      </button>`;
    }).join('')}

    ${S.lastStation ? `<button class="resume" data-page="${S.lastStation}">
      <div class="rt"><b>You stopped at</b><span>${esc(LESSONS[S.lastStation] || 'page ' + S.lastStation)} · page ${S.lastStation}</span></div>
      <div class="rgo">Continue</div>
    </button>` : ''}
    <div class="foot-note">Stations are saved on this device · no sign-in</div>
  </div>`;
}

function viewCheck() {
  if (!S.session) {
    const bank = S.attempt % 2 === 0 ? 'A' : 'B';
    S.session = { bank, i: 0, answers: new Array(8).fill(null), qs: buildQuestions(bank, S.attempt) };
    save();
  }
  const s = S.session, q = s.qs[s.i];
  const pct = Math.round((s.i) / 8 * 100);
  return `
  <div class="qhead">
    <button class="back" data-go="#/">‹</button>
    <div class="t"><b>Quick check</b><span>Question ${s.i + 1} of 8 · about 3 minutes</span></div>
    <div class="chip" style="margin-left:0">${BOOK.grade}</div>
  </div>
  <div class="pbar"><i style="width:${pct}%"></i></div>
  <div class="body">
    <div class="tag">${esc(q.tag || ('Unit ' + q.unit))}</div>
    <div class="qtext">${esc(q.q).replace(/______/g, '<span class="blank"></span>')}</div>
    ${q.opts.map((o, k) => `<button class="opt ${s.answers[s.i] === k ? 'sel' : ''}" data-opt="${k}">
      <div class="k">${'ABCD'[k]}</div><span>${esc(o)}</span></button>`).join('')}
    <div class="why">
      <b>After 8 questions you will know</b>
      <div class="wrow"><i></i>which page to open first</div>
      <div class="wrow"><i></i>what is still left in the unit</div>
      <div class="wrow"><i></i>when to sit Mock A</div>
    </div>
    <div class="sub" style="margin-top:10px;font-size:10px;">No marks here. This is not a test.</div>
  </div>
  <div class="qfoot">
    <div class="skip" data-skip="1">${s.answers[s.i] === null ? 'Not sure? Skip it and carry on' : 'Answer chosen'}</div>
    <button class="btn-main" data-next="1">${s.i === 7 ? 'See my result' : 'Next'}</button>
  </div>`;
}

function viewResult() {
  const r = S.lastResult;
  if (!r) return viewHub();
  const pct = r.score / 8;
  const C = 2 * Math.PI * 33;
  return `
  <div class="qhead">
    <button class="back" data-go="#/">‹</button>
    <div class="t"><b>Your result</b><span>8 questions · ${r.bank === 'A' ? 'set 1' : 'set 2'}</span></div>
    <div class="chip" style="margin-left:0">${BOOK.grade}</div>
  </div>
  <div class="body">
    <div class="score">
      <div class="donut">
        <svg width="80" height="80" viewBox="0 0 80 80">
          <circle cx="40" cy="40" r="33" fill="none" stroke="#E9F1F2" stroke-width="9"/>
          <circle cx="40" cy="40" r="33" fill="none" stroke="#2E7181" stroke-width="9" stroke-linecap="round"
            stroke-dasharray="${C.toFixed(1)}" stroke-dashoffset="${(C * (1 - pct)).toFixed(1)}" transform="rotate(-90 40 40)"/>
        </svg>
        <div class="dnum"><b>${r.score}</b><span>of 8</span></div>
      </div>
      <div class="txt">
        <b>${r.pages.length === 0 ? 'Nothing to review' : r.pages.length + (r.pages.length === 1 ? ' page to review' : ' pages to review')}</b>
        <span>${r.pages.length === 0
          ? 'You got all eight right.<br>Time to sit Mock A under exam conditions.'
          : 'Each one is a single page in the kit.<br>You do not need to start the booklet again.'}</span>
      </div>
    </div>

    ${r.pages.length ? `<div class="sect"><h4>Open these pages</h4><div class="rule"></div></div>
    ${r.pages.map(p => `<button class="rrow" data-page="${p}">
      <div class="pg">${p}</div>
      <div class="t"><b>${esc(LESSONS[p] || 'Page ' + p)}</b><span>page ${p}</span></div>
      <div class="go">Open</div>
    </button>`).join('')}` : ''}

    <button class="retry" data-go="#/retry">
      <b>${S.attempt % 2 === 1 ? 'Try set 2 of the questions' : 'Try set 1 again'}</b>
      <span>${S.attempt % 2 === 1
        ? '8 different questions on the same lessons.'
        : 'Both sets have been used, so these questions will repeat.'}</span>
    </button>
    <button class="btn-ghost" data-page="${BOOK.mockA}">Continue to Mock A · page ${BOOK.mockA}</button>

    <div class="hist">
      <div class="hh"><b>Your progress</b><span>same check, ${S.history.length} time${S.history.length === 1 ? '' : 's'}</span></div>
      <div class="bars">${S.history.map((h, i) => `<div class="b ${i === S.history.length - 1 ? 'now' : ''}">
        <em>${h.score}/8</em><div class="bt"><i style="height:${Math.max(8, h.score / 8 * 100)}%"></i></div><small>${h.bank === 'B' ? 'set 2' : 'set 1'} · ${h.when}</small></div>`).join('')}</div>
    </div>
  </div>
  <div class="qfoot">
    <div class="skip">Saved on this device · you can come back to it</div>
    <button class="btn-main" ${r.pages.length ? `data-page="${r.pages[0]}"` : `data-page="${BOOK.mockA}"`}>
      ${r.pages.length ? 'Start with page ' + r.pages[0] : 'Open Mock A'} · ${r.pages.length ? '3 minutes' : 'page ' + BOOK.mockA}
    </button>
  </div>`;
}

function viewMap() {
  const doneCount = ALL_STATIONS.filter(s => S.done.includes(s.page)).length;
  const boxDone = TEST_BOX.filter(b => S.done.includes(b.page)).length;
  const here = UNITS.find(u => unitDone(u) > 0 && unitDone(u) < u.stations.length) || UNITS[0];
  return `
  <div class="qhead">
    <button class="back" data-go="#/">‹</button>
    <div class="t"><b>Revision Treasure · ${BOOK.grade}</b><span>Semester 1 · ${BOOK.pages} pages · ${TOTAL_STATIONS} stations</span></div>
    <div class="chip" style="margin-left:0">${doneCount} / ${TOTAL_STATIONS}</div>
  </div>
  <div class="body">
    ${UNITS.map(u => {
      const d = unitDone(u);
      return `<div class="ucard ${u === here && d > 0 && d < u.stations.length ? 'here' : ''}">
        <div class="h"><div class="num">${u.n}</div><b>${u.name}</b>
          <div class="pp" ${u === here && d > 0 && d < u.stations.length ? 'style="color:#B98A2F"' : ''}>${d} / ${u.stations.length}</div></div>
        <div class="pills">${u.stations.map(s => `<button class="pill ${S.done.includes(s.page) ? 'done' : ''}" data-page="${s.page}"><b>${s.label}</b> ${s.page}</button>`).join('')}</div>
        <div class="ubar"><i style="width:${Math.round(d / u.stations.length * 100)}%"></i></div>
      </div>`;
    }).join('')}

    <div class="box">
      <div class="h">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#E3CE9B" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="10" width="17" height="10.5" rx="2"/><path d="M3.5 10h17M12 10v10.5M8.2 10a2.2 2.2 0 010-4.4C10 5.6 12 10 12 10s2-4.4 3.8-4.4a2.2 2.2 0 010 4.4"/></svg>
        <b>The test box</b><span style="margin-left:auto;font-size:9.5px;color:#BFD8DC;">${boxDone} of ${TEST_BOX.length}</span>
      </div>
      <div class="lines">${TEST_BOX.map(b => `<button data-page="${b.page}"><b>${b.label}</b><span>${b.page}</span></button>`).join('')}</div>
    </div>

    <div class="mocks">
      <button class="mock" data-page="${BOOK.mockA}"><b>Mock A · page ${BOOK.mockA}</b><span>40 marks · 2 hours · 8 pages</span></button>
      <button class="mock" data-page="${BOOK.mockB}"><b>Mock B · page ${BOOK.mockB}</b><span>40 marks · 2 hours · 8 pages</span></button>
    </div>

    <div class="foot-note">Each station is one page of the kit.</div>
    <div class="legend">
      <span><i class="lg on"></i>page done</span><span><i class="lg"></i>not yet</span>
      <span style="margin-left:auto;color:var(--teal);">Tap a station to open its page</span>
    </div>
  </div>`;
}

function viewPage(n) {
  const isStation = ALL_STATIONS.some(s => s.page === n) || TEST_BOX.some(b => b.page === n);
  const inRange = n >= 1 && n <= BOOK.pages;
  return `
  <div class="pv-head">
    <button class="back" data-go="#/map">‹</button>
    <div class="t"><b>${esc(LESSONS[n] || 'Page ' + n)}</b><span>Page ${n} of ${BOOK.pages} · Revision Treasure · ${BOOK.grade}</span></div>
  </div>
  <div class="pv-wrap ${ZOOM ? 'zoom' : ''}">
    ${inRange ? `<img class="pv-img" data-zoom="1" src="pages/p${pad(n)}.webp" alt="Page ${n}">` : `<div class="sub">Page ${n} is outside this booklet.</div>`}
    ${isStation ? `<div class="done-strip" data-done="${n}"><div class="tick">
      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#1F4E5A" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6L9 17l-5-5"/></svg>
      </div><div style="flex:1">${S.done.includes(n) ? 'Marked as done' : 'Mark this station as done'}</div></div>` : ''}
    <div class="pv-note">The page as printed. Use Zoom to read the small print.</div>
  </div>
  <div class="pv-bar">
    <button data-page="${Math.max(1, n - 1)}">‹ Prev</button>
    <button data-zoom="1" class="${ZOOM ? 'pri' : ''}">${ZOOM ? 'Fit page' : 'Zoom'}</button>
    <button data-pdf="${n}" title="Open the full PDF">PDF</button>
    <button data-page="${Math.min(BOOK.pages, n + 1)}">Next ›</button>
  </div>`;
}

/* ---------- router ---------- */
function render() {
  const app = document.getElementById('app');
  const nav = document.getElementById('nav');
  const h = location.hash || '#/';
  let html = '', active = 'review';
  const mPage = h.match(/^#\/page\/(\d+)/);
  if (h.startsWith('#/check')) html = viewCheck();
  else if (h.startsWith('#/result')) html = viewResult();
  else if (h.startsWith('#/map')) html = viewMap();
  else if (mPage) html = viewPage(parseInt(mPage[1], 10));
  else html = viewHub();
  app.innerHTML = html;
  const showNav = !h.startsWith('#/check') && !h.startsWith('#/result') && !mPage;
  nav.innerHTML = showNav ? navHTML(active) : '';
  nav.style.display = showNav ? 'flex' : 'none';
  document.body.style.paddingBottom = showNav ? 'calc(62px + env(safe-area-inset-bottom))' : '0';
  document.body.classList.toggle('has-qfoot', h.startsWith('#/check') || h.startsWith('#/result'));
  window.scrollTo(0, 0);
}

document.addEventListener('click', (e) => {
  const t = e.target.closest('[data-go],[data-page],[data-opt],[data-next],[data-skip],[data-pdf],[data-done],[data-zoom]');
  if (!t) return;
  if (t.dataset.go === '#/retry') { S.session = null; save(); location.hash = '#/check'; return; }
  if (t.dataset.go) { location.hash = t.dataset.go; return; }
  if (t.dataset.opt !== undefined) { S.session.answers[S.session.i] = +t.dataset.opt; save(); render(); return; }
  if (t.dataset.skip) { S.session.answers[S.session.i] = null; save(); render(); return; }
  if (t.dataset.next) {
    const s = S.session;
    if (s.i < 7) { s.i += 1; save(); render(); return; }
    finishCheck(); return;
  }
  if (t.dataset.page) { openPage(+t.dataset.page); return; }
  if (t.dataset.zoom) { ZOOM = !ZOOM; render(); return; }
  if (t.dataset.pdf) { window.open(BOOK.pdf + '#page=' + t.dataset.pdf, '_blank'); return; }
  if (t.dataset.done) { toggleDone(+t.dataset.done); render(); return; }
});

function openPage(n) {
  ZOOM = false;
  S.lastStation = n;
  save();
  location.hash = '#/page/' + n;
}

function toggleDone(n) {
  S.done = S.done.includes(n) ? S.done.filter(x => x !== n) : S.done.concat(n);
  save();
}

function finishCheck() {
  const s = S.session;
  const wrong = s.qs.map((q, i) => (s.answers[i] === q.correct ? null : q.page)).filter(Boolean);
  const pages = [...new Set(wrong)].sort((a, b) => a - b);
  const score = 8 - s.qs.filter((q, i) => s.answers[i] !== q.correct).length;
  const now = new Date();
  const when = now.getDate() + ' ' + ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][now.getMonth()];
  S.lastResult = { score, pages, when, bank: s.bank };
  S.history.push({ score, when, bank: s.bank });
  S.attempt += 1;
  S.session = null;
  save();
  location.hash = '#/result';
}

window.addEventListener('hashchange', render);
render();
