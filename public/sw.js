// public/sw.js

const CACHE_NAME = "todo-app-v1";
const ASSETS_TO_CACHE = [
  "/", // The root path (index.html)
  "/index.html",
  // Vite generates assets with unique names (e.g., /assets/index.js),
  // but we can start by caching static resources and let the runtime
  // handle the dynamically named bundled files.
  "/manifest.json",
  // Add icon paths here once you create them
  "/icons/icon-192x192.png",
  "/icons/icon-512x512.png",
  // You might need to add /assets/index-<hash>.css and /assets/index-<hash>.js
  // dynamically in the 'install' or 'fetch' handler, but for simplicity
  // and reliable PWA setup, we focus on the core offline shell first.
];

// --- INSTALL EVENT ---
// Fired when the browser installs the PWA. Caches the initial assets.
self.addEventListener("install", (event) => {
  console.log("Service Worker: Installing...");
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => {
        console.log("Service Worker: Caching App Shell");
        return cache.addAll(ASSETS_TO_CACHE);
      })
      .then(() => self.skipWaiting()) // Forces the new service worker to activate immediately
      .catch((error) => console.error("Service Worker: Caching failed", error))
  );
});

// --- ACTIVATE EVENT ---
// Fired when the Service Worker is activated. Cleans up old caches.
self.addEventListener("activate", (event) => {
  console.log("Service Worker: Activating...");
  const cacheWhitelist = [CACHE_NAME];

  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheWhitelist.indexOf(cacheName) === -1) {
            console.log("Service Worker: Deleting old cache:", cacheName);
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
  // Ensure the service worker takes control of the page immediately
  event.waitUntil(self.clients.claim());
});

// --- FETCH EVENT ---
// Fired for every network request. Determines how to handle caching and offline.
self.addEventListener("fetch", (event) => {
  // We want to handle all GET requests
  if (event.request.method !== "GET") return;

  // Cache-First Strategy:
  event.respondWith(
    caches.match(event.request).then((response) => {
      // 1. If we find a match in the cache, return the cached version (offline functionality!)
      if (response) {
        return response;
      }

      // 2. If no match, fetch the resource from the network.
      return fetch(event.request)
        .then((networkResponse) => {
          // Check if we received a valid response
          if (
            !networkResponse ||
            networkResponse.status !== 200 ||
            networkResponse.type !== "basic"
          ) {
            return networkResponse;
          }

          // 3. Clone the response. A response is a stream and can only be consumed once.
          // We need one copy for the browser and one for the cache.
          const responseToCache = networkResponse.clone();

          // 4. Cache the new resource (e.g., a new bundled JS/CSS file)
          caches.open(CACHE_NAME).then((cache) => {
            // Do not cache Chrome extensions or complex requests
            if (!event.request.url.startsWith("chrome-extension")) {
              cache.put(event.request, responseToCache);
            }
          });

          return networkResponse;
        })
        .catch(() => {
          // This is hit when the network fails completely
          console.log(
            "Service Worker: Network request failed.",
            event.request.url
          );
          // You could return an offline page here if one existed
          // return caches.match('/offline.html');
        });
    })
  );
});
