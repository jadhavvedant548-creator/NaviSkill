const CACHE='naviskill-phase72-services-v1';
const CORE=['./','./index.html','./problem.html','./community.html','./learn.html','./practice.html','./quiz.html','./progress.html','./NaviSkill_Offline.html','./manifest.webmanifest','./icon.svg'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('naviskill-')&&k!==CACHE&&k!=='naviskill-audio-v1').map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);
 if(e.request.method!=='GET'||u.origin!==self.location.origin||u.pathname.startsWith('/api/'))return;
 if(e.request.mode==='navigate'){
  const page=u.pathname==='/'?'./index.html':'.'+u.pathname;if(!CORE.includes(page)||!page.endsWith('.html'))return;
  e.respondWith((async()=>{const cache=await caches.open(CACHE);try{const r=await fetch(e.request);if(r.status>=500){const saved=await cache.match(page);if(saved)return saved;}if(r.ok&&r.headers.get('content-type')?.includes('text/html')){try{await cache.put(page,r.clone())}catch{}}return r}catch{return await cache.match(page)||Response.error()}})());return;
 }
 if(!CORE.some(p=>new URL(p,self.registration.scope).pathname===u.pathname))return;
 e.respondWith(caches.open(CACHE).then(c=>c.match(e.request)).then(r=>r||fetch(e.request)));
});
