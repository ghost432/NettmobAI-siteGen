// Unregister any previously cached service worker and clear all caches.
// This fixes the Workbox "non-precached-url: index.html" error from a
// stale SW that was registered by a previous deployment.
self.addEventListener('install', () => self.skipWaiting())
self.addEventListener('activate', async () => {
  const keys = await caches.keys()
  await Promise.all(keys.map((k) => caches.delete(k)))
  await self.clients.claim()
  await self.registration.unregister()
})
