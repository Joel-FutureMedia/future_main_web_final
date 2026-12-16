const CACHE = "fm-admin-v4";
const ASSETS = [
  "/admin.html",
  "/css/admin.css",
  "/js/admin.js",
  "/js/fm-api.js",
  "/assets/logo.png",
  "/assets/icon.png",
  "/admin-manifest.webmanifest"
];

self.addEventListener("install", event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(key => key !== CACHE).map(key => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", event => {
  const url = new URL(event.request.url);
  if (event.request.method !== "GET") return;
  if (!url.pathname.startsWith("/admin") && !ASSETS.includes(url.pathname) && !url.pathname.startsWith("/css/admin") && !url.pathname.startsWith("/js/admin") && !url.pathname.startsWith("/js/fm-api") && url.pathname !== "/assets/logo.png" && url.pathname !== "/assets/icon.png") {
    return;
  }

  // Network-first for app shell so login/PIN UI updates are not sticky/laggy from old cache.
  const networkFirst = url.pathname.endsWith(".js") || url.pathname.endsWith(".css") || url.pathname.endsWith(".html") || url.pathname.endsWith(".webmanifest");
  if (networkFirst) {
    event.respondWith(
      fetch(event.request).then(response => {
        const copy = response.clone();
        caches.open(CACHE).then(cache => cache.put(event.request, copy));
        return response;
      }).catch(() => caches.match(event.request))
    );
    return;
  }

  event.respondWith(
    caches.match(event.request).then(cached => cached || fetch(event.request).then(response => {
      const copy = response.clone();
      caches.open(CACHE).then(cache => cache.put(event.request, copy));
      return response;
    }).catch(() => cached))
  );
});
