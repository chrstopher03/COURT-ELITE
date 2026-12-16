const CACHE_NAME = 'court-elite-v7-1-2';
const CORE_ASSETS = ['./', './index.html', './manifest.json', './icon.svg'];
self.addEventListener('install', event => event.waitUntil((async () => {
  const cache = await caches.open(CACHE_NAME);
  await cache.addAll(CORE_ASSETS);
  await self.skipWaiting();
})()));
self.addEventListener('activate', event => event.waitUntil((async () => {
  const keys = await caches.keys();
  await Promise.all(keys.filter(key => key.startsWith('court-elite-') && key !== CACHE_NAME).map(key => caches.delete(key)));
  await self.clients.claim();
})()));
self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;
  if (request.mode === 'navigate') {
    event.respondWith((async () => {
      try { const fresh = await fetch(request); if (fresh.ok) (await caches.open(CACHE_NAME)).put('./index.html', fresh.clone()); return fresh; }
      catch { return (await caches.match('./index.html')) || Response.error(); }
    })());
    return;
  }
  event.respondWith((async () => {
    const cached = await caches.match(request); if (cached) return cached;
    try { const response = await fetch(request); if (response.ok) (await caches.open(CACHE_NAME)).put(request, response.clone()); return response; }
    catch { return cached || Response.error(); }
  })());
});
