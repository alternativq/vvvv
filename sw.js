const base=self.registration.scope;
const prefix='calisthenics:'+base+':';
const cacheName=prefix+'a8c18f4e3f5449';
const assets=['index.html','app.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png','maskable.png'].map(file=>new URL(file,base).href);
self.addEventListener('install',event=>{
 event.waitUntil(caches.open(cacheName).then(cache=>cache.addAll(assets.map(url=>new Request(url,{cache:'reload'})))));
});
self.addEventListener('activate',event=>{
 event.waitUntil((async()=>{
   const keys=await caches.keys();
   await Promise.all(keys.filter(k=>k.startsWith(prefix)&&k!==cacheName).map(k=>caches.delete(k)));
   await self.clients.claim();
 })());
});
self.addEventListener('fetch',event=>{
 const req=event.request;
 if(req.method!=='GET'||!req.url.startsWith(base))return;
 const url=new URL(req.url);url.search='';url.hash='';
 const key=url.href===base?assets[0]:url.href;
 if(!assets.includes(key))return;
 event.respondWith(caches.open(cacheName).then(async cache=>(await cache.match(key))||fetch(req)));
});
