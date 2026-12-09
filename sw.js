const CACHE='arena24-app-v2';
const ASSETS=[
  './','./index.html','./manifest.webmanifest','./sw.js','./games/play.html','./games/enhanced.js',
  './assets/app-icon.svg','./assets/icon-192.svg','./assets/icon-512.svg','./assets/arena-cover.svg',
  './assets/temple-dash.svg','./assets/fire-zone.svg','./assets/car-racing.svg','./assets/bus-racing.svg','./assets/train-racing.svg',
  './assets/screenshot-mobile.svg','./assets/screenshot-wide.svg'
];
self.addEventListener('install',event=>{
  event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(ASSETS)).then(()=>self.skipWaiting()));
});
self.addEventListener('activate',event=>{
  event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim()));
});
self.addEventListener('fetch',event=>{
  if(event.request.method!=='GET') return;
  event.respondWith(fetch(event.request).then(response=>{
    if(response && response.status===200){
      const copy=response.clone();
      caches.open(CACHE).then(cache=>cache.put(event.request,copy));
    }
    return response;
  }).catch(()=>caches.match(event.request).then(cached=>cached||caches.match('./index.html'))));
});
