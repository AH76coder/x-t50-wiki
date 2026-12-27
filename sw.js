// Von bauen.mjs erzeugt: FASSUNG und DATEIEN. Eine neue Fassung wird erst aktiv, wenn alle Dateien geladen sind.
const FASSUNG='27ed06d68ad5',DATEIEN=["inhalt.bin","index.html","manifest.webmanifest","symbol-180.png","symbol-192.png","symbol-512.png","schrift/Barlow-400.woff2","schrift/Barlow-500.woff2","schrift/Barlow-600.woff2","schrift/BarlowSemiCondensed-600.woff2","schrift/BarlowSemiCondensed-700.woff2"],LAGER='wiki-'+FASSUNG;
const lade=async()=>{const c=await caches.open(LAGER);await Promise.all(DATEIEN.map(async d=>{const r=await fetch((d=='index.html'?'./':d)+'?v='+FASSUNG,{cache:'reload'});if(!r.ok)throw Error(d+' '+r.status);
 // Neu verpackt, weil Browser umgeleitete Antworten beim Öffnen der App ablehnen.
 await c.put(new URL(d,registration.scope).href,new Response(await r.blob(),{headers:{'content-type':r.headers.get('content-type')||'application/octet-stream'}}))}))};
self.addEventListener('install',e=>e.waitUntil(lade().then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('wiki-')&&k!=LAGER)await caches.delete(k);await self.clients.claim()})()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!='GET'||u.origin!=location.origin)return;
 if(u.pathname.startsWith('/_blob/')){e.respondWith(caches.open('fotos').then(c=>c.match(u.pathname)).then(r=>r||new Response('',{status:404})));return}
 if(!u.href.startsWith(registration.scope))return;
 const ziel=e.request.mode=='navigate'?new URL('index.html',registration.scope).href:u.origin+u.pathname;
 e.respondWith(caches.open(LAGER).then(c=>c.match(ziel)).then(r=>r||fetch(e.request)))});
