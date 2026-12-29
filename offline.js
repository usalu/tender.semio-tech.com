const prefix = "semio-tender:" + encodeURIComponent(self.registration.scope) + ":";
const cacheName = prefix + "1f9b44dc53066a78bb7d";
const assets = [
  "./",
  "./index.html",
  "./app.webmanifest",
  "./app.js",
  "./worker.js",
  "./style.css",
  "./mark.svg",
  "./tendering.schema.json",
  "./sia-set.schema.json",
  "./sia-replies.schema.json",
  "./gaeb-order.schema.json",
  "./pdf-renderer.js",
  "./pdf-worker.js",
  "./pdf-license.txt",
];
self.addEventListener("install", (event) =>
  event.waitUntil(caches.open(cacheName).then((cache) => cache.addAll(assets.map((url) => new Request(url, { cache: "reload" }))))),
);
self.addEventListener("activate", (event) =>
  event.waitUntil(
    (async () => {
      for (const key of await caches.keys()) if (key.startsWith(prefix) && key !== cacheName) await caches.delete(key);
      await self.clients.claim();
    })(),
  ),
);
self.addEventListener("fetch", (event) => {
  const url = new URL(event.request.url);
  if (event.request.method !== "GET" || url.origin !== self.location.origin) return;
  if (!assets.some((path) => new URL(path, self.registration.scope).pathname === url.pathname)) return;
  event.respondWith(caches.open(cacheName).then(async (cache) => (await cache.match(event.request, { ignoreSearch: true })) || fetch(event.request)));
});
