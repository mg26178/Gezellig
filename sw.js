// Gezellig! — service worker : l'appli fonctionne hors connexion.
// Changer VERSION à chaque mise en ligne, et ajouter chaque nouveau fichier de semaine à SHELL.
const VERSION = 'gezellig-v4.4-s2';
const SHELL = ['./', './index.html', './app.js', './weeks/semaine-01.js', './weeks/semaine-02.js',
  './manifest.webmanifest', './icon-192.png', './icon-512.png', './icon-maskable-512.png'];

self.addEventListener('install', (e) => {
  // cache: 'reload' : on contourne la mémoire de Chrome pour récupérer les vrais nouveaux fichiers
  e.waitUntil(caches.open(VERSION)
    .then((c) => c.addAll(SHELL.map((u) => new Request(u, { cache: 'reload' }))))
    .then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return; // corrections en ligne : jamais mises en cache
  const url = new URL(req.url);
  const isFont = url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com';
  if (url.origin === location.origin) {
    // Fichiers de l'appli : le réseau d'abord (toujours la dernière version), la copie hors connexion sinon.
    e.respondWith(caches.open(VERSION).then(async (cache) => {
      const cached = await cache.match(req, { ignoreSearch: true });
      const net = fetch(req, { cache: 'no-cache' }).then((res) => { if (res && res.ok) cache.put(req, res.clone()); return res; });
      if (!cached) return net;
      const timeout = new Promise((r) => setTimeout(() => r(cached), 4000)); // réseau trop lent : copie locale
      return Promise.race([net.catch(() => cached), timeout]);
    }));
  } else if (isFont) {
    e.respondWith(caches.open(VERSION).then(async (cache) => {
      const cached = await cache.match(req);
      if (cached) return cached;
      const res = await fetch(req); if (res && (res.ok || res.type === 'opaque')) cache.put(req, res.clone()); return res;
    }));
  }
});
