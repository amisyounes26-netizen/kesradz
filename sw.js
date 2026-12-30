const C='kesra-v3',F=['./','index.html','three.min.js','GLTFLoader.js','peerjs.min.js','peerjs.min.js','peerjs.min.js','manifest.webmanifest','icon192.png','icon512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!=C).map(n=>caches.delete(n))))));
self.addEventListener('fetch',e=>e.respondWith(fetch(e.request).catch(()=>caches.match(e.request))));