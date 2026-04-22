/* ============================================
   CYCLE CARE – sw.js
   Service Worker
   - Caches app files on install
   - Serves from cache when offline
   - Cleans up old caches on activate
   ============================================ */

/* Cache name — change version number to force an update */
var CACHE_NAME = "cycle-care-v1";

/* Files to cache (the App Shell) */
var APP_SHELL = [
  "/",
  "/index.html",
  "/style.css",
  "/app.js",
  "/manifest.json",
  "/icons/icon-192x192.png",
  "/icons/icon-512x512.png",
  "cyclecare-logo.svg"
];

/* ---- INSTALL EVENT ---- */
/* Fires when the Service Worker is first installed */
/* Opens the cache and stores all app shell files */
self.addEventListener("install", function(event) {
  console.log("[SW] Installing Service Worker...");

  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(function(cache) {
        console.log("[SW] Caching app shell files");
        return cache.addAll(APP_SHELL);
      })
      .then(function() {
        /* Activate immediately without waiting for old SW to stop */
        return self.skipWaiting();
      })
  );
});

/* ---- ACTIVATE EVENT ---- */
/* Fires after install — cleans up any old caches */
self.addEventListener("activate", function(event) {
  console.log("[SW] Activating Service Worker...");

  event.waitUntil(
    caches.keys()
      .then(function(cacheNames) {
        return Promise.all(
          cacheNames.map(function(name) {
            /* Delete any cache that is NOT our current cache */
            if (name !== CACHE_NAME) {
              console.log("[SW] Deleting old cache:", name);
              return caches.delete(name);
            }
          })
        );
      })
      .then(function() {
        /* Take control of all open pages immediately */
        return self.clients.claim();
      })
  );
});

/* ---- FETCH EVENT ---- */
/* Intercepts all network requests */
/* Strategy: Cache First → if not in cache, fetch from network */
self.addEventListener("fetch", function(event) {
  event.respondWith(
    caches.match(event.request)
      .then(function(cachedResponse) {
        /* If found in cache, return cached version */
        if (cachedResponse) {
          return cachedResponse;
        }

        /* Otherwise, try to fetch from the network */
        return fetch(event.request)
          .then(function(networkResponse) {
            /* Only cache valid responses */
            if (networkResponse && networkResponse.status === 200) {
              var responseClone = networkResponse.clone();

              caches.open(CACHE_NAME)
                .then(function(cache) {
                  cache.put(event.request, responseClone);
                });
            }

            return networkResponse;
          })
          .catch(function() {
            /* If both cache and network fail (offline fallback) */
            /* Return the cached index.html as a fallback page */
            return caches.match("/index.html");
          });
      })
  );
});
