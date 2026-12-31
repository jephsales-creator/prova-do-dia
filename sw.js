const V='pd-96f8de1841',A=['./','index.html','app.css','app.js','coach.js','extras.js','inicio.js','manifest.webmanifest','icone-180.png','icone-192.png','icone-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(A.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('pd-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||/dados\.bin|versao\.json/.test(u.pathname))return;
e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request)))});

self.addEventListener('push',e=>{let m={};try{m=e.data.json()}catch(x){}e.waitUntil(self.registration.showNotification(m.t||'Prova do Dia',{body:m.x||'Abra o app para continuar.',icon:'icone-192.png',badge:'icone-192.png',tag:'coach',renotify:true}))});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(self.clients.matchAll({type:'window'}).then(c=>c[0]?c[0].focus():self.clients.openWindow('./')))});
