/* Merkt sich das Spiel, damit es auch ohne Internet startet. Mit Internet kommt immer die neueste Fassung. */
const LAGER = 'kruemel-76d85da7dc', DATEIEN = ['./', 'app.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png'];
addEventListener('install', e => { skipWaiting(); e.waitUntil(caches.open(LAGER).then(c => c.addAll(DATEIEN.map(d => new Request(d, { cache: 'reload' }))))); });
addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('kruemel-') && n !== LAGER).map(n => caches.delete(n)))).then(() => clients.claim())));
addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request.url, { cache: 'no-cache' }).then(a => { if (a.ok) { const b = a.clone(); caches.open(LAGER).then(c => c.put(e.request, b)); } return a; }).catch(() => caches.match(e.request, { ignoreSearch: true }).then(a => a || caches.match('./'))));
});
