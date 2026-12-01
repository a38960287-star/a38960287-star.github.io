const V="qh-v2-1",STATIC=V+"-static",RUNTIME=V+"-rt",PRE=["/", "/index.html", "/mushaf.html", "/prayer.html", "/adhkar.html", "/videos.html", "/about.html", "/contact.html", "/privacy.html", "/offline.html", "/css/site.css", "/js/app.js", "/manifest.json", "/fonts/cairo-400.woff2", "/fonts/cairo-600.woff2", "/fonts/cairo-700.woff2", "/fonts/amiri-400.woff2", "/fonts/amiri-700.woff2", "/assets/img/favicon-64.png", "/assets/img/icon-192.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(STATIC).then(c=>c.addAll(PRE)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>!x.startsWith(V)).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
const cacheFirst=async(r,n)=>{const c=await caches.open(n),h=await c.match(r);if(h)return h;const res=await fetch(r);if(res&&(res.ok||res.type==="opaque"))c.put(r,res.clone());return res};
const swr=async(r,n)=>{const c=await caches.open(n),h=await c.match(r);const f=fetch(r).then(res=>{if(res&&res.ok)c.put(r,res.clone());return res}).catch(()=>h);return h||f};
const netFirst=async r=>{try{const res=await fetch(r);if(res&&res.ok){const c=await caches.open(STATIC);c.put(r,res.clone())}return res}catch(e){const h=await caches.match(r,{ignoreSearch:true});return h||caches.match("/offline.html")}};
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET")return;const u=new URL(r.url);
if(r.mode==="navigate"){e.respondWith(netFirst(r));return}
if(u.origin===location.origin){if(/\/(fonts|assets)\//.test(u.pathname))e.respondWith(cacheFirst(r,STATIC));else e.respondWith(swr(r,STATIC));return}
if(/alquran\.cloud|aladhan\.com/.test(u.hostname)){e.respondWith(swr(r,RUNTIME));return}
if(/ytimg\.com|islamic\.network/.test(u.hostname)){e.respondWith(cacheFirst(r,RUNTIME))}});
