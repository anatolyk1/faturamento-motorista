/* Service Worker — Faturamento do Motorista
   Deixa o app abrir e funcionar sem internet. */
const CACHE = 'fatmotorista-v1';
const CORE = [
  './', './index.html', './manifest.webmanifest',
  './icon-192.png', './icon-512.png', './apple-touch-icon.png', './favicon-32.png'
];
const CDN = [
  'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2',
  'https://cdn.jsdelivr.net/npm/chart.js@4'
];

self.addEventListener('install', (e) => {
  e.waitUntil((async () => {
    const c = await caches.open(CACHE);
    await c.addAll(CORE);
    for (const u of CDN) { try { await c.add(u); } catch (_) {} }
    self.skipWaiting();
  })());
});

self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)));
    self.clients.claim();
  })());
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;                 // não cacheia gravações (POST/PATCH/DELETE)
  const url = new URL(req.url);

  if (url.hostname.endsWith('.supabase.co')) return; // dados do usuário: sempre rede, nunca cache

  // Bibliotecas (CDN): cache-first — são versionadas e estáveis
  if (url.hostname === 'cdn.jsdelivr.net') {
    e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(res => {
      if (res && res.status === 200) { caches.open(CACHE).then(c => c.put(req, res.clone())); }
      return res;
    })));
    return;
  }

  // App (mesma origem): network-first — online pega a versão mais nova; offline usa o cache
  if (url.origin === location.origin) {
    e.respondWith((async () => {
      try {
        const res = await fetch(req);
        if (res && res.status === 200) { const c = await caches.open(CACHE); c.put(req, res.clone()); }
        return res;
      } catch (_) {
        const hit = await caches.match(req);
        return hit || caches.match('./index.html');
      }
    })());
    return;
  }

  // Outros (ex.: fontes): tenta cache, senão rede
  e.respondWith(caches.match(req).then(hit => hit || fetch(req).catch(() => hit)));
});
