// Treino Completo - funcionamento offline. Mude VERSAO a cada atualização do app.
const VERSAO='tc-v7',ARQ=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSAO).then(c=>c.addAll(ARQ)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==VERSAO).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
if(u.origin!==location.origin){if(/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)){e.respondWith(caches.open(VERSAO).then(c=>c.match(r).then(m=>m||fetch(r).then(n=>{c.put(r,n.clone());return n}).catch(()=>m))))}return}
// página: tenta a rede (pega atualização) e cai no cache sem internet
e.respondWith(fetch(r).then(n=>{const cp=n.clone();caches.open(VERSAO).then(c=>c.put(r,cp));return n}).catch(()=>caches.match(r).then(m=>m||caches.match('./index.html'))))});
