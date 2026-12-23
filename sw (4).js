const C='alamin-courier-1.3.0';
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(['./','manifest.webmanifest','courier-192.png','courier-512.png'])));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('alamin-courier-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
e.respondWith(fetch(r).then(s=>{if(s.ok){const x=s.clone();caches.open(C).then(c=>c.put(r,x))}return s}).catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||Response.error())))});
