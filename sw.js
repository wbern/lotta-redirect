// Kill-switch service worker for the retired lotta-web.bernting.se PWA.
// Replaces the previous vite-plugin-pwa worker, clears all caches, unregisters
// itself, and reloads open clients so they follow the redirect to lotta.bernting.se.

self.addEventListener('install', () => {
  self.skipWaiting()
})

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys()
      await Promise.all(keys.map((k) => caches.delete(k)))
      await self.clients.claim()
      await self.registration.unregister()
      const clients = await self.clients.matchAll({ type: 'window' })
      for (const client of clients) {
        client.navigate(client.url)
      }
    })(),
  )
})

self.addEventListener('fetch', () => {
  // Pass-through: no caching, let the browser hit the network.
})
