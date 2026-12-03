// Keeps the app working offline. Change VERSION whenever you upload new files.
const VERSION='kidus-fidel-v2';
const FILES=['./','index.html','config.js','manifest.json','icons/icon-192.png','icons/icon-512.png',
 'fonts/noto-serif-ethiopic-ethiopic-900-normal.woff2','fonts/noto-sans-ethiopic-ethiopic-700-normal.woff2',
 'fonts/inter-latin-400-normal.woff2','fonts/inter-latin-600-normal.woff2','fonts/inter-latin-700-normal.woff2'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==VERSION).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin)return;
  if(u.pathname.endsWith('config.js')){e.respondWith(fetch(e.request).catch(()=>caches.match(e.request)));return}
  e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(res=>{if(res.ok){const cl=res.clone();caches.open(VERSION).then(c=>c.put(e.request,cl))}return res})));
});
