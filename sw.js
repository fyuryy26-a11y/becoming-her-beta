const PREFIX='becoming-her-public-'+self.registration.scope+'-';const CACHE=PREFIX+'beta1-welcome2';
const ASSETS=['./','./index.html','./privacy.html','./manifest.webmanifest','./icon.svg','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(PREFIX)&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==self.location.origin||!u.href.startsWith(self.registration.scope))return;if(e.request.mode==='navigate'){const fallback=u.pathname.endsWith('/privacy.html')?'./privacy.html':'./index.html';e.respondWith(fetch(e.request).then(r=>r.ok?r:caches.match(fallback)).catch(()=>caches.match(fallback)));}else e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)));});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(self.clients.openWindow(new URL('./#steps/daily',self.registration.scope).href))});
