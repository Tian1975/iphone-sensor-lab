const CACHE_NAME = "sensor-lab-v0.1";
const APP_SHELL = ["./","./index.html","./styles.css","./manifest.json","./src/app.js","./src/core/permissions.js","./src/core/recorder.js","./src/sensors/motion.js","./src/sensors/orientation.js","./src/sensors/gps.js","./src/sensors/audio.js","./src/storage/db.js","./src/ui/render.js","./assets/icons/icon.svg","./assets/icons/icon-180.png","./assets/icons/icon-192.png","./assets/icons/icon-512.png"];
self.addEventListener("install", event => event.waitUntil(caches.open(CACHE_NAME).then(c => c.addAll(APP_SHELL))));
self.addEventListener("activate", event => event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k))))));
self.addEventListener("fetch", event => {
  if (event.request.method !== "GET") return;
  event.respondWith(caches.match(event.request).then(cached => cached || fetch(event.request).then(response => {
    const copy = response.clone(); caches.open(CACHE_NAME).then(c => c.put(event.request, copy)); return response;
  }).catch(() => caches.match("./index.html"))));
});
