// Migration worker: remove the old Flutter cache and retire this registration.
// Keep this URL available so existing installations can update themselves.
self.addEventListener('install', (event) => event.waitUntil(self.skipWaiting()));
self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    await Promise.all(['flutter-app-cache', 'flutter-temp-cache', 'flutter-app-manifest'].map((name) => caches.delete(name)));
    await self.registration.unregister();
    await self.clients.claim();
    for (const client of await self.clients.matchAll({ type: 'window' })) {
      const url = new URL(client.url);
      if (url.origin === self.location.origin && (url.pathname === '/' || url.pathname === '/index.html')) {
        await client.navigate(client.url);
      }
    }
  })());
});
