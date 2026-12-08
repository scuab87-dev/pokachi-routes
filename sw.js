const CACHE='pokachi-v1';
const ASSETS=['./','./index.html','./pokachi_routes.html','./manifest.json','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{
 if(e.request.url.includes('tile.openstreetmap.org')){
  e.respondWith(caches.open(CACHE+'-tiles').then(c=>c.match(e.request).then(r=>r||fetch(e.request).then(res=>{c.put(e.request,res.clone());return res;}).catch(()=>r))));
 } else {
  e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)));
 }
});