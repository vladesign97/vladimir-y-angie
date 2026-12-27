/* avisos para los invitados: el aviso llega vacío y este archivo sabe, por la fecha y por lo guardado en este teléfono, qué decir y a quién */
self.addEventListener('install',()=>self.skipWaiting());self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
const BODA=Date.UTC(2027,2,13,22,30),DIA0=Date.UTC(2027,2,13,6);
const yo=async()=>{try{const r=await(await caches.open('va-invitado')).match('yo');return r?await r.json():{}}catch(x){return{}}};
const dice=(t,m)=>t>=BODA-6e5?['La boda está por empezar',(m?'Vengan':'Ven')+' a la orilla: Vladimir y Angie ya van a decir que sí.','hora']
 :t>=DIA0?['Hoy se casan Vladimir y Angie','El mar '+(m?'les':'te')+' dejó un mensaje. '+(m?'Ábranlo':'Ábrelo')+' antes de las 4:30.','dia']
 :['¿'+(m?'Vienen':'Vienes')+' a la boda de Vladimir y Angie?',(m?'Pueden':'Puedes')+' responder hasta el 6 de febrero. Toma un minuto.','plazo'];
self.addEventListener('push',e=>e.waitUntil((async()=>{const [t,b,k]=dice(Date.now(),(await yo()).m);
 await self.registration.showNotification(t,{body:b,icon:'a/icono.png',badge:'a/icono.png',tag:'va-'+k,renotify:true,requireInteraction:k!='plazo',vibrate:[160,80,160,80,240],data:k})})()));
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil((async()=>{const h=(await yo()).h||'',R=self.registration.scope,u=R+'?aviso#'+h;
 for(const w of await self.clients.matchAll({type:'window',includeUncontrolled:true}))if(w.url.startsWith(R)&&!w.url.startsWith(R+'panel')&&!w.url.startsWith(R+'recuerdos'))try{await w.navigate(u);return await w.focus()}catch(x){}
 return self.clients.openWindow(u)})())});
