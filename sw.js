/* Guarda o programa no aparelho para abrir sem internet. Não guarda leads. */
const V="crm-66f2364749ac",ARQ=["./","manifest.webmanifest","icone.png"];
self.addEventListener("install",e=>e.waitUntil(caches.open(V).then(c=>c.addAll(ARQ.map(u=>new Request(u,{cache:"reload"})))).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith("crm-")&&k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{if(e.request.method!=="GET"||new URL(e.request.url).origin!==location.origin)return;
 e.respondWith(caches.open(V).then(async c=>(await c.match(e.request.mode==="navigate"?"./":e.request))||fetch(e.request)));});
