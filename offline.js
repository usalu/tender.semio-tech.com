const cacheName='semio-tender-7ed1c202065de3dc7e10'
const assets=['./','./index.html','./app.js','./style.css','./mark.svg','./tendering.schema.json']
self.addEventListener('install',event=>event.waitUntil(caches.open(cacheName).then(cache=>cache.addAll(assets.map(url=>new Request(url,{cache:'reload'}))))))
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith('semio-tender-')&&key!==cacheName)await caches.delete(key)
 await self.clients.claim()
})()))
self.addEventListener('fetch',event=>{
 const url=new URL(event.request.url)
 if(event.request.method!=='GET'||url.origin!==self.location.origin)return
 if(!assets.some(path=>new URL(path,self.registration.scope).pathname===url.pathname))return
 event.respondWith(caches.open(cacheName).then(async cache=>await cache.match(event.request,{ignoreSearch:true})||fetch(event.request)))
})
