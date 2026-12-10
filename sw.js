/* JUNO 명함 · 현장에서 신호가 약해도 열리도록 핵심 파일만 캐시한다. */
const CACHE = "juno-card-v6-3";
const SHELL = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./juno.vcf",
  "./qr-contact.svg",
  "./qr-aispacepluss.svg",
  "./assets/juno-wordmark.webp",
  "./assets/juno-wordmark.png",
  "./assets/aff-studio.png",
  "./assets/aff-story.png",
  "./assets/aff-aicenter.png",
  "./assets/fonts/Pretendard-Regular.woff2",
  "./assets/fonts/Pretendard-Medium.woff2",
  "./assets/fonts/Pretendard-SemiBold.woff2",
  "./assets/fonts/Pretendard-Bold.woff2",
  "./assets/fonts/name.woff2",
  "./assets/fonts/script.woff2",
  "./assets/fonts/serif-kr.woff2",
  "./assets/fonts/ceo.woff2",
  "./icon-192.png",
  "./icon-512.png",
  "./apple-touch-icon.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await Promise.all(SHELL.map((url) =>
      fetch(url, { cache: "reload" })
        .then((res) => (res.ok ? cache.put(url, res) : null))
        .catch(() => null)
    ));
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)));
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return;

  // 페이지는 네트워크 우선 → 새 디자인이 바로 반영되고, 끊기면 캐시로.
  if (req.mode === "navigate") {
    event.respondWith((async () => {
      try {
        const fresh = await fetch(req);
        const cache = await caches.open(CACHE);
        cache.put("./index.html", fresh.clone());
        return fresh;
      } catch (e) {
        const cache = await caches.open(CACHE);
        return (await cache.match("./index.html")) || (await cache.match("./")) || Response.error();
      }
    })());
    return;
  }

  // 나머지 자산은 캐시 우선.
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const hit = await cache.match(req, { ignoreSearch: true });
    if (hit) return hit;
    try {
      const res = await fetch(req);
      if (res.ok && res.type === "basic") cache.put(req, res.clone());
      return res;
    } catch (e) {
      return Response.error();
    }
  })());
});
