// Guarda la app para que abra sin conexión. Red primero para recibir cambios.
const C='sobrecarga-v64';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','index.html','comida.js','extras.js','compartir.js','tecnica.js','metas.js','buscar.js','cuerpo.js','vendor/geist.woff2','mercadona.json','platos.json','super.json','manifest.webmanifest','icon-180.png','icon-512.png'])))});
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||r.url.startsWith('https://api.github.com/'))return;
  // sin caché HTTP para lo propio: GitHub Pages deja la versión vieja 10 minutos
  e.respondWith((r.url.startsWith(self.location.origin)?fetch(r.url,{cache:'no-cache'}):fetch(r)).then(x=>{if(x.ok||x.type==='opaque'){const y=x.clone();caches.open(C).then(c=>c.put(r,y))}return x}).catch(()=>caches.match(r,{ignoreSearch:true})))});
