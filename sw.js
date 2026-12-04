// Change the version number whenever you want to force a fresh cache.
const CACHE = "webar-v1";
const CDN = "https://cdn.jsdelivr.net/npm/";
const FILES = [
  "./", "index.html", "styles.css", "app.js", "config.js", "overlay.js", "capture.js",
  "manifest.json", "icon-192.png", "icon-512.png", "icon-maskable-512.png",
  CDN + "three@0.160.0/build/three.module.js",
  CDN + "three@0.160.0/examples/jsm/renderers/CSS3DRenderer.js",
  CDN + "mind-ar@1.2.5/dist/mindar-image.prod.js",
  CDN + "mind-ar@1.2.5/dist/mindar-image-three.prod.js",
  CDN + "mind-ar@1.2.5/dist/controller-mGt1s8dJ.js",
  CDN + "mind-ar@1.2.5/dist/ui-fBadYuor.js",
];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith("webar-") && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

async function save(request, response) {
  if (response.status === 200) {
    const cache = await caches.open(CACHE);
    await cache.put(request, response.clone());
  }
  return response;
}

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.href.startsWith(CDN)) {
    // Versioned libraries never change: cache first.
    event.respondWith(caches.match(request).then((hit) => hit || fetch(request).then((r) => save(request, r))));
  } else if (url.href.startsWith(self.registration.scope)) {
    // Your own files: network first, so updates show; cache when offline.
    event.respondWith(
      fetch(request).then((r) => save(request, r)).catch(async () => (await caches.match(request)) || Response.error())
    );
  }
});
