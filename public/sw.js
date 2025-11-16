// public/sw.js
self.addEventListener('install', (event) => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});

// very small fetch handler — we use network-first (no complex cache)
self.addEventListener('fetch', (event) => {
  // let the browser handle fetch normally (no caching required)
});
