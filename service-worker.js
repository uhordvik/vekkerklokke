// Simple cache-first service worker
const CACHE = "vekker-v1";
const ASSETS = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./icons/icon-192.png",
  "./icons/icon-512.png"
];
self.addEventListener("install", (e)=>{
  e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)));
});
self.addEventListener("activate", (e)=>{
  e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k)))));
});
self.addEventListener("fetch", (e)=>{
  e.respondWith(caches.match(e.request).then(resp=> resp || fetch(e.request).then(r=>{
    const copy = r.clone();
    caches.open(CACHE).then(c=>c.put(e.request, copy)).catch(()=>{});
    return r;
  })).catch(()=>caches.match("./index.html")));
});
