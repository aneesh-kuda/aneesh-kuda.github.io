// Retired: a Sati service worker was accidentally deployed at the site root.
// This version clears its caches and unregisters itself so visitors get the live portfolio.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => k === 'sati-v12').map(k => caches.delete(k))); // leave /sati/'s own cache alone
    await self.registration.unregister();
    const clients = await self.clients.matchAll({ type: 'window' });
    clients.forEach(c => c.navigate(c.url));
  })());
});
