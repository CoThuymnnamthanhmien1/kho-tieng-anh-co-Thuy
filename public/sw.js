const CACHE_NAME = "english-team-co-thuy-v6";
const APP_BASE = self.registration.scope;
const APP_SHELL = [
  APP_BASE,
  new URL("manifest.webmanifest", APP_BASE).toString(),
  new URL("icon.svg", APP_BASE).toString(),
  new URL("assets/illustrations.svg", APP_BASE).toString(),
  new URL("assets/audio/manifest.json", APP_BASE).toString()
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(APP_SHELL))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;
  // Let the browser request audio byte ranges directly from GitHub Pages.
  if (request.headers.has("range")) return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  // Always ask the network for the latest page shell; fall back to cache offline.
  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request).then((response) => {
        if (response && response.ok) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(APP_BASE, copy));
        }
        return response;
      }).catch(() => caches.match(APP_BASE))
    );
    return;
  }

  // Cache static same-origin resources after first successful request.
  event.respondWith(
    caches.match(request).then((cached) => {
      if (cached) return cached;
      return fetch(request).then((response) => {
        if (response && response.ok) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
        }
        return response;
      }).catch(() => caches.match(APP_BASE));
    })
  );
});
