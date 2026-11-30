/* 點心室已搬到 https://ftttdessert.github.io/ ：舊網址的離線快取自動清除 */
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.map(k => caches.delete(k))))
    .then(() => self.registration.unregister())
    .then(() => self.clients.matchAll()).then(cs => cs.forEach(c => c.navigate("https://ftttdessert.github.io/"))));
});
