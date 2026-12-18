const CACHE = 'dadar-guide-2026-12-18-v3';
const FILES = ['./','./index.html','./style.css?v=3','./guide.js?v=3','./app.js?v=3','./manifest.webmanifest','./assets/mascot.png','./assets/dadar-station-map.png','./assets/icon-192.png','./assets/icon-512.png'];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(
    keys.filter(key => key.startsWith('dadar-guide-') && key !== CACHE).map(key => caches.delete(key))
  )).then(() => self.clients.claim()));
});

self.addEventListener('fetch', event => {
  const url = new URL(event.request.url);
  if (event.request.method !== 'GET' || url.origin !== self.location.origin) return;
  if (event.request.mode === 'navigate' && ['','index.html'].some(path => url.pathname === new URL(path, self.registration.scope).pathname)) {
    event.respondWith(fetch(event.request).catch(() => caches.match(new URL('./index.html', self.registration.scope))));
    return;
  }
  if (FILES.slice(2).some(path => url.href === new URL(path, self.registration.scope).href)) {
    event.respondWith(caches.open(CACHE).then(cache => cache.match(event.request)).then(response => response || fetch(event.request)));
  }
});
