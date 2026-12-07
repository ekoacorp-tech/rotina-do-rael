const C='rr-v1',BASE=['./','index.html','manifest.json','img/rael.jpg','icon-192-v1.png','icon-512-v1.png','apple-touch-icon-v1.png','clips/c1.mp3','clips/c2.mp3','clips/c3.mp3','clips/c4.mp3','clips/c5.mp3','clips/c6.mp3','clips/c7.mp3','clips/c8.mp3','clips/c9.mp3','clips/c10.mp3','clips/c11.mp3'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(BASE)));self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
 e.respondWith(fetch(e.request).then(r=>{const k=r.clone();caches.open(C).then(c=>c.put(e.request,k));return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
