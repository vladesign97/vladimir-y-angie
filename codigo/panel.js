/* ---------- panel de los novios ---------- */
async function panel(){document.body.classList.add('nv');$('#novios').hidden=false;document.title='Invitados: Vladimir & Angie';
 const BASE=new URL('../',location.href).href.split('#')[0]+'#',store={get:()=>{try{return localStorage.getItem('va-panel')}catch(e){return null}},set:v=>{try{localStorage.setItem('va-panel',v)}catch(e){}}};
 const keyOf=t=>/#k=([0-9a-f]{40,80})/.exec(t)?.[1];let K=keyOf(location.hash);const LAST={get:()=>{try{return JSON.parse(localStorage.getItem('va-lista'))}catch(e){return null}},set:v=>{try{v?localStorage.setItem('va-lista',JSON.stringify(v)):localStorage.removeItem('va-lista')}catch(e){}}};if(K){store.set(K);history.replaceState(null,'',location.pathname+location.search)}else K=store.get();
 let rows=new Map,only='',S=null,work=0,ver=0,seen=false,toastT;
 const D=$('#n-dlg'),FAIL='No se pudo guardar. Revisa tu conexión e inténtalo otra vez.';
 const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e},btn=(c,x,f)=>{const b=el('button',c,x);b.type='button';b.onclick=()=>f(b);return b};
 const toast=t=>{const m=$('#n-toast');m.textContent=t;m.classList.add('on');clearTimeout(toastT);toastT=setTimeout(()=>m.classList.remove('on'),3800)};
 const link=g=>BASE+g.id,seats=n=>n==1?'1 persona':n+' personas',plain=t=>t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
 const call=async o=>{work++;ver++;try{return await api({...o,k:K},25000)}finally{work--;ver++}};
 const copy=async(b,t)=>{const was=b.dataset.t||(b.dataset.t=b.textContent);let ok=true;try{await navigator.clipboard.writeText(t)}catch(e){const i=el('input');i.readOnly=true;i.value=t;(D.open?D:$('#novios')).append(i);i.select();ok=document.execCommand('copy');i.remove()}b.textContent=ok?'Copiado':'No se pudo copiar';setTimeout(()=>b.textContent=was,1800)};
 const answer=g=>g.status=='si'?`${g.count==1?'Viene':'Vienen'} ${g.count} de ${g.seats}`:g.status=='no'?(g.seats>1?'No asisten':'No asiste'):'Por responder';
 const when=g=>g.rt&&g.status!='pendiente'?`. Respondió el ${new Date(g.rt).toLocaleDateString('es',{day:'numeric',month:'long'})}`:'';
 const TABS=[['','Todos'],['pendiente','Por responder'],['si','Asisten'],['no','No asisten']];

 let shownYes=0;const roll=(b,a,z)=>{if(calm)return;const t0=performance.now(),f=()=>{const k=clamp((performance.now()-t0)/1100),v=Math.round(a+(z-a)*(1-Math.pow(1-k,3)));b.textContent=v;if(k<1&&b.isConnected)requestAnimationFrame(f);else b.textContent=z};b.textContent=a;requestAnimationFrame(()=>requestAnimationFrame(f))};
 /* borrar: el agua se lleva la fila en granos de arena */
 const erase=id=>new Promise(ok=>{const e=$(`#n-list [data-id="${id}"]`);if(!e||calm)return ok();const r=e.getBoundingClientRect(),h=r.height;if(r.bottom<0||r.top>innerHeight)return ok();e.classList.add('gone');e.animate({maskPosition:['100% 0','0% 0'],webkitMaskPosition:['100% 0','0% 0']},{duration:620,easing:'ease-in-out',fill:'forwards'});for(let k=0;k<9;k++)setTimeout(()=>burst(26,()=>({x:r.left+(k+Math.random())*r.width/9,y:r.top+Math.random()*h,z:0,vx:rnd(20,110),vy:rnd(-20,60),vz:rnd(30,130),f:1.6,l:rnd(.5,1.2),q:1.5,s:rnd(.8,2.2),a:0,w:0,g:1,c:SANDC[Math.random()*5|0]})),k*60);setTimeout(()=>{e.animate([{height:h+'px'},{height:0}],{duration:320,easing:'cubic-bezier(.3,0,.2,1)',fill:'forwards'}).finished.then(ok)},560)});

 /* ---- lista ---- */
 /* las cifras siempre son personas, nunca invitaciones: Todos = Por responder + Asisten + No asisten. Quien viene a medias aparece también en No asisten */
 function draw(){const L=[...rows.values()].sort((a,b)=>a.name.localeCompare(b.name,'es')),sum=(k,f)=>L.filter(g=>g.status==k).reduce((s,g)=>s+g[f],0),all=L.reduce((s,g)=>s+g.seats,0),yes=sum('si','count'),out=sum('no','seats')+sum('si','seats')-yes,wait=sum('pendiente','seats');
  const nb=el('b','',yes);if(shownYes!==yes){roll(nb,shownYes,yes);shownYes=yes}$('#n-total').replaceChildren(nb,el('span','',`${yes==1?'confirmada':'confirmadas'} de ${all==1?'1 persona invitada':all+' personas invitadas'}`));$('#n-bar .si').style.width=(all?yes/all*100:0)+'%';$('#n-bar .no').style.width=(all?out/all*100:0)+'%';
  $('#n-left').textContent=!all?'Crea la primera invitación para empezar.':[wait?`${wait==1?'Falta':'Faltan'} ${seats(wait)} por responder.`:'Ya respondieron todos.',out?`${out==1?'No asistirá 1.':`No asistirán ${out}.`}`:''].join(' ').trim();
  const T=$('#n-tabs');if(!T.children.length)T.append(...TABS.map(([k])=>{const b=btn('','',()=>{only=k;draw()});b.append(el('span'),el('b'));return b}));
  TABS.forEach(([k,t],i)=>{const b=T.children[i],n=[all,wait,yes,out][i];b.children[0].textContent=t;b.children[1].textContent=n;b.setAttribute('aria-pressed',only==k)});
  const q=plain($('#n-q').value.trim()),IN=g=>!only||g.status==only||only=='no'&&g.status=='si'&&g.count<g.seats,V=L.filter(g=>IN(g)&&(!q||plain(g.name).includes(q)));$('#n-q').hidden=T.hidden=!L.length;
  $('#n-empty').hidden=false;$('#n-empty').textContent=V.length?`${V.length==1?'1 invitación':V.length+' invitaciones'}${only||q?'':`, ${seats(all)}`}. La concha indica cuántas personas son.`:!L.length?'Todavía no hay invitaciones.':q?'Ninguna invitación coincide con esa búsqueda.':'Ninguna invitación en este grupo.';
  const f=document.activeElement,was=f?.closest?.('.g')&&[f.closest('.g').dataset.id,f.className],old=new Map($$('#n-list .g').map(e=>[e.dataset.id,e]));
  $('#n-list').replaceChildren(...V.map(g=>{const k=JSON.stringify(g);let e=old.get(g.id);if(e?.dataset.k===k)return e;e=row(g);e.dataset.id=g.id;e.dataset.k=k;return e}));
  if(was)$(`#n-list [data-id="${was[0]}"] .${was[1].split(' ')[0]}`)?.focus()}
 function row(g){const r=el('div','g'),o=btn('o','',()=>edit(g.id)),i=el('i','shell',g.seats),t=el('span','who');i.setAttribute('aria-hidden','true');t.append(el('strong','',g.name),el('span','st '+g.status,answer(g)));o.append(i,t);o.setAttribute('aria-label',`${g.name}, ${seats(g.seats)}, ${answer(g)}. Abrir`);
  const c=btn('c t',innerWidth<370?'Copiar':'Copiar enlace',b=>copy(b,link(g)));c.setAttribute('aria-label','Copiar enlace de '+g.name);r.append(o,c);return r}

 /* ---- hoja de una invitación: crear, enviar, editar y eliminar en un solo lugar ---- */
 const stepper=(label,get,set,min,max)=>{const f=el('fieldset'),s=el('div','step'),o=el('output'),p=()=>{o.textContent=get();a.disabled=get()<=min();b.disabled=get()>=max()},a=btn('','−',()=>{set(get()-1);p()}),b=btn('','+',()=>{set(get()+1);p()});a.setAttribute('aria-label','Una persona menos');b.setAttribute('aria-label','Una persona más');s.append(a,o,b);f.append(el('legend','',label),s);f.paint=p;p();return f};
 const show=()=>{if(!D.open){D.showModal();document.documentElement.style.overflow='hidden'}D.scrollTop=0};
 const dirty=()=>S&&(S.id?(g=>g&&(clean(S.name)!=clean(g.name)||S.seats!=g.seats||S.touched&&(S.status!=g.status||S.status=='si'&&S.count!=g.count)))(rows.get(S.id)):!!clean(S.name));
 /* Cerrar siempre responde: si se está guardando, cierra y el guardado sigue solo; si hay cambios, lo avisa arriba, a la vista, y al segundo toque sale */
 function shut(force){if(!force&&!S?.busy&&!S?.hold&&!S?.ready&&dirty()){S.hold=true;return hold()}D.close()}
 D.addEventListener('close',()=>{S=null;document.documentElement.style.overflow=''});D.addEventListener('cancel',e=>{e.preventDefault();shut()});
 let press=null;D.onpointerdown=e=>press=e.target;D.onclick=e=>{if(e.target==D&&press==D)shut()};
 function hold(){const h=D.querySelector('.hold');document.activeElement?.blur();h.hidden=false;D.querySelector('.x').textContent='Salir';D.scrollTop=0}
 function add(){S={id:null,name:'',seats:2,touched:false};form();show();D.querySelector('input').focus()}
 function edit(id,ready){const g=rows.get(id);if(!g)return;S={id,ready,name:g.name,seats:g.seats,status:g.status,count:g.count||g.seats,touched:false,k:JSON.stringify(g)};form();show();if(ready)D.querySelector('.send .b').focus()}
 function form(){const g=S.id&&rows.get(S.id),f=el('form'),top=el('div','head'),h=el('h2','',!g?'Nueva invitación':S.ready?'Enlace listo':g.name),x=btn('x','Cerrar',()=>shut());h.id='n-ttl';top.append(h,x);const h2=el('div','hold ask'),hr=el('div','row');h2.hidden=true;h2.setAttribute('role','alert');f.append(top,h2);f.noValidate=true;
  if(g){f.append(el('p','lead',S.ready?`${g.name}, ${seats(g.seats)}. Ya puedes enviarlo.`:answer(g)+when(g)));
   const s=el('div','send'),many=g.seats>1,w=el('a','b','Enviar por WhatsApp'),v=el('a','t','Vista previa');w.href='https://wa.me/?text='+encodeURIComponent(`¡Hola! ${many?'Queremos que nos acompañen':'Queremos que nos acompañes'} en nuestra boda. Esta es ${many?'su':'tu'} invitación:\n${link(g)}`);v.href=link(g).replace('#','?ver#');w.target=v.target='_blank';w.rel=v.rel='noopener';s.append(w,btn('t','Copiar enlace',b=>copy(b,link(g))),v);f.append(s)}
  if(S.ready){const r=el('div','end');r.append(btn('b','Crear otra',add),btn('t','Terminar',()=>shut(true)));f.append(r);return D.replaceChildren(f)}
  const L=el('label'),nm=el('input'),z=el('p','bad'),save=el('button','b',g?'Guardar cambios':'Crear enlace');z.setAttribute('role','alert');nm.value=S.name;nm.maxLength=40;nm.autocomplete='off';nm.placeholder='Familia Pérez';nm.enterKeyHint='done';nm.oninput=()=>{S.name=nm.value;upd()};L.append(el('span','','Nombre de la familia o persona'),nm);f.append(L);
  const upd=()=>{z.textContent='';if(g)save.disabled=!dirty();if(S.count>S.seats)S.count=S.seats;C?.paint();if(C)C.hidden=S.status!='si'||S.seats<2};let C=null;
  f.append(stepper('Personas invitadas',()=>S.seats,v=>{const full=S.count==S.seats&&S.touched;S.seats=v;if(full)S.count=v;upd()},()=>1,()=>12));
  if(g){const q=el('fieldset','ans'),w=el('div','seg');q.append(el('legend','','Respuesta'));for(const[k,t]of[['pendiente','Por responder'],['si','Asisten'],['no','No asisten']]){const l=el('label'),i=el('input');i.type='radio';i.name='ans';i.value=k;i.checked=S.status==k;i.onchange=()=>{S.status=k;S.touched=true;if(k=='si'&&g.status!='si')S.count=S.seats;upd()};l.append(i,el('span','',t));w.append(l)}q.append(w,el('p','n','Llega sola cuando confirman. Cámbiala solo si te avisaron por otro medio.'));f.append(q);
   C=stepper('¿Cuántas personas vienen?',()=>S.count,v=>{S.count=v;S.touched=true;upd()},()=>1,()=>S.seats);f.append(C)}
  h2.append(el('p','',g?'Hay cambios sin guardar.':'Esta invitación aún no se ha creado.'),hr);hr.append(btn('t','Seguir aquí',()=>{S.hold=false;h2.hidden=true;x.textContent='Cerrar'}),btn('t','Salir sin guardar',()=>shut(true)));
  const end=el('div','end');end.append(save);f.append(z,end);
  if(g){const q=el('div','ask'),r=el('div','row'),del=btn('t del','Eliminar invitación',()=>{q.hidden=false;del.hidden=true;S.ask=true;q.scrollIntoView({block:'nearest'});r.children[1].focus()});q.hidden=true;q.append(el('p','',`El enlace de ${g.name} dejará de funcionar y no se puede recuperar.`),r);
   r.append(btn('t del','Sí, eliminar',async b=>{const me=S;me.busy=true;b.disabled=true;b.textContent='Eliminando…';try{await call({a:'del',id:g.id})}catch(e){me.busy=false;if(S!==me)return toast(`No se pudo eliminar ${g.name}. Inténtalo otra vez.`);b.disabled=false;b.textContent='Sí, eliminar';z.textContent=FAIL;return z.scrollIntoView({block:'nearest'})}me.busy=false;rows.delete(g.id);if(S===me)D.close();toast(`Eliminada: ${g.name}`);await erase(g.id);draw()}),btn('t','Conservar',()=>{q.hidden=true;del.hidden=false;S.ask=false;del.focus()}));end.append(del);f.append(q)}
  f.onsubmit=async e=>{e.preventDefault();if(S.busy)return;const name=clean(S.name),me=S,bad=(m,i)=>{z.textContent=m;i?.focus()};if(!name)return bad('Escribe el nombre que verán en la invitación.',nm);
   if([...rows.values()].some(x=>x.id!=S.id&&plain(x.name)==plain(name)))return bad('Ya hay una invitación con ese nombre. Usa otro para distinguirlas.',nm);
   S.busy=true;save.disabled=true;const t=save.textContent;save.textContent='Guardando…';f.classList.add('busy');
   try{if(g){const o={a:'edit',id:g.id,name,seats:S.seats};if(S.touched)Object.assign(o,{status:S.status,count:S.status=='si'?S.count:0});const r=await call(o);me.busy=false;if(r.gone){rows.delete(g.id);if(S===me)D.close();draw();return toast(`La invitación de ${g.name} ya no existe.`)}rows.set(r.g.id,r.g);if(S===me)D.close();draw();toast(`Guardado: ${r.g.name}`)}
    else{let i;do i=encodeInvite(name,Array(S.seats).fill(''));while([...rows.values()].some(x=>x.code==i.code));const {g:n}=await call({a:'add',id:i.hash,code:i.code,name,seats:S.seats});me.busy=false;rows.set(n.id,n);only='';$('#n-q').value='';draw();S===me?edit(n.id,true):toast(`Creada: ${n.name}`)}}
   catch(x){me.busy=false;if(S!==me)return toast(`No se guardó ${name}. Revisa tu conexión e inténtalo otra vez.`);f.classList.remove('busy');save.disabled=false;save.textContent=t;bad(FAIL)}};
  upd();D.replaceChildren(f)}

 /* al mirar el panel se apaga el número rojo del ícono y se da por visto lo anterior */
 const read_=async()=>{if(document.hidden)return;try{navigator.clearAppBadge?.()}catch(e){}try{await(await caches.open('va-avisos')).put('visto',new Response(String(Date.now())));for(const n of await(await navigator.serviceWorker?.getRegistration())?.getNotifications?.()||[])n.close()}catch(e){}};
 /* ---- sincronización con la hoja de Google ---- */
 const off=t=>{$('#n-key').hidden=true;if(D.open)D.close();$('#n-app').hidden=true;$('#n-state').hidden=false;$('#n-state').textContent=t},locked=()=>{off('Este panel es solo para Vladimir y Angie. Ábranlo con su enlace privado.');$('#n-key').hidden=false;K=null;LAST.set(null);rows=new Map;seen=false};
 const net=(t,bad)=>{const m=$('#n-net');if(m.textContent!=t)m.textContent=t;m.classList.toggle('bad',!!bad)};
 let loading=false;async function load(){if(!K)return locked();if(work||loading||document.hidden)return;loading=true;const v=ver;try{const r=await api({a:'list',k:K},25000);if(v!=ver)return;const before=rows;rows=new Map(r.list.map(g=>[g.id,g]));LAST.set(r.list);read_();$('#n-state').hidden=$('#n-key').hidden=true;$('#n-app').hidden=false;draw();if(!seen)bell();
   if(seen)for(const g of rows.values()){const b=before.get(g.id);if(b&&g.status!='pendiente'&&(b.status!=g.status||b.count!=g.count)){toast(`${g.name}: ${b.status=='pendiente'?'':'cambió, '}${answer(g).toLowerCase()}`);$(`#n-list [data-id="${g.id}"]`)?.classList.add('new');tide?.()}}seen=true;
   if(S?.id&&!S.busy){const g=rows.get(S.id);if(!g){D.close();toast('Esa invitación se eliminó desde otro dispositivo.')}else if(!S.ready&&!S.ask&&!S.hold&&S.k!=JSON.stringify(g)&&S.name==JSON.parse(S.k).name&&S.seats==JSON.parse(S.k).seats&&!S.touched)edit(g.id)}
   net('Sincronizado con la hoja de Google')}
  catch(e){if(e.message=='llave')return locked();if(seen||rows.size)net('Sin conexión. La lista se actualiza sola al volver.',true);else off('La lista no cargó. Revisa tu conexión; se vuelve a intentar sola.')}finally{loading=false}}
 $('#n-key').onsubmit=e=>{e.preventDefault();const k=keyOf($('#n-keyi').value.trim());$('#n-keyb').textContent=k?'':'Ese no es el enlace del panel. Debe terminar en #k= y una clave larga.';if(!k)return;K=k;store.set(k);$('#n-keyi').value='';$('#n-key').hidden=true;$('#n-state').textContent='Cargando la lista…';load()};

 /* ---- avisos al teléfono: solo si la hoja los tiene activados ---- */
 async function bell(){let pub,demo;try{({pub,demo}=await api({a:'avisos',k:K}))}catch(e){return}if(!pub)return;
  const box=$('#n-bell'),T=$('#n-bellt'),A=$('#n-bellb'),P=$('#n-bellp'),ios=/iPhone|iPad/.test(navigator.userAgent)||/Mac/.test(navigator.platform)&&navigator.maxTouchPoints>1,app=navigator.standalone||matchMedia('(display-mode: standalone)').matches,can='serviceWorker' in navigator&&'PushManager' in window&&'Notification' in window;
  const say=(t,a,p)=>{T.textContent=t;A.hidden=!a;A.textContent=a||'';P.hidden=!p;box.hidden=false},raw=Uint8Array.from(atob(pub.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt());
  if(!can){if(!ios)return;if(app)return say('Este iPhone necesita iOS 16.4 o más reciente para recibir avisos.');say('En el iPhone, los avisos llegan cuando el panel está en la pantalla de inicio.','Ver cómo');
   A.onclick=()=>{history.replaceState(null,'','#k='+K);say('En Safari, toca Compartir y luego «Agregar a inicio». Abre el panel desde ese ícono y activa los avisos ahí. Si pide el enlace privado, pégalo.')};return}
  let reg,sub;const OFF='Reciban una notificación cada vez que alguien responda.',ON=ios?'Activados. Para verlos también con el teléfono en uso: Ajustes › Notificaciones › el nombre de este ícono, y ahí Tiras, Pantalla bloqueada, Sonidos y Globos.':'Activados. Cada respuesta llega como notificación a este dispositivo.',NO='Las notificaciones están bloqueadas para este sitio. Se permiten en los ajustes del dispositivo.';
  const same=s=>{const k=new Uint8Array(s.options?.applicationServerKey||raw);return k.length==raw.length&&k.every((b,i)=>b==raw[i])},paint=()=>Notification.permission=='denied'?say(NO):sub?say(ON,'Desactivar avisos',true):say(OFF,'Activar avisos');
  if(!demo)try{await(await caches.open('va-avisos')).put('datos',new Response(JSON.stringify({api:API,k:K})));reg=await navigator.serviceWorker.register('sw.js');await navigator.serviceWorker.ready;sub=await reg.pushManager.getSubscription();if(sub&&(!same(sub)||Notification.permission!='granted')){await sub.unsubscribe();sub=null}if(sub)await api({a:'sus',k:K,s:sub.endpoint})}catch(e){if(!reg)return}
  paint();
  A.onclick=async()=>{if(demo)return toast('En la vista de revisión no salen avisos. Funcionan al publicar.');
   // el permiso se pide en el mismo toque: el iPhone lo rechaza si antes hay una espera
   const ask=sub?null:Notification.requestPermission();A.disabled=true;try{if(sub){const s=sub.endpoint;await sub.unsubscribe();sub=null;api({a:'des',k:K,s}).catch(()=>{})}else if(await ask=='granted'){const s=await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:raw});try{await api({a:'sus',k:K,s:s.endpoint},25000);sub=s}catch(e){await s.unsubscribe();throw e}}}catch(e){toast('No se pudieron activar los avisos. Inténtalo otra vez.')}A.disabled=false;paint()};
  P.onclick=async()=>{P.disabled=true;toast('Sal del panel ahora: la prueba llega en unos 8 segundos.');try{const r=await api({a:'prueba',k:K,s:sub.endpoint},25000);toast(r.ok?'Prueba enviada.':'El servicio de avisos no la aceptó. Desactívalos y actívalos otra vez.')}catch(e){toast('No se pudo enviar la prueba. Revisa tu conexión.')}P.disabled=false}}
 $('#n-add').onclick=add;$('#n-q').oninput=draw;const mine=()=>location.href.split(/[?#]/)[0]+'#k='+K;if(navigator.share){$('#n-send').hidden=false;$('#n-send').onclick=()=>navigator.share({title:'Panel de invitados',text:'Nuestro panel de invitados. Es privado: solo para nosotros dos.',url:mine()}).catch(()=>{})}
 const openURL=BASE.slice(0,-1);$('#n-pubv').href=window.PUBURL||openURL;$('#n-pubc').onclick=e=>copy(e.currentTarget,openURL);if(navigator.share){$('#n-pubs').hidden=false;$('#n-pubs').onclick=()=>navigator.share({title:'Vladimir & Angie: nos casamos',text:'Vladimir y Angie se casan. Mira su invitación:',url:openURL}).catch(()=>{})}
 $('#n-share').onclick=e=>copy(e.currentTarget,mine());
 addEventListener('hashchange',()=>{const k=keyOf(location.hash);if(k){K=k;store.set(k);history.replaceState(null,'',location.pathname);load()}});
 document.addEventListener('visibilitychange',load);addEventListener('online',load);setInterval(load,10000);
 // mientras responde la hoja se ve la última lista conocida
 if(K&&!window.MOCKAPI){const L=LAST.get();if(L?.length){rows=new Map(L.map(g=>[g.id,g]));$('#n-state').hidden=true;$('#n-app').hidden=false;draw();net('Actualizando…')}}load();
 // si se publicó una versión nueva, el panel instalado se actualiza solo al volver a él
 const renew=async()=>{if(document.hidden||D.open||VERSION[0]=='V')return;try{const v=(await(await fetch('../version.txt',{cache:'no-store'})).text()).trim();if(/^[0-9a-f]{8}$/.test(v)&&v!=VERSION&&!D.open&&sessionStorage.getItem('va-v')!=v){sessionStorage.setItem('va-v',v);location.reload()}}catch(e){}};document.addEventListener('visibilitychange',renew);setTimeout(renew,4000)}
const VERSION='VERSIONID';
