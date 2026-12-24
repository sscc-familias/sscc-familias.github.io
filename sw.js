/* SSCC Familias · sw.js v1.0 · Mínimo a propósito: no guarda NADA y borra cualquier copia antigua,
   para que las familias vean siempre la última versión. */
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) { return Promise.all(ks.map(function (k) { return caches.delete(k); })); }).then(function () { return self.clients.claim(); }));
});
