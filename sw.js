/* Sankalp service worker — real offline support + installability + reminders.
   Bump CACHE_VERSION whenever you change cached assets to force a refresh. */
const CACHE_VERSION = "sankalp-v2";

/* Core assets pre-cached on install so the app works fully offline. */
const CORE_ASSETS = [
  "./",
  "index.html",
  "manifest.json",
  "logo.png",
  "launchericon-144x144.png",
  "launchericon-192x192.png",
  "launchericon-512x512.png"
];

/* Install: pre-cache the app shell, then activate immediately. */
self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_VERSION)
      .then(cache => cache.addAll(CORE_ASSETS))
      .then(() => self.skipWaiting())
  );
});

/* Activate: drop any caches that aren't the current version. */
self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(
        keys.filter(k => k !== CACHE_VERSION).map(k => caches.delete(k))
      ))
      .then(() => self.clients.claim())
  );
});

/* Fetch: network-first with cache fallback (good for a frequently-updated app).
   - Navigations (HTML) fall back to the cached index.html when offline.
   - Other GETs fall back to their cached copy. Successful responses are cached. */
self.addEventListener("fetch", event => {
  const req = event.request;
  if (req.method !== "GET") return;

  // App navigations: try network, fall back to cached index.html.
  if (req.mode === "navigate") {
    event.respondWith(
      fetch(req)
        .then(res => {
          const copy = res.clone();
          caches.open(CACHE_VERSION).then(c => c.put(req, copy));
          return res;
        })
        .catch(() => caches.match(req).then(r => r || caches.match("index.html")))
    );
    return;
  }

  // Everything else: network-first, cache the response, fall back to cache offline.
  event.respondWith(
    fetch(req)
      .then(res => {
        if (res && res.status === 200 && res.type === "basic") {
          const copy = res.clone();
          caches.open(CACHE_VERSION).then(c => c.put(req, copy));
        }
        return res;
      })
      .catch(() => caches.match(req))
  );
});

/* Reminders: when a scheduled/triggered notification is tapped, focus or open the app.
   Notifications themselves are scheduled from the page via reg.showNotification()
   (with a TimestampTrigger where the platform supports it). */
self.addEventListener("notificationclick", event => {
  event.notification.close();
  event.waitUntil(
    clients.matchAll({ type: "window", includeUncontrolled: true }).then(list => {
      for (const c of list) { if ("focus" in c) return c.focus(); }
      if (clients.openWindow) return clients.openWindow("./");
    })
  );
});
