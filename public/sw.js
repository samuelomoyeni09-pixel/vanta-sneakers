// Repeat visits open from the saved copy at once, so a bad network cannot hold the page up.
// Each visit also fetches the newest version in the background; it shows on the next visit.
const CACHE = "vanta-1";

self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith("vanta-") && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

const save = async (req, res) => {
  if (res.ok && res.type === "basic") await (await caches.open(CACHE)).put(req, res.clone());
  return res;
};

// The page sends what it loaded before this worker took over (mostly from the browser's own cache, so little extra data).
self.addEventListener("message", (e) => {
  if (e.data?.type !== "save") return;
  e.waitUntil(
    Promise.allSettled(e.data.urls.map(async (u) => (await caches.match(u)) || save(u, await fetch(u))))
  );
});

self.addEventListener("fetch", (e) => {
  const { request } = e;
  const url = new URL(request.url);
  if (request.method !== "GET" || url.origin !== location.origin || request.headers.has("RSC")) return;

  const page = request.mode === "navigate";
  if (page && url.pathname !== "/") return;
  const key = page ? "/" : request;

  e.respondWith(
    (async () => {
      const saved = await caches.match(key);
      if (!saved) return save(key, await fetch(request));
      // Built files have a unique name per version, and the 3D files are renamed if they change. Only the page can be out of date.
      if (page) e.waitUntil(fetch(request).then((res) => save(key, res)).catch(() => {}));
      return saved;
    })()
  );
});
