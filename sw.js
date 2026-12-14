const CACHE='my-daily-steps-v4';
const CORE=[
 './','./My Daily Steps.html','./app.js','./styles.css','./manifest.webmanifest','./icon.svg',
 './activities/brush-teeth/index.html','./activities/brush-teeth/styles.css','./activities/brush-teeth/script.js',
 './activities/wash-face/index.html','./activities/wash-face/styles.css','./activities/wash-face/script.js',
 './activities/bath-time/index.html','./activities/bath-time/styles.css','./activities/bath-time/script.js',
 './activities/brush-hair/index.html','./activities/brush-hair/styles.css','./activities/brush-hair/script.js',
 './activities/get-dressed/index.html','./activities/get-dressed/styles.css','./activities/get-dressed/script.js',
 './activities/wear-socks/index.html','./activities/wear-socks/styles.css','./activities/wear-socks/script.js',
 './activities/wash-hands/index.html','./activities/wash-hands/styles.css','./activities/wash-hands/script.js',
 './activities/eat-breakfast/index.html','./activities/eat-breakfast/styles.css','./activities/eat-breakfast/script.js',
 './activities/eat-lunch/index.html','./activities/eat-lunch/styles.css','./activities/eat-lunch/script.js',
 './activities/eat-dinner/index.html','./activities/eat-dinner/styles.css','./activities/eat-dinner/script.js',
 './activities/tidy-up/index.html','./activities/tidy-up/styles.css','./activities/tidy-up/script.js',
 './activities/talking/index.html','./activities/talking/styles.css','./activities/talking/script.js',
 './activities/safety/index.html','./activities/safety/styles.css','./activities/safety/script.js',
 './activities/feelings/index.html','./activities/feelings/styles.css','./activities/feelings/script.js',
 './activities/play-together/index.html','./activities/play-together/styles.css','./activities/play-together/script.js',
 './activities/changes/index.html','./activities/changes/styles.css','./activities/changes/script.js',
 './activities/colours/index.html','./activities/colours/styles.css','./activities/colours/script.js',
 './activities/shapes/index.html','./activities/shapes/styles.css','./activities/shapes/script.js',
 './activities/counting/index.html','./activities/counting/styles.css','./activities/counting/script.js',
 './activities/abc/index.html','./activities/abc/styles.css','./activities/abc/script.js'
];

self.addEventListener('install',event=>{
 event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(CORE)).then(()=>self.skipWaiting()));
});

self.addEventListener('activate',event=>{
 event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim()));
});

self.addEventListener('fetch',event=>{
 if(event.request.method!=='GET')return;
 event.respondWith(caches.match(event.request).then(cached=>{
  if(cached)return cached;
  return fetch(event.request).then(response=>{
   if(response.ok){
    const copy=response.clone();
    caches.open(CACHE).then(cache=>cache.put(event.request,copy));
   }
   return response;
  }).catch(()=>{
   if(event.request.mode==='navigate')return caches.match('./My Daily Steps.html');
   return Response.error();
  });
 }));
});
