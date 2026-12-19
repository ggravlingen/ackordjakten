/* Ackordjakten offline: sidan, ikonerna och pianoljuden sparas i webbläsaren.
   Sidan hämtas från nätet först, så att en ny version syns direkt när man är uppkopplad.
   Pianoljud och typsnitt tas från cachen först, eftersom de aldrig ändras. */
const CACHE='ackordjakten-1';
const PIANO=['C','Ds','Fs','A'].flatMap(n=>[2,3,4,5].map(o=>`piano/${n}${o}.mp3`)).concat('piano/C6.mp3');
const CORE=['./','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png','icons/apple-touch-icon.png','icons/icon-32.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll([...CORE,...PIANO])).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!=CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
 const r=e.request;if(r.method!='GET')return;const u=new URL(r.url);
 if(r.mode=='navigate'||(u.origin==location.origin&&/\/(index\.html)?$/.test(u.pathname))){
  // sidan: nätet först, cachen om man är offline
  e.respondWith(fetch(r).then(res=>{if(res.ok){const c=res.clone();caches.open(CACHE).then(x=>x.put('./',c))}return res}).catch(()=>caches.match('./')));return}
 if(u.origin==location.origin||u.host=='fonts.googleapis.com'||u.host=='fonts.gstatic.com'){
  // allt annat: cachen först, annars nätet (och spara det)
  e.respondWith(caches.match(r).then(hit=>hit||fetch(r).then(res=>{if(res.ok||res.type=='opaque'){const c=res.clone();caches.open(CACHE).then(x=>x.put(r,c))}return res})))}
});
