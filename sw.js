const AD = "santiye-v1";
const DOSYALAR = ["./", "manifest.webmanifest", "icon-192.png", "icon-512.png"];
const KUTUPHANE = ["https://cdn.jsdelivr.net", "https://cdnjs.cloudflare.com"];
self.addEventListener("install", e => { self.skipWaiting(); e.waitUntil(caches.open(AD).then(c => c.addAll(DOSYALAR))); });
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", e => {
  const istek = e.request, url = new URL(istek.url);
  const kendi = url.origin === self.location.origin, kutuphane = KUTUPHANE.includes(url.origin);
  if (istek.method !== "GET" || (!kendi && !kutuphane)) return;
  e.respondWith((async () => {
    const kutu = await caches.open(AD);
    if (kutuphane) { const var_ = await kutu.match(istek); if (var_) return var_; }
    try {
      const yanit = await fetch(istek, kendi ? {cache: "no-cache"} : undefined);
      if (yanit.ok) kutu.put(istek, yanit.clone());
      return yanit;
    } catch (hata) {
      const var_ = await kutu.match(istek, {ignoreSearch: kendi});
      if (var_) return var_;
      throw hata;
    }
  })());
});
