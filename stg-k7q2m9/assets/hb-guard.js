/* Withdrawn on 18 Dec 2026: the Term-2 Revision Treasure handbooks are off the
   platform while their reading and listening texts are rewritten as our own.
   Grades 5, 6 and 7 came back on 19 Dec 2026 with rewritten texts and are no longer
   guarded; Grade 8 Term 2 (hb-grade8b.pdf) stays withdrawn. Delete this file and the
   link in index.html when Grade 8 comes back. */
(function () {
  var DEAD = ['hb-grade8b.pdf'];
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
