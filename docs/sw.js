// Cache a consistent shell per build. Only fetch binary assets on demand.
const prefix = 'renyan-fort-' + self.registration.scope + '-'
const version = '38483c319ba8785f'
const shell = [
  'walk.html', 'walk.css', 'start.js', 'street.webp', 'seal.svg',
  'index.html', 'index.css', 'index.js', 'title.woff2',
  'scene.json', 'textures/index.json', 'lod/index.json',
  'tour.js', 'plan.js', 'three.min.js', 'poplar.js',
  'evidence-data.js','evidence.js','evidence.css'
]
const cacheName = prefix + version
self.addEventListener('install', event => {
  event.waitUntil(caches.open(cacheName).then(cache => cache.addAll(shell)))
})
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys()
    await Promise.all(keys.filter(k => k.startsWith(prefix) && k !== cacheName).map(k => caches.delete(k)))
    await self.clients.claim()
  })())
})
self.addEventListener('fetch', event => {
  const request = event.request
  if (request.method !== 'GET' || !request.url.startsWith(self.registration.scope)) return
  const path = request.url.slice(self.registration.scope.length).split(/[?#]/)[0] || 'index.html'
  if (!shell.includes(path) && !/^(?:assets|textures|lod)\/[\w-]+\.(?:bin|webp|jpg|png)$|^[\w-]+\.webp$/.test(path)) return
  const key = new URL(path, self.registration.scope).href
  event.respondWith((async () => {
    const cache = await caches.open(cacheName)
    const cached = await cache.match(key)
    if (cached && (shell.includes(path) || request.cache !== 'reload')) return cached
    const response = await fetch(request)
    if (response.ok && response.status === 200 && !response.redirected) {
      try { await cache.put(key, response.clone()) } catch { /* A full cache must not prevent visiting. */ }
    }
    return response
  })())
})
