/* el agua del primer instante: mismo oleaje, mismos colores y mismo reloj que el mar completo (FS_SEA en app.js), sin esperar ninguna descarga */
/* El sonido se pide en el primer instante. Si el navegador lo deja sonar solo, suena; si exige un toque (iPhone y casi todos los Android), vale el primero, aunque
   llegue mientras la página todavía carga: app.js continúa con este mismo motor */
if('PANEL'!='1')try{try{navigator.audioSession&&(navigator.audioSession.type='playback')}catch(e){}const c=window.AC0=new (window.AudioContext||webkitAudioContext)(),T=['pointerdown','pointerup','touchend','click','keydown'],f=()=>{if(c.state=='running')T.forEach(t=>removeEventListener(t,f,true));else c.resume()?.catch?.(()=>{})};T.forEach(t=>addEventListener(t,f,true));f()}catch(e){}
/* pantalla completa de verdad. En Android y computadora la da el navegador al tocar el sello. Safari de iPhone no la ofrece, pero sí deja que la página
   se dibuje debajo de la hora y de la barra de direcciones cuando el documento es más alto que la ventana y está desplazado justo esa franja:
   el lienzo mide toda la pantalla, el documento se queda quieto en esa posición y las coordenadas del dedo se corrigen con PANTALLA.top */
window.PANTALLA=(()=>{const d=document.documentElement,n=navigator,ios=/iPhone/.test(n.userAgent)&&!/CriOS|FxiOS|EdgiOS|OPT\/|GSA|FBAN|FBAV|Instagram/.test(n.userAgent),ver=+(n.userAgent.match(/Version\/(\d+)/)||[])[1]||(window.CSS?.supports?.('anchor-name','--a')?26:0);
 /* en navegación privada Safari no dice cuánto mide la pantalla: repite el tamaño de la ventana. El ancho sí es verdadero y basta para saber qué iPhone es */
 const scr=Math.max(screen.width,screen.height),W0=Math.min(innerWidth,innerHeight),alts={320:693,360:780,375:Math.max(innerWidth,innerHeight)>610?812:667,390:844,393:852,402:874,414:896,420:912,428:926,430:932,440:956},long=/iPhone/.test(n.userAgent)?Math.max(scr,alts[W0]||0):scr,tops={667:20,736:20,812:47,844:47,852:59,874:62,896:47,912:68,926:47,932:59,956:62};
 const o={on:false,own:false,top:0,w:0,h:0,u:1,bot:0,ios:ios&&ver>=26,alto:()=>tops[long]??59,size:()=>'PANEL'=='1'?long:o.h,/* responde si la pantalla cambió, para esperar el tamaño nuevo antes de animar */
  async ask(){const f=d.requestFullscreen||d.webkitRequestFullscreen;if(!f||!matchMedia('(pointer:coarse)').matches||document.fullscreenElement||document.webkitFullscreenElement||matchMedia('(display-mode:standalone),(display-mode:fullscreen)').matches)return false;const h=innerHeight;try{await Promise.race([f.call(d,{navigationUI:'hide'}),new Promise((_,k)=>setTimeout(k,900))]);for(let i=0;i<14&&innerHeight==h;i++)await new Promise(k=>setTimeout(k,25));await new Promise(k=>setTimeout(k,60));return innerHeight!=h}catch(e){return false}}};
 /* el alto que siempre está libre, con las barras del navegador desplegadas: no cambia cuando se esconden, así nada se mueve ni se vuelve a medir */
 const small=()=>{const e=document.createElement('div');e.style.cssText='position:absolute;top:0;width:0;height:100vh;height:100svh;visibility:hidden';(document.body||d).append(e);const v=e.offsetHeight;e.remove();return Math.min(v||1e9,innerHeight)};
 /* única medida de toda la invitación: la hoja (CSS, --u) y la arena (app.js) leen este mismo número, por eso no pueden separarse.
    La composición útil va de y=25 a y=755; en iPhone lo de arriba pasa por debajo de la hora. El lienzo sobra un poco por ambos lados porque
    dentro de WhatsApp las barras son más altas que en Safari y no hay forma de saber cuál de los dos es */
 /* solo cuenta como escribir si el campo admite texto: en el libro la carta es un campo de solo lectura, y al tocarla la página se quedaba corrida hacia arriba */
 const teclea=()=>{const a=document.activeElement;return/^(TEXTAREA|INPUT)$/.test(a?.tagName||'')&&!a.readOnly};
 const pin=()=>{if(o.on&&!teclea()&&Math.abs(scrollY-o.top)>.5)scrollTo(0,o.top)};
 /* la vista previa se abre dentro de la aplicación de los novios, a pantalla completa de verdad: no hay barras que esquivar, solo la hora */
 const marco=(()=>{try{return 'PANEL'!='1'&&parent!==window&&!!parent.TAPADA}catch(e){return false}})();if(marco){d.classList.add('marco');d.style.setProperty('--hora',(tops[long]??59)+'px')}
 const fit=o.fit=()=>{if(o.w&&teclea()||o.w&&(window.visualViewport?.scale||1)>1.02)return;const W=innerWidth,H=innerHeight;let on=ios&&ver>=26&&W<H&&!marco,S=H,ti=0,h=H,top=0;if(on){S=small();on=S<long-(n.standalone?70:0)&&S>long*.6}if(on){ti=tops[long]??59;/* dentro de otra aplicación (WhatsApp, el panel) hay también una barra arriba que no deja ver lo de abajo: ahí la hora no se aprovecha */if(long-S-ti>110)ti=0}else S=H;
  const u=W<H*.75?Math.min(W/390,(S+ti)/730):Math.min(W/390,H/780);if(on){h=long+120;top=Math.round(h/2-(S-ti)/2+5*u)}Object.assign(o,{on,w:W,h,u,top,bot:top+S});
  d.classList.toggle('full',on);d.style.setProperty('--u',u+'px');d.style.setProperty('--fh',h+'px');d.style.setProperty('--oy',top+'px');pin()};
 if('PANEL'!='1'){fit();for(const e of ['resize','pageshow','scroll','orientationchange','visibilitychange'])(e=='visibilitychange'?document:window).addEventListener(e,()=>o.own?pin():fit());/* si el teléfono dejó la página corrida al soltar el dedo, vuelve a su sitio */for(const e of ['touchend','touchcancel'])addEventListener(e,()=>setTimeout(pin,320),{passive:true})}
 /* sin zoom, con ningún gesto. Safari no hace caso a la etiqueta viewport, así que se frena en el origen: fuera de los botones el toque no llega
    al navegador (la página lo recibe igual), y en ellos el segundo toque seguido se convierte en una pulsación normal en vez de acercar */
 for(const e of ['gesturestart','gesturechange','gestureend','dblclick'])document.addEventListener(e,v=>v.preventDefault(),{passive:false,capture:true});
 /* la lista larga del libro es lo único de la invitación que se desplaza con el dedo */{let t=0,x=0,y=0,mv=false;const rueda=v=>v.touches.length<2&&v.target.closest?.('#todos.rueda'),live=e=>e.target.closest?.('button,a,input,label,textarea,select');
 document.addEventListener('touchstart',v=>{const p=v.touches[0];x=p.clientX;y=p.clientY;mv=v.touches.length>1;if(v.cancelable&&(mv||'PANEL'!='1'&&!live(v)&&!rueda(v)))v.preventDefault()},{passive:false,capture:true});
 /* los botones responden en el mismo toque: así cuentan todos los toques, por seguidos que sean, y Safari nunca ve un doble toque. Si la página venía rodando, ese toque solo la frena */
 let run=0;document.addEventListener('scroll',()=>run=performance.now(),{passive:true,capture:true});let roll=false;document.addEventListener('touchstart',()=>roll=('PANEL'=='1'||!!document.querySelector('#todos.rueda'))&&performance.now()-run<120,{passive:true,capture:true});
 document.addEventListener('touchend',v=>{const p=v.changedTouches[0],w=performance.now(),two=w-t<380,tap=!mv&&!v.touches.length&&Math.hypot(p.clientX-x,p.clientY-y)<12,b=tap&&!roll&&v.target.closest?.('button');t=w;if(!v.cancelable||v.target.matches?.('input,textarea,select'))return;/* compartir, copiar y pedir permisos van por la pulsación propia del teléfono, que es la que los autoriza */if(b&&!b.matches('.share,.t,#avisa,#luego,.link:not([data-next]):not(#redo):not(#keep):not(#no):not(#dejar7),#n-pubs,#n-send,#n-bellb')){v.preventDefault();if(!b.disabled)b.click();return}if(two&&(tap||mv)){v.preventDefault();live(v)?.click?.()}},{passive:false,capture:true});
 /* si aun así la página quedó acercada (un ajuste de accesibilidad, otra app), se devuelve sola a su tamaño */
 const V=window.visualViewport,M=document.querySelector('meta[name=viewport]');let z=0;if(V&&M){const base=M.content;V.addEventListener('resize',()=>{clearTimeout(z);if(V.scale>1.02)z=setTimeout(()=>{if(V.scale<=1.02)return;M.content='width=device-width,initial-scale=1,minimum-scale=1,maximum-scale=1.0001,user-scalable=no,viewport-fit=cover';setTimeout(()=>{M.content=base;o.own?pin():fit()},60)},260)})}}
 document.addEventListener('touchmove',v=>{if(v.cancelable&&('PANEL'!='1'&&!v.target.matches?.('textarea:not([readonly])')&&!v.target.closest?.('#todos.rueda')||v.touches.length>1))v.preventDefault()},{passive:false});addEventListener('wheel',v=>v.ctrlKey&&v.preventDefault(),{passive:false});
 if('PANEL'=='1'&&o.ios)d.style.setProperty('--ah',long+o.alto()+'px');return o})();
/* la playa vive a su propia hora: amanece rosada, al mediodía es blanca, a la hora de la boda se dora y de noche la alumbra la luna */
window.LUZ=(()=>{const L=[[0,.69,.79,.97],[4.8,.69,.79,.97],[5.7,.95,.86,.90],[7,1.04,.965,.905],[9,1.005,1,.985],[15,1,1,1],[16.5,1.035,.98,.915],[17.7,1.075,.925,.80],[18.4,.95,.82,.83],[19.4,.69,.79,.97],[24,.69,.79,.97]],
 /* por dónde va el sol: rumbo en grados (0 = arriba, sobre el mar; negativo = izquierda) y largo de la sombra por cada unidad de altura.
    Por la mañana entra por la derecha y las sombras son largas; al mediodía cae casi a plomo; por la tarde pasa a la izquierda y se acuesta sobre el mar. De noche alumbra la luna */
  P=[[0,30,1.15],[4.9,30,1.15],[5.7,58,1.9],[8,48,1.45],[10,34,1],[12,8,.55],[13.4,-20,.7],[15,-34.1,1.04],[16.5,-38,1.5],[17.8,-24,2.05],[18.6,-12,1.8],[19.5,30,1.15],[24,30,1.15]],
 /* cielo que reflejan el agua y la arena mojada: horizonte, cenit, nubes y resplandor del sol */
  C=[[0,.40,.48,.64,.12,.19,.36,.48,.55,.68,.75,.85,1,.20],[4.9,.40,.48,.64,.12,.19,.36,.48,.55,.68,.75,.85,1,.20],[5.8,1,.77,.70,.56,.66,.86,1,.84,.82,1,.72,.52,.42],[7.6,.96,.92,.90,.48,.71,.93,1,.96,.93,1,.86,.66,.32],[9.5,.90,.95,.985,.46,.72,.95,1,.995,.985,1,.92,.78,.26],[15.4,.90,.95,.985,.46,.72,.95,1,.995,.985,1,.92,.78,.26],[16.8,.98,.89,.78,.48,.68,.90,1,.93,.85,1,.80,.52,.42],[17.8,1,.70,.46,.55,.58,.78,1,.79,.62,1,.60,.28,.66],[18.5,.86,.56,.54,.36,.38,.60,.86,.62,.62,1,.55,.36,.40],[19.4,.40,.48,.64,.12,.19,.36,.48,.55,.68,.75,.85,1,.20],[24,.40,.48,.64,.12,.19,.36,.48,.55,.68,.75,.85,1,.20]],
  en=(T,h)=>{let i=0;while(T[i+1][0]<=h&&i<T.length-2)i++;const a=T[i],b=T[i+1],k=(h-a[0])/(b[0]-a[0]);return a.slice(1).map((v,j)=>v+(b[j+1]-v)*k)};
 /* la luz también cuenta los días: desde 70 antes de la boda el sol de la visita se va corriendo hacia el atardecer, y la última semana la playa ya está dorada.
    La noche sigue siendo noche, y pasado el día de la boda la playa vuelve a su hora */
 const BODA=Date.UTC(2027,2,13,22,30),avance=(h,ya)=>{const d=(BODA-ya)/864e5;if(d>70||d<-.4||h>=17.5||h<=5.3)return h;const a=Math.min(1,(h-5.3)/1.2);return h+(17.5-h)*Math.pow(1-Math.max(0,d)/70,.8)*a*a*(3-2*a)};
 const o={rgb:[1,1,1],h:12,noche:false,set(){const h=avance(window.PRUEBA?.hora??((Date.now()/36e5-6)%24+24)%24,window.PRUEBA?.ahora??Date.now());o.h=h;o.rgb=en(L,h);o.noche=h<5.3||h>18.8;
  /* sol: hacia dónde está · som: cuánto corre la sombra por unidad de altura · sol3, som3: lo mismo para la botella, sin sombras tan largas que se salgan de su dibujo */
  const [az,k]=en(P,h),x=Math.sin(az*Math.PI/180),y=-Math.cos(az*Math.PI/180),v=k=>{const l=Math.hypot(k,1);return[x*k/l,y*k/l,1/l]};o.k=k;o.sol=v(k);o.som=[-x*k,-y*k];const q=Math.min(k,1.3);o.sol3=v(q);o.som3=[-x*q,-y*q];o.cielo=en(C,h);
  /* las sombras hechas con CSS se escriben con su alto: --s1 y --s2 lo convierten en desplazamiento (a las 3 de la tarde valen .677 y 1) */const s=document.documentElement.style;s.setProperty('--s1',(o.som[0]/.861).toFixed(3));s.setProperty('--s2',(o.som[1]/.861).toFixed(3));return o}};return o.set()})();
/* ---- el mar, la luz y el color: las mismas cuentas para el agua de la espera, la invitación, el panel, el libro y la botella ----
   Cinco olas con cresta (suma de senos afilados, con su pendiente exacta) que avanzan hacia la playa: las largas van más rápido que las cortas, como en el agua de verdad.
   De la pendiente sale todo lo demás: el cielo que se refleja (Fresnel), el sol que se quiebra en las crestas, la luz que las atraviesa y dónde nace la espuma */
window.OLAS=[[.12,.993,.0331,2.1,4.6,1.7],[-.34,.94,.0532,2.66,2.5,1.8],[.52,.854,.086,3.38,1.25,2],[-.70,.714,.1366,4.26,.62,2.2],[.88,.475,.2166,5.37,.17,2],[-.90,.436,.0452,2.44,1.15,1.6],[.36,-.933,.0297,1.98,.9,1.5],[-.46,.888,.183,4.95,.26,2.1],[.16,.987,.112,3.87,.52,2]];
/* Ninguna ola del mar es una raya recta que cruza la pantalla: el fondo la tuerce (VAGA) y viaja en grupos, alta en un tramo y casi plana en el siguiente (TREN).
   Son senos y no ruido para que la botella pueda calcular exactamente la misma ola que se ve */
window.VAGA=(x,y,t)=>[34*Math.sin(y*.0067+t*.13+1.3)+15*Math.sin(y*.0151+x*.0058-t*.19),26*Math.sin(x*.0083-t*.11)+14*Math.sin(x*.0177-y*.0049+t*.17+2.1)];
window.TREN=OLAS.map(([x,y,k,w],i)=>{const a=.30+.11*(i*7%4),b=.15+.05*(i*5%3);return[-y*k*a+x*k*.05,x*k*a+y*k*.05,w*.05+.03*i,i*2.4,x*k*b,y*k*b,w*b*.55,i*1.7+1]});
window.GRUPO=(i,x,y,t)=>{const q=TREN[i],g=.5+.25*(Math.sin(x*q[0]+y*q[1]+t*q[2]+q[3])+Math.sin(x*q[4]+y*q[5]-t*q[6]+q[7]));return .16+1.5*g*g*(3-2*g)};
window.MARGL=(()=>{const f=x=>(+x).toFixed(4),v=(a,i=0,n=3)=>`vec${n}(${a.slice(i,i+n).map(f).join()})`,C=LUZ.cielo,S=LUZ.som,am=1.25*Math.min(1.14,.80+.20*LUZ.k)/Math.hypot(...S);return`
/* el sol de la hora en que se abrió: SOL apunta hacia él, SD es la sombra de una altura de 1 (medida a lo alto) y LD la luz rasante que dibuja los relieves */
const vec3 SOL=${v(LUZ.sol)};const vec2 SD=${v([S[0]/.861,S[1]/.861],0,2)},LD=${v([S[0]*am,S[1]*am],0,2)};const float SK=${f(LUZ.k)};
vec2 vaga(vec2 p){return vec2(34.*sin(p.y*.0067+T*.13+1.3)+15.*sin(p.y*.0151+p.x*.0058-T*.19),26.*sin(p.x*.0083-T*.11)+14.*sin(p.x*.0177-p.y*.0049+T*.17+2.1));}
vec3 ola(vec2 p){float h=0.,f,e,q;vec2 g=vec2(0.),z=p;p+=vaga(p);${OLAS.map(([x,y,k,w,a,s],i)=>{const t=TREN[i].map(v=>(+v).toFixed(6));return`q=.5+.25*(sin(dot(z,vec2(${t[0]},${t[1]}))+T*${t[2]}+${t[3]})+sin(dot(z,vec2(${t[4]},${t[5]}))-T*${t[6]}+${t[7]}));f=dot(p,vec2(${f(x)},${f(y)}))*${f(k)}-T*${f(w)};e=(.16+1.5*q*q*(3.-2.*q))*${f(a)}*exp(${f(s)}*(sin(f)-1.));h+=e;g+=vec2(${f(x)},${f(y)})*(${f(k*s)}*cos(f)*e);`}).join('')}return vec3(h,g);}
/* cielo del Pacífico: más claro hacia el horizonte, con nubes que pasan despacio y el resplandor alrededor del sol */
vec3 cielo(vec3 r){float c=n(r.xy*2.6+vec2(T*.035,3.))*.62+n(r.xy*6.1-vec2(T*.05,0.))*.38;vec3 s=mix(${v(C)},${v(C,3)},smoothstep(.55,1.,r.z));s=mix(s,${v(C,6)},smoothstep(.50,.80,c)*.75);float d=clamp(dot(r,SOL),0.,1.);return s+${v(C,9)}*pow(d,14.)*${f(C[12])};}
/* la ola que mira justo a la cámara daba un producto apenas mayor que 1: 1-nv salía negativo, su potencia no existe y en el iPhone ese punto se pintaba negro. Por eso todo coseno se recorta a 0..1 */
/* w: altura y pendiente de las olas; d: cuánto mar hay por delante de la orilla; cz: red de luz del fondo */
vec3 mar(vec2 p,float d,vec3 w,float cz){float m=smoothstep(6.,170.,d);vec2 mi=vec2(n(p*.15+vec2(T*1.1,2.)),n(p*.15+vec2(7.,-T*.95)))-.5+.45*(vec2(n(p*.37-vec2(T*1.5,0.)),n(p*.37+vec2(3.,T*1.3)))-.5);
 vec2 g=(w.yz*1.15+mi*.16)*m;vec3 N=normalize(vec3(-g,1.)),V=vec3(0.,.3714,.9285),L=SOL;float cr=smoothstep(3.6,8.2,w.x)*m,pr=d-(w.x-3.6)*7.*m;
 /* el agua se come primero el rojo y después el verde: de arena dorada a turquesa y a azul */
 vec3 c=mix(vec3(.84,.955,1.),vec3(.52,.835,.975),smoothstep(0.,85.,pr));c=mix(c,vec3(.33,.675,.85),smoothstep(105.,520.,pr));c=mix(c,vec3(.235,.565,.765),smoothstep(480.,1000.,pr)*.7);
 c*=1.+(dot(N,L)-SOL.z)*.62*m;c+=cz*vec3(.29,.265,.22)*(1.-.35*cr);c+=vec3(.02,.15,.13)*cr*(.6+.8*max(0.,g.y*1.6+.3));
 float nv=clamp(dot(N,V),0.,1.),F=.035+1.9*pow(1.-nv,1.45);vec3 r=reflect(-V,N);c=mix(c,cielo(r),clamp(F,0.,.62)*m*.80);
 vec3 H=normalize(L+V);float s=clamp(dot(N,H),0.,1.),s2=s*s,s8=s2*s2*s2*s2,s64=s8*s8*s8*s8*s8*s8*s8*s8;c+=mix(vec3(1.,.955,.86),${v(C,9)},.6)*(s64*s64*s8*.85+s8*s8*s2*.085)*m;return c;}
/* revelado: negros con un poco de azul de mar, luces tibias, arena más dorada y las altas luces que se curvan en vez de quemarse */
vec3 rev(vec3 c){c=max(c,0.);float l=dot(c,vec3(.2126,.7152,.0722)),t=smoothstep(.015,.16,c.r-c.b);c*=mix(vec3(1.),vec3(1.055,1.005,.925),t);c=mix(vec3(l),c,mix(1.03,1.10,t));vec3 q=clamp(c,0.,1.);c=mix(c,q*q*(3.-2.*q),mix(.12,.22,t)*step(c,vec3(1.)));c+=vec3(-.010,.002,.020)*(1.-l)*(1.-l);c*=mix(vec3(1.),vec3(1.012,1.,.985),smoothstep(.55,1.,l));return mix(c,.88+.12*(1.-exp(-(c-.88)/.12)),step(.88,c));}
`})();
/* la red de luz del fondo se repite cada 310 unidades: girada, torcida por las mismas corrientes y más viva en unas manchas que en otras, no se le ve el mosaico */
window.RED=`float red(vec2 p,vec2 v){vec2 z=p+v*.9;z=vec2(z.x*.83-z.y*.56,z.x*.56+z.y*.83);float k=n(p*.0068+vec2(3.,T*.05));return ca(z/310.)*(.34+.86*smoothstep(.22,.78,k));}`;
(()=>{const box=document.getElementById('agua'),cv=box.firstChild,A=window.AG={t0:performance.now(),end(){A.off=1;g&&g.getExtension('WEBGL_lose_context')?.loseContext()}};
const g=cv.getContext('webgl',{alpha:false,antialias:false,powerPreference:'high-performance'});if(!g)return;
const fs=`precision highp float;uniform vec2 R;uniform float K,T,FM;uniform vec3 LU;uniform sampler2D F;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
${MARGL}
float ca(vec2 uv){vec2 p=mod(uv*6.2831,6.2831)-250.,i=p;float c=1.;for(int k=0;k<4;k++){float t=T*.45*(1.-3.5/float(k+1));i=p+vec2(cos(t-i.x)+sin(t+i.y),sin(t-i.y)+cos(t+i.x));c+=1./length(vec2(p.x/(sin(i.x+t)/.005),p.y/(cos(i.y+t)/.005)));}c=1.17-pow(c/4.,1.4);return pow(abs(c),8.);}
${RED}
void main(){vec2 p=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y)/K;float d=R.y/K+110.+9.*sin(p.x*.0105+T*.23)+4.*sin(p.x*.031-T*.34)-p.y;
vec2 q=vec2(n(p*.018+T*.12),n(p*.018+7.-T*.1))-.5+(vec2(n(p*.055+T*.34),n(p*.055+3.-T*.31))-.5)*.30;
vec3 wv=ola(p+q*26.);vec2 vg=vaga(p);vec3 c=mar(p,d,wv,min(red(p+q*34.-wv.yz*20.,vg),1.4));
float gt=n(p*.42+vec2(T*.9,-T*.7))*n(p*.37-vec2(T*.8,T*.5));c+=smoothstep(.62,.80,gt)*vec3(.34,.32,.28)*(.5+smoothstep(4.,7.,wv.x));c=mix(vec3(.47,.41,.34),c,mix(.15,.985,smoothstep(0.,104.,d)));
float bx=p.x*.94+p.y*.34+vg.x*1.7,y2=(p.y*.94-p.x*.34-d*.5+q.y*26.+vg.y*1.9)/372.;vec2 u=vec2((bx+q.x*30.+90.*n(p*.004))/560.+.37,.04+.60*abs(fract(y2)*2.-1.));u.x=1.-abs(mod(u.x,2.)-1.);
float f=clamp(texture2D(F,u).r*smoothstep(120.,300.,d)*(.16+.5*n(p*.011+3.)+.42*smoothstep(4.6,8.4,wv.x))*1.32-.10,0.,1.)*(.90+.16*n(p*.22+vec2(T*.7,-T*.5)))*FM;
gl_FragColor=vec4(rev(mix(c,vec3(.965,.985,1.)-vec3(.075,.05,.03)*(1.-smoothstep(.2,.9,f)),f)*LU),1.);}`;
const p=g.createProgram();for(const [t,s] of [[g.VERTEX_SHADER,'attribute vec2 a;void main(){gl_Position=vec4(a,0,1);}'],[g.FRAGMENT_SHADER,fs]]){const x=g.createShader(t);g.shaderSource(x,s);g.compileShader(x);g.attachShader(p,x)}
g.linkProgram(p);g.useProgram(p);g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);const l=g.getAttribLocation(p,'a');g.enableVertexAttribArray(l);g.vertexAttribPointer(l,2,g.FLOAT,false,0,0);
const u=k=>g.getUniformLocation(p,k),uR=u('R'),uK=u('K'),uT=u('T'),uF=u('FM'),uL=u('LU'),still=matchMedia('(prefers-reduced-motion:reduce)').matches;g.bindTexture(g.TEXTURE_2D,g.createTexture());g.texImage2D(g.TEXTURE_2D,0,g.LUMINANCE,1,1,0,g.LUMINANCE,g.UNSIGNED_BYTE,new Uint8Array(1));
let w=0,h=0,fm=0,was=0,ready=false;
const draw=()=>{if(A.off||g.isContextLost())return;const W=innerWidth,H='PANEL'!='1'?PANTALLA.h:PANTALLA.ios?PANTALLA.size()+PANTALLA.alto():innerHeight,now=performance.now(),d=Math.min(devicePixelRatio||1,1.6,Math.sqrt(9e5/(W*H)));if(w!=W||h!=H){w=W;h=H;cv.width=Math.round(W*d);cv.height=Math.round(H*d);g.viewport(0,0,cv.width,cv.height)}
 const e=document.getElementById('esp');if(!ready&&e&&e.complete&&e.naturalWidth){ready=true;g.texImage2D(g.TEXTURE_2D,0,g.LUMINANCE,g.LUMINANCE,g.UNSIGNED_BYTE,e);for(const k of [g.TEXTURE_WRAP_S,g.TEXTURE_WRAP_T])g.texParameteri(g.TEXTURE_2D,k,g.CLAMP_TO_EDGE);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR)}
 if(ready)fm=Math.min(1,fm+Math.max(0,was?now-was:16)/420);was=now;const U=A.panel?Math.min(W/390,1.25):PANTALLA.u;
 g.uniform2f(uR,cv.width,cv.height);g.uniform1f(uK,cv.width/W*U);g.uniform3f(uL,...LUZ.rgb);g.uniform1f(uT,still?3:(now-A.t0)/1000);g.uniform1f(uF,fm*fm*(3-2*fm));g.drawArrays(g.TRIANGLES,0,3);A.n=(A.n||0)+1;if(!still||fm<1)next()};
/* si el navegador se traga un cuadro (pestaña que vuelve, ahorro de batería), el agua no se queda quieta para siempre */
let ask=0;const next=()=>{const id=++ask;requestAnimationFrame(()=>id==ask&&draw())};const pulse=setInterval(()=>{if(A.off)return clearInterval(pulse);if(!document.hidden&&performance.now()-was>700&&(!still||fm<1))draw()},500);
draw()})();
