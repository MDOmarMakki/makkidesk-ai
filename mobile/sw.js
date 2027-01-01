const CACHE = "makkidesk-mobile-v1";
const CORE = [
  "./", "./index.html", "./styles.css", "./mobile.css", "./app.js", "./pwa.js",
  "./manifest.webmanifest",
  "./assets/brand/icon-128.png", "./assets/brand/icon-256.png", "./assets/brand/icon-512.png",
  "./assets/icons/chatgpt.png", "./assets/icons/claude.svg", "./assets/icons/googlegemini.svg",
  "./assets/icons/deepseek.svg", "./assets/icons/grok.png", "./assets/icons/perplexity.svg",
  "./assets/icons/metaai.png"
];
self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((keys) =>
    Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))
  ).then(() => self.clients.claim()));
});
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  const url = new URL(e.request.url);
  if (url.origin !== self.location.origin) return;
  e.respondWith(
    caches.match(e.request).then((hit) => hit || fetch(e.request).then((res) => {
      const copy = res.clone();
      caches.open(CACHE).then((c) => c.put(e.request, copy));
      return res;
    }).catch(() => caches.match("./index.html")))
  );
});
