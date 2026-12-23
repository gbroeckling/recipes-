// Recipe Box offline copy: always asks the network first, and falls back to the last copy when there's no signal.
const C = "recipe-box-v1";
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin) return;
  e.respondWith((async () => {
    const c = await caches.open(C);
    const net = fetch(e.request).then(r => { if (r.ok) c.put(e.request, r.clone()); return r; });
    const hit = await c.match(e.request, { ignoreSearch: true });
    if (!hit) return net.catch(async () => (await c.match("./")) || Response.error());
    // A weak signal shouldn't keep the kitchen waiting: after 4 s, use the saved copy.
    return Promise.race([net.catch(() => hit), new Promise(res => setTimeout(() => res(hit), 4000))]);
  })());
});
