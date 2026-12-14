// Easy English Phase 1: approved horizontal logo on a navy header, with
// "with Yasser Hassan" written clearly beside it. Display only.
(function () {
  var LOGO = './assets/logo-horizontal.svg';
  function styleHeader() {
    var header = document.querySelector('header.top');
    if (!header) return;
    header.style.background = 'linear-gradient(90deg,#12355b,#0e4a63)';
    header.style.color = '#ffffff';
  }
  function swap(img) {
    var src = img.getAttribute('src') || '';
    if (!/logo-(emblem|full|badge-circle|badge-square)\.png/.test(src) &&
        src.indexOf('logo-horizontal.svg') === -1) return;
    img.setAttribute('src', LOGO);
    img.style.width = '150px';
    img.style.height = 'auto';
    img.style.maxHeight = '54px';
    img.style.flex = 'none';
    img.style.borderRadius = '12px';
    img.style.background = '#ffffff';
    img.style.padding = '4px 10px';
    img.style.boxSizing = 'content-box';
    img.style.objectFit = 'contain';
    var next = img.nextElementSibling;
    if (next && /Easy English|Yasser Hassan/.test(next.textContent || '')) {
      next.textContent = 'with Yasser Hassan';
      next.style.display = 'inline';
      next.style.color = '#ffffff';
      next.style.fontWeight = '600';
      next.style.marginInlineStart = '10px';
      next.style.whiteSpace = 'nowrap';
    }
    styleHeader();
  }
  function scan(root) {
    if (!root || !root.querySelectorAll) return;
    root.querySelectorAll('img').forEach(swap);
    styleHeader();
  }
  scan(document);
  new MutationObserver(function (mutations) {
    mutations.forEach(function (m) {
      m.addedNodes.forEach(function (node) {
        if (node.nodeType !== 1) return;
        if (node.tagName === 'IMG') swap(node);
        scan(node);
      });
    });
  }).observe(document.documentElement, { childList: true, subtree: true });
})();
