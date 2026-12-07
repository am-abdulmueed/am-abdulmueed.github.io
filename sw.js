/* Abdul Mueed site service worker — offline support.
   Strategy: network-first for pages (with an offline fallback), and
   stale-while-revalidate for same-origin assets so the site keeps working
   (and stays fast) when the network is slow or gone. */
const CACHE = 'am-abdulmueed-v1';
const OFFLINE_URL = '/offline.html';
const PRECACHE = [
  '/',
  OFFLINE_URL,
  '/site.webmanifest',
  '/favicon.svg',
  '/android-chrome-192x192.png',
  '/android-chrome-512x512.png',
];

/* Font files are safe to cache-first (cross-origin but immutable). */
const FONT_HOSTS = /(^|\.)fonts\.(googleapis|gstatic)\.com$/;

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    // add() each entry on its own so one miss can't abort the whole precache.
    await Promise.allSettled(PRECACHE.map((url) => cache.add(url)));
    self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)));
    await self.clients.claim();
  })());
});

async function store(cache, request, response) {
  try { if (response && response.ok) await cache.put(request, response.clone()); } catch (e) {}
}

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  // Pages: try the network, fall back to the cached copy, then the offline page.
  if (req.mode === 'navigate') {
    event.respondWith((async () => {
      try {
        const res = await fetch(req);
        await store(await caches.open(CACHE), req, res);
        return res;
      } catch (e) {
        const cache = await caches.open(CACHE);
        return (await cache.match(req)) || (await cache.match(OFFLINE_URL)) || Response.error();
      }
    })());
    return;
  }

  // Cross-origin fonts: serve from cache, fill it in the background.
  if (FONT_HOSTS.test(url.host)) {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE);
      const cached = await cache.match(req);
      if (cached) return cached;
      const res = await fetch(req);
      await store(cache, req, res);
      return res;
    })());
    return;
  }

  // Any other cross-origin request (GitHub API, auth proxy) always hits the network.
  if (url.origin !== self.location.origin) return;

  // Same-origin assets: stale-while-revalidate.
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const cached = await cache.match(req);
    const network = fetch(req)
      .then((res) => { store(cache, req, res); return res; })
      .catch(() => cached);
    return cached || network;
  })());
});
