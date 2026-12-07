const CACHE='naviskill-phase92b-v1';
const CORE=['./','./index.html','./problem.html','./community.html','./learn.html','./practice.html','./quiz.html','./progress.html','./NaviSkill_Offline.html','./manifest.webmanifest','./icon.svg','./assets/voice-cd806220e6798cc0.js'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(async c=>{await c.addAll(CORE);await Promise.all(['mr','hi','en'].flatMap(l=>['home','problem','community','learn','practice','quiz-zone','achievements'].map(async k=>{try{const u='/audio/'+l+'-'+k+'.wav';const r=await fetch(u);if(r.ok&&r.headers.get('content-type')?.includes('audio/'))await c.put(u,r)}catch{}})))}).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('naviskill-')&&k!==CACHE&&k!=='naviskill-audio-v1').map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);
 if(e.request.method!=='GET'||u.origin!==self.location.origin||u.pathname.startsWith('/api/'))return;
 if(e.request.mode==='navigate'){
  const page=u.pathname==='/'?'./index.html':'.'+u.pathname;if(!CORE.includes(page)||!page.endsWith('.html'))return;
  e.respondWith((async()=>{const cache=await caches.open(CACHE);try{const r=await fetch(e.request);if(r.status>=500){const saved=await cache.match(page);if(saved)return saved;}if(r.ok&&r.headers.get('content-type')?.includes('text/html')){try{await cache.put(page,r.clone())}catch{}}return r}catch{return await cache.match(page)||Response.error()}})());return;
 }
 if(/^\/audio\/(mr|hi|en)-(home|problem|community|learn|practice|quiz-zone|achievements)\.wav$/.test(u.pathname)){e.respondWith((async()=>{const c=await caches.open(CACHE);const r=await c.match(u.pathname);if(r)return r;const fresh=await fetch(u.pathname);if(fresh.ok&&fresh.headers.get('content-type')?.includes('audio/'))await c.put(u.pathname,fresh.clone());return fresh})());return;}
 if(!CORE.some(p=>new URL(p,self.registration.scope).pathname===u.pathname))return;
 e.respondWith(caches.open(CACHE).then(c=>c.match(e.request)).then(r=>r||fetch(e.request)));
});
