/* avisos del panel: el aviso llega vacío y este archivo pregunta a la hoja qué pasó, con la llave guardada en este dispositivo */
self.addEventListener('install',()=>self.skipWaiting());self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('push',e=>e.waitUntil((async()=>{let title='Vladimir & Angie',body='Hay novedades en la lista de invitados.';
 try{const c=await caches.open('va-avisos'),r=await c.match('datos'),d=r&&await r.json();if(d){const q=new AbortController,t=setTimeout(()=>q.abort(),12000),j=await(await fetch(d.api,{method:'POST',body:JSON.stringify({a:'ultimo',k:d.k}),signal:q.signal})).json();clearTimeout(t);
  if(j.t&&Date.now()-j.at<864e5){title=j.t;body=j.n}}}catch(x){}
 await self.registration.showNotification(title,{body,icon:'../a/icono.png',badge:'../a/icono.png',tag:'respuesta-'+title,data:'./'})})()));
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil((async()=>{const u=new URL('./',self.registration.scope).href,w=(await self.clients.matchAll({type:'window',includeUncontrolled:true})).find(x=>x.url.startsWith(u));return w?w.focus():self.clients.openWindow(u)})())});
