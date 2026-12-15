/* Easy English student platform — luxury falaj finish v2
   Display/accessibility only: no routes, content or logic changed.
   Distinctive identity: a flowing falaj line (navy -> teal -> gold),
   soft lifted cards, gold focus rings. Reversible: remove this file
   and its <script> tag. */
(function () {
  'use strict';
  if (window.__eePolish) return; window.__eePolish = 1;

  var css = document.createElement('style');
  css.id = 'ee-polish';
  css.textContent =
    /* flowing falaj line across the very top */
    '#ee-falaj{position:fixed;top:0;left:0;right:0;height:4px;z-index:10002;pointer-events:none;' +
    'background:linear-gradient(90deg,#12355b,#0e7c86 35%,#2ec4b6 55%,#f2b705 80%,#12355b);' +
    'background-size:220% 100%;animation:ee-flow 9s linear infinite}' +
    '@keyframes ee-flow{to{background-position:-220% 0}}' +
    /* luxury lift on interactive surfaces inside the app */
    '#root button,#root a{transition:transform .22s ease,box-shadow .22s ease,filter .22s ease}' +
    '@media(hover:hover){#root button:hover,#root a:hover{transform:translateY(-2px);' +
    'box-shadow:0 12px 28px rgba(18,53,91,.22);filter:brightness(1.03)}}' +
    '#root button:active,#root a:active{transform:translateY(0) scale(.985)}' +
    /* clear gold focus for keyboard users */
    ':focus-visible{outline:3px solid #f2b705 !important;outline-offset:2px;border-radius:8px}' +
    '::selection{background:#f2b705;color:#12355b}' +
    'html{scrollbar-color:#0e7c86 #eef5f6;-webkit-tap-highlight-color:rgba(14,124,134,.18)}' +
    '@media(prefers-reduced-motion:no-preference){html{scroll-behavior:smooth}}' +
    '@media(prefers-reduced-motion:reduce){#ee-falaj{animation:none}' +
    '#root button,#root a{transition:none}}' +
    '@media print{#ee-falaj{display:none}}';
  document.head.appendChild(css);

  var bar = document.createElement('div');
  bar.id = 'ee-falaj'; bar.setAttribute('aria-hidden', 'true');
  document.body.appendChild(bar);

  /* performance: lazy-load below-fold images as the SPA renders them */
  function lazy(root) {
    (root || document).querySelectorAll('img:not([loading])').forEach(function (img) {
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

  /* content-review fixes: visible typo + missing image alt text */
  function fixText(root) {
    var w = document.createTreeWalker(root || document.body, NodeFilter.SHOW_TEXT);
    var n; while ((n = w.nextNode())) {
      if (n.nodeValue && n.nodeValue.indexOf('hoppies') !== -1)
        n.nodeValue = n.nodeValue.replace(/hoppies/g, 'hobbies');
    }
    (root || document).querySelectorAll('img:not([alt])').forEach(function (img) {
      img.alt = 'Easy English lesson image';
    });
    /* our own-text note under a passage: small and grey, not body text */
    (root || document).querySelectorAll('.read p').forEach(function (p) {
      if (p.textContent && p.textContent.indexOf('Written for this book in the shape of the paper') === 0) {
        p.style.fontSize = '13px';
        p.style.color = 'var(--sub)';
        p.style.margin = '6px 0 0';
        p.style.lineHeight = '1.45';
      }
    });
  }
  fixText();
  var tick2 = false;
  new MutationObserver(function () {
    if (tick2) return; tick2 = true;
    requestAnimationFrame(function () { tick2 = false; fixText(); });
  }).observe(document.body, { childList: true, subtree: true });
})();
