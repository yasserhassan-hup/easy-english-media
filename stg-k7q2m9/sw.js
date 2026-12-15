// Easy English student platform — lightweight offline worker v1.
// Network-first: while online the live platform always wins, so updates
// are never blocked by the cache. Only light same-origin GET responses
// are kept for offline use; heavy files (PDF/audio/video) are never cached.
var CACHE = 'ee-student-v1';
var MAX_ENTRIES = 120;
var SKIP = /\.(pdf|mp3|mp4|m4a|wav|ogg|webm|zip|pptx?|docx?)$/i;

self.addEventListener('install', function () { self.skipWaiting(); });

self.addEventListener('activate', function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (k) {
        return (k.indexOf('ee-student-') === 0 && k !== CACHE)
          ? caches.delete(k) : null;
      }));
    }).then(function () { return self.clients.claim(); })
  );
});

function prune(cache) {
  return cache.keys().then(function (keys) {
    if (keys.length <= MAX_ENTRIES) return null;
    return Promise.all(keys.slice(0, keys.length - MAX_ENTRIES).map(function (r) {
      return cache.delete(r);
    }));
  });
}

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;
  var url;
  try { url = new URL(req.url); } catch (err) { return; }
  if (url.origin !== self.location.origin) return; // never touch other sites
  if (SKIP.test(url.pathname)) return; // heavy files: straight to network

  e.respondWith(
    fetch(req).then(function (res) {
      if (res && res.ok && res.type === 'basic') {
        var copy = res.clone();
        caches.open(CACHE).then(function (cache) {
          return cache.put(req, copy).then(function () { return prune(cache); });
        }).catch(function () {});
      }
      return res;
    }).catch(function () {
      return caches.match(req, { ignoreSearch: req.mode === 'navigate' })
        .then(function (hit) {
          if (hit) return hit;
          if (req.mode === 'navigate') {
            return caches.match('./index.html', { ignoreSearch: true });
          }
          return Response.error();
        });
    })
  );
});
