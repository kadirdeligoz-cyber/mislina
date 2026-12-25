const key='ada-'+self.registration.scope+'-5.0'
self.addEventListener('install',ev=>ev.waitUntil(caches.open(key).then(c=>c.addAll(['./Miso_12_Hafta.pdf','./index.html','./manifest.webmanifest','./icon192.png','./icon512.png'])).then(()=>self.skipWaiting())))
self.addEventListener('activate',ev=>ev.waitUntil(self.clients.claim()))
self.addEventListener('fetch',ev=>{
 const req=ev.request
 if(req.method!=='GET'||!req.url.startsWith(self.registration.scope))return
 const path=req.mode==='navigate'?'./index.html':req.url
 ev.respondWith(caches.open(key).then(async c=>{
 try{const r=await fetch(req);if(r.ok)await c.put(path,r.clone());return r}
 catch{return await c.match(path)||Response.error()}
 }))
})
