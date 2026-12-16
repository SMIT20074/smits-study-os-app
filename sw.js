const CACHE = 'smit-study-os-v57-offline';
const SHELL = [
  './', './css/aether.css?v=57', './vendor/chart.umd.min.js', './vendor/katex.min.css', './vendor/katex.min.js', './vendor/auto-render.min.js',
  './js/firebase_config.js?v=57', './js/cloud_engine.js?v=57', './js/mobile_mode.js?v=57',
  './js/orb3d.js?v=57', './js/charts.js?v=57', './js/webgl_engine.js?v=57', './js/sfx.js?v=57',
  './js/pet.js?v=57', './js/modules.js?v=57', './js/modules_v3.js?v=57', './js/app.js?v=57'
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)).catch(() => {}));
  self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))));
  self.clients.claim();
});

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || e.request.url.includes('/api/')) return;
  e.respondWith(fetch(e.request, { cache: 'no-cache' }).catch(() => caches.match(e.request)));
});
