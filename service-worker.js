const CACHE_NAME = "awe-pwa-1020-shell-v38";
const APP_SHELL = [
  "./index.html",
  "./learning-companion.html",
  "./learning/companion-core.mjs",
  "./learning/library/ro-mate-viii-intervale.mjs",
  "./learning/exercises/ro-mate-viii-intervale.mjs",
  "./styles.css",
  "./app.js",
  "./pwa.js",
  "./manifest.webmanifest",
  "./icons/awe-icon.svg"
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => Promise.all(APP_SHELL.map(path => cache.add(path).catch(() => null))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(
        keys.filter(key => key.startsWith("awe-pwa-") && key !== CACHE_NAME)
          .map(key => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  const refreshFirst = request.mode === "navigate" ||
    ["script", "style", "manifest"].includes(request.destination);

  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    if (refreshFirst) {
      try {
        const response = await fetch(request, { cache: "no-cache" });
        if (response && response.ok) {
          await cache.put(request, response.clone());
          return response;
        }
      } catch (_) {}
      return (await cache.match(request)) || (await cache.match("./index.html"));
    }

    const cached = await cache.match(request);
    if (cached) return cached;
    try {
      const response = await fetch(request);
      if (response && response.ok) await cache.put(request, response.clone());
      return response;
    } catch (_) {
      return (await cache.match("./index.html"));
    }
  })());
});
