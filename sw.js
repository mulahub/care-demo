// AnLành Care — Service Worker v3.0 (Network-First for HTML/CSS/JS so fixes apply immediately!)
const CACHE_NAME = 'anlanh-pages-v4';
const SHELL_FILES = ['./', './index.html', './gioi-thieu.html', './manifest.json', './icon.svg', './css/app.css', './css/landing.css', './js/app.js'];

self.addEventListener('install', (event) => {
  event.waitUntil(self.skipWaiting());
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  const url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== location.origin) return;

  if (url.pathname.includes('/api/')) {
    event.respondWith(
      fetch(req).catch(() =>
        new Response(JSON.stringify({ ok: false, offline: true, error: 'Đang mất mạng. Dữ liệu đã xem vẫn giữ nguyên.' }), {
          status: 503,
          headers: { 'content-type': 'application/json; charset=utf-8' },
        })
      )
    );
    return;
  }

  // Network-First for HTML, CSS, JS so updates NEVER stay stuck behind stale cache
  const isDocOrCode = req.mode === 'navigate' || /\.(html|css|js|json)(\?|$)/i.test(url.pathname + url.search);
  if (isDocOrCode) {
    event.respondWith(
      fetch(req, { cache: 'no-store' })
        .then((res) => {
          if (res.ok) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
          }
          return res;
        })
        .catch(() => caches.match(req).then((c) => c || caches.match('./index.html')))
    );
    return;
  }

  // Cache-First for static images/icons
  event.respondWith(
    caches.match(req).then((cached) =>
      cached || fetch(req).then((res) => {
        if (res.ok) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
        }
        return res;
      })
    )
  );
});
