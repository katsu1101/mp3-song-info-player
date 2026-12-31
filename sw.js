// public/sw.js
//
// ネットワーク優先: オンライン時は常に最新を取得し、
// 取得できた同一オリジンのGET応答だけをキャッシュする。
// オフライン時はキャッシュへフォールバックする。

const CACHE_NAME = "mp3-song-info-player-v1";

self.addEventListener("install", () => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(
        keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
      );
      await self.clients.claim();
    })()
  );
});

self.addEventListener("fetch", (event) => {
  const {request} = event;
  if (request.method !== "GET") return;
  if (request.headers.has("range")) return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  event.respondWith(
    (async () => {
      try {
        const response = await fetch(request);
        if (response.ok) {
          const cache = await caches.open(CACHE_NAME);
          await cache.put(request, response.clone());
        }
        return response;
      } catch {
        const cached = await caches.match(request, {ignoreSearch: true});
        if (cached) return cached;
        if (request.mode === "navigate") {
          const fallback = await caches.match(self.registration.scope);
          if (fallback) return fallback;
        }
        throw new Error("オフラインのため取得できませんでした");
      }
    })()
  );
});
