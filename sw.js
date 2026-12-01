/* Service Worker pembersih otomatis untuk menggantikan cache PWA versi lama */
self.addEventListener('install', function () {
  self.skipWaiting();
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    (async function () {
      try {
        var keys = await caches.keys();
        await Promise.all(
          keys.map(function (key) {
            return caches.delete(key);
          })
        );
      } catch (e) {
        /* Abaikan error penghapusan cache */
      }
      try {
        await self.registration.unregister();
      } catch (e) {
        /* Abaikan error unregister */
      }
      try {
        var clients = await self.clients.matchAll({ type: 'window' });
        for (var i = 0; i < clients.length; i += 1) {
          clients[i].navigate(clients[i].url);
        }
      } catch (e) {
        /* Abaikan error navigasi */
      }
    })()
  );
});
