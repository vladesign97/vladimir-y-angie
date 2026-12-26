const WEDDING=Date.UTC(2027,2,13,22,30);               // 13 de marzo de 2027, 4:30 p. m. en Nicaragua (UTC-6)
const PHONE='50577128605';
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],wait=ms=>new Promise(r=>setTimeout(r,calm?0:ms));
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),sm=(a,b,x)=>{x=clamp((x-a)/(b-a));return x*x*(3-2*x)};
let U=1,VW=0,VH=0,scene=1,busy=true;
let nvDraw=null,tide=null;const measure=()=>{VW=innerWidth;VH=innerHeight;U=SRC?Math.min(VW/390,1.25):$('.stage').offsetWidth/390};
const anim=(el,k,o)=>el.animate(k,{fill:'forwards',easing:'cubic-bezier(.45,.05,.25,1)',...o,duration:calm?1:o.duration,delay:calm?0:o.delay||0}).finished.catch(()=>{});
const h2=(x,y)=>{const s=Math.sin(x*127.1+y*311.7)*43758.5453;return s-Math.floor(s)};
const vn=(x,y)=>{const i=Math.floor(x),j=Math.floor(y),f=x-i,g=y-j,u=f*f*(3-2*f),v=g*g*(3-2*g);return (h2(i,j)*(1-u)+h2(i+1,j)*u)*(1-v)+(h2(i,j+1)*(1-u)+h2(i+1,j+1)*u)*v};

/* ---------- invitado ---------- */
let inv=decodeInvite(location.hash),G=inv&&!inv.bad?inv:null,plural=false,dead=false,done=null,coming=[],asked=0;
/* el navegador recuerda la respuesta: al volver al enlace se ve el agradecimiento, no el formulario */
const MEM=()=>'va-r:'+G.hash,recall=()=>{try{const v=G&&localStorage.getItem(MEM());return v=='si'||v=='no'?v:null}catch(e){return null}},remember=v=>{try{v?localStorage.setItem(MEM(),v):localStorage.removeItem(MEM())}catch(e){}};done=recall();
/* la hoja privada de los novios: guarda las respuestas y dice qué enlaces siguen vigentes */
const API='APIURL';
async function api(o,ms=15000){if(window.MOCKAPI)return MOCKAPI(o);const c=new AbortController,t=setTimeout(()=>c.abort(),ms);try{const r=await(await fetch(API,{method:'POST',body:JSON.stringify(o),signal:c.signal})).json();if(!r||r.error)throw Error(r?.error||'red');return r}finally{clearTimeout(t)}}
/* el enlace ya trae nombre y lugares, así que la invitación abre al instante; lo último que guardaron los novios llega enseguida */
async function sync(){if(!G||sending)return;const id=G.hash,q=asked;let r;for(let i=0;i<4&&!r;i++)try{r=await api({a:'inv',id})}catch(e){await new Promise(ok=>setTimeout(ok,2500*(i+1)))}if(r&&G?.hash===id&&q===asked)take(r)}
function take(r){if(r.gone){remember(null);dead=true;G=null;setup();if(!busy)closed();return}const st=r.status=='pendiente'?null:r.status;if(r.name!==G.name||r.seats!==G.seats||st!==done){G={...G,name:r.name,seats:r.seats};done=st;remember(st);dress();if(busy)return;if(scene==5){HINT[5]();$('#f5').classList.toggle('show',!done)}else if(done&&scene==1)go(5)}}

/* ---------- playa: arena con memoria (humedad, espuma y trazos) + mar ---------- */
const NOISE=`float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}`;
const SANDFN=`uniform vec2 R;uniform float K,T;uniform vec4 CV;uniform sampler2D S,W,F,G;
/* la foto de arena conserva su escala real; en pantallas anchas se repite sin que se note */
vec3 beach(vec2 p){vec2 c=(p-R*.5/K)/vec2(390.,693.)*CV.z+.5;if(CV.w<.5)return texture(S,c).rgb;
 vec2 dx=dFdx(c),dy=dFdy(c);float k=(n(p*.0052+3.)*.7+n(p*.013+8.)*.3)*9.,i=floor(k),f=k-i;
 vec2 oa=sin(vec2(3.1,7.3)*i+1.)*.43,ob=sin(vec2(3.1,7.3)*(i+1.)+1.)*.43;vec3 a=textureGrad(S,c+oa,dx,dy).rgb,b=textureGrad(S,c+ob,dx,dy).rgb;
 a*=mix(vec3(1),textureLod(S,vec2(.5),9.).rgb/textureLod(S,c+oa,6.5).rgb,.8);b*=mix(vec3(1),textureLod(S,vec2(.5),9.).rgb/textureLod(S,c+ob,6.5).rgb,.8);
 return mix(a,b,smoothstep(.25,.75,f-.35*dot(a-b,vec3(.333))));}
float foam(vec2 u,float x){float a=texture(F,u).r;if(CV.w<.5)return a;return mix(a,texture(F,vec2(1.71-u.x,u.y)).r,smoothstep(.36,.64,n(vec2(x*.0065,3.))));}
vec3 sand(vec2 p){vec2 q=vec2(p.x,p.y)*K/R;vec3 b=beach(p);{float g1=texture(G,p/166.7).r-.5,g2=texture(G,mat2(.8,.6,-.6,.8)*p/75.3+.3).r-.5;b*=1.+(g1*.55+g2*.30)*mix(.62,1.,CV.w)*(.7+.6*n(p*.03));}
 vec2 g=texture(W,q+(vec2(n(p*.05),n(p*.05+9.))-.5)*7.*K/R).rg;float w=g.r;
 float patch_=n(p*.021+4.)*.6+n(p*.06)*.4, grain=h(floor(p*1.7))*.5+n(p*.85)*.5;
 float s=smoothstep(.05,.98,w+(patch_-.5)*.34*(1.-w)*smoothstep(0.,.25,w)+(grain-.5)*.16*(1.-w)*smoothstep(0.,.12,w));
 float lum=dot(b,vec3(.333));
 vec3 wetc=b*mix(vec3(.735,.70,.665),vec3(.60,.565,.53),smoothstep(.45,1.,w));wetc=mix(wetc,wetc*(lum+.42),.5);
 b=mix(b,wetc,s);
 float gl=smoothstep(.62,1.,w)*(.30+.70*n(vec2(p.x*.010,p.y*.045)+T*.03));b=mix(b,vec3(.72,.85,.94),gl*.10);
 vec2 lp=vec2(p.x*.91+p.y*.41,p.y*.91-p.x*.41)+(vec2(n(p*.009),n(p*.009+5.))-.5)*30.;float lace=texture(F,vec2(lp.x/520.+.13,.12+.62*abs(fract(lp.y/760.+.31)*2.-1.))).r;
 float fo=smoothstep(1.04-g.g*.62,1.30-g.g*.62,lace+.10*grain)*smoothstep(.04,.5,g.g)*smoothstep(.30,.68,n(p*.016+T*.02)+g.g*.22);
 return mix(b,vec3(.97,.985,.99),fo*.72);}`;
const FS_GROUND=`#version 300 es
precision highp float;out vec4 o;${NOISE}${SANDFN}uniform sampler2D M,L;uniform vec4 MR,LR,SR;uniform float SP;
/* letras: L.r = relieve nítido, L.g = el mismo ya gastado por el agua. "vida" decide cuánto queda de cada una */
float lh(vec2 p,float v){vec2 q=(p-LR.xy)/LR.zw;if(q.x<=0.||q.y<=0.||q.x>=1.||q.y>=1.)return 0.;vec2 t=(texture(L,q).rg*255.-128.)/106.;return mix(t.g,t.r,v*v)*v;}
/* relieve: M.r = altura de la arena, M.g = cuánto se removió. La luz llega desde arriba a la izquierda */
float hh(vec2 p){return texture(M,(p-MR.xy)/MR.zw).r;}
void main(){vec2 p=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y)/K;vec3 c=sand(p);
 {vec2 wq=(p+(vec2(n(p*.045),n(p*.045+9.))-.5)*11.)*K/R;vec4 wt=texture(W,wq);float v=clamp(wt.b+(n(p*.10)-.5)*wt.b*(1.-wt.b)*2.4,0.,1.);vec2 z=p-LR.xy;if(z.x>SR.x&&z.y>SR.y&&z.x<SR.z&&z.y<SR.w)v*=SP;
  if(v>.02){vec2 q=p-vec2(0.,(1.-v)*9.);float a=lh(q,v),gx=lh(q+vec2(1.,0.),v)-lh(q-vec2(1.,0.),v),gy=lh(q+vec2(0.,1.),v)-lh(q-vec2(0.,1.),v);
   if(abs(a)+abs(gx)+abs(gy)>.012){float dp=max(-a,0.),dq=max(-lh(q-vec2(1.5,2.),v),0.),g=(gx*.75+gy)*.74,s=g*(g<0.?1.15:.8)-dp*.40-dp*(1.-min(dq,1.))*.30+(n(p*1.9)-.5)*dp*.34;
    c=s<0.?mix(c,vec3(.26,.18,.10),min(.80,-s*1.04)):mix(c,vec3(1.,.976,.925),min(.70,s*.88));c=mix(c,vec3(.70,.84,.94),smoothstep(.70,1.,wt.r)*smoothstep(.45,1.,dp)*.26*(.5+n(vec2(p.x*.05,p.y*.2)+T*.2)));}}}
 vec2 m=texture(M,(p-MR.xy)/MR.zw).rg;float gx=hh(p+vec2(1.1,0.))-hh(p-vec2(1.1,0.)),gy=hh(p+vec2(0.,1.1))-hh(p-vec2(0.,1.1));
 if(m.g+abs(m.r)+abs(gx)+abs(gy)>.012){float gr=smoothstep(0.,.7,m.g),mi=(n(p*1.25)-n(p*1.25+vec2(.75,1.)))*.62+(h(floor(p*1.6))-.5)*.30;
  float l=(gx*.75+gy)*.43+mi*gr*.55,sh=0.;for(int i=1;i<6;i++){float d=float(i)*1.7;sh=max(sh,hh(p-vec2(.6,.8)*d)-m.r-d*.62);}
  c*=1.-.13*smoothstep(0.,4.,-m.r)-.045*gr;c+=l<0.?max(l,-1.)*vec3(.40,.43,.46):min(l,.8)*vec3(.34,.32,.28);c*=1.-.30*smoothstep(0.,1.6,sh);}
 o=vec4(c,1.);}`;
const FS_SEA=`#version 300 es
precision highp float;out vec4 o;${NOISE}${SANDFN}uniform sampler2D E,C;uniform vec2 TL;uniform vec4 B;uniform vec2 BO;uniform vec4 SL,Q;uniform float EB,V,WU,DV,DP,RF,DL,FO,GO,BU;uniform vec4 QR;uniform sampler2D D;uniform vec4 RP[10];
float ca(vec2 uv){vec2 p=mod(uv*6.2831,6.2831)-250.,i=p;float c=1.;for(int k=0;k<4;k++){float t=T*.45*(1.-3.5/float(k+1));i=p+vec2(cos(t-i.x)+sin(t+i.y),sin(t-i.y)+cos(t+i.x));c+=1./length(vec2(p.x/(sin(i.x+t)/.005),p.y/(cos(i.y+t)/.005)));}c=1.17-pow(c/4.,1.4);return pow(abs(c),8.);}
vec2 edge(float x){float f=clamp(x/WU,0.,1.)*255.;int i=int(f);return mix(texelFetch(E,ivec2(i,0),0).rg,texelFetch(E,ivec2(min(i+1,255),0),0).rg,smoothstep(0.,1.,fract(f)));}
float cov(vec2 q){vec2 a=smoothstep(vec2(0),vec2(.075),q)*smoothstep(vec2(0),vec2(.075),1.-q);return mix(1.,texture(C,q).r,a.x*a.y);}
float solid(float m,vec2 p){float g=(n(p*2.3)-.5)*.46+(n(p*1.05+7.)-.5)*.30+(n(p*.37)-.5)*.26+(n(p*.12)-.5)*.20;return smoothstep(.42,.58,m+g*smoothstep(0.,.3,m)*smoothstep(1.,.7,m));}
/* la resaca se lleva la arena en hilos que corren hacia el mar y la deshace grano a grano */
float film(float m,vec2 p){float s=n(vec2(p.x*.12+n(p*.017)*4.,p.y*.020))*.50+n(vec2(p.x*.40,p.y*.060+9.))*.24+n(p*.9)*.10+h(floor(p*1.55))*.30;s=clamp((s-.22)/.74,0.,1.);return smoothstep(s-.05,s+.05,m*1.12-.06);}
float psd(vec2 p){vec2 z=p-Q.xy;z=vec2(z.x*QR.x+z.y*QR.y,-z.x*QR.y+z.y*QR.x);vec2 k=abs(z)-Q.zw;return length(max(k,0.))+min(max(k.x,k.y),0.);}
/* la arena se come el borde de la hoja: ancho irregular, más abajo que arriba */
float rim_(vec2 p){vec2 z=p-Q.xy+(vec2(n(p*.045+QR.z),n(p*.05+31.))-.5)*9.;z=vec2(z.x*QR.x+z.y*QR.y,-z.x*QR.y+z.y*QR.x);vec2 k=abs(z)-Q.zw+9.;float sd=length(max(k,0.))+min(max(k.x,k.y),0.)-9.;if(sd<-34.||sd>40.)return 0.;
 float low=smoothstep(-.9,1.,z.y/Q.w),w=mix(1.5,21.,smoothstep(.34,.80,n(p*.019+QR.z)*.62+n(p*.058+4.)*.38))*mix(.55,1.25,low);return smoothstep(-w-1.5,w*.10+2.5,sd)*(1.-smoothstep(3.,13.+w,sd));}
void main(){vec2 p=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y)/K;vec4 u=vec4(0);
 /* la película de arena que deja la ola: tapa todo al llegar y se la lleva el agua al irse */
 if(BU>0.){vec2 wq=(p+(vec2(n(p*.045),n(p*.045+9.))-.5)*11.)*K/R,we=vec2(3.,3.)*K/R;float bm=texture(W,wq).a;if(bm>.02){vec2 pd=p+vec2(0.,(1.-bm)*20.);wq+=vec2(0.,(1.-bm)*6.)*K/R;float a=film(bm,pd);
  float gx=texture(W,wq+vec2(we.x,0)).a-texture(W,wq-vec2(we.x,0)).a,gy=texture(W,wq+vec2(0,we.y)).a-texture(W,wq-vec2(0,we.y)).a,l=(gx*.75+gy)*1.1*(.7+.6*n(p*.8));vec3 c=sand(pd);c+=l>0.?l*vec3(.30,.28,.24):l*vec3(.40,.42,.44);
  float sh=film(bm,pd-vec2(1.3,2.))*.30*bm;u=mix(vec4(vec3(.17,.12,.07)*sh,sh),vec4(c,1.),a);}}
 vec2 q0=(p-B.xy)/B.zw;
 if(V>0.&&q0.x>0.&&q0.y>0.&&q0.x<1.&&q0.y<1.){float m=cov(q0),a=solid(m,p);vec2 e=2.6/B.zw;
  float gx=cov(q0+vec2(e.x,0))-cov(q0-vec2(e.x,0)),gy=cov(q0+vec2(0,e.y))-cov(q0-vec2(0,e.y));
  float rim=smoothstep(1.,.62,m),l=(gx*.75+gy)*1.5*(.75+.5*n(p*.8));float ins=smoothstep(3.,-1.,psd(p));vec3 c=sand(p-vec2(0.,FO*ins));
  vec2 md=(q0-.5)*2.;float mo=smoothstep(1.,.55,length(md*vec2(1.,.98)));c*=1.+mo*.045*(-md.x*.6-md.y);
  c+=l>0.?l*vec3(.30,.28,.24):l*vec3(.42,.44,.46);c*=1.+rim*.05;
  float sh=solid(cov(q0-vec2(3.2,5.)/B.zw),p-vec2(3.2,5.))*.42+cov(q0-vec2(7.,11.)/B.zw)*.16;
  vec4 cu=mix(vec4(vec3(.17,.12,.07)*sh,sh),vec4(c,1.),a)*V*mix(1.,ins,smoothstep(-.12,.12,GO*1.3-.14-(.62*n(p*.045)+.38*h(floor(p*1.4)))));u+=cu*(1.-u.a);}
 vec2 ev=edge(p.x);float en=ev.y,d=ev.x+3.*(n(vec2(p.x*.11,T*.5))-.5)-p.y;
 vec2 vk=K/R,sp=p,iz=abs(p-Q.xy)-Q.zw;float cg=max(iz.x,iz.y),lf=0.,dq=cg<34.?DV:DP*smoothstep(EB-1.,EB+5.,p.y);bool cd=cg<34.;
 if(dot(TL,TL)>1e-7){vec2 o=R*.5/K,z=p-o;float sx=sin(TL.x),cx=cos(TL.x),sy=sin(TL.y),cy=cos(TL.y),P=1./900.;
  float A=cy-z.x*sy*cx*P,Bb=z.x*sx*P,Cc=sy*sx-z.y*sy*cx*P,Dd=cx+z.y*sx*P,de=A*Dd-Bb*Cc;vec2 s=vec2(z.x*Dd-Bb*z.y,A*z.y-Cc*z.x)/de;lf=(s.y*sx-s.x*sy*cx)/14.;if(cd)sp=s+o;}
 vec2 vq=sp*vk;float on=smoothstep(.35,.65,texture(D,vq).g);
 if(dq>.01&&u.a<.99&&d<50.){bool top=on>.5&&cd;vec2 z=((top?sp:p)-Q.xy)/Q.zw;vec4 ww=smoothstep(vec4(.35),vec4(.92),vec4(-z.x,z.x,-z.y,z.y));float sl=dot(ww,SL)/34.;
  vec2 P=top?sp+.3*vec2(SL.x*ww.x-SL.y*ww.y,SL.z*ww.z-SL.w*ww.w):p,pk=P*vk;vec4 dm=texture(D,pk);float og=on>.5?1.:0.;if(!cd)sl=0.;
  if(dm.r+og*dm.b>.004){float dry=dq*(1.-smoothstep(0.,40.,d)),hk=top?1.-.62*min(sl,1.)*(.55+.9*n(P*.09)):1.+.45*min(sl,1.)*n(p*.07),m=dm.r*dry*hk,a=solid(m,P);vec2 e=2.2*vk;
  float gx=texture(D,pk+vec2(e.x,0)).r-texture(D,pk-vec2(e.x,0)).r,gy=texture(D,pk+vec2(0,e.y)).r-texture(D,pk-vec2(0,e.y)).r,l=(gx*.75+gy)*dry*hk*(.7+.6*n(P*.8));
  vec3 c=sand(P);l*=mix(smoothstep(.45,.85,m),1.,og);c+=l>0.?l*vec3(.34,.31,.26):l*vec3(.42,.44,.46)*mix(.38,1.,og);
  float sh=og*(solid(texture(D,pk-vec2(2.4,3.8)*vk).r*dry*hk,P-vec2(2.4,3.8))*.27+smoothstep(.12,.8,texture(D,pk-vec2(5.,8.)*vk).r*dry*hk)*.16);
  vec4 w=vec4(vec3(.17,.12,.07)*sh,sh);
  vec2 gc=floor(P/4.6),gp=(gc+.2+.6*vec2(h(gc),h(gc+17.)))*4.6;float gr=mix(.38,.95,h(gc+31.)),lo=step(1.-dm.b*dry*.42*(1.-.8*min(sl,1.)),h(gc+53.))*og;
  float gs=lo*smoothstep(gr+.7,gr-.2,length(P-gp-vec2(.7,1.1)))*.42,ga=lo*smoothstep(gr+.3,gr-.3,length(P-gp));
  w=mix(w,vec4(vec3(.17,.12,.07),1.),gs*(1.-w.a));vec3 gcol=mix(vec3(.62,.50,.36),vec3(.95,.88,.76),h(gc+71.))*(1.12-.35*smoothstep(-gr,gr,P.y-gp.y+P.x-gp.x));
  w=mix(w,vec4(gcol,1.),ga);w=mix(w,vec4(c,1.),a);u+=w*(1.-u.a);}}

 if(DV>.01&&QR.w>0.&&u.a<.99&&d<50.){float m=rim_(sp)*DV;if(m>.03){float a=solid(m,sp),l=((rim_(sp+vec2(1.6,0.))-rim_(sp-vec2(1.6,0.)))*.75+rim_(sp+vec2(0.,1.6))-rim_(sp-vec2(0.,1.6)))*DV*(.7+.6*n(sp*.8));
  vec3 c=sand(sp);c+=l>0.?l*vec3(.36,.33,.28):l*vec3(.36,.38,.40);float sh=on*solid(rim_(sp-vec2(1.8,2.8))*DV,sp-vec2(1.8,2.8))*.24;u+=mix(vec4(vec3(.17,.12,.07)*sh,sh),vec4(c,1.),a)*(1.-u.a);}}
 if(DV>.01&&lf>.02&&on<.99&&d<0.&&cg<40.){float up=lf*DV;vec2 of=vec2(2.,3.5)+vec2(10.,16.)*up;float g=0.;for(int i=0;i<8;i++){float t=float(i)*.7854;g+=texture(D,vq-(of+vec2(cos(t),sin(t))*(2.+10.*up)*(i%2==0?1.:.5))*vk).g;}g/=8.;float k=g*(1.-on)*min(.55*up,.34)*smoothstep(40.,26.,cg);u=vec4(u.rgb*(1.-k)+vec3(.15,.10,.06)*k,u.a*(1.-k)+k);}
 if(DL>0.){float k=DL*(smoothstep(.40,.74,n(p*.0062+vec2(T*.022,2.))*.7+n(p*.015-vec2(T*.03,0.))*.3));u=vec4(u.rgb*(1.-k)+vec3(.09,.06,.04)*k,u.a*(1.-k)+k);}
 vec2 rn=vec2(0);float rl=0.;if(d>-6.)for(int i=0;i<10;i++){vec4 z=RP[i];if(z.w<=0.||z.z>2.8)continue;vec2 v=p-z.xy;float L=length(v)+.001,ph=L-z.z*58.,g=exp(-ph*ph/190.)*z.w*exp(-z.z*1.35);rn+=v/L*sin(ph*.30)*g;rl+=cos(ph*.30)*g*dot(v/L,vec2(-.6,-.8));}
 if(d>-34.){vec2 q=vec2(n(p*.018+T*.12),n(p*.018+7.-T*.1))-.5+(vec2(n(p*.055+T*.34),n(p*.055+3.-T*.31))-.5)*.30+rn*.55;
 vec3 c=mix(vec3(.84,.955,1.),vec3(.565,.835,1.),smoothstep(0.,80.,d));c=mix(c,vec3(.36,.70,.90),smoothstep(110.,620.,d));
 float cz=d>0.?min(ca((p+q*16.)/310.),1.4)*smoothstep(8.,110.,d):0.;c+=cz*vec3(.30,.27,.22);c*=1.+(n(p*.012+vec2(0,T*.15))-.5)*.12;c+=rl*vec3(.30,.27,.22);float gt=n(p*.42+vec2(T*.9,-T*.7))*n(p*.37-vec2(T*.8,T*.5));c+=smoothstep(.62,.80,gt)*smoothstep(26.,120.,d)*vec3(.34,.32,.28);
 float a=smoothstep(-1.,7.,d)*mix(mix(.15,.30,en),.985,smoothstep(0.,mix(250.,205.,en),d));
 vec2 fu=vec2((p.x+q.x*20.)/430.,.925-(d+q.y*13.)/250.);float f1=foam(fu,p.x)*smoothstep(.0,.16,fu.y)*step(fu.y,.995)*mix(mix(.46,.80,smoothstep(10.,120.,d)),1.,en);
 float bx=p.x*.94+p.y*.34,y2=(p.y*.94-p.x*.34-d*.5+q.y*26.)/372.;vec2 g=vec2((bx+q.x*30.+90.*n(p*.004))/560.+.37,.04+.60*abs(fract(y2)*2.-1.));
 float f2=texture(F,g).r*smoothstep(120.,300.,d)*(.25+.6*n(p*.011+3.));
 float lip=smoothstep(-1.5,1.5,d)*smoothstep(7.,2.,d)*(.45+.55*n(vec2(p.x*.2,T*.6)))*mix(.35,1.,en);
 float bd=d-BO.x-26.*(n(vec2(p.x*.013,T*.18+3.))-.5)-9.*(n(vec2(p.x*.05,T*.3))-.5),cr=(bd<0.?exp(-bd*bd/70.):exp(-bd*bd/1500.))*BO.y*(.55+.45*n(vec2(p.x*.02,7.)));
 float ct=foam(vec2((p.x+q.x*24.)/390.+.21,.80-bd/260.),p.x+200.);c+=cr*vec3(.10,.07,.04);c-=vec3(.10,.07,.04)*exp(-(bd+20.)*(bd+20.)/220.)*BO.y*.6;
 float fl=foam(fu+vec2(-1.5/430.,2.2/250.),p.x),fs=foam(fu+vec2(-2.6/430.,-3.8/250.),p.x)*smoothstep(4.,40.,d);
 float f=clamp(max(max(max(f1,f2)*1.32-.10,lip*.8),cr*smoothstep(.12,.62,ct)*1.05),0.,1.);
 float s=d<0.?exp(d/5.)*.34+exp(d/15.)*.10:0.;
 f*=clamp(1.-dot(rn,rn)*1.1,.25,1.)*(.90+.16*n(p*.22+vec2(T*.7,-T*.5)));f=min(1.,f+smoothstep(.25,.9,rl)*.35);
 {float b2=texture(F,fu*2.6+vec2(.17,.31)).r;f=clamp(f*(.80+.42*b2)-.05*(1.-b2),0.,1.);}
 vec4 wt=vec4(c*a,a);if(RF>0.&&d<300.){vec3 sb=sand(p+(q*15.+rn*13.)*smoothstep(0.,46.,d));sb*=vec3(.90,.97,1.03)*(1.-.17*fs*(1.-a));sb+=(cz*.34+rl*.16)*vec3(.9,.95,.9)*smoothstep(4.,50.,d);wt=mix(wt,vec4(mix(sb,c,a),1.),RF);}
 vec4 col=mix(vec4(vec3(.19,.14,.09)*s,s),wt,smoothstep(-1.,3.,d));
 vec3 fc=vec3(.965,.985,1.)+clamp(f1-fl,-.6,.6)*vec3(.17,.14,.11)-vec3(.075,.05,.03)*(1.-smoothstep(.2,.9,f));col=mix(col,vec4(min(fc,vec3(1.)),1.),f*smoothstep(-6.,2.,d+6.));
 u=col+u*(1.-col.a);}
 o=u;}`;
const VS='#version 300 es\nin vec2 a;void main(){gl_Position=vec4(a,0,1);}';
/* nitidez: hasta 2 puntos por píxel, con un tope de trabajo para que siga fluido */
let quality=1;const res=m=>Math.min(devicePixelRatio||1,VW/U>520?2:1.7,Math.sqrt(m/(VW*VH)))*quality;
class Layer{constructor(cv,fs,alpha){this.cv=cv;this.fs=fs;this.alpha=alpha;
  cv.addEventListener('webglcontextlost',e=>{e.preventDefault();this.ok=false;cv.style.visibility='hidden'});cv.addEventListener('webglcontextrestored',()=>this.init(this.imgs));}
 init(imgs){this.imgs=imgs;const g=this.g=this.cv.getContext('webgl2',{alpha:this.alpha,premultipliedAlpha:true,antialias:false,powerPreference:'high-performance'});if(!g)return false;
  const sh=(t,s)=>{const x=g.createShader(t);g.shaderSource(x,s);g.compileShader(x);if(!g.getShaderParameter(x,g.COMPILE_STATUS))console.error(g.getShaderInfoLog(x));return x};
  const p=g.createProgram();g.attachShader(p,sh(g.VERTEX_SHADER,VS));g.attachShader(p,sh(g.FRAGMENT_SHADER,this.fs));g.linkProgram(p);if(!g.getProgramParameter(p,g.LINK_STATUS))return false;g.useProgram(p);
  g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);const l=g.getAttribLocation(p,'a');g.enableVertexAttribArray(l);g.vertexAttribPointer(l,2,g.FLOAT,false,0,0);
  this.u={};this.unit={};this.p=p;g.pixelStorei(g.UNPACK_ALIGNMENT,1);let i=0;
  for(const k of ['S','W','F','G','M','E','C','D','L']){const loc=g.getUniformLocation(p,k);if(!loc)continue;this.unit[k]=i;g.uniform1i(loc,i);g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,g.createTexture());
   const near=k==='E',rep=k==='F'||k==='S'?g.MIRRORED_REPEAT:k==='G'?g.REPEAT:g.CLAMP_TO_EDGE,mip=k==='S'||k==='F'||k==='G';g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_S,rep);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_T,k==='S'||k==='G'?rep:g.CLAMP_TO_EDGE);
   if(mip){g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,imgs[k]);g.generateMipmap(g.TEXTURE_2D)}
   g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,near?g.NEAREST:mip?g.LINEAR_MIPMAP_LINEAR:g.LINEAR);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MAG_FILTER,near?g.NEAREST:g.LINEAR);i++}
  this.ok=true;this.cv.style.visibility='';this.size();dirtyM=dirtyC=dirtyD=dirtyL=true;return true}
 uni(k,...v){if(!(k in this.u))this.u[k]=this.g.getUniformLocation(this.p,k);const l=this.u[k];if(l)this.g['uniform'+v.length+'f'](l,...v)}
 bind(k){this.g.activeTexture(this.g.TEXTURE0+this.unit[k])}
 size(){if(!this.g)return;const d=res(this===ground?5.6e6:3.4e6);this.cv.width=Math.round(VW*d);this.cv.height=Math.round(VH*d);this.g.viewport(0,0,this.cv.width,this.cv.height)}
 draw(t){const g=this.g,w=VW/U,k=Math.max(1,VH/U/693);this.uni('R',this.cv.width,this.cv.height);this.uni('K',this.cv.width/VW*U);this.uni('T',t%900);
  this.g.uniform4f(this.u.CV4||(this.u.CV4=g.getUniformLocation(this.p,'CV')),0,0,w>520?1:1/Math.max(k,w/390),w>520?1:0);
  if('W' in this.unit){this.bind('W');g.texImage2D(g.TEXTURE_2D,0,g.RGBA8,gw,gh,0,g.RGBA,g.UNSIGNED_BYTE,wetB)}
  if('M' in this.unit){this.uni('MR',sx0,0,sw,sh);letters();this.uni('LR',(WU-390)/2,(HU-780)/2,390,780);this.uni('SR',...pulse.r);this.uni('SP',pulse.k)}
  g.drawArrays(g.TRIANGLES,0,3)}}
let dirtyM=true,dirtyC=true,dirtyD=true,dirtyL=true;
const ground=new Layer($('#ground'),FS_GROUND,true),sea=new Layer($('#sea'),FS_SEA,true);
let gl=false;
/* rejilla de humedad: cada celda recuerda cuándo la mojó el agua y se seca a su ritmo */
let gw=1,gh=1,wetF=new Float32Array(1),foamF=new Float32Array(1),rate=new Float32Array(1),wetB=new Uint8Array(4),lifeF=new Float32Array(1),bareF=new Float32Array(1),capF=new Float32Array(1),WU=390,HU=780;
const push=new Float32Array(256);let foamK=new Float32Array(1),lo=60,am=100,bore=[0,0];const N=256,EV=new Float32Array(N*2),energy=new Float32Array(N),edge=new Float32Array(N),base=new Float32Array(N),from=new Float32Array(N),lag=new Float32Array(N),vel=new Float32Array(N);let lagM=.3;
function sizeSea(){WU=VW/U;HU=VH/U;ground.size();sea.size();
 gw=Math.round(clamp(WU/5,40,200));gh=Math.round(clamp(HU/5,60,180));wetF=new Float32Array(gw*gh);foamF=new Float32Array(gw*gh);rate=new Float32Array(gw*gh);foamK=new Float32Array(gw*gh);wetB=new Uint8Array(gw*gh*4);const lv=scene>5||!flood?1:0;lifeF=new Float32Array(gw*gh).fill(lv);bareF=new Float32Array(gw*gh).fill(0);capF=new Float32Array(gw*gh).fill(1);
 for(let y=0;y<gh;y++)for(let x=0;x<gw;x++){const X=x/gw*WU,Y=y/gh*HU;rate[y*gw+x]=(.45+1.25*vn(X*.018,Y*.03+5)+.5*vn(X*.07,Y*.09))*(.55+.75*Y/HU);foamK[y*gw+x]=.45+1.9*Math.pow(vn(X*.022+9,Y*.03),1.6)}
 shapes.clear();stagger();sizeSand();fx.width=VW*fxd;fx.height=VH*fxd}
let flood=null;const FULL=()=>HU+110,top0=()=>scene==6?0:Math.max(0,(HU-780)/2);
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
const surge=(to,d)=>new Promise(ok=>{from.set(base);stagger(to!==null);flood={up:to!==null,to:to??FULL(),d:calm?.05:d,t:0,ok}});
function water(t,dt){if(flood)flood.t+=dt;{const [L,A]=scene==6?[66,34]:scene==1?[60,100]:scene==2?[66,70]:scene>3?[36,52]:[46,62],k=1-Math.exp(-dt/1.8);lo+=(L-lo)*k;am+=(A-am)*k;
  const s=(t/9.6)%1,p=(s-.56)/.44,b=flood?0:p>0?sm(0,.55,p):1-sm(0,.14,s);bore[0]=p>0?8+165*Math.pow(1-p,1.15):8*(1-sm(0,.14,s));bore[1]+=(b-bore[1])*(1-Math.exp(-dt/.18))}
 const f=flood;let mx=0,low=1e9;
 for(let i=0;i<N;i++){const X=i/(N-1)*WU,L=calm?0:lag[i],r=rest(t,i),was0=base[i];
  if(f){const k=clamp((f.t-L)/f.d);base[i]=f.up?from[i]+(f.to-from[i])*up_(k):(from[i]+vel[i]*.22*(1-Math.exp(-f.t/.22)))*(1-dn_(k))+r*dn_(k);if(f.up)vel[i]=(base[i]-was0)/Math.max(dt,.001);low=Math.min(low,edge[i])}else base[i]=r;
  const was=edge[i];edge[i]=base[i]+9*Math.sin(X*.0105+t*.23)+4*Math.sin(X*.031-t*.34)+26*(vn(X*.0085,t*.10)-.5)+7*(vn(X*.05,t*.22)-.5)+push[i];push[i]*=Math.exp(-dt*1.5);const v=(edge[i]-was)/Math.max(dt,.001),q=clamp((v-3)/45);energy[i]+=(q-energy[i])*(1-Math.exp(-dt/(q>energy[i]?.14:1.5)));EV[i*2]=edge[i];EV[i*2+1]=energy[i];if(edge[i]>mx)mx=edge[i]}
 if(f&&(f.up?low>HU+16||f.t>=f.d+lagM:f.t>=f.d+lagM)){if(!f.up)flood=null;const ok=f.ok;f.ok=null;ok&&ok()}
 if(alive)erode(dt);const up=f&&f.up,kd=Math.exp(-dt*6.5),kb=1-Math.exp(-dt*5),kz=Math.exp(-dt*.9);
 const cy=HU/gh,df=Math.min(.45,dt*.5);
 for(let x=0;x<gw;x++){const e=edge[Math.round(x/(gw-1)*(N-1))];for(let y=0;y<gh;y++){const i=y*gw+x,D=e-(y+.5)*cy;
  if(D>0){wetF[i]=1;foamF[i]=Math.max(foamF[i],D<90?1:.45)}else{let w=wetF[i];const l=x?wetF[i-1]:w,R=x<gw-1?wetF[i+1]:w,u=y?wetF[i-gw]:w,e=y<gh-1?wetF[i+gw]:w;w+=((l+R+u+e)/4-w)*df;wetF[i]=Math.max(0,w-dt*(.030+.05*w*w)*rate[i]);foamF[i]*=Math.exp(-dt/foamK[i])}
  
  // la ola que llega borra lo escrito y lo tapa de arena; al retirarse, cada punto vuelve a asomar a su ritmo
  if(D>0){if(up){lifeF[i]*=kd;if(D>14)bareF[i]+=(1-bareF[i])*kb}else if(!f)lifeF[i]=Math.max(Math.min(lifeF[i],.5),lifeF[i]*kz)}
  else if(!up){const q=rate[i]*dt;lifeF[i]+=Math.max(-dt*2.2,Math.min(capF[i]-lifeF[i],q*.85));if(bareF[i])bareF[i]=Math.max(0,bareF[i]-dt*(.42+.75*rate[i]))}
  const o=i*4;wetB[o]=wetF[i]*255;wetB[o+1]=foamF[i]*255;wetB[o+2]=lifeF[i]*255;wetB[o+3]=bareF[i]*255}}
 return mx}

/* ---------- arena viva: una rejilla de alturas ----------
   Lo que pisa la arena la hunde; lo que saca se amontona delante y a los lados, y todo montón más empinado
   que el ángulo de reposo se derrumba. Los surcos, bordes y montones salen de esas tres reglas. */
let sw=1,sh=1,sx0=0,H=new Float32Array(1),DG=H,MT=H,RP0=H,OB=new Uint8Array(1),alive=false,mark=[1e9,-1],slide=null,drag=null;
function sizeSand(){sw=Math.round(Math.min(WU,440));sh=Math.ceil(HU);sx0=(WU-sw)/2;const n=sw*sh;H=new Float32Array(n);DG=new Float32Array(n);MT=new Float32Array(n*2);OB=new Uint8Array(n);RP0=Float32Array.from({length:n},()=>.46+Math.random()*.30);alive=false;slide=drag=over=null;dirtyM=true}
function sandClear(){slide=drag=over=null;if(alive){H.fill(0);DG.fill(0);MT.fill(0);alive=false}dirtyM=true}
let over=null;
/* lo que se ve sobre el sello enterrado: arena que lo cubre, sin tocar la altura real de abajo */
const lid=(a,b)=>{const {In,A,X0,Y0,W}=over;for(let y=Math.max(a,Y0,0);y<=Math.min(b,Y0+W-1);y++)for(let u=0;u<W;u++){const k=(y-Y0)*W+u,X=X0+u;if(In[k]&&A[k]>-90&&X>=0&&X<sw){const i=y*sw+X;MT[i*2]=Math.max(A[k],-3);MT[i*2+1]=.8}}};
const touch=(a,b)=>{a=Math.max(0,a|0);b=Math.min(sh-1,b|0);if(a>b)return;for(let y=a;y<=b;y++)for(let x=0,i=y*sw;x<sw;x++,i++){MT[i*2]=H[i];MT[i*2+1]=DG[i]}if(over)lid(a,b);mark[0]=Math.min(mark[0],a);mark[1]=Math.max(mark[1],b)};
function sandUp(){const g=ground.g;if(!dirtyM&&mark[1]<0)return false;ground.bind('M');if(dirtyM)g.texImage2D(g.TEXTURE_2D,0,g.RG16F,sw,sh,0,g.RG,g.FLOAT,MT);else g.texSubImage2D(g.TEXTURE_2D,0,0,mark[0],sw,mark[1]-mark[0]+1,g.RG,g.FLOAT,MT.subarray(mark[0]*sw*2,(mark[1]+1)*sw*2));dirtyM=false;mark=[1e9,-1];return true}
/* el agua deshace la huella de a poco, solo donde la cubre */
function erode(dt){const k=Math.exp(-dt*5.5),q=Math.exp(-dt*7);let top=0;for(let x=0;x<sw;x++){const e=Math.min(sh,edge[Math.round((sx0+x)/WU*(N-1))]-3);if(e>top)top=e;for(let y=0,i=x;y<e;y++,i+=sw){H[i]*=k;DG[i]*=q}}if(top>1)touch(0,top)}
/* un grano que cae deja su propia marca */
function speck(x,y,s){const X=Math.round(x-sx0),Y=Math.round(y);if(X<2||Y<2||X>sw-3||Y>sh-3)return;const i=Y*sw+X;if(OB[i])return;H[i]+=.34*s;H[i+1]+=.16*s;H[i+sw]+=.16*s;DG[i]=Math.min(1,DG[i]+.3);alive=true;touch(Y,Y+1)}
/* derrumbe: la pendiente que pasa del reposo se reparte entre los vecinos */
function relax(x0,y0,x1,y1,n){x0=Math.max(1,x0|0);y0=Math.max(1,y0|0);x1=Math.min(sw-2,x1|0);y1=Math.min(sh-2,y1|0);
 for(let k=0;k<n;k++){const f=k&1;for(let v=y0;v<=y1;v++){const y=f?y1+y0-v:v;for(let u=x0;u<=x1;u++){const i=y*sw+(f?x1+x0-u:u);if(OB[i])continue;const h=H[i],t=RP0[i];
  for(let q=0;q<4;q++){const j=i+(q==0?1:q==1?-1:q==2?sw:-sw);if(OB[j])continue;const d=H[i]-H[j]-t;if(d>0){const m=d*.27;H[i]-=m;H[j]+=m;if(m>.03){DG[j]=Math.min(1,DG[j]+m*1.5);DG[i]=Math.min(1,DG[i]+m)}}}}}}}
/* el medio sello: silueta real, borde de adelante clavado y el de atrás casi en el aire */
let half=null;const CW=150,cvM=document.createElement('canvas');
function halfMask(){if(half)return half;const im=$('#sealB img'),c=document.createElement('canvas');c.width=122;c.height=116;const g=c.getContext('2d',{willReadFrequently:true});g.drawImage(im,0,0,122,116);const d=g.getImageData(0,0,122,116).data,a=new Uint8Array(122*116);for(let i=0;i<a.length;i++)a[i]=d[i*4+3]>110?1:0;return half={im,a}}
function plow(x,y,rot,pen,vx,vy,hit){const {a}=halfMask(),c=Math.cos(rot),s=Math.sin(rot),gx=x-27*s,gy=y+27*c,X0=Math.round(x-CW/2),Y0=Math.round(y-CW/2),W=CW,In=plow.i||(plow.i=new Uint8Array(W*W)),A=plow.a||(plow.a=new Float32Array(W*W)),Z=plow.z||(plow.z=new Float32Array(W*W));In.fill(0);
 let low=0;for(let v=0;v<W;v++)for(let u=0;u<W;u++){const px=X0+u-x,py=Y0+v-y,lx=Math.round(px*c+py*s+61),ly=Math.round(-px*s+py*c+58);if(lx<0||ly<0||lx>121||ly>115||!a[ly*122+lx])continue;const k=v*W+u;In[k]=1;const X=X0+u,Y=Y0+v;if(X<0||Y<0||X>=sw||Y>=sh)continue;OB[Y*sw+X]=1;
  const r=clamp((Y-gy)/36,-1,1),q=(X-gx)/40;Z[k]=hit?-pen*(.62+.38*r)+pen*.30*q*q:-pen*(.34+.66*r)+pen*.42*q*q}
 // lo desplazado sale por delante y por los lados, hasta el primer punto libre
 for(let v=0;v<W;v++)for(let u=0;u<W;u++){const k=v*W+u;if(!In[k])continue;const X=X0+u,Y=Y0+v;if(X<0||Y<0||X>=sw||Y>=sh)continue;const i=Y*sw+X,zb=Z[k]+.5*(vn(X*.16,Y*.11)-.5)*Math.min(1,pen);if(H[i]<=zb)continue;const ex=H[i]-zb;H[i]=zb;DG[i]=Math.min(1,DG[i]+.5);
  let dx=(X-gx)/34,dy=(Y-gy)/30;const L=Math.hypot(dx,dy)+.01;dx=dx/L*(hit?1:.62)+vx;dy=dy/L*(hit?.8:.35)+vy;const M=Math.hypot(dx,dy)+.01;dx/=M;dy/=M;let fx=X,fy=Y;for(let n=0;n<70;n++){fx+=dx*1.4;fy+=dy*1.4;const iu=Math.round(fx)-X0,iv=Math.round(fy)-Y0;if(iu<0||iv<0||iu>=W||iv>=W||!In[iv*W+iu])break}
  const w=hit?.35+1.5*vn(fx*.09,fy*.09):1,r=Math.random()*(hit?11*w:4.2);fx=Math.round(fx+dx*r+(Math.random()-.5)*(hit?9:4));fy=Math.round(fy+dy*r+(Math.random()-.5)*(hit?6:2.4));if(fx<1||fy<1||fx>=sw-1||fy>=sh-1)continue;const j=fy*sw+fx;if(!OB[j]){H[j]+=ex*(hit?.40*w:.44);DG[j]=Math.min(1,DG[j]+.35)}}
 relax(X0-6,Y0-6,X0+W+6,Y0+W+10,hit?9:4);
 return{In,A,Z,X0,Y0,W}}
/* la arena que se derrama sobre el borde del sello lo tapa: se calcula desde el montón vecino, bajando con su pendiente */
function bury2(o,thick){const {In,A,Z,X0,Y0,W}=o,m=.60;for(let v=0;v<W;v++)for(let u=0;u<W;u++){const X=X0+u,Y=Y0+v,k=v*W+u;A[k]=In[k]?-99:X<0||Y<0||X>=sw||Y>=sh?-99:H[Y*sw+X]}
 for(let v=1;v<W-1;v++)for(let u=1;u<W-1;u++){const k=v*W+u;if(In[k])A[k]=Math.max(A[k],A[k-1]-m,A[k-W]-m,A[k-W-1]-m*1.4,A[k-W+1]-m*1.4)}for(let v=W-2;v>0;v--)for(let u=W-2;u>0;u--){const k=v*W+u;if(In[k])A[k]=Math.max(A[k],A[k+1]-m,A[k+W]-m,A[k+W+1]-m*1.4,A[k+W-1]-m*1.4)}
 over=o;touch(Y0-8,Y0+W+12);if(cvM.width!=W)cvM.width=cvM.height=W;const g=cvM.getContext('2d'),im=plow.im||(plow.im=g.createImageData(W,W));
 for(let v=0;v<W;v++)for(let u=0;u<W;u++){const k=v*W+u,X=X0+u,Y=Y0+v;let c=0;if(In[k]){const top=Z[k]+thick;c=sm(-.35,.45,A[k]-top+(h2(X,Y)-.5)*1.5);if(X>=0&&Y>=0&&X<sw&&Y<sh){const i=Y*sw+X;OB[i]=0}}im.data[k*4+3]=c*255}g.putImageData(im,0,0)}
/* recorrido: cede un poco, se frena, y al fin vence el roce y resbala playa abajo, con tirones según lo que encuentra */
function slideSeal(t0,x,y){const S=[0],out=(HU-780)/2+780-y+90,h=1/120;let v=0,p=0,t=0;for(let n=0;n<900&&p<out;n++){t+=h;let a=0;if(t>.20&&t<.32)a=235;else if(t<=.74)a=v>0?-125:0;else a=205*(.45+1.05*vn(p*.05+1.7,6))*sm(.74,1.15,t)-v*.62;v=Math.max(0,v+a*h);p+=v*h;S.push(p)}
 slide={t0,x:x+(WU-390)/2,y:y+(HU-780)/2,S,h,p:-1,rot0:59*Math.PI/180,go:0};alive=true;const C=$('#sealC'),q=U*Math.min(2,devicePixelRatio||1);C.width=C.height=Math.round(CW*q);C.style.width=C.style.height=CW*U+'px'}
function sandStep(){const now=performance.now();if(slide){const o=slide,t=(now-o.t0)/1000,n=t/o.h,i=Math.min(o.S.length-1,Math.floor(n)),p=o.S[i]+((o.S[i+1]??o.S[i])-o.S[i])*(n-i);
  const at=p=>({x:o.x+13*(vn(p*.011,9)-vn(0,9)),y:o.y+p,r:o.rot0+(15*(vn(p*.016,5)-vn(0,5))+4*(vn(p*.06,2)-vn(0,2)))*Math.PI/180}),hit=t<.12,pen=hit?5.6*sm(-.01,.10,t):Math.max(2.7+2.4*vn(p*.045,2),5.6-t*2.2);
  const from=Math.max(0,o.p),k=Math.max(1,Math.ceil((p-from)/3));let q,r;if(hit||p-from>.02||!o.last){for(let j=1;j<=k;j++){if(j>1)OB.fill(0);const z=from+(p-from)*j/k;q=at(z);r=plow(q.x-sx0,q.y,q.r,pen,(q.x-at(z-1).x)*.8,1,hit);}o.last=[q,r];o.p=p;bury2(r,4.6);paint(q,r);
   if(p>from+.4)burst(Math.random()<.35+(p-from)*.12?1:0,()=>{const k=rnd(-1,1);return{x:(q.x-20+k*30)*U,y:(q.y+14+38*(1-k*k*.6))*U,z:rnd(1,4)*U,vx:k*rnd(6,30)*U,vy:rnd(10,40)*U,vz:rnd(10,60)*U,f:2.6,l:rnd(.5,1.1),q:1.8,s:rnd(.7,1.6)*U,a:0,w:0,c:SANDC[Math.random()*5|0]}})}
  if(i>=o.S.length-1){slide=over=null;$('#sealC').style.visibility='hidden'}}
 if(drag){const o=drag,k=clamp((now-o.t0)/o.D),r1=Math.floor(o.y0+o.f(k));if(r1>o.r)scrape(o,r1);if(k>=1||o.r>sh+8)drag=null}}
function paint(q,r){const C=$('#sealC'),g=C.getContext('2d'),s=C.width/CW,ox=(WU-390)/2,oy=(HU-780)/2,L=r.X0+sx0,T=r.Y0;g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,C.width,C.height);g.setTransform(s,0,0,s,(q.x-L)*s,(q.y-T)*s);g.rotate(q.r);g.shadowColor='rgba(44,30,16,.62)';g.shadowBlur=2.6*s;g.shadowOffsetX=1.7*s;g.shadowOffsetY=2.6*s;g.drawImage(half.im,-60.1,-57.1,120.2,114.2);g.shadowColor='transparent';
 g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='destination-out';g.imageSmoothingQuality='high';g.drawImage(cvM,0,0,C.width,C.height);g.globalCompositeOperation='source-over';C.style.transform=`translate(${(L-ox-21-.5)*U}px,${(T-oy-250-.5)*U}px)`;if(C.style.visibility!='visible'){C.style.visibility='visible';$('#sealB').style.visibility='hidden'}}
/* el sobre es papel: casi no pesa. Rebaja las crestas, rellena a medias los surcos y suelta lo que lleva en montoncitos sueltos */
const EW=344;
function dragEnv(t0,D,f){const y0=516+(HU-780)/2;drag={t0,D,f,y0,r:Math.floor(y0),s:Math.floor(y0),c:new Float32Array(EW),d:Float32Array.from({length:EW},(_,j)=>.05+.50*Math.pow(vn(j*.06,7),3)+.22*Math.pow(vn(j*.23,3),2))};alive=true}
function scrape(o,r1){const x0=Math.round(195-EW/2+(WU-390)/2-sx0),C=o.c;for(let r=o.r+1;r<=r1;r++){if(r>=0&&r<sh){const f=sm(0,34,r-o.s)*(.35+.95*vn(r*.021,3));for(let j=0;j<EW;j++){const i=r*sw+x0+j;if(i<0||x0+j<0||x0+j>=sw)continue;const e=Math.min(1,Math.min(j,EW-1-j)/9),t=-o.d[j]*f*e;let h=H[i]*(1-.42*e);H[i]=h;
    if(h>t){C[j]+=(h-t)*.7;H[i]=t;DG[i]=DG[i]*.55+.10*f*e}else{const g=Math.min(C[j]*.5,(t-h)*.7);H[i]+=g;C[j]-=g;DG[i]*=.5}
    if(C[j]>1.1&&vn((x0+j)*.11,r*.09)>.66){const g=(C[j]-.7)*.30;H[i]+=g;C[j]-=g;DG[i]=Math.min(1,DG[i]+g)}}
   for(const [j,d] of [[0,-1],[EW-1,1]]){const X=x0+j+d*(1+Math.random()*3|0),q=(C[j]+C[j-d]+C[j-2*d])*.30;C[j]*=.7;C[j-d]*=.7;C[j-2*d]*=.7;if(X>1&&X<sw-2){H[r*sw+X]+=q+.16*f*vn(r*.12,d*4)*Math.random();DG[r*sw+X]=Math.min(1,DG[r*sw+X]+.25*f)}}}
  let p=C[0];for(let j=1;j<EW-1;j++){const n=C[j]+.22*(p+C[j+1]-2*C[j]);p=C[j];C[j]=Math.min(n,3.2)}}
 const a=o.r;o.r=r1;touch(a-3,r1+9);for(let k=1;k<7;k++){const r=r1+k;if(r<0||r>=sh)continue;const f=[0,.42,.40,.30,.18,.09,.03][k];for(let j=0;j<EW;j++){const X=x0+j;if(X<0||X>=sw)continue;const i=r*sw+X,h=C[j]*f*(.7+.6*h2(j,k));MT[i*2]+=h;MT[i*2+1]=Math.min(1,MT[i*2+1]+h*.8)}}}

/* arena que cubre la foto */
const cm=document.createElement('canvas'),cx=cm.getContext('2d',{willReadFrequently:true});let CB=[0,0,1,1],cover=0,cells=[];
function bury(){const st=$('.stage').getBoundingClientRect(),r=$('#photo').getBoundingClientRect(),P=30;CB=[r.left/U-P,r.top/U-P,r.width/U+2*P,r.height/U+2*P];cm.width=Math.round(CB[2]*.9);cm.height=Math.round(CB[3]*.9);
 cx.globalCompositeOperation='source-over';cx.fillStyle='#fff';cx.fillRect(0,0,cm.width,cm.height);cover=1;gust=null;dirtyC=true;
 cells=Array.from({length:12*17},(_,i)=>({x:CB[0]+P+(i%12+.5)*r.width/U/12,y:CB[1]+P+(Math.floor(i/12)+.5)*r.height/U/17,on:false}))}
function dab(x,y,r=46,soft){const s=cm.width/CB[2],X=(x-CB[0])*s,Y=(y-CB[1])*s,R=r*s*(.92+Math.random()*.16),g=cx.createRadialGradient(X,Y,R*.1,X,Y,R);g.addColorStop(0,'rgba(0,0,0,.62)');g.addColorStop(.55,'rgba(0,0,0,.5)');g.addColorStop(1,'rgba(0,0,0,0)');
 cx.globalCompositeOperation='source-atop';cx.fillStyle=g;cx.fillRect(X-R,Y-R,2*R,2*R);if(!soft)for(const c of cells)if(!c.on&&Math.hypot(c.x-x,c.y-y)<r*.8)c.on=true;dirtyC=true}
const swept=()=>cells.filter(c=>c.on).length/cells.length;
/* al terminar, la arena que quedó encima se afloja y se escurre desde donde está: nada vuelve a taparse */
let gust=null,FO=0,GO=0;
function blow(dt){const o=gust;if(!o.g){const s=.6,w=Math.round(CB[2]*s),h=Math.round(CB[3]*s),c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(cm,0,0,w,h);const d=x.getImageData(0,0,w,h).data;
  const a=-3*Math.PI/180,ca=Math.cos(a),sa=Math.sin(a),in_=new Uint8Array(w*h),ft=new Int16Array(w).fill(-1),er=new Float32Array(w*h),sp=new Float32Array(w*h);for(let y=0;y<h;y++)for(let x=0;x<w;x++){const X=x/s-CB[2]/2,Y=y/s-CB[3]/2,i=y*w+x;if(Math.abs(X*ca+Y*sa)<151&&Math.abs(-X*sa+Y*ca)<230){in_[i]=1;ft[x]=y}er[i]=.35+1.5*vn(x*.085+o.seed,y*.017)+.5*vn(x*.3,y*.05);sp[i]=.55+.9*vn(x*.13+3,y*.03+o.seed)}
  Object.assign(o,{in_,ft,s,w,h,er,sp,g:Float32Array.from({length:w*h},(_,i)=>d[i*4]/255),n:new Float32Array(w*h),b:new Uint8Array(w*h)})}
 o.t+=dt;GO=sm(.1,1.5,o.t);FO+=dt*80*sm(.1,1.2,o.t);const {w,h,g,n,s,in_,ft,er,sp}=o,T=o.t,fast=T>2.6?1+(T-2.6)*4:1;let left=0;
 for(let x=0;x<w;x++){const foot=ft[x],V=Math.min(230,34*T+120*T*T)*(.75+.5*vn(x*.045+o.seed,T*.8))*s*dt;let out=0;
  for(let y=h-1;y>=0;y--){const i=y*w+x;if(!in_[i]){n[i]=g[i];o.b[i]=g[i]*255;continue}const sy=y-V*sp[i],a=Math.floor(sy),f=sy-a,own=g[i]*(1-3*dt),p=a<0||!in_[a*w+x]?own:g[a*w+x],q=a+1<0||!in_[(a+1)*w+x]?own:g[(a+1)*w+x],z=(p+(q-p)*f)*Math.exp(-dt*er[i]*(.12+1.15*T)*fast);if(y==foot)out=z*V;n[i]=z;if(z>.34)left++;o.b[i]=z*255}
  if(out>.02&&x>w*.09&&x<w*.91){const X=CB[0]+x/s,Y=CB[1]+foot/s;heap(X,Y,out*.6);if(Math.random()<out*.3)burst(1,fallen(X,Y-3,rnd(18,70),rnd(2,8)))}}
 o.g=n;o.n=g;for(let k=0,m=0;k<26&&m<5;k++){const i=Math.random()*w*h|0,x=i%w,y=i/w|0;if(in_[i]&&n[i]>.3&&n[i]<.72){m++;burst(1,slip(CB[0]+x/s,CB[1]+y/s,rnd(20,80)+FO*.3,(ft[x]-y)/s))}}
 if(T<1.9&&Math.random()<dt*11)noise([[0,rnd(2400,3600),.016,2600,.5]]);
 if(T>3.4||left<w*h*.0006){cover=0;gust=null;FO=GO=0;$('#f3').classList.add('show');$('#photo').classList.add('walk')}}
/* un grano que resbala por la foto y cae al llegar al pie · un grano que ya va cayendo */
const slip=(x,y,v,d)=>()=>({x:x*U,y:y*U,z:0,vx:rnd(-8,8)*U,vy:v*U,vz:0,f:1.1,l:rnd(1.6,3),q:1.8,s:rnd(.8,1.9)*U,a:0,w:0,g:1,sl:{x:0,y:rnd(90,190)*U,d:d*U},c:SANDC[Math.random()*5|0]});
const fallen=(x,y,v,z)=>()=>({x:(x+rnd(-2,2))*U,y:y*U,z:z*U,vx:rnd(-16,16)*U,vy:v*U,vz:rnd(-10,40)*U,f:2.4,l:rnd(.7,1.6),q:1.6,s:rnd(.7,1.9)*U,a:0,w:0,g:1,c:SANDC[Math.random()*5|0]});
/* mientras se frota, el borde de lo destapado se va desmoronando un poco: caen granos sueltos hacia abajo */
let lastRubT=-9;
function trickle(){if(!cover||gust||seaT-lastRubT>1.5)return;for(let k=0;k<7;k++){const i=Math.random()*cells.length|0,c=cells[i],u=cells[i-12];if(!c.on||!u||u.on)continue;const x=u.x+rnd(-11,11),y=u.y+rnd(4,14);burst(2,slip(x,y,rnd(5,30),CB[1]+CB[3]-32-y));if(Math.random()<.35)dab(x,y,rnd(7,13),true);break}}
/* montoncito que crece donde cae la arena y se derrama con su pendiente */
function heap(x,y,q){x=Math.round(x-sx0+rnd(-1.5,1.5));y=Math.round(y-5+26*Math.pow(Math.random(),1.5));if(x<3||y<3||x>sw-4||y>sh-4)return;const i=y*sw+x;if(H[i]>1.1+1.3*vn(x*.045,7))return;H[i]+=q*1.5;H[i-1]+=q*.6;H[i+1]+=q*.6;H[i+sw]+=q*.6;DG[i]=Math.min(1,DG[i]+q*.8);alive=true;heapD=true}
let heapD=false;const heapStep=()=>{if(!heapD)return;heapD=false;const y=CB[1]+CB[3]-46;relax(CB[0]-sx0+10,y-14,CB[0]+CB[2]-sx0-10,y+66,3);touch(y-18,y+70)};

/* arena acumulada contra lo que descansa en la playa: rojo = altura, verde = objeto, azul = granos sueltos */
const dk=document.createElement('canvas'),dx=dk.getContext('2d');let dv=0,dvT=0,dp=0,dpT=0,rf=0;
const REST={1:[[21,250,348,272,0,0,4]],2:[[33,196,324,444,.8,.24,23]],3:[[47,158,296,456,-3,.3,3]],4:[[27,464,336,193,-.9,.24,23]],5:[[27,198,336,466,.7,.24,23]]};
/* cuánta arena hay en cada punto de un borde */
const heapAt=(i,L,k,seed,n)=>k*(sm(.22,.85,vn(i*.017+seed,n*3.7))*.85+.06+Math.pow(Math.abs(i/L-.5)*2,9)*.45),SIDES=(n,top)=>[[n==1?.62:.40,n*17+4],[n==1?.5:.44,n*23+9],[top*.9,n*31+2],[1,n*11]];
function settle(n){const s=Math.min(1,1100/WU);dk.width=Math.round(WU*s);dk.height=Math.round(HU*s);const ox=(WU-390)/2,oy=(HU-780)/2;dx.globalCompositeOperation='source-over';dx.fillStyle='#000';dx.fillRect(0,0,dk.width,dk.height);dx.globalCompositeOperation='lighter';
 const blob=(x,y,R,c,a)=>{const g=dx.createRadialGradient(x,y,0,x,y,R);g.addColorStop(0,`rgba(${c},${a})`);g.addColorStop(.5,`rgba(${c},${a*.52})`);g.addColorStop(1,`rgba(${c},0)`);dx.fillStyle=g;dx.fillRect(x-R,y-R,2*R,2*R)};
 for(const [x,y,w,h,rot,top,rad] of REST[n]){const K=SIDES(n,top);dx.setTransform(s,0,0,s,ox*s,oy*s);dx.translate(x+w/2,y+h/2);dx.rotate(rot*Math.PI/180);dx.fillStyle='#0f0';dx.beginPath();dx.moveTo(0,-h/2);dx.arcTo(w/2,-h/2,w/2,h/2,rad);dx.arcTo(w/2,h/2,-w/2,h/2,rad);dx.arcTo(-w/2,h/2,-w/2,-h/2,rad);dx.arcTo(-w/2,-h/2,0,-h/2,rad);dx.fill();
  const side=(L,at,k,seed)=>{for(let i=0;i<=L;i+=3){const A=heapAt(i,L,k,seed,n);if(A<.13)continue;const [X,Y,nx,ny]=at(i),R=9+A*21,o=R*(.46-.34*A);blob(X+nx*o,Y+ny*o,R,'255,0,0',.10+.12*A);blob(X-nx*R*.3,Y-ny*R*.3,R*1.9,'0,0,255',n==1?.013:.009)}};
  side(w,i=>[i-w/2,h/2,0,1],...K[3]);side(h,i=>[-w/2,i-h/2,-1,0],...K[0]);side(h,i=>[w/2,i-h/2,1,0],...K[1]);if(top)side(w,i=>[i-w/2,-h/2,0,-1],...K[2])}
 for(const [q,[px,py]] of homes(n).entries()){const X=px+ox,Y=py+oy,a=[78,66,30][q]*.36,c=[78,61,34][q]*.36;dx.setTransform(s,0,0,s,0,0);dx.fillStyle='#0f0';dx.beginPath();dx.ellipse(X,Y,a*1.25,c*1.25,0,0,7);dx.fill();
  for(let k=0;k<26;k++){const t=(-.12+1.05*k/25)*Math.PI,R=5+4.5*vn(k*.3,X)+a*.10;blob(X+Math.cos(t)*(a+R*.62),Y+Math.sin(t)*(c+R*.62),R,'255,0,0',.24);blob(X+Math.cos(t)*a*.8,Y+Math.sin(t)*c*.8,R*1.8,'0,0,255',.03)}}
 dx.setTransform(1,0,0,1,0,0);dirtyD=true}
/* con la escena cubierta de agua (ms<0) la arena ya está acomodada cuando el mar se retira; si no, se va juntando a la vista */
const seat=(n,ms)=>{const k=ms<0?1:0;dv=dvT=dp=dpT=k;SL.fill(0);SV.fill(0);settle(n);if(!k)setTimeout(()=>{if(scene==n)dvT=dpT=1},calm?0:ms)};

/* ondas: el agua responde al dedo */
const RP=new Float32Array(40);let rpI=0,rpLast=null;
const inSea=e=>e.clientY/U<edge[Math.round(clamp(e.clientX/VW)*(N-1))]-4;
function ripple(e,amp){RP.set([e.clientX/U,e.clientY/U,0,amp],(rpI++%10)*4)}
function stir(e,force){const x=e.clientX/U,y=e.clientY/U;if(!rpLast){rpLast=[x,y];ripple(e,force);return}const X=x-rpLast[0],Y=y-rpLast[1],L=Math.hypot(X,Y);if(L<17)return;ripple(e,Math.min(force,.25+L*.012));
 const c=x/WU*(N-1),w=34/WU*(N-1),f=clamp(Y*.55,-12,14)*force;for(let i=Math.max(0,Math.floor(c-3*w));i<=Math.min(N-1,c+3*w);i++)push[i]=clamp(push[i]+f*Math.exp(-Math.pow((i-c)/w,2)),-24,30);
 if(force>.5&&Math.random()<.6)burst(2,drop(e.clientX,e.clientY,X*6*U,Y*6*U));rpLast=[x,y]}
const DROPC=['#ffffff','#e8f7ff','#c4e8fb'],drop=(x,y,vx,vy)=>()=>({x:x+rnd(-8,8)*U,y:y+rnd(-8,8)*U,z:0,vx:vx+rnd(-50,50)*U,vy:vy+rnd(-50,50)*U,vz:rnd(120,260)*U,f:1.6,l:rnd(.25,.45),s:rnd(1,2.6)*U,a:0,w:0,c:DROPC[Math.random()*3|0]});

/* partículas: cera, arena y gotas */
const fx=$('#fx'),fc=fx.getContext('2d'),fxd=Math.min(devicePixelRatio||1,1.5);let ps=[];
function burst(n,f){for(let i=0;i<n&&ps.length<420;i++)ps.push(f(i))}
const SANDC=['#e9dcc6','#cdb793','#b59c76','#f4ebdb','#a48a66'],WAXC=['#1c5f9c','#2f7fc0','#0f4577','#5aa6df'];
function particles(dt){if(!ps.length)return;ps=ps.filter(p=>(p.l-=dt)>0);
 for(const p of ps){p.vx*=Math.exp(-dt*p.f);p.vy*=Math.exp(-dt*p.f);if(p.sl){const o=p.sl;p.vx+=o.x*dt;p.vy+=o.y*dt;o.d-=Math.hypot(p.vx,p.vy)*dt;if(o.d<0){p.sl=null;p.z=7*U;p.vz=0;p.f=2.2;p.l=Math.max(p.l,.9)}}else{p.vz-=1500*U*dt;p.z+=p.vz*dt;if(p.z<0){p.z=0;p.vz=0;
   // el que cae sobre la foto destapada sigue resbalando; el que cae en la arena se queda y deja marca
   const X=p.x/U-CB[0]-30,Y=p.y/U-CB[1]-30;if(p.ph&&scene==3&&X>4&&Y>4&&X<CB[2]-64&&Y<CB[3]-64){p.ph=0;const c=cells[Math.floor(Y/(CB[3]-60)*17)*12+Math.floor(X/(CB[2]-60)*12)];if(!cover||c?.on){p.f=1.1;p.l+=1;p.vx*=.4;p.vy*=.3;p.sl={x:0,y:rnd(90,190)*U,d:(CB[3]-62-Y)*U};continue}}
   if(p.g&&!p.z0&&!p.ph){p.z0=1;speck(p.x/U,p.y/U,p.s/U)}p.vx*=.22;p.vy*=.22}}p.x+=p.vx*dt;p.y+=p.vy*dt;p.a+=p.w*dt*(p.z>1?1:0)}
 for(const p of ps){const o=clamp(p.l*(p.q||3)),s=p.s*fxd,X=p.x*fxd,Y=p.y*fxd,Z=p.z*fxd;const shp=()=>{fc.beginPath();if(p.k){fc.moveTo(-s*.6,-s*.3);fc.lineTo(s*.2,-s*.6);fc.lineTo(s*.6,s*.2);fc.lineTo(-s*.1,s*.55)}else fc.arc(0,0,s/2,0,7);fc.fill()};fc.globalAlpha=o*.32/(1+Z*.012);fc.fillStyle='#2e2a26';fc.save();fc.translate(X+Z*.3+fxd*.8,Y+Z*.18+fxd*1.2);fc.rotate(p.a);shp();fc.restore();
  fc.globalAlpha=o;fc.fillStyle=p.c;fc.save();fc.translate(X,Y-Z);fc.rotate(p.a);shp();fc.restore()}
 fc.globalAlpha=1}
/* migas de cera: se desprenden, caen despacio y quedan sobre la arena */
let crumbs=[],envLow=()=>0;
function crumble(){const top=(VH-780*U)/2,cx0=VW/2;for(let i=0;i<46;i++){const dust=i>19;crumbs.push({x:cx0+rnd(-50,50)*U,y:top+(409+rnd(-5,7))*U,ty:top+(530+Math.pow(Math.random(),1.5)*92)*U,vx:rnd(-46,46)*U,vy:rnd(-16,34)*U,wait:rnd(0,.42),l:0,r:(dust?rnd(.5,1.1):rnd(1.1,2.7))*U,e:rnd(.55,.95),a:rnd(0,6),w:rnd(-3,3),c:WAXC[Math.random()*4|0],sw:rnd(0,6),end:rnd(1.5,2.3)})}}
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
function homes(n){const B=(HU+780)/2,l=Math.max(195-WU/2,-84),lx=l+(l<-20?38:11),rx=390-lx+4;if(n==1)return[[63,679,-24],[331,685,18],[113,731,50]];if(n==2)return[[-38,B+150,-120],[430,B+150,140],[96,B+130,200]];const y=n==4&&WU<520?Math.max(B+8-(HU-780)*.3,742+54):B-36;return[[lx,y,n%2?-52:14],[rx,y+3,n%2?64:-20],[lx+54,y+24,n*70]]}
function placeProps(n,jump){if(!PR.length)PR=$$('#props .prop').map((e,i)=>({e,r:[39,33,15][i],w:[78,66,30][i],h:[78,61,34.5][i],x:0,y:0,a:0,under:false}));homes(n).forEach(([x,y,a],i)=>{const p=PR[i];Object.assign(p,{hx:x,hy:y,ha:a,k:0,vx:0,vy:0,va:0,ox:0,oy:0,oa:0,ou:0,ov:0,ow:0,z:0,vz:0});if(jump&&n!=2)Object.assign(p,{x:x+rnd(-26,26),y:y+rnd(24,60),a:a+rnd(-60,60)});drawProp(p)})}
const drawProp=p=>{p.e.style.transform=`translate(${(p.x+(p.ox||0)-p.w/2)*U}px,${(p.y+(p.oy||0)-(p.z||0)-p.h/2)*U}px) rotate(${p.a+(p.oa||0)}deg) scale(${1+(p.z||0)*.006})`};
/* surco: hunde donde pisa y amontona a los lados */
function rut(p,dy){const cx=p.x+(WU-390)/2-sx0,cy=p.y+(HU-780)/2,R=p.r*.62;for(let v=-R;v<=R*.4;v++)for(let u=-R-5;u<=R+5;u++){const X=Math.round(cx+u),Y=Math.round(cy+v);if(X<2||Y<2||X>sw-3||Y>sh-3)continue;const i=Y*sw+X,d=Math.hypot(u,v)/R;if(d<1){const z=-2.3*Math.sqrt(1-d*d)*(.7+.5*vn(X*.13,Y*.09));if(H[i]>z){H[i]+=(z-H[i])*.5;DG[i]=Math.min(1,DG[i]+.25)}}else{const f=1-(d-1)*R/5;if(f>0&&Math.abs(u)>R*.5){H[i]=Math.min(1.9*f+.2,H[i]+dy*.06*f*Math.random());DG[i]=Math.min(1,DG[i]+.04*f)}}}alive=true;relax(cx-R-7,cy-R-3,cx+R+7,cy+R*.5,1);touch(cy-R-6,cy+R+4)}
const puff=(p,n,vx,vy,k=1)=>burst(n,()=>{const a=rnd(0,6.28);return{x:(p.x+(WU-390)/2+Math.cos(a)*p.r*.8)*U,y:(p.y+(HU-780)/2+Math.sin(a)*p.r*.7+p.r*.15)*U,z:rnd(0,2)*U,vx:(Math.cos(a)*rnd(8,34)*k+vx)*U,vy:(Math.sin(a)*rnd(8,30)*k+vy)*U,vz:rnd(16,72)*k*U,f:2.6,l:rnd(.5,1.2),q:1.8,s:rnd(.6,1.6)*U,a:0,w:0,g:1,c:SANDC[Math.random()*5|0]}});
/* el sobre nunca los golpea: la arena que empuja delante los va poniendo en marcha, ganan velocidad, giran y salen rodando con él */
function propsStep(dt){if(!PR.length||scene>5)return;const eb=envB?envB():0,ev=envB&&envWas&&dt>0?Math.max(0,eb-envWas)/dt:0;envWas=eb;const n=Math.max(1,Math.ceil(dt/.012)),h=dt/n;
 for(const [i,p] of PR.entries()){const x0=p.x,y0=p.y,a0=p.a;let moved=false;if(envB){if(p.y>(HU+780)/2+130)continue;
   for(let q=0;q<n;q++){const deep=clamp((eb+64-(p.y-p.r*.66))/40,0,2.4),m=[1,.82,1.25][i],side=Math.sign(p.x-195)||1;let ax=0,ay=0,aa=0;
    if(deep>0){dpT=0;ay=deep*deep*deep*150*m+(ev-p.vy)*deep*deep*3.2;ax=side*deep*(34+.30*p.vy)*m;aa=side*deep*(.55*p.vy)*m*[1,.7,1.7][i]}
    p.vy+=(ay-p.vy*(deep>0?.5:4.2))*h;p.vx+=(ax-p.vx*1.5)*h;p.va+=(aa-p.va*2.6)*h;p.y+=Math.max(0,p.vy)*h;p.x+=p.vx*h;p.a+=p.va*h}
   const dy=p.y-y0;p.q=(p.q||0)+dy;if(p.q>2.4){rut(p,p.q);p.q=0}if(dy>.05&&Math.random()<.18+dy*.09)puff(p,2,p.vx*.3,p.vy*.35,.8)}
  else{const X=p.x+(WU-390)/2,Y=p.y+(HU-780)/2,e=edge[Math.round(clamp(X/WU)*(N-1))]-Y;
   if(flood?.up){if(e>-6){p.k=Math.min(1,(p.k||0)+dt*1.4);p.y+=130*p.k*dt;p.x+=Math.sin(seaT*2.2+p.r)*38*p.k*dt;p.a+=(p.r%2?1:-1)*95*p.k*dt}}
   else{const k=1-Math.exp(-dt*(e>0?1.05:2.1));p.x+=(p.hx-p.x)*k;p.y+=(p.hy-p.y)*k;p.a+=(p.ha-p.a)*k}
   // al tocarlas se mecen en su hueco y vuelven a asentarse; no se deslizan con la tarjeta
   if(Math.abs(p.ox)+Math.abs(p.oy)+Math.abs(p.oa)+Math.abs(p.ou)+Math.abs(p.ov)+Math.abs(p.ow)+p.z+Math.abs(p.vz)>.02){moved=true;for(let q=0;q<n;q++){p.ou+=(-p.ox*85-p.ou*8.5)*h;p.ov+=(-p.oy*85-p.ov*8.5)*h;p.ow+=(-p.oa*120-p.ow*6.5)*h;p.ox+=p.ou*h;p.oy+=p.ov*h;p.oa+=p.ow*h;
     if(p.z>0||p.vz>0){p.vz-=620*h;p.z+=p.vz*h;if(p.z<=0){const v=-p.vz;p.z=0;p.vz=v>45?v*.28:0;if(v>45){puff(p,Math.round(v/9),0,6);p.ow+=rnd(-40,40);noise([[0,320,.05,420,.8],[0,2600,.02,700,.6]])}}}}
     if(p.z==0&&Math.abs(p.ox)+Math.abs(p.oa)<.03&&Math.abs(p.ow)<.3)p.ox=p.oy=p.oa=p.ou=p.ov=p.ow=p.vz=0}}
  if(moved||Math.abs(p.x-x0)+Math.abs(p.y-y0)+Math.abs(p.a-a0)>.01)drawProp(p)}}
/* el dedo o el cursor pasan por encima: cada pieza responde sola, según por dónde la rozan */
let pokeL=null;
function poke(e,tap){if(busy||envB||scene>5||calm)return false;const x=e.clientX/U-(WU-390)/2,y=e.clientY/U-(HU-780)/2,l=pokeL||[x,y],dx=clamp(x-l[0],-16,16),dy=clamp(y-l[1],-16,16);pokeL=[x,y];let hit=false;
 for(const p of PR){const X=x-p.x,Y=y-p.y;if(X*X+Y*Y>(p.r+5)**2)continue;hit=true;if(tap){p.vz=p.vz||rnd(82,104);p.ow+=clamp(-X*5,-120,120);p.ou-=X*.9;puff(p,9,0,0);noise([[0,1500,.07,380,1.2],[.01,2900,.03,700,.6]]);buzz(8);continue}
  const L=Math.hypot(dx,dy);if(L<.4)continue;const lim=34/p.r;p.ou=clamp(p.ou+dx*2.1*lim,-42,42);p.ov=clamp(p.ov+dy*1.7*lim,-34,34);p.ow=clamp(p.ow+(X*dy-Y*dx)/p.r*6.5*lim,-130,130);if(Math.random()<L*.10)puff(p,1+(L>7),dx*2.4,dy*2.4,.7)}
 return hit}

/* inclinación con el dedo */
const tl={x:0,y:0,tx:0,ty:0,fx:0,fy:0,vx:0,vy:0};
function tilt(dt){const e=$(`#s${scene} .tilt`);if(!e||calm)return;const f=1-Math.exp(-dt*10),n=Math.ceil(dt/.012),q=dt/n;for(const a of ['x','y']){const v='v'+a;tl['f'+a]+=(tl['t'+a]-tl['f'+a])*f;for(let i=0;i<n;i++){tl[v]+=((tl['f'+a]-tl[a])*62-tl[v]*12.4)*q;tl[a]+=tl[v]*q}}
 shed(dt);if(Math.abs(tl.x)+Math.abs(tl.y)+Math.abs(tl.vx)+Math.abs(tl.vy)<.002){if(e.style.transform)e.style.transform='';return}
 e.style.transform=`perspective(${900*U}px) rotateX(${tl.y*-3.4}deg) rotateY(${tl.x*4}deg)`;if(scene==3)$('#photo').style.setProperty('--g',tl.x.toFixed(3))}
/* la arena de encima resbala hacia el borde cuando la tarjeta se inclina, cae por el costado y se queda en el suelo.
   SL = cuánto resbaló en cada borde (izquierda, derecha, arriba, abajo); SV = su velocidad */
const SL=[0,0,0,0],SV=[0,0,0,0],due=[0,0,0,0];
function shed(dt){const r=REST[scene]?.[0];if(!r||dvT<1||cover||busy)return;const [x,y,w,h,rot,top]=r,a=w/2*.0698*tl.x,b=h/2*.0593*tl.y,Z=[a,-a,b,-b],K=SIDES(scene,top),ox=(WU-390)/2,oy=(HU-780)/2,ca=Math.cos(rot*Math.PI/180),sa=Math.sin(rot*Math.PI/180);
 for(let i=0;i<4;i++){const z=Z[i],go=Math.max(0,(z>0?z:-z*.55)-1.6)*20;SV[i]+=(go-SV[i]*3.4)*dt;if(SL[i]>=34){SV[i]=0;continue}const ds=Math.min(34-SL[i],SV[i]*dt);SL[i]+=ds;const L=i<2?h:w;due[i]+=ds/34*L*.55;
  // se suelta en pequeños derrumbes: un tramo del borde cede, los granos resbalan por el papel, ganan velocidad, caen y se esparcen
  if(due[i]>wv[i]){const c=rnd(0,L),A=heapAt(c,L,...K[i],scene);due[i]-=wv[i]*.5;if(A<.13)continue;due[i]-=wv[i]*.5;const m=Math.round(wv[i]*(.7+A));wv[i]=rnd(3,13);
   for(let j=0;j<m;j++)burst(1,()=>{const s=clamp(c+(Math.random()+Math.random()-1)*(9+m*1.6),0,L),d=1+Math.pow(Math.random(),1.6)*(5+15*A),[X,Y,nx,ny]=i==0?[-w/2,s-h/2,-1,0]:i==1?[w/2,s-h/2,1,0]:i==2?[s-w/2,-h/2,0,-1]:[s-w/2,h/2,0,1],X2=X-nx*d,Y2=Y-ny*d,v=SV[i]*.35+rnd(0,10),g=70+z*16+rnd(0,60),rx=nx*ca-ny*sa,ry=nx*sa+ny*ca;
    return{x:(x+w/2+X2*ca-Y2*sa+ox)*U,y:(y+h/2+X2*sa+Y2*ca+oy)*U,z:0,vx:(rx*v+rnd(-4,4))*U,vy:(ry*v+rnd(-4,4))*U,vz:0,f:.9,l:rnd(1.5,3.2),q:1.4,s:(Math.random()<.12?rnd(1.6,2.3):rnd(.6,1.5))*U,a:0,w:0,g:1,sl:{x:rx*g*U,y:ry*g*U,d:(d+1)*U},c:SANDC[Math.random()*5|0]}})}}}
const wv=[4,5,6,5];
/* mientras el mar se retira arrastra granos y deja burbujas que se apagan sobre la arena mojada */
function undertow(dt){const m=Math.min(6,Math.round(dt*260));for(let k=0;k<m;k++){const x=Math.random(),e=edge[x*(N-1)|0],y=e+4+Math.pow(Math.random(),1.5)*120;if(e<-20||y>HU||y<0)continue;const b=bareF[(y/HU*gh|0)*gw+(x*gw|0)];
  if(b>.10&&b<.93)burst(1,()=>({x:x*WU*U,y:y*U,z:0,vx:rnd(-9,9)*U,vy:-rnd(26,105)*U,vz:rnd(0,16)*U,f:1.5,l:rnd(.5,1.3),q:2,s:rnd(.6,1.7)*U,a:0,w:0,c:SANDC[Math.random()*5|0]}));
  else if(b>=.93&&Math.random()<.22)burst(1,()=>({x:x*WU*U,y:(e+rnd(1,16))*U,z:0,vx:rnd(-5,5)*U,vy:-rnd(10,50)*U,vz:0,f:2,l:rnd(.25,.7),q:2.4,s:rnd(.8,2.2)*U,a:0,w:0,c:DROPC[Math.random()*2|0]}))}}
let odd=0,last=0,seaT=0,pace=[],paceWas=0,bareT=0;
function tune(){if(pace.length<60)return;const a=[...pace].sort((x,y)=>x-y)[pace.length>>1];pace=[];if(a>.024&&quality>.65&&(!paceWas||a<paceWas*.92)){paceWas=a;quality*=.82;resharp=true}}
let resharp=false;
function frame(ms){const dt=Math.min(.1,Math.max(0,ms/1000-last));if(last&&!document.hidden&&dt<.1){pace.push(dt);if(pace.length>150)pace.shift()}if(resharp){resharp=false;ground.size();sea.size();odd=0}if(flood)bareT=3.5;else bareT-=dt;
 last=ms/1000;seaT+=dt;if(lastRub&&performance.now()-lastRub>70){lastRub=0;brush(0)}const t=calm?3:seaT,m=water(t,dt);sandStep();if(gust)blow(dt);else trickle();heapStep();propsStep(dt);if(flood&&!flood.up&&scene<6)undertow(dt);if(pulse.k<1)pulse.k=Math.min(1,pulse.k+dt/.42);
 if(ground.ok){sandUp()&&(odd=0);if(odd++%2==0||flood||pulse.k<1||gust||bareT>0)ground.draw(t)}
 if(sea.ok){const g=sea.g;sea.bind('E');g.texImage2D(g.TEXTURE_2D,0,g.RG32F,N,1,0,g.RG,g.FLOAT,EV);if(cover&&gust?.b){sea.bind('C');g.texImage2D(g.TEXTURE_2D,0,g.R8,gust.w,gust.h,0,g.RED,g.UNSIGNED_BYTE,gust.b)}else if(dirtyC&&cover){sea.bind('C');g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,cm);dirtyC=false}
  if(dirtyD&&dk.width>1){sea.bind('D');g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,dk);dirtyD=false}
  dv=dvT>dv?Math.min(dvT,dv+dt/1.7):Math.max(dvT,dv-dt/(scene==1?1.25:.45));dp=dpT>dp?Math.min(dpT,dp+dt/1.7):Math.max(dpT,dp-dt/1.3);rf+=((flood?0:1)-rf)*(1-Math.exp(-dt*(flood?9:2.2)));for(let i=0;i<10;i++)RP[i*4+2]+=dt;
  sea.uni('DV',calm?dvT:sm(0,1,dv));sea.uni('RF',rf<.02?0:rf);sea.uni('DL',scene==3?0:.115);g.uniform4fv(sea.u.RP||(sea.u.RP=g.getUniformLocation(sea.p,'RP')),RP);
  const til=$(`#s${scene} .tilt`)&&!calm&&Math.abs(tl.x)+Math.abs(tl.y)>.002;sea.uni('TL',til?tl.y*-3.4*Math.PI/180:0,til?tl.x*4*Math.PI/180:0);sea.uni('WU',WU);{const r=REST[scene]?.[0]||[0,0,1,1];sea.uni('SL',...(scene>1?SL:[0,0,0,0]));sea.uni('Q',r[0]+r[2]/2+(WU-390)/2,r[1]+r[3]/2+(HU-780)/2,r[2]/2,r[3]/2)};sea.uni('V',cover);sea.uni('FO',FO);sea.uni('GO',GO);sea.uni('EB',envB?envWas+(HU-780)/2:-99);sea.uni('DP',calm?dpT:sm(0,1,dp));sea.uni('BU',scene<6&&(flood||bareT>0)?1:0);{const a=(REST[scene]?.[0]?.[4]||0)*Math.PI/180;sea.uni('QR',Math.cos(a),Math.sin(a),scene*17.3,scene>1&&scene<6?1:0)};sea.uni('B',...CB);sea.uni('BO',...bore);g.clearColor(0,0,0,0);g.clear(g.COLOR_BUFFER_BIT);sea.draw(t)}
 if(inked)fc.clearRect(0,0,fx.width,fx.height);inked=crumbs.length+ps.length>0;crumbsStep(dt);particles(dt);tilt(dt);if(swell)swell(clamp(m/FULL()));requestAnimationFrame(frame)}

/* ---------- sonido: olas sintetizadas ---------- */
let ac,master,swell=null,mus=null;
const TUNE='TUNEURL';
/* "Uno, tres, tres": melodía propia (ver codigo/melodia/componer.py); se repite cruzando el final con el comienzo */
async function music(){const g=ac.createGain(),b=await ac.decodeAudioData(await(await fetch(TUNE)).arrayBuffer());g.gain.value=0;g.connect(master);const play=at=>{const s=ac.createBufferSource(),v=ac.createGain();s.buffer=b;s.connect(v).connect(g);v.gain.setValueAtTime(0,at);v.gain.linearRampToValueAtTime(1,at+(mus?2.5:.15));s.start(at);mus.next=at+b.duration-3.5};mus={g,play,next:0};play(ac.currentTime+.1);mus.first=ac.currentTime;setInterval(again,500)}
const again=()=>{if(ac.state!='running'||!mus)return;const t=ac.currentTime;if(t>mus.next-1.5)mus.play(Math.max(t,mus.next))};
/* suena desde que carga; si el navegador exige un toque antes de sonar, arranca con el primero, en cualquier parte */
const TAPS=['pointerdown','pointerup','touchend','click','keydown'];let muted=false,woke=0;
const wake=()=>{if(!ac)return;if(ac.state=='running')return;ac.resume?.()?.catch?.(()=>{})};
const lit=()=>{const on=ac?.state=='running';if(on&&!woke)woke=performance.now();$('#sound').setAttribute('aria-pressed',on&&!muted);TAPS.forEach(t=>(on?removeEventListener:addEventListener)(t,wake,true))};
function startSound(){if(ac)return wake();try{navigator.audioSession&&(navigator.audioSession.type='playback')}catch(e){}try{ac=new (window.AudioContext||webkitAudioContext)()}catch(e){return}ac.onstatechange=lit;TAPS.forEach(t=>addEventListener(t,wake,true));wake();lit();
 const n=ac.sampleRate*6,b=ac.createBuffer(2,n,ac.sampleRate);for(let c=0;c<2;c++){const d=b.getChannelData(c);let l=0;for(let i=0;i<n;i++){l=.97*l+.03*(Math.random()*2-1);d[i]=l*3+(Math.random()*2-1)*.12}for(let i=0;i<4000;i++){const k=i/4000;d[i]=d[i]*k+d[n-4000+i]*(1-k)}}
 const s=ac.createBufferSource();s.buffer=b;s.loop=true;s.loopEnd=(n-4000)/ac.sampleRate;const f=ac.createBiquadFilter();f.type='lowpass';const g=ac.createGain();g.gain.value=0;master=ac.createGain();master.gain.value=1;s.connect(f).connect(g).connect(master).connect(ac.destination);s.start();let c=0;
 (async()=>{for(let i=0;i<5&&!mus;i++)try{await music()}catch(e){await new Promise(ok=>setTimeout(ok,3000))}})();swell=k=>{if(c++%6||ac.state!='running')return;const t=ac.currentTime;g.gain.setTargetAtTime(.055+k*.30,t,.25);if(mus?.first!=null){mus.g.gain.setTargetAtTime(.44*(1-.35*k),t,t-mus.first<4?.35:.5);}f.frequency.setTargetAtTime(420+k*2600,t,.25)};$('#sound').classList.add('show');
 const raw=Uint8Array.from(atob('BRUSH64'),c=>c.charCodeAt(0)).buffer;ac.decodeAudioData(raw,buf=>{const q=ac.createBufferSource();q.buffer=buf;q.loop=true;q.loopStart=.06;q.loopEnd=buf.duration-.06;const v=ac.createGain();v.gain.value=0;q.connect(v).connect(master);q.start(0,.06);brushN={q,v}},()=>{})}
let brushN=null;const brush=k=>{if(brushN){const t=ac.currentTime;brushN.v.gain.setTargetAtTime(k?.10+.30*k:0,t,k?.07:.11);if(k)brushN.q.playbackRate.setTargetAtTime(.86+.22*k,t,.12)}};
function noise(list){if(!ac)return;const t=ac.currentTime;for(const [o,fr,v,dec,q=1.4] of list){const L=Math.round(dec*8),b=ac.createBuffer(1,L,ac.sampleRate),d=b.getChannelData(0);for(let i=0;i<L;i++)d[i]=(Math.random()*2-1)*Math.exp(-i/dec);const s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();s.buffer=b;f.type='bandpass';f.frequency.value=fr;f.Q.value=q;g.gain.value=v;s.connect(f).connect(g).connect(master);s.start(t+o)}}
$('#sound').onclick=e=>{if(!ac)return startSound();if(!woke||performance.now()-woke<700)return wake();muted=!muted;lit();master.gain.setTargetAtTime(muted?0:1,ac.currentTime,.15)};
document.addEventListener('visibilitychange',()=>{if(ac&&woke)document.hidden?ac.suspend():wake();last=0});
const buzz=p=>navigator.userActivation?.isActive&&navigator.vibrate?.(p);

/* ---------- letras hundidas en la arena ---------- */
function box(a,w,h,r){r=Math.max(1,Math.round(r));const o=new Float32Array(a.length),k=1/(2*r+1);
 for(let y=0;y<h;y++){let s=0,i=y*w;for(let x=-r;x<=r;x++)s+=a[i+Math.min(w-1,Math.max(0,x))];for(let x=0;x<w;x++){o[i+x]=s*k;s+=a[i+Math.min(w-1,x+r+1)]-a[i+Math.max(0,x-r)]}}
 const q=new Float32Array(a.length);for(let x=0;x<w;x++){let s=0;for(let y=-r;y<=r;y++)s+=o[Math.min(h-1,Math.max(0,y))*w+x];for(let y=0;y<h;y++){q[y*w+x]=s*k;s+=o[Math.min(h-1,y+r+1)*w+x]-o[Math.max(0,y-r)*w+x]}}return q}
/* el dibujo de todas las letras de la escena vive en una sola textura que la arena lee */
const LS=2,LW=390*LS,LH=780*LS,LB=new Uint8Array(LW*LH*2).fill(128),pulse={r:[0,0,0,0],k:1};let markL=[1e9,-1],ring=null;
function letters(){const g=ground.g;if(!dirtyL&&markL[1]<0)return;ground.bind('L');if(dirtyL)g.texImage2D(g.TEXTURE_2D,0,g.RG8,LW,LH,0,g.RG,g.UNSIGNED_BYTE,LB);else g.texSubImage2D(g.TEXTURE_2D,0,0,markL[0],LW,markL[1]-markL[0]+1,g.RG,g.UNSIGNED_BYTE,LB.subarray(markL[0]*LW*2,(markL[1]+1)*LW*2));dirtyL=false;markL=[1e9,-1]}
/* cada texto es una capa: donde dos se cruzan se suman, así ninguno recorta al vecino */
const LY=new Map;
function putL(id,x,y,w,h,A,B){const o=LY.get(id);LY.set(id,{x,y,w,h,A,B}); mixL(o?Math.min(x,o.x):x,o?Math.min(y,o.y):y,o?Math.max(x+w,o.x+o.w):x+w,o?Math.max(y+h,o.y+o.h):y+h)}
function mixL(x0,y0,x1,y1){x0=Math.max(0,x0);y0=Math.max(0,y0);x1=Math.min(LW,x1);y1=Math.min(LH,y1);const w=x1-x0,h=y1-y0;if(w<1||h<1)return;const A=new Float32Array(w*h),B=new Float32Array(w*h);
 for(const l of LY.values()){const a=Math.max(x0,l.x),b=Math.min(x1,l.x+l.w),c=Math.max(y0,l.y),d=Math.min(y1,l.y+l.h);for(let y=c;y<d;y++)for(let x=a,i=(y-y0)*w+a-x0,k=(y-l.y)*l.w+a-l.x;x<b;x++,i++,k++){A[i]+=l.A[k];B[i]+=l.B[k]}}
 for(let y=0;y<h;y++)for(let x=0,i=y*w,j=((y0+y)*LW+x0)*2;x<w;x++,i++,j+=2){LB[j]=clamp(A[i]*106+128,0,255);LB[j+1]=clamp(B[i]*106+128,0,255)}
 markL[0]=Math.min(markL[0],y0);markL[1]=Math.max(markL[1],y1-1);odd=0}
const cellsOf=(id,f)=>{const [x,y,w,h]=$(id).dataset.box.split(',').map(Number),ox=(WU-390)/2,oy=(HU-780)/2,a=gw/WU,b=gh/HU;for(let j=Math.max(0,Math.floor((y+oy)*b));j<Math.min(gh,(y+h+oy)*b);j++)for(let i=Math.max(0,Math.floor((x+ox)*a));i<Math.min(gw,(x+w+ox)*a);i++)f(j*gw+i)};
const fadeL=id=>{if(!ground.ok)return anim($(id),[{opacity:1},{opacity:0}],{duration:600});cellsOf(id,i=>capF[i]=0)},clearL=()=>{LY.clear();LB.fill(128);dirtyL=true;capF.fill(1);ring=null;pulse.r=[0,0,0,0]};
function etch(id,lines){const c=$(id),[bx,by,bw,bh]=c.dataset.box.split(',').map(Number),deep=ground.ok&&!SRC,S=deep?LS:U*Math.min(2,devicePixelRatio||1),w=Math.round(bw*S),h=Math.round(bh*S);
 if(deep)c.style.visibility='hidden';else Object.assign(c.style,{visibility:'',left:bx*U+'px',top:by*U+'px',width:bw*U+'px',height:bh*U+'px'});c.width=w;c.height=h;const x=c.getContext('2d',{willReadFrequently:true});x.textAlign='center';x.fillStyle=x.strokeStyle='#fff';x.lineJoin=x.lineCap='round';
 if(typeof lines=='function'){lines(x,S);lines=[]}else for(const [t,fs,y,X=bw/2,lw=0] of lines){x.font=`700 ${fs*S}px KalamSand`;const mt=x.measureText(t),ox=X*S-(mt.actualBoundingBoxRight-mt.actualBoundingBoxLeft)/2;x.fillText(t,ox,y*S);if(lw){x.lineWidth=lw*S;x.strokeText(t,ox,y*S)}}
 const q=Math.min(1,Math.max(.5,Math.max(0,...lines.map(l=>l[1]))/80+.10)),im=x.getImageData(0,0,w,h),m=new Float32Array(w*h),gr=new Float32Array(w*h);for(let i=0;i<m.length;i++){m[i]=im.data[i*4+3]/255;gr[i]=Math.random()-.5}
 const g1=box(gr,w,h,.8*S);for(let i=0;i<m.length;i++)m[i]=clamp(m[i]+(m[i]>.02?g1[i]*1.1:0));
 const a=box(box(m,w,h,1*S*q),w,h,.9*S*q),b=box(box(m,w,h,3.6*S*q),w,h,3.2*S*q),H=new Float32Array(w*h);
 for(let i=0;i<H.length;i++)H[i]=-a[i]+Math.max(0,b[i]-a[i]*.9)*1.15+g1[i]*.22*Math.min(1,b[i]*3);
 for(let k=w*h/(S*S)/(q>.8?26:15);k>0;k--){const X=Math.random()*w|0,Y=Math.random()*h|0,i=Y*w+X,e=b[i]-a[i]*.9;if(e<.10||a[i]>.35||Math.random()>e*2.6)continue;const R=(.55+Math.random()*1.15)*S,z=.30+Math.random()*.45;for(let v=-Math.ceil(R);v<=R;v++)for(let u=-Math.ceil(R);u<=R;u++){const D=(u*u+v*v)/(R*R);if(D<1&&X+u>=0&&X+u<w&&Y+v>=0&&Y+v<h)H[i+v*w+u]+=z*(1-D)}}
 if(deep){const k=.62+q*.45;for(let i=0;i<H.length;i++)H[i]*=k;const B=box(box(H,w,h,3*S),w,h,2.4*S);return id=='#e-ring'?{w,h,H,B}:putL(id,bx*S,by*S,w,h,H,B)}
 const io=Math.round(3.4*S*q),jo=Math.round(4.2*S*q);
 for(let y=0;y<h;y++)for(let X=0;X<w;X++){const i=y*w+X,e=2,l=H[i-(X>=e?e:0)],r=H[i+(X<w-e?e:0)],u=H[y>=e?i-e*w:i],d=H[y<h-e?i+e*w:i];
  const g=((r-l)*.75+(d-u))*S*.40*(.5+q*.5),s=g*(g<0?1.15:.8)-a[i]*(.62-q*.30)-a[i]*(1-(X>=io&&y>=jo?a[i-jo*w-io]:0))*.30+g1[i]*a[i]*.62,j=i*4;
  if(s<0){im.data[j]=66;im.data[j+1]=46;im.data[j+2]=25;im.data[j+3]=Math.min(205,-s*265)}else{im.data[j]=255;im.data[j+1]=249;im.data[j+2]=236;im.data[j+3]=Math.min(180,s*225)}}
 x.putImageData(im,0,0)}
let shown={};
const RC=[195,225,113],spot=z=>{const a=z/60*2*Math.PI-Math.PI/2;return[RC[0]+Math.cos(a)*RC[2],RC[1]+Math.sin(a)*RC[2]]};
/* un reloj en la arena: sesenta hoyitos, uno por segundo; la concha salta de uno a otro y lo deja hundido */
const ringOf=deep=>etch('#e-ring',(x,S)=>{for(let i=0;i<60;i++){const [X,Y]=spot(i),b=i%5==0;x.globalAlpha=deep?1:.34;x.beginPath();x.arc((X-65)*S,(Y-102)*S,(b?3.5:2.5)*S*(deep?1:.92),0,7);x.fill()}});
function dial(z){if(!ground.ok)return;const c=dial.c||(dial.c=[ringOf(0),ringOf(1)]);ring={A:Float32Array.from(c[0].H),B:Float32Array.from(c[0].B),c:c[1]};for(let i=1;i<=z;i++)dent(i,true);putL('ring',130,204,c[0].w,c[0].h,ring.A,ring.B)}
function dent(i,q){if(!ring)return;const [X,Y]=spot(i),c=ring.c,x0=Math.round((X-6)*LS),y0=Math.round((Y-6)*LS),n=12*LS;for(let y=0;y<n;y++)for(let x=0;x<n;x++){const k=(y0+y-204)*c.w+x0+x-130;if(k>=0&&k<c.H.length){ring.A[k]=c.H[k];ring.B[k]=c.B[k]}}if(!q)mixL(x0,y0,x0+n,y0+n)}
/* salto con peso: se agacha, vuela en parábola, cae y se mece hasta quedarse quieta; al salir y al caer levanta un poco de arena */
function hop(z,force){const e=$('#pearl'),q=z=>{const [x,y]=spot(z);return[x-12.5,y-13]},[x1,y1]=q(z),r=z*6-90;e.style.transform=`translate(${x1*U}px,${y1*U}px) rotate(${r}deg)`;if(force||calm)return;const [x0,y0]=q(z-1),A=.13,L=.60,D=640,dirx=(x1-x0)/12,diry=(y1-y0)/12;
 e.animate(path(k=>{const a=k<A?Math.sin(Math.PI*k/A):0,u=clamp((k-A)/(L-A)),H=4*u*(1-u),c=k>L?(k-L)/(1-L):0,w=c?Math.exp(-4.2*c)*Math.sin(c*15)*7*(1-c):0,sq=a*.05+(c?Math.exp(-9*c)*.07:0),M=10*H;
  return{transform:`translate(${(x0+(x1-x0)*u)*U}px,${(y0+(y1-y0)*u-M+a*.8)*U}px) rotate(${r-6+6*u-a*5+9*Math.sin(Math.PI*u)+w}deg) scale(${1+.13*H+sq},${1+.13*H-sq})`,filter:`drop-shadow(${(1+5*H)*U}px ${(2+M*.95)*U}px ${(1.5+2.2*H)*U}px rgba(60,44,26,${.6-.26*H}))`}},40),{duration:D,easing:'linear'});
 const at=(z,n,f,v)=>{if(scene!=4||busy)return;const [X,Y]=spot(z),ox=(WU-390)/2,oy=(HU-780)/2;burst(n,i=>{const a=i/n*6.283+rnd(-.35,.35),s=rnd(v*.35,v);return{x:(X+ox+Math.cos(a)*5)*U,y:(Y+oy+4+Math.sin(a)*3.4)*U,z:0,vx:(Math.cos(a)*s+dirx*f)*U,vy:(Math.sin(a)*s*.75+diry*f)*U,vz:rnd(28,82)*U,f:2.4,l:rnd(.55,1.25),q:2,s:rnd(.5,1.25)*U,a:0,w:0,g:1,c:SANDC[Math.random()*5|0]}})};
 setTimeout(()=>at(z-1,4,-16,14),D*A);setTimeout(()=>{if(scene!=4||busy)return;if(z)dent(z);at(z,11,9,38)},D*L)}
/* al llegar la escena, cada texto se escribe en un cuadro distinto (bajo el agua) para no frenar el mar */
function tick(force){if(scene!==4)return;let lag=0;const ms=WEDDING-Date.now(),put=(id,v,l)=>{if(force||shown[id]!==v){shown[id]=v;if(force)setTimeout(()=>{if(scene===4&&shown[id]===v)etch(id,l)},lag+=40);else etch(id,l);return true}},P=$('#pearl');
 if(ms<=0){const today=ms>-8*36e5;P.hidden=true;if(force)dial(60);put('#e-top','x',[['Llegó el día',33,31]]);put('#e-d','x',[[today?'¡Hoy!':'¡Sí!',74,84]]);for(const i of ['#e-dl','#e-h','#e-m','#e-s','#e-hl','#e-ml','#e-sl'])put(i,'x',[]);$('#live').textContent='Llegó el día de la boda';return}
 const s=Math.floor(ms/1000),d=Math.floor(s/86400),h=Math.floor(s/3600)%24,m=Math.floor(s/60)%60,z=s%60,e=59-z;P.hidden=!ground.ok;
 if(force){dial(e);hop(e,true)}else if(shown.e!==e){if(e==0)dial(0);hop(e)}shown.e=e;
 put('#e-top',d==1,[[d==1?'Falta':'Faltan',33,42]]);put('#e-d',d,[[String(d),d>99?92:122,104,95,1.6]]);put('#e-dl',d==1,[[d==1?'día':'días',33,30]]);
 const num=v=>[[String(v),50,47]],lab=v=>[[v,25,24]];put('#e-h',h,num(h));put('#e-hl',h==1,lab(h==1?'hora':'horas'));put('#e-m',m,num(m));put('#e-ml',1,lab('min'));
 // solo el número de los segundos se borra y se vuelve a escribir; su palabra queda quieta
 if(put('#e-s',z,num(z))){const [x,y,w,g]=$('#e-s').dataset.box.split(',').map(Number);pulse.r=[x,y,x+w,y+g-9];if(!force&&!calm)pulse.k=.22;if(!ground.ok&&!calm&&!force)$('#e-s').animate([{opacity:.35},{opacity:1}],{duration:320})}put('#e-sl',1,lab('seg'));
 const t=`Faltan ${d} días, ${h} horas y ${m} minutos para la boda`;if($('#live').textContent!==t)$('#live').textContent=t}
setInterval(tick,200);

/* ---------- gestos ---------- */
let ptr=null,lastRub=0;
addEventListener('pointerdown',e=>{if(SRC||e.target.closest('button,a,input'))return;ptr={id:e.pointerId,x:e.clientX,y:e.clientY,t:performance.now()};
 pokeL=null;const el=e.target.closest('#card,#photo,.sheet');if(!el&&poke(e,true)){ptr.k='poke'}else if(!busy&&inSea(e)){ptr.k='sea';rpLast=null;stir(e,1);burst(9,drop(e.clientX,e.clientY,0,0));noise([[0,900,.10,900,.7],[.03,2200,.05,700,.8]])}else if(scene==3&&cover&&!gust&&inCover(e)){ptr.k='rub';rub(e.clientX,e.clientY)}else if(el){ptr.k='tilt';aim(e)}});
const inCover=e=>{const x=e.clientX/U-CB[0],y=e.clientY/U-CB[1];return x>0&&y>0&&x<CB[2]&&y<CB[3]};
const aim=e=>{tl.tx=clamp((e.clientX-VW/2)/(170*U),-1,1);tl.ty=clamp((e.clientY-VH/2)/(280*U),-1,1)};
function rub(x,y){const dx=x-ptr.x,dy=y-ptr.y,L=Math.hypot(dx,dy),n=Math.max(1,Math.ceil(L/(9*U)));for(let i=1;i<=n;i++)dab((ptr.x+dx*i/n)/U,(ptr.y+dy*i/n)/U);
 const now=performance.now(),dt=Math.max(8,now-ptr.t)/1000;lastRubT=seaT;if(L>2)burst(6,grain(x,y,clamp(dx/dt,-700*U,700*U),clamp(dy/dt,-700*U,700*U)));if(L>1){lastRub=now;brush(clamp(L/dt/(900*U)))}ptr.x=x;ptr.y=y;ptr.t=now}
addEventListener('pointermove',e=>{if(!SRC&&(!ptr||ptr.k=='poke'))poke(e);if(!ptr){if(e.pointerType==='mouse'&&!busy&&inSea(e))stir(e,.45);if(e.pointerType==='mouse'&&scene>1){if(e.target.closest?.('#card,#photo,.sheet')&&!cover)aim(e);else tl.tx=tl.ty=0}return}if(e.pointerId!==ptr.id)return;
 const ev=e.getCoalescedEvents?.()||[],L=ev.length?ev:[e];if(ptr.k=='rub'){if(cover&&!gust){for(const q of L)rub(q.clientX,q.clientY);if(swept()>.72)wash()}}else if(ptr.k=='sea'){for(const q of L)if(inSea(q))stir(q,1)}else if(ptr.k=='tilt')aim(e)});
const lift=e=>{if(!ptr||e.pointerId!==ptr.id)return;const k=ptr.k;tl.tx=tl.ty=0;if(k=='rub'&&cover&&!gust&&swept()>.52)wash();ptr=null};
addEventListener('pointerup',lift);addEventListener('pointercancel',lift);
function wash(){if(gust||!cover||busy)return;gust={t:0,seed:Math.random()*90};fadeL('#e-sweep')}
$('#sweep').onclick=wash;
async function demo(){await wait(500);const r=[CB[0]+CB[2]*.63,CB[1]+CB[3]*.16];for(let i=0;i<=26&&scene==3&&!gust;i++){const k=i/26;const x=r[0]+Math.sin(k*3.1)*58-k*28,y=r[1]+k*66;dab(x,y,27);if(i%3==0)burst(2,grain(x*U,y*U,120*U,120*U));await wait(20)}}

/* ---------- escenas ---------- */
const HINT={1:()=>etch('#e-hint',[['Rompe el sello',45,54]]),3:()=>etch('#e-sweep',[['Frota la arena',42,58],['para descubrir la foto',27,98]]),5:()=>etch('#e-ask',done=='si'?[['¡Nos vemos allá!',43,46]]:done||!G||past()?[]:[[plural?'¿Nos acompañan?':'¿Nos acompañas?',43,52]])};
const show=n=>{if(!G)n=5;$$('.scene').forEach(s=>{s.classList.toggle('on',s.id==='s'+n);s.style.cssText=''});scene=n;envB=null;envWas=0;$$('.foot').forEach(f=>f.classList.remove('show'));tl.x=tl.y=tl.tx=tl.ty=tl.fx=tl.fy=tl.vx=tl.vy=0};
async function go(n){if(busy)return;busy=true;const old=$(`#s${scene} .drift`),k=f=>path(x=>{const [X,Y,r]=f(x);return{transform:`translate(${X*U}px,${Y*U}px) rotate(${r}deg)`}},60);
 if(old)anim(old,k(x=>{const e=sm(.25,1,x);return[5*e*Math.sin(x*4),16*e*e,-.9*e*e+.4*e*Math.sin(x*7)]}),{duration:1900,easing:'linear'});await surge(FULL(),2.9);sandClear();clearL();tune();old?.getAnimations().forEach(a=>a.cancel());cover=0;show(n);placeProps(n,true);if(n==1)resetEnv();seat(n,-1);
 if(n==3){$('#e-sweep').getAnimations().forEach(a=>a.cancel());$('#photo').classList.remove('walk');bury()}HINT[n]?.();if(n==4)tick(true);
 const d=$(`#s${n} .drift`);if(d&&n!=3){d.animate(k(x=>{const t=x*3.6,g=1-sm(.72,1,x);return[6*Math.exp(-1.2*t)*Math.sin(2.5*t+.6)*g,18*Math.exp(-1.4*t)*Math.cos(1.9*t)*g,1.1*Math.exp(-1.2*t)*Math.cos(2.1*t+.5)*g]}),{duration:calm?1:1500,easing:'linear'})}
 await wait(160);const p=surge(null,4.4);await wait(3100);if(n==3&&sea.ok)demo();else if(n==3){cover=0;$('#photo').classList.add('walk');$('#f3').classList.add('show')}else $('#f'+n)?.classList.add('show');busy=false;if(n==5)nudge();if(n==1)await p}
/* enlace eliminado o incompleto: solo la playa y una tarjeta que lo explica */
function closed(){document.body.classList.add('closed');show(5);cover=0;seat(5,900)}
function resetEnv(){for(const e of [...$('#s1').querySelectorAll('*'),$('#card'),$('.fall'),$('#sealB'),$('#sealB img')])e.getAnimations().forEach(a=>a.cancel());$('#flap').style.zIndex='';$('#seal').style.display='';$('#whole').style.visibility='';$('#sealT').style.visibility='hidden';$('#sealB').style.visibility='';$('#sealC').style.visibility='hidden';sandClear();envLow=()=>0;$('#env').classList.remove('press')}
/* curvas muestreadas: un solo movimiento continuo, sin costuras entre tramos */
const e5=x=>{x=clamp(x);return x*x*x*(x*(x*6-15)+10)},path=(f,n=48)=>Array.from({length:n+1},(_,i)=>f(i/n));
async function open(){if(busy||scene!==1)return;busy=true;startSound();$('#seal').style.display='none';
 // la tarjeta de la escena 2 se dibuja desde ya, invisible: al tomar el relevo no parpadea ni aparece un recuadro
 const S2=$('#s2');Object.assign(S2.style,{display:'block',visibility:'visible',opacity:.001,willChange:'opacity',pointerEvents:'none'});const u=v=>v*U+'px',L=$('#slot .letter'),flap=$('#flap'),env=$('#env'),T=$('#sealT'),B=$('#sealB'),F=$('.fall');
 env.classList.add('press');await wait(150);noise([[0,1700,.42,190],[.035,2700,.24,130],[.09,1200,.24,220],[.19,2300,.09,100]]);buzz([14,30,8]);
 $('#whole').style.visibility='hidden';T.style.visibility=B.style.visibility='visible';env.classList.remove('press');crumble();fadeL('#e-hint');
 anim(T,path(k=>{const e=1-Math.pow(1-k,3);return{transform:`translate(${u(-1.2*e)},${u(-3*e)}) rotate(${-2.8*e}deg)`}}),{duration:420,easing:'linear'});
 // la mitad de abajo se despega, resbala por el sobre, cae por su peso y se clava en la arena
 const T0=.12,TI=.66,TT=1.05,LX=16,LY=166,air=t=>clamp((t-T0)/(TI-T0)),hgt=x=>x<.32?sm(0,.32,x):1-Math.pow((x-.32)/.68,2);
 anim(B,path(k=>{const t=k*TT,c=1-Math.pow(1-clamp(t/.16),3),x=air(t),s=1-Math.exp(-Math.max(0,t-TI)/.032),g=x*(.10+.90*x);return{transform:`translate(${u(2*c+LX*x)},${u(4.5*c+LY*g+5*s)}) rotate(${4*c+47*Math.pow(x,1.25)+8*(1-Math.exp(-Math.max(0,t-TI)/.055))}deg) scale(${1+.13*hgt(x)-.015*s})`}},120),{duration:TT*1000,easing:'linear'});
 anim($('#sealB img'),path(k=>{const x=air(k*TT),z=x>=1?0:hgt(x);return{filter:`drop-shadow(${u(1.6+11*z)} ${u(2.8+17*z)} ${u(1.8+8*z)} rgba(${40-34*(1-x)|0},${30+10*(1-x)|0},${20+48*(1-x)|0},${.62-.28*z}))`}},36),{duration:TT*1000,easing:'linear'});
 const tB=performance.now();
 // al tocar la arena toma el relevo la simulación: hueco, montón y surco salen del choque, no de un dibujo
 setTimeout(()=>{noise([[0,150,.75,900,.7],[0,420,.30,700,.8],[.02,2600,.10,1500,.6],[.09,3400,.035,3800,.5]]);buzz(18);
  if(!calm)slideSeal(tB+TI*1000,195+2+LX,409+4.5+LY+5);const cx0=(190+(WU-390)/2)*U,cy0=(602+(HU-780)/2)*U;
  burst(64,i=>{const a=rnd(-.35,Math.PI+.35),v=rnd(20,150)*(i%5?1:1.5),r=rnd(18,38);return{x:cx0+Math.cos(a)*r*1.2*U,y:cy0+Math.sin(a)*r*.7*U,z:0,vx:(Math.cos(a)*v+10)*U,vy:Math.sin(a)*v*.8*U,vz:rnd(60,250)*U,f:.7,l:rnd(.9,2.2),q:1.6,s:rnd(.7,i%7?1.7:2.6)*U,a:0,w:0,g:1,c:SANDC[Math.random()*5|0]}})},calm?0:TI*1000);
 await wait(900);
 const FD=1250,ang=k=>180*e5(k)+3.2*Math.sin(Math.PI*clamp((k-.8)/.2))*(1-k)*2;noise([[.1,1900,.05,7000,.5]]);
 anim(flap,path(k=>({transform:`rotateX(${ang(k)}deg)`})),{duration:FD,easing:'linear'});anim($('.dim'),path(k=>({opacity:.55*sm(0,90,ang(k))})),{duration:FD,easing:'linear'});setTimeout(()=>flap.style.zIndex=1,calm?0:FD*.5);await wait(FD*.80);dvT=0;
 // el sobre se desliza hacia abajo y la carta se queda: una sola curva para todo
 const D=3500,out=(HU-780)/2+780-250+200,eY=k=>out*Math.pow(e5((k-.16)/.84),1.12),lY=k=>-100*e5(k/.80),t0=performance.now();homes(2).forEach(([x,y,a],i)=>Object.assign(PR[i],{hx:x,hy:y,ha:a}));envWas=0;envB=()=>522+eY(clamp((performance.now()-t0)/D));envLow=()=>((VH/U-780)/2+522+eY(clamp((performance.now()-t0)/D)))*U;noise([[0,2600,.05,12000,.4]]);
 anim(env,path(k=>({transform:`translateY(${u(eY(k))})`}),90),{duration:D,easing:'linear'});
 // el papel roza la arena: alisa lo que pisa, arrastra un poco y lo va soltando
 if(!calm)dragEnv(t0,D,eY);
 await anim(L,path(k=>({transform:`translateY(${u(lY(k)-eY(k))}) rotate(${-.7*Math.sin(Math.PI*e5(k/.9))}deg) scale(${.92+.08*e5((k-.28)/.70)})`}),90),{duration:D,easing:'linear'});
 S2.style.cssText='';B.style.visibility=$('#sealC').style.visibility='hidden';show(2);crumbs=[];seat(2,150);$('#f2').classList.add('show');busy=false}
$('#seal').onpointerdown=()=>!busy&&$('#env').classList.add('press');for(const e of ['pointercancel','pointerleave'])$('#seal').addEventListener(e,()=>!busy&&$('#env').classList.remove('press'));
addEventListener('pointerdown',e=>{const b=e.target.closest?.('.btn,.b');if(!b||b.disabled||calm||b.closest('dialog'))return;const r=b.getBoundingClientRect();if(!SRC)noise([[0,520,.10,500,.8],[.01,2800,.03,900,.6]]);buzz(6);burst(26,i=>{const a=i/26*6.283+rnd(-.1,.1),c=Math.cos(a),q=Math.sin(a);return{x:r.left+r.width/2+Math.sign(c)*Math.pow(Math.abs(c),.45)*r.width*.5,y:r.top+r.height/2+q*r.height*.5,z:0,vx:c*rnd(14,60)*U,vy:q*rnd(14,60)*U,vz:rnd(40,130)*U,f:2.4,l:rnd(.4,.9),q:2,s:rnd(.7,1.8)*U,a:0,w:0,g:1,c:SANDC[Math.random()*5|0]}})});
$('#seal').onclick=open;$$('[data-next]').forEach(b=>b.onclick=()=>go(+b.dataset.next));

/* ---------- confirmación ---------- */
const fit=(el,size,max,min)=>{const c=document.createElement('canvas').getContext('2d');c.font='100px Ephesis';const w=c.measureText(el.textContent).width/100;el.style.fontSize=`calc(var(--u)*${Math.max(min,Math.min(size,max/Math.max(1,w)))})`};
function dress(){plural=!!G&&G.seats>1;
$('#vow').innerHTML=plural?'queremos celebrar con ustedes<br>el comienzo de nuestra vida juntos':'queremos celebrar contigo<br>el comienzo de nuestra vida juntos';
const L=$('#slot .letter');if(L)L.querySelector('.vow').innerHTML=$('#vow').innerHTML;setup();if(G)fit($('#guest'),47,275,30)}
const phone=matchMedia('(pointer:coarse)').matches,wa=(a,lines)=>a.href=(phone?`https://wa.me/${PHONE}?text=`:`https://web.whatsapp.com/send?phone=${PHONE}&text=`)+encodeURIComponent(lines.join('\n'));
function people(){const n=coming.filter(Boolean).length,t=G.seats,y=$('#yes');
 $('#count').textContent=t==1?'':n==t?`Asistirán los ${t}`:n?`${n==1?'Asistirá':'Asistirán'} ${n} de ${t}`:'Marquen al menos una concha';y.disabled=!n}
const past=()=>Date.now()>WEDDING+8*36e5;
function door(){const b=$('#f4 [data-next]');b.textContent=done?'Ver mi respuesta':'Confirmar asistencia';b.hidden=past()&&!done}
function setup(){door();const late=!!G&&!done&&past();$('#p1').hidden=!G||!!done||late;$('#p0').hidden=!!G&&!late;$('#need').hidden=late;if(late){$('#p2').hidden=true;$('#f5').hidden=false;$('#no-t').textContent='¡Ya nos casamos!';$('#ask').textContent=`Gracias por ser parte de nuestra historia, ${G.name}.`;return}$('#p2').hidden=!G||!done;$('#f5').hidden=!!done;if(!G){if(dead||inv?.bad){$('#no-t').textContent=dead?'Este enlace ya no es válido':'Este enlace llegó incompleto';$('#ask').textContent=dead?'Si crees que es un error, escríbenos y lo revisamos.':'Ábrelo de nuevo desde el mensaje que te enviamos, o escríbenos y te lo mandamos otra vez.';$('#need').textContent='Escribir a los novios'}
  wa($('#need'),['¡Hola, Vladimir y Angie!',dead?'El enlace de mi invitación ya no es válido. ¿Me ayudan?':'Recibí su invitación y necesito mi enlace personal para confirmar asistencia.']);return}
 if(done)return thanks();
 const t=G.seats,w=$('#shells'),src=$('.prop').src;coming=Array(t).fill(true);w.className='shells '+(t<=3?'few':t<=8?'':'many');
 w.replaceChildren(...coming.map((_,i)=>{const b=document.createElement('button'),m=new Image;b.setAttribute('aria-pressed','true');b.setAttribute('aria-label','Persona '+(i+1));m.src=src;m.alt='';m.style.rotate=(h2(i,3)*50-25)+'deg';b.append(m);
  b.onclick=()=>{if(t==1||sending)return;coming[i]=!coming[i];b.setAttribute('aria-pressed',coming[i]);noise([[0,coming[i]?1900:1200,.16,150,2.5]]);buzz(8);people()};return b}));
 $('#guest').textContent=G.name;$('#valid').textContent=t==1?'':'Marquen quiénes vienen';$('#valid').hidden=$('#count').hidden=t==1;
 $('#no').textContent=plural?'No podremos asistir':'No podré asistir';people()}
/* al llegar, las conchas se mueven una tras otra: se pueden tocar */
function nudge(){if(!calm&&G&&!done&&G.seats>1)$$('#shells img').forEach((m,i)=>m.animate(path(k=>({transform:`rotate(${9*Math.sin(k*13)*Math.pow(1-k,1.6)}deg)`}),30),{duration:900,delay:900+i*90}))}
/* la respuesta va directo a la lista de los novios; después solo queda dar las gracias */
let sending=false;
async function answer(yes){const n=yes?coming.filter(Boolean).length:0,b=$(yes?'#yes':'#no'),t=b.textContent;if(sending||yes&&!n)return;sending=true;asked++;b.textContent='Enviando…';$('#yes').disabled=$('#no').disabled=true;$('#fail').hidden=true;let r;
 try{r=await api({a:'resp',id:G.hash,n},25000)}catch(e){$('#fail').hidden=false}sending=false;b.textContent=t;$('#no').disabled=false;people();if(!r)return;if(r.gone){remember(null);dead=true;G=null;return setup()}
 done=r.status;remember(done);buzz(12);thanks();fadeL('#e-ask');$('#f5').classList.remove('show');setTimeout(()=>{if(done)$('#f5').hidden=true},700);setTimeout(()=>{if(done&&scene==5&&!busy){HINT[5]();cellsOf('#e-ask',i=>capF[i]=1)}},1500);turn('#p1','#p2')}
$('#yes').onclick=()=>answer(true);$('#no').onclick=()=>answer(false);
function thanks(){setTimeout(door);const y=done=='si';$('#sum').textContent=y?'¡Gracias!':'Gracias por avisarnos';fit($('#sum'),y?66:47,275,30);$('#when').hidden=!y;$('#how').textContent=y?`${plural?'Su':'Tu'} asistencia queda confirmada.`:plural?'Los vamos a extrañar.':'Te vamos a extrañar.'}
async function turn(a,b){const A=$(a),B=$(b);await anim(A,[{opacity:1,transform:'none'},{opacity:0,transform:`translateY(${-8*U}px)`}],{duration:220});A.hidden=true;B.hidden=false;A.getAnimations().forEach(x=>x.cancel());B.animate([{opacity:0,transform:`translateY(${10*U}px)`},{opacity:1,transform:'none'}],{duration:calm?1:420,easing:'cubic-bezier(.2,.8,.3,1)'})}

let rz,lw=0;addEventListener('resize',()=>{clearTimeout(rz);rz=setTimeout(()=>{lw=innerWidth;measure();sizeSea();if(SRC)return nvDraw?.();HINT[scene]?.();if(scene==4)tick(true);placeProps(scene);for(const p of PR){Object.assign(p,{x:p.hx,y:p.hy,a:p.ha});drawProp(p)}if(scene==3&&cover)bury();settle(scene)},180)});
/* si se abre otro enlace en la misma pestaña, la invitación cambia de familia sin recargar */
addEventListener('hashchange',()=>{if(SRC)return;const v=decodeInvite(location.hash);if(!v||document.body.classList.contains('closed'))return location.reload();inv=v;G=v.bad?null:v;dead=false;asked++;done=recall();dress();HINT[5]();if(!G)closed();else{sync();if(done&&scene==1)go(5)}});
addEventListener('visibilitychange',()=>{if(!SRC&&!document.hidden)sync()});
const ROLE='invitacion',SRC=ROLE=='panel';
const FOAMS=['FOAMIMG','GRAINIMG'];
/* el panel vive en la misma playa */
async function shore(){scene=6;measure();const P=$('#novios'),head=$('#n-head');nvDraw=()=>{P.style.setProperty('--pu',U+'px');etch('#e-nov',[['Nuestros invitados',36,46]])};
 addEventListener('scroll',()=>head.style.opacity=clamp(1.15-scrollY/(110*U)),{passive:true});const F=new Image,Gr=new Image;F.src=FOAMS[0];Gr.src=FOAMS[1];P.style.setProperty('--shell',`url(${$('.prop').src})`);P.style.setProperty('--pu',U+'px');
 await Promise.all([...[F,Gr,$('#beach')].map(i=>i.decode().catch(()=>{})),document.fonts.load('700 30px KalamSand','Nuestros')]);nvDraw();const im={S:$('#beach'),F,G:Gr};sizeSea();gl=ground.init(im);if(!gl)$('#ground').hidden=true;sea.init(im);lo=66;am=34;sizeSea();base.fill(rest(0));
 // al abrir el panel el mar se retira y deja la lista a la vista; con cada respuesta nueva vuelve a subir un poco
 const cl=document.body.classList;if(!calm&&sea.ok){cl.add('tide');base.fill(FULL());flood={up:true,to:FULL(),d:.01,t:9,ok:null}}requestAnimationFrame(frame);
 if(cl.contains('tide')){await wait(250);await surge(null,2.6);cl.remove('tide')}tide=async()=>{if(calm||flood||!sea.ok)return;cl.add('tide');await surge(HU*.42,1.1);await surge(null,2.4);cl.remove('tide')}}
(async()=>{if(SRC){shore().catch(()=>{});return panel()}sync();if(G)startSound();measure();lw=innerWidth;const c=$('#card').cloneNode(true);c.removeAttribute('id');c.querySelectorAll('[id]').forEach(e=>e.removeAttribute('id'));$('#slot').append(c);
 const F=new Image,Gr=new Image;F.src=FOAMS[0];Gr.src=FOAMS[1];await Promise.all([F,Gr,...document.images].map(i=>i.decode().catch(()=>{})));await Promise.all(['82px Ephesis','20px Bellefair','700 30px KalamSand',].map(x=>document.fonts.load(x,'Vladimir 78 días')));
 dress();sizeSea();const im={S:$('#beach'),F,G:Gr};gl=ground.init(im);if(!gl)$('#ground').hidden=true;sea.init(im);placeProps(scene,true);
 const no=!G;if(no)closed();else if(done){show(5);cover=0;HINT[5]()}else HINT[1]();placeProps(scene,true);lifeF.fill(0);bareF.fill(1);base.fill(FULL());flood={up:true,to:FULL(),d:.01,t:9,ok:null};if(!no)seat(scene,-1);requestAnimationFrame(frame);await wait(200);const p=surge(null,4.2);busy=false;setTimeout(()=>{if(dial.c||!ground.ok)return;const a=ringOf(0);setTimeout(()=>dial.c||(dial.c=[a,ringOf(1)]),400)},2500);if(dead&&!document.body.classList.contains('closed'))closed();else if(done&&scene==1)go(5);else if(!done&&scene==5&&G){HINT[5]();$('#f5').classList.add('show')}await p})();
