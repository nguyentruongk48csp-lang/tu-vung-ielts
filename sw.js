const CACHE_VERSION='v2-2026-11-29';
const CORE=['./','index.html','manifest.json','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE_VERSION).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE_VERSION).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 const isPage=r.mode==='navigate';
 e.respondWith(isPage
  ? fetch(r).then(res=>{const c=res.clone();caches.open(CACHE_VERSION).then(k=>k.put('index.html',c));return res}).catch(()=>caches.match('index.html'))
  : caches.match(r).then(hit=>hit||fetch(r).then(res=>{if(res.ok){const c=res.clone();caches.open(CACHE_VERSION).then(k=>k.put(r,c))}return res})))});
