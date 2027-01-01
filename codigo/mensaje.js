/* ---------- voz, botella y avisos para los invitados ---------- */
/* aviso corto entre los dos íconos de arriba */
let diceT;const decir=(t,ms=3200)=>{const d=$('#dice');d.textContent=t;d.classList.add('on');clearTimeout(diceT);diceT=setTimeout(()=>d.classList.remove('on'),ms)};

/* la voz de los dos: se turnan para dar las gracias. La música baja mientras hablan y lo que dicen también se lee */
/* por ahora la invitación va sin las voces; con true vuelven los botones y los audios */
const VOCES=false;const VOZ={si:'VOZSI',no:'VOZNO',dia:'VOZDIA'},DICHO={
 si:[[0,'¡Hola! Somos Vladimir…'],[1.9,'…¡y Angie!'],[3,'¡Qué alegría recibir ese sí!'],[5.3,'Gracias, de verdad.'],[7.3,'Tener cerca a la gente que queremos…'],[9.4,'es lo más bonito de ese día.'],[11.65,'Gracias por ser parte de nuestra historia.'],[14.2,'¡Nos vemos frente al mar!']],
 no:[[0,'Hola, somos Vladimir…'],[1.7,'…y Angie.'],[2.9,'Gracias por avisarnos, de corazón.'],[5.75,'Ese día nos va a hacer falta un abrazo…'],[8.1,'pero sabemos que el cariño llega desde donde sea.'],[11.5,'Ya habrá otro día para celebrarlo juntos.'],[14.3,'Un abrazo enorme.']],
 dia:[[0,'Llegó el día…'],[1.6,'¡hoy nos casamos!'],[3.7,'Soñamos tanto con este momento…'],[6.2,'y qué lindo es poder compartirlo.'],[8.75,'La ceremonia empieza a las 4:30 de la tarde, frente al mar.'],[13.4,'Con todo nuestro amor…'],[15.55,'¡ya casi nos vemos!']]};
let voz=null,dicho_=null;const vozB={},vozPide=k=>!VOCES?Promise.reject(0):vozB[k]||(vozB[k]=bytes(VOZ[k]).catch(e=>{vozB[k]=null;throw e}));
const vozPinta=()=>$$('.voz').forEach(b=>{const on=voz&&voz.k==b.dataset.k&&!b.hidden;b.classList.toggle('on',!!on);if(!on)b.style.setProperty('--a',0);const t=on?voz.txt||'Un momento…':'Escuchar a Vladimir y Angie',s=b.lastChild;if(s.textContent!=t)s.textContent=t;b.setAttribute('aria-label',on?'Detener la voz de Vladimir y Angie':'Escuchar a Vladimir y Angie')});
function callar(){const v=voz;if(!v)return;voz=null;duck=1;if(v.s){const t=ac.currentTime;v.s.onended=null;v.g.gain.setTargetAtTime(0,t,.09);try{v.s.stop(t+.5)}catch(e){}}vozPinta()}
/* sola (auto) solo habla si el invitado ya tenía el sonido encendido; con el botón, habla siempre */
async function hablar(k,auto){if(!VOCES)return;callar();if(!ac){if(auto)return;startSound()}if(!ac||auto&&(muted||ac.state!='running'))return;if(!auto){wake();if(muted){muted=false;lit();master.gain.setTargetAtTime(VOL,ac.currentTime,.1)}}
 const me=voz={k};vozPinta();let b;try{b=await ac.decodeAudioData((await cap(vozPide(k),12000,()=>{throw Error('lento')})).slice(0))}catch(e){if(voz==me){voz=null;vozPinta();if(!auto)decir('El audio no cargó. Inténtalo otra vez.')}return}
 if(voz!=me)return;const s=ac.createBufferSource(),g=ac.createGain(),an=ac.createAnalyser(),A=new Uint8Array(an.fftSize=512);s.buffer=b;s.connect(g).connect(an).connect(master);const t0=ac.currentTime+.35;Object.assign(me,{s,g});duck=.26;s.start(t0);s.onended=()=>{if(voz==me)callar()};
 let a=0;const paso=()=>{if(voz!=me)return;const t=ac.currentTime-t0,L=DICHO[k];let x='';for(const [q,w] of L)if(t>=q-.05)x=w;x=x||L[0][1];if(x!=me.txt){me.txt=x;vozPinta()}an.getByteTimeDomainData(A);let m=0;for(const v of A)m=Math.max(m,Math.abs(v-128));a+=(Math.min(1,m/62)-a)*.25;if(!calm)$$('.voz.on').forEach(b=>b.style.setProperty('--a',a.toFixed(3)));requestAnimationFrame(paso)};paso()}
$$('.voz').forEach(b=>b.onclick=()=>voz?.k==b.dataset.k?callar():hablar(b.dataset.k));
/* qué audio toca según la respuesta y el momento; después de la boda, ninguno */
const vozToca=()=>!VOCES||!done||after()?null:done=='no'?'no':NOW()>=WEDDING?null:today()?'dia':'si';
function voz5(){const b=$('#v5'),k=vozToca();if(voz&&voz.k!=k)callar();b.dataset.k=k||'';b.hidden=!k}
function agradecer(){const k=vozToca();if(!k||tarde||dicho_==k)return;dicho_=k;vozPide(k).catch(()=>{});setTimeout(()=>{if(scene==5&&!edit&&vozToca()==k)hablar(k,true)},1300)}

/* cada invitación manda un solo mensaje. Se recuerda en el teléfono y, si escribieron desde otro, lo dice la nube */
const YA7={k:()=>'va-m:'+G?.hash,hay(){if(G&&this.m==G.hash)return true;try{return !!G&&!!localStorage.getItem(this.k())}catch(e){return false}},pon(){if(!G)return;this.m=G.hash;if(!VER)try{localStorage.setItem(this.k(),1);localStorage.removeItem('va-b:'+G.hash)}catch(e){}this.pinta()},pinta(){const h=this.hay()||after();$('#dejar').hidden=h;$('#dejar7').hidden=h||!done},
 async mira(){if(!G||VER||this.hay()||this.v)return;this.v=1;try{if((await api({a:'dejo',id:G.hash},15000)).ya){this.pon();foot5()}}catch(e){this.v=0}}};
/* ---- la botella: lleva las palabras de los invitados a los novios, y trae las de los novios a los invitados ---- */
const AVISO=ROLE!='panel'&&(/[?&]aviso\b/.test(location.search)||!!window.PRUEBA?.aviso);if(AVISO)try{history.replaceState(history.state,'',location.pathname+location.search.replace(/([?&])aviso\b(=[^&]*)?&?/,'$1').replace(/[?&]$/,'')+location.hash)}catch(e){}
const CARTA7=[27,198,336,394,.7,.24,23];let modo='escribir',lee=null,lanzando=false;REST[7]=[CARTA7];
const botT=(x,y,r,s=1)=>`translate(${(x-118)*U}px,${(y-31.4)*U}px) rotate(${r}deg) scale(${s})`,/* la botella mide siempre lo mismo: si creciera al acercarse parecería un truco de cámara */BOTE={escribir:[186,644,-5,1.2],leer:[188,418,-13,1.2],abierta:[186,644,-5,1.2]};
const bote=()=>{const b=$('#bot'),q=BOTE[modo];if(q)b.style.transform=botT(...q)};
/* qué trae la botella hoy: el recordatorio antes de la fecha límite, el día de la boda o el momento en que empieza */
function momento(av){if(!G||dead||after())return null;if(today())return done=='no'?av?'lejos':null:done!='si'?null:NOW()>=WEDDING?'hora':'dia';return av&&!done&&!shut()?'plazo':null}
const toca7=()=>{/* la botella con noticias solo llega a quien tocó una notificación; por el enlace se entra siempre a la misma escena */const m=AVISO&&!toca7.ya?momento(true):null;if(m)toca7.ya=true;return m};
const LEER={plazo:()=>[plural?'¿Nos acompañan?':'¿Nos acompañas?',`Ya casi cerramos la lista y nos falta saber de ${plural?'ustedes':'ti'}. Esperamos ${plural?'su':'tu'} respuesta hasta el ${CIERRE}.`,'Confirmar asistencia',()=>go(5)],
 dia:()=>['Hoy es el día',`Nos casamos a las 4:30 de la tarde y ${plural?'los':'te'} esperamos con el corazón lleno.`],
 hora:()=>['Llegó la hora',`El mar ya está en su lugar y nosotros también. Gracias por acompañarnos a decir que sí.`],
 lejos:()=>['Hoy nos casamos',`Aunque ${plural?'no puedan':'no puedas'} estar, ${plural?'los':'te'} llevamos con nosotros. Gracias por el cariño.`,...YA7.hay()?[]:['Dejarnos un mensaje',()=>irBotella('escribir')]]};
/* quien ya respondió llega a su tarjeta, salvo que hoy la botella traiga algo */
const llega=()=>{const m=toca7();if(m){lee=m;irBotella('leer')}else go(after()?9:5)};
const irBotella=m=>{if(busy||lanzando)return;/* un mensaje enviado ya va por el mar: no se vuelve a abrir */if(m=='escribir'&&(!G||YA7.hay()))return go(5);modo=m;go(7)};
function carta7(){if(LIBRO)return LIBRO.carta();lee=lee||momento(true)||'dia';if(lee=='dia'&&NOW()>=WEDDING)lee='hora';const [h,p,t,f]=LEER[lee]();$('#m-h').textContent=h;fit($('#m-h'),44,275,30);$('#m-p').textContent=p;const m=$('#m-b');m.hidden=!t;m.textContent=t||'';m.onclick=f;const v=$('#v7');v.hidden=!VOCES||lee!='dia';v.dataset.k='dia';if(lee=='dia')vozPide('dia').catch(()=>{});
  const l=$('.lugar-m');l.hidden=!(place?.m&&(lee=='dia'||lee=='hora'));if(place?.m)l.href=place.m}
/* se prepara con la escena tapada por el mar */
function botella(){pon3().catch(e=>{console.warn(e);bote3(false)});REST[7]=modo=='escribir'||modo=='abierta'?[CARTA7]:[];const b=$('#bot'),c=$('#carta');for(const e of [b,c])e.getAnimations().forEach(a=>a.cancel());$$('#bot img').forEach(i=>{if(!i.getAttribute('src'))i.src=i.dataset.src});
 b.hidden=modo=='enviado';b.classList.toggle('foto',!B3?.on);b.style.opacity='';b.classList.toggle('llena',modo=='leer');bote();c.style.visibility=modo=='escribir'||modo=='abierta'?'':'hidden';$('#m1').hidden=modo!='escribir';$('#m2').hidden=modo!='leer'&&modo!='abierta';$('#abre').hidden=modo!='leer';
 $('#f7a').hidden=modo!='escribir';$('#f7b').hidden=modo!='enviado';$('#f7c').hidden=modo!='abierta';YA7.pinta();$('#m-no').textContent='';
 if(modo=='escribir'){let d={};try{d=JSON.parse(localStorage.getItem('va-b:'+G?.hash))||{}}catch(e){}$('#m-t').value=d.t||'';$('#m-f').value=d.f||G?.name||'';$('#m-va').disabled=false}
 if(modo=='leer'||modo=='abierta')carta7();LIBRO?.escena();
 if(!calm&&modo!='enviado'&&!B3?.ok){const [x,y,r,s]=BOTE[modo];b.animate(path(k=>{const e=e5(k),w=Math.exp(-3.4*k)*(1-k);return{opacity:clamp(k*5),transform:botT(x+26*w*Math.cos(k*7),y-74*(1-e)+5*w*Math.sin(k*16),r+13*w*Math.sin(k*11+1),s)}},60),{duration:2300,easing:'linear'})}}
/* la escena en 3D se prepara mientras el mar todavía tapa la playa */
HINT[7]=()=>{const y=OY?80:0;if(LIBRO)return LIBRO.arena(y);if(modo=='enviado'){etch('#e-bot',[]);etch('#e-va',[['Ya va',75,66],['en camino',75,144],['Gracias por esas palabras',30,206]]);write('#e-va')}else{etch('#e-va',[]);etch('#e-bot',modo=='leer'?[['Una botella',40,y?70:44],['Tócala para abrirla',28,y?92:76]]:modo=='escribir'?[['Un mensaje al mar',38,y||52]]:[['Desde la playa',38,y||52]])}bote()};
/* el papel se enrolla y se desenrolla: se aplasta en un cilindro mientras viaja entre la hoja y la botella */
const rollo=(x,y,r)=>k=>{const a=sm(0,.62,k),b=sm(.42,1,k);return{transform:`translate(${(x-195)*b*U}px,${(y-394)*b*U}px) rotate(${(r-.7)*b}deg) scale(${1-.56*b},${1-.915*a-.03*b})`,filter:`brightness(${1-.10*Math.sin(Math.PI*Math.min(1,a*1.1))})`,opacity:1-sm(.90,1,k)}};
const papel=()=>suena('papel',{v:.55,d:1.4}),corcho=()=>{suena('corcho',{v:.62});buzz(14)};
async function abrir_(){if(busy||modo!='leer')return;if(B3?.on)return abrir3();busy=true;const c=$('#carta'),b=$('#bot'),[x,y,r,s]=BOTE.leer,[X,Y,R]=BOTE.abierta;$('#abre').hidden=true;corcho();fadeL('#e-bot');shock(x,y,60);
 burst(26,()=>({x:VW/2+rnd(-110,110)*U,y:VH/2+(y-390+rnd(8,26))*U,z:0,vx:rnd(-60,60)*U,vy:rnd(-20,50)*U,vz:rnd(40,140)*U,f:2.2,l:rnd(.5,1.2),q:2,s:rnd(.7,1.8)*U,a:0,w:0,g:1,c:SANDC[Math.random()*5|0]}));
 modo='abierta';carta7();await anim(b,[{transform:botT(x,y,r,s)},{transform:botT(x+8,y-6,r+5,s)},{transform:botT(x-5,y,r-3,s)},{transform:botT(x,y,r,s)}],{duration:420});const f=rollo(X,Y,R);const p2=$(LIBRO?'#m1':'#m2');p2.hidden=false;p2.style.opacity=0;await anim(b,path(k=>{const e=e5(k);return{transform:botT(x+(X-x)*e,y+(Y-y)*e,r+(R-r)*e+4*Math.sin(k*9)*(1-k),s+(1-s)*e)}},40),{duration:760,easing:'linear'});
 b.classList.remove('llena');c.style.visibility='';papel();await anim(c,path(k=>f(1-k),50),{duration:1350,easing:'linear'});for(const e of [b,c])e.getAnimations().forEach(a=>a.cancel());bote();p2.style.opacity='';p2.animate([{opacity:0},{opacity:1}],{duration:calm?1:500});
 REST[7]=[CARTA7];seat(7,200);HINT[7]();$('#f7a').hidden=$('#f7b').hidden=true;$('#f7c').hidden=false;$('#f7').classList.add('show');busy=false;if(lee=='dia')setTimeout(()=>scene==7&&modo=='abierta'&&hablar('dia'),500)}
$('#abre').onclick=abrir_;
/* lanzar: el papel entra en la botella, la ola la recoge y se la lleva mar adentro */
async function zarpar(){if(B3?.on)return zarpar3();busy=true;$('#f7').classList.remove('show');const c=$('#carta'),b=$('#bot'),[x,y,r]=BOTE.escribir;fadeL('#e-bot');dvT=dpT=0;papel();await anim(c,path(rollo(x,y,r),50),{duration:1300,easing:'linear'});c.style.visibility='hidden';$('#m-t').value='';c.getAnimations().forEach(a=>a.cancel());b.classList.add('llena');corcho();
 await anim(b,[{transform:botT(x,y,r)},{transform:botT(x,y+2,r-4,1.02)},{transform:botT(x,y,r+2)},{transform:botT(x,y,r)}],{duration:460});await wait(350);
 const sube=surge(FULL(),2.9);const flota=(async()=>{await wait(1700);await anim(b,path(k=>{const t=k*6.6,q=sm(.0,.12,k),e=sm(.16,1,k);return{transform:botT(x+q*(34*Math.sin(t*.8)*(1-e*.5)+70*e*e),y-q*12-820*e*e,r+q*(9*Math.sin(t*1.7+.4)+16*e),1+.05*q*Math.sin(t*2.1)-.22*e)}},90),{duration:4900,easing:'linear'});b.hidden=true})();
 await sube;grit=null;sandClear();clearL();modo='enviado';REST[7]=[];settle(7);dv=dp=0;$('#m1').hidden=true;$('#f7a').hidden=$('#f7c').hidden=true;$('#f7b').hidden=false;await nap();HINT[7]();await wait(1500);const baja=surge(null,4.4);await wait(3000);$('#f7').classList.add('show');busy=false;flota.catch(()=>{});await baja}
const borrador=()=>{if(G&&!VER)try{localStorage.setItem('va-b:'+G.hash,JSON.stringify({t:$('#m-t').value,f:$('#m-f').value}))}catch(e){}};let bT;for(const e of [$('#m-t'),$('#m-f')])e.addEventListener('input',()=>{$('#m-no').textContent='';clearTimeout(bT);bT=setTimeout(borrador,400)});
let sobreId=null;
$('#m1').onsubmit=async e=>{e.preventDefault();if(lanzando||busy||!G)return;const T=$('#m-t'),t=T.value.trim(),f=$('#m-f').value.trim()||G.name,no=$('#m-no'),b=$('#m-va');if(!t){no.textContent='Falta escribir el mensaje.';T.focus();return}
 document.activeElement?.blur?.();lanzando=true;b.disabled=true;b.textContent='Lanzando…';clearTimeout(bT);borrador();/* la misma marca en cada intento: repetirlo nunca deja dos mensajes iguales */sobreId=sobreId||Date.now().toString(36)+Math.random().toString(36).slice(2,8);let r;
 for(let i=0;i<3&&!r;i++)try{r=VER?{ok:true}:await api({a:'msj',id:G.hash,u:sobreId,t,f},20000)}catch(e){if(i<2)await new Promise(k=>setTimeout(k,1200*(i+1)))}
 b.textContent='Lanzarlo al mar';b.disabled=false;lanzando=false;if(!r){no.textContent='No hay señal. El mensaje sigue aquí: prueba otra vez.';return}if(r.gone){take(r);return}if(r.lleno){YA7.pon();no.textContent='Ya recibimos el mensaje de esta invitación. ¡Gracias!';b.disabled=true;return}
 sobreId=null;YA7.pon();if(scene==7)zarpar()};
$('#dejar').onclick=$('#dejar7').onclick=()=>irBotella('escribir');

/* ---- avisos: notificación donde el teléfono la permite; en iPhone, el calendario, que suena siempre ---- */
const IOS=/iPhone|iPad|iPod/.test(navigator.userAgent)||/Mac/.test(navigator.platform)&&navigator.maxTouchPoints>1,PUEDE=!INAPP&&!IOS&&'serviceWorker' in navigator&&'PushManager' in window&&'Notification' in window;
const REC=()=>{try{return !!G&&localStorage.getItem('va-rec')==G.hash}catch(e){return false}};
/* lo que el aviso necesita saber para hablarle a esta familia se queda en este dispositivo */
async function recuerdo(){if(!G||!REC())return;try{await(await caches.open('va-invitado')).put('yo',new Response(JSON.stringify({h:G.hash,m:plural,d:done})))}catch(e){}}
function calendario(k){if(window.MOCKAPI)return decir('Aquí se abre el calendario del teléfono. Funciona al publicar.',4200);const T=k=='plazo'?['Responder a la boda de Vladimir y Angie','20270205T160000Z/20270205T163000Z','La lista cierra el 6 de febrero.']:['Boda de Vladimir y Angie','20270313T223000Z/20270314T040000Z','La ceremonia empieza a las 4:30 de la tarde.'];
 if(/Android/.test(navigator.userAgent))location.href='https://calendar.google.com/calendar/render?action=TEMPLATE&text='+encodeURIComponent(T[0])+'&dates='+T[1]+'&details='+encodeURIComponent(T[2]+' '+PUB()+'?aviso');else location.href=k=='plazo'?'recordar.ics':'boda.ics'}
async function avisame(b,k){if(!G||b.disabled)return;if(VER)return decir('En la vista previa no se guardan avisos.');if(!PUEDE||REC()||Notification.permission=='denied')return calendario(k);b.disabled=true;
 try{const p=Notification.requestPermission();if(window.MOCKAPI&&!window.PRUEBAREC){decir('Aquí se activa la notificación. Funciona al publicar.',4200);return}if(await p!='granted'){decir('Sin notificaciones. Se guarda en el calendario.');return calendario(k)}
  const {pub}=await api({a:'clave'}),raw=Uint8Array.from(atob(pub.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt());await navigator.serviceWorker.register('sw.js');const reg=await cap(navigator.serviceWorker.ready,9000,()=>{throw Error('sw')});
  const s=await reg.pushManager.getSubscription()||await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:raw});await api({a:'rec',id:G.hash,s:s.endpoint},20000);try{localStorage.setItem('va-rec',G.hash)}catch(e){}await recuerdo();decir(k=='plazo'?'Listo: les recordamos antes de la fecha límite.':'Listo: el 13 de marzo llega el aviso.',4200)}
 catch(e){console.warn(e);decir('El aviso no se activó. Queda la opción del calendario.');calendario(k)}finally{b.disabled=false}}

/* ---- recuerdos: las fotos que los novios suben a su panel después de la boda ----
   No viven en la página, que es pública: las entrega la hoja una por una, solo a un enlace vigente y solo cuando ellos las muestran */
const AL={L:null,i:0,d:new Map,n:0};
const quien=()=>{let k;if(VER)try{k=localStorage.getItem('va-panel')}catch(e){}return{id:G?.hash,...(k?{k}:{})}};
const trae_=u=>{let p=AL.d.get(u);if(!p){p=api({a:'foto',u,...quien()},40000).then(r=>{if(!r.d)throw Error('foto');return r.d});AL.d.set(u,p);p.catch(()=>AL.d.delete(u));/* un teléfono con poca memoria no guarda cien fotos: se sueltan las más viejas */if(AL.d.size>14)AL.d.delete(AL.d.keys().next().value)}return p};
async function album(){AL.i=0;/* después de la boda el álbum es la invitación: no hay a dónde volver */$('#al-v').hidden=after();$('#al-i').replaceChildren();$('#al-n').textContent='';$('#al-g').hidden=true;$('#al-a').disabled=$('#al-s').disabled=true;$('#al-t').textContent=after()?'Buscando los recuerdos…':'Buscando las fotos…';try{const r=await api({a:'fotos',s:'boda',...quien()},25000);AL.L=r.L||[]}catch(e){AL.L=null}if(scene!=9)return;if(!AL.L){$('#al-t').textContent='Se fue la señal. Probamos otra vez en un momento.';return setTimeout(()=>{if(scene==9&&!AL.L&&!busy)album()},7000)}if(!AL.L.length)return $('#al-t').textContent='Las fotos vienen en camino.';foto9(0)}
/* si los novios suben o quitan una foto con el álbum abierto, la lista se pone al día sin sacar a nadie de la que está viendo */
async function album9(){if(!AL.L)return;const u=AL.L[AL.i]?.u;let r;try{r=await api({a:'fotos',s:'boda',...quien()},25000)}catch(e){return}if(scene!=9||!r.L)return;AL.L=r.L;if(!r.L.length){$('#al-i').replaceChildren();$('#al-n').textContent='';$('#al-g').hidden=true;$('#al-a').disabled=$('#al-s').disabled=true;$('#al-t').textContent='Las fotos vienen en camino.';return}const j=r.L.findIndex(f=>f.u==u);if(j<0)return foto9(Math.min(AL.i,r.L.length-1));AL.i=j;$('#al-n').textContent=`${j+1} de ${r.L.length}`;$('#al-a').disabled=!j;$('#al-s').disabled=j==r.L.length-1}
async function foto9(i){const L=AL.L;if(!L?.length)return;AL.i=i=clamp(i,0,L.length-1);const f=L[i],me=++AL.n,b=$('#al-i');$('#al-n').textContent=`${i+1} de ${L.length}`;$('#al-a').disabled=!i;$('#al-s').disabled=i==L.length-1;$('#al-t').textContent=f.t||(!i&&G?.name?after()?done=='si'?`${G.name}, gracias por ser parte de este día.`:`${G.name}, queremos compartirlo con cariño.`:'':'');$('#al-g').hidden=true;b.querySelector('iframe')?.remove();
 /* primero aparece la miniatura, que ya llegó con la lista; la foto entera se revela encima sin saltos */
 const pon=(u,c)=>{const s=document.createElement('span');if(c)s.className=c;s.style.backgroundImage=`url("${u}")`;b.append(s);void s.offsetWidth;s.classList.add('on');const V=[...b.children];setTimeout(()=>{for(const e of V)if(e!=s)e.remove()},760)};
 const V9=/^(yt|gd):([\w-]+)$/.exec(f.u);if(V9){video9(V9,b,pon);return}
 if(f.m&&!AL.d.has(f.u))pon(f.m,'mini');try{const d=await trae_(f.u);const im=new Image;im.src=d;await im.decode().catch(()=>{});if(me!=AL.n||scene!=9)return;pon(d);const g=$('#al-g');g.href=d;g.download=`Boda de Vladimir y Angie ${i+1}.jpg`;g.hidden=false}catch(e){if(me==AL.n&&scene==9)$('#al-t').textContent='Esta foto no llegó. Prueba otra vez en un momento.'}
 for(const j of [i+1,i+2])if(L[j]&&!/^(yt|gd):/.test(L[j].u))trae_(L[j].u).catch(()=>{})}
/* los videos no pasan por la hoja: se guarda solo su enlace. Aparece la portada y el reproductor se carga cuando alguien lo toca, así quien no lo ve no gasta datos */
function video9([,q,id],b,pon){pon(q=='yt'?`https://i.ytimg.com/vi/${id}/hqdefault.jpg`:`https://drive.google.com/thumbnail?id=${id}&sz=w1000`,'vid');const s=b.lastElementChild,k=document.createElement('button');k.type='button';k.className='ver9';k.setAttribute('aria-label','Ver el video');s.append(k);
 k.onclick=()=>{const f=document.createElement('iframe');f.src=q=='yt'?`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&playsinline=1&rel=0`:`https://drive.google.com/file/d/${id}/preview`;f.allow='autoplay; encrypted-media; fullscreen; picture-in-picture';f.allowFullscreen=true;f.title='Video de la boda';f.referrerPolicy='strict-origin-when-cross-origin';s.append(f);k.remove();/* el mar se calla para que se oiga el video */if(!muted)$('#sound')?.click()}}
const pasa9=d=>{if(busy||!AL.L||!AL.L[AL.i+d])return;suena('papel2',{v:.16,r:1.05,d:.5});buzz(5);foto9(AL.i+d)};
if($('#album')){$('#al-a').onclick=()=>pasa9(-1);$('#al-s').onclick=()=>pasa9(1);let x0=null,y0=0;const A=$('#album');A.addEventListener('pointerdown',e=>{x0=e.clientX;y0=e.clientY});A.addEventListener('pointerup',e=>{if(x0==null)return;const d=e.clientX-x0,v=e.clientY-y0;x0=null;if(Math.abs(d)>42&&Math.abs(d)>Math.abs(v)*1.4)pasa9(d<0?1:-1)});A.addEventListener('pointercancel',()=>x0=null);addEventListener('keydown',e=>{if(scene==9&&/^Arrow(Left|Right)$/.test(e.key))pasa9(e.key=='ArrowLeft'?-1:1)})}
