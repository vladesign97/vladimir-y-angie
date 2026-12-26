const WEDDING=Date.UTC(2027,2,13,22,30);               // 13 de marzo de 2027, 4:30 p. m. en Nicaragua (UTC-6)
const PHONE='50577128605';
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],wait=ms=>new Promise(r=>setTimeout(r,calm?0:ms));
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),sm=(a,b,x)=>{x=clamp((x-a)/(b-a));return x*x*(3-2*x)};
let U=1,VW=0,VH=0,scene=1,busy=true;
let nvDraw=null;const measure=()=>{VW=innerWidth;VH=innerHeight;U=SRC?Math.min(VW/390,1.25):$('.stage').offsetWidth/390};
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
precision highp float;out vec4 o;${NOISE}${SANDFN}uniform sampler2D M;uniform vec4 MR;
/* relieve: M.r = altura de la arena, M.g = cuánto se removió. La luz llega desde arriba a la izquierda */
float hh(vec2 p){return texture(M,(p-MR.xy)/MR.zw).r;}
void main(){vec2 p=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y)/K;vec3 c=sand(p);
 vec2 m=texture(M,(p-MR.xy)/MR.zw).rg;float gx=hh(p+vec2(1.1,0.))-hh(p-vec2(1.1,0.)),gy=hh(p+vec2(0.,1.1))-hh(p-vec2(0.,1.1));
 if(m.g+abs(m.r)+abs(gx)+abs(gy)>.012){float gr=smoothstep(0.,.7,m.g),mi=(n(p*1.25)-n(p*1.25+vec2(.75,1.)))*.62+(h(floor(p*1.6))-.5)*.30;
  float l=(gx*.75+gy)*.43+mi*gr*.55,sh=0.;for(int i=1;i<6;i++){float d=float(i)*1.7;sh=max(sh,hh(p-vec2(.6,.8)*d)-m.r-d*.62);}
  c*=1.-.13*smoothstep(0.,4.,-m.r)-.045*gr;c+=l<0.?max(l,-1.)*vec3(.40,.43,.46):min(l,.8)*vec3(.34,.32,.28);c*=1.-.30*smoothstep(0.,1.6,sh);}
 o=vec4(c,1.);}`;
const FS_SEA=`#version 300 es
precision highp float;out vec4 o;${NOISE}${SANDFN}uniform sampler2D E,C;uniform vec2 TL;uniform vec4 B;uniform vec2 BO;uniform vec4 SL,Q;uniform float V,WU,DV,RF,DL;uniform sampler2D D;uniform vec4 RP[10];
float ca(vec2 uv){vec2 p=mod(uv*6.2831,6.2831)-250.,i=p;float c=1.;for(int k=0;k<4;k++){float t=T*.45*(1.-3.5/float(k+1));i=p+vec2(cos(t-i.x)+sin(t+i.y),sin(t-i.y)+cos(t+i.x));c+=1./length(vec2(p.x/(sin(i.x+t)/.005),p.y/(cos(i.y+t)/.005)));}c=1.17-pow(c/4.,1.4);return pow(abs(c),8.);}
vec2 edge(float x){float f=clamp(x/WU,0.,1.)*255.;int i=int(f);return mix(texelFetch(E,ivec2(i,0),0).rg,texelFetch(E,ivec2(min(i+1,255),0),0).rg,smoothstep(0.,1.,fract(f)));}
float cov(vec2 q){vec2 a=smoothstep(vec2(0),vec2(.075),q)*smoothstep(vec2(0),vec2(.075),1.-q);return mix(1.,texture(C,q).r,a.x*a.y);}
float solid(float m,vec2 p){float g=(h(floor(p*1.9))-.5)*.34+(n(p*.5)-.5)*.30+(n(p*.13)-.5)*.22;return smoothstep(.44,.56,m+g*smoothstep(0.,.3,m)*smoothstep(1.,.7,m));}
void main(){vec2 p=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y)/K;vec4 u=vec4(0);
 vec2 q0=(p-B.xy)/B.zw;
 if(V>0.&&q0.x>0.&&q0.y>0.&&q0.x<1.&&q0.y<1.){float m=cov(q0),a=solid(m,p);vec2 e=2.6/B.zw;
  float gx=cov(q0+vec2(e.x,0))-cov(q0-vec2(e.x,0)),gy=cov(q0+vec2(0,e.y))-cov(q0-vec2(0,e.y));
  float rim=smoothstep(1.,.62,m),l=(gx*.75+gy)*1.5*(.75+.5*n(p*.8));vec3 c=sand(p);
  vec2 md=(q0-.5)*2.;float mo=smoothstep(1.,.55,length(md*vec2(1.,.98)));c*=1.+mo*.045*(-md.x*.6-md.y);
  c+=l>0.?l*vec3(.30,.28,.24):l*vec3(.42,.44,.46);c*=1.+rim*.05;
  float sh=solid(cov(q0-vec2(3.2,5.)/B.zw),p-vec2(3.2,5.))*.42+cov(q0-vec2(7.,11.)/B.zw)*.16;
  u=vec4(c*a,a);u=mix(vec4(vec3(.17,.12,.07)*sh,sh),u,a);u*=V;}
 vec2 ev=edge(p.x);float en=ev.y,d=ev.x+3.*(n(vec2(p.x*.11,T*.5))-.5)-p.y;
 vec2 vk=K/R,sp=p;float lf=0.;
 if(dot(TL,TL)>1e-7){vec2 o=R*.5/K,z=p-o;float sx=sin(TL.x),cx=cos(TL.x),sy=sin(TL.y),cy=cos(TL.y),P=1./900.;
  float A=cy-z.x*sy*cx*P,Bb=z.x*sx*P,Cc=sy*sx-z.y*sy*cx*P,Dd=cx+z.y*sx*P,de=A*Dd-Bb*Cc;vec2 s=vec2(z.x*Dd-Bb*z.y,A*z.y-Cc*z.x)/de;lf=(s.y*sx-s.x*sy*cx)/14.;sp=s+o;}
 vec2 vq=sp*vk;float on=smoothstep(.35,.65,texture(D,vq).g);
 if(DV>.01&&u.a<.99&&d<50.){bool top=on>.5;vec2 z=((top?sp:p)-Q.xy)/Q.zw;vec4 ww=smoothstep(vec4(.35),vec4(.92),vec4(-z.x,z.x,-z.y,z.y));float sl=dot(ww,SL)/34.;
  vec2 P=top?sp+vec2(SL.x*ww.x-SL.y*ww.y,SL.z*ww.z-SL.w*ww.w):p,pk=P*vk;vec4 dm=texture(D,pk);float og=top?1.:0.;
  if(dm.r+og*dm.b>.004){float dry=DV*(1.-smoothstep(0.,40.,d)),hk=top?1.-.5*min(sl,1.):1.+.22*min(sl,1.),m=dm.r*dry*hk,a=solid(m,P);vec2 e=2.2*vk;
  float gx=texture(D,pk+vec2(e.x,0)).r-texture(D,pk-vec2(e.x,0)).r,gy=texture(D,pk+vec2(0,e.y)).r-texture(D,pk-vec2(0,e.y)).r,l=(gx*.75+gy)*dry*hk*(.7+.6*n(P*.8));
  vec3 c=sand(P);l*=mix(smoothstep(.45,.85,m),1.,og);c+=l>0.?l*vec3(.34,.31,.26):l*vec3(.42,.44,.46)*mix(.38,1.,og);
  float sh=og*(solid(texture(D,pk-vec2(2.4,3.8)*vk).r*dry*hk,P-vec2(2.4,3.8))*.27+smoothstep(.12,.8,texture(D,pk-vec2(5.,8.)*vk).r*dry*hk)*.16);
  vec4 w=vec4(vec3(.17,.12,.07)*sh,sh);
  vec2 gc=floor(P/4.6),gp=(gc+.2+.6*vec2(h(gc),h(gc+17.)))*4.6;float gr=mix(.38,.95,h(gc+31.)),lo=step(1.-dm.b*dry*.42*(1.-.8*min(sl,1.)),h(gc+53.))*og;
  float gs=lo*smoothstep(gr+.7,gr-.2,length(P-gp-vec2(.7,1.1)))*.42,ga=lo*smoothstep(gr+.3,gr-.3,length(P-gp));
  w=mix(w,vec4(vec3(.17,.12,.07),1.),gs*(1.-w.a));vec3 gcol=mix(vec3(.62,.50,.36),vec3(.95,.88,.76),h(gc+71.))*(1.12-.35*smoothstep(-gr,gr,P.y-gp.y+P.x-gp.x));
  w=mix(w,vec4(gcol,1.),ga);w=mix(w,vec4(c,1.),a);u+=w*(1.-u.a);}}
 if(DV>.01&&lf>.02&&on<.99&&d<0.){float up=lf*DV;vec2 of=vec2(2.,3.5)+vec2(10.,16.)*up;float g=0.;for(int i=0;i<8;i++){float t=float(i)*.7854;g+=texture(D,vq-(of+vec2(cos(t),sin(t))*(2.+10.*up)*(i%2==0?1.:.5))*vk).g;}g/=8.;float k=g*(1.-on)*min(.55*up,.34);u=vec4(u.rgb*(1.-k)+vec3(.15,.10,.06)*k,u.a*(1.-k)+k);}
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
  cv.addEventListener('webglcontextlost',e=>{e.preventDefault();this.ok=false});cv.addEventListener('webglcontextrestored',()=>this.init(this.imgs));}
 init(imgs){this.imgs=imgs;const g=this.g=this.cv.getContext('webgl2',{alpha:this.alpha,premultipliedAlpha:true,antialias:false,powerPreference:'high-performance'});if(!g)return false;
  const sh=(t,s)=>{const x=g.createShader(t);g.shaderSource(x,s);g.compileShader(x);if(!g.getShaderParameter(x,g.COMPILE_STATUS))console.error(g.getShaderInfoLog(x));return x};
  const p=g.createProgram();g.attachShader(p,sh(g.VERTEX_SHADER,VS));g.attachShader(p,sh(g.FRAGMENT_SHADER,this.fs));g.linkProgram(p);if(!g.getProgramParameter(p,g.LINK_STATUS))return false;g.useProgram(p);
  g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);const l=g.getAttribLocation(p,'a');g.enableVertexAttribArray(l);g.vertexAttribPointer(l,2,g.FLOAT,false,0,0);
  this.u={};this.unit={};this.p=p;g.pixelStorei(g.UNPACK_ALIGNMENT,1);let i=0;
  for(const k of ['S','W','F','G','M','E','C','D']){const loc=g.getUniformLocation(p,k);if(!loc)continue;this.unit[k]=i;g.uniform1i(loc,i);g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,g.createTexture());
   const near=k==='E',rep=k==='F'||k==='S'?g.MIRRORED_REPEAT:k==='G'?g.REPEAT:g.CLAMP_TO_EDGE,mip=k==='S'||k==='F'||k==='G';g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_S,rep);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_T,k==='S'||k==='G'?rep:g.CLAMP_TO_EDGE);
   if(mip){g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,imgs[k]);g.generateMipmap(g.TEXTURE_2D)}
   g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,near?g.NEAREST:mip?g.LINEAR_MIPMAP_LINEAR:g.LINEAR);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MAG_FILTER,near?g.NEAREST:g.LINEAR);i++}
  this.ok=true;this.size();dirtyM=dirtyC=dirtyD=true;return true}
 uni(k,...v){if(!(k in this.u))this.u[k]=this.g.getUniformLocation(this.p,k);const l=this.u[k];if(l)this.g['uniform'+v.length+'f'](l,...v)}
 bind(k){this.g.activeTexture(this.g.TEXTURE0+this.unit[k])}
 size(){if(!this.g)return;const d=res(this===ground?5.6e6:3.4e6);this.cv.width=Math.round(VW*d);this.cv.height=Math.round(VH*d);this.g.viewport(0,0,this.cv.width,this.cv.height)}
 draw(t){const g=this.g,w=VW/U,k=Math.max(1,VH/U/693);this.uni('R',this.cv.width,this.cv.height);this.uni('K',this.cv.width/VW*U);this.uni('T',t%900);
  this.g.uniform4f(this.u.CV4||(this.u.CV4=g.getUniformLocation(this.p,'CV')),0,0,w>520?1:1/Math.max(k,w/390),w>520?1:0);
  if('W' in this.unit){this.bind('W');g.texImage2D(g.TEXTURE_2D,0,g.RG8,gw,gh,0,g.RG,g.UNSIGNED_BYTE,wetB)}
  if('M' in this.unit)this.uni('MR',sx0,0,sw,sh);
  g.drawArrays(g.TRIANGLES,0,3)}}
let dirtyM=true,dirtyC=true,dirtyD=true;
const ground=new Layer($('#ground'),FS_GROUND,false),sea=new Layer($('#sea'),FS_SEA,true);
let gl=false;
/* rejilla de humedad: cada celda recuerda cuándo la mojó el agua y se seca a su ritmo */
let gw=1,gh=1,wetF=new Float32Array(1),foamF=new Float32Array(1),rate=new Float32Array(1),wetB=new Uint8Array(2),WU=390,HU=780;
const push=new Float32Array(256);let foamK=new Float32Array(1),lo=60,am=100,bore=[0,0];const N=256,EV=new Float32Array(N*2),energy=new Float32Array(N),edge=new Float32Array(N),base=new Float32Array(N),from=new Float32Array(N),lag=new Float32Array(N),vel=new Float32Array(N);let lagM=.3;
function sizeSea(){WU=VW/U;HU=VH/U;ground.size();sea.size();
 gw=Math.round(clamp(WU/5,40,200));gh=Math.round(clamp(HU/5,60,180));wetF=new Float32Array(gw*gh);foamF=new Float32Array(gw*gh);rate=new Float32Array(gw*gh);foamK=new Float32Array(gw*gh);wetB=new Uint8Array(gw*gh*2);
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
 if(alive)erode(dt);
 const cy=HU/gh,df=Math.min(.45,dt*.5);
 for(let x=0;x<gw;x++){const e=edge[Math.round(x/(gw-1)*(N-1))];for(let y=0;y<gh;y++){const i=y*gw+x,D=e-(y+.5)*cy;
  if(D>0){wetF[i]=1;foamF[i]=Math.max(foamF[i],D<90?1:.45)}else{let w=wetF[i];const l=x?wetF[i-1]:w,R=x<gw-1?wetF[i+1]:w,u=y?wetF[i-gw]:w,e=y<gh-1?wetF[i+gw]:w;w+=((l+R+u+e)/4-w)*df;wetF[i]=Math.max(0,w-dt*(.030+.05*w*w)*rate[i]);foamF[i]*=Math.exp(-dt/foamK[i])}
  wetB[i*2]=wetF[i]*255;wetB[i*2+1]=foamF[i]*255}}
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
function dab(x,y,r=46){const s=cm.width/CB[2],X=(x-CB[0])*s,Y=(y-CB[1])*s,R=r*s*(.92+Math.random()*.16),g=cx.createRadialGradient(X,Y,R*.1,X,Y,R);g.addColorStop(0,'rgba(0,0,0,.62)');g.addColorStop(.55,'rgba(0,0,0,.5)');g.addColorStop(1,'rgba(0,0,0,0)');
 cx.globalCompositeOperation='source-atop';cx.fillStyle=g;cx.fillRect(X-R,Y-R,2*R,2*R);for(const c of cells)if(!c.on&&Math.hypot(c.x-x,c.y-y)<r*.8)c.on=true;dirtyC=true}
const swept=()=>cells.filter(c=>c.on).length/cells.length;
/* al final la arena que queda se va como soplada desde el dedo */
let gust=null;
function blow(dt){gust.t+=dt;const s=cm.width/CB[2],k=clamp(gust.t/1.25),R=(30+(1-Math.pow(1-k,1.7))*620)*s,X=(gust.x-CB[0])*s,Y=(gust.y-CB[1])*s,g=cx.createRadialGradient(X,Y,Math.max(0,R-130*s),X,Y,R),a=1-Math.exp(-dt*7);
 g.addColorStop(0,`rgba(0,0,0,${a})`);g.addColorStop(1,'rgba(0,0,0,0)');cx.globalCompositeOperation='source-atop';cx.fillStyle=g;cx.fillRect(0,0,cm.width,cm.height);dirtyC=true;
 for(const c of cells){const D=Math.hypot(c.x-gust.x,c.y-gust.y);if(!c.on&&D*s<R-60*s){c.on=true;const f=70*U/Math.max(1,D);burst(2,grain(c.x*U,c.y*U,(c.x-gust.x)*f*2.2,(c.y-gust.y)*f*2.2))}}
 if(gust.t>.75)cover=1-sm(.75,1.4,gust.t);if(gust.t>1.4){cover=0;gust=null;$('#f3').classList.add('show')}}

/* arena acumulada contra lo que descansa en la playa: rojo = altura, verde = objeto, azul = granos sueltos */
const dk=document.createElement('canvas'),dx=dk.getContext('2d');let dv=0,dvT=0,rf=0;
const REST={1:[[21,250,348,272,0,0,4]],2:[[33,196,324,444,.8,.24,23]],3:[[47,158,296,456,-3,.3,3]],4:[[27,451,336,193,-.9,.24,23]],5:[[27,198,336,466,.7,.24,23]]};
/* cuánta arena hay en cada punto de un borde */
const heapAt=(i,L,k,seed,n)=>k*(sm(.22,.85,vn(i*.017+seed,n*3.7))*.85+.06+Math.pow(Math.abs(i/L-.5)*2,9)*.45),SIDES=(n,top)=>[[n==1?.62:.40,n*17+4],[n==1?.5:.44,n*23+9],[top*.9,n*31+2],[1,n*11]];
function settle(n){const s=Math.min(1,1100/WU);dk.width=Math.round(WU*s);dk.height=Math.round(HU*s);const ox=(WU-390)/2,oy=(HU-780)/2;dx.globalCompositeOperation='source-over';dx.fillStyle='#000';dx.fillRect(0,0,dk.width,dk.height);dx.globalCompositeOperation='lighter';
 const blob=(x,y,R,c,a)=>{const g=dx.createRadialGradient(x,y,0,x,y,R);g.addColorStop(0,`rgba(${c},${a})`);g.addColorStop(.5,`rgba(${c},${a*.52})`);g.addColorStop(1,`rgba(${c},0)`);dx.fillStyle=g;dx.fillRect(x-R,y-R,2*R,2*R)};
 for(const [x,y,w,h,rot,top,rad] of REST[n]){const K=SIDES(n,top);dx.setTransform(s,0,0,s,ox*s,oy*s);dx.translate(x+w/2,y+h/2);dx.rotate(rot*Math.PI/180);dx.fillStyle='#0f0';dx.beginPath();dx.moveTo(0,-h/2);dx.arcTo(w/2,-h/2,w/2,h/2,rad);dx.arcTo(w/2,h/2,-w/2,h/2,rad);dx.arcTo(-w/2,h/2,-w/2,-h/2,rad);dx.arcTo(-w/2,-h/2,0,-h/2,rad);dx.fill();
  const side=(L,at,k,seed)=>{for(let i=0;i<=L;i+=3){const A=heapAt(i,L,k,seed,n);if(A<.13)continue;const [X,Y,nx,ny]=at(i),R=9+A*21,o=R*(.46-.34*A);blob(X+nx*o,Y+ny*o,R,'255,0,0',.10+.12*A);blob(X-nx*R*.3,Y-ny*R*.3,R*1.9,'0,0,255',n==1?.013:.009)}};
  side(w,i=>[i-w/2,h/2,0,1],...K[3]);side(h,i=>[-w/2,i-h/2,-1,0],...K[0]);side(h,i=>[w/2,i-h/2,1,0],...K[1]);if(top)side(w,i=>[i-w/2,-h/2,0,-1],...K[2])}
 if(n==1)for(const p of $$('#s1 .prop')){const b=p.getBoundingClientRect(),X=(b.left+b.width/2)/U,Y=(b.top+b.height/2)/U,a=b.width/U*.36,c=b.height/U*.36;dx.setTransform(s,0,0,s,0,0);dx.fillStyle='#0f0';dx.beginPath();dx.ellipse(X,Y,a*1.25,c*1.25,0,0,7);dx.fill();
  for(let k=0;k<26;k++){const t=(-.12+1.05*k/25)*Math.PI,R=5+4.5*vn(k*.3,X)+a*.10;blob(X+Math.cos(t)*(a+R*.62),Y+Math.sin(t)*(c+R*.62),R,'255,0,0',.24);blob(X+Math.cos(t)*a*.8,Y+Math.sin(t)*c*.8,R*1.8,'0,0,255',.03)}}
 dx.setTransform(1,0,0,1,0,0);dirtyD=true}
const seat=(n,ms)=>{dv=dvT=0;SL.fill(0);SV.fill(0);settle(n);setTimeout(()=>{if(scene==n)dvT=1},calm?0:ms)};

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
 for(const p of ps){p.vx*=Math.exp(-dt*p.f);p.vy*=Math.exp(-dt*p.f);p.vz-=1500*U*dt;p.z+=p.vz*dt;if(p.z<0){if(p.g&&!p.z0){p.z0=1;speck(p.x/U,p.y/U,p.s/U)}p.z=0;p.vz=0;p.vx*=.22;p.vy*=.22}p.x+=p.vx*dt;p.y+=p.vy*dt;p.a+=p.w*dt*(p.z>1?1:0);
  const o=clamp(p.l*(p.q||3)),s=p.s*fxd,X=p.x*fxd,Y=p.y*fxd,Z=p.z*fxd;const shp=()=>{fc.beginPath();if(p.k){fc.moveTo(-s*.6,-s*.3);fc.lineTo(s*.2,-s*.6);fc.lineTo(s*.6,s*.2);fc.lineTo(-s*.1,s*.55)}else fc.arc(0,0,s/2,0,7);fc.fill()};fc.globalAlpha=o*.32/(1+Z*.012);fc.fillStyle='#2e2a26';fc.save();fc.translate(X+Z*.3+fxd*.8,Y+Z*.18+fxd*1.2);fc.rotate(p.a);shp();fc.restore();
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
const grain=(x,y,vx,vy)=>()=>({x:x+rnd(-22,22)*U,y:y+rnd(-22,22)*U,z:0,vx:vx*rnd(.2,.75)+rnd(-60,60)*U,vy:vy*rnd(.2,.75)+rnd(-60,60)*U,vz:rnd(40,190)*U,f:3.2,l:rnd(.35,.8),s:rnd(1,2.4)*U,a:0,w:0,g:1,c:SANDC[Math.random()*5|0]});

/* inclinación con el dedo */
const tl={x:0,y:0,tx:0,ty:0,fx:0,fy:0,vx:0,vy:0};
function tilt(dt){const e=$(`#s${scene} .tilt`);if(!e||calm)return;const f=1-Math.exp(-dt*10),n=Math.ceil(dt/.012),q=dt/n;for(const a of ['x','y']){const v='v'+a;tl['f'+a]+=(tl['t'+a]-tl['f'+a])*f;for(let i=0;i<n;i++){tl[v]+=((tl['f'+a]-tl[a])*62-tl[v]*12.4)*q;tl[a]+=tl[v]*q}}
 shed(dt);if(Math.abs(tl.x)+Math.abs(tl.y)+Math.abs(tl.vx)+Math.abs(tl.vy)<.002){if(e.style.transform)e.style.transform='';return}
 e.style.transform=`perspective(${900*U}px) rotateX(${tl.y*-3.4}deg) rotateY(${tl.x*4}deg)`;if(scene==3)$('#photo').style.setProperty('--g',tl.x.toFixed(3))}
/* la arena de encima resbala hacia el borde cuando la tarjeta se inclina, cae por el costado y se queda en el suelo.
   SL = cuánto resbaló en cada borde (izquierda, derecha, arriba, abajo); SV = su velocidad */
const SL=[0,0,0,0],SV=[0,0,0,0],due=[0,0,0,0];
function shed(dt){const r=REST[scene]?.[0];if(!r||dvT<1||cover||busy)return;const [x,y,w,h,rot,top]=r,a=w/2*.0698*tl.x,b=h/2*.0593*tl.y,Z=[a,-a,b,-b],K=SIDES(scene,top),ox=(WU-390)/2,oy=(HU-780)/2,ca=Math.cos(rot*Math.PI/180),sa=Math.sin(rot*Math.PI/180);
 for(let i=0;i<4;i++){const z=Z[i],go=Math.max(0,(z>0?z:-z*.55)-1.6)*20;SV[i]+=(go-SV[i]*3.4)*dt;if(SL[i]>=34){SV[i]=0;continue}const ds=Math.min(34-SL[i],SV[i]*dt);SL[i]+=ds;const L=i<2?h:w;due[i]+=ds/34*L*.42;
  while(due[i]>1){due[i]--;const s=rnd(0,L),A=heapAt(s,L,...K[i],scene);if(A<.14||Math.random()>A*1.7)continue;const [X,Y,nx,ny]=i==0?[-w/2,s-h/2,-1,0]:i==1?[w/2,s-h/2,1,0]:i==2?[s-w/2,-h/2,0,-1]:[s-w/2,h/2,0,1],m=1+(Math.random()*3*A|0);
   for(let j=0;j<m;j++)burst(1,()=>{const X2=X+rnd(-4,4)*Math.abs(ny)+nx*rnd(-2,3),Y2=Y+rnd(-4,4)*Math.abs(nx)+ny*rnd(-2,3),v=SV[i]*.5+rnd(4,20);return{x:(x+w/2+X2*ca-Y2*sa+ox)*U,y:(y+h/2+X2*sa+Y2*ca+oy)*U,z:(Math.max(0,z)+rnd(1,3))*U,vx:(nx*v+rnd(-7,7))*U,vy:(ny*v+rnd(-7,7)+4)*U,vz:rnd(-10,14)*U,f:2.2,l:rnd(1.1,2.8),q:1.3,s:rnd(.8,2)*U,a:0,w:0,g:1,c:SANDC[Math.random()*5|0]}})}}}
let odd=0,last=0,slow=0,fast=0,seaT=0;
function frame(ms){const dt=Math.min(.1,ms/1000-last);if(last&&!document.hidden&&quality>.7){const r=ms/1000-last;if(r>.027&&r<.2)slow++;else fast++;if(slow+fast>90){if(slow>55){quality*=.85;ground.size();sea.size()}slow=fast=0}}
 last=ms/1000;seaT+=dt;if(lastRub&&performance.now()-lastRub>70){lastRub=0;brush(0)}const t=calm?3:seaT,m=water(t,dt);sandStep();if(gust)blow(dt);
 if(ground.ok){sandUp()&&(odd=0);if(odd++%2==0||VW/U<=520&&flood)ground.draw(t)}
 if(sea.ok){const g=sea.g;sea.bind('E');g.texImage2D(g.TEXTURE_2D,0,g.RG32F,N,1,0,g.RG,g.FLOAT,EV);if(dirtyC&&cover){sea.bind('C');g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,cm);dirtyC=false}
  if(dirtyD&&dk.width>1){sea.bind('D');g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,dk);dirtyD=false}
  dv=dvT>dv?Math.min(dvT,dv+dt/1.7):Math.max(dvT,dv-dt/.45);rf+=((flood?0:1)-rf)*(1-Math.exp(-dt*(flood?9:2.2)));for(let i=0;i<10;i++)RP[i*4+2]+=dt;
  sea.uni('DV',calm?dvT:sm(0,1,dv));sea.uni('RF',rf<.02?0:rf);sea.uni('DL',scene==3?0:.115);g.uniform4fv(sea.u.RP||(sea.u.RP=g.getUniformLocation(sea.p,'RP')),RP);
  const til=$(`#s${scene} .tilt`)&&!calm&&Math.abs(tl.x)+Math.abs(tl.y)>.002;sea.uni('TL',til?tl.y*-3.4*Math.PI/180:0,til?tl.x*4*Math.PI/180:0);sea.uni('WU',WU);{const r=REST[scene]?.[0]||[0,0,1,1];sea.uni('SL',...(scene>1?SL:[0,0,0,0]));sea.uni('Q',r[0]+r[2]/2+(WU-390)/2,r[1]+r[3]/2+(HU-780)/2,r[2]/2,r[3]/2)};sea.uni('V',cover);sea.uni('B',...CB);sea.uni('BO',...bore);g.clearColor(0,0,0,0);g.clear(g.COLOR_BUFFER_BIT);sea.draw(t)}
 if(inked)fc.clearRect(0,0,fx.width,fx.height);inked=crumbs.length+ps.length>0;crumbsStep(dt);particles(dt);tilt(dt);if(swell)swell(clamp(m/FULL()));requestAnimationFrame(frame)}

/* ---------- sonido: olas sintetizadas ---------- */
let ac,master,swell=null,mus=null;
const TUNE='TUNEURL';
/* "Uno, tres, tres": melodía propia (ver codigo/melodia/componer.py); se repite cruzando el final con el comienzo */
async function music(){const g=ac.createGain(),b=await ac.decodeAudioData(await(await fetch(TUNE)).arrayBuffer());g.gain.value=0;g.connect(master);const play=at=>{const s=ac.createBufferSource(),v=ac.createGain();s.buffer=b;s.connect(v).connect(g);v.gain.setValueAtTime(0,at);v.gain.linearRampToValueAtTime(1,at+(mus?2.5:.15));s.start(at);mus.next=at+b.duration-3.5};mus={g,play,next:0};play(ac.currentTime+.1);mus.first=ac.currentTime}
/* suena desde que carga; si el navegador exige un toque antes de sonar, arranca con el primero, en cualquier parte */
const TAPS=['pointerdown','pointerup','touchend','click','keydown'];let muted=false,woke=0;
const wake=()=>{if(!ac)return;if(ac.state=='running')return;ac.resume?.()?.catch?.(()=>{})};
const lit=()=>{const on=ac?.state=='running';if(on&&!woke)woke=performance.now();$('#sound').setAttribute('aria-pressed',on&&!muted);if(on)TAPS.forEach(t=>removeEventListener(t,wake,true))};
function startSound(){if(ac)return wake();try{navigator.audioSession&&(navigator.audioSession.type='playback')}catch(e){}try{ac=new (window.AudioContext||webkitAudioContext)()}catch(e){return}ac.onstatechange=lit;TAPS.forEach(t=>addEventListener(t,wake,true));wake();lit();
 const n=ac.sampleRate*6,b=ac.createBuffer(2,n,ac.sampleRate);for(let c=0;c<2;c++){const d=b.getChannelData(c);let l=0;for(let i=0;i<n;i++){l=.97*l+.03*(Math.random()*2-1);d[i]=l*3+(Math.random()*2-1)*.12}for(let i=0;i<4000;i++){const k=i/4000;d[i]=d[i]*k+d[n-4000+i]*(1-k)}}
 const s=ac.createBufferSource();s.buffer=b;s.loop=true;s.loopEnd=(n-4000)/ac.sampleRate;const f=ac.createBiquadFilter();f.type='lowpass';const g=ac.createGain();g.gain.value=0;master=ac.createGain();master.gain.value=1;s.connect(f).connect(g).connect(master).connect(ac.destination);s.start();let c=0;
 music().catch(()=>{});swell=k=>{if(c++%6||ac.state!='running')return;const t=ac.currentTime;g.gain.setTargetAtTime(.055+k*.30,t,.25);if(mus?.first!=null){mus.g.gain.setTargetAtTime(.44*(1-.35*k),t,t-mus.first<4?.35:.5);if(t>mus.next-1)mus.play(Math.max(t,mus.next))}f.frequency.setTargetAtTime(420+k*2600,t,.25)};$('#sound').classList.add('show');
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
function etch(id,lines){const c=$(id),[bx,by,bw,bh]=c.dataset.box.split(',').map(Number),S=U*Math.min(2,devicePixelRatio||1),w=Math.round(bw*S),h=Math.round(bh*S);
 Object.assign(c.style,{left:bx*U+'px',top:by*U+'px',width:bw*U+'px',height:bh*U+'px'});c.width=w;c.height=h;const x=c.getContext('2d',{willReadFrequently:true});x.textAlign='center';x.fillStyle=x.strokeStyle='#fff';x.lineJoin=x.lineCap='round';
 for(const [t,fs,y,X=bw/2,lw=0] of lines){x.font=`700 ${fs*S}px KalamSand`;const mt=x.measureText(t),ox=X*S-(mt.actualBoundingBoxRight-mt.actualBoundingBoxLeft)/2;x.fillText(t,ox,y*S);if(lw){x.lineWidth=lw*S;x.strokeText(t,ox,y*S)}}
 const q=Math.min(1,Math.max(.5,Math.max(0,...lines.map(l=>l[1]))/80+.10)),im=x.getImageData(0,0,w,h),m=new Float32Array(w*h),gr=new Float32Array(w*h);for(let i=0;i<m.length;i++){m[i]=im.data[i*4+3]/255;gr[i]=Math.random()-.5}
 const g1=box(gr,w,h,.8*S);for(let i=0;i<m.length;i++)m[i]=clamp(m[i]+(m[i]>.02?g1[i]*1.1:0));
 const a=box(box(m,w,h,1*S*q),w,h,.9*S*q),b=box(box(m,w,h,3.6*S*q),w,h,3.2*S*q),H=new Float32Array(w*h);
 for(let i=0;i<H.length;i++)H[i]=-a[i]+Math.max(0,b[i]-a[i]*.9)*1.15+g1[i]*.22*Math.min(1,b[i]*3);
 for(let k=w*h/(S*S)/(q>.8?26:15);k>0;k--){const X=Math.random()*w|0,Y=Math.random()*h|0,i=Y*w+X,e=b[i]-a[i]*.9;if(e<.10||a[i]>.35||Math.random()>e*2.6)continue;const R=(.55+Math.random()*1.15)*S,z=.30+Math.random()*.45;for(let v=-Math.ceil(R);v<=R;v++)for(let u=-Math.ceil(R);u<=R;u++){const D=(u*u+v*v)/(R*R);if(D<1&&X+u>=0&&X+u<w&&Y+v>=0&&Y+v<h)H[i+v*w+u]+=z*(1-D)}}
 const io=Math.round(3.4*S*q),jo=Math.round(4.2*S*q);
 for(let y=0;y<h;y++)for(let X=0;X<w;X++){const i=y*w+X,e=2,l=H[i-(X>=e?e:0)],r=H[i+(X<w-e?e:0)],u=H[y>=e?i-e*w:i],d=H[y<h-e?i+e*w:i];
  const g=((r-l)*.75+(d-u))*S*.40*(.5+q*.5),s=g*(g<0?1.15:.8)-a[i]*(.62-q*.30)-a[i]*(1-(X>=io&&y>=jo?a[i-jo*w-io]:0))*.30+g1[i]*a[i]*.62,j=i*4;
  if(s<0){im.data[j]=66;im.data[j+1]=46;im.data[j+2]=25;im.data[j+3]=Math.min(205,-s*265)}else{im.data[j]=255;im.data[j+1]=249;im.data[j+2]=236;im.data[j+3]=Math.min(180,s*225)}}
 x.putImageData(im,0,0)}
let shown={};
function tick(force){if(scene!==4)return;const ms=WEDDING-Date.now(),put=(id,v,l)=>{if(force||shown[id]!==v){shown[id]=v;etch(id,l);if(!force&&!calm)$(id).animate([{opacity:.35},{opacity:1}],{duration:320,easing:'ease-out'})}};
 if(ms<=0){const today=ms>-8*36e5;put('#e-top','x',[['Llegó el día',38,48]]);put('#e-d','x',[[today?'¡Hoy!':'¡Sí!',110,116]]);for(const i of ['#e-h','#e-m','#e-s'])put(i,'x',[]);$('#live').textContent='Llegó el día de la boda';return}
 const s=Math.floor(ms/1000),d=Math.floor(s/86400),h=Math.floor(s/3600)%24,m=Math.floor(s/60)%60,z=s%60,n=String(d).length,dw=[92,170,232][n-1]||260,x0=(380-dw-92)/2;
 put('#e-top',d==1,[[d==1?'Falta':'Faltan',46,50]]);put('#e-d',d,[[String(d),154,134,x0+dw/2,2],[d==1?'día':'días',48,130,x0+dw+50]]);
 const two=(v,l)=>[[String(v),58,54],[l,31,92]];put('#e-h',h,two(h,h==1?'hora':'horas'));put('#e-m',m,two(m,'min'));put('#e-s',z,two(z,'seg'));
 const t=`Faltan ${d} días, ${h} horas y ${m} minutos para la boda`;if($('#live').textContent!==t)$('#live').textContent=t}
setInterval(tick,200);

/* ---------- gestos ---------- */
let ptr=null,lastRub=0;
addEventListener('pointerdown',e=>{if(SRC||e.target.closest('button,a,input'))return;ptr={id:e.pointerId,x:e.clientX,y:e.clientY,t:performance.now()};
 const el=e.target.closest('#card,#photo,.sheet');if(!busy&&inSea(e)){ptr.k='sea';rpLast=null;stir(e,1);burst(9,drop(e.clientX,e.clientY,0,0));noise([[0,900,.10,900,.7],[.03,2200,.05,700,.8]])}else if(scene==3&&cover&&!gust&&inCover(e)){ptr.k='rub';rub(e.clientX,e.clientY)}else if(el){ptr.k='tilt';aim(e)}});
const inCover=e=>{const x=e.clientX/U-CB[0],y=e.clientY/U-CB[1];return x>0&&y>0&&x<CB[2]&&y<CB[3]};
const aim=e=>{tl.tx=clamp((e.clientX-VW/2)/(170*U),-1,1);tl.ty=clamp((e.clientY-VH/2)/(280*U),-1,1)};
function rub(x,y){const dx=x-ptr.x,dy=y-ptr.y,L=Math.hypot(dx,dy),n=Math.max(1,Math.ceil(L/(9*U)));for(let i=1;i<=n;i++)dab((ptr.x+dx*i/n)/U,(ptr.y+dy*i/n)/U);
 const now=performance.now(),dt=Math.max(8,now-ptr.t)/1000;if(L>2)burst(4,grain(x,y,clamp(dx/dt,-900*U,900*U),clamp(dy/dt,-900*U,900*U)));if(L>1){lastRub=now;brush(clamp(L/dt/(900*U)))}ptr.x=x;ptr.y=y;ptr.t=now}
addEventListener('pointermove',e=>{if(!ptr){if(e.pointerType==='mouse'&&!busy&&inSea(e))stir(e,.45);if(e.pointerType==='mouse'&&scene>1){if(e.target.closest?.('#card,#photo,.sheet')&&!cover)aim(e);else tl.tx=tl.ty=0}return}if(e.pointerId!==ptr.id)return;
 const ev=e.getCoalescedEvents?.()||[],L=ev.length?ev:[e];if(ptr.k=='rub'){if(cover&&!gust){for(const q of L)rub(q.clientX,q.clientY);if(swept()>.64)wash()}}else if(ptr.k=='sea'){for(const q of L)if(inSea(q))stir(q,1)}else if(ptr.k=='tilt')aim(e)});
const lift=e=>{if(!ptr||e.pointerId!==ptr.id)return;const k=ptr.k;tl.tx=tl.ty=0;if(k=='rub'&&cover&&!gust&&swept()>.40)wash();ptr=null};
addEventListener('pointerup',lift);addEventListener('pointercancel',lift);
function wash(){if(gust||!cover||busy)return;gust={x:ptr?ptr.x/U:CB[0]+CB[2]/2,y:ptr?ptr.y/U:CB[1]+CB[3]/2,t:0};anim($('#e-sweep'),[{opacity:1},{opacity:0}],{duration:600})}
$('#sweep').onclick=wash;
async function demo(){await wait(500);const r=[CB[0]+CB[2]*.63,CB[1]+CB[3]*.16];for(let i=0;i<=26&&scene==3&&!gust;i++){const k=i/26;const x=r[0]+Math.sin(k*3.1)*58-k*28,y=r[1]+k*66;dab(x,y,27);if(i%3==0)burst(2,grain(x*U,y*U,120*U,120*U));await wait(20)}}

/* ---------- escenas ---------- */
const HINT={1:()=>etch('#e-hint',[['Rompe el sello',45,54]]),3:()=>etch('#e-sweep',[['Frota la arena',42,58],['para descubrir la foto',27,98]]),5:()=>etch('#e-ask',done?[]:[[plural?'¿Nos acompañan?':'¿Nos acompañas?',43,52]])};
const show=n=>{if(dead||inv?.bad)n=5;$$('.scene').forEach(s=>s.classList.toggle('on',s.id==='s'+n));scene=n;$$('.foot').forEach(f=>f.classList.remove('show'));tl.x=tl.y=tl.tx=tl.ty=tl.fx=tl.fy=tl.vx=tl.vy=0};
async function go(n){if(busy)return;busy=true;const old=$(`#s${scene} .drift`),k=f=>path(x=>{const [X,Y,r]=f(x);return{transform:`translate(${X*U}px,${Y*U}px) rotate(${r}deg)`}},60);
 if(old)anim(old,k(x=>{const e=sm(.25,1,x);return[7*e*Math.sin(x*4),30*e*e,-1.5*e*e+.5*e*Math.sin(x*7)]}),{duration:1500,easing:'linear'});await surge(FULL(),1.45);sandClear();old?.getAnimations().forEach(a=>a.cancel());cover=0;show(n);if(n==1)resetEnv();seat(n,n==3?0:3500);
 if(n==3){$('#e-sweep').getAnimations().forEach(a=>a.cancel());bury()}HINT[n]?.();if(n==4)tick(true);
 const d=$(`#s${n} .drift`);if(d&&n!=3){d.animate(k(x=>{const t=x*3.6,g=1-sm(.72,1,x);return[9*Math.exp(-1.1*t)*Math.sin(2.5*t+.6)*g,32*Math.exp(-1.25*t)*Math.cos(1.9*t)*g,1.8*Math.exp(-1.1*t)*Math.cos(2.1*t+.5)*g]}),{duration:calm?1:5000,easing:'linear'})}
 await wait(40);const p=surge(null,3.7);await wait(2700);if(n==3&&sea.ok)demo();else if(n==3){cover=0;$('#e-sweep').style.opacity=0;$('#f3').classList.add('show')}else $('#f'+n)?.classList.add('show');busy=false;if(n==5)nudge();if(n==1)await p}
/* enlace eliminado o incompleto: solo la playa y una tarjeta que lo explica */
function closed(){document.body.classList.add('closed');show(5);cover=0;seat(5,900)}
function resetEnv(){for(const e of [...$('#s1').querySelectorAll('*'),$('#card'),$('.fall'),$('#sealB'),$('#sealB img')])e.getAnimations().forEach(a=>a.cancel());$('#flap').style.zIndex='';$('#seal').style.display='';$('#whole').style.visibility='';$('#sealT').style.visibility='hidden';$('#sealB').style.visibility='';$('#sealC').style.visibility='hidden';sandClear();$$('#s1 .prop').forEach(p=>p.style.visibility='');envLow=()=>0;$('#env').classList.remove('press')}
/* curvas muestreadas: un solo movimiento continuo, sin costuras entre tramos */
const e5=x=>{x=clamp(x);return x*x*x*(x*(x*6-15)+10)},path=(f,n=48)=>Array.from({length:n+1},(_,i)=>f(i/n));
async function open(){if(busy||scene!==1)return;busy=true;startSound();$('#seal').style.display='none';
 // la tarjeta de la escena 2 se dibuja desde ya, invisible: al tomar el relevo no parpadea ni aparece un recuadro
 const S2=$('#s2');Object.assign(S2.style,{visibility:'visible',opacity:.001,willChange:'opacity',pointerEvents:'none'});const u=v=>v*U+'px',L=$('#slot .letter'),flap=$('#flap'),env=$('#env'),T=$('#sealT'),B=$('#sealB'),F=$('.fall');
 env.classList.add('press');await wait(150);noise([[0,1700,.42,190],[.035,2700,.24,130],[.09,1200,.24,220],[.19,2300,.09,100]]);buzz([14,30,8]);
 $('#whole').style.visibility='hidden';T.style.visibility=B.style.visibility='visible';env.classList.remove('press');crumble();anim($('#e-hint'),[{opacity:1},{opacity:0}],{duration:800});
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
 const D=2900,out=(HU-780)/2+780-250+200,eY=k=>out*Math.pow(e5((k-.16)/.84),1.12),lY=k=>-100*e5(k/.80),t0=performance.now();envLow=()=>((VH/U-780)/2+522+eY(clamp((performance.now()-t0)/D)))*U;noise([[0,2600,.05,12000,.4]]);
 let cv=0;while(cv<1&&eY(cv)<330)cv+=.005;setTimeout(()=>{$$('#s1 .prop').forEach(p=>p.style.visibility='hidden')},calm?0:cv*D);
 anim(env,path(k=>({transform:`translateY(${u(eY(k))})`}),90),{duration:D,easing:'linear'});
 // el papel roza la arena: alisa lo que pisa, arrastra un poco y lo va soltando
 if(!calm)dragEnv(t0,D,eY);
 await anim(L,path(k=>({transform:`translateY(${u(lY(k)-eY(k))}) rotate(${-.7*Math.sin(Math.PI*e5(k/.9))}deg) scale(${.92+.08*e5((k-.28)/.70)})`}),90),{duration:D,easing:'linear'});
 S2.style.cssText='';B.style.visibility=$('#sealC').style.visibility='hidden';show(2);crumbs=[];seat(2,150);$('#f2').classList.add('show');busy=false}
$('#seal').onpointerdown=()=>!busy&&$('#env').classList.add('press');for(const e of ['pointercancel','pointerleave'])$('#seal').addEventListener(e,()=>!busy&&$('#env').classList.remove('press'));
$('#seal').onclick=open;$$('[data-next]').forEach(b=>b.onclick=()=>go(+b.dataset.next));

/* ---------- confirmación ---------- */
const fit=(el,size,max,min)=>{const c=document.createElement('canvas').getContext('2d');c.font='100px Allura';const w=c.measureText(el.textContent).width/100;el.style.fontSize=`calc(var(--u)*${Math.max(min,Math.min(size,max/Math.max(1,w)))})`};
function dress(){plural=!!G&&G.seats>1;
$('#vow').innerHTML=plural?'queremos celebrar con ustedes<br>el comienzo de nuestra vida juntos':'queremos celebrar contigo<br>el comienzo de nuestra vida juntos';
const L=$('#slot .letter');if(L)L.querySelector('.vow').innerHTML=$('#vow').innerHTML;setup();if(G)fit($('#guest'),47,275,30)}
const phone=matchMedia('(pointer:coarse)').matches,wa=(a,lines)=>a.href=(phone?`https://wa.me/${PHONE}?text=`:`https://web.whatsapp.com/send?phone=${PHONE}&text=`)+encodeURIComponent(lines.join('\n'));
function people(){const n=coming.filter(Boolean).length,t=G.seats,y=$('#yes');
 $('#count').textContent=t==1?'':n==t?`Asistirán los ${t}`:n?`${n==1?'Asistirá':'Asistirán'} ${n} de ${t}`:'Marquen al menos una concha';y.disabled=!n}
function setup(){$('#p1').hidden=!G||!!done;$('#p0').hidden=!!G;$('#p2').hidden=!G||!done;$('#f5').hidden=!!done;if(!G){if(dead||inv?.bad){$('#no-t').textContent=dead?'Este enlace ya no es válido':'Este enlace llegó incompleto';$('#ask').textContent=dead?'Si crees que es un error, escríbenos y lo revisamos.':'Ábrelo de nuevo desde el mensaje que te enviamos, o escríbenos y te lo mandamos otra vez.';$('#need').textContent='Escribir a los novios'}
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
 done=r.status;remember(done);buzz(12);thanks();anim($('#e-ask'),[{opacity:1},{opacity:0}],{duration:500}).then(()=>{HINT[5]();$('#e-ask').getAnimations().forEach(a=>a.cancel())});$('#f5').classList.remove('show');setTimeout(()=>{if(done)$('#f5').hidden=true},700);turn('#p1','#p2')}
$('#yes').onclick=()=>answer(true);$('#no').onclick=()=>answer(false);
function thanks(){const y=done=='si';$('#sum').textContent=y?'¡Gracias!':'Gracias por avisarnos';fit($('#sum'),y?66:47,275,30);$('#when').hidden=!y;$('#how').textContent=y?`${plural?'Su':'Tu'} asistencia queda confirmada.`:plural?'Los vamos a extrañar.':'Te vamos a extrañar.'}
async function turn(a,b){const A=$(a),B=$(b);await anim(A,[{opacity:1,transform:'none'},{opacity:0,transform:`translateY(${-8*U}px)`}],{duration:220});A.hidden=true;B.hidden=false;A.getAnimations().forEach(x=>x.cancel());B.animate([{opacity:0,transform:`translateY(${10*U}px)`},{opacity:1,transform:'none'}],{duration:calm?1:420,easing:'cubic-bezier(.2,.8,.3,1)'})}

let rz,lw=0;addEventListener('resize',()=>{clearTimeout(rz);rz=setTimeout(()=>{lw=innerWidth;measure();sizeSea();if(SRC)return nvDraw?.();HINT[scene]?.();if(scene==4)tick(true);if(scene==3&&cover)bury();settle(scene)},180)});
/* si se abre otro enlace en la misma pestaña, la invitación cambia de familia sin recargar */
addEventListener('hashchange',()=>{if(SRC)return;const v=decodeInvite(location.hash);if(!v||document.body.classList.contains('closed'))return location.reload();inv=v;G=v.bad?null:v;dead=false;asked++;done=recall();dress();HINT[5]();if(!G)closed();else{sync();if(done&&scene==1)go(5)}});
addEventListener('visibilitychange',()=>{if(!SRC&&!document.hidden)sync()});
const ROLE='invitacion',SRC=ROLE=='panel';
const FOAMS=['FOAMIMG','GRAINIMG'];
/* el panel vive en la misma playa */
async function shore(){scene=6;measure();const P=$('#novios'),head=$('#n-head');nvDraw=()=>{P.style.setProperty('--pu',U+'px');etch('#e-nov',[['Nuestros invitados',36,46]])};
 addEventListener('scroll',()=>head.style.opacity=clamp(1.15-scrollY/(110*U)),{passive:true});const F=new Image,Gr=new Image;F.src=FOAMS[0];Gr.src=FOAMS[1];P.style.setProperty('--shell',`url(${$('.prop').src})`);P.style.setProperty('--pu',U+'px');
 await Promise.all([...[F,Gr,$('#beach')].map(i=>i.decode().catch(()=>{})),document.fonts.load('700 30px KalamSand','Nuestros')]);nvDraw();const im={S:$('#beach'),F,G:Gr};sizeSea();gl=ground.init(im);if(!gl)$('#ground').hidden=true;sea.init(im);lo=66;am=34;sizeSea();base.fill(rest(0));requestAnimationFrame(frame)}
(async()=>{if(SRC){shore().catch(()=>{});return panel()}sync();if(G||!inv)startSound();measure();lw=innerWidth;const c=$('#card').cloneNode(true);c.removeAttribute('id');c.querySelectorAll('[id]').forEach(e=>e.removeAttribute('id'));$('#slot').append(c);
 const F=new Image,Gr=new Image;F.src=FOAMS[0];Gr.src=FOAMS[1];await Promise.all([F,Gr,...document.images].map(i=>i.decode().catch(()=>{})));await Promise.all(['82px Allura','20px Bellefair','700 30px KalamSand',].map(x=>document.fonts.load(x,'Vladimir 78 días')));
 dress();sizeSea();const im={S:$('#beach'),F,G:Gr};gl=ground.init(im);if(!gl)$('#ground').hidden=true;sea.init(im);
 const no=dead||inv?.bad;if(no)closed();else if(done){show(5);cover=0;HINT[5]()}else HINT[1]();base.fill(FULL());flood={up:true,to:FULL(),d:.01,t:9,ok:null};if(!no)seat(scene,3500);requestAnimationFrame(frame);await wait(200);const p=surge(null,4.2);busy=false;if(dead&&!document.body.classList.contains('closed'))closed();else if(done&&scene==1)go(5);else if(!done&&scene==5&&G){HINT[5]();$('#f5').classList.add('show')}await p})();
