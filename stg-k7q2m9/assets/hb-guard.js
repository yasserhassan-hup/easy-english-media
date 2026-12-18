/* Withdrawn on 18 Dec 2026: the four Term-2 Revision Treasure handbooks are off the
   platform while their texts are rewritten. This closes any card that still points
   at one of them, wherever it renders. Delete this file and the link in index.html
   when the books come back. */
(function () {
  var DEAD = ['hb-grade5b.pdf', 'hb-grade6b.pdf', 'hb-grade7b.pdf', 'hb-grade8b.pdf'];
  function isDead(href) {
    if (!href) return false;
    for (var i = 0; i < DEAD.length; i++) if (href.indexOf(DEAD[i]) > -1) return true;
    return false;
  }
  function close(a) {
    var d = document.createElement('div');
    d.className = 'card off';
    d.setAttribute('style', 'max-width:520px;border:2px solid #e3cfc6');
    d.innerHTML = a.innerHTML;
    var num = d.querySelector('.num');
    if (num) num.style.background = '#9fb2c2';
    var tag = d.querySelector('.tag');
    if (tag) { tag.className = 'tag soon'; tag.textContent = 'Temporarily unavailable · غير متاح مؤقتًا'; }
    if (a.parentNode) a.parentNode.replaceChild(d, a);
  }
  function sweep() {
    var as = document.querySelectorAll('a[href]');
    for (var i = 0; i < as.length; i++) if (isDead(as[i].getAttribute('href'))) close(as[i]);
  }
  document.addEventListener('DOMContentLoaded', sweep);
  window.addEventListener('load', sweep);
  try { new MutationObserver(sweep).observe(document.documentElement, { childList: true, subtree: true }); } catch (e) {}
  setInterval(sweep, 2000);
})();
