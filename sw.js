const CACHE='naviskill-phase111-sarvam-preview';
const CORE=["./progress.html", "./community.html", "./learn.html", "./quiz.html", "./problem.html", "./index.html", "./practice.html", "./manifest.webmanifest", "./icon.svg", "./assets/082e774e8bb99881.js", "./assets/08677bdcd8fa8a60.js", "./assets/15b89ae2b5751a9b.webp", "./assets/1a4c6177847bab92.css", "./assets/243cf007622182aa.js", "./assets/24e432d9a1793830.css", "./assets/251c169a97625823.css", "./assets/25def539ec26d1a9.webp", "./assets/d31dedf424c0c65c.js", "./assets/41301f8ce604628d.js", "./assets/44c72ea352ae18f1.webp", "./assets/49b3a5e78cedfce2.js", "./assets/51ca8317ea69299b.js", "./assets/5761efe94e52441d.js", "./assets/7d07a636e9264689.css", "./assets/7fb4c9b6c8734021.css", "./assets/84f29d1694709601.css", "./assets/8c34f74825096923.css", "./assets/992bfd5e579f8085.webp", "./assets/a3dab5d5b46a1e82.css", "./assets/a629b3ee1ac5c234.js", "./assets/b0c271166a9da0d6.css", "./assets/b1dfde1ba0b3cbc3.webp", "./assets/cb8b30fa965d3ffd.js", "./assets/d1b37249f42f998d.css", "./assets/d66091731ea08a3d.webp", "./assets/ea60f3cc0423016c.js", "./assets/606bcb50c46b2ad3.js", "./assets/eng.bin", "./assets/85620c5d8dfc614b.js", "./assets/f846ccf8f99e9efc.js", "./assets/fee684068c0335bc.css", "./assets/ff8fdf0407cb6bba.webp", "./assets/hin.bin", "./assets/mar.bin", "./assets/reader.js"];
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