// AnLành Care — Service Worker v2.0 (App Shell Cache + Offline Friendly Fallback)
const CACHE_NAME = 'anlanh-pages-v1';
const SHELL_FILES = ['./', './index.html', './gioi-thieu.html', './manifest.json', './icon.svg', './css/app.css', './css/landing.css', './js/app.js', './js/static-api.js'];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(SHELL_FILES)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);
  if (url.pathname.startsWith('/api/')) {
    event.respondWith(
      fetch(event.request).catch(() =>
        new Response(JSON.stringify({ ok: false, offline: true, error: 'Đang mất mạng. Dữ liệu đã xem vẫn giữ nguyên.' }), {
          status: 503,
          headers: { 'content-type': 'application/json; charset=utf-8' },
        })
      )
    );
    return;
  }
  if (event.request.method !== 'GET') return;
  event.respondWith(
    caches.match(event.request).then((cached) =>
      cached || fetch(event.request).then((res) => {
        if (res.ok && url.origin === location.origin) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
        }
        return res;
      }).catch(() => caches.match('./index.html'))
    )
  );
});

