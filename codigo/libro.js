/* ---------- el libro de mensajes ----------
   Es la misma invitación con otro papel: el mar, la arena, la luz del día, la gaviota, la botella y el rollo son exactamente los mismos,
   así que cualquier cambio que se haga allá aparece aquí. Cada mensaje llega en su botella, y "Ver todos" los deja sobre la arena */
const LIBRO={L:[],i:0,err:'',K:/#r=([0-9a-f]{40,80})/.exec(location.hash)?.[1]||'',
 /* las visitas de los novios (entran desde el panel) no cuentan */
 cuenta(){try{if(/[?&]novios\b/.test(location.search))localStorage.setItem('va-novios',1);if(localStorage.getItem('va-novios'))return{};let d=localStorage.getItem('va-lib');const n=!d;if(n)localStorage.setItem('va-lib',d=Date.now().toString(36));return{v:1,n:n?1:0}}catch(e){return{v:1}}},
 async pide(o={}){if(!this.K&&!window.MOCKAPI){this.err='sin';return}try{const r=await api({a:'libro',r:this.K,...o},20000);if(!r.L)throw Error('red');this.err='';this.ya=1;this.L=r.L.sort((a,b)=>a.at-b.at)}catch(e){this.err=/llave/.test(e.message)?'llave':'red'}},
 async lee(){const p=this.pide(this.cuenta());await Promise.race([p,new Promise(k=>setTimeout(k,8000))]);if(!this.ya&&!this.err)this.err='red';this.vista=this.firma();this.vigila()},
 /* mientras está abierto, los mensajes nuevos aparecen solos */
 vigila(){setInterval(async()=>{if(document.hidden||busy||this.err=='sin'||this.err=='llave')return;await this.pide();if(this.firma()==this.vista||busy)return;this.vista=this.firma();if(modo=='enviado'&&scene==7){if(this.L.length){this.i=0;modo='leer';go(7)}else{HINT[7]();$('#l-voz').textContent=this.aviso().join('. ')}}else if(modo=='todas')this.tiende()},this.err=='red'?6000:45000)},
 firma(){return this.err+this.L.map(x=>x.at+x.n+x.f+x.t).join('|')},
 modo(){modo=this.L.length?'leer':'enviado'},
 ve(i){if(busy)return;this.i=clamp(i,0,this.L.length-1);modo='leer';mece_();go(7)},
 todos(){if(busy)return;modo='todas';go(7)},
 comp:()=>({title:'Palabras que trajo el mar',text:'🍾 *Palabras que trajo el mar*\n\nLos mensajes para Vladimir y Angie llegaron en una botella.\n\n💙 Léelos aquí:',url:location.href.split(/[?#]/)[0]+location.hash}),
 /* la hoja es la misma en la que escribió el invitado, con su firma; si el mensaje es largo, la letra se ajusta para que se vea completo */
 carta(){const x=this.L[this.i],T=$('#m-t'),F=$('#m-f');if(!x)return;$('#m1').hidden=false;T.value=x.t;F.value=x.f;for(const e of [T,F]){e.readOnly=true;e.tabIndex=-1;e.onfocus=()=>e.blur()}T.setAttribute('aria-label','Mensaje de '+x.f);for(let k=1;k>.55;k-=.05){T.style.setProperty('--l',k);if(T.scrollHeight<=T.clientHeight+2)break}T.scrollTop=0;F.style.fontSize='';for(let k=25;F.scrollWidth>F.clientWidth+1&&k>12;k-=1)F.style.fontSize=`calc(var(--u)*${k})`;
  const n=this.L.length;$('#l-sig').hidden=this.i>=n-1;$('#l-ant').hidden=this.i<1},
 escena(){const t=modo=='todas';this.vista=this.firma();$('#m1').hidden=modo!='abierta';$('#m2').hidden=true;$('#f7b').hidden=true;if(t)$('#bot').hidden=true;$('#todos').hidden=!t;document.body.classList.toggle('tendidos',t);if(t)this.tiende();else{viaja_(false);for(const c of beds)c.ro.disconnect();beds.length=0;$('#hojas').replaceChildren()}$('#l-voz').textContent=modo=='enviado'?this.aviso().join('. '):''},
 aviso(){return this.err=='sin'?['Aquí llegan los mensajes','Pidan el enlace a Vladimir y Angie']:this.err=='llave'?['Este enlace ya no sirve','Pidan el nuevo a Vladimir y Angie']:this.err?['El mar está lejos','No hay señal, se intenta otra vez']:['Todavía no llega ninguna','Los mensajes aparecerán aquí solos']},
 arena(y){const c=document.createElement('canvas').getContext('2d');c.font='700 100px KalamSand';const T=(t,m,yy,w=336)=>[t,Math.min(m,w/c.measureText(t).width*100),yy],x=this.L[this.i],V=(id,L)=>etch(id,L);
  if(modo=='enviado'){V('#e-bot',[]);const [a,b]=this.aviso();V('#e-va',[T(a,44,104),T(b,25,152)])}else{V('#e-va',[]);V('#e-bot',modo=='todas'?[T('Palabras que trajo el mar',38,y?66:42),T(this.cuantos(),23,y?94:76)]:!x?[]:modo=='leer'?this.i?[T(`Botella ${this.i+1} de ${this.L.length}`,38,y?70:44),T('Tócala para abrirla',24,y?92:76)]:[T('Palabras que trajo el mar',38,y?66:42),T('Toca la botella para abrirla',23,y?92:76)]:[T(x.n,38,y||52)])}bote()},
 /* "Ver todos" es una escena más de la invitación: la misma arena viva con el título hundido, y cada mensaje es una tarjeta con su arena, sus granos y su inclinación (las hojas del panel).
    Si caben en la pantalla, la playa se queda quieta, con sus conchas; si no, la playa entera viaja con la lista */
 tiende(){for(const c of beds){c.ro.disconnect();if(c.tex&&bedL?.g)bedL.g.deleteTexture(c.tex)}beds.length=0;const H=$('#hojas'),n=this.L.length,el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
  $('#l-n').textContent=this.cuantos();const k=Math.min(n,Math.max(1,Math.min(3,Math.floor((VW/U-30)/352)))),C=Array.from({length:k},()=>[el('div','col'),0]);H.replaceChildren(...C.map(c=>c[0]));
  this.L.forEach((x,i)=>{const b=el('button','hoja');b.type='button';b.setAttribute('aria-label',`Mensaje de ${x.f}. Abrir en su botella`);if(x.f!=x.n)b.append(el('span','de',x.n));b.append(el('span','tx',x.t),el('span','fi',x.f));b.onclick=()=>this.ve(i);
   /* va a la columna más corta */const c=C.reduce((a,b)=>b[1]<a[1]-40?b:a);c[0].append(b);c[1]+=170+29*Math.ceil(x.t.length/30);bedAdd(b,i,(vn(i*3.7,2)*2.2-1.1)*Math.PI/180)});this.mide();if(busy)moja($$('#hojas .leaf'));
  /* el dibujo de la arena de las hojas se prepara una sola vez, la primera que hace falta */
  if(!calm&&sea.ok&&!bedL&&!this.hace)this.hace=bedInit(sea.imgs).then(()=>beds.forEach(bedFit)).catch(e=>{console.warn(e);bedL=null});/* con calma, cuando ya todo está quieto */clearTimeout(this.ti);this.ti=setTimeout(()=>modo=='todas'&&this.imprenta(),3500)},
 cuantos(){const n=this.L.length,F=new Set(this.L.map(x=>x.n)).size;return n?`${n==1?'1 mensaje':n+' mensajes'} de ${F==1?'una familia':F+' familias y amigos'}`:''},
 /* deja la lista entre el título y la barra del navegador, y decide si la playa tiene que viajar */
 mide(){const T=$('#todos'),I=$('#t-in');if(T.hidden)return;I.style.paddingTop=((HU-780)/2+(OY?212:190))*U+'px';I.style.paddingBottom=Math.max(20*U,VH-((BOT-390)*U+VH/2)+(VJ?56:20)*U)+'px';I.style.minHeight='';const larga=I.scrollHeight>VH+2;viaja_(larga);if(larga)I.style.minHeight=VH+2+'px';pageH=I.offsetHeight/U;anchored=false;beds.forEach(bedFit)},
 /* lo que se imprime: hojas tamaño carta con la orilla de la playa, el título escrito en la arena y las mismas tarjetas de papel. Se arma aparte y ya queda listo */
 imprenta(){let P=$('#impreso');if(!P){P=document.createElement('section');P.id='impreso';P.setAttribute('aria-hidden','true');document.body.append(P)}if(P.k===this.firma())return P.listo;P.k=this.firma();const L=this.L,n=L.length,ob=$$('#props .prop').map(e=>e.src),uno=n<3,H=[];P.replaceChildren();P.className=uno?'pocos':'';
  const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e},im=(s,c)=>{const e=el('img',c);e.src=s;e.alt='';return e},hoja=()=>{const h=el('div','hp'),i=!H.length,C=el('div','cols');h.append(im(i?'ORILLAIMP':'ORILLA2IMP','mar'+(i?' uno':'')));if(i)h.append(el('p','tit',this.cuantos()));
    const c=(uno?[0]:[0,1]).map(()=>{const c=el('div','c');C.append(c);return c});h.append(C,el('p','pie','Vladimir & Angie · 13 de marzo de 2027'));P.append(h);H.push(h);return h.c=c,h.C=C,h};
  let h=hoja();L.forEach((x,i)=>{const b=el('div','ph');b.append(el('i'));if(x.f!=x.n)b.append(el('span','de',x.n));b.append(el('span','tx',x.t),el('span','fi',x.f));if(i%3==(uno?0:1))b.append(im(ob[(i/3|0)%3],'ob o'+(i/3|0)%3));
   const alto=c=>c.lastChild?c.lastChild.offsetTop+c.lastChild.offsetHeight:0,pon=()=>{const c=h.c.reduce((a,b)=>alto(b)<alto(a)-24?b:a);c.append(b);return alto(c)<=h.C.clientHeight||c.children.length<2&&h.c.every(o=>o==c||!o.children.length)};if(!pon()){b.remove();h=hoja();pon()}});
  H.forEach((h,i)=>{if(H.length>1)h.append(el('p','num',`${i+1} de ${H.length}`))});return P.listo=Promise.all([...P.querySelectorAll('img')].map(i=>i.decode().catch(()=>{})))}};
/* la playa de "Ver todos" pasa a vivir dentro de la lista: arena, mar y tarjetas se desplazan como una sola pieza, sin que una vaya detrás de la otra */
function viaja_(on){if(VJ==on)return;VJ=on;const T=$('#todos'),I=$('#t-in');T.classList.toggle('rueda',on);document.body.classList.toggle('viaja',on);rolled=0;groundY=0;anchored=false;anchorN=0;damp=0;
 for(const id of ['#ground','#sea']){const e=$(id);if(on){if(!e.lugar)e.before(e.lugar=document.createComment(id));I.prepend(e)}else{e.lugar.after(e);e.style.top=''}}
 T.scrollTop=0;ground.size();ground.from=0;ground.part=0;odd=0;stain(0,1e4);sea.all=true;moved=true}
/* si la lista está bajada, el mar entra desde el borde de la pantalla y no desde el comienzo de la playa */
function mece_(){if(!VJ)return;const e=$('#sea'),y=$('#todos').scrollTop;if(!y)return;e.style.top=y+'px';if(!calm)e.animate([{transform:`translateY(${-Math.min(y,VH)}px)`},{transform:'none'}],{duration:700,easing:'ease-out'})}
{const T=document.createElement('section');T.id='todos';T.hidden=true;T.setAttribute('aria-label','Todos los mensajes');T.innerHTML='<div id="t-in"><h1 class="sr">Palabras que trajo el mar</h1><p id="l-n" class="sr"></p><div id="hojas"></div><div class="fin"><button class="btn sm" id="l-bot" type="button">Abrir las botellas</button><button class="link" id="l-imp" type="button">Guardar o imprimir</button></div></div>';document.body.append(T);
 const v=document.createElement('p');v.id='l-voz';v.className='sr';v.setAttribute('role','status');document.body.append(v);
 $('#f7c').className='pair';$('#f7c').innerHTML='<button class="link" id="l-ant" type="button">Anterior</button><button class="btn sm" id="l-sig" type="button">Siguiente</button><button class="link" id="l-todos" type="button">Ver todos</button><button id="dejar7" type="button" hidden></button>';
 $('#l-sig').onclick=()=>LIBRO.ve(LIBRO.i+1);$('#l-ant').onclick=()=>LIBRO.ve(LIBRO.i-1);$('#l-todos').onclick=()=>LIBRO.todos();$('#l-bot').onclick=()=>LIBRO.ve(0);$('#l-imp').onclick=async()=>{await cap(LIBRO.imprenta(),4000);print()}}

