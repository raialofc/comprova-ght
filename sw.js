const CACHE = 'comprova-v3';
const ASSETS = ['./', 'index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png',
  'icon-maskable-512.png', 'img/logo-ght-claro.png', 'img/banner-caminhao.jpg', 'img/maquinas.jpg',
  'fonts/red-hat-display-latin-500-normal.woff2', 'fonts/red-hat-display-latin-700-normal.woff2', 'fonts/red-hat-display-latin-800-normal.woff2',
  'fonts/red-hat-text-latin-400-normal.woff2', 'fonts/red-hat-text-latin-600-normal.woff2',
  'vendor/jspdf.umd.min.js', 'vendor/zxing.min.js'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)));
});
