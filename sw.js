// Speichert die komplette App auf dem Gerät, damit sie ohne Internet startet.
const C='gymlog-v5',F=['./','index.html','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png','barlow-condensed-700.woff2','bild-pull.jpg','bild-push.jpg','bild-beine.jpg'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('gymlog-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin||u.pathname.endsWith('/plan.json'))return; // Plan immer frisch laden
  const key=e.request.mode==='navigate'?'index.html':e.request;
  const net=fetch(e.request.mode==='navigate'?'index.html':e.request,{cache:'no-cache'}).then(async r=>{if(r.ok)await (await caches.open(C)).put(key,r.clone());return r});
  e.waitUntil(net.catch(()=>{}));
  e.respondWith(caches.open(C).then(c=>c.match(key)).then(r=>r||net));
});
