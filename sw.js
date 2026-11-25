// Laat de site ook zonder internet werken. Pagina's: eerst online proberen, anders de opgeslagen versie.
// Muziek komt pas in de cache als iemand op "Bewaar de muziek offline" tikt.
const CORE = 'getijden-core-v3', MUSIC = 'getijden-muziek-v1';
const FILES = ['./', 'index.html', 'characters.js', 'lyrics.js', 'extras.js', 'adventure.js', 'map.js', 'news.js', 'pages.js', 'flag.svg', 'manifest.webmanifest',
  'img/embleem.jpg', 'img/icon-192.png', 'img/icon-512.png', 'img/lotte.jpg', 'img/chrystel.jpg', 'img/william.jpg', 'img/rick.jpg',
  'img/thirsa.jpg', 'img/vincent.jpg', 'img/ilse.jpg', 'img/lennart.webp'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CORE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CORE && k !== MUSIC).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

// Een opgeslagen mp3 teruggeven, ook als de speler maar een stukje vraagt (nodig voor iPhone).
async function fromMusicCache(req) {
  const hit = await caches.open(MUSIC).then(c => c.match(req.url));
  if (!hit) return null;
  const range = req.headers.get('range');
  if (!range) return hit;
  const buf = await hit.arrayBuffer(), m = /bytes=(\d*)-(\d*)/.exec(range) || [];
  const start = Number(m[1] || 0), end = m[2] ? Number(m[2]) : buf.byteLength - 1;
  return new Response(buf.slice(start, end + 1), { status: 206, headers: {
    'Content-Type': 'audio/mpeg', 'Content-Range': `bytes ${start}-${end}/${buf.byteLength}`, 'Content-Length': String(end - start + 1), 'Accept-Ranges': 'bytes' } });
}

self.addEventListener('fetch', e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== 'GET') return;
  if (url.pathname.endsWith('.mp3')) {
    e.respondWith(fromMusicCache(req).then(r => r || fetch(req)));
    return;
  }
  if (url.origin !== location.origin) {
    // Lettertypen van Google: opslaan zodra ze een keer geladen zijn
    if (url.hostname.endsWith('gstatic.com') || url.hostname.endsWith('googleapis.com'))
      e.respondWith(caches.match(req).then(r => r || fetch(req).then(res => { const copy = res.clone(); caches.open(CORE).then(c => c.put(req, copy)); return res; })));
    return;
  }
  e.respondWith(fetch(req).then(res => {
    if (res.ok) { const copy = res.clone(); caches.open(CORE).then(c => c.put(req, copy)); }
    return res;
  }).catch(() => caches.match(req, { ignoreSearch: true }).then(r => r || caches.match('index.html'))));
});
