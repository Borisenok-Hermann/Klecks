// Offline-Speicher: erst Netz (damit Updates sofort ankommen), sonst Kopie.
const C='klecks-v1',F=['./','manifest.webmanifest','fredoka.woff2','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
// Nur eigene Speicher löschen: andere Apps teilen sich dieselbe github.io-Adresse.
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('klecks-')&&n!=C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!='GET'||!r.url.startsWith(self.registration.scope))return;
 e.respondWith(fetch(r).then(a=>{if(a.ok){const b=a.clone();e.waitUntil(caches.open(C).then(c=>c.put(r,b)))}return a}).catch(()=>caches.open(C).then(c=>c.match(r,{ignoreSearch:true}).then(a=>a||(r.mode=='navigate'?c.match('./'):Response.error())))))});
