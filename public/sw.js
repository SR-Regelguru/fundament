/* Fundament – Service Worker: Netz zuerst, Cache als Rückfall. /api wird nie gecacht. */
var CACHE = 'fundament-v6';
var CORE = ['./', 'css/app.css?v=3', 'js/store.js?v=2', 'js/rechner.js?v=2', 'js/app.js?v=4',
  'data/zahlen.js?v=3', 'data/karten1.js?v=2', 'data/karten2.js?v=1', 'data/karten3.js?v=1',
  'data/lektionen.js?v=3', 'data/fach1.js?v=2', 'data/fach2.js?v=1', 'data/fach3.js?v=1', 'data/fach4.js?v=2', 'data/fach5.js?v=3', 'data/fach6.js?v=1', 'data/fachx1.js?v=1', 'data/fachx2.js?v=1', 'data/fachx3.js?v=1', 'data/fachx4.js?v=1', 'data/fachx5.js?v=1', 'data/fachx6.js?v=2', 'data/praxis.js?v=4', 'data/wissen.js?v=3', 'data/briefing.js', 'manifest.webmanifest',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png'];

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) {
    return Promise.all(CORE.map(function (u) {
      return fetch(u, { credentials: 'same-origin', redirect: 'manual' }).then(function (r) { if (r.ok && r.type === 'basic') return c.put(u, r); }).catch(function () {});
    }));
  }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('fetch', function (e) {
  var req = e.request, url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== location.origin || url.pathname.indexOf('/api/') >= 0 || url.pathname.indexOf('/cdn-cgi/') >= 0) return;
  e.respondWith(fetch(req).then(function (res) {
    if (res.ok && res.type === 'basic') { var copy = res.clone(); caches.open(CACHE).then(function (c) { c.put(req, copy); }); }
    return res;
  }).catch(function () {
    return caches.match(req).then(function (m) {
      if (m) return m;
      if (req.mode === 'navigate') return caches.match('./');
      return new Response('', { status: 504 });
    });
  }));
});
