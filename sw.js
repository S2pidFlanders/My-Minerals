const CACHE='my-minerals-v06';
const FILES=['./index.html','./style-v051.css','./biblioteca-v06.js','./app-v06.js','./manifest.webmanifest','./icon.svg','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(async c=>{await c.addAll(FILES.map(url=>new Request(new URL(url,self.registration.scope),{cache:'reload'})));let html=await c.match(new URL('./index.html',self.registration.scope));if(!html||!(await html.text()).includes('V0.6'))throw Error('Versão incompleta');await self.skipWaiting();})));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('my-minerals-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{let u=new URL(e.request.url),scope=new URL(self.registration.scope);if(e.request.method!=='GET'||u.origin!==scope.origin||!u.pathname.startsWith(scope.pathname))return;
if(e.request.mode==='navigate'){e.respondWith(fetch(e.request,{cache:'no-store'}).then(r=>{if(!r.ok)throw Error('Navigation unavailable');return r;}).catch(()=>caches.open(CACHE).then(c=>c.match(new URL('./index.html',scope)))));return;}
if(/\/(biblioteca-v06\.js|app-v06\.js|style-v051\.css)$/.test(u.pathname)){e.respondWith(caches.open(CACHE).then(async c=>(await c.match(e.request,{ignoreSearch:true}))||fetch(e.request,{cache:'reload'})));return;}
e.respondWith(fetch(e.request).catch(()=>caches.match(e.request).then(r=>r||Response.error())));});
