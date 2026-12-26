/* Com internet, busca a versão nova; sem internet, usa a última guardada. Os dados da família não passam por aqui. */
const CACHE='ancestria-1',FILES=['./','manifest.webmanifest','icone-180.png','icone-192.png','icone-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('ancestria-')&&x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  const key=r.mode==='navigate'?'./':r;
  e.respondWith(fetch(r,{cache:'no-cache'}).then(x=>{if(x.ok){const copy=x.clone();e.waitUntil(caches.open(CACHE).then(c=>c.put(key,copy)))}return x}).catch(()=>caches.match(key).then(x=>x||Response.error())));
});
