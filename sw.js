/* L'ancien site Présid'27 a déménagé sur laprez27.fr : ce service worker efface l'ancienne copie locale puis se désinstalle. */
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil((async()=>{
  for(const k of await caches.keys())await caches.delete(k);
  await self.registration.unregister();
  for(const c of await self.clients.matchAll({type:'window'}))c.navigate(c.url);
})()));
