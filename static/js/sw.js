const CACHE_NAME = "chatsphere-cache-v1";
const urlsToCache = [
  "/",
  "/static/css/style.css",
  "/static/css/login.css",
  "/static/css/register.css",
  "/static/css/dashboard.css",
  "/static/css/profile.css",
  "/static/css/settings.css",
  "/static/js/script.js",
  "/static/images/icon-192.png",
  "/static/images/icon-512.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(urlsToCache))
  );
});

self.addEventListener("fetch", (event) => {
  event.respondWith(
    caches.match(event.request).then((response) => {
      return response || fetch(event.request);
    })
  );
});