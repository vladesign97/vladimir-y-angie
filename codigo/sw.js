/* avisos del panel: el aviso llega vacío y este archivo pregunta a la hoja qué pasó, con la llave guardada en este dispositivo */
self.addEventListener('install',()=>self.skipWaiting());self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
const caja=()=>caches.open('va-avisos'),lee=async(c,k)=>{const r=await c.match(k);return r?r.text():null};
self.addEventListener('push',e=>e.waitUntil((async()=>{let L=[],n=1;
 try{const c=await caja(),d=JSON.parse(await lee(c,'datos')||'null'),visto=+await lee(c,'visto')||0,dicho=+await lee(c,'dicho')||0;
  if(d){const q=new AbortController,t=setTimeout(()=>q.abort(),12000),j=await(await fetch(d.api,{method:'POST',body:JSON.stringify({a:'ultimo',k:d.k}),signal:q.signal})).json();clearTimeout(t);
   const todos=(j.L||(j.t?[{t:j.t,n:j.n,at:j.at}]:[])).filter(x=>Date.now()-x.at<864e5);
   // dos respuestas casi a la vez son dos avisos, cada una con su nombre; ninguna se repite
   L=todos.filter(x=>x.at>Math.max(dicho,visto)).slice(-4);if(!L.length&&todos.length)L=todos.slice(-1);n=Math.max(1,todos.filter(x=>x.at>visto).length);
   if(todos.length)await c.put('dicho',new Response(String(Math.max(...todos.map(x=>x.at)))))}}catch(x){}
 if(!L.length)L=[{t:'Hay una respuesta nueva',n:'Ábranla en el panel de invitados.',at:Date.now()}];
 // cada aviso lleva su propia marca: con una marca repetida, el iPhone lo cambia en silencio, sin tira ni sonido
 for(const x of L)await self.registration.showNotification(x.t,{body:x.n,icon:'../a/icono.png',badge:'../a/icono.png',tag:'va-'+x.at,renotify:true,silent:false,timestamp:x.at,vibrate:[120,60,120],data:'./'});
 // el número rojo del ícono: respuestas que aún no se han visto en el panel
 try{await self.navigator.setAppBadge?.(n)}catch(x){}})()));
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil((async()=>{const u=new URL('./',self.registration.scope).href,w=(await self.clients.matchAll({type:'window',includeUncontrolled:true})).find(x=>x.url.startsWith(u));return w?w.focus():self.clients.openWindow(u)})())});
