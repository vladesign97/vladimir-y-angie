const ROLE='invitacion',SRC=ROLE=='panel';
/* VJ: la playa viaja con la página (el panel, y la lista de mensajes del libro cuando no cabe en la pantalla) */
let VJ=SRC;const sY=()=>SRC?scrollY:VJ?$('#todos').scrollTop:0;
const WEDDING=Date.UTC(2027,2,13,22,30);               // 13 de marzo de 2027, 4:30 p. m. en Nicaragua (UTC-6)
const LIMITE=Date.UTC(2027,1,7,6),CIERRE='6 de febrero';     // último día para responder: 6 de febrero, medianoche de Nicaragua
/* la hora buena es la del servidor: un teléfono con el reloj mal puesto no adelanta la boda ni cierra la lista antes de tiempo */
const shut=()=>NOW()>LIMITE;let skew=window.PRUEBA?.ahora?window.PRUEBA.ahora-Date.now():0;const NOW=()=>Date.now()+skew,DIA=t=>Math.floor((t/36e5-6)/24);
const after=()=>NOW()>WEDDING+8*36e5,today=()=>!after()&&(DIA(NOW())==DIA(WEDDING)||NOW()>=WEDDING),stage_=()=>[after(),today(),shut()].join();
const PHONE='50577128605';
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],wait=ms=>new Promise(r=>setTimeout(r,calm?0:ms));
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),sm=(a,b,x)=>{x=clamp((x-a)/(b-a));return x*x*(3-2*x)};
let U=1,VW=0,VH=0,OY=0,BOT=780,scene=1,busy=true;
let nvDraw=null,tide=null,padT=0;const measure=()=>{if(!SRC){PANTALLA.own=true;PANTALLA.fit();({w:VW,h:VH,u:U,top:OY}=PANTALLA);BOT=(PANTALLA.bot-VH/2)/U+390;return}VW=innerWidth;const sw_=Math.min(screen.width,screen.height);VH=matchMedia('(pointer:coarse)').matches&&VW<=sw_+1?PANTALLA.size():innerHeight;OY=0;U=Math.min(VW/390,1.25)};
/* nada del arranque espera para siempre: si algo no llega a tiempo se sigue sin ello */
const cap=(p,ms,alt)=>Promise.race([Promise.resolve(p),new Promise((k,no)=>setTimeout(()=>{try{k(typeof alt=='function'?alt():alt)}catch(e){no(e)}},ms))]);
const anim=(el,k,o)=>el.animate(k,{fill:'forwards',easing:'cubic-bezier(.45,.05,.25,1)',...o,duration:calm?1:o.duration,delay:calm?0:o.delay||0}).finished.catch(()=>{});
const h2=(x,y)=>{const s=Math.sin(x*127.1+y*311.7)*43758.5453;return s-Math.floor(s)};
const vn=(x,y)=>{const i=Math.floor(x),j=Math.floor(y),f=x-i,g=y-j,u=f*f*(3-2*f),v=g*g*(3-2*g);return (h2(i,j)*(1-u)+h2(i+1,j)*u)*(1-v)+(h2(i,j+1)*(1-u)+h2(i+1,j+1)*u)*v};

/* ---------- invitado ---------- */
/* los novios abren así una invitación desde el panel: se ve igual, pero nada de lo que toquen cuenta como respuesta */
const VER=/[?&]ver\b/.test(location.search),PASE=/[?&]ver=([0-9a-f]{24})\b/.exec(location.search)?.[1];
/* cada teléfono lleva una clave al azar: la primera vez que toca su invitación queda registrado, y en cualquier otro el mismo enlace abre la pública.
   Las señas (modelo e idioma) reconocen al mismo aparato cuando la clave es otra: un enlace abierto desde WhatsApp, otro navegador, una ventana privada o la app instalada no comparten memoria, y Safari la borra tras unos días. Un teléfono con el panel abierto es de los novios y nunca se registra */
const TEL=(()=>{const nueva=()=>[...crypto.getRandomValues(new Uint8Array(24))].map(b=>(b%36).toString(36)).join('');try{let t=localStorage.getItem('va-tel');if(!/^[a-z0-9]{24}$/.test(t||''))localStorage.setItem('va-tel',t=nueva());return t}catch(e){return nueva()}})();
const SENAS=(()=>{const n=navigator;if(!/iPhone|iPad|Android/.test(n.userAgent)&&(!/Macintosh/.test(n.userAgent)||/Chrome|Firefox/.test(n.userAgent)))return'';const v=[Math.min(screen.width,screen.height),Math.max(screen.width,screen.height),devicePixelRatio,n.platform,n.language,n.maxTouchPoints,n.hardwareConcurrency].join();let a=5381,b=52711;for(const c of v){a=Math.imul(a,33)^c.charCodeAt();b=Math.imul(b,31)^c.charCodeAt()}return's'+(a>>>0).toString(36)+(b>>>0).toString(36)+'0000'})();
const yo_=o=>{if(ROLE=='panel'||!o.id&&o.a!='corta')return o;let k=o.k;try{k=k||localStorage.getItem('va-panel')}catch(e){}return{...o,tel:TEL,...(SENAS?{s_:SENAS}:{}),...(k?{k}:{}),...(PASE?{p:PASE}:{}),...(VER?{ver:1}:{})}};
let ajeno=false;try{ajeno=!!sessionStorage.getItem('va-aj');sessionStorage.removeItem('va-aj')}catch(e){}
/* el enlace personal se usa y desaparece de la barra de direcciones: si alguien comparte la página desde el navegador, comparte la pública.
   La invitación queda guardada en esta misma pestaña (recargar o volver atrás la conserva) y en el teléfono, para poder regresar a ella */
const INAPP=/FBAN|FBAV|Instagram|Line\/|TikTok|musical_ly|Snapchat|; wv\)/.test(navigator.userAgent),MIA={get:()=>{try{const h=localStorage.getItem('va-mia');return h&&!decodeInvite(h)?.bad?h:null}catch(e){return null}},set:h=>{try{localStorage.setItem('va-mia',h)}catch(e){}},del:h=>{try{if(localStorage.getItem('va-mia')==h)localStorage.removeItem('va-mia')}catch(e){}}};
const back_=()=>{try{return decodeInvite(history.state?.inv||'')}catch(e){return null}},hide_=()=>{if(!inv||inv.bad||VER||ROLE=='panel')return;MIA.set(inv.hash);if(!INAPP&&location.hash)try{history.replaceState({inv:inv.hash},'',location.pathname+location.search)}catch(e){}};
/* un enlace corto se resuelve por dentro antes de empezar y la dirección se queda corta: si este teléfono ya lo abrió, al instante; si no, mientras el agua cubre la pantalla */
/* el enlace largo lleva el nombre dentro: si este teléfono no lo conoce, también se pregunta antes de mostrar nada */
const conoce=h=>{try{return MIA.get()==h||localStorage.getItem('va-c:'+cortoDe(h))==h}catch(e){return false}};const larga=decodeInvite(location.hash);
let corto=ROLE!='panel'&&(esCorto(location.hash)||larga&&!larga.bad&&!conoce(larga.hash)&&cortoDe(larga.hash))||null;let previo='';if(corto)try{const id=localStorage.getItem('va-c:'+corto);if(id&&!decodeInvite(id)?.bad){previo=id;corto=null}}catch(e){}
let inv=(corto?null:larga)||(previo?decodeInvite(previo):null)||(corto?null:back_()||/* en el teléfono de un invitado, la dirección sin enlace también abre la suya: la barra nunca muestra el enlace personal, y al volver por el historial, otra pestaña o el enlace que compartió salía la pública. `?publica` la pide a propósito (panel) */(ROLE=='invitacion'&&!/[?&]publica\b/.test(location.search)&&MIA.get()?decodeInvite(MIA.get()):null)),G=inv&&!inv.bad?inv:null,plural=false,dead=false,done=null,coming=[],asked=0,pub=!inv,edit=false,other=false,place=null;
/* la hoja dice de quién es el enlace corto; sin señal se insiste, y si nadie contesta la tarjeta ofrece probar otra vez */
const limpia_=()=>{try{history.replaceState(null,'',location.pathname)}catch(e){}};
let sinRed=false;const abreCorto=!corto?null:(async()=>{await 0;const c=corto;let r;for(let i=0;i<5&&!r;i++)try{r=await api({a:'corta',c},12000)}catch(e){await new Promise(k=>setTimeout(k,900*(i+1)))}if(r?.publica){corto=null;ajeno=true;pub=true;limpia_();if(up_ok)dress();return}const v=r?.id&&decodeInvite(r.id);pub=false;if(v&&!v.bad){if(!VER)try{localStorage.setItem('va-c:'+c,r.id)}catch(e){}inv=v;G={...v,name:r.name||v.name,seats:r.seats||v.seats};hide_();done=recall();where();take(r)}else{sinRed=!r;dead=!!r;inv={bad:true};G=null}corto=null;/* llegó tarde, con la página ya abierta */if(up_ok){dress();if(!G)closed()}})();
/* el navegador recuerda la respuesta: al volver al enlace se ve el agradecimiento, no el formulario */
const MEM=()=>'va-r:'+G.hash,recall=()=>{try{const v=!VER&&G&&localStorage.getItem(MEM());return v=='si'||v=='no'?v:null}catch(e){return null}},remember=v=>{if(!VER)try{v?localStorage.setItem(MEM(),v):localStorage.removeItem(MEM())}catch(e){}};done=recall();
/* el lugar no viene en la página: lo entrega la hoja de los novios solo a un enlace vigente, y el navegador lo guarda para abrirlo sin conexión */
const HERE=()=>'va-l:'+G.hash,where=()=>{try{place=G&&JSON.parse(localStorage.getItem(HERE()))||null}catch(e){place=null}};where();hide_();
/* la hoja privada de los novios: guarda las respuestas y dice qué enlaces siguen vigentes */
const API='APIURL';
async function api(o,ms=15000){o=yo_(o);if(window.MOCKAPI)return MOCKAPI(o);const c=new AbortController,t=setTimeout(()=>c.abort(),ms);try{const r=await(await fetch(API,{method:'POST',body:JSON.stringify(o),signal:c.signal})).json();if(!r||r.error)throw Error(r?.error||'red');return r}finally{clearTimeout(t)}}
/* el enlace ya trae nombre y lugares, así que la invitación abre al instante; lo último que guardaron los novios llega enseguida */
async function sync(){if(corto||!G||sending||VER&&asked)return;const id=G.hash,q=asked;let r;for(let i=0;i<4&&!r;i++)try{r=await api({a:'inv',id})}catch(e){await new Promise(ok=>setTimeout(ok,2500*(i+1)))}if(r&&G?.hash===id&&q===asked)take(r);else if(!r&&G?.hash===id){missed=true;spot_()}}
let missed=false,regalo=null,fotos=0,fotosM='',boda=0,mesa=[];
/* mientras la escena de asistencia está abierta, lo que responda otra persona de la familia aparece aquí en segundos */
let peeking=false;/* la pública no tiene respuesta que mirar, pero sí las fotos del panel: las pide al abrir y cada minuto */let pub9=0;async function peek(){if(!G&&ROLE=='invitacion'&&up_ok&&!busy&&scene<4&&!document.hidden&&Date.now()>pub9){pub9=Date.now()+6e4;playa_()}if(!G||peeking||sending||edit||busy||![3,4,5,9].includes(scene)||document.hidden||calmNet>Date.now())return;peeking=true;const id=G.hash,q=asked;try{const r=await api({a:'inv',id});if(G?.hash===id&&VER)llegan_(r);else if(G?.hash===id&&q===asked&&!edit)take(r)}catch(e){calmNet=Date.now()+3e4}peeking=false}
let calmNet=0;setInterval(()=>peek(),7000);
/* los datos para una transferencia no viven en la página, que es pública: los entrega la hoja, y solo a quien ya confirmó */
/* hay lugar para este teléfono: se registra con el primer toque, no al cargar, para que una vista previa no gaste el lugar */
let toca_=false;const anota_=()=>{if(toca_||VER)return;toca_=true;addEventListener('pointerdown',async()=>{const id=G?.hash;if(!id)return toca_=false;let r;for(let i=0;i<4&&!r;i++)try{r=await api({a:'inv',id,reg:1})}catch(e){await new Promise(k=>setTimeout(k,2500*(i+1)))}toca_=false;if(r&&G?.hash==id&&!sending&&!edit)take(r)},{once:true,capture:true})};
/* este enlace ya es de otro teléfono: se olvida aquí lo guardado y se abre la invitación pública */
function fuera_(){const h=G.hash;remember(null);MIA.del(h);try{localStorage.removeItem(HERE());localStorage.removeItem('va-c:'+cortoDe(h));sessionStorage.setItem('va-aj',1)}catch(e){}limpia_();location.reload()}
/* las fotos que los novios suben o quitan llegan solas, también con la invitación abierta y en la vista previa */
function llegan_(r){/* la marca cambia aunque se quite una foto y se suba otra */if('fotos' in r&&(r.fotos!==fotos||(r.fm||'')!==fotosM)){fotos=r.fotos;fotosM=r.fm||'';setTimeout(playa_)}if('boda' in r&&r.boda!==boda){boda=r.boda;setTimeout(foot5);if(scene==9)album9()}}
function take(r){if(r.publica)return G&&fuera_();if(r.libre)anota_();llegan_(r);if('regalo' in r){regalo=r.regalo;mesa=r.mesa||[];if(done)cariño()}if(r.gone){remember(null);MIA.del(G.hash);try{localStorage.removeItem(HERE())}catch(e){}place=null;dead=true;G=null;setup();if(!busy)closed();return}
 if(r.lugar){place=r.lugar;missed=false;try{localStorage.setItem(HERE(),JSON.stringify(place))}catch(e){}spot_()}
 const st=r.status=='pendiente'?null:r.status,same=r.name===G.name&&r.seats===G.seats&&st===done&&(!st||G.count==null||r.count===G.count);if(edit)return;
 if(same){const n=G.count;Object.assign(G,{count:r.count,v:r.v});if(n==null&&done)thanks();return}
 G={...G,name:r.name,seats:r.seats,count:r.count,v:r.v};done=st;remember(st);other=!!st&&G.seats>1&&scene==5&&!busy;dress();if(busy)return;if(scene==5){HINT[5]();foot5();$('#f5').classList.add('show')}else if(done&&(scene==1||scene==7&&lee=='plazo'&&modo!='escribir'))llega()}
/* escribe el lugar donde haga falta */
function spot_(){const P=G&&place;$$('.where').forEach(e=>e.textContent=P?P.n:'');$$('.town').forEach(e=>e.textContent=P?P.t:pub?'El lugar va en la invitación personal de cada invitado.':G&&missed?'El lugar aparecerá al recuperar la conexión.':'');for(const e of $$('.lugar,.lugar-b')){e.hidden=!P||(!P.m||after())&&e.matches('.lugar-b');P?.m?e.href=P.m:e.removeAttribute('href')}}

/* ---------- playa: arena con memoria (humedad, espuma y trazos) + mar ---------- */
const NOISE=`float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
vec3 rel(vec3 c,float l,vec3 a,vec3 b){return l>0.?c+l*a:max(c+l*b,c*.46);}
uniform sampler2D Z;float n(vec2 p){vec2 i=floor(p),f=p-i;return textureLod(Z,(i+f*f*(3.-2.*f)+.5)/256.,0.).r;}`,LUZGL='uniform float T;'+MARGL;
/* el ruido de los sombreadores vive en una textura de 256 × 256: se lee una vez en lugar de calcular cuatro valores por punto */
let NZ=null;const noiseTex=()=>{if(!NZ){NZ=new Uint8Array(65536);const f=x=>x-Math.floor(x);for(let y=0;y<256;y++)for(let x=0;x<256;x++){let a=f(x*123.34),b=f(y*456.21);const d=a*(a+45.32)+b*(b+45.32);NZ[y*256+x]=f((a+d)*(b+d))*255}}return NZ};
const SANDFN=`uniform vec3 LU;uniform vec2 R,O,HW;uniform float K;uniform vec4 CV;uniform sampler2D S,W,F,G;
/* la foto de arena conserva su escala real; en pantallas anchas se repite sin que se note */
vec3 beach(vec2 p){vec2 c=(p-HW*.5)/vec2(390.,693.)*CV.z+.5;if(CV.w<.5)return texture(S,c).rgb;
 vec2 dx=dFdx(c),dy=dFdy(c);float k=(n(p*.0052+3.)*.7+n(p*.013+8.)*.3)*9.,i=floor(k),f=k-i;
 vec2 oa=sin(vec2(3.1,7.3)*i+1.)*.43,ob=sin(vec2(3.1,7.3)*(i+1.)+1.)*.43;vec3 a=textureGrad(S,c+oa,dx,dy).rgb,b=textureGrad(S,c+ob,dx,dy).rgb;
 a*=mix(vec3(1),textureLod(S,vec2(.5),9.).rgb/textureLod(S,c+oa,6.5).rgb,.8);b*=mix(vec3(1),textureLod(S,vec2(.5),9.).rgb/textureLod(S,c+ob,6.5).rgb,.8);
 return mix(a,b,smoothstep(.25,.75,f-.35*dot(a-b,vec3(.333))));}
float foam(vec2 u,float x){float a=texture(F,u).r;if(CV.w<.5)return a;return mix(a,texture(F,vec2(1.71-u.x,u.y)).r,smoothstep(.36,.64,n(vec2(x*.0065,3.))));}
vec2 dW=vec2(0.);
vec3 sand(vec2 p){vec2 q=p/HW;vec3 b=beach(p);{float g1=texture(G,p/166.7).r-.5,g2=texture(G,mat2(.8,.6,-.6,.8)*p/75.3+.3).r-.5;b*=1.+(g1*.55+g2*.30)*mix(.62,1.,CV.w)*(.7+.6*n(p*.03));}
 vec2 g=texture(W,q+(dW+(vec2(n(p*.05),n(p*.05+9.))-.5)*7.)/HW).rg;float w=g.r;
 float patch_=n(p*.021+4.)*.6+n(p*.06)*.4, grain=h(floor(p*1.7))*.5+n(p*.85)*.5;
 float s=smoothstep(.05,.98,w+(patch_-.5)*.34*(1.-w)*smoothstep(0.,.25,w)+(grain-.5)*.16*(1.-w)*smoothstep(0.,.12,w));
 float lum=dot(b,vec3(.333));
 vec3 wetc=b*mix(vec3(.735,.70,.665),vec3(.60,.565,.53),smoothstep(.45,1.,w));wetc=mix(wetc,wetc*(lum+.42),.5);
 b=mix(b,wetc,s);
 /* material: la luz de la propia foto da el relieve de cada grano. Seca es mate y áspera; mojada, el agua llena los huecos, se alisa y refleja el cielo y el sol */
 {float um=1.-w;vec2 dl=vec2(dFdx(lum),-dFdy(lum))*K*(CV.w<.5?1.:1.1);dl=dl/(1.+3.*length(dl));vec2 rz=vec2(n(p*.055+T*.05),n(p*.055+vec2(9.,-T*.04)))-.5;vec3 N=normalize(vec3(-dl*mix(1.5,.55,s)-rz*mix(.10,.26,s),1.)),V=vec3(0.,.3714,.9285),L=SOL,H=normalize(L+V);
  float nh=clamp(dot(N,H),0.,1.),nl=dot(N,L);b*=1.+(nl-SOL.z)*mix(.34,.20,s);b+=vec3(1.,.93,.80)*pow(nh,mix(9.,44.,s))*mix(.018,.20,s*s)*b;
  float es=smoothstep(.50,1.,w)*(.35+.65*n(vec2(p.x*.010,p.y*.045)+T*.03)),F=.10+1.5*pow(1.-clamp(dot(N,V),0.,1.),1.5);vec3 r=reflect(-V,N);b=mix(b,cielo(r)*vec3(.92,.97,1.),clamp(es*F,0.,.34));
  /* cuarzo: algún grano seco devuelve el sol; mojados, muchos más, y se apagan según se secan */
  vec2 gi=floor(p*1.35);float gh_=h(gi+3.),tw=.5+.5*sin(T*(1.2+2.*gh_)+gh_*40.);b+=(smoothstep(.70,1.,w)*step(.986,gh_)*tw*tw*.40+step(.9972,gh_)*tw*tw*tw*.42*um)*vec3(1.,.96,.84);}
 vec2 lp=vec2(p.x*.91+p.y*.41,p.y*.91-p.x*.41)+(vec2(n(p*.009),n(p*.009+5.))-.5)*30.;float lace=texture(F,vec2(lp.x/520.+.13,.12+.62*abs(fract(lp.y/760.+.31)*2.-1.))).r;
 float fo=smoothstep(1.04-g.g*.62,1.30-g.g*.62,lace+.10*grain)*smoothstep(.04,.5,g.g)*smoothstep(.30,.68,n(p*.016+T*.02)+g.g*.22);
 return mix(b,vec3(.97,.985,.99),fo*.72);}`;
const FS_GROUND=`#version 300 es
precision highp float;precision highp sampler2D;out vec4 o;${NOISE}${LUZGL}${SANDFN}uniform sampler2D M,L;uniform vec4 MR,LR,SR;uniform float SP;
/* letras: L.r = relieve nítido, L.g = el mismo ya gastado por el agua. "vida" decide cuánto queda de cada una */
float lh(vec2 p,float v){vec2 q=(p-LR.xy)/LR.zw;if(q.x<=0.||q.y<=0.||q.x>=1.||q.y>=1.)return 0.;vec2 t=(texture(L,q).rg*255.-128.)/106.;return mix(t.g,t.r,v*v)*v;}
/* relieve: M.r = altura de la arena, M.g = cuánto se removió. La luz llega desde arriba a la izquierda */
float hh(vec2 p){return texture(M,(p-MR.xy)/MR.zw).r;}
void main(){vec2 p=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y)/K+O;vec3 c=sand(p);
 {vec2 wq=(p+(vec2(n(p*.045),n(p*.045+9.))-.5)*11.)/HW;vec4 wt=texture(W,wq);float v=clamp(wt.b+(n(p*.10)-.5)*wt.b*(1.-wt.b)*2.4,0.,1.);vec2 z=p-LR.xy;if(z.x>SR.x&&z.y>SR.y&&z.x<SR.z&&z.y<SR.w)v*=SP;
  if(v>.02){vec2 q=p-vec2(0.,(1.-v)*9.);
   /* lo escrito es arena: solo se deshace en los puntos que un objeto removió de verdad (M.g), con el borde desgranado. Nada se mueve antes de que lo toquen */
   float mv=texture(M,(p-MR.xy)/MR.zw).g;v*=1.-smoothstep(.16,.62,mv+(h(floor(p*1.6))-.5)*.22*smoothstep(.02,.2,mv));
   float a=lh(q,v),gx=lh(q+vec2(1.,0.),v)-lh(q-vec2(1.,0.),v),gy=lh(q+vec2(0.,1.),v)-lh(q-vec2(0.,1.),v);
   if(abs(a)+abs(gx)+abs(gy)>.012){float dp=max(-a,0.),dq=max(-lh(q-SD*2.,v),0.),g=dot(vec2(gx,gy),LD)*.74,s=g*(g<0.?1.15:.8)-dp*.40-dp*(1.-min(dq,1.))*.30+(n(p*1.9)-.5)*dp*.34;
    /* de noche la luna entra baja: el surco queda en sombra profunda y el filo contrario se enciende */float nk=smoothstep(.02,.22,LU.b-LU.r);c=s<0.?mix(c,mix(vec3(.26,.18,.10),vec3(.10,.078,.066),nk),min(mix(.80,.88,nk),-s*mix(1.04,1.28,nk))):mix(c,mix(vec3(1.,.976,.925),vec3(1.30,1.20,1.08),nk),min(mix(.70,.90,nk),s*mix(.88,1.35,nk)));c=mix(c,vec3(.70,.84,.94),smoothstep(.70,1.,wt.r)*smoothstep(.45,1.,dp)*.26*(.5+n(vec2(p.x*.05,p.y*.2)+T*.2)));}}}
 vec2 m=texture(M,(p-MR.xy)/MR.zw).rg;float gx=hh(p+vec2(1.1,0.))-hh(p-vec2(1.1,0.)),gy=hh(p+vec2(0.,1.1))-hh(p-vec2(0.,1.1));
 if(m.g+abs(m.r)+abs(gx)+abs(gy)>.012){float gr=smoothstep(0.,.7,m.g),mi=(n(p*1.25)-n(p*1.25+LD))*.62+(h(floor(p*1.6))-.5)*.30;
  float l=dot(vec2(gx,gy),LD)*.43+mi*gr*.55,sh=0.;for(int i=1;i<6;i++){float d=float(i)*1.7;sh=max(sh,hh(p-normalize(SD)*d)-m.r-d*clamp(.645/SK,.36,1.1));}
  c*=1.-.13*smoothstep(0.,4.,-m.r)-.045*gr;c+=l<0.?max(l,-1.)*vec3(.40,.43,.46):min(l,.8)*vec3(.34,.32,.28);c*=1.-.30*smoothstep(0.,1.6,sh);}
 /* sol bajo: la luz rasante marca más las dunas y los granos; con el sol alto se aplanan */{float ra=clamp((LU.r-LU.b)*6.,0.,1.);float y=dot(c,vec3(.33));c*=1.+(y-.56)*.44*ra;}
 o=vec4(rev(c*LU),1.);}`;
/* La forma de las olas y la red de luz del fondo cambian poco de un punto al de al lado: se calculan una vez por cuadro en dos dibujos pequeños
   (uno cada 2,5 unidades) y el mar los lee. Antes se calculaban enteros en cada punto de la pantalla, y eso era lo que ahogaba al teléfono */
const FS_OLA=`#version 300 es
precision highp float;out vec4 o;uniform float T;uniform vec4 WO;${MARGL.slice(0,MARGL.indexOf('/* cielo'))}
void main(){o=vec4(ola(WO.xy+gl_FragCoord.xy*WO.z),1.);}`;
const FS_RED=`#version 300 es
precision highp float;out vec4 o;uniform float T;
float ca(vec2 uv){vec2 p=mod(uv*6.2831,6.2831)-250.,i=p;float c=1.;for(int k=0;k<4;k++){float t=T*.45*(1.-3.5/float(k+1));i=p+vec2(cos(t-i.x)+sin(t+i.y),sin(t-i.y)+cos(t+i.x));c+=1./length(vec2(p.x/(sin(i.x+t)/.005),p.y/(cos(i.y+t)/.005)));}c=1.17-pow(c/4.,1.4);return pow(abs(c),8.);}
void main(){o=vec4(sqrt(min(ca(gl_FragCoord.xy/256.),4.)*.25));}`;
/* MD: 1 = solo la arena que rodea a los objetos (nítida y casi quieta), 2 = solo el agua (se mueve siempre), 0 = las dos juntas */
const FS_SEA=`#version 300 es
#define CAMPO 1
precision highp float;precision highp sampler2D;out vec4 o;${NOISE}${LUZGL}${SANDFN}uniform float MD;uniform sampler2D E,C;uniform vec2 TL;uniform vec4 B;uniform vec2 BO,EM;uniform vec4 SL,Q;uniform float SU,TU,EB,V,WU,DV_,SUE,DP,RF,DL,FO,GO,BU,BV,LI;uniform vec4 QR;uniform sampler2D D;uniform vec4 RP[10],PP[3],PK[3];
uniform sampler2D WV,WC;uniform vec4 WR;
float ca(vec2 uv){float v=texture(WC,uv).r;return v*v*4.;}
float DV;
vec3 olaT(vec2 p){return CAMPO==1?texture(WV,(p-WR.xy)*WR.zw).xyz:ola(p);}
${RED}
vec2 edge(float x){float f=clamp(x/WU,0.,1.)*255.;int i=int(f);return mix(texelFetch(E,ivec2(i,0),0).rg,texelFetch(E,ivec2(min(i+1,255),0),0).rg,smoothstep(0.,1.,fract(f)));}
float cov(vec2 q){vec2 a=smoothstep(vec2(0),vec2(.075),q)*smoothstep(vec2(0),vec2(.075),1.-q);return mix(1.,texture(C,q).r,a.x*a.y);}
float solid(float m,vec2 p){float g=(n(p*2.3)-.5)*.46+(n(p*1.05+7.)-.5)*.30+(n(p*.37)-.5)*.26+(n(p*.12)-.5)*.20;return smoothstep(.42,.58,m+g*smoothstep(0.,.3,m)*smoothstep(1.,.7,m));}
/* la resaca se lleva la arena por canalitos que se cruzan y se juntan, como en la playa: quedan islas alargadas que se deshacen grano a grano, cada una a su tiempo */
float film(float m,vec2 p){if(m>.985)return 1.;vec2 w=p+vec2(n(p*.021)-.5,n(p*.021+13.)-.5)*30.;float a=n(vec2(w.x*.062+w.y*.021,w.y*.020-w.x*.012)),b=n(vec2(w.x*.066-w.y*.024+5.,w.y*.019+w.x*.013+9.)),c=1.-abs(a-b)*2.1,s=n(w*.013+3.)*.30+c*.24+n(vec2(w.x*.21+w.y*.05,w.y*.085))*.15+n(p*.62)*.09+h(floor(p*1.7))*.30;s=clamp((s-.24)/.66,0.,1.);return smoothstep(s-.09,s+.07,m*1.16-.08);}
float psd(vec2 p){vec2 z=p-Q.xy;z=vec2(z.x*QR.x+z.y*QR.y,-z.x*QR.y+z.y*QR.x);vec2 k=abs(z)-Q.zw;return length(max(k,0.))+min(max(k.x,k.y),0.);}
/* la misma hoja con las esquinas redondeadas, para que su sombra no tenga picos */
float psr(vec2 p){vec2 z=p-Q.xy;z=vec2(z.x*QR.x+z.y*QR.y,-z.x*QR.y+z.y*QR.x);vec2 k=abs(z)-Q.zw+15.;return length(max(k,0.))+min(max(k.x,k.y),0.)-15.;}
/* asiento: la arena llega primero al pie de la hoja y después trepa por el borde; ningún tramo va a la par */
float creep(vec2 p,float sd){if(DV>.999)return 1.;float k=clamp(DV*2.1-1.1*(n(p*.013+QR.z)*.65+n(p*.05+3.)*.35),0.,1.);k=k*k*(3.-2.*k);float f=mix(24.,-34.,k);return smoothstep(f-5.,f+9.,sd)*smoothstep(0.,.35,k);}
/* la arena se come el borde de la hoja: ancho irregular, más abajo que arriba */
float rim_(vec2 p){vec2 z=p-Q.xy+(vec2(n(p*.045+QR.z),n(p*.05+31.))-.5)*9.;z=vec2(z.x*QR.x+z.y*QR.y,-z.x*QR.y+z.y*QR.x);vec2 k=abs(z)-Q.zw+9.;float sd=length(max(k,0.))+min(max(k.x,k.y),0.)-9.;if(sd<-34.||sd>40.)return 0.;
 float low=smoothstep(-.9,1.,z.y/Q.w),w=mix(1.5,21.,smoothstep(.34,.80,n(p*.019+QR.z)*.62+n(p*.058+4.)*.38))*mix(.55,1.25,low);return smoothstep(-w-1.5,w*.10+2.5,sd)*(1.-smoothstep(3.,13.+w,sd));}
/* al mover la hoja, la arena que la cubre se suelta grano a grano y el borde queda limpio; al soltarla, vuelve a treparse de a poco desde afuera */
float li_(vec2 p,float cg){if(LI<.003)return 1.;float g=n(p*.95)*.30+h(floor(p*1.55))*.26+n(p*.075+QR.z)*.44+smoothstep(-26.,0.,cg)*.22;return max(1.-smoothstep(g-.10,g+.10,LI*1.42-.10),smoothstep(-.5,6.,cg));}
void main(){vec2 p=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y)/K+O;vec4 u=vec4(0);/* por debajo de SUE el papel ya se levantó y la arena que lo tapaba se fue, con un frente irregular */DV=DV_;if(SUE>0.)DV*=smoothstep(9.,-9.,p.y-SUE+34.*(n(p*vec2(.045,.02))-.5)+10.*(n(p*.19)-.5));
 vec2 ev=edge(p.x);float en=ev.y,d=ev.x+3.*(n(vec2(p.x*.11,T*.5))-.5)-p.y;
 /* donde el mar ya es hondo no se ve nada de lo que hay debajo: ni se calcula. Con la ola encima eso es casi toda la pantalla */
 float hon=mix(262.,122.,TU);bool ve=d<hon;
 if(MD<1.5){
 /* la película de arena que deja la ola: tapa todo al llegar y se la lleva el agua al irse */
 if(BU>0.&&ve){vec2 wq=(p+(vec2(n(p*.045),n(p*.045+9.))-.5)*11.)/HW,we=vec2(3.,3.)/HW;/* mientras la ola entra, la película solo existe donde el agua ya es honda: bajo la orilla transparente se vería su borde */float bm=texture(W,wq).a*mix(smoothstep(70.,210.,edge(p.x).x-p.y),1.,BV);if(bm>.02){vec2 pd=p+vec2(0.,(1.-bm)*20.);wq+=vec2(0.,(1.-bm)*6.)/HW;float a=film(bm,pd);
  float gx=texture(W,wq+vec2(we.x,0)).a-texture(W,wq-vec2(we.x,0)).a,gy=texture(W,wq+vec2(0,we.y)).a-texture(W,wq-vec2(0,we.y)).a,l=dot(vec2(gx,gy),LD)*1.1*(.7+.6*n(p*.8));vec3 c=sand(pd);c=rel(c,l,vec3(.30,.28,.24),vec3(.40,.42,.44));
  float sh=film(bm,pd-SD*2.)*.30*bm;u=mix(vec4(vec3(.17,.12,.07)*sh,sh),vec4(c,1.),a);}}
 vec2 q0=(p-B.xy)/B.zw;
 if(ve&&V>0.&&q0.x>0.&&q0.y>0.&&q0.x<1.&&q0.y<1.){float m=cov(q0),a=solid(m,p);if(GO>0.){float g=.10+.66*h(floor(p*1.45))+.20*n(p*.33);a=mix(a,smoothstep(g-.10,g+.10,m*1.06),smoothstep(0.,.55,GO));}vec2 e=2.6/B.zw;
  float gx=cov(q0+vec2(e.x,0))-cov(q0-vec2(e.x,0)),gy=cov(q0+vec2(0,e.y))-cov(q0-vec2(0,e.y));
  float rim=smoothstep(1.,.62,m),l=dot(vec2(gx,gy),LD)*1.5*(.75+.5*n(p*.8));float ins=smoothstep(3.,-1.,psd(p));vec3 c=sand(p-vec2(0.,FO*ins));
  vec2 md=(q0-.5)*2.;float mo=smoothstep(1.,.55,length(md*vec2(1.,.98)));c*=1.+mo*.045*(-md.x*.6-md.y);
  c=rel(c,l,vec3(.30,.28,.24),vec3(.42,.44,.46));c*=1.+rim*.05;
  float sh=solid(cov(q0-SD*5./B.zw),p-SD*5.)*.42+cov(q0-SD*11./B.zw)*.16;
  vec4 cu=mix(vec4(vec3(.17,.12,.07)*sh,sh),vec4(c,1.),a)*V*mix(1.,ins,smoothstep(-.12,.12,GO*1.3-.14-(.62*n(p*.045)+.38*h(floor(p*1.4)))));/* la capa termina sin canto: se funde con la playa, que es la misma arena */cu*=smoothstep(0.,1.,min(q0.y,1.-q0.y)*B.w/26.-.75*n(p*.055+3.)*smoothstep(26.,0.,min(q0.y,1.-q0.y)*B.w));u+=cu*(1.-u.a);}
 /* toda la arena que toca una tarjeta o una concha se mueve con ella: el arrastre es total al contacto y se apaga con la distancia, sin cortes */
 vec2 vk=K/R,p_=p;if(EM.x+abs(EM.y)>.001){float es=sin(EM.y),ec=cos(EM.y);vec2 z=p-Q.xy-vec2(0.,EM.x);p_=Q.xy+vec2(z.x*ec+z.y*es,z.y*ec-z.x*es);}vec2 sp=p_;float cg=psd(p_),lf=0.,wc=EM.x+abs(EM.y)>.001?smoothstep(64.,54.,cg):smoothstep(36.,3.,cg);
 if(dot(TL,TL)>1e-7){vec2 o=O+R*.5/K,z=p_-o;float sx=sin(TL.x),cx=cos(TL.x),sy=sin(TL.y),cy=cos(TL.y),P=1./900.;
  float A=cy-z.x*sy*cx*P,Bb=z.x*sx*P,Cc=sy*sx-z.y*sy*cx*P,Dd=cx+z.y*sx*P,de=A*Dd-Bb*Cc;vec2 s=vec2(z.x*Dd-Bb*z.y,A*z.y-Cc*z.x)/de;lf=(s.y*sx-s.x*sy*cx)/14.;sp=s+o;}
 vec2 P0=mix(p,sp,wc);float kk=1.;if(EM.x+abs(EM.y)>.001)dW=p-P0;
 for(int i=0;i<3;i++){vec2 c=PP[i].xy,z=p-c-PP[i].zw;float w=smoothstep(PK[i].z*2.3,PK[i].z*1.15,length(z+PP[i].zw*.5))*(EM.x>.001?smoothstep(2.,20.,cg):1.);if(w>0.){float s=sin(PK[i].x),e=cos(PK[i].x);P0=mix(P0,c+vec2(z.x*e+z.y*s,z.y*e-z.x*s),w);kk*=mix(1.,PK[i].y,w);}}
 float on=smoothstep(.35,.65,texture(D,(P0-O)*vk).g),dq=mix(DP*smoothstep(EB-1.,EB+5.,p.y),DV,smoothstep(40.,30.,cg)),ci=smoothstep(5.,-5.,cg);
 if(dq>.01&&u.a<.99&&d<50.){vec2 z=(P0-Q.xy)/Q.zw;vec4 ww=smoothstep(vec4(.35),vec4(.92),vec4(-z.x,z.x,-z.y,z.y));float sl=dot(ww,SL)/34.*smoothstep(40.,30.,cg);
  vec2 P=P0+.3*vec2(SL.x*ww.x-SL.y*ww.y,SL.z*ww.z-SL.w*ww.w)*smoothstep(0.,-16.,cg),pk=(P-O)*vk;vec4 dm=texture(D,pk);float og=on;
  if(dm.r+og*dm.b>.004){float dry=dq*(1.-smoothstep(0.,40.,d)),hk=kk*mix(1.+.45*min(sl,1.)*n(p*.07),1.-.62*min(sl,1.)*(.55+.9*n(P*.09)),ci),cp=(cg<40.?creep(P,cg):1.)*li_(P0,cg),m=dm.r*dry*hk*cp,a=solid(m,P);vec2 e=2.2*vk;
  float gx=texture(D,pk+vec2(e.x,0)).r-texture(D,pk-vec2(e.x,0)).r,gy=texture(D,pk+vec2(0,e.y)).r-texture(D,pk-vec2(0,e.y)).r,l=dot(vec2(gx,gy),LD)*dry*hk*cp*(.7+.6*n(P*.8));
  vec3 c=sand(P);l*=mix(smoothstep(.45,.85,m),1.,og);c=rel(c,l,vec3(.34,.31,.26),vec3(.42,.44,.46)*mix(.38,1.,og));
  float sh=og*(solid(texture(D,pk-SD*3.8*vk).r*dry*hk*cp,P-SD*3.8)*.27+smoothstep(.12,.8,texture(D,pk-SD*8.*vk).r*dry*hk*cp)*.16);
  vec4 w=vec4(vec3(.17,.12,.07)*sh,sh);
  vec2 gc=floor(P/4.6),gp=(gc+.2+.6*vec2(h(gc),h(gc+17.)))*4.6;float gr=mix(.38,.95,h(gc+31.)),lo=step(1.-dm.b*dry*.42*(1.-.8*min(sl,1.)),h(gc+53.))*og*(1.-ci);
  float gs=lo*smoothstep(gr+.7,gr-.2,length(P-gp-SD*1.1))*.42,ga=lo*smoothstep(gr+.3,gr-.3,length(P-gp));
  w=mix(w,vec4(vec3(.17,.12,.07),1.),gs*(1.-w.a));vec3 gcol=mix(vec3(.62,.50,.36),vec3(.95,.88,.76),h(gc+71.))*(1.12-.35*smoothstep(-gr,gr,P.y-gp.y+P.x-gp.x));
  w=mix(w,vec4(gcol,1.),ga);w=mix(w,vec4(c,1.),a);u+=w*(1.-u.a);}}
 if(DV>.01&&QR.w>0.&&u.a<.99&&d<50.){float m=rim_(P0)*DV*creep(P0,cg)*li_(P0,cg);if(m>.03){float a=solid(m,P0),l=((rim_(P0+vec2(1.6,0.))-rim_(P0-vec2(1.6,0.)))*LD.x+(rim_(P0+vec2(0.,1.6))-rim_(P0-vec2(0.,1.6)))*LD.y)*DV*(.7+.6*n(P0*.8));
  vec3 c=sand(P0);c=rel(c,l,vec3(.36,.33,.28),vec3(.36,.38,.40));float sh=on*solid(rim_(P0-SD*2.8)*DV,P0-SD*2.8)*.24;u+=mix(vec4(vec3(.17,.12,.07)*sh,sh),vec4(c,1.),a)*(1.-u.a);}}
 /* sombra de la hoja: sale de su silueta exacta y de cuánto se levantó en ese punto; cuanto más alta, más lejos y más difusa */
 if(QR.w>0.&&DV>.01&&d<0.&&cg>-14.&&cg<64.&&dot(TL,TL)>1e-7){float up=.5*(lf+sqrt(lf*lf+.03))*DV*smoothstep(64.,26.,cg);vec2 of=SD*(1.6+12.5*up);float bl=5.+24.*up,k=smoothstep(bl,-bl*1.3,psr(p_-of))*smoothstep(-1.6,1.6,psr(sp))*.34*(1.-exp(-2.6*max(up-.087*DV,0.)));u=vec4(u.rgb*(1.-k)+vec3(.15,.10,.06)*k,u.a*(1.-k)+k);}
 if(DL>0.){float k=DL*(smoothstep(.40,.74,n(p*.0062+vec2(T*.022,2.))*.7+n(p*.015-vec2(T*.03,0.))*.3));u=vec4(u.rgb*(1.-k)+vec3(.09,.06,.04)*k,u.a*(1.-k)+k);}
 }if(MD<.5||MD>1.5){
 dW=vec2(0.);vec2 rn=vec2(0);float rl=0.;if(d>-6.)for(int i=0;i<10;i++){vec4 z=RP[i];if(z.w<=0.||z.z>2.8)continue;vec2 v=p-z.xy;float L=length(v)+.001,ph=L-z.z*58.,g=exp(-ph*ph/190.)*z.w*exp(-z.z*1.35);rn+=v/L*sin(ph*.30)*g;rl+=cos(ph*.30)*g*dot(v/L,normalize(-SD));}
 if(d>-34.){vec2 q=vec2(n(p*.018+T*.12),n(p*.018+7.-T*.1))-.5+(vec2(n(p*.055+T*.34),n(p*.055+3.-T*.31))-.5)*.30+rn*.55;
 vec3 wv=olaT(p+q*26.);vec2 vg=vaga(p);wv.yz+=rn*.32;float cz=d>0.?min(red(p+q*34.-wv.yz*20.,vg),1.4)*smoothstep(8.,110.,d):0.;vec3 c=mar(p,d,wv,cz);c+=rl*vec3(.30,.27,.22);float gt=n(p*.42+vec2(T*.9,-T*.7))*n(p*.37-vec2(T*.8,T*.5));c+=smoothstep(.62,.80,gt)*smoothstep(26.,120.,d)*vec3(.34,.32,.28)*(.5+smoothstep(4.,7.,wv.x));
 float a=smoothstep(-1.,7.,d)*mix(mix(.15,.30,en),.985,smoothstep(0.,mix(mix(250.,205.,en),66.+44.*n(vec2(p.x*.017,T*.4)),TU),d));a+=.015*smoothstep(hon-22.,hon-2.,d);/* rompiente: frente blanco y espeso, de ancho irregular, que esconde lo que hay debajo */float ro=TU*smoothstep(2.,18.,d)*(1.-smoothstep(30.,58.+70.*n(vec2(p.x*.012+5.,T*.35)),d));if(ro>.01){float e1=texture(F,vec2((p.x+q.x*30.)/300.+.13,abs(fract((d+q.y*30.)/520.+.1)*2.-1.))).r,e2=n(p*.11+q*9.+vec2(0.,T*1.6))*.6+n(p*.31-vec2(0.,T*2.1))*.4;ro*=smoothstep(.22,.74,e1*.55+e2*.72);}
 vec2 fu=vec2((p.x+q.x*20.)/430.,.925-(d+q.y*13.)/250.);float f1=0.,lip=0.,cr=0.,ct=0.,fl=0.,fs=0.;if(d<340.){f1=foam(fu,p.x)*smoothstep(.0,.16,fu.y)*step(fu.y,.995)*mix(mix(.46,.80,smoothstep(10.,120.,d)),1.,en);
 lip=smoothstep(-1.5,1.5,d)*smoothstep(7.,2.,d)*(.45+.55*n(vec2(p.x*.2,T*.6)))*mix(.35,1.,en);
 float bd=d-BO.x-26.*(n(vec2(p.x*.013,T*.18+3.))-.5)-9.*(n(vec2(p.x*.05,T*.3))-.5);cr=(bd<0.?exp(-bd*bd/70.):exp(-bd*bd/1500.))*BO.y*(.55+.45*n(vec2(p.x*.02,7.)));
 ct=foam(vec2((p.x+q.x*24.)/390.+.21,.80-bd/260.),p.x+200.);c+=cr*vec3(.10,.07,.04);c-=vec3(.10,.07,.04)*exp(-(bd+20.)*(bd+20.)/220.)*BO.y*.6;
 fl=foam(fu+vec2(-1.5/430.,2.2/250.),p.x);fs=foam(fu+vec2(-2.6/430.,-3.8/250.),p.x)*smoothstep(4.,40.,d);}
 float bx=p.x*.94+p.y*.34+vg.x*1.7,y2=(p.y*.94-p.x*.34-d*.5+q.y*26.+vg.y*1.9)/372.;vec2 g=vec2((bx+q.x*30.+90.*n(p*.004))/560.+.37,.04+.60*abs(fract(y2)*2.-1.));
 float f2=texture(F,g).r*smoothstep(120.,300.,d)*(.16+.5*n(p*.011+3.)+.42*smoothstep(4.6,8.4,wv.x));
 float f=clamp(max(max(max(f1,f2)*1.32-.10,lip*.8),max(cr*smoothstep(.12,.62,ct)*1.05,ro)),0.,1.);
 float s=d<0.?exp(d/5.)*.34+exp(d/15.)*.10:0.;
 f*=clamp(1.-dot(rn,rn)*1.1,.25,1.)*(.90+.16*n(p*.22+vec2(T*.7,-T*.5)));f=min(1.,f+smoothstep(.25,.9,rl)*.35);
 {float b2=texture(F,fu*2.6+vec2(.17,.31)).r;f=clamp(f*(.80+.42*b2)-.05*(1.-b2),0.,1.);}
 vec4 wt=vec4(c*a,a);if(RF>0.&&d<300.){vec3 sb=sand(p+(q*15.+rn*13.-wv.yz*20.)*smoothstep(0.,46.,d));sb*=vec3(.90,.97,1.03)*(1.-.17*fs*(1.-a));sb+=(cz*.34+rl*.16)*vec3(.9,.95,.9)*smoothstep(4.,50.,d);wt=mix(wt,vec4(mix(sb,c,a),1.),RF);}
 vec4 col=mix(vec4(vec3(.19,.14,.09)*s,s),wt,smoothstep(-1.,3.,d));
 /* la ola que entra arranca arena del fondo: detrás del frente va una nube revuelta, con granos que giran y se quedan atrás, y la espuma encima en jirones */
 if(SU>.01&&d>0.&&d<175.){float w=n(vec2(p.x*.021+3.,T*.33));vec2 r=vec2(p.x+q.x*46.,d+q.y*46.+T*21.);float b1=n(r*vec2(.030,.043)+vec2(0.,T*.25)),b2=n(r*.092+vec2(b1*3.,-T*.5)),b3=n(r*.27+b2*2.),nb=b1*.50+b2*.32+b3*.18,k=SU*smoothstep(1.,11.,d)*(1.-smoothstep(26.+34.*w,84.+88.*w,d));
  float dn=k*smoothstep(.36,.68,nb+.10*(1.-smoothstep(8.,60.,d))),g=h(floor(r*1.55)),g2=h(floor(r*.95+40.));vec3 ar=sand(p+(r-vec2(p.x,d+T*21.))*.5)*mix(vec3(.80,.77,.74),vec3(1.05,1.03,1.),b3);ar*=.84+.32*g;
  col=mix(col,vec4(ar,1.),dn*(.66+.26*b2));float sp=smoothstep(.93,.97,g2)*k*(1.-dn)*.75;col=mix(col,vec4(vec3(.52,.39,.25)*(.8+.5*g),1.),sp);f*=1.-dn*(.40+.42*b3);}
 vec3 fc=vec3(.965,.985,1.)+clamp(f1-fl,-.6,.6)*vec3(.17,.14,.11)-vec3(.075,.05,.03)*(1.-smoothstep(.2,.9,f));col=mix(col,vec4(min(fc,vec3(1.)),1.),f*smoothstep(-6.,2.,d+6.));
 u=col+u*(1.-col.a);}}
 /* el revelado va sobre el color, no sobre la transparencia */if(u.a>.002)u.rgb=rev(u.rgb/u.a*LU)*u.a;o=u;}`;
const FS_PASA=`#version 300 es
precision highp float;uniform sampler2D X,Y;uniform vec4 Z;uniform vec2 V;out vec4 o;void main(){vec4 a=texture(X,min(gl_FragCoord.xy*Z.xy,Z.zw)),b=texelFetch(Y,ivec2(gl_FragCoord.xy),0);o=a+b*(1.-a.a);}`;
const VS='#version 300 es\nin vec2 a;void main(){gl_Position=vec4(a,0,1);}';
/* nitidez: hasta 2 puntos por píxel, con un tope de trabajo para que siga fluido */
/* cede un cuadro para que el agua no se detenga mientras se prepara lo demás */
const nap=()=>new Promise(r=>{const t=setTimeout(r,160);requestAnimationFrame(()=>{clearTimeout(t);setTimeout(r)})});
/* La arena, las letras y el contorno de las tarjetas se dibujan a 2,3 puntos por píxel; el agua, que nunca está quieta, a 1,45. Un teléfono que no puede baja los dos por igual */
let quality=1;const AGUAQ=.63,res=m=>Math.min(devicePixelRatio||1,2.3*quality,Math.sqrt(m/(VW*VH))*quality);
class Layer{constructor(cv,fs,alpha){this.fs=fs;this.alpha=alpha;this.hold(cv)}
 /* si el teléfono suelta la tarjeta gráfica (memoria, segundo plano), se ve la foto de arena de abajo y el dibujo se rehace con texturas recién descifradas */
 hold(cv){this.cv=cv;cv.addEventListener('webglcontextlost',e=>{if(cv!==this.cv)return;e.preventDefault();this.ok=false;cv.style.visibility='hidden';setTimeout(()=>this.heal(),1500)});cv.addEventListener('webglcontextrestored',()=>cv===this.cv&&this.heal())}
 async heal(){if(this.healing||!this.p||document.hidden)return;this.healing=true;try{const [S,F,G]=await textures(),im={S,F,G};if(this.g.isContextLost()){const c=this.cv.cloneNode();this.cv.replaceWith(c);this.hold(c);this.again=false;this.ask();await this.ready()}this.drawn=false;this.init(im)}catch(e){console.error(e)}this.healing=false}
 ask(){const g=this.g=this.cv.getContext('webgl2',{alpha:this.alpha,premultipliedAlpha:true,antialias:false,preserveDrawingBuffer:this===ground||!SRC&&this===sea,powerPreference:'high-performance'});if(!g)return this;let fs=this.fs;if(this===sea){this.hf=!!(g.getExtension('EXT_color_buffer_float')||g.getExtension('EXT_color_buffer_half_float'));if(!this.hf)fs=fs.replace('CAMPO 1','CAMPO 0')}this.par=g.getExtension('KHR_parallel_shader_compile');const p=this.p=g.createProgram();
  for(const [t,s] of [[g.VERTEX_SHADER,VS],[g.FRAGMENT_SHADER,fs]]){const x=g.createShader(t);g.shaderSource(x,s);g.compileShader(x);g.attachShader(p,x)}g.linkProgram(p);return this}
 async ready(){const g=this.g;if(g&&this.par)for(const t0=performance.now();performance.now()-t0<8000&&!g.isContextLost()&&!g.getProgramParameter(this.p,this.par.COMPLETION_STATUS_KHR);)await nap()}
 /* un fallo de la tarjeta gráfica nunca detiene la invitación: queda la foto de la playa y se vuelve a intentar */
 init(im){try{return this.make(im)}catch(e){console.warn(e);this.ok=false;this.cv.style.visibility='hidden';if((this.bad=(this.bad||0)+1)<3)setTimeout(()=>this.heal(),2500);return false}}
 make(imgs){this.imgs=imgs;if(!this.p||this.again)this.ask();this.again=true;this.u={};const g=this.g,p=this.p;if(!g||g.isContextLost())return false;
  if(!g.getProgramParameter(p,g.LINK_STATUS)){console.error((g.getAttachedShaders(p)||[]).map(x=>g.getShaderInfoLog(x)).join());return false}g.useProgram(p);
  g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);const l=g.getAttribLocation(p,'a');g.enableVertexAttribArray(l);g.vertexAttribPointer(l,2,g.FLOAT,false,0,0);
  this.u={};this.uv={};this.tz={};this.wv=0;this.unit={};g.pixelStorei(g.UNPACK_ALIGNMENT,1);let i=0;
  for(const k of ['S','W','F','G','M','E','C','D','L','Z']){const loc=g.getUniformLocation(p,k);if(!loc)continue;this.unit[k]=i;g.uniform1i(loc,i);g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,g.createTexture());
   const near=k==='E',rep=k==='F'||k==='S'?g.MIRRORED_REPEAT:k==='G'||k==='Z'?g.REPEAT:g.CLAMP_TO_EDGE,mip=k==='S'||k==='F'||k==='G';g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_S,rep);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_T,k==='S'||k==='G'||k==='Z'?rep:g.CLAMP_TO_EDGE);if(k==='Z')g.texImage2D(g.TEXTURE_2D,0,g.R8,256,256,0,g.RED,g.UNSIGNED_BYTE,noiseTex());
   if(mip){g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,imgs[k]);g.generateMipmap(g.TEXTURE_2D)}
   g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,near?g.NEAREST:mip?g.LINEAR_MIPMAP_LINEAR:g.LINEAR);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MAG_FILTER,near?g.NEAREST:g.LINEAR);i++}
  this.lz=null;this.piso=0;if(this===sea){this.campos(l,i);this.lienzo(l,i+2)}
  this.ok=true;this.cv.style.visibility='';this.size();spanG[0]=0;spanG[1]=1e4;dirtyM=dirtyC=dirtyD=dirtyL=true;return true}
 /* el mar se pinta en dos lienzos y se juntan al final. La arena que rodea tarjetas y objetos va a toda nitidez y solo se repinta cuando cambia; el agua, que se mueve siempre,
    va en uno un poco menor. Cada uno conserva SIEMPRE su tamaño: antes todo compartía uno que se encogía con la ola, y al tocar un botón la arena de alrededor se ablandaba de golpe */
 lienzo(l,u){const g=this.g,p=g.createProgram();for(const [t,s] of [[g.VERTEX_SHADER,VS],[g.FRAGMENT_SHADER,FS_PASA]]){const x=g.createShader(t);g.shaderSource(x,s);g.compileShader(x);g.attachShader(p,x)}g.bindAttribLocation(p,l,'a');g.linkProgram(p);
  const hoja=v=>{const t=g.createTexture(),b=g.createFramebuffer();g.activeTexture(g.TEXTURE0+v);g.bindTexture(g.TEXTURE_2D,t);for(const [a,q] of [[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR],[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE]])g.texParameteri(g.TEXTURE_2D,a,q);return{t,b,u:v,w:1,h:1}};
  this.lz={p,agua:hoja(u),piso:hoja(u+1),Z:g.getUniformLocation(p,'Z')};g.useProgram(p);g.uniform1i(g.getUniformLocation(p,'X'),u);g.uniform1i(g.getUniformLocation(p,'Y'),u+1);g.useProgram(this.p)}
 mide(){const g=this.g,z=this.lz;if(!z)return;let ok=true;for(const [o,k] of [[z.agua,AGUAQ],[z.piso,1]]){o.w=Math.max(1,Math.ceil(this.cv.width*k));o.h=Math.max(1,Math.ceil(this.cv.height*k));g.activeTexture(g.TEXTURE0+o.u);g.bindTexture(g.TEXTURE_2D,o.t);g.texImage2D(g.TEXTURE_2D,0,g.RGBA8,o.w,o.h,0,g.RGBA,g.UNSIGNED_BYTE,null);g.bindFramebuffer(g.FRAMEBUFFER,o.b);g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,o.t,0);ok=ok&&g.checkFramebufferStatus(g.FRAMEBUFFER)==g.FRAMEBUFFER_COMPLETE}g.bindFramebuffer(g.FRAMEBUFFER,null);if(!ok)this.lz=null;this.pisoYa=false}
 campos(l,i){const g=this.g,pr=fs=>{const p=g.createProgram();for(const [t,s] of [[g.VERTEX_SHADER,VS],[g.FRAGMENT_SHADER,fs]]){const x=g.createShader(t);g.shaderSource(x,s);g.compileShader(x);g.attachShader(p,x)}g.bindAttribLocation(p,l,'a');g.linkProgram(p);return{p,T:g.getUniformLocation(p,'T'),WO:g.getUniformLocation(p,'WO')}};
  const tx=(k,u,f,w,h,wr)=>{const t=g.createTexture(),b=g.createFramebuffer();g.activeTexture(g.TEXTURE0+u);g.bindTexture(g.TEXTURE_2D,t);g.texStorage2D(g.TEXTURE_2D,1,f,w,h);for(const [a,v] of [[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR],[g.TEXTURE_WRAP_S,wr],[g.TEXTURE_WRAP_T,wr]])g.texParameteri(g.TEXTURE_2D,a,v);g.bindFramebuffer(g.FRAMEBUFFER,b);g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,t,0);g.bindFramebuffer(g.FRAMEBUFFER,null);g.uniform1i(g.getUniformLocation(this.p,k),u);return{b,t,w,h,...pr(k==='WV'?FS_OLA:FS_RED)}};
  const w=Math.ceil((WU+80)/2.5),h=Math.ceil((HU+80)/2.5);this.cR=tx('WC',i,g.RGBA8,256,256,g.REPEAT);this.cO=this.hf?tx('WV',i+1,g.RGBA16F,w,h,g.CLAMP_TO_EDGE):(g.uniform1i(g.getUniformLocation(this.p,'WV'),i),null);this.cW=[WU,HU,l,i];g.useProgram(this.p);g.uniform4f(g.getUniformLocation(this.p,'WR'),-40,-40,1/(w*2.5),1/(h*2.5))}
 campo(t){const g=this.g;if(this.cW[0]!=WU||this.cW[1]!=HU){for(const c of [this.cR,this.cO])if(c){g.deleteFramebuffer(c.b);g.deleteTexture(c.t);g.deleteProgram(c.p)}this.campos(this.cW[2],this.cW[3])}for(const c of [this.cR,this.cO]){if(!c)continue;g.useProgram(c.p);g.uniform1f(c.T,t%900);if(c.WO)g.uniform4f(c.WO,-40,-40,2.5,0);g.bindFramebuffer(g.FRAMEBUFFER,c.b);g.viewport(0,0,c.w,c.h);const y=c===this.cO&&this.part?Math.min(c.h,Math.ceil((this.part+80)/2.5)):0;if(y){g.enable(g.SCISSOR_TEST);g.scissor(0,0,c.w,y)}g.drawArrays(g.TRIANGLES,0,3);if(y)g.disable(g.SCISSOR_TEST)}g.bindFramebuffer(g.FRAMEBUFFER,null);g.viewport(0,0,this.cv.width,this.cv.height);g.useProgram(this.p)}
 uni(k,...v){const q=this.uv||(this.uv={}),w=q[k];if(w&&w.length==v.length){let i=v.length;while(i&&w[i-1]===v[i-1])i--;if(!i)return}q[k]=v;if(!(k in this.u))this.u[k]=this.g.getUniformLocation(this.p,k);const l=this.u[k];if(l)this.g['uniform'+v.length+'f'](l,...v)}
 bind(k){this.g.activeTexture(this.g.TEXTURE0+this.unit[k])}
 sube(k,f,w,h,fo,ty,d){const g=this.g,z=this.tz||(this.tz={});this.bind(k);if(z[k]===w+'x'+h)g.texSubImage2D(g.TEXTURE_2D,0,0,0,w,h,fo,ty,d);else{z[k]=w+'x'+h;g.texImage2D(g.TEXTURE_2D,0,f,w,h,0,fo,ty,d)}}
 size(){if(!this.g)return;const tall=VJ&&this===ground?2:1,d=res((this===ground?5.6e6:3.4e6)/tall);this.cv.width=Math.round(VW*d);this.cv.height=Math.round(VH*d*tall);if(this===ground)this.cv.style.height=tall>1?VH*2+'px':'';this.g.viewport(0,0,this.cv.width,this.cv.height);this.mide();this.all=true;spanG[0]=0;spanG[1]=1e4}
 /* piso: qué hacer con el lienzo de la arena en este cuadro (falso = queda como está; un número = se repinta desde esa altura hacia abajo) */
 draw(t){if(this.cR)this.campo(t);const g=this.g,w=VW/U,k=Math.max(1,VH/U/693),lz=this.lz,cw=this.cv.width,ch=this.cv.height;this.uni('LU',...LUZ.rgb);this.uni('O',0,this===ground?groundY:0);this.uni('HW',WU,HU);this.uni('T',t%900);
  this.g.uniform4f(this.u.CV4||(this.u.CV4=g.getUniformLocation(this.p,'CV')),0,0,w>520?1:1/Math.max(k,w/390),w>520?1:0);
  if('W' in this.unit&&this.wv!==wetV){this.wv=wetV;this.sube('W',g.RGBA8,gw,gh,g.RGBA,g.UNSIGNED_BYTE,wetB)}
  if('M' in this.unit){this.uni('MR',sx0,0,sw,sh);letters();this.uni('LR',(WU-390)/2,SRC?0:(HU-780)/2,390,780);this.uni('SR',...pulse.r);this.uni('SP',pulse.k)}
  /* en el panel solo se repinta la franja que toca el agua */
  const sk=!VJ&&OY>140?Math.max(0,OY-128)/U:0,y=this.part||(sk?HU+2:0),pinta=(W,A,md,ya,yb)=>{this.uni('R',W,A);this.uni('K',W/VW*U);if(md!=null)this.uni('MD',md);if(yb){const s=W/VW*U,b=clamp(Math.floor(Math.max(sk,ya||0)*s),0,A),h=clamp(Math.ceil(yb*s),b,A)-b;g.enable(g.SCISSOR_TEST);g.scissor(0,A-b-h,W,h)}if(this!==ground){g.clearColor(0,0,0,0);g.clear(g.COLOR_BUFFER_BIT)}g.drawArrays(g.TRIANGLES,0,3);if(yb)g.disable(g.SCISSOR_TEST)};
  if(!lz)pinta(cw,ch,this===ground?null:0,this.from,y);
  else{const q=this.pisoYa?this.piso:0;if(q!==false){const o=lz.piso;g.bindFramebuffer(g.FRAMEBUFFER,o.b);g.viewport(0,0,o.w,o.h);pinta(o.w,o.h,1,q,HU+2);this.pisoYa=true}
   {const o=lz.agua;g.bindFramebuffer(g.FRAMEBUFFER,o.b);g.viewport(0,0,o.w,o.h);pinta(o.w,o.h,2,0,y)}
   g.bindFramebuffer(g.FRAMEBUFFER,null);g.viewport(0,0,cw,ch);g.useProgram(lz.p);g.uniform4f(lz.Z,1/cw,1/ch,1,1);const s=cw/VW*U,b=clamp(Math.floor(sk*s),0,ch),h=(q!==false||!y?ch:clamp(Math.ceil(y*s),b,ch))-b;g.enable(g.SCISSOR_TEST);g.scissor(0,ch-b-h,cw,h);g.drawArrays(g.TRIANGLES,0,3);g.disable(g.SCISSOR_TEST);g.useProgram(this.p)}
  if(!this.part||!this.from)this.drawn=true}}
/* franja de arena que cambió desde el último dibujo: solo esa se repinta */
const spanG=[1e9,-1],stain=(a,b)=>{if(a<spanG[0])spanG[0]=a;if(b>spanG[1])spanG[1]=b};
let dirtyM=true,dirtyC=true,dirtyD=true,dirtyL=true;
const ground=new Layer($('#ground'),FS_GROUND,true),sea=new Layer($('#sea'),FS_SEA,true);
let gl=false,groundY=0;
/* rejilla de humedad: cada celda recuerda cuándo la mojó el agua y se seca a su ritmo */
let gw=1,gh=1,wetF=new Float32Array(1),foamF=new Float32Array(1),rate=new Float32Array(1),wetB=new Uint8Array(4),lifeF=new Float32Array(1),bareF=new Float32Array(1),capF=new Float32Array(1),WU=390,HU=780;
const push=new Float32Array(256);let foamK=new Float32Array(1),lo=60,am=100,bore=[0,0];const N=256,EV=new Float32Array(N*2),energy=new Float32Array(N),edge=new Float32Array(N),base=new Float32Array(N),from=new Float32Array(N),lag=new Float32Array(N),vel=new Float32Array(N);let lagM=.3;
const regrid=(a,w,h,b)=>{if(a.length<9)return b;for(let y=0;y<gh;y++)for(let x=0;x<gw;x++)b[y*gw+x]=a[Math.min(h-1,y*h/gh|0)*w+Math.min(w-1,x*w/gw|0)];return b};
function sizeSea(){penDrop(true);palmAt();const ow=gw,oh=gh,was=[wetF,foamF,lifeF,bareF,capF];WU=VW/U;HU=VH/U;document.documentElement.style.setProperty('--h7',Math.round(390+HU/2-44));ground.size();sea.size();
 gw=Math.round(clamp(WU/5,40,200));gh=Math.round(clamp(HU/5,60,180));wetF=new Float32Array(gw*gh);foamF=new Float32Array(gw*gh);rate=new Float32Array(gw*gh);foamK=new Float32Array(gw*gh);wetB=new Uint8Array(gw*gh*4);const lv=scene==6||!flood?1:0;lifeF=new Float32Array(gw*gh).fill(lv);bareF=new Float32Array(gw*gh).fill(0);capF=new Float32Array(gw*gh).fill(1);
 [wetF,foamF,lifeF,bareF,capF]=[wetF,foamF,lifeF,bareF,capF].map((b,i)=>regrid(was[i],ow,oh,b));
 for(let y=0;y<gh;y++)for(let x=0;x<gw;x++){const X=x/gw*WU,Y=y/gh*HU;rate[y*gw+x]=(.45+1.25*vq(X*.018,Y*.03+5)+.5*vq(X*.07,Y*.09))*(.55+.75*Y/HU);foamK[y*gw+x]=.45+1.9*Math.pow(vq(X*.022+9,Y*.03),1.6)}
 shapes.clear();stagger();sizeSand();fx.width=VW*fxd;fx.height=VH*fxd;inked=true}
let flood=null;const FULL=()=>HU+110,top0=()=>{if(scene==6)return 0;const y=(HU-780)/2;return y>0||scene>3?y+(OY?[0,22,24,8][scene]||0:0):y*.5};
/* ninguna ola llega pareja: cada una trae su propio dibujo de lenguas (cuándo llega, hasta dónde sube y cuánto tarda en irse en cada punto) */
const shapes=new Map,shape=(c,T,seed)=>{const k=seed+':'+c;let o=shapes.get(k);if(o)return o;if(shapes.size>8)shapes.delete(shapes.keys().next().value);
 const a=h2(c,seed)*90,b=h2(c,seed+5)*90,tilt=(h2(c,seed+9)-.5)*.10;o={l:new Float32Array(N),r:new Float32Array(N),e:new Float32Array(N),p:new Float32Array(N)};
 for(let i=0;i<N;i++){const X=i/(N-1)*WU,z=X/Math.max(390,WU)-.5;o.l[i]=clamp(.015+.115*vn(X*.0078+a,1.3)+.03*vn(X*.024+b,4)+tilt*(z+.5*Math.sign(tilt)),0,.24);o.r[i]=.02+.20*vn(X*.0088+b,7.7);o.p[i]=.32+.10*vn(X*.0065+a,3.1);
  o.e[i]=.42+.86*sm(.1,.9,vn(X*.0092+b,2.2))+.20*vn(X*.027+a,5.5)}
 shapes.set(k,o);return o};
const swash=(t,T,seed,i)=>{const c=Math.floor(t/T),o=shape(c,T,seed),s=clamp((t/T-c-o.l[i])/(1-o.l[i]-o.r[i])),k=o.p[i],x=s/k;return(s<k?(1-Math.pow(1-x,2.5))*sm(0,.34,x)*.35+(1-Math.pow(1-x,2.1))*x*(2-x)*.65:.5+.5*Math.cos(Math.PI*Math.pow((s-k)/(1-k),.88)))*(.55+.45*h2(c,seed))*o.e[i]};
const rest=(t,i=0)=>top0()+lo+am*(.80*swash(t,9.6,1,i)+.46*swash(t+4.1,6.9,2,i));
const up_=x=>{const e=1-Math.pow(1-x,2.5);return e*sm(-.05,.22,x)},dn_=x=>x*x*(3-2*x);
/* la ola grande tampoco es una línea recta: entra y se retira con un desfase distinto cada vez */
function stagger(up){const a=Math.random()*90,b=Math.random()*90,d=(Math.random()<.5?-1:1)*(up?.16:.24);let lo=9,hi=0;for(let i=0;i<N;i++){const X=i/(N-1)*WU,z=i/(N-1);lag[i]=(up?.34:.72)*vn(X*.0066+a,2.5)+(up?.07:.16)*vn(X*.019+b,8)+d*z}const w=Math.max(2,Math.round(24/WU*N));for(let k=0;k<2;k++){const o=Float32Array.from(lag);for(let i=0;i<N;i++){let s=0;for(let j=-w;j<=w;j++)s+=o[clamp(i+j,0,N-1)];lag[i]=s/(2*w+1)}}for(let i=0;i<N;i++)lo=Math.min(lo,lag[i]);for(let i=0;i<N;i++){lag[i]-=lo;hi=Math.max(hi,lag[i])}lagM=hi}
const surge=(to,d)=>new Promise(ok=>{from.set(base);stagger(to!==null);if(d>.05)rompe(to!==null);flood={up:to!==null,to:to??FULL(),d:calm?.05:d,t:0,ok}});
let topeE=0,todasE=true;const PASO={d:0,f:null,up:false};let cellT=0,colE=new Float32Array(1),colV=new Float32Array(1),viva=new Uint8Array(1),vuelta=0,wetV=1;
/* V es cuánto se retiró el agua desde la pasada anterior: con eso cada celda sabe en qué momento exacto quedó al aire. Sin ese dato, a pocas pasadas por segundo la orilla dejaba escalones */
/* mojado, espuma y vida de lo escrito, celda por celda. Todo en variables locales y por filas: en el teléfono esto cuesta diez veces menos */
/* con sol la arena se seca en unos segundos, a manchas; de noche o al amanecer tarda más */let seca_=1;const secaH=()=>seca_=LUZ.noche?.62:LUZ.h<8||LUZ.h>17?.8:1.12;
function soak(dt,f,up,ya=0,yb=gh){const w=gw,h=gh,W=wetF,F=foamF,L=lifeF,B=bareF,C=capF,R=rate,K=foamK,O=wetB,kd=Math.exp(-dt*6.5),kb=1-Math.exp(-dt*5),kz=Math.exp(-dt*.9),cy=HU/h,df=Math.min(.45,dt*.5),fall=dt*2.2;const nace=!ya||colE.length!=w||viva.length!=h;if(colE.length!=w)colE=new Float32Array(w).fill(-1e4);if(colV.length!=w)colV=new Float32Array(w);const E=colE,V=colV,baja=f&&!up;if(nace){topeE=0;for(let x=0;x<w;x++){const e=edge[Math.round(x/(w-1)*(N-1))];V[x]=Math.max(.01,E[x]>-9e3?E[x]-e:0);topeE=Math.max(topeE,E[x]=e)}}const tope=topeE;
 if(viva.length!=h){viva=new Uint8Array(h).fill(1)}/* una fila sin agua, humedad, espuma ni letras apareciendo se salta; cada tanto se revisan todas por si alguien escribió en ellas */if(nace)todasE=!!f||++vuelta%8==0;const todas=todasE;/* se enseña solo cuando la pasada está completa */if(yb>=h)wetV++;
 for(let y=ya,i=ya*w;y<yb;y++){const Y=(y+.5)*cy,yu=y?w:0,yd=y<h-1?w:0;if(!todas&&Y>tope+cy&&!viva[y]&&!(y&&viva[y-1])&&!(y<h-1&&viva[y+1])){i+=w;continue}let vv=0;for(let x=0;x<w;x++,i++){const D=E[x]-Y;let wt,fo,li=L[i],ba=B[i];
  if(D>0){wt=1;fo=F[i];const m=D<90?1:.45;if(fo<m)fo=m;
   // la ola que llega borra lo escrito y lo tapa de arena; al retirarse, cada punto vuelve a asomar a su ritmo
   if(up){li*=kd;if(D>14)ba+=(1-ba)*kb}else if(!f){const p=li<.5?li:.5,q=li*kz;li=p>q?p:q}
   // bajo el agua tranquila la película de arena también se deshace: si se quedara guardada, la siguiente ola la enseñaría de golpe como un corte recto
   if(!up&&ba&&(!f||D<34)){let q=dt;if(f&&D+V[x]>34)q=dt*(34-D)/V[x];ba-=q*(.42+.75*R[i])*(f?.55:1);if(ba<0)ba=0}}
  else{const c=W[i],r=R[i],q0=baja&&D+V[x]>0?-D/V[x]:1,dv_=dt*q0;wt=c+((W[x?i-1:i]+W[x<w-1?i+1:i]+W[i-yu]+W[i+yd])*.25-c)*df;wt-=dv_*(.085+.15*wt*wt)*r*seca_;if(wt<0)wt=0;fo=F[i];if(fo){const z=dv_/K[i];fo/=1+z+z*z*.5;if(fo<.002)fo=0}
   if(!up){const q=r*dv_*.85,g=C[i]-li,m=g<q?g:q;li+=m>-fall?m:-fall;if(ba){ba-=(dv_+(dt-dv_)*.55)*(.42+.75*r);if(ba<0)ba=0}}}
  if(!vv&&(wt||fo||ba||li!==C[i]))vv=1;W[i]=wt;F[i]=fo;L[i]=li;B[i]=ba;const o=i*4;O[o]=wt*255;O[o+1]=fo*255;O[o+2]=li*255;O[o+3]=ba*255}viva[y]=vv}}
/* en un teléfono lento la humedad se reparte por franjas, una por cuadro: cada una sabe cuánto tiempo le toca */
/* MODO LIGERO. Un teléfono caliente (o cargando) baja solo su velocidad diez veces y ninguna nitidez lo compensa: hay que pedirle menos trabajo.
   0 normal · 1 orilla cada 3 puntos, humedad por franjas, menos granos · 2 además 30 cuadros parejos, que se ven mejor que 45 a tirones y lo dejan enfriarse.
   Se decide por el ritmo real de cuadros; sale solo cuando el teléfono se recupera */
const LIG={toque:0,reposo(){return phone&&!busy&&!flood&&!ptr&&ps.length<12&&!crumbs.length&&!(typeof B3!='undefined'&&B3?.on)&&seaT>9&&performance.now()-this.toque>2600},n:0,p:[],mal:0,bien:0,t:0,u:0,ini:0,esp:14,va:0,vu:0,/* mientras se abre el sobre manda el sobre: si el teléfono no da abasto, la arena y el mar se redibujan menos veces y el papel, que lo mueve el navegador, sigue fluido */abre(ms){const d=ms-this.vu;this.vu=ms;if(!busy||scene!=1){this.va=0;return 0}if(d<400)this.va+=(d-this.va)*(this.va?.12:1);return this.va>40?58:this.va>23?31:0},
 pasa(ms){const g=phone?this.abre(ms):0;if(this.n<2&&!g&&!this.reposo())return true;if(ms-this.u<Math.max(29,g))return false;this.u=ms;return true},
 pon(n){if(n==this.n)return;this.n=n;this.mal=this.bien=this.t=0;this.p=[];document.documentElement.classList.toggle('ligero',n>1);window.SONDA?.('LIGERO '+n)}};
/* los primeros segundos el teléfono todavía prepara la playa, y un parón suelto no es su ritmo: ninguno de los dos cuenta */
function alivia(raw){const ya=performance.now();if(!LIG.ini)LIG.ini=ya;if(raw>.25||ya-LIG.ini<6000||calm||slide||drag||LIG.n<2&&raw<.045&&LIG.reposo()){LIG.p=[];LIG.t=0;return}const L=LIG;L.p.push(raw);L.t+=raw;if(L.t<1.4||L.p.length<8)return;const a=L.p.sort((x,y)=>x-y)[L.p.length*.6|0];L.p=[];L.t=0;
 if(L.n<2){/* un ritmo clavado en 30 con el procesador libre es el ahorro de batería: ahí no hay nada que aliviar */if(a>.0235&&!(a<.0345&&cpuA<7)){L.bien=0;if(++L.mal>=2)return L.pon(a>.034?2:L.n+1)}else{L.mal=0;if(L.n&&a<.0185&&++L.bien*1.4>L.esp){L.esp=Math.min(300,L.esp*2);L.pon(0)}}}
 else/* a 30 parejos, lo que cuenta es cuánto le sobra al procesador */if(a<.036&&cpuA<9){if(++L.bien*1.4>L.esp){L.esp=Math.min(300,L.esp*2);L.pon(1)}}else L.bien=0}
let cut=1,cutI=0,cutC=2,cutN=0;const cutT=[0,0,0,0];
function water(t,dt){if(flood)flood.t+=dt;{const [L,A]=scene==6?[66+padT,34]:scene==1?[60,100]:scene==2?[66,70]:scene>3?[36,52]:[46,62],k=1-Math.exp(-dt/1.8);lo+=(L-lo)*k;am+=(A-am)*k;
  const s=(t/9.6)%1,p=(s-.56)/.44,b=flood?0:p>0?sm(0,.55,p):1-sm(0,.14,s);bore[0]=p>0?8+165*Math.pow(1-p,1.15):8*(1-sm(0,.14,s));bore[1]+=(b-bore[1])*(1-Math.exp(-dt/.18))}
 const f=flood;let mx=0,low=1e9;
 /* en modo ligero la orilla se calcula en un punto de cada 3 o 5 y entre ellos se une: sus curvas son mucho más anchas que eso (N-1 es múltiplo de los dos) */const pa=[3,3,5][LIG.n],kp=Math.exp(-dt*1.5);
 for(let i=0;i<N;i+=pa){const X=i/(N-1)*WU,L=calm?0:lag[i],r=rest(t,i),was0=base[i];
  if(f){const k=clamp((f.t-L)/f.d);base[i]=f.up?from[i]+(f.to-from[i])*up_(k):(from[i]+vel[i]*.22*(1-Math.exp(-f.t/.22)))*(1-dn_(k))+r*dn_(k);if(f.up)vel[i]=(base[i]-was0)/Math.max(dt,.001);low=Math.min(low,edge[i])}else base[i]=r;
  const was=edge[i];edge[i]=base[i]+9*Math.sin(X*.0105+t*.23)+4*Math.sin(X*.031-t*.34)+26*(vn(X*.0085,t*.10)-.5)+7*(vn(X*.05,t*.22)-.5)+push[i];const v=(edge[i]-was)/Math.max(dt,.001),q=clamp((v-3)/45);energy[i]+=(q-energy[i])*(1-Math.exp(-dt/(q>energy[i]?.14:1.5)));EV[i*2]=edge[i];EV[i*2+1]=energy[i];if(edge[i]>mx)mx=edge[i]}
 if(pa>1)for(let i=0;i<N-1;i+=pa)for(let j=1;j<pa;j++){const q=j/pa,o=i+j;for(const F of [base,edge,energy,vel])F[o]=F[i]+(F[i+pa]-F[i])*q;EV[o*2]=edge[o];EV[o*2+1]=energy[o]}
 for(let i=0;i<N;i++)push[i]*=kp;
 if(f&&(f.up?low>HU+16||f.t>=f.d+lagM:f.t>=f.d+lagM)){if(!f.up)flood=null;const ok=f.ok;f.ok=null;ok&&ok()}
 // la humedad y la huella cambian despacio: se calculan a la mitad del ritmo (a ritmo completo con la ola encima) y el borde del agua, siempre
 cellT+=dt;for(let i=0;i<cut;i++)cutT[i]+=dt;if(cellT<(cut>1?0:f?.0125:.024)&&dt)return mx;const d=Math.min(.1,cellT),n=dt?cut:1,i_=n>1?cutI++%n:0;cellT=0;if(alive)erode(d);const t1=performance.now();if(n==1||!i_){PASO.d=n>1?Math.min(.2,cutT[0]):d;PASO.f=f;PASO.up=!!(f&&f.up);cutT.fill(0)}soak(PASO.d,PASO.f,PASO.up,Math.floor(gh*i_/n),Math.floor(gh*(i_+1)/n));
 cutC+=((performance.now()-t1)*n-cutC)*.06;if(++cutN>16&&i_==n-1){cutN=0;const q=LIG.n>1?4:LIG.n&&cutC<10?2:cutC<2.4?1:cutC<5?2:cutC<10?3:4;if(q!=cut&&(q>cut||cutC<(cut-1)*2.2-.6)){cut=q;cutI=0;cutT.fill(0)}}
 return mx}

/* ---------- arena viva: una rejilla de alturas ----------
   Lo que pisa la arena la hunde; lo que saca se amontona delante y a los lados, y todo montón más empinado
   que el ángulo de reposo se derrumba. Los surcos, bordes y montones salen de esas tres reglas. */
let sw=1,sh=1,sx0=0,H=new Float32Array(1),DG=H,MT=H,RP0=H,OB=new Uint8Array(1),alive=false,mark=[1e9,-1],slide=null,drag=null;
function sizeSand(){sw=Math.round(Math.min(WU,440));sh=Math.ceil(HU);sx0=(WU-sw)/2;const n=sw*sh;H=new Float32Array(n);DG=new Float32Array(n);MT=new Float32Array(n*2);OB=new Uint8Array(n);DR=new Uint8Array(sh);LV=new Uint8Array(sh);RP0=new Float32Array(n);for(let i=0,z=7;i<n;i++){z=z*16807%2147483647;RP0[i]=.46+z/2147483647*.30}alive=false;slide=drag=over=null;dirtyM=true}
function sandClear(){wipe=null;slide=drag=over=null;if(alive){H.fill(0);DG.fill(0);MT.fill(0);DR.fill(0);LV.fill(0);alive=false}dirtyM=true}
let over=null;
/* lo que se ve sobre el sello enterrado: arena que lo cubre, sin tocar la altura real de abajo */
const lid=(a,b)=>{const {In,A,X0,Y0,W}=over;for(let y=Math.max(a,Y0,0);y<=Math.min(b,Y0+W-1);y++)for(let u=0;u<W;u++){const k=(y-Y0)*W+u,X=X0+u;if(In[k]&&A[k]>-90&&X>=0&&X<sw){const i=y*sw+X;MT[i*2]=Math.max(A[k],-3);MT[i*2+1]=.8}}};
/* filas por copiar a la tarjeta gráfica (DR) y filas que todavía guardan alguna huella (LV): lo liso no se vuelve a recorrer */
let DR=new Uint8Array(1),LV=new Uint8Array(1);
const row=y=>{const h=H,d=DG,m=MT;for(let i=y*sw,e=i+sw,j=i*2;i<e;i++,j+=2){m[j]=h[i];m[j+1]=d[i]}};
const touch=(a,b)=>{a=Math.max(0,a|0);b=Math.min(sh-1,b|0);if(a>b)return;const ya=drag||over;for(let y=a;y<=b;y++){LV[y]=1;if(ya){row(y);DR[y]=0}else DR[y]=1}if(over)lid(a,b);mark[0]=Math.min(mark[0],a);mark[1]=Math.max(mark[1],b)};
function sandUp(){const g=ground.g;if(!dirtyM&&mark[1]<0)return false;stain(dirtyM?0:mark[0]-16,dirtyM?1e4:mark[1]+16);for(let y=Math.max(0,dirtyM?0:mark[0]),e=dirtyM?sh-1:mark[1];y<=e;y++)if(DR[y]){row(y);DR[y]=0}ground.bind('M');if(dirtyM)g.texImage2D(g.TEXTURE_2D,0,g.RG16F,sw,sh,0,g.RG,g.FLOAT,MT);else g.texSubImage2D(g.TEXTURE_2D,0,0,mark[0],sw,mark[1]-mark[0]+1,g.RG,g.FLOAT,MT.subarray(mark[0]*sw*2,(mark[1]+1)*sw*2));dirtyM=false;mark=[1e9,-1];return true}
/* el agua deshace la huella de a poco, solo donde la cubre */
let colS=new Float32Array(1);
function erode(dt){const k=Math.exp(-dt*5.5),q=Math.exp(-dt*7),w=sw,h=H,d=DG;if(colS.length!=w)colS=new Float32Array(w);const E=colS;let top=0,a=1e9,b=-1;for(let x=0;x<w;x++){const e=E[x]=Math.min(sh,edge[Math.round((sx0+x)/WU*(N-1))]-3);if(e>top)top=e}
 for(let y=0;y<top;y++){if(!LV[y])continue;let live=0;for(let x=0,i=y*w;x<w;x++,i++){let v=h[i],u=d[i];if(!v&&!u)continue;if(y<E[x]){v*=k;u*=q;if(v<.006&&v>-.006)v=0;if(u<.006)u=0;h[i]=v;d[i]=u}if(v||u)live=1}LV[y]=live;if(drag||over){row(y);DR[y]=0}else DR[y]=1;if(y<a)a=y;b=y}
 if(b>=0){if(over)lid(a,b);mark[0]=Math.min(mark[0],a);mark[1]=Math.max(mark[1],b)}}
/* lo que invita a tocar se escribe a la vista, de izquierda a derecha, como con un dedo: espera a que el mar deje libre el renglón */
let pen=null;const LINES={'#e-pun':[[0,.155,.08,.92],[.155,.52,.2,.8],[.52,.84,.2,.8],[.84,1,.3,.7]],'#e-rec':[[0,1,.04,.96]],'#e-hint':[[0,1,.03,.97]],'#e-sweep':[[0,.6,.1,.9],[.6,1,.1,.9]],'#e-ask':[[0,1,.06,.94]],'#e-va':[[0,.40,.18,.82],[.40,.78,.02,.98],[.78,1,.08,.92]]};
function write(id){pen=null;if(calm||!ground.ok)return;const [x,y,w,h]=$(id).dataset.box.split(',').map(Number),ox=(WU-390)/2,oy=(HU-780)/2,c=[];cellsOf(id,i=>{const X=(i%gw+.5)*WU/gw-ox-x,Y=((i/gw|0)+.5)*HU/gh-oy-y,q=LINES[id].findIndex(l=>Y/h<l[1]),l=LINES[id][Math.max(0,q)];c.push([i,Math.max(0,q)+clamp((X/w-l[2])/(l[3]-l[2]))]);capF[i]=lifeF[i]=0});pen={id,c,t:-1,x:x+ox,y:y+oy,w,h}}
function penDrop(show){if(!pen)return;if(show)for(const [i] of pen.c)capF[i]=1;pen=null}
function penStep(dt){const o=pen;if(!o)return;const L=LINES[o.id];if(o.t<0){let e=0;for(let k=0;k<9;k++)e=Math.max(e,edge[clamp(Math.round((o.x+o.w*k/8)/WU*(N-1)),0,N-1)]);if(e<o.y-14&&!(flood&&flood.up)){let b=0;for(const [i] of o.c)b+=bareF[i];if(b/o.c.length<.35)o.t=0}return}
 o.t+=dt/.95;for(const [i,at] of o.c)if(o.t>at){capF[i]=1;lifeF[i]=Math.min(1,lifeF[i]+dt*4.5)}const q=o.t|0,l=L[q];if(l&&Math.random()<dt*40){const f=o.t-q,X=o.x+o.w*(l[2]+(l[3]-l[2])*f),Y=o.y+o.h*((l[0]+l[1])/2+.16*Math.sin(f*34));burst(2,()=>({x:X*U,y:(Y+rnd(-6,6))*U,z:0,vx:rnd(10,60)*U,vy:rnd(-24,34)*U,vz:rnd(16,64)*U,f:2.6,l:rnd(.45,1),q:2,s:rnd(.6,1.4)*U,a:0,w:0,g:1,c:SANDC[Math.random()*5|0]}))}
 if(o.t>L.length+.5)pen=null}
/* lo escrito y el sobre: el sello lo borra al pasar (lo decide el sombreador, con la arena que removió); aquí solo se apaga lo que el sobre ya tapó */
let wipe=null;function wipeStep(){const o=wipe;if(!o)return;const T=seaT-o.t,eb=envB?envB()+(HU-780)/2:-1e3;let q=0;
 for(const c of o.c){if(c[3])continue;if(c[2]<eb+9+11*vq(c[1]*.09,3)){c[3]=1;capF[c[0]]=0;lifeF[c[0]]*=.35}else q++}
 if(!q||T>12){for(const c of o.c)capF[c[0]]=0;wipe=null}}
function wipeFrom(id){penDrop(true);if(!ground.ok||calm)return fadeL(id);const c=[];cellsOf(id,i=>c.push([i,(i%gw+.5)*WU/gw,((i/gw|0)+.5)*HU/gh,0]));wipe={t:seaT,c}}
/* un grano que cae deja su propia marca */
function speck(x,y,s){const X=Math.round(x-sx0),Y=Math.round(y);if(X<2||Y<2||X>sw-3||Y>sh-3)return;const i=Y*sw+X;if(OB[i])return;H[i]+=.34*s;H[i+1]+=.16*s;H[i+sw]+=.16*s;DG[i]=Math.min(1,DG[i]+.3);alive=true;touch(Y,Y+1)}
/* derrumbe: la pendiente que pasa del reposo se reparte entre los vecinos */
let rowA=new Uint8Array(1),rowB=new Uint8Array(1);
function relax(x0,y0,x1,y1,n){x0=Math.max(1,x0|0);y0=Math.max(1,y0|0);x1=Math.min(sw-2,x1|0);y1=Math.min(sh-2,y1|0);const h=H,g=DG,T=RP0,o=OB,w=sw;if(rowA.length<sh+2){rowA=new Uint8Array(sh+2);rowB=new Uint8Array(sh+2)}
 // en cada pasada solo se revisan las filas vecinas a las que se movieron en la anterior: el resto ya está en reposo
 rowA.fill(1,y0,y1+2);rowA[y0-1]=0;for(let k=0;k<n;k++){const f=k&1;let any=0;rowB.fill(0,y0-1,y1+2);for(let v=y0;v<=y1;v++){const y=f?y1+y0-v:v;if(!(rowA[y-1]|rowA[y]|rowA[y+1]|rowB[y-1]|rowB[y+1]))continue;let act=0;for(let u=x0;u<=x1;u++){const i=y*w+(f?x1+x0-u:u),t=T[i],r=h[i]-t;if(r<=h[i+1]&&r<=h[i-1]&&r<=h[i+w]&&r<=h[i-w]||o[i])continue;
  for(let q=0;q<4;q++){const j=q==0?i+1:q==1?i-1:q==2?i+w:i-w;if(o[j])continue;const d=h[i]-h[j]-t;if(d>0){act=1;const m=d*.27;h[i]-=m;h[j]+=m;if(m>.03){const a=g[j]+m*1.5,b=g[i]+m;g[j]=a<1?a:1;g[i]=b<1?b:1}}}}
  if(act){rowB[y]=1;any=1}}const z=rowA;rowA=rowB;rowB=z;if(!any)break}}
/* el medio sello: silueta real, borde de adelante clavado y el de atrás casi en el aire */
let half=null;const CW=150,cvM=document.createElement('canvas');
function halfMask(){if(half)return half;const im=$('#sealB img'),c=document.createElement('canvas');c.width=122;c.height=116;const g=c.getContext('2d',{willReadFrequently:true});g.drawImage(im,0,0,122,116);const d=g.getImageData(0,0,122,116).data,a=new Uint8Array(122*116);for(let i=0;i<a.length;i++)a[i]=d[i*4+3]>110?1:0;let x0=122,x1=0,y0=116,y1=0;for(let y=0;y<116;y++)for(let x=0;x<122;x++)if(a[y*122+x]){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}return half={im,a,b:[x0-62,y0-59,x1-60,y1-57]}}
function plow(x,y,rot,pen,vx,vy,hit){const {a}=halfMask(),c=Math.cos(rot),s=Math.sin(rot),gx=x-27*s,gy=y+27*c,X0=Math.round(x-CW/2),Y0=Math.round(y-CW/2),W=CW,In=plow.i||(plow.i=new Uint8Array(W*W)),A=plow.a||(plow.a=new Float32Array(W*W)),Z=plow.z||(plow.z=new Float32Array(W*W));In.fill(0);
 /* solo se trabaja en el rectángulo que de verdad ocupa el medio sello, no en todo su cuadro */const b=half.b,cx=[b[0]*c-b[1]*s,b[2]*c-b[1]*s,b[0]*c-b[3]*s,b[2]*c-b[3]*s],cy=[b[0]*s+b[1]*c,b[2]*s+b[1]*c,b[0]*s+b[3]*c,b[2]*s+b[3]*c],ua=Math.max(0,Math.floor(Math.min(...cx)+x-X0)-1),ub=Math.min(W-1,Math.ceil(Math.max(...cx)+x-X0)+1),va=Math.max(0,Math.floor(Math.min(...cy)+y-Y0)-1),vb=Math.min(W-1,Math.ceil(Math.max(...cy)+y-Y0)+1);
 let u0=W,u1=0,v0=W,v1=0;for(let v=va;v<=vb;v++)for(let u=ua;u<=ub;u++){const px=X0+u-x,py=Y0+v-y,lx=(px*c+py*s+161.5|0)-100,ly=(-px*s+py*c+158.5|0)-100;if(lx<0||ly<0||lx>121||ly>115||!a[ly*122+lx])continue;const k=v*W+u;In[k]=1;if(u<u0)u0=u;if(u>u1)u1=u;if(v<v0)v0=v;if(v>v1)v1=v;const X=X0+u,Y=Y0+v;if(X<0||Y<0||X>=sw||Y>=sh)continue;OB[Y*sw+X]=1;
  const r=clamp((Y-gy)/36,-1,1),q=(X-gx)/40;Z[k]=hit?-pen*(.62+.38*r)+pen*.30*q*q:-pen*(.34+.66*r)+pen*.42*q*q}
 // lo desplazado sale por delante y por los lados, hasta el primer punto libre
 for(let v=v0;v<=v1;v++)for(let u=u0;u<=u1;u++){const k=v*W+u;if(!In[k])continue;const X=X0+u,Y=Y0+v;if(X<0||Y<0||X>=sw||Y>=sh)continue;const i=Y*sw+X,zb=Z[k]+.5*(vq(X*.16,Y*.11)-.5)*Math.min(1,pen);if(H[i]<=zb)continue;const ex=H[i]-zb;H[i]=zb;DG[i]=Math.min(1,DG[i]+.5);
  let dx=(X-gx)/34,dy=(Y-gy)/30;const L=Math.hypot(dx,dy)+.01;dx=dx/L*(hit?1:.62)+vx;dy=dy/L*(hit?.8:.35)+vy;const M=Math.hypot(dx,dy)+.01;dx/=M;dy/=M;let fx=X,fy=Y;for(let n=0;n<70;n++){fx+=dx*1.4;fy+=dy*1.4;const iu=Math.round(fx)-X0,iv=Math.round(fy)-Y0;if(iu<0||iv<0||iu>=W||iv>=W||!In[iv*W+iu])break}
  const w=hit?.35+1.5*vq(fx*.09,fy*.09):1,r=Math.random()*(hit?11*w:4.2);fx=Math.round(fx+dx*r+(Math.random()-.5)*(hit?9:4));fy=Math.round(fy+dy*r+(Math.random()-.5)*(hit?6:2.4));if(fx<1||fy<1||fx>=sw-1||fy>=sh-1)continue;const j=fy*sw+fx;if(!OB[j]){H[j]+=ex*(hit?.40*w:.44);DG[j]=Math.min(1,DG[j]+.35)}}
 relax(X0+u0-20,Y0+v0-16,X0+u1+20,Y0+v1+24,slide?.ms>5?hit?4:2:hit?9:3);
 return{In,A,Z,X0,Y0,W,u0:Math.max(1,u0-1),u1:Math.min(W-2,u1+1),v0:Math.max(1,v0-1),v1:Math.min(W-2,v1+1)}}
/* la arena que se derrama sobre el borde del sello lo tapa: se calcula desde el montón vecino, bajando con su pendiente */
function bury2(o,thick){const {In,A,Z,X0,Y0,W,u0,u1,v0,v1}=o,m=.60;A.fill(-99);for(let v=v0-1;v<=v1+1;v++)for(let u=u0-1;u<=u1+1;u++){const X=X0+u,Y=Y0+v,k=v*W+u;A[k]=In[k]?-99:X<0||Y<0||X>=sw||Y>=sh?-99:H[Y*sw+X]}
 for(let v=v0;v<=v1;v++)for(let u=u0;u<=u1;u++){const k=v*W+u;if(In[k])A[k]=Math.max(A[k],A[k-1]-m,A[k-W]-m,A[k-W-1]-m*1.4,A[k-W+1]-m*1.4)}for(let v=v1;v>=v0;v--)for(let u=u1;u>=u0;u--){const k=v*W+u;if(In[k])A[k]=Math.max(A[k],A[k+1]-m,A[k+W]-m,A[k+W+1]-m*1.4,A[k+W-1]-m*1.4)}
 over=o;touch(Y0+v0-18,Y0+v1+26);if(cvM.width!=W)cvM.width=cvM.height=W;const g=cvM.getContext('2d'),im=plow.im||(plow.im=g.createImageData(W,W));const D=im.data;D.fill(0);
 for(let v=v0;v<=v1;v++)for(let u=u0;u<=u1;u++){const k=v*W+u,X=X0+u,Y=Y0+v;let c=0;if(In[k]){const top=Z[k]+thick;c=sm(-.35,.45,A[k]-top+(VT[(X*7+Y*263)&65535]-.5)*1.5);if(X>=0&&Y>=0&&X<sw&&Y<sh){const i=Y*sw+X;OB[i]=0}}D[k*4+3]=c*255}g.putImageData(im,0,0)}
/* recorrido: cede un poco, se frena, y al fin vence el roce y resbala playa abajo, con tirones según lo que encuentra */
/* distancia del centro del trozo al borde por donde lo empuja el sobre, con la arena que va delante */
const TOPE_S=34;
function slideSeal(t0,x,y){const S=[0],out=(HU-780)/2+780-y+90,h=1/120;let v=0,p=0,t=0;for(let n=0;n<108;n++){t+=h;/* cae, resbala un poco y se queda quieto: después solo lo mueve el sobre al alcanzarlo */let a=0;if(t>.20&&t<.32)a=235;else a=v>0?-125:0;v=Math.max(0,v+a*h);p+=v*h;S.push(p)}
 slide={t0,x:x+(WU-390)/2,y:y+(HU-780)/2,S,h,out,p:-1,rot0:59*Math.PI/180,go:0};alive=true;const C=$('#sealC'),q=U*Math.min(2,devicePixelRatio||1);C.width=C.height=Math.round(CW*q);C.style.width=C.style.height=CW*U+'px'}
/* lo que el sobre ya alisó no lo vuelve a tocar el trozo de sello que va delante: sin esto quedaban rayas, una por cuadro */
function yaLisa(o){const b=Math.min(sh-1,drag.r),a=Math.max(0,b-110),x0=Math.max(0,Math.round(o.x-sx0-100)),w=Math.min(sw,x0+200)-x0,G=[];if(w<=0||b<a)return null;for(let y=a;y<=b;y++){const i=y*sw+x0;G.push([i,H.slice(i,i+w),DG.slice(i,i+w),MT.slice(i*2,(i+w)*2)])}return()=>{for(const [i,h,d,m] of G){H.set(h,i);DG.set(d,i);MT.set(m,i*2)}touch(a,b)}}
function sandStep(dt){penStep(dt);wipeStep();const now=performance.now();if(slide){const o=slide,t=(now-o.t0)/1000,n=t/o.h,i=Math.min(o.S.length-1,Math.floor(n)),p=Math.max(o.p,o.S[i]+((o.S[i+1]??o.S[i])-o.S[i])*(n-i),envB?envB()+(HU-780)/2-o.y+TOPE_S:0);
  const at=p=>({x:o.x+13*(vq(p*.011,9)-vq(0,9)),y:o.y+p,r:o.rot0+(15*(vq(p*.016,5)-vq(0,5))+4*(vq(p*.06,2)-vq(0,2)))*Math.PI/180}),hit=t<.12,pen=hit?5.6*sm(-.01,.10,t):Math.max(2.7+2.4*vq(p*.045,2),5.6-t*2.2);
  // si el teléfono va justo, el surco se traza en menos pasos: así un cuadro lento no hace más lento al siguiente
  const from=Math.max(0,o.p),k=clamp(Math.ceil((p-from)/3),1,clamp(Math.floor(8/(o.ms||1.6)),p-from>7?2:1,5))/* nunca menos de dos si avanzó mucho: de un solo golpe el surco sale en peldaños */,tk=performance.now();let q,r;const firme=drag&&p-from>.02?yaLisa(o):null;if(!hit&&o.last&&(o.ms||0)>5&&tk-(o.tp||0)<Math.min(110,o.ms*4)&&p<o.out);else if(o.tp=tk,hit||p-from>.02||!o.last){for(let j=1;j<=k;j++){if(j>1)OB.fill(0);const z=from+(p-from)*j/k;q=at(z);r=plow(q.x-sx0,q.y,q.r,pen,(q.x-at(z-1).x)*.8,1,hit);}o.ms=(o.ms||1.6)*.5+(performance.now()-tk)/k*.5;firme?.();o.last=[q,r];o.p=p;bury2(r,4.6);paint(q,r);
   if(q&&p>from+.4)burst(Math.random()<.35+(p-from)*.12?1:0,()=>{const k=rnd(-1,1);return{x:(q.x-20+k*30)*U,y:(q.y+14+38*(1-k*k*.6))*U,z:rnd(1,4)*U,vx:k*rnd(6,30)*U,vy:rnd(10,40)*U,vz:rnd(10,60)*U,f:2.6,l:rnd(.5,1.1),q:1.8,s:rnd(.7,1.6)*U,a:0,w:0,c:SANDC[Math.random()*5|0]}})}
  if(p>=o.out){slide=over=null;const C=$('#sealC');C.style.visibility='hidden'}}
 if(drag){const o=drag,k=clamp((now-o.t0)/o.D),r1=Math.floor(o.y0+o.f(k));if(r1>o.r)scrape(o,r1);if(k>=1||o.r>sh+8)drag=null}}
function paint(q,r){const C=$('#sealC'),g=C.getContext('2d'),s=C.width/CW,ox=(WU-390)/2,oy=(HU-780)/2,L=r.X0+sx0,T=r.Y0;g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,C.width,C.height);g.setTransform(s,0,0,s,(q.x-L)*s,(q.y-T)*s);g.rotate(q.r);g.shadowColor='rgba(44,30,16,.62)';g.shadowBlur=2.6*s;g.shadowOffsetX=SOM(2.6*s)[0];g.shadowOffsetY=SOM(2.6*s)[1];g.drawImage(half.im,-60.1,-57.1,120.2,114.2);g.shadowColor='transparent';
 g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='destination-out';g.imageSmoothingQuality='high';g.drawImage(cvM,0,0,C.width,C.height);g.globalCompositeOperation='source-over';C.style.transform=`translate(${(L-ox-21-.5)*U}px,${(T-oy-250-.5)*U}px)`;if(C.style.visibility!='visible'){C.style.visibility='visible';$('#sealB').style.visibility='hidden'}}
/* el sobre es papel: casi no pesa. Rebaja las crestas, rellena a medias los surcos y suelta lo que lleva en montoncitos sueltos */
const EW=344;
function dragEnv(t0,D,f){const y0=507+(HU-780)/2;vq(0,0);drag={t0,D,f,y0,r:Math.floor(y0),s:Math.floor(y0),c:new Float32Array(EW),d:Float32Array.from({length:EW},(_,j)=>.75+1.5*Math.pow(vq(j*.055,7),2)+1.1*Math.pow(vq(j*.19,3),2)+.34*Math.pow(vq(j*.47,11),2))};alive=true}
/* el mismo ruido suave de siempre, leído de una tabla: con cientos de miles de lecturas por segundo es lo que separa un arrastre fluido de uno a tirones */
let VT=null;const vq=(x,y)=>{if(!VT){VT=new Float32Array(65536);for(let i=0;i<65536;i++)VT[i]=h2(i&255,i>>8)}const i=Math.floor(x),j=Math.floor(y),f=x-i,g=y-j,u=f*f*(3-2*f),v=g*g*(3-2*g),a=(j&255)<<8,b=(j+1&255)<<8,c=i&255,d=i+1&255,p=VT[a|c],q=VT[b|c];return(p+(VT[a|d]-p)*u)*(1-v)+(q+(VT[b|d]-q)*u)*v};
/* el sobre es una hoja ancha y liviana: por donde pasa deja una cama lisa y apenas hundida, con las vetas largas de lo que arrastra debajo, y a los lados el reborde de arena
   que se fue apartando. Delante lleva un frente de arena suelta que llega antes que el papel y es el que se come las letras */
/* las vetas cambian despacio a lo largo del recorrido: se calculan en una fila de cada seis y entre ellas se interpolan */
const VP=6;function vetas(o,k){const V=o.v||(o.v=[]);let e=V[k&1];if(e&&e.k==k)return e.a;if(!e)e=V[k&1]={a:new Float32Array(EW+32)};e.k=k;const A=e.a,r=k*VP,s=4*vq(r*.013,5);for(let j=-16;j<EW+16;j++){const v=vq(j*.23+s,r*.010+19);A[j+16]=-1.45-.55*vq(j*.031+r*.007,r*.017+5)-.95*v*v*v-.20*(vq(j*.61,r*.024+31)-.5)}return A}
function scrape(o,r1){const x0=Math.round(195-EW/2+(WU-390)/2-sx0),C=o.c,B=16;for(let r=o.r+1;r<=r1;r++){if(r>=0&&r<sh){
  const f=sm(0,46,r-o.s),k=r*sw,wl=9*vq(r*.021,3)+3*vq(r*.09,8),wr=9*vq(r*.019,41)+3*vq(r*.10,47),vk=Math.floor(r/VP),V0=vetas(o,vk),V1=vetas(o,vk+1),vf=r/VP-vk,tr=.34*(vq(r*.085,13)-.5)+.16*(vq(r*.33,17)-.5);for(let j=-B;j<EW+B;j++){const X=x0+j;if(X<1||X>=sw-1)continue;const a=Math.min(j-wl,EW-1-j-wr),i=k+X;
   if(a<=0){/* reborde: irregular, más gordo a trechos, y se pierde hacia afuera */const u=-a/(6+7*vq(r*.05,j<0?23:29));if(u>1)continue;const q=vq(r*.043,j<EW/2?61:67),z=(.95+2.2*q*q)*(u<.3?u/.3:(1-u)/.7)*(.75+.5*VT[(r*13+j*31)&65535])*f;H[i]=Math.max(H[i],H[i]*.4+z);DG[i]=Math.min(1,DG[i]+.22*(1-u)*f);continue}
   const e=a>=11?f:sm(0,11,a)*f,t=V0[j+B]+(V1[j+B]-V0[j+B])*vf+tr,h=H[i],z=(t-h)*.86*e;H[i]=h+z;const jj=j<0?0:j>=EW?EW-1:j;if(z<0)C[jj]-=z*.42;DG[i]=DG[i]*(1-.75*e)+.05*e;
   if(C[jj]>.8&&vq(j*.11+r*.05,r*.13)>.76){const g=C[jj]*.07;H[i]+=g;C[jj]-=g}}}
  let p=C[0];for(let j=1;j<EW-1;j++){const n=C[j]+.22*(p+C[j+1]-2*C[j]);p=C[j];C[j]=Math.min(n,2.8)}}
 const a=o.r;o.r=r1;touch(a-3,r1+30);/* el frente: lenguas de arena suelta que se adelantan más en unos tramos que en otros */
  for(let j=2;j<EW-2;j++){const X=x0+j;if(X<0||X>=sw)continue;const la=9+17*vq(j*.030+3,r1*.012)+4*VT[(j*7)&65535],am=(.45+C[j])*clamp(vq(j*.045+9,r1*.018)*1.6-.25)*sm(2,30,Math.min(j,EW-1-j));if(am<.05)continue;for(let q=1;q<la;q++){const r=r1+q;if(r<0||r>=sh)break;const u=1-q/la,i=r*sw+X,h=am*.95*u*(1.5-u*.7)*(.72+.56*VT[(q*37+j*101)&65535]);MT[i*2]+=h;MT[i*2+1]=Math.min(1,MT[i*2+1]+.25*u+h*.75)}}}

/* arena que cubre la foto */
const cm=document.createElement('canvas'),cx=cm.getContext('2d',{willReadFrequently:true});let CB=[0,0,1,1],cover=0,cells=[];
/* al cambiar el tamaño de la pantalla se conserva lo que ya se había frotado */
function bury(keep){const st=$('.stage').getBoundingClientRect(),r=$('#photo').getBoundingClientRect(),P=30,on=keep&&cells.map(c=>c.on),old=keep&&cm.cloneNode();if(old)old.getContext('2d').drawImage(cm,0,0);CB=[(r.left-st.left)/U+(WU-390)/2-P,(r.top-st.top)/U+(HU-780)/2-P,r.width/U+2*P,r.height/U+2*P];cm.width=Math.round(CB[2]*.9);cm.height=Math.round(CB[3]*.9);
 cx.globalCompositeOperation='source-over';cx.fillStyle='#fff';if(old&&on.length){cx.globalCompositeOperation='copy';cx.drawImage(old,0,0,cm.width,cm.height);cx.globalCompositeOperation='source-over'}else cx.fillRect(0,0,cm.width,cm.height);cover=1;gust=null;veil=1;dirtyC=true;
 cells=Array.from({length:12*17},(_,i)=>({x:CB[0]+P+(i%12+.5)*r.width/U/12,y:CB[1]+P+(Math.floor(i/12)+.5)*r.height/U/17,on:!!on&&!!on[i]}))}
function dab(x,y,r=46,soft){const s=cm.width/CB[2],X=(x-CB[0])*s,Y=(y-CB[1])*s,R=r*s*(.92+Math.random()*.16),g=cx.createRadialGradient(X,Y,R*.1,X,Y,R);g.addColorStop(0,'rgba(0,0,0,.62)');g.addColorStop(.55,'rgba(0,0,0,.5)');g.addColorStop(1,'rgba(0,0,0,0)');
 cx.globalCompositeOperation='source-atop';cx.fillStyle=g;cx.fillRect(X-R,Y-R,2*R,2*R);if(!soft)for(const c of cells)if(!c.on&&Math.hypot(c.x-x,c.y-y)<r*.8)c.on=true;dirtyC=true}
const swept=()=>cells.filter(c=>c.on).length/cells.length;
/* al terminar, la arena que quedó encima se afloja y se escurre desde donde está: nada vuelve a taparse */
let gust=null,FO=0,GO=0,veil=1;
/* el mapa del soplo (por dónde se afloja cada grano) se va calculando de a poco mientras frotan */
let AIR=null;function airStep(all){const s=.42,w=Math.round(CB[2]*s),h=Math.round(CB[3]*s);if(!AIR||AIR.w!=w||AIR.h!=h)AIR={w,h,s,y:0,seed:Math.random()*90,in_:new Uint8Array(w*h),ft:new Int16Array(w).fill(-1),er:new Float32Array(w*h),sp:new Float32Array(w*h)};
 const o=AIR,{in_,ft,er,sp,seed}=o,a=-2*Math.PI/180,ca=Math.cos(a),sa=Math.sin(a);for(const t0=performance.now();o.y<h&&(all||performance.now()-t0<1.6);o.y++){const y=o.y;for(let x=0;x<w;x++){const X=x/s-CB[2]/2,Y=y/s-CB[3]/2,i=y*w+x;if(Math.abs(X*ca+Y*sa)<177&&Math.abs(-X*sa+Y*ca)<258){in_[i]=1;ft[x]=y}er[i]=.35+1.5*vn(x*.121+seed,y*.024)+.5*vn(x*.43,y*.071);sp[i]=.55+.9*vn(x*.186+3,y*.043+seed)}}return o}
function blow(dt){const o=gust,tk=performance.now();o.acc=(o.acc||0)+dt;dt=Math.min(.1,o.acc);o.acc=0;if(!o.g){const s=.42,w=Math.round(CB[2]*s),h=Math.round(CB[3]*s),c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(cm,0,0,w,h);const d=x.getImageData(0,0,w,h).data;
  const {in_,ft,er,sp}=airStep(true);
  Object.assign(o,{in_,ft,s,w,h,er,sp,g:Float32Array.from({length:w*h},(_,i)=>d[i*4]/255),n:new Float32Array(w*h),b:new Uint8Array(w*h)})}
 o.t+=dt;GO=sm(.1,1.5,o.t);FO+=dt*80*sm(.1,1.2,o.t);const {w,h,g,n,s,in_,ft,er,sp}=o,T=o.t,ero=.12+.95*Math.min(T,2.4)+.22*Math.max(0,T-2.4),kb=dt*ero,ka=kb*sm(.2,1.6,T);let top=0;
 for(let x=0;x<w;x++){const foot=ft[x],V=Math.min(230,34*T+120*T*T)*(.75+.5*vq(x*.064+o.seed,T*.8))*s*dt;let out=0;
  for(let y=h-1;y>=0;y--){const i=y*w+x;if(!in_[i]){const z=g[i]/(1+er[i]*ka*(1+er[i]*ka*.5));n[i]=z;if(z>top)top=z;o.b[i]=z*255;continue}const sy=y-V*sp[i],a=Math.floor(sy),f=sy-a,own=g[i]*(1-3*dt),p=a<0||!in_[a*w+x]?own:g[a*w+x],q=a+1<0||!in_[(a+1)*w+x]?own:g[(a+1)*w+x],z=(p+(q-p)*f)/(1+er[i]*kb*(1+er[i]*kb*.5));if(y==foot)out=z*V;n[i]=z;if(z>top)top=z;o.b[i]=z*255}
  if(out>.02&&x>w*.09&&x<w*.91){const X=CB[0]+x/s,Y=CB[1]+foot/s;heap(X,Y,out*1.2);if(Math.random()<out*.6)burst(1,fallen(X,Y-3,rnd(18,70),rnd(2,8)))}}
 o.ms=performance.now()-tk;o.g=n;o.n=g;for(let k=0,m=0;k<40&&m<9;k++){const i=Math.random()*w*h|0,x=i%w,y=i/w|0;if(in_[i]&&n[i]>.3&&n[i]<.72){m++;burst(1,slip(CB[0]+x/s,CB[1]+y/s,rnd(20,80)+FO*.3,(ft[x]-y)/s))}}
 if(T<1.9&&Math.random()<dt*11)suena('granos',{v:.13,r:rnd(.9,1.2),s:rnd(0,.8),d:.6});
 if(T>2.9&&!o.seen){o.seen=1;reveal()}
 // termina cuando ya no queda ni un grano a la vista: nada se corta de golpe
 if(!o.end&&(T>7||top<.12))o.end=T;if(o.end){veil=1-sm(0,1.5,T-o.end);if(T-o.end>=1.5){cover=0;gust=null;FO=GO=0;veil=1;if(!o.seen)reveal()}}}
/* un grano que resbala por la foto y cae al llegar al pie · un grano que ya va cayendo */
const slip=(x,y,v,d)=>()=>({x:x*U,y:y*U,z:0,vx:rnd(-8,8)*U,vy:v*U,vz:0,f:1.1,l:rnd(1.6,3),q:1.8,s:rnd(.8,1.9)*U,a:0,w:0,g:1,sl:{x:0,y:rnd(90,190)*U,d:d*U},c:SANDC[Math.random()*5|0]});
const fallen=(x,y,v,z)=>()=>({x:(x+rnd(-2,2))*U,y:y*U,z:z*U,vx:rnd(-16,16)*U,vy:v*U,vz:rnd(-10,40)*U,f:2.4,l:rnd(.7,1.6),q:1.6,s:rnd(.7,1.9)*U,a:0,w:0,g:1,c:SANDC[Math.random()*5|0]});
/* mientras se frota, el borde de lo destapado se va desmoronando un poco: caen granos sueltos hacia abajo */
let lastRubT=-9;
function trickle(){if(!cover||gust||seaT-lastRubT>1.5)return;for(let k=0;k<7;k++){const i=Math.random()*cells.length|0,c=cells[i],u=cells[i-12];if(!c.on||!u||u.on)continue;const x=u.x+rnd(-11,11),y=u.y+rnd(4,14);burst(2,slip(x,y,rnd(5,30),CB[1]+CB[3]-32-y));if(Math.random()<.35)dab(x,y,rnd(7,13),true);break}}
/* montoncito que crece donde cae la arena y se derrama con su pendiente */
function heap(x,y,q){x=Math.round(x-sx0+rnd(-1.5,1.5));y=Math.round(y-5+26*Math.pow(Math.random(),1.5));if(x<3||y<3||x>sw-4||y>sh-4)return;const i=y*sw+x;if(H[i]>1.1+1.3*vn(x*.045,7))return;H[i]+=q*1.5;H[i-1]+=q*.6;H[i+1]+=q*.6;H[i+sw]+=q*.6;DG[i]=Math.min(1,DG[i]+q*.8);alive=true;heapD=true}
let heapD=false;let heapN=0;const heapStep=()=>{if(!heapD||++heapN%2)return;heapD=false;const y=CB[1]+CB[3]-46;relax(CB[0]-sx0+10,y-14,CB[0]+CB[2]-sx0-10,y+66,3);touch(y-18,y+70)};

/* arena acumulada contra lo que descansa en la playa: rojo = altura, verde = objeto, azul = granos sueltos */
const dk=document.createElement('canvas'),dx=dk.getContext('2d');let dv=0,dvT=0,dp=0,dpT=0,rf=0;
const REST={/* la silueta visible del sobre, no su caja: la imagen trae 9 de margen */1:[[30,259,330,254,0,0,4]],2:[[33,196,324,444,.8,.24,23]],3:[[21,136,348,512,-2,.3,3]],4:[[27,396,336,193,-.9,.24,23]],5:[[27,198,336,466,.7,.24,23]],8:[[27,464,336,193,-.9,.24,23]],9:[[21,166,348,512,1.1,.3,3]]};
/* cuánta arena hay en cada punto de un borde */
const heapAt=(i,L,k,seed,n)=>k*(sm(.22,.85,vn(i*.017+seed,n*3.7))*.85+.06+Math.pow(Math.abs(i/L-.5)*2,9)*.45),SIDES=(n,top)=>[[n==1?.62:.40,n*17+4],[n==1?.5:.44,n*23+9],[top*.9,n*31+2],[1,n*11]];
function settle(n){const s=Math.min(1,1100/WU);dk.width=Math.round(WU*s);dk.height=Math.round(HU*s);pile(dk,dx,s,(WU-390)/2,(HU-780)/2,REST[n],n==2&&PR.length?PR.map(p=>[p.hx,p.hy]):homes(n),n);dirtyD=true}
function pile(dk,dx,s,ox,oy,rects,spots,n){dx.globalCompositeOperation='source-over';dx.fillStyle='#000';dx.fillRect(0,0,dk.width,dk.height);dx.globalCompositeOperation='lighter';
 const blob=(x,y,R,c,a)=>{const g=dx.createRadialGradient(x,y,0,x,y,R);g.addColorStop(0,`rgba(${c},${a})`);g.addColorStop(.5,`rgba(${c},${a*.52})`);g.addColorStop(1,`rgba(${c},0)`);dx.fillStyle=g;dx.fillRect(x-R,y-R,2*R,2*R)};
 for(const [x,y,w,h,rot,top,rad] of rects){const K=SIDES(n,top);dx.setTransform(s,0,0,s,ox*s,oy*s);dx.translate(x+w/2,y+h/2);dx.rotate(rot*Math.PI/180);dx.fillStyle='#0f0';dx.beginPath();dx.moveTo(0,-h/2);dx.arcTo(w/2,-h/2,w/2,h/2,rad);dx.arcTo(w/2,h/2,-w/2,h/2,rad);dx.arcTo(-w/2,h/2,-w/2,-h/2,rad);dx.arcTo(-w/2,-h/2,0,-h/2,rad);dx.fill();
  const side=(L,at,k,seed)=>{for(let i=0;i<=L;i+=3){const A=heapAt(i,L,k,seed,n);if(A<.13)continue;const [X,Y,nx,ny]=at(i),R=9+A*21,o=R*(.46-.34*A);blob(X+nx*o,Y+ny*o,R,'255,0,0',.10+.12*A);blob(X-nx*R*.3,Y-ny*R*.3,R*1.9,'0,0,255',n==1?.013:.009)}};
  side(w,i=>[i-w/2,h/2,0,1],...K[3]);side(h,i=>[-w/2,i-h/2,-1,0],...K[0]);side(h,i=>[w/2,i-h/2,1,0],...K[1]);if(top)side(w,i=>[i-w/2,-h/2,0,-1],...K[2])}
 for(const [q,[px,py]] of spots.entries()){const X=px+ox,Y=py+oy,a=[78,66,30][q]*.36,c=[78,61,34][q]*.36;dx.setTransform(s,0,0,s,0,0);dx.fillStyle='#0f0';dx.beginPath();dx.ellipse(X,Y,a*1.25,c*1.25,0,0,7);dx.fill();
  for(let k=0;k<26;k++){const t=(-.12+1.05*k/25)*Math.PI,R=5+4.5*vn(k*.3,X)+a*.10;blob(X+Math.cos(t)*(a+R*.62),Y+Math.sin(t)*(c+R*.62),R,'255,0,0',.24);blob(X+Math.cos(t)*a*.8,Y+Math.sin(t)*c*.8,R*1.8,'0,0,255',.03)}}
 dx.setTransform(1,0,0,1,0,0)}
/* con la escena cubierta de agua (ms<0) la arena ya está acomodada cuando el mar se retira; si no, se va juntando a la vista */
let slow=false;
/* lo que la marea acaba de tapar sale mojado: la mancha se seca sola y después no queda nada que dibujar */
const moja=L=>{if(calm)return;for(const e of [...L].slice(0,6)){let i=e.querySelector(':scope>.moja');if(!i){i=document.createElement('i');i.className='moja';i.setAttribute('aria-hidden','true');if(Math.random()<.5)i.style.transform='scaleX(-1)';e.prepend(i)}i.style.display='';for(const a of i.getAnimations()){a.currentTime=0;a.play()}i.onanimationend=()=>i.style.display='none'}};
let sueY=0;const seat=(n,ms)=>{sueY=0;LIM.k=LIM.on=LIM.as=LIM.ap=LIM.w=0;const k=ms<0?1:0;slow=n==2&&!k;dv=dvT=dp=dpT=k;SL.fill(0);SV.fill(0);settle(n);if(n!=3)gritSeat(n,k?0:n==2?3.9:2.4);if(!k)setTimeout(()=>{if(scene==n)dvT=dpT=1},calm?0:ms)};

/* ondas: el agua responde al dedo */
const RP=new Float32Array(40);let rpI=0,rpLast=null;
const inSea=e=>((e.clientY+OY)+(SRC?scrollY:0))/U<edge[Math.round(clamp(e.clientX/VW)*(N-1))]-4;
function ripple(e,amp){RP.set([e.clientX/U,(e.clientY+OY)/U,0,amp],(rpI++%10)*4)}
function stir(e,force){const x=e.clientX/U,y=(e.clientY+OY)/U;if(!rpLast){rpLast=[x,y];ripple(e,force);return}const X=x-rpLast[0],Y=y-rpLast[1],L=Math.hypot(X,Y);if(L<17)return;ripple(e,Math.min(force,.25+L*.012));
 const c=x/WU*(N-1),w=34/WU*(N-1),f=clamp(Y*.55,-12,14)*force;for(let i=Math.max(0,Math.floor(c-3*w));i<=Math.min(N-1,c+3*w);i++)push[i]=clamp(push[i]+f*Math.exp(-Math.pow((i-c)/w,2)),-24,30);
 if(force>.5&&Math.random()<.6)burst(2,drop(e.clientX,(e.clientY+OY),X*6*U,Y*6*U));rpLast=[x,y]}
const DROPC=['#ffffff','#e8f7ff','#c4e8fb'],drop=(x,y,vx,vy)=>()=>({x:x+rnd(-8,8)*U,y:y+rnd(-8,8)*U,z:0,vx:vx+rnd(-50,50)*U,vy:vy+rnd(-50,50)*U,vz:rnd(120,260)*U,f:1.6,l:rnd(.25,.45),s:rnd(1,2.6)*U,a:0,w:0,c:DROPC[Math.random()*3|0]});

/* partículas: cera, arena y gotas */
const fx=$('#fx'),fc=fx.getContext('2d'),fxd=Math.min(devicePixelRatio||1,2);let ps=[];
function burst(n,f){if(LIG.n)n=Math.ceil(n*(LIG.n>1?.4:.65));for(let i=0;i<n&&ps.length<(LIG.n?180:420);i++)ps.push(f(i))}
const SANDC=['#e9dcc6','#cdb793','#b59c76','#f4ebdb','#a48a66'],WAXC=['#1c5f9c','#2f7fc0','#0f4577','#5aa6df'];
let rolled=0;
function particles(dt){if(VJ){const y=sY(),d=y-rolled;rolled=y;if(d)for(const p of ps)p.y-=d}if(SRC){const v=ps.length?'visible':'hidden';if(fx.style.visibility!=v)fx.style.visibility=v;if(ps.length)fx.style.top=scrollY+'px'}if(!ps.length)return;ps=ps.filter(p=>(p.l-=dt)>0);
 for(const p of ps){p.vx*=Math.exp(-dt*p.f);p.vy*=Math.exp(-dt*p.f);if(p.sl){const o=p.sl;p.vx+=o.x*dt;p.vy+=o.y*dt;o.d-=Math.hypot(p.vx,p.vy)*dt;if(o.d<0){p.sl=null;p.z=7*U;p.vz=0;p.f=2.2;p.l=Math.max(p.l,.9)}}else{p.vz-=1500*U*dt;p.z+=p.vz*dt;if(p.z<0){p.z=0;p.vz=p.vz<-90*U&&!p.b1?-p.vz*rnd(.10,.22):0;if(p.vz){p.b1=1;p.vx*=.6;p.vy*=.6;continue}
   // el que cae sobre la foto destapada sigue resbalando; el que cae en la arena se queda y deja marca
   const X=p.x/U-CB[0]-30,Y=p.y/U-CB[1]-30;if(p.ph&&scene==3&&X>4&&Y>4&&X<CB[2]-64&&Y<CB[3]-64){p.ph=0;const c=cells[Math.floor(Y/(CB[3]-60)*17)*12+Math.floor(X/(CB[2]-60)*12)];if(!cover||c?.on){p.f=1.1;p.l+=1;p.vx*=.4;p.vy*=.3;p.sl={x:0,y:rnd(90,190)*U,d:(CB[3]-62-Y)*U};continue}}
   if(p.g&&!p.z0&&!p.ph){p.z0=1;speck(p.x/U,p.y/U,p.s/U)}p.vx*=.22;p.vy*=.22}}p.x+=p.vx*dt;p.y+=p.vy*dt;p.a+=p.w*dt*(p.z>1?1:0)}
 const [S1,S2]=SOM(1);for(const p of ps){const o=clamp(p.l*(p.q||3)),s=p.s*fxd,X=p.x*fxd,Y=p.y*fxd,Z=p.z*fxd;const shp=()=>{fc.beginPath();if(p.k){fc.moveTo(-s*.6,-s*.3);fc.lineTo(s*.2,-s*.6);fc.lineTo(s*.6,s*.2);fc.lineTo(-s*.1,s*.55)}else fc.arc(0,0,s/2,0,7);fc.fill()};fc.globalAlpha=o*.32/(1+Z*.012);fc.fillStyle='#2e2a26';fc.save();fc.translate(X+Z*.3*S1+fxd*1.2*S1,Y+Z*.25*S2+fxd*1.2*S2);fc.rotate(p.a);shp();fc.restore();
  fc.globalAlpha=o;fc.fillStyle=p.c;fc.save();fc.translate(X,Y-Z);fc.rotate(p.a);shp();fc.restore()}
 fc.globalAlpha=1}
/* migas de cera: se desprenden, caen despacio y quedan sobre la arena */
let crumbs=[],envLow=()=>0;
function crumble(){const top=(VH-780*U)/2,cx0=VW/2;for(let i=0;i<46;i++){const dust=i>19;crumbs.push({x:cx0+rnd(-50,50)*U,y:top+(397+rnd(-5,7))*U,ty:top+(530+Math.pow(Math.random(),1.5)*92)*U,vx:rnd(-46,46)*U,vy:rnd(-16,34)*U,wait:rnd(0,.42),l:0,r:(dust?rnd(.5,1.1):rnd(1.1,2.7))*U,e:rnd(.55,.95),a:rnd(0,6),w:rnd(-3,3),c:WAXC[Math.random()*4|0],sw:rnd(0,6),end:rnd(1.5,2.3)})}}
function crumbsStep(dt){if(!crumbs.length)return;const low=envLow();
 crumbs=crumbs.filter(p=>{if((p.wait-=dt)>0)return true;p.l+=dt;const air=p.y<p.ty;if(air){p.vy=(p.vy+390*U*dt)*Math.exp(-dt*.9);p.vx*=Math.exp(-dt*1.3);p.y=Math.min(p.ty,p.y+p.vy*dt);p.x+=(p.vx+Math.sin(p.l*5+p.sw)*7*U)*dt;p.a+=p.w*dt}else if(low>p.y)p.end=Math.min(p.end,p.l+.12);
  const o=clamp(p.l*9)*clamp((p.end-p.l)/.5);if(p.l>p.end)return false;const h=(p.ty-p.y)/(120*U),X=p.x*fxd,Y=p.y*fxd,r=p.r*fxd;
  fc.globalAlpha=o*.38*(1-clamp(h))+(air?0:o*.08);fc.fillStyle='#2b1f12';fc.beginPath();fc.ellipse(X+r*.45+h*9*fxd,p.ty*fxd+r*.5,r*(1.05+h),r*(.6+h*.4),0,0,7);fc.fill();
  fc.globalAlpha=o;fc.fillStyle=p.c;fc.beginPath();fc.ellipse(X,Y,r,r*p.e,p.a,0,7);fc.fill();if(r>1.4){fc.globalAlpha=o*.6;fc.fillStyle='#bfe3ff';fc.beginPath();fc.ellipse(X-r*.28,Y-r*.3,r*.34,r*.2,-.6,0,7);fc.fill()}return true});
 fc.globalAlpha=1}
let inked=false;
const rnd=(a,b)=>a+Math.random()*(b-a);
const grain=(x,y,vx,vy)=>()=>({x:x+rnd(-22,22)*U,y:y+rnd(-22,22)*U,z:0,vx:vx*rnd(.2,.75)+rnd(-60,60)*U,vy:vy*rnd(.2,.75)+rnd(-60,60)*U,vz:rnd(40,190)*U,f:3.2,l:rnd(.9,2.4),q:2.2,s:rnd(.8,2.2)*U,a:0,w:0,g:1,ph:1,c:SANDC[Math.random()*5|0]});

/* objetos del mar: el sobre los empuja al resbalar, la ola los levanta y los deja en otro sitio */
let PR=[],envB=null,envWas=0;
function homes(n){const B=(HU+780)/2,V=BOT,l=Math.max(195-WU/2,-84),lx=l+(l<-20?38:11),rx=390-lx+4;if(n==1)return[[63,679,-24],[331,685,18],[113,731,50]];if(n==2)return[[-38,B+150,-120],[430,B+150,140],[96,B+130,200]];const y=(n==4||n==8)&&WU<520?Math.max(V+8-(V-780)*.6,742+54):V-36;return[[lx,y,n%2?-52:14],[rx,y+3,n%2?64:-20],n==3?[rx-23,y-56,210]:n>4?[rx-3,y-50,n*70]:[lx+54,y+24,n*70]]}
function placeProps(n,jump){if(!PR.length)PR=$$('#props .prop').map((e,i)=>({e,s:['psh far','psh'].map(c=>{const s=document.createElement('canvas');s.className=c;e.before(s);return s}),wear:0,r:[39,33,15][i],w:[78,66,30][i],h:[78,61,34.5][i],x:0,y:0,a:0,under:false}));homes(n).forEach(([x,y,a],i)=>{const p=PR[i];Object.assign(p,{hx:x,hy:y,ha:a,k:0,hit:0,y1:null,vx:0,vy:0,va:0,ox:0,oy:0,oa:0,ou:0,ov:0,ow:0,z:0,vz:0,tx:0,ty:0,tu:0,tv:0,bx:0,by:0,ba:0,wear:0,held:null,loose:0,awake:false});shade(p);if(jump&&n!=2)Object.assign(p,{x:x+rnd(-40,40),y:y+rnd(70,150),a:a+rnd(-110,110)});drawProp(p)})}
/* la sombra se dibuja ya difuminada en un lienzo pequeño cuando cambia el tamaño; moverla después no cuesta nada */
function shade(p){if(p.su===U)return;p.su=U;const q=Math.min(2,devicePixelRatio||1),M=16;p.s.forEach((c,i)=>{const R=(i?1.6:6)*U*q,w=(p.w+2*M)*U*q,h=(p.h+2*M)*U*q;c.width=Math.ceil(w);c.height=Math.ceil(h);Object.assign(c.style,{width:(p.w+2*M)*U+'px',height:(p.h+2*M)*U+'px',margin:`${-M*U}px 0 0 ${-M*U}px`});const x=c.getContext('2d');x.shadowColor='#000';x.shadowBlur=R*2;x.shadowOffsetX=w*2;x.drawImage(p.e,M*U*q-w*2,M*U*q,p.w*U*q,p.h*U*q)})}
/* caída sobre arena: en el aire solo manda la gravedad; al tocar, la arena cede, frena en unas centésimas y se queda con casi toda la energía.
   Después el hueco se rellena despacio. Nunca rebota como una pelota ni se detiene en seco */
function fall(p,h){if(p.z>0){p.vz-=620*h;p.z+=p.vz*h;if(p.z<=0){const v=-p.vz;p.fv=v;return v}}else if(p.z<0||p.vz){const up=p.vz>0;p.vz+=(-p.z*(up?26:560)-p.vz*(up?11:48))*h;p.z+=p.vz*h;if(up&&p.z>-.03)p.z=p.vz=0}return 0}
/* roce seco: resta velocidad pareja y detiene del todo, en vez de frenar sin acabar nunca */
const rub_=(v,dry,wet,h)=>{const a=Math.abs(v);return a?v/a*Math.max(0,a-dry*h)*Math.exp(-wet*h):0};
/* lo que cae abre un hoyito y levanta un labio de arena alrededor */
function crater(p,v){const cx=p.x+p.ox+(WU-390)/2-sx0,cy=p.y+p.oy+(HU-780)/2,R=p.r*.78,q=clamp(v/110,.2,1.2);for(let k=0;k<90;k++){const a=Math.random()*6.283,d=R+Math.pow(Math.random(),1.5)*(4+9*q),X=Math.round(cx+Math.cos(a)*d),Y=Math.round(cy+Math.sin(a)*d*.92);if(X<3||Y<3||X>sw-4||Y>sh-4)continue;const i=Y*sw+X,m=(d<R+3?.55:.30)*q*Math.random();H[i]=Math.min(2.4,H[i]+m);DG[i]=Math.min(1,DG[i]+m*.7)}alive=true;relax(cx-R-14,cy-R-14,cx+R+14,cy+R+14,2);touch(cy-R-16,cy+R+16);p.wear=Math.min(.55,p.wear+q*.10)}
/* la sombra de algo que está a cierta altura, según la hora (h se mide a lo alto, como a las 3 de la tarde) */
const SOM=h=>[h*LUZ.som[0]/.861,h*LUZ.som[1]/.861];
const drawProp=p=>{const tilt=Math.abs(p.tx||0)+Math.abs(p.ty||0)>.02?`perspective(${260*U}px) rotateX(${p.tx}deg) rotateY(${p.ty}deg) `:'';p.e.style.transform=`translate(${(p.x+(p.ox||0)-p.w/2)*U}px,${(p.y+(p.oy||0)-(p.z||0)-p.h/2)*U}px) ${tilt}rotate(${p.a+(p.oa||0)}deg) scale(${1+(p.z||0)*.006})`;const z=Math.max(0,p.z||0),sh=(e,dx,dy,o)=>{e.style.transform=`translate(${(p.x+(p.ox||0)-p.w/2+dx)*U}px,${(p.y+(p.oy||0)-p.h/2+dy)*U}px) rotate(${p.a+(p.oa||0)}deg) scale(${1+z*.004})`;e.style.opacity=o};sh(p.s[1],...SOM(2.6+z*.85),.56/(1+z*.07));sh(p.s[0],...SOM(8+z*1.5),.30/(1+z*.02))};
/* la concha que se mece empuja la arena de su hueco: la amontona del lado hacia donde va y la hunde del otro */
function dig(p,dx,dy){const L=Math.hypot(dx,dy);if(L<.05)return;const cx=p.x+p.ox+(WU-390)/2-sx0,cy=p.y+p.oy+(HU-780)/2,R=p.r*.70;for(let k=0;k<44;k++){const a=k/44*6.283,q=(Math.cos(a)*dx+Math.sin(a)*dy)/L;for(let j=0;j<4;j++){const X=Math.round(cx+Math.cos(a)*(R+j*1.5)+Math.random()-.5),Y=Math.round(cy+Math.sin(a)*(R*.92+j*1.5)+Math.random()-.5);if(X<3||Y<3||X>sw-4||Y>sh-4)continue;const i=Y*sw+X,m=q*Math.min(L,2.5)*[.20,.30,.18,.07][j]*(.5+Math.random());H[i]=clamp(H[i]+(q>0?m:m*.7),-1.8,2.6);DG[i]=Math.min(1,DG[i]+Math.abs(m)*.7)}}alive=true;relax(cx-R-14,cy-R-14,cx+R+14,cy+R+14,1);touch(cy-R-14,cy+R+14);p.wear=Math.min(.55,p.wear+L*.012)}
/* surco: hunde donde pisa y amontona a los lados */
function rut(p,dy){const cx=p.x+(WU-390)/2-sx0,cy=p.y+(HU-780)/2,R=p.r*.62;for(let v=-R;v<=R*.4;v++)for(let u=-R-5;u<=R+5;u++){const X=Math.round(cx+u),Y=Math.round(cy+v);if(X<2||Y<2||X>sw-3||Y>sh-3)continue;const i=Y*sw+X,d=Math.hypot(u,v)/R;if(d<1){const z=-2.3*Math.sqrt(1-d*d)*(.7+.5*vn(X*.13,Y*.09));if(H[i]>z){H[i]+=(z-H[i])*.5;DG[i]=Math.min(1,DG[i]+.25)}}else{const f=1-(d-1)*R/5;if(f>0&&Math.abs(u)>R*.5){H[i]=Math.min(1.9*f+.2,H[i]+dy*.06*f*Math.random());DG[i]=Math.min(1,DG[i]+.04*f)}}}alive=true;relax(cx-R-7,cy-R-3,cx+R+7,cy+R*.5,1);touch(cy-R-6,cy+R+4)}
const puff=(p,n,vx,vy,k=1)=>burst(n,()=>{const a=rnd(0,6.28);return{x:(p.x+(WU-390)/2+Math.cos(a)*p.r*.8)*U,y:(p.y+(HU-780)/2+Math.sin(a)*p.r*.7+p.r*.15)*U,z:rnd(0,2)*U,vx:(Math.cos(a)*rnd(8,34)*k+vx)*U,vy:(Math.sin(a)*rnd(8,30)*k+vy)*U,vz:rnd(16,72)*k*U,f:2.6,l:rnd(.5,1.2),q:1.8,s:rnd(.6,1.6)*U,a:0,w:0,g:1,c:SANDC[Math.random()*5|0]}});
/* el sobre baja y golpea lo que encuentra. La concha recibe el golpe en su cara curva, así que sale hacia abajo y hacia fuera: rueda
   pegada al borde del papel hasta la esquina, la rodea y la arena la frena a un lado. El sobre también lo siente: se ladea un poco */
let tip=0,tipV=0;
function shove(p,i,eb,ev,h){const C=12,L=23+C,Rr=367-C,r=p.r*.86,low=eb-C+(p.x-195)*tip*.0175,qx=clamp(p.x,L,Rr),qy=Math.min(p.y,low);let nx=p.x-qx,ny=p.y-qy,g=Math.hypot(nx,ny),pen;
 if(g<.01){const b=Math.min(p.x-L,Rr-p.x);if(b<low-p.y){nx=p.x<195?-1:1;ny=0;pen=b+r+C}else{nx=0;ny=1;pen=low-p.y+r+C}}else{nx/=g;ny/=g;pen=r+C-g}
 const s=p.x<195?-1:1,hit=pen>0;
 if(hit){if(p.y1==null)p.y1=p.y;if(ny>.35){const need=Math.max(0,s>0?Rr+C+r-p.x:p.x-L+C+r),a=clamp(Math.atan2(need,Math.max(24,p.y1+[46,44,52][i]-p.y)),.30,1.28),q=.75+.5*vn(p.y*.06+i*9,i*3.1);nx=s*Math.sin(a*q);ny=Math.cos(a*q)}
  const vn_=ev*ny-(p.vx*nx+p.vy*ny);if(vn_>0){const first=!p.hit&&vn_>25,k=first?1.38:1.04;p.vx+=nx*vn_*k;p.vy+=ny*vn_*k;if(first){p.hit=1;p.vz=clamp(vn_*.42,30,85);tipV-=s*[15,11,4][i]*clamp(vn_/160,.5,1.4);puff(p,[16,13,8][i],0,vn_*.3,1.3);pisa([.75,.65,.3][i],p.x);buzz(6)}}
  p.x+=nx*pen*.35;p.y+=ny*pen*.35;p.va+=(p.vx/r*57.3*[.75,.5,1][i]-p.va)*Math.min(1,h*11)}
 else{const v=Math.hypot(p.vx,p.vy),f=Math.max(0,v-780*h)/(v||1)*Math.exp(-h*2.6);p.vx*=f;p.vy*=f;p.va*=Math.exp(-h*3.4)}
 // no se pierde fuera de la pantalla: la orilla de arena la detiene
 const lim=Math.max(9,(WU-390)/2-14);if(!hit&&(p.x<-lim||p.x>390+lim))p.vx*=Math.exp(-h*40);if(!hit&&p.y>BOT-34)p.vy*=Math.exp(-h*30);
 {const v=fall(p,h);if(v>30){crater(p,v);puff(p,Math.round(v/8),p.vx*.3,p.vy*.3)}}
 p.y+=Math.max(0,p.vy)*h;p.x+=p.vx*h;p.a+=p.va*h}
/* La ola cae sobre la playa y su peso empuja hacia abajo todo lo que hay: los botones y los enlaces (la hoja se queda en su sitio). Se recolocan cuando ya no se ven */
const EMP={L:null,d:0,a:0};
function empujaFin(){for(const o of EMP.L||[]){o.e.style.transform=o.e.style.translate=o.e.style.rotate=''}EMP.L=null;EMP.d=EMP.a=0}
/* los botones aparecen cuando el agua ya dejó libre su sitio: suben un poco, frenan solos y se quedan. Lo mueve el navegador por su cuenta (opacidad y posición), así no le quita tiempo al mar */
const BRO={t:0,n:new WeakMap},BROQ='.foot.show .btn,.foot.show .link';
if(!SRC&&!calm)document.documentElement.classList.add('brota');
function brota(dt){if(SRC||calm)return;if(!sea.ok||!ground.ok){if(seaT>1)document.documentElement.classList.remove('brota');return}
 if((BRO.t-=dt)>0)return;const p=.09-BRO.t;BRO.t=.09;let i=0;for(const e of $$('.foot .sal'))if(!e.offsetParent)e.classList.remove('sal');
 for(const e of $$(BROQ)){if(!e.offsetParent||e.classList.contains('sal'))continue;const r=e.getBoundingClientRect();if(!r.width)continue;const n=(BRO.n.get(e)||0)+p;BRO.n.set(e,n);let m=-1e9;for(let j=0;j<5;j++)m=Math.max(m,edge[clamp((r.left+r.width*(j+.5)/5)/U/WU)*(N-1)|0]);if((flood?.up||m>(r.top+OY)/U-6)&&n<9)continue;BRO.n.delete(e);e.style.animationDelay=.12*i+++'s';e.classList.add('sal')}}
function empuja(dt){brota(dt);if(SRC||calm)return;const up=flood?.up&&flood.t<50&&scene!=6;
 if(up&&flood.t<.05&&EMP.L)empujaFin();
 if(up&&!EMP.L&&flood.t<flood.d){const L=[];
  for(const e of $$(`.foot.show .btn,.foot.show .link,#s${scene} .drift .btn,#s${scene} .drift .link,#todos .btn,#todos .link`)){if(!e.offsetParent)continue;const r=e.getBoundingClientRect();L.push({e,x:r.left/U,y:(r.top+OY)/U,w:r.width/U,h:r.height/U,q:rnd(.56,.68),s:rnd(0,6.3),b:clamp(3400/(r.width/U),14,44)})}
  for(const o of L)Object.assign(o,{d:0,u:0,v:0,a:0,g:0,m:0});EMP.L=L}
 if(!EMP.L)return;
 /* al bajar la marea solo se mueve lo que sigue bajo el agua: la resaca lo devuelve a su sitio mientras lo cubre. Lo que ya quedó al aire se queda quieto donde está,
    y vuelve a acomodarse cuando otra ola lo tape */
 if(!flood||!flood.up){for(const o of EMP.L){const e=edge[clamp((o.x+o.w/2)/WU)*(N-1)|0],h=e-(o.y+o.d);o.v=0;if(h>150||Math.abs(o.d)+Math.abs(o.u)<.2&&h>0)o.d=o.a=o.u=0;else if(h>o.h*.5){const k=Math.exp(-dt*3.4*sm(o.h*.5,90,h));o.d*=k;o.a*=k;o.u*=k}}if(EMP.L.every(o=>!o.d&&!o.u))return empujaFin();if(!flood)return}
 /* igual que las conchas: nada se mueve hasta que el agua lo cubre. Se mira cuánto de cada botón está bajo el agua en cinco puntos a lo ancho; con más de la mitad cubierta
    empieza a ceder, va más despacio que la ola, se ladea hacia el lado donde cae más agua y se mece. Si la ola lo deja atrás, la arena lo frena */
 if(up)for(const o of EMP.L){const y=o.y+o.d;let c=0,l=0;for(let j=0;j<5;j++){const q=clamp((edge[clamp((o.x+o.u+o.w*(j+.5)/5)/WU)*(N-1)|0]-y)/o.h);c+=q/5;l+=q*(j-2)/6}
  const f=sm(.5,1,c),V=clamp(vel[clamp((o.x+o.u+o.w/2)/WU)*(N-1)|0],60,620);if(f>0)o.m=Math.min(1,o.m+dt*3.2);
  o.v+=(V*o.q*f-o.v)*(1-Math.exp(-dt*(f>0?7:11)));o.d+=o.v*o.m*dt;o.u+=Math.sin(seaT*2.2+o.s)*o.b*o.m*f*dt;
  o.g+=((l*260+Math.cos(seaT*1.7+o.s)*o.b*1.5)*f-o.g*(f>0?2.2:9))*dt;o.a=clamp(o.a+o.g*o.m*dt,-20,20);}
 for(const o of EMP.L){o.e.style.translate=`${(o.u*U).toFixed(2)}px ${(o.d*U).toFixed(2)}px`;o.e.style.rotate=o.a.toFixed(2)+'deg'}}
function propsStep(dt){empuja(dt);if(!PR.length||scene==6)return;const eb=envB?envB():0,ev=envB&&envWas&&dt>0?Math.max(0,eb-envWas)/dt:0;envWas=eb;const n=Math.max(1,Math.ceil(dt/.012)),h=dt/n;if(envB){for(let q=0;q<n;q++){tipV+=(-tip*70-tipV*9)*h;tip+=tipV*h}$('#env').style.rotate=Math.abs(tip)+Math.abs(tipV)>.004?tip.toFixed(3)+'deg':''}
 for(const [i,p] of PR.entries()){const x0=p.x,y0=p.y,a0=p.a,ox0=p.ox,oy0=p.oy;let moved=false;if(envB){if(p.y>(HU+780)/2+130)continue;
   for(let q=0;q<n;q++){shove(p,i,eb,ev,h);for(const o of PR)if(o!=p){const X=p.x-o.x,Y=p.y-o.y,D=Math.hypot(X,Y)||1,S=(p.r+o.r)*.78-D;if(S>0){p.x+=X/D*S*.5;p.y+=Y/D*S*.5;p.vx+=X/D*S*6;p.vy+=Y/D*S*6}}}
   const go_=Math.hypot(p.x-x0,p.y-y0);
   const dy=go_;p.q=(p.q||0)+dy;if(p.q>2.4&&p.z<2){rut(p,p.q);p.q=0}if(dy>.05&&Math.random()<.2+dy*.12)puff(p,3,p.vx*.45,p.vy*.4,.9)}
  else{const X=p.x+(WU-390)/2,Y=p.y+(HU-780)/2,e=edge[Math.round(clamp(X/WU)*(N-1))]-Y;
   if(flood?.up){if(e>-6){const v=clamp(vel[Math.round(clamp(X/WU)*(N-1))],60,620);p.k=Math.min(1,(p.k||0)+dt*3.2);p.vf=(p.vf||0)+(v*.62-(p.vf||0))*(1-Math.exp(-dt*7));p.y+=p.vf*p.k*dt;p.x+=Math.sin(seaT*2.2+p.r)*52*p.k*dt;p.a+=(p.r%2?1:-1)*(60+p.vf*.45)*p.k*dt}}
   else if(e>0||busy){/* la resaca las devuelve a su lugar solo mientras las cubre; ya al aire, se quedan donde el agua las dejó */p.vf=0;const k=1-Math.exp(-dt*(e>60?1.5:2.2));p.x+=(p.hx-p.x)*k;p.y+=(p.hy-p.y)*k;p.a+=(p.ha-p.a)*k}
   // al tocarlas se mecen en su hueco y vuelven a asentarse; no se deslizan con la tarjeta
   if(p.awake){moved=true;const go=p.held||seaT<(p.loose||0);if(go)carry(p,dt,h,n);for(let q=0;q<n;q++){const v=fall(p,h),air=p.z>0;
     if(v){crater(p,v);puff(p,Math.round(v/8),p.ou*.35,p.ov*.35+5,.6+v/220);p.tu+=clamp(p.ov*.9,-60,60)+rnd(-.35,.35)*v;p.tv+=clamp(p.ou*.9,-60,60)+rnd(-.35,.35)*v;const g=clamp(v/110,.3,1);pisa([.62,.5,.2][i]*g,p.x)}
     if(air){p.tu+=(-p.tx*34-p.tu*.8)*h;p.tv+=(-p.ty*34-p.tv*.8)*h}
     else{const deep=-p.z,D=Math.hypot(p.ox,p.oy),V=Math.hypot(p.ou,p.ov),k=p.held||!V?1:rub_(V,go?190:215,(go?2:3)+6*deep,h)/V;p.ou*=k;p.ov*=k;p.ow=rub_(p.ow,300,3.2+5*deep,h);
      // el borde de su hueco la contiene: cuanto más se aleja, más arena tiene que empujar
      if(D>9&&!go){const X=p.ox/D,Y=p.oy/D,o=p.ou*X+p.ov*Y;if(o>0){const c=o*(1-Math.exp(-(D-9)*3.2*h*4));p.ou-=X*c;p.ov-=Y*c}}
      // se mece sobre su panza: cada vaivén es más corto y más rápido, como todo lo curvo que se asienta
      const w=1/(1+.05*(Math.abs(p.tx)+Math.abs(p.ty)));p.tu+=(-p.tx*330*w-p.tu*7.5)*h;p.tv+=(-p.ty*330*w-p.tv*7.5)*h}
     p.ox+=p.ou*h;p.oy+=p.ov*h;p.oa+=p.ow*h;p.tx=clamp(p.tx+p.tu*h,-24,24);p.ty=clamp(p.ty+p.tv*h,-24,24)}
     if(go){settle_(p);p.a+=p.oa;p.ha=p.a;p.ba-=p.oa;p.oa=0}
     if(p.z<=.4){const k=1-Math.exp(-dt*26);p.bx+=(p.ox-p.bx)*k;p.by+=(p.oy-p.by)*k;p.ba+=(p.oa-p.ba)*k;p.gx=(p.gx??0)+p.ox-ox0;p.gy=(p.gy??0)+p.oy-oy0;if(Math.abs(p.gx)+Math.abs(p.gy)>.8){dig(p,p.gx,p.gy);p.gx=p.gy=0}}
     if(!go&&!p.z&&!p.vz&&Math.abs(p.ou)+Math.abs(p.ov)+Math.abs(p.ow)<.05&&Math.abs(p.tx)+Math.abs(p.ty)<.04&&Math.abs(p.tu)+Math.abs(p.tv)<.6&&Math.abs(p.ox-p.bx)+Math.abs(p.oy-p.by)<.02){p.tx=p.ty=p.tu=p.tv=p.ou=p.ov=p.ow=0;p.awake=false}}}
  if(moved||Math.abs(p.x-x0)+Math.abs(p.y-y0)+Math.abs(p.a-a0)>.01)drawProp(p)}}
/* lo que se golpea cerca se siente en la arena: la vibración llega antes a lo cercano y levanta más a lo liviano */
/* agarrar una pieza y llevarla: va detrás del dedo con su peso, no pasa por encima de la tarjeta ni de los botones y, si se suelta con
   impulso, sigue un poco. Se queda donde la dejan */
function carry(p,dt,h,n){const c=p.held,H_=(HU-780)/2,W_=(WU-390)/2;for(let q=0;q<n;q++){if(c){const w=Math.sqrt(33/p.r);p.ou+=((c.x-p.x-p.ox)*170*w-p.ou*19)*h;p.ov+=((c.y-p.y-p.oy)*170*w-p.ov*19)*h;p.ow+=(clamp((p.ou*.9+p.ov*.35)*.55,-120,120)-p.ow)*5*h}
  const V=Math.hypot(p.ou,p.ov);if(V>620){p.ou*=620/V;p.ov*=620/V}const x=p.x+p.ox+p.ou*h,y=p.y+p.oy+p.ov*h;
  const e=edge[Math.round(clamp((x+W_)/WU)*(N-1))]-H_,lo_=e+p.r*.5;if(x<-W_+p.r*.5)p.ou=Math.max(p.ou,0),p.ox+=1;if(x>390+W_-p.r*.5)p.ou=Math.min(p.ou,0),p.ox-=1;if(y>BOT-p.r*.6)p.ov=Math.min(p.ov,0),p.oy-=1;if(c&&y<lo_)p.ov=Math.max(p.ov,0),p.oy+=1}}
function settle_(p){const x=p.ox,y=p.oy,d=Math.hypot(x,y);if(!d)return;p.x+=x;p.y+=y;p.hx=p.x;p.hy=p.y;p.bx-=x;p.by-=y;p.ox=p.oy=0;p.q=(p.q||0)+d;p.gx=p.gy=0;if(p.q>2.2&&p.z<2){if(Math.random()<.6)puff(p,2,p.ou*.25,p.ov*.25,.7);p.q=0;
  for(const o of PR)if(o!=p&&!o.held){const a=o.x+o.ox-p.x,b=o.y+o.oy-p.y,D=Math.hypot(a,b)||1,S=(p.r+o.r)*.80-D;if(S>0){const i=Math.max(0,(p.ou*a+p.ov*b)/D);o.awake=true;o.loose=seaT+.45;o.ox+=a/D*S*.7;o.oy+=b/D*S*.7;o.ou+=a/D*i*.8;o.ov+=b/D*i*.8;o.ow+=rnd(-60,60);p.ou*=.82;p.ov*=.82;if(i>40)suena('vidrio',{v:.12,r:2.1,x:p.x,d:.2})}}}}
/* el dedo o el cursor pasan por encima: cada pieza responde sola, según por dónde la rozan */
function shock(x,y,k){if(busy||envB||scene==6||calm)return;for(const [i,p] of PR.entries()){if(p.held)continue;const X=p.x+p.ox-x,Y=p.y+p.oy-y,D=Math.hypot(X,Y)||1,f=1-(D-p.r)/170;if(f<=0||D<p.r)continue;setTimeout(()=>{if(busy||envB||p.z>.5||p.held)return;p.awake=true;p.vz=k*Math.min(1,f)*[.8,1.05,1.25][i];p.z=.01;p.ou+=X/D*k*.14*f;p.ov+=Y/D*k*.12*f;p.tu+=clamp(Y/D*k*1.1*f,-50,50)+rnd(-12,12);p.tv+=clamp(-X/D*k*1.1*f,-50,50)+rnd(-12,12)},D*1.6)}}
let pokeL=null,pokeP=null;
function poke(e,tap){if(busy||envB||scene==6||calm)return false;const x=e.clientX/U-(WU-390)/2,y=(e.clientY+OY)/U-(HU-780)/2,l=pokeL||[x,y],dx=clamp(x-l[0],-16,16),dy=clamp(y-l[1],-16,16);pokeL=[x,y];let hit=false;
 for(const p of PR){if(p.held)continue;const X=x-p.x-p.ox,Y=y-p.y-p.oy,R=Math.hypot(X,Y);if(R>p.r+5){/* lo que pasa cerca empuja arena contra ella: se ladea y cede un poco, según la cercanía y la prisa */const L=Math.hypot(dx,dy),f=1-(R-p.r-5)/30,to=-(X*dx+Y*dy)/(R*(L||1));if(!tap&&f>0&&L>1.2&&to>.1){const k=f*f*to*Math.sqrt(33/p.r);p.awake=true;p.ou=clamp(p.ou+dx*1.7*k,-40,40);p.ov=clamp(p.ov+dy*1.5*k,-34,34);p.tu=clamp(p.tu-dy*3.4*k,-50,50);p.tv=clamp(p.tv+dx*3.4*k,-50,50)}continue}hit=true;if(tap)pokeP=p;p.awake=true;const D=Math.hypot(X,Y)||1;
  // el toque la hace saltar hacia el lado contrario y la hunde primero donde se apretó; si ya se alejó de su sitio, tiende a volver
  if(tap){if(p.z>1)continue;const s=rnd(20,38)*Math.min(1,D/(p.r*.6));p.vz=rnd(94,122)*[.94,1,1.1][p.r>36?0:p.r>20?1:2];p.z=.01;p.ou+=-X/D*s*.22-p.ox*4.2;p.ov+=-Y/D*s*.18-p.oy*4.2;p.ow+=clamp(-X*3.2,-90,90)+rnd(-35,35);p.tu+=clamp(-Y*6,-150,150);p.tv+=clamp(X*6,-150,150);puff(p,9,0,0);pisa(.3,p.x);buzz(8);continue}
  const L=Math.hypot(dx,dy);if(L<.4)continue;const q=Math.sqrt(34/p.r);p.ou=clamp(p.ou+dx*4.6*q,-78,78);p.ov=clamp(p.ov+dy*4*q,-66,66);p.ow=clamp(p.ow+(X*dy-Y*dx)/p.r*7*q,-150,150);p.tu=clamp(p.tu-dy*5*q,-90,90);p.tv=clamp(p.tv+dx*5*q,-90,90);if(Math.random()<L*.10)puff(p,1+(L>7),dx*2.4,dy*2.4,.7)}
 return hit}

/* inclinación con el dedo. La mano no empuja de golpe: su intención se filtra dos veces (primero la fuerza y luego la hoja), por eso al entrar por un borde la hoja no salta */
const tl={x:0,y:0,tx:0,ty:0,fx:0,fy:0,vx:0,vy:0};
const sway=(tl,dt)=>{/* al irse la mano, la hoja baja con calma: el doble de lento que al levantarse */const f=1-Math.exp(-dt*(Math.abs(tl.tx)+Math.abs(tl.ty)<.02?4.2:9)),n=Math.ceil(dt/.012),q=dt/n;for(const a of ['x','y']){const v='v'+a,g='g'+a;tl[g]=(tl[g]||0)+(tl['t'+a]-(tl[g]||0))*f;tl['f'+a]+=(tl[g]-tl['f'+a])*f;for(let i=0;i<n;i++){tl[v]+=((tl['f'+a]-tl[a])*46-tl[v]*11.8)*q;tl[a]+=tl[v]*q}}};
/* bordes de la hoja: mientras se mueve quedan limpios; cuando se suelta, la hoja baja, asienta un pelo y la arena vuelve a subirse a la orilla. Lo usan la invitación, el libro y el panel.
   k = cuánto se limpió · asienta = hundimiento corto al volver a tocar la arena */
const LIM={k:0,v:0,t:0,on:0,as:0};
function limpia(o,tl,f,dt,toca,SL,SV){const m=Math.hypot(tl.x,tl.y*f),mv=Math.hypot(tl.tx,tl.ty*f)>.085,e=(a,r)=>(a-0)*Math.exp(-dt*r);
 o.v+=((mv?.75+m*1.9:0)-o.v)*(1-Math.exp(-dt*(mv?2.6:5)));
 if(mv){o.on=1;o.w=e(o.w||0,6);o.k=Math.min(1,o.k+dt*o.v)}
 /* al soltarla no hay ningún instante de «ahora se posa»: mientras la hoja termina de bajar, la arena empieza a volver, primero apenas, y la va cubriendo sin saltos */
 else{const lib=1-sm(.04,.34,m);o.w=(o.w||0)+(lib-(o.w||0))*(1-Math.exp(-dt*1.7));if(o.on&&m<.05){o.on=0;o.ap=1;toca?.()}
  o.k=clamp(o.k+dt*o.v*.4-dt*o.w*(.10+.34*sm(0,.45,o.k)));for(let i=0;i<4;i++){SL[i]=SL[i]>.05?e(SL[i],1.5*o.w):0;SV[i]=e(SV[i],5)}}
 o.ap=(o.ap||0)>.004?e(o.ap,2.6):0;o.as+=(o.ap-o.as)*(1-Math.exp(-dt*4));if(!o.ap&&o.as<.004)o.as=0;return o.k}
/* al posarse: un roce de papel sobre arena y unos pocos granos que saltan bajito por el contorno */
function posa(x,y,w,h,g){suena('papel2',{v:.14,r:.9,d:.5,lp:3000});suena('granos',{v:.10,d:.7});for(let i=0;i<9;i++)burst(1,()=>{const q=Math.random(),i=q<.3?0:q<.6?1:3,t=Math.random(),v=rnd(8,30);return{x:(x+(i==0?0:i==1?w:t*w))*U,y:(y+(i<2?h*(.25+.75*t):h))*U,z:0,vx:(i==0?-v:i==1?v:rnd(-8,8))*U,vy:(i==3?v:rnd(-3,9))*U,vz:rnd(8,38)*U,f:2.7,l:rnd(.5,1.1),q:2,s:rnd(.6,1.5)*U,a:0,w:0,g,c:SANDC[Math.random()*5|0]}})}
function tilt(dt){tl.on=Math.abs(tl.x)+Math.abs(tl.y)>.002;const e=scene==1?!envB&&$('#env'):$(`#s${scene} .tilt`);if(!e||calm)return;sway(tl,dt);{const r=REST[scene]?.[0],was=LIM.k;if(r&&!busy&&dvT>=1&&!cover){limpia(LIM,tl,1,dt,()=>posa(r[0]+(WU-390)/2,r[1]+(HU-780)/2,r[2],r[3],1),SL,SV);e.style.translate=LIM.as?`0 ${1.5*LIM.as*U}px`:'';e.style.scale=LIM.as?1-.0045*LIM.as:''}else if(busy&&LIM.k)LIM.k=Math.max(0,LIM.k-dt/.9);if(was!=LIM.k)tl.on=true}
 if(scene>1)shed(dt);else if(tl.on||tl.vx||tl.vy){const x=tl.x*U,y=tl.y*U,[a,b]=$$('#env .sh');a.style.transform=`translate(${7*U+x*-9}px,${11*U+y*-9}px) scale(1.02)`;b.style.transform=`translate(${x*-4.5}px,${y*-4.5}px)`;$('.luz i').style.transform=`translate(${x*70}px,${y*70}px)`}if(Math.abs(tl.x)+Math.abs(tl.y)+Math.abs(tl.vx)+Math.abs(tl.vy)<.002){if(e.style.transform)e.style.transform='';return}
 const z=scene==1?1.7:1;e.style.transform=`perspective(${900*U}px) rotateX(${tl.y*-3.4*z}deg) rotateY(${tl.x*4*z}deg)`;if(scene==3)$('#photo').style.setProperty('--g',tl.x.toFixed(3))}
/* la arena de encima resbala hacia el borde cuando la tarjeta se inclina, cae por el costado y se queda en el suelo.
   SL = cuánto resbaló en cada borde (izquierda, derecha, arriba, abajo); SV = su velocidad */
const SL=[0,0,0,0],SV=[0,0,0,0],due=[0,0,0,0];
function shed(dt){const r=REST[scene]?.[0];if(!r||dvT<1||cover||busy)return;pour({SL,SV,due,wv,tl,x:r[0]+(WU-390)/2,y:r[1]+(HU-780)/2,w:r[2],h:r[3],rot:r[4],K:SIDES(scene,r[5]),n:scene,g:1,f:1},dt)}
/* la misma caída para cualquier hoja, sea de la invitación o del panel. La arena arranca con más pendiente de la que necesita para seguir
   (reposo unos 34°, arranque algo mayor): por eso cae a tirones y no como un líquido */
function pour(o,dt){const {SL,SV,due,wv,tl,x,y,w,h,K,n}=o,a=w/2*.0698*tl.x,b=h/2*.0593*tl.y*o.f,Z=[a,-a,b,-b],ca=Math.cos(o.rot*Math.PI/180),sa=Math.sin(o.rot*Math.PI/180);
 for(let i=0;i<4;i++){const z=clamp(Z[i],-14,14),go=Math.max(0,(z>0?z:-z*.55)-(SV[i]>.5?1.1:1.9))*20;SV[i]+=(go-SV[i]*3.4)*dt;if(SL[i]>=34){SV[i]=0;continue}const ds=Math.min(34-SL[i],SV[i]*dt);SL[i]+=ds;const L=i<2?h:w;due[i]+=ds/34*Math.min(L,520)*.55;
  // se suelta en pequeños derrumbes: un tramo del borde cede, los granos resbalan por el papel, ganan velocidad, caen y se esparcen
  if(due[i]>wv[i]){const c=rnd(0,L),A=heapAt(c,L,...K[i],n);due[i]-=wv[i]*.5;if(A<.13)continue;due[i]-=wv[i]*.5;const m=Math.round(wv[i]*(.7+A));wv[i]=rnd(3,13);
   for(let j=0;j<m;j++)burst(1,()=>{const s=clamp(c+(Math.random()+Math.random()-1)*(9+m*1.6),0,L),d=1+Math.pow(Math.random(),1.6)*(5+15*A),[X,Y,nx,ny]=i==0?[-w/2,s-h/2,-1,0]:i==1?[w/2,s-h/2,1,0]:i==2?[s-w/2,-h/2,0,-1]:[s-w/2,h/2,0,1],X2=X-nx*d,Y2=Y-ny*d,v=SV[i]*.35+rnd(0,10),g=70+z*16+rnd(0,60),rx=nx*ca-ny*sa,ry=nx*sa+ny*ca;
    return{x:(x+w/2+X2*ca-Y2*sa)*U,y:(y+h/2+X2*sa+Y2*ca)*U,z:0,vx:(rx*v+rnd(-4,4))*U,vy:(ry*v+rnd(-4,4))*U,vz:0,f:.9,l:rnd(1.5,3.2),q:1.4,s:(Math.random()<.12?rnd(1.6,2.3):rnd(.6,1.5))*U,a:0,w:0,g:o.g,sl:{x:rx*g*U,y:ry*g*U,d:(d+1)*U},c:SANDC[Math.random()*5|0]}})}}}
const wv=[4,5,6,5];
/* granos sueltos sobre el papel. Cada uno se agarra distinto: con poca inclinación unos se quedan y otros ya resbalan; si la hoja se mueve de
   golpe saltan, y al pasar el borde caen a la arena. Viajan con la hoja porque viven en sus coordenadas. Sirve igual para la invitación y el panel */
const DROPIN=(w,h,K,n,p,near)=>{for(let q=0;q<9;q++){const i=Math.random()*4|0,L=i<2?h:w,c=rnd(0,L),A=heapAt(c,L,...K[i],n);if(A<.13&&q<8||Math.random()>L/Math.max(w,h))continue;const d=near?rnd(.5,5):1+Math.pow(Math.random(),1.8)*(6+26*A);p.x=i==0?-w/2+d:i==1?w/2-d:c-w/2;p.y=i==2?-h/2+d:i==3?h/2-d:c-h/2;break}return p};
const gritNew=(w,h,K,n,late)=>Array.from({length:Math.min(260,Math.round((w+h)*.17))},()=>DROPIN(w,h,K,n,{x:0,y:0,z:0,vx:0,vy:0,vz:0,a:0,t:late?rnd(.9,late):0,mu:rnd(70,430),s:Math.random()<.14?rnd(1.7,2.4):rnd(.7,1.6),c:SANDC[Math.random()*5|0]}));
function gritStep(o,dt){const {tl,w,h}=o,f=o.f,ax=tl.x*470,ay=tl.y*430*f,A=Math.hypot(ax,ay),ca=Math.cos(o.rot),sa=Math.sin(o.rot);let live=false;if(calm)return false;
 for(const p of o.G){if(p.t>0){p.t-=dt;if(p.t<=0){live=true;if(o.late){p.z=rnd(5,14);p.vz=0}}continue}if(p.a<1){p.a=Math.min(1,p.a+dt*4);live=true}
  const jerk=Math.abs(tl.vx*p.x*.0698+tl.vy*p.y*.0593*f);if(jerk>13&&!p.z&&Math.random()<dt*7)p.vz=jerk*rnd(.9,1.9);
  if(p.z>0||p.vz>0){live=true;p.vz-=620*dt;p.z+=p.vz*dt;p.vx+=ax*.4*dt;p.vy+=ay*.4*dt;if(p.z<=0){p.z=0;p.vz=0;p.vx*=.6;p.vy*=.6}}
  else{const v=Math.hypot(p.vx,p.vy);if(v<1.5){p.vx=p.vy=0;if(A<p.mu||Math.random()>dt*9)continue;p.vx=ax*.02;p.vy=ay*.02}
   live=true;const k=Math.max(0,1-(p.mu*.55+(vn(p.x*.09,p.y*.09)>.68?170:0))*dt/Math.max(v,4))*Math.exp(-dt*3.2);p.vx=(p.vx+(ax+rnd(-150,150))*dt)*k;p.vy=(p.vy+(ay+rnd(-150,150))*dt)*k}
  p.x+=p.vx*dt;p.y+=p.vy*dt;
  if(Math.abs(p.x)>w/2+1||Math.abs(p.y)>h/2+1){const q=o.at(p.x,p.y,0);if(q)burst(1,()=>({x:q[0]*U,y:q[1]*U,z:rnd(2,5)*U,vx:(p.vx*ca-p.vy*sa)*.8*U,vy:(p.vx*sa+p.vy*ca)*.8*U,vz:0,f:2.4,l:rnd(1.2,2.6),q:1.4,s:p.s*U,a:0,w:0,g:o.g,c:p.c}));DROPIN(w,h,o.K,o.n,p,true);p.vx=p.vy=p.vz=p.z=p.a=0;p.t=rnd(2,7);live=true}}
 return live}
/* mismo punto de vista que la hoja: su giro y su perspectiva */
const lens=(x,y,z,tl,f)=>{const a=tl.y*f*-3.4*Math.PI/180,b=tl.x*4*Math.PI/180,X=x*Math.cos(b)+z*Math.sin(b),Z=-x*Math.sin(b)+z*Math.cos(b),Y=y*Math.cos(a)-Z*Math.sin(a),Q=y*Math.sin(a)+Z*Math.cos(a),k=900/(900-Q);return[X*k,Y*k]};
function gritDraw(g,o,s){const [S1,S2]=SOM(1);for(const p of o.G){if(p.t>0)continue;const q=o.at(p.x,p.y,p.z);if(!q)continue;const X=q[0]*s,Y=q[1]*s,R=p.s*s*.5;g.globalAlpha=p.a*.42/(1+p.z*.12);g.fillStyle='#2a1d10';g.beginPath();g.arc(X+(.85+p.z*.6)*S1*s,Y+(.85+p.z*.6)*S2*s,R*1.05,0,7);g.fill();g.globalAlpha=p.a;g.fillStyle=p.c;g.beginPath();g.arc(X,Y,R,0,7);g.fill()}g.globalAlpha=1}
/* los de la hoja de cada escena */
let grit=null;
function gritSeat(n,late){grit=null;const r=REST[n]?.[0];if(!r||n<2||calm)return;const [x,y,w,h,rot,top]=r,a=rot*Math.PI/180,ca=Math.cos(a),sa=Math.sin(a),cx=x+w/2-195,cy=y+h/2-390,K=SIDES(n,top);
 grit={G:gritNew(w,h,K,n,late),late,w,h,K,n,tl,f:1,rot:a,g:1,m:null,at(u,v,z){let [X,Y]=lens(cx+u*ca-v*sa,cy+u*sa+v*ca,z,tl,1);const m=this.m;if(m)[X,Y]=[m.a*X+m.c*Y+m.e/U,m.b*X+m.d*Y+m.f/U];X+=WU/2;Y+=HU/2;return Y<edge[Math.round(clamp(X/WU)*(N-1))]+3?null:[X,Y]}}}
function gritAll(dt){if(!grit||grit.n!=scene)return false;const mv=busy||!!flood;grit.m=mv?new DOMMatrix(getComputedStyle($(`#s${scene} .drift`)).transform):null;const l=gritStep(grit,dt),t=Math.abs(tl.vx)+Math.abs(tl.vy)>.001||Math.abs(tl.fx-tl.x)+Math.abs(tl.fy-tl.y)>.002;const was=grit.was;grit.was=mv||l||t;return grit.was||was}
/* mientras el mar se retira arrastra granos y deja burbujas que se apagan sobre la arena mojada */
function undertow(dt){const m=Math.min(6,Math.round(dt*(LIG.n?110:260)));for(let k=0;k<m;k++){const x=Math.random(),e=edge[x*(N-1)|0],y=e+4+Math.pow(Math.random(),1.5)*120;if(e<-20||y>HU||y<0)continue;const b=bareF[(y/HU*gh|0)*gw+(x*gw|0)];
  if(b>.10&&b<.93)burst(1,()=>({x:x*WU*U,y:y*U,z:0,vx:rnd(-9,9)*U,vy:-rnd(26,105)*U,vz:rnd(0,16)*U,f:1.5,l:rnd(.5,1.3),q:2,s:rnd(.6,1.7)*U,a:0,w:0,c:SANDC[Math.random()*5|0]}));
  else if(b>=.93&&Math.random()<.22)burst(1,()=>({x:x*WU*U,y:(e+rnd(1,16))*U,z:0,vx:rnd(-5,5)*U,vy:-rnd(10,50)*U,vz:0,f:2,l:rnd(.25,.7),q:2.4,s:rnd(.8,2.2)*U,a:0,w:0,c:DROPC[Math.random()*2|0]}))}}
let tu=0,su_=0;const PPu=new Float32Array(12),PKu=new Float32Array(12);let veilB=1,odd=0,last=0,seaT=0,pace=[],bareT=0;
/* La nitidez es siempre la misma mientras se mira. Solo hay tres escalones (1 · 0,86 · 0,74), nunca vuelve a subir y el cambio espera a que la ola tape la pantalla:
   así nadie ve cómo se ablandan la arena y las letras. Si bajar un escalón no alivió, el freno no era la tarjeta gráfica (ahorro de batería, 30 cuadros fijos) y se deja de tocar */
const ESC=[1,.86,.74,.62];let subidas=0,holg=0;let cpu=0,cpuA=0,escN=0,paceWas=0,quieta=false;
function tune(){if(pace.length<90||quieta)return;const a=[...pace].sort((x,y)=>x-y)[pace.length*.6|0];pace=[];if(LIG.n>1)return;
 if(paceWas){const w=paceWas;paceWas=0;if(a>w.a*.95){quieta=true;escN=w.q;return}}
 /* si pasó un rato largo sobrado, en la próxima ola recupera un escalón: antes solo sabía bajar y se quedaba borroso toda la visita */if(a<.0178&&!LIG.n){if(quality<1&&!escN&&++holg>5&&subidas<2){holg=0;subidas++;escN=ESC[Math.max(0,ESC.findIndex(e=>e<=quality+.01)-1)]}}else holg=0;
 if(a>.0225&&cpuA<a*600){const q=ESC.find(e=>e<quality-.01);if(q)escN=escN&&escN<quality?escN:(tune.a=a,q)}}
function afina(){if(LIG.n&&quality>(LIG.n>1?.62:.74)&&!quieta)escN=LIG.n>1?.62:.74;if(!escN||!flood?.up||flood.t<flood.d)return;if(escN<quality)paceWas={a:tune.a,q:quality};quality=escN;escN=0;resharp=true;pace=[];if(phone)try{localStorage.setItem('va-nit',JSON.stringify({q:quality,t:Date.now()}))}catch(e){}}
let resharp=false,fxV=null,velo=false,playa=true;
/* antes de que la ola se retire se cronometra un par de cuadros, tapados por el agua de espera: un teléfono modesto empieza ya con la nitidez que aguanta,
   en vez de ir a tirones los primeros segundos. El reloj del ajuste automático la sube después si sobra */
function probe(){if(!sea.ok||!ground.ok)return;const px=new Uint8Array(4),end=()=>{for(const L of [ground,sea])L.g.readPixels(0,0,1,1,L.g.RGBA,L.g.UNSIGNED_BYTE,px)};const run=k=>{const t=performance.now();for(let i=0;i<k;i++)paint_(performance.now()+i);const c=performance.now()-t;end();const a=performance.now()-t;return[a/k,(a-c)/k]};run(1);const [ms,gpu]=[run(2),run(1)].sort((a,b)=>a[0]-b[0])[0];/* solo cuenta si quien va justo es la tarjeta gráfica: bajar la nitidez no alivia al procesador */if(ms>19&&gpu>ms*.45){quality=ms>28?ESC[2]:ESC[1];resharp=true}pace=[];probe.ms=ms}
for(const e of ['pointerdown','pointermove','touchmove'])addEventListener(e,()=>LIG.toque=performance.now(),{passive:true,capture:true});
/* un cuadro que falla no congela la playa: el siguiente ya está pedido antes de dibujar */
let hurt=0,beat=0,turn_=0;const roll=()=>{const id=++turn_;requestAnimationFrame(ms=>id==turn_&&(window.TAPADA?setTimeout(roll,300):frame(ms)))};
/* y si el navegador deja de pedir cuadros, un reloj aparte lo despierta */
setInterval(()=>{if(beat&&!document.hidden&&performance.now()-beat>700)roll()},500);
function frame(ms){roll();if(!LIG.pasa(ms))return;const t0=beat=performance.now();try{paint_(ms)}catch(e){if(hurt++<3)console.error(e)}cpu=performance.now()-t0;cpuA+=(cpu-cpuA)*.06}
/* si la arena sale negra es que su foto no llegó a la tarjeta gráfica: se vuelve a descifrar y a subir; si no hay manera, queda la foto normal */
let looks=0,lookT=0;function sound_(){if(!ground.ok||!ground.drawn||ground.healing||looks>3||seaT<lookT)return;lookT=seaT+(looks?1.5:4);const g=ground.g,p=new Uint8Array(4);let m=0;for(const [x,y] of [[.08,.04],[.5,.10],[.92,.05],[.3,.3]]){g.readPixels(ground.cv.width*x|0,ground.cv.height*y|0,1,1,g.RGBA,g.UNSIGNED_BYTE,p);m=Math.max(m,p[0]+p[1]+p[2])}
 if(m<110){if(++looks>3){ground.ok=false;ground.cv.style.visibility='hidden';return}lite=looks>1;ground.heal();sea.heal();bedL?.heal()}}
function paint_(ms){const dt=Math.min(.1,Math.max(0,ms/1000-last));const raw=ms/1000-last;if(last&&!document.hidden&&raw<.6&&cpu<60&&!LIG.reposo()){pace.push(raw);if(pace.length>90)pace.shift();tune()}if(last&&!document.hidden&&raw<1.2&&seaT>2.5)alivia(raw);afina();if(resharp){resharp=false;ground.size();sea.size();odd=0}const busy_=!!flood||bareT>0||!!gust;if(flood)bareT=3.5;else bareT-=dt;
 if(!last&&!seaT&&window.AG)seaT=Math.max(0,(performance.now()-AG.t0)/1000);last=ms/1000;seaT+=dt;if(lastRub&&performance.now()-lastRub>70){lastRub=0;brush(0)}const t=calm?3:seaT,m=water(t,dt);sandStep(dt);if(gust)blow(dt);else{trickle();if(scene==3&&cover&&!busy&&(!AIR||AIR.y<AIR.h))airStep()}heapStep();fillStep();mezcla();propsStep(dt);if(flood&&!flood.up&&scene!=6)undertow(dt);if(pulse.k<1)pulse.k=Math.min(1,pulse.k+dt/.42);
 /* mientras se levanta la solapa, un teléfono lento dibuja la playa un cuadro de cada tres: el movimiento que se mira es el del papel */const cede=ALZA&&++cedeN%3;
 if(ground.ok&&!cede){const up=sandUp()&&VJ;if(up)odd=0;const all=odd==0,va=odd;if(VJ){/* avanza siempre: antes solo lo hacía cuando no tocaba pintar, se quedaba en cero y el panel repintaba toda su arena en cada cuadro */odd++;let e=0;for(let i=0;i<N;i++)e=Math.max(e,EV[i*2]);/* al retirarse la marea se repinta el mar entero unos segundos: el agua que escurre llega más abajo que la orilla, y sin esto quedaba pintada en la página */if(flood||busy_||sea.all)sea.seco=5.5;sea.seco=(sea.seco||0)-dt;sea.part=sea.seco>0?0:Math.max(1,e+90);sea.all=false;ground.part=ground.from=0;if(flood||!damp)damp=45;else damp=Math.max(.01,damp-dt)}if(VJ?anchor()||flood&&sY()<VH&&(all||LIG.n>1||va%2==0)||(all||sY()<VH&&va%4==0)&&((ground.part=all||damp>1&&va%12==0||seaT<110&&va%48==0||groundY?0:sea.part+60),1):sands(busy_,m)){if(!ground.part)ground.toda=true;ground.draw(t)}if(VJ?anchored:true)sound_()}
 if(sea.ok&&!cede&&(!VJ||flood||sY()<VH*1.1)){const whole=!VJ&&stirs(busy_,m+110),soloOla=busy_&&!gust&&!sea.all&&!stirs.k;if(!VJ){sea.part=whole?0:Math.max(1,m+110);sea.all=false}
  /* con la ola, la arena de los objetos se repinta un cuadro sí y otro no (el que descansa la playa) y solo donde el agua deja verla */{let e=1e9;if(soloOla)for(let i=0;i<N;i+=5)e=Math.min(e,EV[i*2]);sea.piso=VJ?(flood||busy_?0:false):!whole?false:soloOla?odd%2?Math.max(0,e-300):false:0}const g=sea.g;sea.sube('E',g.RG32F,N,1,g.RG,g.FLOAT,EV);if(cover&&gust?.b){sea.bind('C');g.texImage2D(g.TEXTURE_2D,0,g.R8,gust.w,gust.h,0,g.RED,g.UNSIGNED_BYTE,gust.b)}else if(dirtyC&&cover){sea.bind('C');g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,cm);dirtyC=false}
  if(dirtyD&&dk.width>1){sea.bind('D');g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,dk);dirtyD=false}
  dv=dvT>dv?Math.min(dvT,dv+dt/(slow?3.6:1.7)):Math.max(dvT,dv-dt/(scene==1?1.25:.45));dp=dpT>dp?Math.min(dpT,dp+dt/1.7):Math.max(dpT,dp-dt/1.3);rf+=((flood?0:1)-rf)*(1-Math.exp(-dt*(flood?9:2.2)));for(let i=0;i<10;i++)RP[i*4+2]+=dt;
  su_+=((flood?.up&&scene!=6?1:0)-su_)*(1-Math.exp(-dt*(flood?.up?6:1.6)));tu+=((flood&&scene!=6?1:0)-tu)*(1-Math.exp(-dt*(flood?5:1.1)));sea.uni('TU',tu);sea.uni('SU',su_);sea.uni('DV_',calm?dvT:sm(0,1,dv));sea.uni('SUE',sueY);sea.uni('RF',rf<.02?0:rf);sea.uni('DL',scene==3||VJ?0:.115);g.uniform4fv(sea.u.RP||(sea.u.RP=g.getUniformLocation(sea.p,'RP')),RP);
  const til=$(`#s${scene} .tilt`)&&!calm&&Math.abs(tl.x)+Math.abs(tl.y)>.002;const zt=scene==1?1.7:1;sea.uni('TL',til?tl.y*-3.4*zt*Math.PI/180:0,til?tl.x*4*zt*Math.PI/180:0);sea.uni('WU',WU);{const r=REST[scene]?.[0]||[0,0,1,1];sea.uni('SL',...(scene>1?SL:[0,0,0,0]));sea.uni('LI',LIM.k);sea.uni('Q',r[0]+r[2]/2+(WU-390)/2,r[1]+r[3]/2+(HU-780)/2,r[2]/2,r[3]/2)};sea.uni('V',cover*veil);sea.uni('FO',FO);sea.uni('GO',GO);sea.uni('EB',envB?envWas+(HU-780)/2:-99);sea.uni('DP',calm?dpT:sm(0,1,dp));sea.uni('BU',scene!=6&&(flood||bareT>0)?1:0);veilB=!flood||!flood.up?1:flood.ok?0:Math.min(1,veilB+dt/.3);sea.uni('BV',veilB);{sea.uni('EM',EMP.d,EMP.a*Math.PI/180);const a=(REST[scene]?.[0]?.[4]||0)*Math.PI/180;sea.uni('QR',Math.cos(a),Math.sin(a),scene*17.3,scene>1&&scene!=6?1:0)};for(let i=0;i<3;i++){const p=PR[i];PPu.set(p?[p.hx+(WU-390)/2,p.hy+(HU-780)/2,p.bx,p.by]:[-999,-999,0,0],i*4);PKu.set(p?[p.ba*Math.PI/180,1-p.wear,p.w*.46,0]:[0,1,1,0],i*4)}g.uniform4fv(sea.u.PP||(sea.u.PP=g.getUniformLocation(sea.p,'PP')),PPu);g.uniform4fv(sea.u.PK||(sea.u.PK=g.getUniformLocation(sea.p,'PK')),PKu);sea.uni('B',...CB);sea.uni('BO',...bore);sea.draw(t)}
 if(beds.length)bedStep(dt);if(!SRC)tilt(dt),cardLife(dt);const gm=!SRC&&gritAll(dt),live=crumbs.length+ps.length>0;if(inked||gm||live){fc.clearRect(0,0,fx.width,fx.height);crumbsStep(dt);particles(dt);if(grit&&grit.n==scene)gritDraw(fc,grit,U*fxd)}inked=live;{const v=live||gm;if(v!==fxV){fxV=v;fx.style.visibility=v?'':'hidden'}const w=!!flood&&seaT>3;if(w!==velo){velo=w;document.documentElement.classList.toggle('ola',w)}const pl=!(ground.ok&&ground.drawn&&seaT>3&&!VJ&&ROLE!='panel');if(pl!==playa){playa=pl;$('#beach').style.visibility=pl?'':'hidden'}}if(swell)swell(clamp(m/FULL()))}
/* qué parte de la arena toca repintar en este cuadro */
/* mientras la arena se seca se repasa entera seguido; después, muy de vez en cuando. Siempre entera: por pedazos se veían cortes */
let secaT=0;function sands(busy_,m){odd++;if(busy_){secaT=seaT+14;if(LIG.n<2&&odd%2)return false;/* bajo el mar hondo no se ve la arena: no se pinta */let e=1e9;for(let i=0;i<N;i++)e=Math.min(e,EV[i*2]);stain(Math.max(0,e-(262-140*tu)-70),1e4)}else if(odd%3==0)stain(0,odd%(seaT<secaT?12:48)?m+70:1e4);const oy=(HU-780)/2;if(pulse.k<1||pulse.was){stain(pulse.r[1]+oy-10,pulse.r[3]+oy+14);pulse.was=pulse.k<1}
 if(spanG[1]<0)return false;ground.from=Math.max(0,spanG[0]);ground.part=Math.min(HU+2,spanG[1]);spanG[0]=1e9;spanG[1]=-1;return ground.part>ground.from}
/* con todo quieto solo se dibuja la franja del agua; la hoja, su arena y las conchas se repintan cuando algo las mueve */
let calmK='',seaN=0;function stirs(busy_,m){const k=[dvT-dv,dpT-dp,LIM.k,...SL,cover&&dirtyC,dirtyD,scene,cover*veil,sueY/9|0].join()+PR.map(p=>p.bx.toFixed(2)+p.by.toFixed(2)+p.ba.toFixed(1)+p.wear.toFixed(3)).join(),moved_=k!==calmK;calmK=k;stirs.k=moved_||envB||dv!=dvT||dp!=dpT||cover&&dirtyC||Math.abs(tl.x)+Math.abs(tl.y)>.002||tl.on;
 return busy_||sea.all||moved_||envB||dv!=dvT||dp!=dpT||rf<.985||cover&&dirtyC||Math.abs(tl.x)+Math.abs(tl.y)>.002||tl.on||(tl.on=false,++seaN%24==0)}

/* ---------- sonido: olas sintetizadas ---------- */
let ac,master,swell=null,mus=null;
const TUNE='TUNEURL';
/* un sonido incrustado en la página se lee aquí mismo: algunos sitios prohíben pedirlo como si fuera un archivo de la red */
const bytes=async u=>{if(u.startsWith('data:'))return Uint8Array.from(atob(u.slice(u.indexOf(',')+1)),c=>c.charCodeAt(0)).buffer;const r=await fetch(u);if(!r.ok)throw Error('sonido');return r.arrayBuffer()};
/* "Uno, tres, tres": melodía propia (ver codigo/melodia/componer.py); se repite cruzando el final con el comienzo */
async function music(){const g=ac.createGain(),b=await ac.decodeAudioData(await bytes(TUNE));g.gain.value=0;g.connect(master);const play=at=>{const s=ac.createBufferSource(),v=ac.createGain();s.buffer=b;s.connect(v).connect(g);v.gain.setValueAtTime(0,at);v.gain.linearRampToValueAtTime(1,at+(mus?2.5:.15));s.start(at);mus.next=at+b.duration-3.5};mus={g,play,next:0};play(ac.currentTime+.1);mus.first=ac.currentTime;setInterval(again,500)}
const again=()=>{if(ac.state!='running'||!mus)return;const t=ac.currentTime;if(t>mus.next-1.5)mus.play(Math.max(t,mus.next))};
/* suena desde que carga; si el navegador exige un toque antes de sonar, arranca con el primero, en cualquier parte */
const TAPS=['pointerdown','pointerup','touchend','click','keydown'];let muted=false,woke=0,duck=1;
const wake=()=>{if(!ac)return;if(ac.state=='running')return;ac.resume?.()?.catch?.(()=>{})};
const lit=()=>{const on=ac?.state=='running';if(on&&!woke)woke=performance.now();/* el ícono dice lo que la persona eligió: encendido desde que abre, aunque el navegador espere el primer toque para sonar */$('#sound').setAttribute('aria-pressed',!muted);TAPS.forEach(t=>(on?removeEventListener:addEventListener)(t,wake,true))};
const VOL=1.25;/* volumen de toda la mezcla; el reparto entre capas está en swell y en suena */
function startSound(){if(ac)return wake();try{navigator.audioSession&&(navigator.audioSession.type='playback')}catch(e){}try{ac=window.AC0||new (window.AudioContext||webkitAudioContext)()}catch(e){return}ac.onstatechange=lit;TAPS.forEach(t=>addEventListener(t,wake,true));wake();lit();
 master=ac.createGain();master.gain.value=VOL;/* un tope suave al final: varios sonidos juntos nunca saturan el parlante del teléfono */const lim=ac.createDynamicsCompressor();lim.threshold.value=-9;lim.knee.value=8;lim.ratio.value=8;lim.attack.value=.004;lim.release.value=.22;master.connect(lim).connect(ac.destination);
 const f=ac.createBiquadFilter(),g=ac.createGain();f.type='lowpass';f.frequency.value=1800;g.gain.value=0;/* el mar le abre un hueco a la melodía justo donde ella canta, y pierde el retumbo grave que la tapaba */const e1=ac.createBiquadFilter(),e2=ac.createBiquadFilter();e1.type='peaking';e1.frequency.value=720;e1.Q.value=.6;e1.gain.value=-6;e2.type='highpass';e2.frequency.value=95;f.connect(e1).connect(e2).connect(g).connect(master);let c=0;mar_(f);efectos();
 (async()=>{for(let i=0;i<5&&!mus;i++)try{await music()}catch(e){await new Promise(ok=>setTimeout(ok,3000))}})();swell=k=>{if(c++%6||ac.state!='running')return;const t=ac.currentTime,ap=aparta(t);if(t>foco)focoI=1e9;/* reparto medido (LUFS): efecto principal -17 a -23 · música -29 · mar con ola -34 · mar en calma -39: la melodía siempre queda por delante del mar */g.gain.setTargetAtTime((.150+k*.052)*(LUZ.noche?.85:1)*(.4+.6*duck)*(ap?.55:1),t,ap?.12:.45);if(mus?.first!=null){mus.g.gain.setTargetAtTime(.150*duck*(1-.10*k)*(ap?.66:1),t,t-mus.first<4?.6:ap?.15:.7);}f.frequency.setTargetAtTime(2600+k*5600,t,.45)};$('#sound').classList.add('show');}
let brushN=null;const brush=k=>brushN?.pon(k?.28+.72*k:0);
/* ---- sonidos reales ----
   Todo lo que se oye son grabaciones de campo (sonidos/FUENTES.md): el mar de fondo en bucle y una sola pista con los sonidos cortos en fila.
   SM dice dónde empieza y cuánto dura cada uno. Cada vez suenan un poco distintos: otra toma, otro tono, otro lado */
const SM=SNDMAP;let SB=null;
const pide=async u=>{for(let i=0;i<4;i++)try{return await ac.decodeAudioData(await bytes(u))}catch(e){await new Promise(k=>setTimeout(k,1500*(i+1)))}return null};
async function mar_(f){const b=await pide('SNDCAMA');if(!b)return;const q=ac.createBufferSource();q.buffer=b;q.loop=true;q.loopStart=.27;q.loopEnd=.27+44;q.connect(f);q.start(0,.27+Math.random()*30)}
async function efectos(){SB=await pide('SNDEFECTOS');if(!SB)return;const h=sostiene('roce',.42);brushN=h}
const lado_=x=>x==null?0:clamp((x-195)/(WU/2)*.75,-.8,.8);
/* v: volumen · r: tono · x: lugar en la playa, de izquierda a derecha · t: cuándo · lp: distancia (lo lejano pierde agudos) · d: cuánto dura · s: desde dónde de la toma */
/* los gestos finos (papel, lazo, crujido) son cortos: a igual volumen medido se oyen menos que la ola */const PLUS={papel2:1.55,tira:1.5,cruje:1.4,corcho:1.2};let foco=0,focoI=1e9;const igual=nv=>Math.min(4.5,Math.pow(10,(-17-(nv??-20))/20)),aparta=t=>t>focoI&&t<foco;
function suena(k,{v=.5,r=1,x=null,t=0,lp=0,s=0,d=0,sube=0}={}){if(!ac||!SB||ac.state!='running'||muted||document.hidden)return null;if(Array.isArray(k))k=k[Math.random()*k.length|0];const [a,L,nv]=SM[k],q=ac.createBufferSource(),g=ac.createGain(),T=ac.currentTime+t,R=r*rnd(.95,1.06),D=Math.min(d||L,L-s);q.buffer=SB;q.playbackRate.value=R;let n=q;if(lp){const f=ac.createBiquadFilter();f.type='lowpass';f.frequency.value=lp;n.connect(f);n=f}n.connect(g);n=g;let p=null;if(x!=null&&ac.createStereoPanner){p=ac.createStereoPanner();p.pan.value=lado_(x);n.connect(p);n=p}n.connect(master);
 const V=v*igual(nv)*(PLUS[k]||1)*rnd(.90,1.06),F=D/R;/* cuando suena algo que importa, el mar y la música se apartan un momento */if(v>=.40&&k!='ola1'&&k!='ola2'&&k!='resaca'){foco=Math.max(foco,T+Math.min(F,1.8));focoI=Math.min(focoI<ac.currentTime-3?1e9:focoI,T-.12)}g.gain.setValueAtTime(sube?.0001:V,T);if(sube)g.gain.linearRampToValueAtTime(V,T+sube);if(s||d&&d<L){g.gain.setValueAtTime(V,T+Math.max(sube,F*.7));g.gain.linearRampToValueAtTime(0,T+F)}q.start(T,a+s,D);return{q,g,p,calla(w=.3){try{g.gain.cancelScheduledValues(ac.currentTime);g.gain.setTargetAtTime(0,ac.currentTime,w/3);q.stop(ac.currentTime+w*2)}catch(e){}}}}
/* un sonido que dura lo que dure el gesto: el roce del dedo, el papel que gira, el sobre que resbala. pon(fuerza 0-1) lo lleva; fin() lo suelta */
function sostiene(k,vol=.4,ag=1){if(!ac||!SB)return{pon(){},fin(){}};const [a,L,nv]=SM[k];vol*=igual(nv);const q=ac.createBufferSource(),v=ac.createGain(),f=ac.createBiquadFilter();f.type='lowpass';f.frequency.value=2500;q.buffer=SB;q.loop=true;q.loopStart=a+.06;q.loopEnd=a+L-.06;v.gain.value=0;q.connect(f).connect(v).connect(master);q.start(0,a+.06+Math.random()*(L-.2));return{q,v,pon(z){const t=ac.currentTime;z=clamp(z);v.gain.setTargetAtTime(vol*z,t,z?.06:.12);f.frequency.setTargetAtTime(1800+7000*z*ag,t,.08);q.playbackRate.setTargetAtTime(.84+.26*z,t,.12)},fin(){const t=ac.currentTime;v.gain.setTargetAtTime(0,t,.10);try{q.stop(t+.8)}catch(e){}}}}
const ARENA=['arena1','arena2','arena3'],GOTA=['gota1','gota2','gota3'],GAV=['gav1','gav2','gav3'];
/* algo cae o se apoya en la arena: golpe apagado y granos que se asientan. p: peso de 0 a 1 */
const pisa=(p,x,t=0)=>{suena(ARENA,{v:.14+.48*p,r:1.45-.6*p,x,t,lp:1600+3800*p});if(p>.3)suena('granos',{v:.07+.17*p,x,t:t+.05,r:1.1,d:.5+.9*p})};
/* la ola grande: la rompiente llega con el frente; al irse queda la espuma que se deshace en la arena */
const rompe=sube=>sube?suena(['ola1','ola2'],{v:.35,s:3.4,sube:.7}):suena('resaca',{v:.27,sube:1.1,r:.94});
/* gaviotas que pasan lejos, cada tanto y nunca igual; de noche duermen */
(function canta(){setTimeout(()=>{if(!LUZ.noche&&!busy&&scene!=6)grazna(Math.random()<.5?-60:450,.6);canta()},rnd(19000,46000))})();
function grazna(x,k=1){const l=1800+2600*k;suena(GAV,{v:.24*k,x,lp:l,r:rnd(.92,1.06)});if(Math.random()<.45)suena('gav2',{v:.16*k,x:x*.7+60,lp:l,t:rnd(1.2,2.6),r:rnd(.9,1.1)})}
$('#sound').onclick=e=>{if(!ac)return startSound();if(!woke||performance.now()-woke<700)return wake();muted=!muted;if(muted)callar();lit();master.gain.setTargetAtTime(muted?0:VOL,ac.currentTime,.15)};
document.addEventListener('visibilitychange',()=>{if(ac&&woke)document.hidden?ac.suspend():wake();last=0});
const buzz=p=>navigator.userActivation?.isActive&&navigator.vibrate?.(p);

/* ---------- letras hundidas en la arena ---------- */
function box(a,w,h,r){r=Math.max(1,Math.round(r));const o=new Float32Array(a.length),k=1/(2*r+1);
 for(let y=0;y<h;y++){let s=0,i=y*w;for(let x=-r;x<=r;x++)s+=a[i+Math.min(w-1,Math.max(0,x))];for(let x=0;x<w;x++){o[i+x]=s*k;s+=a[i+Math.min(w-1,x+r+1)]-a[i+Math.max(0,x-r)]}}
 // a lo alto se recorre por filas, no por columnas: la memoria se lee seguida y cuesta varias veces menos
 const q=new Float32Array(a.length),c=new Float32Array(w);for(let y=-r;y<=r;y++){const i=Math.min(h-1,Math.max(0,y))*w;for(let x=0;x<w;x++)c[x]+=o[i+x]}
 for(let y=0;y<h;y++){const i=y*w,m=Math.min(h-1,y+r+1)*w,n=Math.max(0,y-r)*w;for(let x=0;x<w;x++){q[i+x]=c[x]*k;c[x]+=o[m+x]-o[n+x]}}return q}
/* el dibujo de todas las letras de la escena vive en una sola textura que la arena lee */
const LS=2,LW=390*LS,LH=780*LS,LB=new Uint8Array(LW*LH*2).fill(128),pulse={r:[0,0,0,0],k:1};let markL=[1e9,-1],ring=null;
function letters(){const g=ground.g;if(!dirtyL&&markL[1]<0)return;ground.bind('L');if(dirtyL)g.texImage2D(g.TEXTURE_2D,0,g.RG8,LW,LH,0,g.RG,g.UNSIGNED_BYTE,LB);else g.texSubImage2D(g.TEXTURE_2D,0,0,markL[0],LW,markL[1]-markL[0]+1,g.RG,g.UNSIGNED_BYTE,LB.subarray(markL[0]*LW*2,(markL[1]+1)*LW*2));dirtyL=false;markL=[1e9,-1]}
/* cada texto es una capa: donde dos se cruzan se suman, así ninguno recorta al vecino */
const LY=new Map;
function putL(id,x,y,w,h,A,B){const o=LY.get(id);LY.set(id,{x,y,w,h,A,B}); mixL(o?Math.min(x,o.x):x,o?Math.min(y,o.y):y,o?Math.max(x+w,o.x+o.w):x+w,o?Math.max(y+h,o.y+o.h):y+h)}
/* las capas se mezclan por filas y a ratos, unos 3 ms por cuadro: hacerlo todo de una vez dejaba el mar parado hasta 200 ms en el teléfono */
let MX=[];const mA=new Float32Array(LW),mB=new Float32Array(LW);
function mixL(x0,y0,x1,y1){x0=Math.max(0,x0|0);y0=Math.max(0,y0|0);x1=Math.min(LW,Math.ceil(x1));y1=Math.min(LH,Math.ceil(y1));if(x1>x0&&y1>y0)MX.push([x0,y0,x1,y1])}
function mezcla(){if(!MX.length)return;const t0=performance.now();let n=0;while(MX.length){const r=MX[0],[x0,ini,x1,y1]=r,L=[...LY.values()].filter(l=>l.x<x1&&l.x+l.w>x0&&l.y<y1&&l.y+l.h>ini);let y=ini;
 for(;y<y1&&(++n%16||performance.now()-t0<3);y++){mA.fill(0,x0,x1);mB.fill(0,x0,x1);for(const l of L){if(y<l.y||y>=l.y+l.h)continue;const A=l.A,B=l.B;for(let x=Math.max(x0,l.x),b=Math.min(x1,l.x+l.w),k=(y-l.y)*l.w+x-l.x;x<b;x++,k++){mA[x]+=A[k];mB[x]+=B[k]}}
  for(let x=x0,j=(y*LW+x0)*2;x<x1;x++,j+=2){const a=mA[x]*106+128,b=mB[x]*106+128;LB[j]=a<0?0:a>255?255:a;LB[j+1]=b<0?0:b>255?255:b}}
 if(y>ini){markL[0]=Math.min(markL[0],ini);markL[1]=Math.max(markL[1],y-1);stain(ini/LS+(HU-780)/2-14,y/LS+(HU-780)/2+14)}
 if(y<y1){r[1]=y;return}MX.shift()}}
const cellsOf=(id,f)=>{const [x,y,w,h]=$(id).dataset.box.split(',').map(Number),ox=(WU-390)/2,oy=(HU-780)/2,a=gw/WU,b=gh/HU;for(let j=Math.max(0,Math.floor((y+oy)*b));j<Math.min(gh,(y+h+oy)*b);j++)for(let i=Math.max(0,Math.floor((x+ox)*a));i<Math.min(gw,(x+w+ox)*a);i++)f(j*gw+i)};
const fadeL=id=>{if(pen?.id==id)pen=null;if(!ground.ok)return anim($(id),[{opacity:1},{opacity:0}],{duration:600});cellsOf(id,i=>capF[i]=0)},clearL=()=>{page_++;MX=[];pen=null;stain(0,1e4);LY.clear();LB.fill(128);dirtyL=true;capF.fill(1);ring=null;pulse.r=[0,0,0,0]};
/* el relieve de lo escrito es cuenta pura: se hace en un hilo aparte y el mar no se frena mientras tanto; si no hay hilo, se hace aquí mismo */
function carve(al,w,h,S,q){const cl=x=>x<0?0:x>1?1:x,m=new Float32Array(w*h),gr=new Float32Array(w*h);for(let i=0;i<m.length;i++){m[i]=al[i]/255;gr[i]=Math.random()-.5}
 const g1=box(gr,w,h,.8*S);for(let i=0;i<m.length;i++)m[i]=cl(m[i]+(m[i]>.02?g1[i]*1.1:0));
 const a=box(box(m,w,h,1*S*q),w,h,.9*S*q),b=box(box(m,w,h,3.6*S*q),w,h,3.2*S*q),H=new Float32Array(w*h);
 /* un dedo no aprieta parejo: el surco es más hondo donde se apoya, y la arena que aparta queda sobre todo del lado hacia donde va, en montoncitos */
 const o=Math.round(1.1*S*q)*w+Math.round(.9*S*q);for(let y=0,i=0;y<h;y++)for(let x=0;x<w;x++,i++){const X=x/S,Y=y/S,p=.5+.5*Math.sin(X*.075+1.7*Math.sin(Y*.05+X*.021)),l=.5+.5*Math.sin(X*.33+Y*.21+2*Math.sin(X*.09-Y*.13)),c=i>=o?b[i-o]:0;
  H[i]=-a[i]*(.84+.38*p)+Math.max(0,b[i]*.45+c*.62-a[i]*.92)*(.86+.62*l*l)*1.08+g1[i]*.24*Math.min(1,b[i]*3)}
 for(let k=w*h/(S*S)/(q>.8?26:15);k>0;k--){const X=Math.random()*w|0,Y=Math.random()*h|0,i=Y*w+X,e=b[i]-a[i]*.9;if(e<.10||a[i]>.35||Math.random()>e*2.6)continue;const R=(.55+Math.random()*1.15)*S,z=.30+Math.random()*.45;for(let v=-Math.ceil(R);v<=R;v++)for(let u=-Math.ceil(R);u<=R;u++){const D=(u*u+v*v)/(R*R);if(D<1&&X+u>=0&&X+u<w&&Y+v>=0&&Y+v<h)H[i+v*w+u]+=z*(1-D)}}
 return{a,g1,H}}
function sink(al,w,h,S,q){const {H}=carve(al,w,h,S,q),/* lo pequeño se hunde casi tanto como lo grande: una letra fina y poco honda no se lee sobre la arena */k=.98+q*.12;for(let i=0;i<H.length;i++)H[i]*=k;return{w,h,H,B:box(box(H,w,h,3*S),w,h,2.4*S)}}
let hand=null,handN=0,handT=0;const asks=new Map,drop_=()=>{const L=[...asks.values()];asks.clear();clearTimeout(handT);handT=0;try{hand&&hand.terminate()}catch(e){}hand=0;for(const j of L)j.ok(sink(...j.a))};
function sinkFar(...a){if(hand===null)try{hand=new Worker(URL.createObjectURL(new Blob([`${box};${carve};${sink};onmessage=e=>{const {n,a}=e.data,r=sink(...a);postMessage({n,r},[r.H.buffer,r.B.buffer])}`],{type:'text/javascript'})));hand.onmessage=e=>{const j=asks.get(e.data.n);asks.delete(e.data.n);clearTimeout(handT);handT=asks.size?setTimeout(drop_,9000):0;j?.ok(e.data.r)};hand.onerror=e=>{e.preventDefault?.();drop_()}}catch(e){hand=0}
 if(!hand)return Promise.resolve(sink(...a));return new Promise(ok=>{const n=++handN;asks.set(n,{ok,a});/* se le espera mientras siga contestando: un teléfono muy lento tarda, pero no por eso hay que cargar al hilo que dibuja */if(!handT)handT=setTimeout(drop_,handN>1?9000:4000);try{hand.postMessage({n,a})}catch(e){drop_()}})}
/* de cada texto hay un solo encargo en marcha y, si acaso, el último que llegó esperando: nunca se forma cola ni se pierde un número */
const askN={};let page_=0;
async function sinkIn(id,j){const o=askN[id]||(askN[id]={});o.next=j;if(o.on)return;o.on=true;try{while(o.next){const {p,a,x,y}=o.next;o.next=null;if(p!=page_)continue;const r=await sinkFar(...a);if(p==page_&&ground.ok)putL(id,x,y,a[1],a[2],r.H,r.B)}}finally{o.on=false}}
/* cada renglón es texto o, si es una función, un dibujo hecho con el dedo */
function etch(id,lines,box_,far){if(mudando)return;const c=box_?etch.c||(etch.c=document.createElement('canvas')):$(id),[bx,by,bw,bh]=box_||c.dataset.box.split(',').map(Number),deep=ground.ok,S=deep?LS:U*Math.min(2,devicePixelRatio||1),w=Math.round(bw*S),h=Math.round(bh*S);
 if(deep)c.style.visibility='hidden';else Object.assign(c.style,{visibility:'',left:bx*U+'px',top:by*U+'px',width:bw*U+'px',height:bh*U+'px'});c.width=w;c.height=h;const x=c.getContext('2d',{willReadFrequently:true});x.textAlign='center';x.fillStyle=x.strokeStyle='#fff';x.lineJoin=x.lineCap='round';
 if(typeof lines=='function'){lines(x,S);lines=[]}else for(const R_ of lines){if(typeof R_=='function'){x.globalAlpha=1;R_(x,S);continue}const [t,fs,y,X=bw/2,lw=0,al=1]=R_;x.globalAlpha=al;x.font=`700 ${fs*S}px KalamSand`;const mt=x.measureText(t),ox=X*S-(mt.actualBoundingBoxRight-mt.actualBoundingBoxLeft)/2;x.fillText(t,ox,y*S);if(lw){x.lineWidth=lw*S;x.strokeText(t,ox,y*S)}}
 const q=Math.min(1,Math.max(.5,Math.max(0,...lines.map(l=>+l[1]||0))/80+.10)),im=x.getImageData(0,0,w,h),al=new Uint8Array(w*h);for(let i=0;i<al.length;i++)al[i]=im.data[i*4+3];
 if(deep){if(id=='#e-ring')return far?sinkFar(al,w,h,S,q):sink(al,w,h,S,q);return sinkIn(id,{p:page_,a:[al,w,h,S,q],x:bx*S,y:by*S})}
 const {a,g1,H}=carve(al,w,h,S,q);
 const io=Math.round(3.4*S*q),jo=Math.round(4.2*S*q);
 for(let y=0;y<h;y++)for(let X=0;X<w;X++){const i=y*w+X,e=2,l=H[i-(X>=e?e:0)],r=H[i+(X<w-e?e:0)],u=H[y>=e?i-e*w:i],d=H[y<h-e?i+e*w:i];
  const g=((r-l)*.75+(d-u))*S*.40*(.5+q*.5),s=g*(g<0?1.15:.8)-a[i]*(.62-q*.30)-a[i]*(1-(X>=io&&y>=jo?a[i-jo*w-io]:0))*.30+g1[i]*a[i]*.62,j=i*4;
  if(s<0){im.data[j]=66;im.data[j+1]=46;im.data[j+2]=25;im.data[j+3]=Math.min(205,-s*265)}else{im.data[j]=255;im.data[j+1]=249;im.data[j+2]=236;im.data[j+3]=Math.min(180,s*225)}}
 x.putImageData(im,0,0)}
let shown={};/* entre que el mar borra la arena y aparece la escena siguiente nadie escribe: lo que se escribiera ahí quedaba en la escena nueva */let mudando=false;
const RC=[195,198,94],spot=z=>{const a=z/60*2*Math.PI-Math.PI/2;return[RC[0]+Math.cos(a)*RC[2],RC[1]+Math.sin(a)*RC[2]]};
/* la piedra del anillo: un corazón abierto en la arena, justo donde empieza y termina cada vuelta */
const gema=(x,S)=>{x.save();x.translate((RC[0]-65)*S,(RC[1]-RC[2]-13-76)*S);x.scale(S,S);x.lineWidth=2.7;x.globalAlpha=1;x.beginPath();x.moveTo(0,8);x.bezierCurveTo(-4,4.4,-10,.8,-10,-4);x.bezierCurveTo(-10,-9.6,-2.6,-10.6,0,-4.6);x.bezierCurveTo(2.6,-10.6,10,-9.6,10,-4);x.bezierCurveTo(10,.8,4,4.4,0,8);x.closePath();x.stroke();x.restore()};
/* cada minuto la concha, dando la vuelta, dibuja un anillo en la arena. Un surco muy leve marca el camino y el hondo es el que ella va abriendo. Ni el radio ni el ancho son
   perfectos: siguen una mano que duda un poco, igual en los dos para que coincidan */
/* antes del primer salto solo hay doce puntitos, como en una esfera: el resto del círculo lo hace la concha con sus huellas */
const ringOf=deep=>etch('#e-ring',(x,S)=>{gema(x,S);for(let i=5;i<60;i+=5){const [X,Y]=spot(i),b=i%15==0;x.globalAlpha=deep?1:.26;x.beginPath();x.arc((X-65)*S,(Y-76)*S,(b?4.2:3)*S*(deep?1:.92),0,7);x.fill()}},null,true);
async function dial(z){if(!ground.ok)return;let c=dial.c;if(!c){const p=page_;ring=null;c=[await ringOf(0)];dial.c=c;if(p!=page_||scene!=4||!ground.ok||ring)return;if(z<60&&shown.e!=null)z=shown.e}ring={A:Float32Array.from(c[0].H),B:Float32Array.from(c[0].B),w:c[0].w,h:c[0].h,D:[]};const me=ring;for(let i=1;i<=z;i++){dent(i,true);if(i%7==0){await nap();if(ring!==me||scene!=4)return}}putL('ring',130,152,c[0].w,c[0].h,ring.A,ring.B)}
/* cada salto cae de otra manera: de lleno con sus costillas, de canto, sobre la charnela o rodando un poco */
const step_=(x,S,i)=>{const q=h2(i,31),R=(i%5?4.3:5.1)+h2(i,17)*.9;x.translate(11*S,11*S);x.rotate((i*6-90+h2(i,5)*80-40)*Math.PI/180);x.scale(S,S);
 if(q<.40){x.globalAlpha=.55;x.beginPath();x.moveTo(0,R*.75);x.arc(0,R*.1,R,Math.PI*1.08,Math.PI*1.92);x.closePath();x.fill();x.globalAlpha=1;x.lineWidth=.75;for(let k=-2;k<=2;k++){const a=k*.42+(h2(i,k+9)-.5)*.12;x.beginPath();x.moveTo(0,R*.7);x.lineTo(Math.sin(a)*R,R*.1-Math.cos(a)*R);x.stroke()}}
 else if(q<.62){x.lineWidth=1.9;x.beginPath();x.arc(0,R*.55,R*1.05,Math.PI*1.12,Math.PI*1.88);x.stroke();x.globalAlpha=.4;x.beginPath();x.arc(0,R*.5,R*.7,Math.PI*1.1,Math.PI*1.9);x.fill()}
 else if(q<.82){x.globalAlpha=.85;x.beginPath();x.ellipse(0,0,R*.62,R*.86,0,0,7);x.fill();x.globalAlpha=1;x.beginPath();x.arc(0,R*.62,R*.34,0,7);x.fill()}
 else{x.globalAlpha=.8;x.beginPath();x.ellipse(-R*.2,0,R*.72,R*.56,.3,0,7);x.fill();x.globalAlpha=.45;x.beginPath();x.ellipse(R*.78,R*.12,R*.40,R*.26,.5,0,7);x.fill();x.globalAlpha=.9;x.beginPath();x.arc(-R*.72,-R*.05,R*.24,0,7);x.fill()}};
/* cada huella guarda su propio relieve, así puede borrarse sola sin tocar a las demás */
function press(d,ka,kb){const {o,bx,by}=d,w=ring.w;for(let y=0;y<o.h;y++)for(let x=0;x<o.w;x++){const X=x+(bx-65)*LS,Y=y+(by-76)*LS;if(X<0||Y<0||X>=w||Y>=ring.h)continue;const k=Y*w+X,j=y*o.w+x;ring.A[k]+=o.H[j]*ka;ring.B[k]+=o.B[j]*kb}}
function dent(i,q){if(!ring||ring.D.some(d=>d.i==i&&d.t==null))return;const [X,Y]=spot(i),bx=Math.round(X-11),by=Math.round(Y-11),e=etch('#e-ring',(x,S)=>step_(x,S,i),[bx,by,22,22]),d={i,o:{w:e.w,h:e.h,H:Float32Array.from(e.H),B:Float32Array.from(e.B)},bx,by,a:1.15,b:1.15,t:null};press(d,d.a,d.b);ring.D.push(d);
 if(!q)mixL(bx*LS,by*LS,(bx+22)*LS,(by+22)*LS)}
/* al pasar por el punto de partida, la vuelta anterior se va borrando por delante de la concha: primero se desmoronan los filos y luego se rellena el hoyo */
function refill(){if(ring)for(const d of ring.D)if(d.t==null)d.t=seaT+.25+d.i*.16}
let fillT=0;function fillStep(){if(!ring||scene!=4||seaT-fillT<.066)return;fillT=seaT;let done=false;for(const d of ring.D){if(d.t==null||seaT<d.t)continue;const k=(seaT-d.t)/3.2,a=1.15*(1-sm(0,.8,k)),b=1.15*(1-sm(.15,1,k));if(d.a-a<.012&&d.b-b<.012&&k<1)continue;press(d,a-d.a,b-d.b);d.a=a;d.b=b;mixL(d.bx*LS,d.by*LS,(d.bx+22)*LS,(d.by+22)*LS);if(k>=1)d.x=done=true}if(done)ring.D=ring.D.filter(d=>!d.x)}
/* salto con peso: se agacha, vuela en parábola, cae y se mece hasta quedarse quieta; al salir y al caer levanta un poco de arena */
function hop(z,force){const e=$('#pearl'),q=z=>{const [x,y]=spot(z);return[x-12.5,y-13]},[x1,y1]=q(z),r=z*6-90;e.style.transform=`translate(${x1*U}px,${y1*U}px) rotate(${r}deg)`;if(force||calm)return;const [x0,y0]=q(z-1),A=.13,L=.60,D=640,dirx=(x1-x0)/12,diry=(y1-y0)/12;
 e.animate(path(k=>{const a=k<A?Math.sin(Math.PI*k/A):0,u=clamp((k-A)/(L-A)),H=4*u*(1-u),c=k>L?(k-L)/(1-L):0,w=c?Math.exp(-4.2*c)*Math.sin(c*15)*7*(1-c):0,sq=a*.05+(c?Math.exp(-9*c)*.07:0),M=10*H;
  return{transform:`translate(${(x0+(x1-x0)*u)*U}px,${(y0+(y1-y0)*u-M+a*.8)*U}px) rotate(${r-6+6*u-a*5+9*Math.sin(Math.PI*u)+w}deg) scale(${1+.13*H+sq},${1+.13*H-sq})`,filter:`drop-shadow(${SOM(2+M*.95)[0]*U}px ${SOM(2+M*.95)[1]*U}px ${(1.5+2.2*H)*U}px rgba(60,44,26,${.6-.26*H}))`}},40),{duration:D,easing:'linear'});
 const at=(z,n,f,v)=>{if(scene!=4||busy)return;const [X,Y]=spot(z),ox=(WU-390)/2,oy=(HU-780)/2;burst(n,i=>{const a=i/n*6.283+rnd(-.35,.35),s=rnd(v*.35,v);return{x:(X+ox+Math.cos(a)*5)*U,y:(Y+oy+4+Math.sin(a)*3.4)*U,z:0,vx:(Math.cos(a)*s+dirx*f)*U,vy:(Math.sin(a)*s*.75+diry*f)*U,vz:rnd(28,82)*U,f:2.4,l:rnd(.55,1.25),q:2,s:rnd(.5,1.25)*U,a:0,w:0,g:1,c:SANDC[Math.random()*5|0]}})};
 setTimeout(()=>at(z-1,7,-22,20),D*A);setTimeout(()=>{if(scene!=4||busy)return;dent(z);at(z,14,12,46);at(z,8,20,20)},D*L)}
/* al llegar la escena, cada texto se escribe en un cuadro distinto (bajo el agua) para no frenar el mar */
/* todo lo que va dentro del anillo queda en su centro exacto: se mide la tinta de cada renglón, no su caja, y el bloque entero se reparte igual arriba y abajo */const centra=(...R)=>{const x=centra.x||(centra.x=document.createElement('canvas').getContext('2d')),g=9,M=R.map(([t,f])=>{x.font=`700 ${f*4}px KalamSand`;const m=x.measureText(t);return[m.actualBoundingBoxAscent/4,m.actualBoundingBoxDescent/4]});let y=75-(M.reduce((a,m)=>a+m[0]+m[1],0)+g*(R.length-1))/2;return R.map(([t,f,w],i)=>{const b=y+M[i][0];y=b+M[i][1]+g;return[t,f,b,,w||0]})};
function tick(force){if(scene!==4||mudando)return;let lag=0;const ms=WEDDING-NOW(),put=(id,v,l)=>{if(force||shown[id]!==v){shown[id]=v;if(force)setTimeout(()=>{if(scene===4&&shown[id]===v)etch(id,l)},lag+=40);else etch(id,l);return true}},P=$('#pearl');
 if(ms<=0){const A=after(),D=Math.floor(-ms/864e5),yr=Math.floor(D/365.25),n=yr||D;P.hidden=true;if(force)dial(60);else if(shown.e!=null&&shown.e<99)fiesta();shown.e=99;const [a,b,c]=!A?['Llegó el día','¡Hoy!']:!D?['','¡Ayer!']:['Hace',String(n),yr?yr==1?'año':'años':D==1?'día':'días'];put('#e-d',b,c?centra([a,28],[b,b.length>2?68:84,1],[c,30]):a?centra([a,22],[b,54]):centra([b,54]));put('#e-pie',A?1:0,A?[['nos casamos',36,38]]:[]);for(const i of ['#e-h','#e-m','#e-s'])put(i,'x',[]);const t=A?`${[a,b,c].filter(Boolean).join(' ')} nos casamos`:'Llegó el día de la boda';if($('#live').textContent!==t)$('#live').textContent=t;return}
 const T_=today(),M_=DIA(WEDDING)-DIA(NOW())==1,near_=T_||M_,s=Math.floor(ms/1000),d=Math.floor(s/86400),h=Math.floor(s/3600)%24,m=Math.floor(s/60)%60,z=s%60,e=59-z;P.hidden=!ground.ok;
 if(force){dial(e);hop(e,true)}else if(shown.e!==e){const n=(e-shown.e+60)%60;/* al cerrar la vuelta el corazón suelta unos granos y los pasos viejos se van borrando */if(e<shown.e){refill();if(!busy&&!calm)setTimeout(()=>scene==4&&!busy&&burst(22,i=>{const a=i/22*6.283,x=10*Math.sin(a)**3,y=-(8*Math.cos(a)-3*Math.cos(2*a)-1.2*Math.cos(3*a));return{x:(RC[0]+(WU-390)/2+x)*U,y:(RC[1]-RC[2]-14+(HU-780)/2+y)*U,z:0,vx:x*rnd(2,4)*U,vy:y*rnd(2,4)*U,vz:rnd(50,120)*U,f:1.9,l:rnd(.7,1.4),q:2,s:rnd(.7,1.6)*U,a:0,w:0,g:1,c:SANDC[Math.random()*5|0]}}),400)}if(n>4)dial(e);else for(let i=1;i<n;i++)dent((shown.e+i)%60);hop(e);/* un salto que cayó mientras la escena todavía entraba no dejó huella: se completa, para que el camino no quede cortado */if(ring&&!busy)for(let i=1,f=0;i<e-1&&f<2;i++)if(!ring.D.some(d=>d.i==i&&d.t==null)){dent(i);f++}}shown.e=e;
  /* dentro del anillo, solo los días; horas, minutos y segundos van debajo, cada uno con su palabra. Solo se vuelve a escribir el que cambia */
  {const c=near_?'Nos casamos':d==1?'Falta':'Faltan',H=near_?Math.floor(s/3600):h,p=v=>String(v).padStart(2,'0');put('#e-d',T_?'hoy':M_?'man':d,T_?centra([c,23],['¡Hoy!',58]):M_?centra([c,23],['¡Mañana!',40]):centra([c,28],[String(d),d>99?68:84,1],[d==1?'día':'días',30]));
   const q=(v,w)=>[[p(v),42,31,,.7],[w,26,57]];put('#e-h',H,q(H,H==1?'hora':'horas'));put('#e-m',m,q(m,'min'));put('#e-s',z,q(z,'seg'))}
 const t=`${near_?T_?'La boda es hoy. ':'La boda es mañana. ':''}Faltan ${d?d+(d==1?' día, ':' días, '):''}${h} horas y ${m} minutos para la boda`;if($('#live').textContent!==t)$('#live').textContent=t}
setInterval(tick,200);
/* si la cuenta llega a cero con alguien mirando, la arena salta alrededor de todo el reloj */
function fiesta(){if(calm)return;buzz([20,60,20,60,40]);suena('granos',{v:.5});pisa(.9);suena(GAV,{v:.36,t:.6});for(let i=0;i<60;i++)setTimeout(()=>{if(scene!=4||busy)return;const [X,Y]=spot(i);burst(8,()=>({x:(X+rnd(-3,3))*U,y:(Y+rnd(-3,3))*U,z:0,vx:((X-RC[0])*rnd(.1,.6)+rnd(-14,14))*U,vy:((Y-RC[1])*rnd(.1,.6)+rnd(-14,14))*U,vz:rnd(110,260)*U,f:1.2,l:rnd(.9,1.8),q:1.7,s:rnd(1,2.8)*U,a:0,w:0,g:1,c:SANDC[Math.random()*5|0]}))},i*22)}
/* al cambiar de etapa (cierra la lista, llega el día, pasa la boda) o de luz, la página abierta se pone al día sola */
let stageK='',luzN=0;setInterval(()=>{if(ROLE=='panel'||busy||document.hidden)return;const k=stage_();if(stageK&&k!=stageK&&!edit&&!sending){dress();if(after()&&G&&scene!=9&&!(scene==7&&modo=='escribir')){stageK=k;return go(9)}if(scene==5){foot5();HINT[5]()}}stageK=k;if(++luzN%6==0){const a=LUZ.rgb.join();LUZ.set();if(a!=LUZ.rgb.join()){stain(0,1e4);sea.all=true;noche_()}}},10000);
const PAPEL={};async function tintes(){const k=LUZ.noche?'noche':LUZ.h>16.2?'tarde':LUZ.h<7.6?'alba':'',T={noche:'#dbdbdd',tarde:'#fffaf0',alba:'#fffdf8'}[k];for(const e of $$('.letter,.sheet')){e.style.backgroundImage='';if(!T)continue;const u=getComputedStyle(e).backgroundImage.match(/url\("?(.*?)"?\)/)?.[1];if(!u)continue;try{const b=await(PAPEL[k+u]||(PAPEL[k+u]=(async()=>{const i=new Image;i.src=u;await i.decode();const c=document.createElement('canvas'),g=c.getContext('2d');c.width=i.naturalWidth;c.height=i.naturalHeight;g.drawImage(i,0,0);g.globalCompositeOperation='multiply';g.fillStyle=T;g.fillRect(0,0,c.width,c.height);g.globalCompositeOperation='destination-in';g.drawImage(i,0,0);const o=await new Promise(r=>c.toBlob(r,'image/webp',.92));c.width=1;const l=URL.createObjectURL(o),z=new Image;z.src=l;await z.decode();return l})()));e.style.backgroundImage=`url("${b}")`}catch(x){}await nap()}}
const noche_=()=>{secaH();if(ROLE!='panel')setTimeout(()=>tintes(),seaT>5?0:1200);const c=document.documentElement.classList;c.toggle('noche',LUZ.noche);c.toggle('tarde',!LUZ.noche&&LUZ.h>16.2);c.toggle('alba',!LUZ.noche&&LUZ.h<7.6)};
noche_();if(ROLE!='panel'){/* el navegador guarda la página unos minutos: si hay una versión más nueva se abre esa, una sola vez y solo mientras carga */
 const ESTA='VERSIONID';if(!window.MOCKAPI&&ESTA[0]!='V')(async()=>{try{const v=(await(await fetch((ROLE=='libro'?'../':'')+'version.txt',{cache:'no-store'})).text()).trim();if(/^[0-9a-f]{8}$/.test(v)&&v!=ESTA&&!up_ok&&sessionStorage.getItem('va-nv')!=v){sessionStorage.setItem('va-nv',v);location.reload()}}catch(e){}})();
 if(!window.MOCKAPI&&ROLE!='libro')(async()=>{try{const t0=Date.now(),r=await fetch('version.txt',{method:'HEAD',cache:'no-store'}),d=Date.parse(r.headers.get('date')||'');if(r.ok&&d&&!+r.headers.get('age')&&Math.abs(d-(t0+Date.now())/2)>12e4){skew=d-(t0+Date.now())/2;dress();if(scene==4)tick(true)}}catch(e){}})()}

/* ---------- gestos ---------- */
let ptr=null,lastRub=0;
addEventListener('pointerdown',e=>{if(SRC||e.target.closest('button,a,input,textarea,label'))return;ptr={id:e.pointerId,x:e.clientX,y:(e.clientY+OY),t:performance.now()};
 pokeL=null;const el=e.target.closest('#card,#photo,#album,.sheet,#env');if(!el&&poke(e,true)){ptr.k='poke';ptr.p=pokeP;ptr.x0=e.clientX;ptr.y0=e.clientY}else if(!busy&&inSea(e)){ptr.k='sea';rpLast=null;stir(e,1);burst(9,drop(e.clientX,(e.clientY+OY),0,0));suena(GOTA,{v:.38,x:e.clientX/U-(WU-390)/2})}else if(scene==3&&cover&&!gust&&inCover(e)){ptr.k='rub';rub(e.clientX,(e.clientY+OY))}else if(el){ptr.k='tilt';aim(e);if(scene==2&&!busy){const v=$('#card .vine').getBoundingClientRect(),x=(e.clientX-v.left)/v.width,y=e.clientY-v.top-v.height/2;if(x>0&&x<1&&Math.abs(y)<v.height*1.1){pluck(x,y>0?-95:95);buzz(6)}}}
 else if(!busy&&!calm&&ground.ok&&scene!=6&&!e.target.closest('.foot'))ptr.k='sand'});
const inCover=e=>{const x=e.clientX/U-CB[0],y=(e.clientY+OY)/U-CB[1];return x>0&&y>0&&x<CB[2]&&y<CB[3]};
const aim=e=>{tl.tx=clamp((e.clientX-VW/2)/(170*U),-1,1);tl.ty=clamp(((e.clientY+OY)-VH/2)/(280*U),-1,1)};
/* el cursor pesa menos cuanto más lejos del centro de la hoja y se desvanece alrededor de ella: cruzar el borde no enciende ni apaga nada */
function roza(e){const r=REST[scene]?.[0];if(!r){tl.tx=tl.ty=0;return}const x=(e.clientX/U-(WU-390)/2-r[0]-r[2]/2)/(r[2]/2),y=((e.clientY+OY)/U-(HU-780)/2-r[1]-r[3]/2)/(r[3]/2),o=Math.hypot(Math.max(0,Math.abs(x)-1)*r[2]/2,Math.max(0,Math.abs(y)-1)*r[3]/2),w=1-sm(0,95,o),s=v=>v/Math.sqrt(1+v*v*.9);tl.tx=.82*w*s(x);tl.ty=.82*w*s(y)}
function rub(x,y){const dx=x-ptr.x,dy=y-ptr.y,L=Math.hypot(dx,dy),n=Math.max(1,Math.ceil(L/(9*U)));for(let i=1;i<=n;i++)dab((ptr.x+dx*i/n)/U,(ptr.y+dy*i/n)/U);
 const now=performance.now(),dt=Math.max(8,now-ptr.t)/1000;lastRubT=seaT;if(L>2)burst(6,grain(x,y,clamp(dx/dt,-700*U,700*U),clamp(dy/dt,-700*U,700*U)));if(L>1){lastRub=now;brush(clamp(L/dt/(900*U)))}ptr.x=x;ptr.y=y;ptr.t=now}
addEventListener('pointermove',e=>{/* los objetos no se arrastran ni se empujan: solo responden cuando se tocan */if(ptr?.k=='poke')return;if(!ptr){if(e.pointerType==='mouse'&&!busy&&inSea(e))stir(e,.45);if(e.pointerType==='mouse'&&!busy){if(cover)tl.tx=tl.ty=0;else roza(e)}return}if(e.pointerId!==ptr.id)return;
 const ev=e.getCoalescedEvents?.()||[],L=ev.length?ev:[e];if(ptr.k=='rub'){if(cover&&!gust){for(const q of L)rub(q.clientX,(q.clientY+OY));if(swept()>.72)wash()}}else if(ptr.k=='sea'){for(const q of L)if(inSea(q))stir(q,1)}else if(ptr.k=='tilt')aim(e)});
const lift=e=>{if(!ptr||e.pointerId!==ptr.id)return;const k=ptr.k;tl.tx=tl.ty=0;if(ptr.p?.held){ptr.p.held=null;ptr.p.loose=seaT+.6}if(k=='rub'&&cover&&!gust&&swept()>.52)wash();ptr=null};
addEventListener('pointerup',lift);addEventListener('pointercancel',lift);
function wash(){if(gust||!cover||busy)return;gust={t:0,seed:airStep(true).seed};fadeL('#e-sweep')}
document.documentElement.addEventListener('pointerleave',()=>{tl.tx=tl.ty=0});
$('#sweep').onclick=wash;
async function demo(){await wait(500);const r=[CB[0]+CB[2]*.63,CB[1]+CB[3]*.16];for(let i=0;i<=26&&scene==3&&!gust;i++){const k=i/26;const x=r[0]+Math.sin(k*3.1)*58-k*28,y=r[1]+k*66;dab(x,y,27);if(i%3==0)burst(2,grain(x*U,y*U,120*U,120*U));await wait(20)}}

/* ---------- escenas ---------- */
/* el sol que toca el mar a las cuatro y media: medio círculo, sus rayos y dos olas, trazados con pulso de mano */
const SOLITO=(x,S)=>{const X=180,Y=138,q=(a,b)=>(h2(a,b)-.5)*2.2;x.lineWidth=5*S;x.beginPath();for(let i=0;i<=26;i++){const a=Math.PI*(1+i/26),r=33+q(i>>2,3)*.6;x[i?'lineTo':'moveTo']((X+Math.cos(a)*r)*S,(Y+Math.sin(a)*r)*S)}x.stroke();
 for(let i=0;i<7;i++){const a=Math.PI*(1.07+i*.143),r0=45+q(i,5),r1=60+q(i,9)+(i%2?0:7);x.beginPath();x.moveTo((X+Math.cos(a)*r0)*S,(Y+Math.sin(a)*r0)*S);x.lineTo((X+Math.cos(a+.02)*r1)*S,(Y+Math.sin(a+.02)*r1)*S);x.stroke()}
 for(const [dy,w,f] of [[8,92,0],[23,62,1.7]]){x.beginPath();for(let k=-w;k<=w;k+=3)x[k>-w?'lineTo':'moveTo']((X+k)*S,(Y+dy+3.6*Math.sin(k*.155+f)+q(k>>4,dy)*.4)*S);x.stroke()}};
const HINT={8:()=>etch('#e-pun',[['La marea no espera',34,38],SOLITO,['4:30',98,254],['en punto',32,301]]),9:()=>etch('#e-rec',[[after()?'Lo que guardó el mar':'Nuestros momentos',OY?26:32,48]]),1:()=>etch('#e-hint',[['Rompe el sello',45,54]]),3:()=>etch('#e-sweep',[['Frota la arena',37,50],['para descubrir la foto',28,77]]),5:()=>{const y=OY?80:0;etch('#e-ask',!$('#p3').hidden?[['Con cariño',y?44:50,y||50]]:done=='si'?[[after()?'¡Nos casamos!':today()?'¡Nos vemos hoy!':'¡Nos vemos allá!',y?39:43,y||46]]:done&&!edit||!G||shut()?[]:[[plural?'¿Nos acompañan?':'¿Nos acompañas?',y?39:43,y||52]])}};
const HID={8:'#e-pun',9:'#e-rec',1:'#e-hint',3:'#e-sweep',5:'#e-ask'};
/* todo lo que las escenas usan de fondo se pide y se descifra al principio, no al aparecer la tarjeta */
const keep=[];let warm=null;const pull=u=>{const i=new Image;i.src=u;keep.push(i);return i.decode().catch(()=>{})};
function preload(){const u=new Set;for(const r of document.querySelector('style').sheet.cssRules)if(!/^@font-face/.test(r.cssText))for(const m of r.cssText.matchAll(/url\("?([^")]+)"?\)/g))u.add(m[1]);warm=Promise.all([...u].map(pull))}
/* fotos: comparten marco y se relevan sin prisa; la siguiente aparece sobre la anterior */
const FOTOS=['LASFOTOS'];let shots=null,reel=0,frameN=0;
const photos=()=>shots||(shots=Promise.all(FOTOS.map(pull)).then(()=>{const b=$('#photo i');b.replaceChildren(...FOTOS.map((u,i)=>{const s=document.createElement('span');s.style.backgroundImage=`url("${u}")`;if(!i)s.className='on';return s}))}));
/* las fotos que los novios suben a su panel son las que aparecen bajo la arena. Solo llegan al enlace personal; en la pública, o si no hay ninguna, queda la de siempre.
   La primera se espera con la ola encima; las demás se suman mientras se mira. Los videos siguen en el álbum. Doce como mucho: un teléfono con poca memoria no aguanta más */
let P9='',n9=0,va9=null;
function playa_(){if(ROLE!='invitacion')return;if(va9)return va9.then(playa_);va9=new Promise(baja9).finally(()=>{va9=null});return va9}
async function baja9(listo){try{let L=[];if(fotos>0||!G){const r=await api({a:'fotos',...quien()},25000);if(!r.L)return;L=r.L.filter(f=>!/^(yt|gd):/.test(f.u)).slice(0,12)}
  const k=L.map(f=>f.u).join();if(k==P9)return;P9=k;const me=++n9,b=$('#photo i');let hay=0;await photos();
  const pon=async d=>{const i=new Image;i.src=d;await i.decode();if(me!=n9)return;const e=document.createElement('span');e.style.backgroundImage=`url("${d}")`;if(hay++)return b.append(e);
   /* la nueva se funde encima de la anterior, sin saltos */const V=[...b.children];V.forEach(x=>x.dataset.va=1);b.append(e);e.style.zIndex=1;void e.offsetWidth;e.className='on';frameN=0;b.setAttribute('aria-label',k?'Vladimir y Angie.':'Vladimir y Angie en la playa.');setTimeout(()=>{b.replaceChildren(...[...b.children].filter(x=>!V.includes(x)));e.style.zIndex=''},2500);listo()};
  for(const f of k?L:FOTOS){if(me!=n9)return;try{const d=k?(await api({a:'foto',u:f.u,...quien()},40000)).d:f;if(d)await pon(d)}catch(e){}}
  if(!hay&&me==n9)P9=''}catch(e){}finally{listo()}}
function roll_(on){clearInterval(reel);reel=0;const L=$$('#photo i span:not([data-va])');if(!on){L.forEach((s,i)=>{s.className=i?'':'on';s.style.zIndex=''});frameN=0;return}
 reel=setInterval(()=>{if(scene!=3)return roll_(false);if(document.hidden)return;const L=$$('#photo i span:not([data-va])');if(L.length<2)return;const a=L[frameN%L.length],b=L[frameN=(frameN+1)%L.length];L.forEach(s=>{if(s!=a&&s!=b)s.className='';s.style.zIndex=''});b.className='';void b.offsetWidth;b.style.zIndex=1;b.className='on';a.className='on'},5200)}
const reveal=()=>{gritSeat(3,2.2);$('#f3').classList.add('show');$('#photo').classList.add('walk');clearInterval(reel);setTimeout(()=>scene==3&&roll_(true),600)};
const show=n=>{if(!G&&!pub)n=5;edit=false;callar();$('#bot').hidden=true;$$('.scene').forEach(s=>{s.classList.toggle('on',s.id==='s'+n);s.style.cssText=''});scene=n;if(n==7)botella();if(n==9)album();envB=null;envWas=0;tip=tipV=0;$('#env').style.rotate='';$$('.foot').forEach(f=>f.classList.remove('show'));tl.x=tl.y=tl.tx=tl.ty=tl.fx=tl.fy=tl.vx=tl.vy=0;tl.on=false};
async function go(n){if(busy)return;busy=true;callar();if(!calm&&scene==7&&E3.abierta&&B3?.on)await cap(guarda3(),9000).catch(e=>console.warn(e));const vB=n==7?trae3().catch(e=>{console.warn(e);try{bote3(false)}catch(_){}}):B3?.on&&scene==7?saca3().then(()=>bote3(false)):null;if(n==5&&G&&!done)for(const k of ['si','no'])vozPide(k).catch(()=>{});const old=$(`#s${scene} .drift`),k=f=>path(x=>{const [X,Y,r]=f(x);return{transform:`translate(${X*U}px,${Y*U}px) rotate(${r}deg)`}},60);
 if(old&&!sea.ok)anim(old,k(x=>{const e=sm(.25,1,x);return[5*e*Math.sin(x*4),16*e*e,-.9*e*e+.4*e*Math.sin(x*7)]}),{duration:1900,easing:'linear'});await surge(FULL(),2.9);await Promise.race([Promise.all([warm,n==3?photos().then(()=>va9||(P9?void playa_():playa_())):0]),new Promise(r=>setTimeout(r,9000))]);/* el cambio de escena se reparte en varios cuadros, con todo tapado por el mar, para que el agua no dé un tirón */
 sandClear();clearL();mudando=true;await nap();old?.getAnimations().forEach(a=>a.cancel());empujaFin();cover=0;if(vB){await Promise.race([vB,new Promise(r=>setTimeout(r,11000))]);for(let i=0;i<70&&E3.llega&&!E3.cerca_;i++)await wait(50)}else if(B3?.on)bote3(false);mudando=false;/* la hoja del regalo no se queda abierta: al volver siempre están las gracias */if(!$('#p3').hidden){$('#p3').hidden=true;$('#p2').hidden=false}if(n==5&&G&&!dead)foot5();show(n);if(n==5)talla5();placeProps(n,true);moja($$(`#s${n} .letter,#s${n} .sheet`));if(n==1)resetEnv();await nap();seat(n,-1);await nap();
 if(n==3){$('#e-sweep').getAnimations().forEach(a=>a.cancel());$('#photo').classList.remove('walk');roll_(false);bury();await nap()}HINT[n]?.();if(LINES[HID[n]]&&!(n==5&&done))write(HID[n]);if(n==4){await nap();tick(true)}
 const d=$(`#s${n} .drift`);if(d&&n!=3){d.animate(k(x=>{const t=x*3.6,g=1-sm(.72,1,x);return[6*Math.exp(-1.2*t)*Math.sin(2.5*t+.6)*g,18*Math.exp(-1.4*t)*Math.cos(1.9*t)*g,1.1*Math.exp(-1.2*t)*Math.cos(2.1*t+.5)*g]}),{duration:calm?1:1500,easing:'linear'})}
 /* los botones se preparan con todo tapado por el mar; salen de la arena cuando el agua deja libre su sitio (brota) */{const f=n!=3&&$('#f'+n);if(f){f.classList.add('ya','show');setTimeout(()=>f.classList.remove('ya'),900)}}
 await wait(160);const p=surge(null,4.4);await wait(3100);if(n==3&&sea.ok)demo();else if(n==3){cover=0;reveal()}busy=false;if(n==5){nudge();/* la botella se prepara con calma, antes de que la pidan */if(!calm)setTimeout(()=>scene==5&&!busy&&!B3&&(cardi(),hacerB3()),1800)}if(n==1)await p}
/* enlace eliminado o incompleto: solo la playa y una tarjeta que lo explica */
function closed(){document.body.classList.add('closed');show(5);cover=0;placeProps(5,true);seat(5,900)}
function resetEnv(){for(const e of [...$('#s1').querySelectorAll('*'),$('#card'),$('.fall'),$('#sealB'),$('#sealB img')])e.getAnimations().forEach(a=>a.cancel());$('#flap').style.zIndex=$('#flap').style.opacity='';leaf_?.c.remove();leaf_=null;$('#env').classList.remove('off');$('#env').style.transform='';$('#seal').style.display='';$('#whole').style.visibility='';$('#sealT').style.visibility='hidden';$('#sealB').style.visibility='';$('#sealC').style.visibility='hidden';sandClear();envLow=()=>0;$('#env').classList.remove('press')}
/* la solapa es papel de verdad: se dibuja fila por fila siguiendo la curva que forma al levantarse. La bisagra manda, la punta llega tarde y, donde
   está pegada la cera, no se dobla. La misma cuenta da la perspectiva, la luz de cada tramo y la sombra que deja sobre el sobre y la arena */
const FLP={x:60,y:200,w:468,h:490,top:9.5,wax:83};let leaf_=null;
const FT={u:0,p:{}};function flapTex(one){const q=U*Math.min(2.2,devicePixelRatio||1),W=348,H_=272,mk=(f,pad=0)=>{const c=document.createElement('canvas');c.width=Math.round((W+2*pad)*q);c.height=Math.round((H_+2*pad)*q);const x=c.getContext('2d');x.scale(q,q);x.translate(pad,pad);f(x);return c},face=$('#flap .face'),in_=$('#flap .in'),T=$('#sealT img');
 const wax=x=>{x.save();x.translate(174,89+58);x.shadowColor='rgba(6,40,68,.62)';x.shadowBlur=3.6*q;x.shadowOffsetX=SOM(2.8*q)[0];x.shadowOffsetY=SOM(2.8*q)[1];x.drawImage(T,-61,-58,122,122*T.naturalHeight/T.naturalWidth);x.restore()},dark=(f)=>mk(x=>{f(x);x.globalCompositeOperation='source-in';x.fillStyle='#07324f';x.fillRect(-60,-60,W+120,H_+120)});
 const out=x=>{x.drawImage(face,0,0,W,H_);wax(x)},inn=x=>x.drawImage(in_,0,0,W,H_);
 /* cinco dibujos, uno por cuadro mientras nadie toca: hacerlos juntos se notaba como un tirón */
 if(FT.u!==U){FT.u=U;FT.p={}}const J={o:()=>mk(out),i:()=>mk(inn),od:()=>dark(out),id:()=>dark(inn),sh:()=>mk(x=>{x.shadowColor='#06283f';x.shadowBlur=7*q;x.shadowOffsetX=2000*q;x.drawImage(face,-2000,0,W,H_)},14),
  /* la sombra con la que la solapa descansa cerrada, igual a la de la página: si falta al tomar el relevo, el sobre parpadea */
  sc:()=>mk(x=>{for(const[dx,dy,b,c]of[[.7,2,1.5,.45],[4,6,8,.3]]){x.shadowColor=`rgba(8,55,90,${c})`;x.shadowBlur=b*q;x.shadowOffsetX=(2000+dx*LUZ.som[0])*q;x.shadowOffsetY=dy*LUZ.som[1]*q;x.drawImage(face,-2000,0,W,H_)}},26)};for(const k in J)if(!FT.p[k]){FT.p[k]=J[k]();if(one)return null}return{q,W,H_,...FT.p}}
function flapDraw(o,phi){const {q,W,o:A,i:B,od,id,sh,sc}=o.t,g=o.g,D=1100,px=174,py=136,N_=o.n,ds=o.ds,at=v=>Math.round((FLP.y+v)*q)/q-FLP.y;g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,o.c.width,o.c.height);g.setTransform(q,0,0,q,FLP.x*q,FLP.y*q);let y=0,z=0;const Y=o.Y,Z=o.Z,P=o.P;for(let k=0;k<=N_;k++){Y[k]=y;Z[k]=z;const f=phi(Math.min(1,k*ds/FLP.wax))*Math.PI/180;P[k]=f;y+=Math.cos(f)*ds;z+=Math.max(0,Math.sin(f)*ds)}
 const alza=sm(0,26,Z[N_]);
 // sombra: la proyecta el sol desde arriba a la izquierda, más lejos y más tenue cuanto más alta va la hoja. Se compone aparte, renglón a renglón, para que no se encime
 const w=o.w,wc=w.canvas,e=wc.width/FLP.w;w.setTransform(1,0,0,1,0,0);w.clearRect(0,0,wc.width,wc.height);let last=null;for(let k=0;k<=N_;k++){const yy=Math.round((FLP.y+FLP.top+Y[k]+1.5+Z[k]*.42*Math.min(1.7,LUZ.som[1]/.861))*e);if(last==null){last=yy;continue}if(yy==last)continue;const u=Math.min(yy,last),h=Math.abs(yy-last);w.clearRect(0,u,wc.width,h);w.globalAlpha=.46/(1+Z[k]*.022)*sm(0,16,k*ds)*alza;w.drawImage(sh,0,(FLP.top+k*ds+14)*q,sh.width,Math.max(1,1.2*q),(FLP.x-14+(1+Z[k]*.26)*clamp(LUZ.som[0]/.583,-1.7,1.7))*e,u,(W+28)*e,h);last=yy}
 g.imageSmoothingQuality='high';g.drawImage(wc,-FLP.x,-FLP.y,FLP.w,FLP.h);if(o.so&&alza<1&&P[0]<1.5){g.globalAlpha=1-alza;g.drawImage(sc,-26,-26,W+52,o.t.H_+52)}
 g.globalAlpha=1;const base=P[0]*180/Math.PI;if(base<90)g.drawImage(A,0,0,A.width,FLP.top*q,0,0,W,FLP.top+.3);else g.drawImage(B,0,253*q,B.width,19*q-1,0,0,W,19);
 for(let k=0;k<N_;k++){const z=(Z[k]+Z[k+1])/2,m=D/(D-z),a=at((FLP.top+Y[k]-py)*D/(D-Z[k])+py),b=at((FLP.top+Y[k+1]-py)*D/(D-Z[k+1])+py),s0=k*ds,h=b-a,f=P[k],X=px-px*m;if(Math.abs(h)<.02)continue;
  if(h>0){const sy=(FLP.top+s0)*q;g.drawImage(A,0,sy,A.width,ds*q,X,a,W*m,h);const l=.50*sm(0,1.5,f);if(l>.01){g.globalAlpha=l;g.drawImage(od,0,sy,A.width,ds*q,X,a,W*m,h);g.globalAlpha=1}}
  else{const sy=(262.5-s0-ds)*q;if(sy<0)continue;g.drawImage(B,0,sy,B.width,ds*q,X,b,W*m,-h);const l=.42*(1-sm(1.6,3.1,f));if(l>.01){g.globalAlpha=l;g.drawImage(id,0,sy,B.width,ds*q,X,b,W*m,-h);g.globalAlpha=1}}}}
function flapReady(){try{if(leaf_&&leaf_.u===U)return leaf_;leaf_?.c.remove();const c=document.createElement('canvas'),t=flapTex();c.className='curl';c.setAttribute('aria-hidden','true');c.width=Math.round(FLP.w*t.q);c.height=Math.round(FLP.h*t.q);/* cada tira mide un número entero de puntos de la pantalla: con medidas partidas los bordes del sello salían con rayas */const ds=(phone?3:2)/t.q,n=Math.round(205/ds);const wc=document.createElement('canvas');wc.width=Math.round(FLP.w*t.q*.5);wc.height=Math.round(FLP.h*t.q*.5);leaf_={c,w:wc.getContext('2d'),g:c.getContext('2d'),t,u:U,n,ds,Y:new Float32Array(n+1),Z:new Float32Array(n+1),P:new Float32Array(n+1)};$('#flap').before(c);flapDraw(leaf_,()=>0);return leaf_}catch(e){console.warn(e);return leaf_=null}}
/* al romperse el sello la solapa espera quieta; después se abre entera y todavía tiembla al posarse */
/* el reloj de la solapa avanza a lo sumo 34 ms por cuadro: un teléfono lento la ve abrirse más despacio, pero nunca saltar de cerrada a abierta */
let ALZA=false,cedeN=0;
function flapRun(o,espera,FD){const c=o.c;let fin;const P=new Promise(r=>fin=r);o.so=1;flapDraw(o,()=>0);$('#flap').style.opacity=.001;let t=-espera,a=performance.now(),lento=16;const run=()=>{if(leaf_!==o||!c.isConnected||c.style.opacity!=1){ALZA=false;return fin()}const n=performance.now(),k=(t+=Math.min(n-a,t<0?200:34)/1000)/FD,L=.24,dt=n-a;a=n;lento+=(dt-lento)*.2;ALZA=k>-.1&&k<1&&lento>24;
 if(k<0)return requestAnimationFrame(run);flapDraw(o,s=>{const x=e5((k-L*s*s)/(1-L)),q=t-FD;return clamp(180*x-(q>-.25?7.5*s*Math.exp(-(q+.25)*4.6)*Math.abs(Math.sin((q+.25)*10.5)):0),0,180)});if(k>.5&&c.style.zIndex!=1)c.style.zIndex=1;if(k>=.8)fin();if(k<1.75)requestAnimationFrame(run);else ALZA=false};requestAnimationFrame(run);return P}
/* sombra de una palma que se mece con la brisa sobre toda la playa: una sola imagen difuminada que solo se mueve, así que no cuesta nada */
function palm(){if(calm||$('.palma'))return;const c=document.createElement('canvas'),s=.5,W=470,H_=620,R=9;c.className='palma';c.setAttribute('aria-hidden','true');c.width=W*s;c.height=H_*s;const g=c.getContext('2d');g.scale(s,s);g.shadowColor='#1d1408';g.shadowBlur=R*2*s;g.shadowOffsetX=3000*s;g.fillStyle='#000';
 for(const [x0,y0,a0,len,bend] of [[455,-10,2.42,560,.62],[470,-30,2.95,430,.75]]){let x=x0,y=y0,a=a0;const n=46;for(let i=0;i<n;i++){const u=i/n,st=len/n;x+=Math.cos(a)*st;y+=Math.sin(a)*st;a-=bend/n*(.4+1.4*u);const L=135*Math.pow(Math.sin(Math.PI*Math.min(1,u*.86+.12)),.8);for(const d of [-1,1]){const b=a+d*(1.05-.55*u)+(h2(i,d+x0)-.5)*.16,l=L*(.82+.3*h2(i,d+7)),ex=x+Math.cos(b)*l,ey=y+Math.sin(b)*l+l*.16,mx=x+Math.cos(b)*l*.5,my=y+Math.sin(b)*l*.5,nx=-Math.sin(b)*5.2,ny=Math.cos(b)*5.2;g.beginPath();g.moveTo(x-3000,y);g.quadraticCurveTo(mx+nx-3000,my+ny,ex-3000,ey);g.quadraticCurveTo(mx-nx-3000,my-ny,x-3000,y);g.fill()}}}
 $('.stage.over').prepend(c);palmAt()}
/* luz volumétrica: haces de sol que bajan desde arriba a la izquierda, igual que todas las sombras, con la bruma del mar flotando adentro. Son dos dibujos difusos
   que giran muy despacio alrededor del sol; donde se cruzan, la luz crece y se apaga. Se pintan una vez y solo se mueven, así que no cuestan nada */
/* los rayos toman el color de la hora: blancos a mediodía, dorados al caer el sol, de plata con la luna */
function rayos(){if(calm||$('.rayo'))return;const tono=LUZ.noche?[206,222,255]:LUZ.h>16||LUZ.h<8?LUZ.h>17.2||LUZ.h<6.4?[255,196,132]:[255,219,160]:[255,246,224];const box=document.createElement('div');box.id='rayos';box.setAttribute('aria-hidden','true');for(const j of [0,1]){const c=document.createElement('canvas'),W=150,H_=230,g=c.getContext('2d'),im=(c.width=W,c.height=H_,g.createImageData(W,H_)),sd=j*31+4;for(let y=0;y<H_;y++)for(let x=0;x<W;x++){const X=x+16,Y=y+34,a=Math.atan2(X,Y),r=Math.hypot(X,Y)/250,q=.5+.5*Math.sin(a*(17+j*9)+sd+3*vn(a*7+sd,2)),h=Math.pow(q,2.4)*(.35+.9*vn(a*21+sd,5)),br=.62+.76*vn(x*.045+sd,y*.028)*vn(x*.11,y*.06+sd),ed=sm(0,.10,x/W)*0+1,o=h*br*Math.exp(-r*1.15)*(1-sm(.72,1,y/H_))*(1-sm(.80,1,x/W))*ed,i=(y*W+x)*4;im.data[i]=tono[0];im.data[i+1]=tono[1];im.data[i+2]=tono[2];im.data[i+3]=clamp(o+(Math.random()-.5)*.006)*(j?92:112)}g.putImageData(im,0,0);c.className='rayo r'+j;box.append(c)}$('#fx').before(box);luzR()}
const luzR=()=>{const b=$('#rayos');if(b)b.style.transform=LUZ.sol[0]>0?'scaleX(-1)':'',b.style.opacity=(LUZ.noche?.34:LUZ.h<8.5||LUZ.h>16?1:LUZ.k<.8?.45:.8)};
/* siempre entra desde la esquina de la pantalla, sea del ancho que sea: así nunca se le ve el borde */
const palmAt=()=>{const c=$('.palma');if(c)Object.assign(c.style,{right:-(Math.max(0,(WU-390)/2)+62)*U+'px',top:-(Math.max(0,(HU-780)/2)+75)*U+'px'})};

/* ---------- la tarjeta respira: el oleaje junto a la concha y la cinta del corazón ---------- */
let sea_=null;
/* cuatro olas finas: avanzan despacio hacia fuera, crecen y se calman como las de un día sin viento */
function swellLines(t,k){let d='';for(const [x0,x1,y,a,l,p] of [[30,-32,50.2,1.5,25.5,0],[30,-14,56.8,1.35,22,1.7],[90,152,50.2,1.5,25.5,0],[90,134,56.8,1.35,22,1.7]]){const n=30,A=[],B=[];for(let i=0;i<=n;i++){const u=i/n,x=x0+(x1-x0)*u,D=Math.abs(x-x0),sw=1+.34*k*Math.sin(t*.52-u*2.2+p),yy=y+a*sw*Math.sin(D/l*6.283-t*1.15*1+p)+.5*k*Math.sin(t*.7+p),w=.62*Math.pow(Math.sin(Math.PI*Math.min(1,.10+u*.90)),.75)+.03;A.push(x.toFixed(1)+' '+(yy-w).toFixed(2));B.push(x.toFixed(1)+' '+(yy+w).toFixed(2))}d+='M'+A.join('L')+'L'+B.reverse().join('L')+'Z'}return d}
/* la cinta es una cuerda sujeta por las puntas con el corazón colgado en medio: pesa más, así que se mueve después y arrastra a los lazos */
const RN=57,rope={y:new Float32Array(RN),v:new Float32Array(RN),h:0,hv:0,r:0,rv:0,b:0,bv:0,t:0,pts:null};
function ropeStep(dt){const {y,v}=rope,n=Math.max(1,Math.ceil(dt/.006)),h=dt/n,m=RN>>1,g=sm(0,2.5,rope.t);for(let q=0;q<n;q++){rope.t+=h;const T=rope.t;for(let i=1;i<RN-1;i++){const near=Math.abs(i-m)<3,x=i/(RN-1),wind=(near?.30:1)*g*(46*Math.sin(T*1.15-x*7.5)+30*Math.sin(T*.73+x*5.1+1.3)*Math.sin(T*.31));v[i]+=((y[i-1]+y[i+1]-2*y[i])*(near?420:980)-y[i]*13-v[i]*2.3+wind)*h}for(let i=1;i<RN-1;i++)y[i]+=v[i]*h;
  const s=(y[m+4]-y[m-4])*3.1;rope.hv+=((y[m]-rope.h)*95-rope.hv*7)*h;rope.h+=rope.hv*h;rope.rv+=((s-rope.r)*52-rope.rv*4.2)*h;rope.r+=rope.rv*h;rope.bv+=(-rope.b*120-rope.bv*9)*h;rope.b+=rope.bv*h}}
function pluck(x,p){const c=x*(RN-1);for(let i=1;i<RN-1;i++)rope.v[i]+=p*Math.exp(-((i-c)**2)/14);if(Math.abs(x-.5)<.12){rope.bv+=1.5;rope.rv+=p*.5*Math.sign(x-.5||1)}}
/* trazo de pluma: cuatro tramos (ondas y mitades del corazón, que se mece entero, sin deformarse) con el grosor que adelgaza hacia los rizos de las puntas */
const VINE=['M15.6 20.8C18.4 21.2 18.2 25.6 14.6 26.2C9 27 5.6 20.4 11 16.2C18 11.2 28 14.4 36 22S55 31 65 22 84 14 94 25 108 38 115 35','M115 35C101 25 95 11 104 6 110 3 115 9 115 14','M115 14C115 9 120 3 126 6 135 11 129 25 115 35','M115 35C122 38 126 34 136 25S155 14 165 22 185 31 194 22C202 14.4 212 11.2 219 16.2C224.4 20.4 221 27 215.4 26.2C211.8 25.6 211.6 21.2 214.4 20.8'];
function vinePts(){const P=document.createElementNS('http://www.w3.org/2000/svg','path');return VINE.map((d,q)=>{P.setAttribute('d',d);const L=P.getTotalLength(),n=q%3?26:64,A=[];for(let i=0;i<=n;i++){const l=L*i/n,p=P.getPointAtLength(l),e=q?q==3?L-l:99:l;A.push([p.x,p.y,.2+.68*sm(0,34,e)])}return A})}
function ropePath(){const {y,h,r,b}=rope,a=r*Math.PI/180,c=Math.cos(a),s=Math.sin(a),z=1+b,F=v=>v.toFixed(2),lim=v=>9*Math.tanh(v/9),hh=lim(h);let d='';
 rope.pts.forEach((S,q)=>{const heart=q==1||q==2,Q=S.map(([X,Y])=>{const f=clamp((X-4)/222)*(RN-1),i=Math.min(RN-2,f|0),dx=X-115,dy=Y-35;if(heart)return[115+(dx*c-dy*s)*z,35+(dx*s+dy*c)*z+hh];const w=lim(y[i]+(y[i+1]-y[i])*(f-i));return[X,Y+w+(hh-w)*(1-sm(3,38,Math.abs(dx)))]}),A=[],B=[],n=Q.length-1;
  Q.forEach((p,i)=>{const u=Q[Math.max(0,i-1)],v=Q[Math.min(n,i+1)],X=v[0]-u[0],Y=v[1]-u[1],l=S[i][2]/(Math.hypot(X,Y)||1);A.push(F(p[0]-Y*l)+' '+F(p[1]+X*l));B.push(F(p[0]+Y*l)+' '+F(p[1]-X*l))});
  const e=i=>F(S[i][2])+' '+F(S[i][2])+' 0 0 0 ';d+='M'+A.join('L')+'A'+e(n)+B[n]+'L'+B.reverse().slice(1).join('L')+'A'+e(0)+A[0]+'Z'});return d}
/* sombra de una gaviota. Vuela con ganas: series de aletazos amplios, con el ala bien abierta, y entre una y otra se deja llevar un momento. El hombro manda, el antebrazo lo sigue y la punta llega tarde y se dobla con el aire */
function gull(){if(calm||$('.ave'))return;const M=250,SG=LUZ.som.map(v=>clamp(v*.62,-.75,.75)),c=document.createElement('canvas'),g=c.getContext('2d'),c2=document.createElement('canvas'),q2=c2.getContext('2d');c.className='ave';c.setAttribute('aria-hidden','true');$('.stage.over').prepend(c);
 let a=null;const ala=()=>({a:.14,va:0,b:.06,vb:0,m:-.06,vm:0,e:.1,ve:0}),vuela=()=>{/* si justo hay una ola o ya va pasando una, espera su momento en vez de perder el turno: siempre termina pasando */if(busy||a||document.hidden||scene==6)return setTimeout(vuela,1600);setTimeout(vuela,LUZ.noche?rnd(42000,60000):rnd(21000,33000));const w=WU/2+105,iz=Math.random()<.5;setTimeout(()=>grazna(iz?20:370,1),rnd(900,2200));/* entra por un lado y cruza hacia el mar */
  a={x:195+(iz?-w:w),y:rnd(300,640),h:iz?rnd(-.62,-.08):Math.PI+rnd(.08,.62),v:84,b:0,vb:0,alt:58,f:0,k:0,n:0,esp:rnd(.2,.7),s:rnd(0,90),t:0,z:0,vz:0,fr:2,W:[ala(),ala()],last:performance.now()};/* es una sombra difusa: en un lienzo chico se ve igual y al teléfono le cuesta seis veces menos */const q=LIG.n>1?.5:.64;for(const k of [c,c2])k.width=k.height=Math.round(M*U*q);c.style.width=c.style.height=M*U+'px';a.q=c.width/M;requestAnimationFrame(paso)};
 const re=(o,k,v,t,w,z,h)=>{o[v]+=((t-o[k])*w*w-2*z*w*o[v])*h;o[k]+=o[v]*h};
 function paso(now){if(!a)return;const d=Math.min(.05,(now-a.last)/1000);a.last=now;a.t+=d;
  // series de cuatro a ocho aletazos y un planeo corto. Ningún golpe es igual al anterior: cambian el ritmo y la fuerza, y todo crece y se apaga de a poco
  if(a.n>0){const f0=a.f;a.f+=d*a.fr;if(Math.floor(a.f)>Math.floor(f0)){a.n--;a.fT=rnd(1.75,2.25);a.am=rnd(.86,1.12);if(!a.n)a.esp=rnd(.9,2.1)}}else if((a.esp-=d)<0){a.n=4+(Math.random()*5|0);a.f=Math.floor(a.f)}a.fr+=((a.fT||2)-a.fr)*(1-Math.exp(-d*3));a.aM=(a.aM??1)+((a.am||1)-(a.aM??1))*(1-Math.exp(-d*3));
  a.k+=((a.n>0?1:0)-a.k)*(1-Math.exp(-d*2.4));if(!a.n&&a.k>.04)a.f+=d*a.fr*a.k;
  const u=a.f%1,an=u<.54?u/.54*.5:.5+(u-.54)/.46*.5,A=a.k,sube=u<.54?0:Math.pow(Math.sin((an-.5)*6.2832),2),baja=u<.54?Math.pow(Math.sin(an*6.2832),2)*A:0,ho=.15+.03*Math.sin(a.t*.9+a.s)+A*a.aM*(.05+.66*Math.cos(an*6.2832)),/* al bajar, el ala entera se adelanta; al subir, se recoge hacia atrás */ba_=A*a.aM*.17*Math.sin(an*6.2832);a.ba=(a.ba||0)+(ba_-(a.ba||0))*(1-Math.exp(-d*16));
  const n=Math.max(1,Math.ceil(d/.005)),h=d/n;for(let i=0;i<n;i++)a.W.forEach((w,j)=>{const L=j?1:-1,aire=(vn(a.t*1.1+j*7,a.s)-.5)*.10;// el aire mueve cada ala por su cuenta
   re(w,'a','va',ho+aire,30,.9,h);re(w,'b','vb',w.a*.80-.09+aire,19,.72,h);re(w,'m','vm',w.b-.12,14,.62,h);re(w,'e','ve',.10+A*.42*sube+.16*Math.max(0,L*a.b)+aire,15,.9,h)});
  re(a,'z','vz',baja*5-sube*A*3,11,.7,d);
  a.v+=((74+baja*46-a.v)*1.5)*d;a.alt+=((58+4*Math.sin(a.t*.5)-a.alt)*.4+baja*7)*d;
  // vira muy abierto, ladeándose de a poco
  re(a,'b','vb',.52*(vn(a.t*.31+a.s,3)-.5)*2+.10*(vn(a.t*1.3+a.s,6)-.5)*2,2.1,.9,d);a.h+=a.b*.50*d;
  a.x+=Math.cos(a.h)*a.v*d;a.y+=(Math.sin(a.h)*a.v+9*(vn(a.t*.5+a.s,12)-.5))*d;
  if(a.t>22||a.x<195-WU/2-160||a.x>195+WU/2+160||a.y<390-HU/2-140||busy&&(a.o=(a.o??1)-d*1.6)<0){a=null;c.style.opacity=0;return}
  dibuja();c.style.opacity=(LUZ.noche?.19:.33)*(a.o??1)*clamp(a.t*2);c.style.transform=`translate(${(a.x-M/2)*U}px,${(a.y-M/2)*U}px)`;requestAnimationFrame(paso)}
 // une los puntos con una curva suave
 const curva=(P,i0)=>{for(let i=i0;i<P.length-1;i++){const A=P[Math.max(0,i-1)],B=P[i],C=P[i+1],D=P[Math.min(P.length-1,i+2)];q2.bezierCurveTo(B[0]+(C[0]-A[0])/6,B[1]+(C[1]-A[1])/6,C[0]-(D[0]-B[0])/6,C[1]-(D[1]-B[1])/6,C[0],C[1])}};
 function dibuja(){const s=(1+(a.alt-58)*.006)*1.08,ca=Math.cos(a.h),sa=Math.sin(a.h),cb=Math.cos(a.b),sb=Math.sin(a.b);q2.setTransform(1,0,0,1,0,0);q2.clearRect(0,0,c.width,c.height);q2.fillStyle='#000';
  // p: hacia delante, l: hacia el ala, z: altura sobre el cuerpo; al ladearse un ala baja y la otra sube, y el sol de lado separa la sombra según la altura
  const P=(p,l0,z0)=>{const l=l0*cb-z0*sb,z=z0*cb+l0*sb;return[(M/2+(p*ca-l*sa+(z+a.z)*SG[0])*s)*a.q,(M/2+(p*sa+l*ca+(z+a.z)*SG[1])*s)*a.q]};
  a.W.forEach((w,j)=>{const L=j?1:-1,e=w.e,T=[[7,3,0]],seg=(l,ba,al)=>{const o=T[T.length-1],q=l*Math.cos(al);T.push([o[0]-q*Math.sin(ba),o[1]+q*Math.cos(ba),o[2]+l*Math.sin(al)])};
   // hueso: brazo corto hacia delante, antebrazo largo, y la mano que barre hacia atrás hasta la punta. Al recogerse, la muñeca se adelanta y la mano se cierra
   const Q=a.ba||0;seg(17,-.30-.18*e-Q*.6,w.a);seg(29,-.13-.36*e-Q,w.b);seg(23,.30+.52*e-Q*1.2,w.m);seg(27,.52+.66*e-Q*1.2,w.m-.05-.05*Math.max(0,w.vb));
   const mz=(A,B,t)=>A.map((q,i)=>q+(B[i]-q)*t),V=(X,p=0)=>P(X[0]+p,L*X[1],X[2]),[H,C,W,N,F]=T;
   // borde de ataque limpio y borde de salida casi recto: el ala se afina de forma pareja hasta la punta
   const B=[P(12,0,0),V(H,2.2),V(C,1.6),V(mz(C,W,.6),1.5),V(W,1),V(N,.3),V(F)],R=[V(F),V(mz(N,F,.45),-5.6),V(N,-9.4),V(mz(W,N,.35),-13.6),V(W,-16.6),V(mz(C,W,.5),-17.6),V(C,-17.8),V(mz(H,C,.4),-17),P(-13,0,0)];
   q2.beginPath();q2.moveTo(...B[0]);curva(B,0);curva(R,0);q2.closePath();q2.fill()});
  // cuerpo lleno, cabeza redonda, pico corto y cola en abanico corto
  const co=6.2+2.4*Math.abs(a.b)+1.2*(1-a.k),gi=a.b*4;q2.beginPath();q2.moveTo(...P(30,0,0));q2.quadraticCurveTo(...P(27.500,1,0),...P(26,2.3,0));q2.bezierCurveTo(...P(24,4.3,0),...P(20,4.2,0),...P(16,4.8,0));q2.bezierCurveTo(...P(8,7.2,0),...P(-4,7.4,0),...P(-15,3.6,0));q2.lineTo(...P(-28,co+gi,0));q2.quadraticCurveTo(...P(-30,gi,0),...P(-28,-co+gi,0));q2.lineTo(...P(-15,-3.6,0));q2.bezierCurveTo(...P(-4,-7.4,0),...P(8,-7.2,0),...P(16,-4.8,0));q2.bezierCurveTo(...P(20,-4.2,0),...P(24,-4.3,0),...P(26,-2.3,0));q2.quadraticCurveTo(...P(27.500,-1,0),...P(30,0,0));q2.fill();
  g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,c.width,c.height);g.shadowColor='#1d1408';g.shadowBlur=(2.6+a.alt*.045)*a.q;g.shadowOffsetX=4000;g.drawImage(c2,-4000,0)}
 gull.fuera=()=>({a,dibuja,c,c2,paso});setTimeout(vuela,5200);gull.ya=vuela}
function ribbon(){const L=$$('#card .vine path,#r-a .vine path');if(!L.length)return;rope.pts=vinePts();const d=ropePath();for(const V of L){V.style.fill='#3d95cb';V.style.stroke='none';V.setAttribute('d',d)}}
let cardT=0,cardN=0;function cardLife(dt){if(calm||SRC||document.hidden)return;/* en la tarjeta de gracias se mece la misma cinta */if(scene==5&&rope.pts&&$('#r-a').offsetParent){ropeStep(Math.min(dt,.05));$('#r-a .vine path').setAttribute('d',ropePath());return}if(scene!=2)return;if(!sea_){const V=$('#card .vine path'),W=[...$$('#card svg.sea path')].pop();if(!V||!W||!rope.pts)return;sea_={V,W}}
 if(tl.on){const j=(tl.vy*1.6-tl.vx*.5);for(let i=1;i<RN-1;i++)rope.v[i]+=(j+tl.vx*2.2*(i/(RN-1)-.5))*dt*60*.5}
 cardT+=dt;ropeStep(Math.min(dt,.05));sea_.V.setAttribute('d',ropePath());if(++cardN%2)sea_.W.setAttribute('d',swellLines(cardT,1))}
/* curvas muestreadas: un solo movimiento continuo, sin costuras entre tramos */
const e5=x=>{x=clamp(x);return x*x*x*(x*(x*6-15)+10)},path=(f,n=48)=>Array.from({length:n+1},(_,i)=>f(i/n));
// si el toque llega cuando el agua todavía tapa el sobre, se guarda y el sello se rompe en cuanto queda a la vista
let hush=0;async function open(){if(busy||scene!==1)return;startSound();if(flood&&edge[N>>1]>(HU-780)/2+110){clearTimeout(hush);hush=setTimeout(open,90);return}busy=true;if(await window.PANTALLA?.ask()){clearTimeout(rz);resized()}$('#seal').style.display='none';
 // la tarjeta de la escena 2 se dibuja desde ya, invisible: al tomar el relevo no parpadea ni aparece un recuadro
 const S2=$('#s2');Object.assign(S2.style,{display:'block',visibility:'visible',opacity:.001,willChange:'opacity',pointerEvents:'none'});const u=v=>v*U+'px',L=$('#slot .letter'),flap=$('#flap'),env=$('#env'),T=$('#sealT'),B=$('#sealB');
 tl.tx=tl.ty=0;const leaf=calm?null:flapReady();/* el lienzo ya está a la vista debajo de la solapa antes del relevo */if(leaf)leaf.c.style.opacity=1;let abierta;env.classList.add('off');env.classList.remove('press');await wait(190);
 // la cera cede por una punta y la grieta corre hasta la otra; saltan astillas a su paso
 if(!calm){T.style.visibility=B.style.visibility='visible';const G=$('#whole'),R=G.getBoundingClientRect(),CR=[0,.05,.24,.29,.33,.62,.67,1];suena('cruje',{v:.50,r:1.5,d:.42});anim(G,CR.map((v,i)=>({clipPath:`inset(-10% -10% -10% ${v*112-6}%)`,offset:i/(CR.length-1)})),{duration:230,easing:'linear'});for(let i=0;i<5;i++)setTimeout(()=>burst(4,()=>({x:R.left+R.width*(.1+i*.2),y:R.top+OY+R.height*.5,z:2*U,vx:rnd(-50,60)*U,vy:rnd(-60,40)*U,vz:rnd(50,150)*U,f:1.4,l:rnd(.4,.9),q:2,s:rnd(.8,2)*U,a:rnd(0,6),w:rnd(-9,9),k:1,c:WAXC[Math.random()*4|0]})),i*46);await wait(230)}
 suena('corcho',{v:.34,r:1.7,d:.2});suena('cruje',{v:.58,r:1.25,d:.5});suena('granos',{v:.16,t:.3,d:.7});buzz([14,30,8]);
 $('#whole').style.visibility='hidden';T.style.visibility=B.style.visibility='visible';env.classList.remove('press');crumble();if(calm||!ground.ok)fadeL('#e-hint');
 if(leaf)abierta=flapRun(leaf,.9,1.3);else anim(T,path(k=>{const e=1-Math.pow(1-k,3);return{transform:`translate(${u(-1.2*e)},${u(-3*e)}) rotate(${-2.8*e}deg)`}}),{duration:420,easing:'linear'});
 // la mitad de abajo se despega, resbala por el sobre, cae por su peso y se clava en la arena
 const T0=.12,TI=.66,TT=1.05,LX=16,LY=178,air=t=>clamp((t-T0)/(TI-T0)),hgt=x=>x<.32?sm(0,.32,x):1-Math.pow((x-.32)/.68,2);
 anim(B,path(k=>{const t=k*TT,c=1-Math.pow(1-clamp(t/.16),3),x=air(t),s=1-Math.exp(-Math.max(0,t-TI)/.032),g=x*(.10+.90*x);return{transform:`translate(${u(2*c+LX*x)},${u(4.5*c+LY*g+5*s)}) rotate(${4*c+47*Math.pow(x,1.25)+8*(1-Math.exp(-Math.max(0,t-TI)/.055))}deg) scale(${1+.13*hgt(x)-.015*s})`}},120),{duration:TT*1000,easing:'linear'});const vB=B.getAnimations().pop();
 anim($('#sealB img'),path(k=>{const x=air(k*TT),z=x>=1?0:hgt(x);return{filter:`drop-shadow(${SOM(2.8+17*z).map(u).join(' ')} ${u(1.8+8*z)} rgba(${40-34*(1-x)|0},${30+10*(1-x)|0},${20+48*(1-x)|0},${.62-.28*z}))`}},36),{duration:TT*1000,easing:'linear'});
 /* con el teléfono ocupado la caída podía empezar tarde y la arena cedía antes de que el sello llegara: ahora manda la propia caída */const toca=async()=>{if(calm)return performance.now();for(let i=0;i<200;i++){const c=vB?.currentTime??1e4;if(c>=TI*1000)return performance.now()-(c-TI*1000);await wait(Math.max(4,Math.min(40,TI*1000-c)))}return performance.now()};
 // al tocar la arena toma el relevo la simulación: hueco, montón y surco salen del choque, no de un dibujo
 toca().then(tB=>{pisa(1,200);suena('roce',{v:.34,t:.05,d:.9});buzz(18);
  if(!calm){slideSeal(tB,195+2+LX,409+4.5+LY+5);wipeFrom('#e-hint')}const cx0=(190+(WU-390)/2)*U,cy0=(602+(HU-780)/2)*U;
  burst(64,i=>{const a=rnd(-.35,Math.PI+.35),v=rnd(20,150)*(i%5?1:1.5),r=rnd(18,38);return{x:cx0+Math.cos(a)*r*1.2*U,y:cy0+Math.sin(a)*r*.7*U,z:0,vx:(Math.cos(a)*v+10)*U,vy:Math.sin(a)*v*.8*U,vz:rnd(60,250)*U,f:.7,l:rnd(.9,2.2),q:1.6,s:rnd(.7,i%7?1.7:2.6)*U,a:0,w:0,g:1,c:SANDC[Math.random()*5|0]}})});
 await wait(900);
 const FD=leaf?1300:1250,ang=k=>180*e5(k)+3.2*Math.sin(Math.PI*clamp((k-.8)/.2))*(1-k)*2;suena('papel',{v:.55,t:.05,r:.92,d:1.6,sube:.2});
 if(leaf)await abierta;else{anim(flap,path(k=>({transform:`rotateX(${ang(k)}deg)`})),{duration:FD,easing:'linear'});anim($('.dim'),path(k=>({opacity:.55*sm(0,90,ang(k))})),{duration:FD,easing:'linear'});setTimeout(()=>flap.style.zIndex=1,calm?0:FD*.5);await wait(FD*.80)}dvT=0;
 // el sobre se desliza hacia abajo y la carta se queda: una sola curva para todo
 const D=3500,out=(HU-780)/2+780-250+200,eY=k=>out*Math.pow(e5((k-.16)/.84),1.12),lY=k=>-100*e5(k/.80),t0=performance.now();envWas=0;envB=()=>522+eY(clamp((performance.now()-t0)/D));envLow=()=>((VH/U-780)/2+522+eY(clamp((performance.now()-t0)/D)))*U;{const z=calm?null:sostiene('roce',.50),i0=performance.now(),go_=()=>{const k=(performance.now()-i0)/D;if(!z||k>=1)return z?.fin();z.pon(.95*Math.sin(Math.PI*clamp((k-.10)/.86)));setTimeout(go_,40)};go_();suena('papel2',{v:.40,t:.4,r:.85})};
 anim(env,path(k=>({transform:`translateY(${u(eY(k))})`}),90),{duration:D,easing:'linear'});
 // el papel roza la arena: alisa lo que pisa, arrastra un poco y lo va soltando
 /* pegado a la arena casi no deja sombra: la que tenía de estar apoyado encima se recoge al empezar a hundirse */for(const e of $$('#env .sh:not(.pie)'))anim(e,path(k=>({opacity:(e.matches('.far')?.45:1)*(1-(e.matches('.far')?.55:.12)*sm(.10,.30,k))}),30),{duration:D,easing:'linear'});
 /* apoyado, el borde de abajo estaba tapado de arena y no tenía sombra; al salir la recupera poco a poco */anim($('#env .pie'),path(k=>({opacity:.8*sm(.14,.34,k)}),30),{duration:D,easing:'linear'});
 if(!calm)dragEnv(t0,D,eY);
 await anim(L,path(k=>({transform:`translateY(${u(lY(k)-eY(k))}) rotate(${-.7*Math.sin(Math.PI*e5(k/.9))}deg) scale(${.92+.08*e5((k-.28)/.70)})`}),90),{duration:D,easing:'linear'});
 /* relevo: la tarjeta definitiva se enciende encima de la que salió y conviven un instante; cambiarlas de golpe podía dejar ver el borde a medio pintar en el iPhone */if(!calm){S2.style.opacity=1;await wait(120)}
 S2.style.cssText='';B.style.visibility=$('#sealC').style.visibility='hidden';show(2);for(const p of PR)Object.assign(p,{hx:p.x,hy:p.y,ha:p.a,vx:0,vy:0,va:0});crumbs=[];seat(2,0);lay();$('#f2').classList.add('show');busy=false}
/* la carta termina de posarse: cede un pelo hacia la arena y expulsa granos bajos por el contorno, más por abajo, donde pasó el sobre */
function lay(){if(calm)return;$('#s2 .drift').animate(path(k=>({transform:`translateY(${1.6*e5(k/.7)*(1-e5((k-.7)/.3))*U}px) scale(${1-.0035*Math.sin(Math.PI*e5(k))})`}),40),{duration:1900,easing:'linear'});
 const [x,y,w,h]=REST[2][0],ox=(WU-390)/2,oy=(HU-780)/2;for(let j=0;j<9;j++)setTimeout(()=>scene==2&&!busy&&burst(9,()=>{const q=Math.random(),i=q<.26?0:q<.52?1:q<.6?2:3,t=Math.random(),v=rnd(8,34);return{x:(ox+x+(i==0?0:i==1?w:t*w))*U,y:(oy+y+(i<2?t*h:i==2?0:h))*U,z:0,vx:(i==0?-v:i==1?v:rnd(-8,8))*U,vy:(i==2?-v:i==3?v:rnd(-4,10))*U,vz:rnd(10,46)*U,f:2.6,l:rnd(.6,1.4),q:1.8,s:rnd(.6,1.5)*U,a:0,w:0,g:1,c:SANDC[Math.random()*5|0]}}),j*130)}
$('#seal').onpointerdown=()=>!busy&&$('#env').classList.add('press');for(const e of ['pointercancel','pointerleave'])$('#seal').addEventListener(e,()=>!busy&&$('#env').classList.remove('press'));
addEventListener('pointerdown',e=>{const b=e.target.closest?.('.btn,.b');if(!b||b.disabled||calm||b.closest('dialog'))return;const r=b.getBoundingClientRect();if(!SRC)pisa(.34,r.left/U+r.width/U/2-(WU-390)/2);buzz(6);/* un botón solo mueve la arena que tiene debajo: ni las conchas saltan ni la tarjeta se inmuta. Los que van sobre el papel no levantan arena */if(!SRC&&!b.closest('.foot'))return;burst(SRC?26:16,i=>{const a=i/26*6.283+rnd(-.1,.1),c=Math.cos(a),q=Math.sin(a);return{x:r.left+r.width/2+Math.sign(c)*Math.pow(Math.abs(c),.45)*r.width*.5,y:r.top+OY+r.height/2+q*r.height*.5,z:0,vx:c*rnd(14,60)*U,vy:q*rnd(14,60)*U,vz:rnd(40,130)*U,f:2.4,l:rnd(.4,.9),q:2,s:rnd(.7,1.8)*U,a:0,w:0,g:1,c:SANDC[Math.random()*5|0]}})});
$('#seal').onclick=open;$$('[data-next]').forEach(b=>b.onclick=()=>go(+b.dataset.next));

/* ---------- confirmación ---------- */
const fit=(el,size,max,min)=>{const c=document.createElement('canvas').getContext('2d');c.font='100px Ephesis';const w=c.measureText(el.textContent).width/100;el.style.fontSize=`calc(var(--u)*${Math.max(min,Math.min(size,max/Math.max(1,w)))})`};
function dress(){plural=!!G&&G.seats>1;
$('#vow').innerHTML=after()?'gracias por ser parte del comienzo<br>de nuestra vida juntos':pub?'queremos compartir contigo<br>el comienzo de nuestra vida juntos':plural?'queremos tenerlos cerca el día<br>en que empieza nuestra vida juntos':'queremos tenerte cerca el día<br>en que empieza nuestra vida juntos';
const L=$('#slot .letter');if(L)L.querySelector('.vow').innerHTML=$('#vow').innerHTML;setup();if(G)fit($('#guest'),44,275,30);const p=$('#para');p.textContent=G?G.name:pub?'Para ti':'';if(p.textContent){fit(p,31,216,15);tintaK='';tinta().catch(()=>{})}}
/* el nombre va escrito con pluma sobre el papel del sobre: la tinta se corre un poco por la fibra, se junta en las orillas del trazo, se aclara donde la pluma iba rápido
   y el papel queda apenas hundido. Se dibuja una sola vez, con el grano del propio sobre */
let tintaK='';async function tinta(){const p=$('#para'),t=p.dataset.t=p.textContent||p.dataset.t;if(!t)return;const q=Math.min(3,devicePixelRatio||1)*U,W=Math.round(268*q),h=Math.round(46*q),k=[t,W].join();if(tintaK==k||W<60)return;tintaK=k;const fs=parseFloat(getComputedStyle(p).fontSize)/U;await document.fonts.load(`40px Ephesis`,t);const im=$('#env .front');await im.decode().catch(()=>{});if(tintaK!=k)return;
 const c=document.createElement('canvas');c.width=W;c.height=h;const x=c.getContext('2d',{willReadFrequently:true});x.font=`400 ${fs*q}px Ephesis,cursive`;x.textAlign='center';x.textBaseline='middle';x.fillText(t,W/2,h*.52);const a0=x.getImageData(0,0,W,h).data,m=new Float32Array(W*h);for(let i=0;i<m.length;i++)m[i]=a0[i*4+3]/255;
 /* el grano se lee del papel que tiene debajo */x.clearRect(0,0,W,h);const e=im.naturalWidth/348;let gr=null;try{x.drawImage(im,40*e,215*e,268*e,46*e,0,0,W,h);const g=x.getImageData(0,0,W,h).data,l=new Float32Array(W*h);for(let i=0;i<l.length;i++)l[i]=(g[i*4]*.5+g[i*4+1]*.5)/255;const b=box(l,W,h,3*q);gr=l.map((v,i)=>clamp((v-b[i])*9,-1,1))}catch(e){gr=new Float32Array(W*h)}
 const b1=box(m,W,h,.45*q),b2=box(box(m,W,h,1.1*q),W,h,1.1*q),b3=box(box(m,W,h,2.6*q),W,h,2.4*q),D=x.createImageData(W,h),d=D.data,A=new Float32Array(W*h);
 for(let y=0,i=0;y<h;y++)for(let u=0;u<W;u++,i++){if(b3[i]<.004)continue;const X=u/q,Y=y/q,f=vn(X*1.1+Y*.5,Y*2.6)-.5,z=.6*b1[i]+.4*m[i]+f*.30*Math.min(1,b2[i]*3)+gr[i]*.10;A[i]=sm(.34,.60,z)}
 const s1=Math.max(1,Math.round(.55*q));for(let y=0,i=0;y<h;y++)for(let u=0;u<W;u++,i++){if(b3[i]<.004)continue;const X=u/q,Y=y/q,a=A[i],or=a*clamp(1-b2[i]*1.05),pr=.70+.30*vn(X*.075+3,Y*.05)+.10*(vn(X*.5,Y*.5)-.5),de=clamp(a*(pr+or*.42)*(.93-.20*gr[i])),ha=Math.max(0,b2[i]-a*.6)*.20+b3[i]*.07,
   up=i>=s1*W+s1?A[i-s1*W-s1]:0,lz=Math.max(0,up-a)*.42,T=Math.min(.97,de+ha*(1-de)),j=i*4;/* color de tinta azul marino que tira a verde donde quedó aguada */
   const k_=clamp(de*1.15);let R=22+26*(1-k_),Gg=62+44*(1-k_),B=104+48*(1-k_),O=T;if(lz>.01){const w=lz*(1-T),s=O+w||1;R=(R*O+226*w)/s;Gg=(Gg*O+244*w)/s;B=(B*O+252*w)/s;O=s}d[j]=R;d[j+1]=Gg;d[j+2]=B;d[j+3]=O*255}
 x.putImageData(D,0,0);c.style.cssText='position:absolute;left:0;top:0;width:100%;height:100%';p.textContent='';p.append(c);p.classList.add('pluma')}
const phone=matchMedia('(pointer:coarse)').matches,wa=(a,lines)=>a.href=(phone?`https://wa.me/${PHONE}?text=`:`https://web.whatsapp.com/send?phone=${PHONE}&text=`)+encodeURIComponent(lines.join('\n'));
function people(){const n=coming.filter(Boolean).length,t=G.seats,y=$('#yes');y.textContent=edit?'Guardar respuesta':plural?'Sí, ahí estaremos':'Sí, ahí estaré';
 $('#count').textContent=t==1?'':n==t?`Asistirán los ${t}`:n?`${n==1?'Asistirá':'Asistirán'} ${n} de ${t}`:'Marquen al menos una concha';y.disabled=!n}
const past=after;
function door(){const b=$('#door'),y=done?'Volver':'Confirmar asistencia',p=plural;/* antes de responder se pasa por la hora de la ceremonia; cuando la boda ya fue, no hace falta */b.dataset.next=after()||done?5:8;b.textContent=after()||done?y:'Un detalle más';{const n=past()&&!done,e=$('#door8');e.textContent=n?'Ver desde el inicio':y;e.dataset.next=n?1:5}$('#pun-t').innerHTML=`Queremos que ${p?'estén':'estés'} ahí cuando digamos <b class="acepto">¡Sí, acepto!</b><br>${p?'Lleguen':'Llega'} unos minutos antes para no perder${p?'se':'te'} ese momento.`;b.hidden=past()&&!done;$('#f4g').hidden=pub;$('#f4p').hidden=!pub;{const m=pub&&!!MIA.get();$('#mia').hidden=!m;$('#ini').hidden=m;$('#otro-t').hidden=!ajeno||m;if(ajeno)wa($('#otro-t'),['¡Hola, Vladimir y Angie!','Quiero abrir mi invitación en este teléfono.'])}spot_();foot5()}
function foot5(){$('#f5a').hidden=!!done||edit;{const r=!$('#p3').hidden;$('#f5b').hidden=!done||edit||r;$('#f5d').hidden=!r}$('#f5c').hidden=!edit;$('#redo').hidden=shut();if(done){YA7.pinta();YA7.mira()}voz5();{const A=after(),f=boda>0&&A;$$('.vf').forEach(e=>{e.hidden=!f;e.nextElementSibling.hidden=f});/* primero lo que falta: el mensaje. Después de la boda, solo los recuerdos: sus fotos son otras, las de la invitación ya salieron bajo la arena */if(A)$('#dejar').hidden=true;$('#ver9').hidden=!A;$('#ver9').textContent='Ver los recuerdos';$('#ver4').hidden=A}}
function setup(){door();$('#p3').hidden=true;const late=!!G&&!done&&shut();if(pub)return;$('#p1').hidden=!G||!!done||late;$('#p0').hidden=!!G&&!late;$('#need').hidden=late&&past();if(late){wa($('#need'),['¡Hola, Vladimir y Angie!',`Soy de la invitación de ${G.name}. No alcancé a responder a tiempo.`]);$('#p2').hidden=true;$('#f5').hidden=false;$('#no-t').textContent=past()?'¡Ya nos casamos!':'La lista ya cerró';$('#ask').textContent=past()?`Gracias por ser parte de nuestra historia, ${G.name}.`:`Las respuestas se recibieron hasta el ${CIERRE}. ${plural?'Escríbannos':'Escríbenos'} y lo vemos juntos.`;return}$('#p2').hidden=!G||!done;if(!G){if(dead||inv?.bad){$('#no-t').textContent=sinRed?'Se fue la señal':dead?'Este enlace ya no es válido':'Este enlace llegó incompleto';$('#ask').textContent=sinRed?'Tu invitación está a salvo. Vuelve a abrir el enlace cuando tengas conexión.':dead?'Si crees que es un error, escríbenos y lo revisamos.':'Ábrelo de nuevo desde el mensaje que te enviamos, o escríbenos y te lo mandamos otra vez.';$('#need').textContent='Escribir a los novios'}
  wa($('#need'),['¡Hola, Vladimir y Angie!',dead?'El enlace de mi invitación ya no es válido. ¿Me ayudan?':'Mi enlace de la invitación llegó incompleto. ¿Me lo mandan otra vez?']);return}
 if(done&&!edit)return thanks();$('#p1').hidden=false;$('#p2').hidden=true;
 const t=G.seats,w=$('#shells'),src=$('.prop').src;coming=Array.from({length:t},(_,i)=>!edit||done!='si'||i<(G.count??t));w.className='shells '+(t<=3?'few':t<=8?'':'many');
 w.replaceChildren(...coming.map((_,i)=>{const b=document.createElement('button'),m=new Image;b.setAttribute('aria-pressed',coming[i]);b.setAttribute('aria-label','Persona '+(i+1));m.src=src;m.alt='';m.style.rotate=(h2(i,3)*50-25)+'deg';b.append(m);
  b.onclick=()=>{if(t==1||sending)return;coming[i]=!coming[i];b.setAttribute('aria-pressed',coming[i]);suena('vidrio',{v:.22,r:coming[i]?2.2:1.7,d:.35});pisa(.15);buzz(8);people()};return b}));
 $('#guest').textContent=G.name;$('#valid').textContent=t==1?'':'Toquen la concha de quien no pueda venir';$('#valid').hidden=$('#count').hidden=t==1;
 $('#hasta').textContent=VER?'Vista previa: esta respuesta no se guarda':`Esperamos ${plural?'su':'tu'} respuesta hasta el ${CIERRE}`;$('#no').textContent=plural?'Esta vez no podremos':'Esta vez no podré';people()}
/* al llegar, las conchas se mueven una tras otra: se pueden tocar */
function nudge(){if(!calm&&G&&!done&&G.seats>1)$$('#shells img').forEach((m,i)=>m.animate(path(k=>({transform:`rotate(${9*Math.sin(k*13)*Math.pow(1-k,1.6)}deg)`}),30),{duration:900,delay:900+i*90}))}
/* la respuesta va directo a la lista de los novios; después solo queda dar las gracias */
let sending=false,tarde=false;
async function answer(yes){const n=yes?coming.filter(Boolean).length:0,b=$(yes?'#yes':'#no'),t=b.textContent;if(sending||yes&&!n)return;sending=true;asked++;b.textContent='Enviando…';$('#yes').disabled=$('#no').disabled=true;$('#fail').hidden=true;let r;
 // una red que parpadea no cuesta la respuesta: se intenta tres veces, y repetirla nunca la duplica
 for(let i=0;i<3&&!r;i++)try{r=VER?{name:G.name,seats:G.seats,status:yes?'si':'no',count:n,v:Date.now()}:await api({a:'resp',id:G.hash,n,v:G.v||0},20000)}catch(e){if(i<2)await new Promise(k=>setTimeout(k,1200*(i+1)))}if(!r){$('#fail').hidden=false;talla5(true);later({id:G.hash,n,v:G.v||0})}else later(null);sending=false;b.textContent=t;$('#no').disabled=false;people();if(!r)return;if(r.publica)return fuera_();if(r.gone){remember(null);dead=true;G=null;return setup()}
 edit=false;other=!!(r.ya);if('regalo' in r){regalo=r.regalo;mesa=r.mesa||[]}if(r.lugar){place=r.lugar;try{localStorage.setItem(HERE(),JSON.stringify(place))}catch(e){}}G={...G,name:r.name,seats:r.seats,count:r.count,v:r.v};
 if(r.cerrado&&r.status=='pendiente'){dress();return HINT[5]()}tarde=!!r.cerrado;
 done=r.status;remember(done);buzz(12);thanks();fadeL('#e-ask');$('#f5').classList.remove('show');agradecer();recuerdo();setTimeout(()=>{foot5();if(done&&scene==5&&!busy)$('#f5').classList.add('show')},1700);setTimeout(()=>{if(done&&!edit&&scene==5&&!busy){HINT[5]();cellsOf('#e-ask',i=>capF[i]=1)}},1500);turn('#p1','#p2')}
/* sin señal la respuesta no se pierde: queda en el teléfono y sale sola en cuanto vuelve la conexión, aunque se haya cerrado la página */
const COLA='va-cola',queued=()=>{try{return JSON.parse(localStorage.getItem(COLA))}catch(e){return null}},later=o=>{if(!VER)try{o?localStorage.setItem(COLA,JSON.stringify(o)):localStorage.removeItem(COLA)}catch(e){}};
let flushing=false;async function flush_(){const o=!SRC&&!VER&&!flushing&&!sending&&!document.hidden&&queued();if(!o||!G||o.id!=G.hash||edit&&scene!=5)return;flushing=true;const q=asked;try{const r=await api({a:'resp',...o},20000);if(q===asked&&!sending){later(null);$('#fail').hidden=true;edit=false;take(r);other=!!r.ya;tarde=!!r.cerrado&&!!done;if(done)thanks()}}catch(e){}flushing=false}
if(ROLE!='panel'){addEventListener('online',flush_);setInterval(flush_,12000);setTimeout(flush_,2500)}
/* corregir: se parte de lo ya respondido; si otra persona lo cambió mientras tanto, se muestra lo suyo y no se pisa */
$('#redo').onclick=()=>{if(busy||sending||!done||!$('#p3').hidden)return;edit=true;setup();$('#p1').hidden=true;$('#p2').hidden=false;foot5();HINT[5]();turn('#p2','#p1')};
$('#keep').onclick=()=>{if(sending)return;edit=false;thanks();foot5();HINT[5]();turn('#p1','#p2')};
/* compartir siempre lleva la invitación pública, nunca el enlace personal */
$('#mia').onclick=()=>{const h=MIA.get();if(h)location.hash=h};
const PUB=()=>window.COMPURL||window.PUBURL||location.href.split(/[?#]/)[0];
/* el menú del teléfono cuando existe; donde no lo hay o está bloqueado, uno propio con las mismas opciones */
const COMP=()=>({title:'Vladimir & Angie: nos casamos',text:'🌊 *¡Vladimir y Angie se casan!* 🐚\n\nEl mar trajo su invitación en una botella.\n\n💌 Ábrela aquí:',url:PUB(),...LIBRO?.comp()});
async function copiaE(u){try{await navigator.clipboard.writeText(u);return true}catch(e){const i=document.createElement('input');i.value=u;($('#comp').open?$('#comp'):document.body).append(i);i.select();const ok=document.execCommand('copy');i.remove();return ok}}
$('#share').onclick=async()=>{const d=COMP();if(navigator.share&&!window.PRUEBAMENU)try{return await navigator.share({text:d.text+'\n'+d.url})/* el enlace va dentro del texto: por separado, WhatsApp lo pega en la misma línea */}catch(e){if(e.name=='AbortError')return}
 const t=encodeURIComponent(d.text+'\n'+d.url),u=encodeURIComponent(d.url),x=encodeURIComponent(d.text),L={wa:'https://wa.me/?text='+t,tg:`https://t.me/share/url?url=${u}&text=${x}`,fb:'https://www.facebook.com/sharer/sharer.php?u='+u,ma:`mailto:?subject=${encodeURIComponent(d.title)}&body=${t}`,sm:(/iPhone|iPad/.test(navigator.userAgent)?'sms:&body=':'sms:?body=')+t};for(const k in L)$('#c-'+k).href=L[k];$('#c-co span').textContent='Copiar enlace';$('#comp').showModal()};
$('#c-co').onclick=async()=>{$('#c-co span').textContent=await copiaE(COMP().url)?'Copiado':'No se pudo copiar'};$('#comp').onclick=e=>{if(e.target==$('#comp')||e.target.closest('a,#c-x'))$('#comp').close()};
$('#yes').onclick=()=>answer(true);$('#no').onclick=()=>answer(false);
/* una muestra de cariño: solo para quien viene, y solo antes de la boda */
function cariño(){const v=done=='si'&&!after(),R=regalo&&regalo.c?regalo:null;$('#r-a').hidden=!v;/* la mesa aparece sola en cuanto los novios la asignan en su panel */$('#mesa-t').hidden=!v||!mesa.length;$('#mesa-t').textContent=mesa.length>1?`${plural?'Sus':'Tus'} mesas son la ${mesa.slice(0,-1).join(', la ')} y la ${mesa.at(-1)}`:`${plural?'Su':'Tu'} mesa es la ${mesa[0]}`;$('#trans').hidden=$('#r-d').hidden=!R;/* la frase vive en la tarjeta de gracias, a la vista; los datos del banco, en su propia hoja */$('#r-g').textContent=`${plural?'Su':'Tu'} abrazo es nuestro mejor regalo. Y si nace un sobrecito, será un pedacito de nuestro hogar.`;$('#r-t').textContent='Gracias de corazón por pensar en nuestro hogar.';$('#when .cita').innerHTML=today()?'Hoy, 4:30 p. m.':'Sábado 13 de marzo de 2027<br>4:30 p. m.';if(R)cuentas([R,R.o].filter(o=>o&&o.c))}
$('#trans').onclick=()=>{if(busy||sending)return;turn('#p2','#p3').then(regaloVe)};$('#r-v').onclick=()=>turn('#p3','#p2').then(regaloVe);/* la hoja del regalo es un momento aparte: su título va en la arena y abajo solo queda Volver */const regaloVe=()=>{foot5();HINT[5]()};
/* cada cuenta: la moneda y el banco, el número grande y de quién es. Tocar el número también lo copia */
function cuentas(L){const k=JSON.stringify(L),D=$('#r-d');if(D.dataset.k==k)return;D.dataset.k=k;D.replaceChildren(...L.map(o=>{const e=document.createElement('section'),q=(t,c,x)=>{const n=document.createElement(t);n.className=c;n.textContent=x;return n},[banco,mon]=o.b.split(/\s*,\s*/),m=mon?mon[0].toUpperCase()+mon.slice(1):'',b=q('button','num ink',''),n=q('b','',o.c),y=q('span','cop','Copiar');y.setAttribute('role','status');b.type='button';b.setAttribute('aria-label',`Copiar la cuenta ${o.c}${m?' en '+mon:''}`);b.append(n,y);b.onclick=async()=>{const ok=await copiaE(o.c);y.textContent=ok===false?'Mantén presionado':'Copiada';clearTimeout(b.t);b.t=setTimeout(()=>y.textContent='Copiar',2200)};const h=q('h3','ink',m||banco);if(m)h.append(q('small','',banco));e.append(h,b,q('p','ink tit',o.n));return e}))}
function thanks(){setTimeout(door);$('#p3').hidden=true;cariño();const y=done=='si',A=after(),H=today()&&y;$('#sum').textContent=A?y?'¡Gracias!':'Los extrañamos':H?'¡Es hoy!':y?'¡Gracias!':'Gracias por avisarnos';fit($('#sum'),44,275,30);$('#when').hidden=!y||A;const c=G?.count,q=c&&plural&&(c<G.seats||other)?`: ${c==1?'viene 1':'vienen '+c} de ${G.seats}`:'';
 $('#how').textContent=A?y?`Por celebrar con nosotros, ${G?.name||''}.`:'Gracias por el cariño de siempre.':tarde?'La lista ya cerró: la respuesta anterior sigue igual.':other?`Alguien de la familia ya respondió${y?q:' que no podrán venir'}.`:y?q&&q[2].toUpperCase()+q.slice(3)+'.':`${plural?'Los':'Te'} vamos a extrañar. Ese día ${plural?'los':'te'} llevamos en el corazón.`;$('#how').hidden=!$('#how').textContent}
/* la tarjeta de la respuesta mide lo que pide su contenido, con el mismo aire arriba y abajo. El borde de abajo no se mueve: el de arriba sube o baja y la arena que lo cubre va con él */
let H5=512,va5=0;
function talla5(suave){const p=$$('#s5 .pane').find(e=>!e.hidden);if(!p||!p.offsetWidth)return;p.style.bottom='auto';const h=Math.max(250,Math.min(560,p.scrollHeight/U+116));p.style.bottom='';const de=H5;if(Math.abs(h-de)<1.5)return;
 const pon=(v,fin)=>{H5=v;$('#s5 .rsvp').style.setProperty('--H',v.toFixed(2));const r=REST[5][0];r[1]=686-v+24;r[3]=v-46;if(suave&&scene==5){settle(5);if(fin)gritSeat(5,0)}},yo=++va5;
 if(!suave||calm)return pon(h,true);const t0=performance.now(),paso=()=>{if(yo!=va5)return;const k=Math.min(1,(performance.now()-t0)/620),e=k*k*(3-2*k);pon(de+(h-de)*e,k==1);if(k<1)requestAnimationFrame(paso)};requestAnimationFrame(paso)}
async function turn(a,b){const A=$(a),B=$(b);await anim(A,[{opacity:1,transform:'none'},{opacity:0,transform:`translateY(${-8*U}px)`}],{duration:220});A.hidden=true;B.hidden=false;talla5(true);A.getAnimations().forEach(x=>x.cancel());B.animate([{opacity:0,transform:`translateY(${10*U}px)`},{opacity:1,transform:'none'}],{duration:calm?1:420,easing:'cubic-bezier(.2,.8,.3,1)'})}

/*MENSAJE*/
/* el mar vivo ya está dibujado debajo: el agua de espera se disuelve sobre él y la ola empieza a retirarse */
async function calmWater(){window.AG&&(AG.live=1);await nap();await nap();const a=$('#agua');if(!a)return;a.classList.add('fuera');setTimeout(()=>{a.remove();window.AG?.end()},1000);await wait(300)}
let rz,lw=0;addEventListener('resize',()=>{clearTimeout(rz);rz=setTimeout(resized,180)});
/* fuera del sello, cualquier toque también pide la pantalla completa (Android); si alguien sale de ella, el siguiente la recupera */
addEventListener('pointerup',e=>{if(!SRC&&!busy&&e.pointerType!='mouse'&&!e.target.closest?.('a,.share,#seal,#sound'))window.PANTALLA?.ask()});
const tecla=()=>/^(TEXTAREA|INPUT)$/.test(document.activeElement?.tagName||'');addEventListener('focusout',()=>{if(!SRC)setTimeout(()=>{if(!tecla()){window.PANTALLA?.fit();resized()}},350)});
function resized(){if(!SRC&&tecla())return;const v=[VW,VH,U].join();if(!SRC&&busy&&!flood&&$('#agua')==null&&!document.fullscreenElement){rz=setTimeout(resized,250);return}const soft=innerWidth==lw,v0=VH;lw=innerWidth;measure();if(SRC){if(soft&&v0==VH&&anchorN)return;sizeSea();nvDraw?.();for(const c of beds)bedFit(c);return}
 // una barra del navegador que se esconde no cambia las medidas: nada se toca. Si de verdad cambió la pantalla, hoja y arena se acomodan juntas
 if(v==[VW,VH,U].join())return;sizeSea();if(scene==5)talla5();HINT[scene]?.();if(scene==4)tick(true);placeProps(scene);for(const p of PR){Object.assign(p,{x:p.hx,y:p.hy,a:p.ha});drawProp(p)}if(scene==3&&cover){const g=gust;bury(true);if(g)wash()}settle(scene);if(LIBRO&&beds.length)LIBRO.mide()}
/* si se abre otro enlace en la misma pestaña, la invitación cambia de familia sin recargar */
addEventListener('hashchange',()=>{if(SRC)return;const v=decodeInvite(location.hash);if(!v||!v.bad&&!conoce(v.hash)||document.body.classList.contains('closed'))return location.reload();inv=v;G=v.bad?null:v;pub=edit=other=false;hide_();dead=false;asked++;done=recall();where();dress();if(scene==5)HINT[5]();if(!G)closed();else{sync();if(done&&scene==1)llega();else if(scene==7)go(done?5:1)}});
addEventListener('visibilitychange',()=>{if(!SRC&&!document.hidden)sync()});addEventListener('online',()=>{if(!SRC)sync()});
const FOAMS=['FOAMIMG','GRAINIMG'];
/* hojas del panel: el mismo papel, la misma arena, los mismos granos y la misma inclinación que las tarjetas de la invitación.
   La playa entera se desplaza con la página, así que cada hoja descansa siempre sobre su pedazo de arena */
let bedL=null,beds=[];const LISTA={};LISTA.p=new Promise(ok=>LISTA.ok=ok);/* se cumple cuando el panel ya tiene qué mostrar */const BM=44,BED=[27,198,336,466,.7,.24];
async function bedInit(im){const L=bedL=new Layer(document.createElement('canvas'),FS_SEA,true);L.size=()=>{};L.ask();await L.ready();const up=L.init;
 L.init=function(im){const d=[dirtyM,dirtyC,dirtyD,dirtyL],s=[...spanG];if(!up.call(L,im))return false;[dirtyM,dirtyC,dirtyD,dirtyL]=d;[spanG[0],spanG[1]]=s;L.wetT=-1;
  const g=L.g;L.bind('W');g.texImage2D(g.TEXTURE_2D,0,g.RGBA8,1,1,0,g.RGBA,g.UNSIGNED_BYTE,new Uint8Array(4));L.bind('E');g.texImage2D(g.TEXTURE_2D,0,g.RG32F,N,1,0,g.RG,g.FLOAT,new Float32Array(N*2).fill(-9999));L.bind('C');g.texImage2D(g.TEXTURE_2D,0,g.RGBA8,1,1,0,g.RGBA,g.UNSIGNED_BYTE,new Uint8Array(4));moved=true;return true};
 if(!L.init(im)){bedL=null;return}
 if(SRC)$$('#novios .paper').forEach((e,i)=>{if(e.id!='n-state'&&!e.querySelector('.leaf'))bedAdd(e,i)})}
function bedDel(c){c.ro.disconnect();clearTimeout(c.t);if(c.tex&&c.texL===bedL?.p)bedL.g.deleteTexture(c.tex);c.tex=null;c.W=0;beds=beds.filter(x=>x!==c);c.e.remove()}
function bedAdd(e,i,rot=0){const leaf=document.createElement('div'),cv=document.createElement('canvas');leaf.className='leaf';cv.className='bed';cv.setAttribute('aria-hidden','true');leaf.append(...e.childNodes);if(rot)leaf.style.transform=`rotate(${rot}rad)`;e.append(leaf,cv);
  const c={e,leaf,cv,x:cv.getContext('2d'),map:document.createElement('canvas'),n:5+i,SL:[0,0,0,0],SV:[0,0,0,0],due:[0,0,0,0],wv:[4,5,6,5],tl:{x:0,y:0,tx:0,ty:0,fx:0,fy:0,vx:0,vy:0},li:{k:0,v:0,t:0,on:0,as:0},rot,dv:1,K:SIDES(5+i,BED[5]),g:0,f:1,t:0,G:[],at(u,v,z){const a=Math.cos(this.rot),b=Math.sin(this.rot),[X,Y]=lens(u*a-v*b,u*b+v*a,z,this.live?this.tl:{x:0,y:0},this.f);return[X+this.W/2,Y+this.HH/2]}};beds.push(c);
  c.ro=new ResizeObserver(()=>{/* si la hoja cambia de tamaño, su arena se estira con ella en el mismo cuadro; el repintado llega después y no se nota */if(c.W&&leaf.offsetWidth)Object.assign(cv.style,{width:leaf.offsetWidth+2*BM*U+'px',height:leaf.offsetHeight+2*BM*U+'px'});clearTimeout(c.t);c.t=setTimeout(()=>bedFit(c),90)});c.ro.observe(e);
  const at=v=>{if(v.pointerType!='mouse'&&quality<.75)return;const r=e.getBoundingClientRect();c.tl.tx=clamp((v.clientX-r.left-r.width/2)/(r.width*.44),-1,1);c.tl.ty=clamp(((v.clientY+OY)-r.top-r.height/2)/(r.height*.5),-1,1)},off=()=>c.tl.tx=c.tl.ty=0;
  e.addEventListener('pointermove',at);e.addEventListener('pointerdown',at);for(const k of ['pointerleave','pointercancel'])e.addEventListener(k,off);e.addEventListener('pointerup',v=>v.pointerType!='mouse'&&off());return c}
const bedAt=c=>{const r=c.e.getBoundingClientRect();return[(r.left+(SRC?scrollX:0))/U,(r.top+OY+(SRC?scrollY:$('#todos').scrollTop))/U]};
function bedFit(c){const w=c.leaf.offsetWidth,h=c.leaf.offsetHeight;if(!w||!h||!bedL)return;const was=c.w&&[c.w,c.h];c.w=w/U;c.h=h/U;c.W=c.w+2*BM;c.HH=c.h+2*BM;c.d=Math.min(devicePixelRatio||1,2,Math.sqrt((phone?1.1e6:3.2e6)/(c.W*c.HH*U*U)),4000/(c.HH*U));c.live=h<1500;c.f=Math.min(1,480/c.h);c.p=bedAt(c);
 if(!was||c.h/was[1]>1.7||was[1]/c.h>1.7)c.G=gritNew(c.w,c.h,c.K,c.n);else for(const p of c.G){p.x*=c.w/was[0];p.y*=c.h/was[1]}
 const s=Math.min(1,3000/c.HH);c.map.width=Math.round(c.W*s);c.map.height=Math.round(c.HH*s);pile(c.map,c.map.getContext('2d'),s,0,0,[[BM,BM,c.w,c.h,c.rot*180/Math.PI,BED[5],23]],[],c.n);c.fresh=true;Object.assign(c.cv.style,{left:-BM*U+'px',top:-BM*U+'px',width:c.W*U+'px',height:c.HH*U+'px'});c.cv.width=Math.round(c.W*U*c.d);c.cv.height=Math.round(c.HH*U*c.d);bedDraw(c)}
const NONE=new Float32Array(40),FARP=new Float32Array(12).fill(-9999),ONE=new Float32Array([0,1,1,0,0,1,1,0,0,1,1,0]);
/* las hojas que no están a la vista se anotan y se pintan cuando asoman */
const near=c=>{const r=c.e.getBoundingClientRect();return r.width>0&&r.bottom>-60&&r.top<innerHeight+60};
function bedDraw(c){const L=bedL,g=L?.g,k=c.d*U;if(!c.W||!L?.ok)return;if(!near(c)){c.old=true;/* en el libro puede haber decenas de hojas: la que se aleja suelta su lienzo */if(!SRC&&c.cv.width){c.cv.width=c.cv.height=0;c.cv.classList.remove('on')}return}c.old=false;if(!c.cv.width){c.cv.width=Math.round(c.W*U*c.d);c.cv.height=Math.round(c.HH*U*c.d)}c.cv.classList.add('on');const w=c.cv.width,h=c.cv.height;
 // un solo lienzo de trabajo que nunca se encoge, y el relieve de cada hoja se sube una vez
 if(L.cv.width<w||L.cv.height<h){L.cv.width=Math.max(L.cv.width,w);L.cv.height=Math.max(L.cv.height,h)}g.viewport(0,0,w,h);
 if(L.wetT!==bedT>>4){L.wetT=bedT>>4;L.bind('W');g.texImage2D(g.TEXTURE_2D,0,g.RGBA8,gw,gh,0,g.RGBA,g.UNSIGNED_BYTE,wetB)}
 L.bind('D');if(!c.tex||c.texL!==L.p){c.tex=g.createTexture();c.texL=L.p;c.fresh=true}g.bindTexture(g.TEXTURE_2D,c.tex);if(c.fresh){c.fresh=false;for(const [a,b] of [[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE],[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR]])g.texParameteri(g.TEXTURE_2D,a,b);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,c.map)}const ox=c.p[0]-BM,oy=c.p[1]-BM;
 L.uni('R',w,h);L.uni('LU',...LUZ.rgb);L.uni('K',k);L.uni('T',3);L.uni('O',ox,oy);L.uni('HW',WU,HU);L.uni('CV',0,0,WU>520?1:1/Math.max(1,VH/U/693,WU/390),WU>520?1:0);L.uni('WU',WU);L.uni('DV_',c.dv);L.uni('SUE',0);L.uni('EB',-99);L.uni('SL',...c.SL);L.uni('LI',c.li.k);L.uni('Q',ox+c.W/2,oy+c.HH/2,c.w/2,c.h/2);L.uni('QR',Math.cos(c.rot),Math.sin(c.rot),c.n*17.3,1);const t=c.live?c.tl:{x:0,y:0};L.uni('TL',t.y*c.f*-3.4*Math.PI/180,t.x*4*Math.PI/180);
 g.uniform4fv(L.u.RP||(L.u.RP=g.getUniformLocation(L.p,'RP')),NONE);g.uniform4fv(L.u.PP||(L.u.PP=g.getUniformLocation(L.p,'PP')),FARP);g.uniform4fv(L.u.PK||(L.u.PK=g.getUniformLocation(L.p,'PK')),ONE);g.clearColor(0,0,0,0);g.clear(g.COLOR_BUFFER_BIT);g.drawArrays(g.TRIANGLES,0,3);c.x.clearRect(0,0,w,h);c.x.drawImage(L.cv,0,L.cv.height-h,w,h,0,0,w,h);gritDraw(c.x,c,k)}
let bedT=0;
function bedStep(dt){const look=bedT++%12==0;
 // mientras la playa se seca, el montón de cada hoja se seca a la par
 /* la humedad se copia a las hojas una vez cada 16 cuadros (wetT): pintarlas más seguido daba el mismo dibujo */if(seaT<110&&ground.toda&&bedT%16==0){ground.toda=false;for(const c of beds)if(c.W&&!c.on&&near(c))bedDraw(c)}
 if(moved){moved=false;for(const c of beds)if(c.W&&!c.on)bedDraw(c)}
 for(const c of beds){const t=c.tl;if(!c.W)continue;if(c.old&&bedT%4==0)bedDraw(c);
  if(look){const p=bedAt(c);if(!c.on&&Math.abs(p[0]-c.p[0])+Math.abs(p[1]-c.p[1])>.6){c.p=p;bedDraw(c)}}if(calm)continue;sway(t,dt);const go=Math.abs(t.x)+Math.abs(t.y)+Math.abs(t.vx)+Math.abs(t.vy)>.002||c.li.k>0||c.li.as>0||c.SL.some(v=>v>0);if(!go&&!c.on)continue;
  const r=c.e.getBoundingClientRect(),X=r.left/U,Y=(r.top+OY)/U,tf=go?`perspective(${900*U}px) rotateX(${t.y*c.f*-3.4}deg) rotateY(${t.x*4}deg)${c.li.as?` translateY(${1.5*c.li.as*U}px) scale(${1-.0045*c.li.as})`:''}`:'',ro=c.rot?` rotate(${c.rot}rad)`:'';limpia(c.li,t,c.f,dt,()=>posa(X,Y,c.w,Math.min(c.h,HU),0),c.SL,c.SV);pour({...c,x:X,y:Y},dt);
  const at=c.at;c.at=(u,v,z)=>{const q=at.call(c,u,v,z);return[q[0]+X-BM,q[1]+Y-BM]};const mv=gritStep(c,dt);c.at=at;c.on=go||mv;c.leaf.style.transform=tf+ro;if(c.live)bedDraw(c);else{c.cv.style.transform=tf;if(mv)bedDraw(c)}}}
/* el panel vive en la misma playa */
/* el lienzo de arena mide dos pantallas y viaja con la página; solo se vuelve a pintar cuando el recorrido se acerca a su orilla */
let damp=0,anchored=false,moved=false,anchorN=0,pageH=0;
function anchor(){if(anchorN++%15==0)pageH=(SRC?document.body.scrollHeight:$('#t-in').offsetHeight)/U;const max=Math.max(0,pageH-HU*2),y=clamp(sY()/U-HU*.5,0,max);if(!anchored||Math.abs(y-groundY)>HU*.32||(y==0||y==max)&&y!=groundY){anchored=moved=true;groundY=y;$('#ground').style.top=y*U+'px';return true}return false}
/* el panel cambia de vista como la invitación: la ola sube, tapa todo, y al bajar deja a la vista lo nuevo. Si la página está bajada, el mar entra por el borde de la pantalla */
/* regla general: con el agua cubriendo la pantalla no se puede deslizar; se suelta cuando la marea ya volvió arriba */const marea_=()=>!!$('#agua:not(.fuera)')||!!flood||!!oleada.on||document.body.classList.contains('tide');
for(const e of ['touchmove','wheel'])addEventListener(e,x=>{if(marea_()&&x.cancelable&&!x.ctrlKey)x.preventDefault()},{passive:false,capture:true});
addEventListener('keydown',x=>{if(marea_()&&/^(Arrow(Up|Down)|Page(Up|Down)|Home|End| )$/.test(x.key)&&!/INPUT|TEXTAREA|SELECT|BUTTON/.test(x.target.tagName))x.preventDefault()},true);
async function oleada(f){if(calm||!sea.ok||oleada.on||document.hidden||flood){await f();return}oleada.on=true;const e=$('#sea'),P=$('#novios'),b=document.body.classList,n=oleada.n=(oleada.n||0)+1,y0=padT*U;P.style.pointerEvents='none';b.add('tide');
 if(scrollY>y0+2){e.style.top=scrollY-y0+'px';e.animate([{transform:`translateY(${-Math.min(scrollY,VH*.3)}px)`},{transform:'none'}],{duration:600,easing:'ease-out'})}
 const c=$('#n-cta');if(c.offsetParent&&!c.classList.contains('lee')&&innerWidth<960)c.animate(path(x=>({translate:`${4*Math.sin(x*5)*U}px ${78*x*x*U}px`,rotate:`${-3*x*Math.sin(x*4)}deg`}),24),{duration:620,delay:1000,easing:'linear',fill:'forwards'});
 try{await surge(FULL(),1.7);await f();e.style.top=scrollY>y0+2?scrollY-y0+'px':'';await nap();await wait(300)}finally{c.getAnimations().forEach(a=>a.cancel());P.style.pointerEvents='';oleada.on=false}
 sale([...$$('#ms-bar .b'),$('#n-cta .b')]);
 surge(null,3.3).then(()=>{if(oleada.n!=n||oleada.on)return;const Y=parseFloat(e.style.top)||0,fin=()=>{if(oleada.n==n&&!oleada.on){b.remove('tide');e.style.top=''}};if(!Y)return fin();e.animate([{transform:'none'},{transform:'translateY(-190px)'}],{duration:900,easing:'ease-in'}).finished.then(fin,fin)})}
/* los botones del panel también asoman desde abajo cuando el agua los descubre: primero los de abajo, con peso, pasando apenas de largo */
function sale(L){if(calm)return;for(const e of L){if(!e?.offsetParent)continue;const r=e.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)continue;const g=rnd(-1.4,1.4);e.animate(path(x=>{const t=x*1.9,s=Math.exp(-3.8*t)*(Math.cos(3.1*t)+1.22*Math.sin(3.1*t)),q=100*(1-sm(.02,.75,t));return{opacity:sm(0,.12,t),translate:`0 ${(r.height*.95*s).toFixed(1)}px`,rotate:(g*s).toFixed(2)+'deg',clipPath:`polygon(-12% -45%,112% -45%,112% ${145-q*1.2}%,82% ${145-q*1.32}%,55% ${145-q*1.14}%,27% ${145-q*1.36}%,-12% ${145-q*1.18}%)`}},40),{duration:1900,delay:350+1500*(1-clamp(r.top/innerHeight)),easing:'linear',fill:'backwards'})}}
let ROTULO='Nuestros invitados';
async function shore(){scene=6;if(phone)quality=.85;measure();const P=$('#novios'),top=window.PANTALLA?.ios&&innerHeight<VH-70?PANTALLA.alto():0;padT=top/U;P.style.paddingTop=top+'px';document.body.style.minHeight=VH+top*2+'px';lw=innerWidth;try{history.scrollRestoration='manual'}catch(e){}const up=()=>{if(Math.abs(scrollY-top)>1&&scrollY<=top)scrollTo(0,top)};up();nvDraw=()=>{P.style.setProperty('--pu',U+'px');document.body.style.setProperty('--vh',VH+'px');clearL();{const e=$('#e-nov'),b=e.dataset.b||(e.dataset.b=e.dataset.box),v=b.split(',').map(Number);v[1]+=Math.round(padT);e.dataset.box=v.join(',')}etch('#e-nov',[[ROTULO,36,46]]);anchored=false};
 P.style.setProperty('--shell',`url(${$('.prop').src})`);P.style.setProperty('--pu',U+'px');ground.ask();sea.ask();
 const [S,F,G]=await textures();await cap(document.fonts.load('700 30px KalamSand','Nuestros').catch(()=>{}),4000);const im={S,F,G};await ground.ready();await sea.ready();sizeSea();gl=ground.init(im);if(!gl)$('#ground').hidden=true;await nap();sea.init(im);await nap();lo=66+padT;am=34;sizeSea();nvDraw();await nap();up();base.fill(rest(0));
 // al abrir el panel el mar se retira y deja la lista a la vista; con cada respuesta nueva vuelve a subir un poco
 const cl=document.body.classList;if(!calm&&sea.ok){cl.add('tide');lifeF.fill(0);bareF.fill(1);base.fill(FULL());flood={up:true,to:FULL(),d:.01,t:9,ok:null}}beat=1;roll();await calmWater();const bi=bedInit(im).catch(e=>{console.error(e);bedL=null});/* el mar no se retira hasta que la lista y la arena de cada hoja están listas: antes las sombras aparecían después, de golpe */await cap(Promise.all([bi,SRC?LISTA.p:0]),9000,()=>{}).catch(()=>{});for(const c of beds)bedFit(c);await nap();
 if(cl.contains('tide')){await surge(null,2.6);cl.remove('tide')}await bi;tide=async()=>{if(calm||flood||!sea.ok||scrollY>VH*.6)return;cl.add('tide');await surge(HU*.42,1.1);await surge(null,2.4);cl.remove('tide')}}
/* las texturas se descifran fuera del hilo que anima el agua. En teléfonos con poca memoria una foto puede llegar vacía sin avisar: cada una se
   mira antes de usarla y, si salió negra, se intenta por otro camino, a la mitad de tamaño y, al final, con un color liso de arena */
let lite=false;const seen_=b=>{const c=document.createElement('canvas');c.width=c.height=4;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(b,0,0,4,4);return x.getImageData(0,0,4,4).data.reduce((s,v,i)=>i%4==3?s:s+v,0)/48};
async function grab(u,min){const pic=async()=>{const i=new Image;i.src=u;await cap(i.decode(),9000,()=>{throw 0});return i},half=i=>{const c=document.createElement('canvas');c.width=i.naturalWidth>>1;c.height=i.naturalHeight>>1;c.getContext('2d').drawImage(i,0,0,c.width,c.height);return c};
 const ways=[async()=>{const c=new AbortController,t=setTimeout(()=>c.abort(),9000);try{return await createImageBitmap(await(await fetch(u,{signal:c.signal})).blob())}finally{clearTimeout(t)}},pic,async()=>half(await pic())];for(const w of lite?[ways[2],ways[2]]:[...ways,ways[2]])try{const b=await w();if(seen_(b)>min)return b;b.close?.()}catch(e){await new Promise(k=>setTimeout(k,120))}
 return plain(min)}
const plain=min=>{const c=document.createElement('canvas');c.width=c.height=4;const x=c.getContext('2d');x.fillStyle=min>90?'#d0c2b3':min>40?'#7f7f7f':'#444';x.fillRect(0,0,4,4);return c}
/* con la red lenta la ola no espera a las fotos de la arena y la espuma: sale con un color liso y, cuando llegan, el dibujo se rehace con ellas */
const textures=()=>{let late=false;const L=[[$('#beach').src,100],[FOAMS[0],12],[FOAMS[1],60]].map(([u,m])=>{const g=grab(u,m);return cap(g,5500,()=>{late=true;return plain(m)})}),all=Promise.all(L);all.then(()=>{if(late&&tries++<4)setTimeout(()=>{ground.heal();sea.heal();bedL?.heal()},4000)});return all};let tries=0;
/* pase lo que pase, a los pocos segundos el agua se aparta y la invitación se puede usar */
let up_ok=false;function rescue(e){if(up_ok)return;up_ok=true;if(inicio3.pend){inicio3.pend=0;if(B3?.on)E3.vis=true}if(e)console.warn(e);const a=$('#agua');if(a){a.classList.add('fuera');setTimeout(()=>{a.remove();window.AG?.end()},800)}try{if(HU<2||!PR.length)placeProps(scene,true)}catch(e){}if(!beat){beat=1;roll()}flood={up:true,to:FULL(),d:.01,t:9,ok:null};surge(null,2.6);busy=false;if(!G&&!pub)try{closed()}catch(e){}}
let fontLate=false,late_=0;if(!SRC){const w=setInterval(()=>{if(up_ok)return clearInterval(w);if(!document.hidden&&++late_>13){clearInterval(w);rescue('arranque lento')}},1000)}
(async()=>{if(SRC){shore().catch(e=>{console.error(e);$('#agua')?.remove();document.body.classList.remove('tide')});return panel()}try{const espera=abreCorto,SY=espera?null:sync();if(phone&&!/iPhone/.test(navigator.userAgent))quality=.85;/* cada teléfono recuerda con qué nitidez fue fluido y la próxima visita empieza ahí; el ajuste sigue solo, hacia arriba o hacia abajo */try{const r=JSON.parse(localStorage.getItem('va-nit'));if(phone&&r&&Date.now()-r.t<12096e5&&ESC.includes(r.q))quality=Math.min(quality,r.q)}catch(e){}measure();lw=innerWidth;const c=$('#card').cloneNode(true);c.removeAttribute('id');c.querySelectorAll('[id]').forEach(e=>e.removeAttribute('id'));$('#slot').append(c);
 ground.ask();sea.ask();const TX=textures(),first=[...$$('#s1 img'),...$$('.prop'),...$$('.over img')];await Promise.all([Promise.race([Promise.all(first.map(i=>i.decode().catch(()=>{}))),new Promise(k=>setTimeout(k,4500))]),...['82px Ephesis','20px Bellefair','700 30px KalamSand'].map(x=>cap(document.fonts.load(x,'Vladimir 78 días').catch(()=>{}),4000,()=>{fontLate=true}))]);if(fontLate)document.fonts.ready.then(()=>{if(!busy){dress();HINT[scene]?.();if(scene==4)tick(true)}});if(up_ok)return;
 if(espera)await espera;/* antes de decidir a qué escena se entra hay que saber si esta familia ya respondió, aunque lo haya hecho en otro teléfono */if(G&&(!done||after()))await Promise.race([SY||sync(),new Promise(k=>setTimeout(k,3000))]);dress();const [S,F,Gr]=await TX,im={S,F,G:Gr};/* el sonido se prepara ya, no cuando termina de cargar todo: si el navegador lo permite, o si la persona ya tocó la pantalla, suena con la primera ola */if(G||pub)startSound();await ground.ready();await sea.ready();await nap();sizeSea();gl=ground.init(im);await nap();sea.init(im);await nap();if(up_ok)return;placeProps(scene,true);
 const no=!G&&!pub;const M=!no&&(LIBRO?(await LIBRO.lee(),0):toca7());if(LIBRO){LIBRO.modo();inicio3.pend=!calm&&modo=='leer'?1:0;show(7);cover=0;HINT[7]()}else if(no)closed();else if(M){inicio3.pend=calm?0:1;lee=M;modo='leer';show(7);cover=0;HINT[7]()}else if(after()&&G){show(9);cover=0;HINT[9]()}else if(done){show(5);cover=0;HINT[5]()}else HINT[1]();await nap();placeProps(scene,true);palm(),rayos();ribbon();gull();{const b=$('.brillo'),m=`url(${$('#whole img').src}) 0 0/100% 100% no-repeat`;b.style.webkitMask=m;b.style.mask=m;b.hidden=false;const l=$('.luz'),w=`url(${$('#env .back').src}) 0 0/100% 100% no-repeat`;l.style.webkitMask=w;l.style.mask=w;l.hidden=false}lifeF.fill(0);bareF.fill(1);base.fill(FULL());flood={up:true,to:FULL(),d:.01,t:9,ok:null};if(!no)seat(scene,-1);if(scene==1)write('#e-hint');beat=1;roll();
 // lo de las escenas siguientes (fotos, tarjetas, música) se pide ya, sin que la primera ola lo espere
 preload();photos();if(G||pub){startSound();$('#share').classList.add('show')}
 // el agua se deja ver un momento: retirarse antes de 1,2 s parece un parpadeo y después de 2 s, una espera
 await new Promise(k=>setTimeout(k,calm?0:Math.max(0,900-(performance.now()-(window.AG?.t0||0)))));if(up_ok)return;try{probe()}catch(e){console.warn(e)}await nap();if(scene==7&&modo=='leer'&&!calm)await Promise.race([inicio3(),new Promise(k=>setTimeout(k,5000))]).catch(()=>{});else await calmWater();if(up_ok&&!inicio3.ya)return;up_ok=true;if(scene==5&&G&&!dead){HINT[5]();foot5();$('#f5').classList.add('ya','show')}if(scene==9)$('#f9').classList.add('ya','show');const p=surge(null,3.3);busy=false;/* la solapa curva se prepara con la escena ya quieta, para que al tocar el sello no haya que esperar nada */if(!calm&&scene==1){const prep=()=>{if(scene!=1||busy)return;try{if(!flapTex(true))return setTimeout(prep,140)}catch(e){}flapReady()};setTimeout(prep,3600)}setTimeout(async()=>{if(dial.c||!ground.ok)return;const r=await ringOf(0);dial.c=dial.c||[r]},3800);if(dead&&!document.body.classList.contains('closed'))closed();else if(done&&(scene==1||scene==7&&lee=='plazo'&&modo!='escribir'))llega();else if(scene==7&&modo=='leer'){}await p}catch(e){rescue(e)}})();
