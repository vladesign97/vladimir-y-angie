/* ---------- la botella y el papel, en tres dimensiones ----------
   El papel es una hoja que se enrolla sobre sí misma: cada punto conserva su distancia a lo largo de la hoja y pasa a una espiral
   (radio² = radio inicial² + grosor × largo ÷ π), así que el rollo engorda y avanza como uno real.
   La botella es un sólido de vidrio que rueda sin resbalar: el agua la empuja, la arena la frena, la pendiente la devuelve al mar. */
let B3=null;const B3N=`uniform sampler2D Z;uniform float T;float n(vec2 p){vec2 i=floor(p),f=p-i;return textureLod(Z,(i+f*f*(3.-2.*f)+.5)/256.,0.).r;}float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}${MARGL}`,
B3H=`#version 300 es
precision highp float;precision highp sampler2D;uniform vec2 VP;uniform vec3 CM;`,
/* todo se mide en las unidades de la playa; z sale hacia quien mira */
B3C=`vec4 cam(vec3 w){float s=1100./(1100.-w.z);vec2 c=VP*.5,q=c+(w.xy-c)*s;q=c+(q-CM.xy)*CM.z;return vec4(q.x/VP.x*2.-1.,1.-q.y/VP.y*2.,-w.z/1100.,1.);}`,
B3P={
papel:[`in vec2 a;uniform vec3 P;uniform vec4 G,S;uniform vec3 Q;uniform vec2 KS;uniform vec2 AP;out vec2 uv;out vec3 nn;out float ph,dd,hz,fin;${B3C}
/* G: ancho, alto, orilla visible, radio inicial · S: largo enrollado, grosor, giro del rollo, sesgo · Q: rumbo, escala, soltura · KS.y: inclinación · AP: cuánto aprieta la cinta y cuánto se levanta la orilla */
float on(float x,float t){return sin(x*.021+t)*.6+sin(x*.047+t*2.3)*.4;}
vec3 pun(vec2 b,out float f,out float d){float x=(b.x-.5)*G.x,s=b.y*G.y-G.z,pi=3.14159265,u=x/G.x,fl=Q.z,viv=smoothstep(0.,50.,S.x)*(1.-smoothstep(.86,1.,S.x/(G.y-G.z)));
 float L=S.x+(S.w*u+3.6*on(x*.7,1.7)*fl)*viv,g=S.y*(1.+fl*(.9*pow(abs(u*2.),3.)+.10*on(x,.4))),r0=G.w*(1.+fl*.16*on(x,3.1)+.24*u*S.w/17.*viv);
 float RL=sqrt(r0*r0+g*max(L,0.)/pi),RC=sqrt(G.w*G.w+S.y*max(S.x,0.)/pi);f=0.;d=s-L;vec3 p;
 if(s>=L){float k=KS.x*(1.-exp(-L/20.));p=vec3(x,-s,k*(5.*d/13.*exp(-d/13.)*(1.+.5*on(x,2.))+2.2*exp(-pow((d-46.)/34.,2.))*(.5+.5*on(x,S.x*.012))));}
 else{float r=sqrt(max(r0*r0+g*s/pi,1.2));f=2.*pi/g*(RL-r);
  /* la última vuelta no queda pegada: la orilla se despega un poco, más en unos tramos que en otros */
  float q=G.y-G.z-s;r+=AP.y*(1.3+.9*on(x*1.6,4.))*exp(-q/9.);
  /* la cinta la ciñe por el medio y el papel cede alrededor; en las puntas se abre */
  r*=1.-AP.x*(.15*exp(-x*x/190.)-.05*smoothstep(.30,.5,abs(u)));
  /* abolladuras suaves, como las deja la mano */r+=.35*on(x*2.1+f*9.,f*1.7)*(1.-exp(-f*.4))+.02*RC*sin(f*2.+x*.02)*AP.x;
  float a=.10*fl;/* las vueltas no quedan parejas en las puntas */p=vec3(x+f*.11*sin(x*.01+1.)*(1.+fl*3.)+u*2.*2.2*sin(floor(f/6.2832+.5)*2.4)*AP.x,-L+r*sin(f)*(1.+a),(RL-r*cos(f))*(1.-a));}
 return p-vec3(0.,-S.x,RC);}
vec3 gira(vec3 p){float c=cos(S.z),d=sin(S.z);p.yz=vec2(p.y*c+p.z*d,-p.y*d+p.z*c);c=cos(KS.y);d=sin(KS.y);p.xz=vec2(p.x*c-p.z*d,p.x*d+p.z*c);float e=cos(Q.x),f=sin(Q.x);p.xy=vec2(p.x*e-p.y*f,p.x*f+p.y*e);return p;}
void main(){float f1,d1,q;vec3 p=pun(a,ph,dd),px=pun(a+vec2(.008,0.),f1,d1)-p,py=p-pun(a-vec2(0.,.0016),f1,d1);vec3 m=cross(px,-py);nn=normalize(gira(m));p=gira(p)*Q.y;hz=p.z;fin=G.y-G.z-(a.y*G.y-G.z);uv=vec2(a.x,1.-a.y);gl_Position=cam(P+p);}`,
`in vec2 uv;in vec3 nn;in float ph,dd,hz,fin;out vec4 o;uniform sampler2D A,C;uniform vec4 S,G;uniform vec3 LU,Q;uniform float IN,MS;${B3N}
float fib(vec2 w){return n(w*.55)*.38+n(w*1.7+9.)*.34+n(w*vec2(4.1,2.6)+3.)*.28;}
void main(){vec4 b=texture(C,uv);float al=clamp((b.a-.5)/max(fwidth(b.a),.02)+.5,0.,1.);if(al<.03||ph<=0.&&S.x>405.)discard;vec3 m=normalize(nn);bool cara=gl_FrontFacing;if((m.z>0.)!=cara)m.z=cara?.02:-.02;vec4 t=texture(A,uv);vec2 w=uv*vec2(383.,440.);
 /* papel de algodón: grano fino, alguna fibra suelta, dobleces apenas marcados y la tinta que se trasluce por el revés */
 float e=.5,h0=fib(w),hx=fib(w+vec2(e,0.))-h0,hy=fib(w+vec2(0.,e))-h0;float a0=n(vec2(w.x*.018,w.y*.055)+5.),ax=n(vec2((w.x+3.)*.018,w.y*.055)+5.)-a0,ay=n(vec2(w.x*.018,(w.y+3.)*.055)+5.)-a0;
 const vec3 pb=vec3(.95,.94,.915);/* en el borde rasgado la textura se queda sin color: ahí es papel, no negro */vec3 c=mix(pb,t.rgb/max(t.a,.01),smoothstep(.4,.85,t.a));if(!cara){vec3 z=mix(pb,b.rgb/max(b.a,.01),smoothstep(.4,.85,b.a));float ti=dot(z-c,vec3(.333));c=mix(z,vec3(dot(z,vec3(.333))),.30)*vec3(.955,.940,.910)-max(ti,0.)*vec3(.11,.085,.06);m=-m;}
 float fi=smoothstep(.80,.86,n(vec2(w.x*.35+n(w*.08)*9.,w.y*2.1)+60.))*.035;
 float en=smoothstep(0.,1.4,ph);m=normalize(m+(vec3(hx,hy,0.)*.46+vec3(ax,ay,0.)*1.25)*en);vec3 l=normalize(vec3(-.42,-.62,.72));
 /* sol, cielo por arriba y arena tibia por debajo; el papel deja pasar algo de luz, así que la sombra nunca se cierra */
 float dl=dot(m,l),so=clamp((dl+.30)/1.30,0.,1.),ci=.5+.5*m.z;vec3 lz=vec3(1.03,1.,.95)*so*.74+vec3(.74,.83,.92)*ci*.30+vec3(.66,.52,.37)*(1.-ci)*.36+vec3(.09,.075,.055);float pl=(1.03*(.72+.30)/1.30*.74+.74*.30+.09);
 vec3 li=lz/pl;li=mix(vec3(1.),li,cara?smoothstep(0.,.25,ph)+(1.-smoothstep(.985,1.,m.z)):1.);li=mix(li,1.-exp(-li*1.75)+.045,en);/* volumen: el lomo recibe el sol de lleno y el costado contrario cae en sombra tibia, con un rebote de la arena abajo */li*=mix(vec3(1.),mix(vec3(.60,.55,.50),vec3(1.05,1.03,1.),smoothstep(-.35,.72,dl))+vec3(.12,.09,.05)*smoothstep(.45,1.,m.y),en);c=c*li-fi*en;
 if(cara&&ph>.6)c*=vec3(.60,.55,.49)+vec3(.40,.45,.51)*exp(-(ph-.6)*.40);
 if(ph<=0.&&S.x>1.)c*=1.-.46*exp(-dd/7.)-.16*exp(-dd/30.);
 /* canto del papel: un filo claro donde se ve el grueso y, junto a él, la sombra que deja sobre la vuelta de abajo */
 float pu=min(uv.x,1.-uv.x)*383.;c*=1.-.26*exp(-pu/1.4)*en-.08*exp(-pu/8.)*en;float fz=smoothstep(395.,405.,S.x);c+=.10*fz*(1.-smoothstep(5.,8.5,fin))*en;
 float vu=6.2832;if(fz>0.&&!cara){float q=ph-vu;c*=1.-.40*fz*smoothstep(-.10,-.0,q)*(1.-smoothstep(.0,.45,q));}
 c=mix(c,c*vec3(.86,.91,.89),IN);c*=mix(vec3(1.),LU,smoothstep(0.,150.,S.x)*mix(.25,1.,smoothstep(0.,1.2,ph)));c=mix(c,max(c,vec3(.30,.245,.185)*LU),smoothstep(.2,.6,ph));/* dentro del rollo hay penumbra tibia, nunca negro */o=vec4(rev(c),1.)*al;}`],
/* cinta de satén: el brillo corre a lo ancho de los hilos, no en un punto */
cinta:[`in vec3 a;in vec3 b;in vec3 t;in vec3 c;uniform vec3 P;uniform vec3 Q;out vec3 nn,tt,uw;${B3C}
void main(){vec3 p=a;float e=cos(Q.x),f=sin(Q.x),c_=cos(Q.z),d_=sin(Q.z);mat3 R=mat3(e,f,0.,-f,e,0.,0.,0.,1.)*mat3(c_,0.,d_,0.,1.,0.,-d_,0.,c_);nn=R*b;tt=R*t;uw=c;gl_Position=cam(P+R*p*Q.y);gl_Position.z-=.0006;}`,
`in vec3 nn,tt,uw;out vec4 o;uniform vec3 LU;${B3N}
void main(){if(uw.y<0.&&uw.y>-6.5*(1.-abs(uw.x)))discard;vec3 m=normalize(nn),T=normalize(tt),B=cross(m,T);bool rv=m.z<0.;if(rv)m=-m;float u=uw.x,v=uw.y;
 m=normalize(m+B*u*.30+B*(n(vec2(u*2.6+7.,v*.10))-.5)*.75*uw.z+T*(n(vec2(v*.22,u*.8))-.5)*.16);
 vec3 l=normalize(vec3(-.42,-.62,.72)),h=normalize(l+vec3(0.,0.,1.));float d=max(dot(m,l),0.),w=clamp((dot(m,l)+.35)/1.35,0.,1.);
 vec3 X=normalize(cross(m,T));float th=dot(T,h),an=pow(sqrt(max(0.,1.-th*th)),42.)*smoothstep(-.1,.7,dot(m,l)),sh=pow(1.-max(m.z,0.),3.);
 vec3 c0=vec3(.30,.60,.84),c=c0*(.20+.86*w+.16*m.z)+vec3(.46,.60,.68)*an*.50+c0*sh*.30;
 float hi=sin(v*7.5)*.5+.5;c*=.97+.05*hi;c*=1.-.20*smoothstep(.80,.90,abs(u))+.10*smoothstep(.90,1.,abs(u));c*=1.-.55*uw.z*uw.z;if(rv)c*=.80;o=vec4(rev(c*LU),1.);}`],
sombra:[`in vec2 a;uniform vec4 X;uniform vec4 Y;out vec2 q;${B3C}void main(){q=a*(X.zw+Y.y*2.);float c=cos(Y.x),s=sin(Y.x);gl_Position=cam(vec3(X.xy+vec2(q.x*c-q.y*s,q.x*s+q.y*c),0.));}`,
`in vec2 q;out vec4 o;uniform vec4 X,Y;void main(){vec2 d=abs(q)-X.zw+Y.w;float e=length(max(d,0.))+min(max(d.x,d.y),0.)-Y.w,k=smoothstep(Y.y,-Y.y,e);k*=k*(3.-2.*k)*.5+.5;o=vec4(vec3(.17,.115,.06)*k*Y.z,k*Y.z);}`],
/* vidrio de verdad: en cada punto se sigue el rayo a través de las dos paredes, con la ley de Snell, hasta la arena.
   s = a lo largo del eje, t = a lo ancho, z hacia arriba. T9 guarda el perfil: radio de afuera, de adentro y sus pendientes */
vidrio:[`in vec2 a;uniform vec3 P;uniform vec4 Q;out vec2 q;out vec2 wp;${B3C}void main(){vec2 k=mix(vec2(-60.,-74.),vec2(290.,96.),a*.5+.5);q=k;vec2 z=(k-vec2(118.,0.))*Q.y*vec2(Q.w,1.);float c=cos(Q.x),s=sin(Q.x);vec3 w=P+vec3(z.x*c-z.y*s,z.x*s+z.y*c,0.);wp=w.xy;gl_Position=cam(w);}`,
`in vec2 q,wp;out vec4 o;uniform vec4 Q,CV;uniform vec3 LU,P;uniform float PA,PS,WA,OV,GR,SO,HI,ZC,MO;uniform vec2 TI;uniform sampler2D F,V,S,I,E,T9;uniform mediump sampler2DArray K;uniform sampler2D DK;uniform float DIN;${B3N}${B3C}
vec4 pf(float s){return textureLod(T9,vec2((s+4.)/228.,.5),0.);}
vec3 bch(vec2 c){return textureLod(S,c,.4).rgb;}
vec3 arena(vec2 p){vec2 c=(p-VP*.5)/vec2(390.,693.)*CV.z+.5;vec3 b;if(CV.w<.5)b=bch(c);else{float k=(n(p*.0052+3.)*.7+n(p*.013+8.)*.3)*9.,i=floor(k),f=k-i;vec2 oa=sin(vec2(3.1,7.3)*i+1.)*.43,ob=sin(vec2(3.1,7.3)*(i+1.)+1.)*.43;vec3 m=textureLod(S,vec2(.5),9.).rgb,A=bch(c+oa),B=bch(c+ob);A*=mix(vec3(1),m/textureLod(S,c+oa,6.5).rgb,.8);B*=mix(vec3(1),m/textureLod(S,c+ob,6.5).rgb,.8);b=mix(A,B,smoothstep(.25,.75,f-.35*dot(A-B,vec3(.333))));}
 return b*mix(vec3(1.),vec3(.70,.665,.63),MO);}
/* luz horneada en trece rumbos: al girar la botella, la red de luz cambia de forma como la de verdad. El aire tibio la hace temblar y, sobre el agua, las olas la quiebran */
float luz(vec2 g,float le){float z=P.z/Q.y;vec2 of=vec2(z*.58,z*.86);float c=cos(Q.x),k=sin(Q.x);g-=vec2(of.x*c+of.y*k,-of.x*k+of.y*c);
 if(DIN>.5){/* nítida donde el vidrio toca la arena y cada vez más difusa al alejarse, como toda sombra de sol */vec2 q=vec2(n(g*.035+vec2(T*.42,PS*.8))-.5,n(g*.035+vec2(9.,-T*.36+PS*.8))-.5);g+=q*(1.6+34.*WA);vec2 u=(g-vec2(-70.,-104.))/vec2(362.,208.);if(u.x<.002||u.y<.002||u.x>.998||u.y>.998)return 1.;
  float lo=clamp(.55+max(le,0.)*.040+z*.06+WA*1.5,0.,4.2),e=.75*exp2(lo);vec2 px=vec2(e/512.,e/288.);float v=(textureLod(DK,u+px*vec2(.38,.92),lo).r+textureLod(DK,u+px*vec2(-.92,.38),lo).r+textureLod(DK,u+px*vec2(-.38,-.92),lo).r+textureLod(DK,u+px*vec2(.92,-.38),lo).r)*.25;
  v=1.+(v-1.)*(1.+(n(vec2(T*.55,g.x*.012))-.5)*(.18+.6*WA));vec2 b=smoothstep(vec2(0.),vec2(.05),u)*smoothstep(vec2(0.),vec2(.05),1.-u);return mix(1.,v,b.x*b.y*SO);}
 vec2 sl=vec2(-.42*c-.62*k,.42*k-.62*c);float th=degrees(atan(sl.y,sl.x));if(th>0.)g.y=-g.y;th=abs(th)/15.;
 vec2 tb=vec2(n(g*.035+vec2(T*.42,PS*.8))-.5,n(g*.035+vec2(9.,-T*.36+PS*.8))-.5);g+=tb*(5.+34.*WA)+vec2(TI.x*46.,0.);
 vec2 u=(g-vec2(-60.,-74.))/vec2(350.,170.);if(u.x<.004||u.y<.004||u.x>.996||u.y>.996)return 1.;float i=min(floor(th),11.),lo=clamp(z*.05+WA*1.3,0.,4.);float v=mix(textureLod(K,vec3(u,i),lo).r,textureLod(K,vec3(u,i+1.),lo).r,smoothstep(.1,.9,th-i));v*=v*4.;
 v=1.+(v-1.)*(1.+(n(vec2(T*.55,g.x*.012))-.5)*(.35+.5*WA));vec2 b=smoothstep(vec2(0.),vec2(.06),u)*smoothstep(vec2(0.),vec2(.06),1.-u);return mix(1.,v,b.x*b.y*SO);}
vec3 env(vec3 r,vec3 L){vec3 c=r.z>0.?texture(E,r.xy*.5+.5).rgb*1.5:mix(vec3(.62,.52,.38),vec3(.30,.24,.17),-r.z);float d=max(dot(r,L),0.);return c*c*1.25+vec3(1.,.97,.90)*(smoothstep(.972,.990,d)*16.+pow(d,60.)*1.6);}
/* relieve: ondas del soplado y las iniciales; todo gira con la botella */
float bump(vec2 m){float w=(n(vec2(m.x*.040,m.y*.075)+7.)-.5)*2.3+(n(vec2(m.x*.13,m.y*.16)+31.)-.5)*.50;vec2 e=vec2((m.x-36.)/100.,(mod(m.y+88.6,177.2)-88.6)/36.+.5);if(e.x>0.&&e.x<1.&&e.y>0.&&e.y<1.)w+=textureLod(V,e,1.).r*2.0;return w;}
vec3 nor(vec3 p,float dr,float am){float r=max(length(p.yz),.5),an=atan(p.y,p.z)-PS;vec2 m=vec2(p.x,an*28.2);float e=.9,b=bump(m),bx=(bump(m+vec2(e,0))-b)/e,by=(bump(m+vec2(0,e))-b)/e;vec3 t=vec3(0.,p.z,-p.y)/r;return normalize(vec3(-dr,p.y/r,p.z/r)-(vec3(bx,0.,0.)+t*by)*am);}
bool toca(vec3 o,vec3 d,int c,float lj,out float t){float x=o.x,a=dot(d.yz,d.yz)+1e-6,b=dot(o.yz,d.yz),k=dot(o.yz,o.yz);t=0.;for(int i=0;i<4;i++){float r=pf(x)[c],D=b*b-a*(k-r*r);if(D<0.)return false;t=(-b+lj*sqrt(D))/a;x=mix(x,o.x+d.x*t,.7);}return t>0.&&pf(x)[c]>.6;}
vec3 aw(vec3 v){v=vec3(v.x-TI.x*v.z,v.y-TI.y*v.z,v.z+TI.x*v.x+TI.y*v.y);float c=cos(Q.x),s=sin(Q.x);return vec3(v.x*c-v.y*s,v.x*s+v.y*c,v.z);}
vec3 alm(vec3 p){vec3 v=(p-vec3(118.,0.,0.))*vec3(Q.y*Q.w,Q.y,Q.y);float c=cos(Q.x),s=sin(Q.x);return P+vec3(v.x*c-v.y*s,v.x*s+v.y*c,v.z);}
void main(){float s=q.x,t=q.y;vec4 f0=pf(clamp(s,0.,219.4));float px=fwidth(q.y),sd=max(abs(t)-f0.r,max(-s,s-219.4)),in_=smoothstep(px*.75,-px*.75,sd);vec3 L=normalize(vec3(-.42,-.62,.72)),Ll=vec3(L.x*cos(Q.x)+L.y*sin(Q.x),-L.x*sin(Q.x)+L.y*cos(Q.x),L.z);
 if(PA<.5){float v=luz(q,sd),lv=1.-.42*WA,so=clamp(1.-v,0.,1.)*.52*lv,br=clamp(v-1.,0.,1.6)*.26*lv;float con=smoothstep(8.,-3.,sd)*exp(-P.z*.12)*.30*SO*(1.-WA);so=max(so,con);so*=1.-in_;br*=1.-in_;vec4 u=vec4(vec3(.15,.105,.06)*so,so);u+=vec4(vec3(1.,.93,.76)*br,br*.35);
  if(WA>.01){float an=sin(sd*.42-T*5.2+2.*n(wp*.03+T*.4))*exp(-max(sd,0.)/17.)*WA*(1.-in_)*smoothstep(0.,5.,sd);u=mix(u,vec4(.80,.94,1.,1.),max(an,0.)*.26);u=mix(u,vec4(.05,.22,.36,1.),max(-an,0.)*.16);}
  /* reflejo: el agua devuelve el vidrio, quebrado por cada ola y más tenue cuanto más lejos */
  if(WA>.01){vec3 w=ola(wp);vec2 z=vec2(q.x,q.y)-vec2(sin(Q.x),cos(Q.x))*24.-w.yz*46.;vec4 fz=pf(clamp(z.x,0.,219.4));float sr=max(abs(z.y)-fz.r,max(-z.x,z.x-219.4)),k=smoothstep(3.,-9.,sr)*(1.-in_)*WA*.34*exp(-max(sd,0.)/30.);vec3 rc=mix(vec3(.62,.90,.86),vec3(1.),smoothstep(.5,.95,abs(sin(z.y*.12+w.x*.5))));u=mix(u,vec4(rc,1.),k);}
  /* donde el agua toca el vidrio sube un menisco claro y se junta espuma en racimos, nunca pareja */
  if(WA>.01&&sd<26.){float wo=n(wp*.045+vec2(T*.35,-T*.2))*.62+n(wp*.13-vec2(T*.3,T*.42))*.38,ri=smoothstep(2.+20.*wo*wo,-2.,sd)*(1.-in_),f=texture(F,wp/170.+vec2(T*.012,-T*.02)).r*.6+n(wp*.42+T*.6)*.4,fo=ri*smoothstep(.62-.40*ri*wo,.92-.40*ri*wo,f)*.85+smoothstep(2.4,.2,abs(sd-.6))*(.12+.30*wo);u=mix(u,vec4(.955,.985,1.,1.),clamp(fo*WA,0.,.9)*(1.-in_));}
  if(u.a>.002)u.rgb=rev(u.rgb/u.a*LU)*u.a;o=u;return;}
 vec4 u=vec4(0.);
 if(in_>0.){float R0=max(f0.r,.6),y=clamp(t,-R0*.998,R0*.998);vec3 p0=vec3(clamp(s,.2,219.2),y,sqrt(max(R0*R0-y*y,.02))),D=vec3(0.,0.,-1.),n0=nor(p0,f0.b,.052);float tt,g=0.,tr=1.;
  vec3 d=refract(D,n0,.6667),p=p0;vec4 co=vec4(0.);vec3 n1=n0;
  if(toca(p0,d,1,-1.,tt)&&tt<30.){g+=tt;p+=d*tt;n1=nor(p,pf(p.x).a,.075);vec3 d2=refract(d,n1,1.5);if(d2==vec3(0.)){d2=reflect(d,n1);tr=.4;}d=d2;
   /* lo que hay adentro se ve a través de la pared, con su aumento y su deformación */
   if(HI>.5&&d.z<-.05){float k=(ZC-p.z)/d.z;vec3 c=p+d*max(k,0.);vec4 z=cam(alm(c));co=texture(I,z.xy*.5+.5);}
   float t2;if(toca(p+d*.02,d,1,1.,t2)){p+=d*t2;vec3 n2=nor(p,pf(p.x).a,.075);vec3 d3=refract(d,-n2,.6667);if(d3!=vec3(0.))d=d3;}}
  float t4;if(toca(p+d*.02,d,0,1.,t4)){g+=min(t4,40.);p+=d*t4;vec3 n3=nor(p,pf(p.x).b,.03),d4=refract(d,-n3,1.5);if(d4==vec3(0.)){d4=normalize(d+vec3(0.,0.,-.8));tr*=.55;}d=d4;}
  float k=max((-28.2-P.z/Q.y-p.z)/min(d.z,-.12),0.);vec2 gd=(p+d*min(k,70.)).xy;gd=mix(q,gd,clamp(1.-WA,0.,1.));
  vec3 lu=max(LU,.01),G=rev(arena(alm(vec3(gd,0.)).xy)*LU)/lu;float lz=mix(luz(gd,0.),1.,WA*.8);lz=lz<1.?mix(.66,1.,lz):1.+(min(lz,3.4)-1.)*.42;
  G*=lz*mix(vec3(1.),vec3(1.02,1.,.95),step(1.,lz));G=mix(G,vec3(dot(G,vec3(.333)))*vec3(1.10,1.,.84),.10);vec3 Tr=exp(-g*vec3(.0170,.0070,.0100))*mix(.62,1.,tr);
  /* el papel de adentro también recibe la red de luz */
  vec3 re=mix(G,co.rgb/max(co.a,.01)*(.94+.10*(min(lz,2.)-1.)),co.a);re*=Tr;
  float ca=max(dot(n0,vec3(0.,0.,1.)),0.),Fr=.04+.96*pow(1.-ca,5.);vec3 r1=aw(reflect(D,n0)),r2=aw(reflect(D,n1));re=re*(1.-Fr)+env(r1,L)*Fr*.95;re+=env(r2,L)*(.030+.25*pow(1.-max(n1.z,0.),5.))*Tr;
  /* resplandor: el halo del sol sobre el vidrio liso, que se desliza, crece y se apaga según el rumbo y el vaivén */
  {/* el vidrio soplado no es un cilindro perfecto: dos costuras y unas ondas anchas que giran con ella. Por eso el brillo se parte, corre y se apaga al rodar */
   float gi=atan(p0.y,p0.z)-PS,on=.20*sin(gi*2.+s*.020)+.13*sin(gi*5.-s*.045+1.)+.06*sin(gi*9.+s*.08);vec3 ns=normalize(vec3(-clamp(f0.b,-1.5,1.5)+on*.35,vec2(p0.y,p0.z)/R0+vec2(p0.z,-p0.y)/R0*on));float g0=max(dot(aw(reflect(D,ns)),L),0.),tt_=.78+.44*n(vec2(s*.03+T*1.3,T*.9));re+=vec3(1.,.955,.86)*(pow(g0,20.)*.20+pow(g0,140.)*.85)*tt_;re=mix(re,cielo(aw(reflect(D,ns)))*vec3(.94,1.,1.),(.02+.26*pow(1.-ca,2.))*(.35+.65*WA));}
  /* la orilla iluminada enciende el borde contrario: la luz viaja por dentro del vidrio */
  float ed=smoothstep(.86,.97,abs(t)/R0);re+=vec3(.70,.92,.84)*ed*(dot(vec3(0.,sign(t),0.),Ll)<0.?.17:.05);
  float af=atan(p0.y,p0.z)-PS;
  for(int i=0;i<2;i++){float an=i==0?af:3.14159-af-2.*PS;vec2 c=vec2(s,mod(an,6.2832)*28.2)/13.,id=floor(c);if(h(id+float(i)*13.)>.84){vec2 o_=.25+.5*vec2(h(id+3.),h(id+9.)),e=(c-id-o_)*13.;e.y*=max(ca,.2);e.x*=.72;float rr=.35+.75*h(id+21.),l=length(e);re+=(smoothstep(rr*.5,0.,length(e+rr*.35))*.6-smoothstep(rr*.45,0.,abs(l-rr))*.18)*(i==0?1.:.5)*ca;}}
  if(GR>.01){vec2 c=vec2(s,mod(af,6.2832)*28.2)/1.5,id=floor(c);float hh=h(id+41.),den=GR*(.04+.60*smoothstep(.48,.78,n(id*.10)));if(hh<den&&s<205.){vec2 e=(c-id-.5+.3*(vec2(h(id+2.),h(id+8.))-.5))*vec2(1.,ca);float l=length(e)*(1.+.5*h(id+11.));float z=smoothstep(.46,.26,l)*ca;vec3 gc=mix(vec3(.46,.36,.25),vec3(.90,.82,.68),h(id+5.))*(.55+.55*dot(n0,Ll));re=mix(re,gc,z*.92);}}
  /* solo se pinta la diferencia con la arena de abajo: así las sombras, la espuma y el agua que pasan se siguen viendo a través */
  re=mix(re,.90+.14*(1.-exp(-(re-.90)/.14)),step(.90,re));vec3 ba=rev(arena(wp)*LU)/lu;float am=max(mix(.34,.10,WA),co.a*.96),a=clamp(max(am,1.-min(min(re.r/ba.r,re.g/ba.g),re.b/ba.b)),0.,1.);u=vec4(re-(1.-a)*ba,a)*in_;}
 float sc=min(sd,max(abs(t)-12.,abs(s-222.)-12.));float OV_=clamp(OV-TI.x*(s-105.)*.016*WA,0.,1.);if(OV_>.01&&sc<6.){float f=texture(F,vec2(wp.x/240.+.1,.12+.62*abs(fract(wp.y/480.-T*.05)*2.-1.))).r,ns=n(wp*.030+vec2(0.,-T*.9)),k=smoothstep(5.,-2.,sc)*clamp(OV_*(.55+.75*ns),0.,.96);vec3 c=mix(vec3(.47,.77,.95),vec3(.97,.99,1.),smoothstep(.40,.72,f+.25*ns));u=mix(u,vec4(c,1.),k);}
 o=vec4(u.rgb*LU,u.a);}`],
/* La luz del sol atraviesa la botella de verdad, en cada cuadro en que algo cambia: una malla de rayos entra por el vidrio, se dobla en cada pared (con sus ondas,
   costuras e iniciales, que giran con ella), choca con el papel y el corcho, y cae en la arena. Donde los rayos se juntan hay luz; donde faltan, sombra.
   Por eso la sombra cambia de forma al rodar, al girar, al cabecear y cuando el papel se mueve adentro */
rayo:[`in vec2 a;uniform vec4 RQ,RP,RC;uniform float PS;uniform sampler2D T9;uniform sampler2D V;out vec2 g0;out float w;${B3N}
vec4 pf(float s){return textureLod(T9,vec2((s+4.)/228.,.5),0.);}
float bump(vec2 m){float w=(n(vec2(m.x*.040,m.y*.075)+7.)-.5)*2.3+(n(vec2(m.x*.13,m.y*.16)+31.)-.5)*.50;vec2 e=vec2((m.x-36.)/100.,(mod(m.y+88.6,177.2)-88.6)/36.+.5);if(e.x>0.&&e.x<1.&&e.y>0.&&e.y<1.)w+=textureLod(V,e,1.).r*2.0;return w;}
vec3 nor(vec3 p,float dr,float am){float r=max(length(p.yz),.5),an=atan(p.y,p.z)-PS;vec2 m=vec2(p.x,an*28.2);float e=1.6,b=bump(m),bx=(bump(m+vec2(e,0))-b)/e,by=(bump(m+vec2(0,e))-b)/e;vec3 t=vec3(0.,p.z,-p.y)/r;return normalize(vec3(-dr,p.y/r,p.z/r)-(vec3(bx,0.,0.)+t*by)*am);}
bool hit(vec3 o,vec3 d,int c,float lj,float x,out float t){float a=dot(d.yz,d.yz)+1e-6,b=dot(o.yz,d.yz),k=dot(o.yz,o.yz);t=0.;for(int i=0;i<5;i++){float r=pf(x)[c],D=b*b-a*(k-r*r);if(D<0.)return false;t=(-b+lj*sqrt(D))/a;x=mix(x,o.x+d.x*t,.7);}return pf(x)[c]>.6;}
/* un cilindro tendido dentro de la botella: el rollo de papel o el corcho */
float tapa(vec3 o,vec3 d,vec4 q,float h){if(q.w<=0.)return 0.;vec2 z=o.yz-q.yz;float a=dot(d.yz,d.yz)+1e-6,m=max(-dot(z,d.yz)/a,0.);vec3 p=o+d*m;return smoothstep(q.w+.5,q.w-.7,length(p.yz-q.yz))*smoothstep(h+.8,h-.8,abs(p.x-q.x));}
vec3 inc(vec3 v){return vec3(v.x+RQ.y*v.z,v.y+RQ.z*v.z,v.z-RQ.y*v.x-RQ.z*v.y);}
vec3 dre(vec3 v){return vec3(v.x-RQ.y*v.z,v.y-RQ.z*v.z,v.z+RQ.y*v.x+RQ.z*v.y);}
void main(){g0=mix(vec2(-70.,-104.),vec2(292.,104.),a);w=1.;vec2 g1=g0;float c=cos(RQ.x),k=sin(RQ.x);vec3 L=normalize(vec3(-.42,-.62,.72)),d=normalize(inc(-vec3(L.x*c+L.y*k,-L.x*k+L.y*c,L.z))),o=inc(vec3(g0-vec2(118.,0.),-28.2))+vec3(118.,0.,0.);
 o-=d*160.;float am=dot(d.yz,d.yz)+1e-6,t,x=o.x-d.x*dot(o.yz,d.yz)/am;w*=1.-.92*tapa(o,d,vec4(RC.x,0.,0.,RC.y),12.);
 if(hit(o,d,0,-1.,clamp(x,1.,219.),t)){vec3 p=o+d*t,n0=nor(p,pf(p.x).b,.060);float ci=clamp(-dot(d,n0),0.,1.);w*=(1.-(.04+.96*pow(1.-ci,5.)))*.90;d=refract(d,n0,.6667);
  if(hit(p,d,1,-1.,p.x,t)&&t>0.&&t<30.){p+=d*t;vec3 n1=nor(p,pf(p.x).a,.085),e=refract(d,n1,1.5);if(e==vec3(0.)){e=reflect(d,n1);w*=.35;}d=e;w*=1.-.90*tapa(p,d,RP,RC.z);
   if(hit(p+d*.02,d,1,1.,p.x,t)&&t>0.){p+=d*t;vec3 n2=nor(p,pf(p.x).a,.085);e=refract(d,-n2,.6667);if(e!=vec3(0.))d=e;}}
  if(hit(p+d*.02,d,0,1.,p.x,t)&&t>0.){p+=d*min(t,60.);vec3 n3=nor(p,pf(p.x).b,.040),e=refract(d,-n3,1.5);if(e==vec3(0.)){w*=.12;e=normalize(d+vec3(0.,0.,-.6));}d=e;}
  vec3 P=dre(p-vec3(118.,0.,0.)),D=dre(d);g1=(P+D*clamp((-28.2-P.z)/min(D.z,-.12),0.,150.)).xy+vec2(118.,0.);}
 gl_Position=vec4((g1-vec2(-70.,-104.))/vec2(362.,208.)*2.-1.,0.,1.);}`,
`in vec2 g0;in float w;out vec4 o;void main(){vec2 x=dFdx(g0),y=dFdy(g0);o=vec4(w*min(abs(x.x*y.y-x.y*y.x)/(362./512.*208./288.),9.));}`],
/* el destello del sol en el vidrio: un punto que enceguece, un halo y unos rayos finos que giran con la botella. X: sitio y tamaño, Y: fuerza, giro */
destello:[`in vec2 a;uniform vec4 X;out vec2 q;${B3C}void main(){q=a;gl_Position=cam(vec3(X.xy+a*X.z,X.w));}`,
`in vec2 q;out vec4 o;uniform vec4 Y;uniform vec3 LU;void main(){float r=length(q),a=atan(q.y,q.x)+Y.y,b=1.-smoothstep(.55,1.,r);float n=exp(-r*r*420.)*1.1+exp(-r*r*46.)*.34+exp(-r*5.2)*.13;
 float ry=pow(abs(cos(a)),260.)*exp(-r*4.6)+pow(abs(sin(a)),260.)*exp(-r*6.6)*.75+pow(abs(cos(a+.785)),420.)*exp(-r*9.5)*.5;vec3 c=vec3(1.,.965,.88)*n+vec3(1.,.95,.86)*ry*.62;float an=exp(-pow((r-.46)/.05,2.));c+=(.5+.5*cos(vec3(0.,2.1,4.2)+r*22.))*an*.022;o=vec4(c*b*Y.x*LU,0.);}`],
/* corcho natural, con volumen y tapas: Q = rumbo, escala, inclinación */
corcho:[`in vec2 a;uniform vec3 P;uniform vec4 Q;out vec2 q;${B3C}void main(){q=a*20.;gl_Position=cam(P+vec3(q*Q.y,0.));}`,
`in vec2 q;out vec4 o;uniform vec4 Q;uniform vec3 LU;uniform float PS;${B3N}
float gr(vec2 p){return n(p*.55)*.45+n(p*1.35+9.)*.33+n(p*3.1+3.)*.22;}
float len(vec2 p){vec2 z=vec2(p.x*.20,p.y*.62);return smoothstep(.70,.80,n(z+40.)*.62+n(z*2.7+5.)*.38)+smoothstep(.80,.86,n(p*.95+71.))*.7;}
vec4 co_(vec2 q){float cp=cos(Q.z);vec3 U=vec3(cos(Q.x)*cp,sin(Q.x)*cp,sin(Q.z)),B=vec3(-sin(Q.x),cos(Q.x),0.),C=cross(U,B),ro=vec3(q,30.),rd=vec3(0.,0.,-1.);vec3 O=vec3(dot(ro,U),dot(ro,B),dot(ro,C)),D=vec3(dot(rd,U),dot(rd,B),dot(rd,C));
 float best=1e9;vec3 N=vec3(0.);float A=dot(D.yz,D.yz),b=dot(O.yz,D.yz),c=dot(O.yz,O.yz),x=0.,t=0.;bool ok=A>1e-4;if(ok)for(int i=0;i<4;i++){float r=11.3+x*.075-1.1*pow(smoothstep(10.2,12.,abs(x)),2.),z=b*b-A*(c-r*r);if(z<0.){ok=false;break;}t=(-b-sqrt(z))/A;x=clamp(O.x+D.x*t,-12.,12.);}
 vec3 p;if(ok&&abs(O.x+D.x*t)<=12.02){p=O+D*t;best=t;N=normalize(vec3(-.075+sign(p.x)*smoothstep(10.2,12.,abs(p.x))*.9,p.yz/length(p.yz)));}
 float sg=-sign(D.x);if(abs(D.x)>.01){float t2=(sg*12.-O.x)/D.x;vec3 z=O+D*t2;if(length(z.yz)<10.3+sg*.9&&t2<best){best=t2;p=z;N=vec3(sg,0.,0.);}}
 if(best>1e8)return vec4(0.);bool cap=abs(N.x)>.95;vec2 m=cap?p.yz*mat2(cos(PS),sin(PS),-sin(PS),cos(PS))+60.:vec2(p.x,(atan(p.y,p.z)-PS)*11.5+80.);
 float g=gr(m),l=clamp(len(m),0.,1.),gx=gr(m+vec2(.5,0.))-g-(len(m+vec2(.5,0.))-len(m))*.5,gy=gr(m+vec2(0.,.5))-g-(len(m+vec2(0.,.5))-len(m))*.5;
 vec3 al=mix(vec3(.62,.42,.25),vec3(.90,.72,.50),smoothstep(.25,.75,g));al=mix(al,vec3(.27,.155,.085),l*.80);al*=1.-.22*smoothstep(-4.,-12.,p.x);
 vec3 W=normalize(U*(N.x-gx*.9)+B*N.y+C*N.z+(cap?B*-gx*.8+C*-gy*.8:(cross(U,B*N.y+C*N.z))*-gy*.9)),Li=normalize(vec3(-.42,-.62,.72));float d=clamp((dot(W,Li)+.15)/1.15,0.,1.),ci=.5+.5*W.z;
 vec3 co=al*(vec3(1.10,1.02,.90)*d*.92+vec3(.60,.72,.86)*ci*.26+vec3(.55,.40,.25)*(1.-ci)*.30);return vec4(rev(co*LU),1.);}
void main(){vec2 e=fwidth(q);o=(co_(q+e*vec2(.125,.375))+co_(q+e*vec2(-.375,.125))+co_(q+e*vec2(.375,-.125))+co_(q+e*vec2(-.125,-.375)))*.25;if(o.a<=0.)discard;}`]};
/* perfil de la botella, el mismo que se usó para hornear la luz: radio de afuera y de adentro según la distancia al fondo */
const PERF=(()=>{const c=(x)=>Math.min(1,Math.max(0,x)),S=(a,b,x)=>{x=c((x-a)/(b-a));return x*x*(3-2*x)},R=s=>{if(s<=0||s>=219.4)return 0;const b=28.2*Math.pow(Math.max(1-Math.pow(c(1-s/13),3.6),0),.28);let k=S(142,199,s);k=k*.75+.25*S(0,1,k);return b+(12.7-b)*k+3.1*Math.sqrt(Math.max(0,1-((s-207.5)/4.6)**2))+2.5*Math.sqrt(Math.max(0,1-((s-215.4)/4)**2))},I=s=>s<6.5||s>=219.4?0:Math.min(R(s)-(2.3+1.3*S(150,200,s)),25.9*Math.pow(Math.max(1-Math.pow(c(1-(s-6.5)/12),2.6),0),.42));return{R,I}})();
async function hacerB3(){if(B3||calm)return B3;try{
 const cv=$('#mar3'),g=cv.getContext('webgl2',{alpha:true,premultipliedAlpha:true,antialias:true,powerPreference:'high-performance'});if(!g)return null;
 const par=g.getExtension('KHR_parallel_shader_compile'),pr={};for(const k in B3P){const p=g.createProgram();B3P[k].forEach((s,i)=>{const x=g.createShader(i?g.FRAGMENT_SHADER:g.VERTEX_SHADER);g.shaderSource(x,B3H+s);g.compileShader(x);g.attachShader(p,x)});g.bindAttribLocation(p,0,'a');g.bindAttribLocation(p,1,'b');g.bindAttribLocation(p,2,'t');g.bindAttribLocation(p,3,'c');g.linkProgram(p);pr[k]={p,u:{}}}
 if(par)for(const t=performance.now();performance.now()-t<6000&&Object.values(pr).some(o=>!g.getProgramParameter(o.p,par.COMPLETION_STATUS_KHR));)await nap();
 for(const k in pr)if(!g.getProgramParameter(pr[k].p,g.LINK_STATUS)){console.error(k,(g.getAttachedShaders(pr[k].p)||[]).map(x=>g.getShaderInfoLog(x)).join());return null}
 const tex=(u,src,rep,mip=true)=>{const t=g.createTexture();g.activeTexture(g.TEXTURE0+u);g.bindTexture(g.TEXTURE_2D,t);const w=rep?g.REPEAT:g.CLAMP_TO_EDGE;g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_S,w);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_T,w);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MAG_FILTER,g.LINEAR);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,mip?g.LINEAR_MIPMAP_LINEAR:g.LINEAR);if(src)sube(u,t,src,mip);return t},sube=(u,t,src,mip=true)=>{g.activeTexture(g.TEXTURE0+u);g.bindTexture(g.TEXTURE_2D,t);g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL,u<2);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,src);if(mip)g.generateMipmap(g.TEXTURE_2D)};
 const im=async s=>{const i=new Image;i.src=s;await i.decode();return i},[card,esp,luz,cielo,arena]=await Promise.all([CARDR,FOAMS[0],'BOTLUZ','BOTCIELO',$('#beach').src].map(im));
 /* iniciales en relieve */const v=document.createElement('canvas');v.width=512;v.height=184;{const c=v.getContext('2d');c.fillStyle='#000';c.fillRect(0,0,512,184);c.filter='blur(3px)';c.fillStyle='#fff';c.textAlign='center';c.textBaseline='middle';c.font='400 150px Ephesis';c.fillText('V & A',256,96)}
 tex(0,null,false,true);const TA=g.getParameter(g.TEXTURE_BINDING_2D);tex(1,card,false,true);tex(2,esp,true);tex(3,v,false);await nap();{const W=700,H=340,n=13,t=g.createTexture(),c=document.createElement('canvas'),x=c.getContext('2d',{willReadFrequently:true});c.width=W;c.height=H;g.activeTexture(g.TEXTURE7);g.bindTexture(g.TEXTURE_2D_ARRAY,t);g.texStorage3D(g.TEXTURE_2D_ARRAY,6,g.R8,W,H,n);g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);
  for(let i=0;i<n;i++){x.drawImage(luz,0,-i*H);const p=x.getImageData(0,0,W,H).data,q=new Uint8Array(W*H);for(let j=0;j<q.length;j++)q[j]=p[j*4+1];g.activeTexture(g.TEXTURE7);g.pixelStorei(g.UNPACK_ALIGNMENT,1);g.texSubImage3D(g.TEXTURE_2D_ARRAY,0,0,0,i,W,H,1,g.RED,g.UNSIGNED_BYTE,q);if(i%3==2)await nap()}
  g.generateMipmap(g.TEXTURE_2D_ARRAY);for(const [a,b] of [[g.TEXTURE_MIN_FILTER,g.LINEAR_MIPMAP_LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR],[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE]])g.texParameteri(g.TEXTURE_2D_ARRAY,a,b)}tex(8,cielo,false);await nap();{tex(5,arena,true);for(const k of [g.TEXTURE_WRAP_S,g.TEXTURE_WRAP_T])g.texParameteri(g.TEXTURE_2D,k,g.MIRRORED_REPEAT)}await nap();
 {const n=912,d=new Float32Array(n*4),X=i=>(i+.5)/n*228-4,e=.12,l=(f,x)=>clamp((f(x+e)-f(x-e))/(2*e),-5,5);for(let i=0;i<n;i++){const x=X(i);d.set([PERF.R(x),PERF.I(x),l(PERF.R,x),l(PERF.I,x)],i*4)}const t=g.createTexture();g.activeTexture(g.TEXTURE9);g.bindTexture(g.TEXTURE_2D,t);g.pixelStorei(g.UNPACK_ALIGNMENT,1);g.texImage2D(g.TEXTURE_2D,0,g.RGBA16F,n,1,0,g.RGBA,g.FLOAT,d);for(const [a,b] of [[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR],[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE]])g.texParameteri(g.TEXTURE_2D,a,b)}
 /* lo que va dentro de la botella se dibuja aparte y el vidrio lo mira a través */const FT=tex(6,null,false,false),FI=g.getParameter(g.TEXTURE_BINDING_2D),fb=g.createFramebuffer(),rb=g.createRenderbuffer();
 {const t=g.createTexture();g.activeTexture(g.TEXTURE4);g.bindTexture(g.TEXTURE_2D,t);g.pixelStorei(g.UNPACK_ALIGNMENT,1);g.texImage2D(g.TEXTURE_2D,0,g.R8,256,256,0,g.RED,g.UNSIGNED_BYTE,noiseTex());for(const [a,b] of [[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR],[g.TEXTURE_WRAP_S,g.REPEAT],[g.TEXTURE_WRAP_T,g.REPEAT]])g.texParameteri(g.TEXTURE_2D,a,b)}
 let RT=null;if(g.getExtension('EXT_color_buffer_float')||g.getExtension('EXT_color_buffer_half_float')){const t=g.createTexture(),f=g.createFramebuffer();g.activeTexture(g.TEXTURE10);g.bindTexture(g.TEXTURE_2D,t);g.texStorage2D(g.TEXTURE_2D,6,g.RGBA16F,512,288);for(const [a,b] of [[g.TEXTURE_MIN_FILTER,g.LINEAR_MIPMAP_LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR],[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE]])g.texParameteri(g.TEXTURE_2D,a,b);g.bindFramebuffer(g.FRAMEBUFFER,f);g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,t,0);if(g.checkFramebufferStatus(g.FRAMEBUFFER)==g.FRAMEBUFFER_COMPLETE)RT={t,f,k:''};g.bindFramebuffer(g.FRAMEBUFFER,null)}
 const buf=(d,l,n)=>{const a=g.createVertexArray(),b=g.createBuffer();g.bindVertexArray(a);g.bindBuffer(g.ARRAY_BUFFER,b);if(d)g.bufferData(g.ARRAY_BUFFER,d,g.STATIC_DRAW);let o=0;const st=l.reduce((x,y)=>x+y)*4;l.forEach((c,i)=>{g.enableVertexAttribArray(i);g.vertexAttribPointer(i,c,g.FLOAT,false,st,o);o+=c*4});return{a,b,n}};
 const quad=buf(new Float32Array([-1,-1,1,-1,-1,1,1,1]),[2],4),nx=48,ny=300,d=new Float32Array((nx+1)*(ny+1)*2),ix=new Uint16Array(nx*ny*6);let q=0;for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){d[q++]=i/nx;d[q++]=j/ny}q=0;for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const k=j*(nx+1)+i;ix.set([k,k+1,k+nx+1,k+1,k+nx+2,k+nx+1],q);q+=6}
 const hoja=buf(d,[2],ix.length);const e=g.createBuffer();g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,e);g.bufferData(g.ELEMENT_ARRAY_BUFFER,ix,g.STATIC_DRAW);if(RT){const X=200,Y=124,d=new Float32Array((X+1)*(Y+1)*2),x=new Uint16Array(X*Y*6);let q=0;for(let j=0;j<=Y;j++)for(let i=0;i<=X;i++){d[q++]=i/X;d[q++]=j/Y}q=0;for(let j=0;j<Y;j++)for(let i=0;i<X;i++){const k=j*(X+1)+i;x.set([k,k+1,k+X+1,k+1,k+X+2,k+X+1],q);q+=6}RT.m=buf(d,[2],x.length);const e=g.createBuffer();g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,e);g.bufferData(g.ELEMENT_ARRAY_BUFFER,x,g.STATIC_DRAW);g.bindVertexArray(null)}
 const lazo=buf(null,[3,3,3,3],0);g.bindVertexArray(null);
 B3={RT,q:1,nm:0,fb,rb,FI,cv,g,pr,quad,hoja,lazo,TA,sube,ok:true,on:false};cv.addEventListener('webglcontextlost',e=>{e.preventDefault();B3.ok=false;cv.style.visibility='hidden';if(scene==7&&!busy)bote3(false)});
 /* cada sombreador se estrena aquí, en un solo punto y sin que se vea: el teléfono lo termina de preparar ahora y no con la botella ya en el agua (eran 250 ms de pausa) */
 g.enable(g.BLEND);g.blendFunc(g.ONE,g.ONE_MINUS_SRC_ALPHA);for(const k in pr){if(k=='rayo'){if(!RT)continue;g.bindFramebuffer(g.FRAMEBUFFER,RT.f);g.blendFunc(g.ONE,g.ONE)}uso(k);g.viewport(0,0,1,1);const m=k=='rayo'?RT.m:k=='vidrio'?quad:hoja;g.bindVertexArray(m.a);if(m==quad)g.drawArrays(g.TRIANGLES,0,3);else g.drawElements(g.TRIANGLES,3,g.UNSIGNED_SHORT,0);if(k=='rayo'){g.bindFramebuffer(g.FRAMEBUFFER,null);g.blendFunc(g.ONE,g.ONE_MINUS_SRC_ALPHA)}await nap()}g.getError();g.clearColor(0,0,0,0);g.clear(g.COLOR_BUFFER_BIT);g.bindVertexArray(null);return B3}catch(e){console.warn(e);return null}}
/* estado de la escena, en unidades de la tarjeta (390 × 780) */
const HO={W:383,H:440,o:17,vis:407,cx:195,cy:394},E3={bot:{x:195,y:656,z:0,r:-7,s:1,ps:.4,vx:0,vy:0,om:0,w:0,fl:0,wa:0,ov:0,gr:0,al:0,av:0,pit:1,op:1},hoja:{on:false,L:0,r0:26,esp:5,sp:0,k:1,x:0,y:0,z:0,r:0,sk:16,lazo:0,moño:1,dentro:0,seno:0},cor:{on:true,d:0,suelto:false,x:0,y:0,z:0,r:0,ps:0,pt:0},t:0};
const kD=.47,hD=HO.W*.46*kD,FON=8+hD,FUE=219+hD+7;
const uni3=(o,k,...v)=>{const g=B3.g;if(!(k in o.u))o.u[k]=g.getUniformLocation(o.p,k);const l=o.u[k];if(l)g['uniform'+v.length+'f'](l,...v)},uso=k=>{const o=B3.pr[k],g=B3.g;g.useProgram(o.p);if(!o.r){o.r=1;for(const [n,i] of [['A',0],['C',1],['F',2],['V',3],['Z',4],['S',5],['I',6],['K',7],['E',8],['T9',9],['DK',10]]){const l=g.getUniformLocation(o.p,n);if(l&&(i<5||k=='vidrio'||k=='rayo'))g.uniform1i(l,i)}}uni3(o,'VP',WU,HU);uni3(o,'CM',...CM);uni3(o,'LU',...(B3.fuera?[1,1,1]:LUZ.rgb));uni3(o,'T',E3.t%600);return o};
const mx=x=>x+(WU-390)/2,my=y=>y+(HU-780)/2,GR_=Math.PI/180;
/* el lazo es una cinta de verdad: una vuelta que aprieta el rollo, un nudo, dos orejas con aire por dentro y dos puntas que cuelgan.
   Las orejas se mecen con el movimiento y las puntas son cadenas con peso que chocan con el papel, la arena y el vidrio */
const CI={n:10,sg:4.3,A:null,ox:[0,0],oy:[0,0],vx:[0,0],vy:[0,0],p:null};
const nudo=R=>[0,0,R+2.4];
function cinta0(R){CI.A=[-1,1].map(s=>Array.from({length:CI.n},(_,i)=>{const x=s*(2+i*2.2),y=(3+i*3.4),z=Math.sqrt(Math.max(4,(R+2)**2-y*y*.8));return{x,y,z,X:x,Y:y,Z:z}}));CI.p=null;CI.ox=[0,0];CI.oy=[0,0];CI.vx=[0,0];CI.vy=[0,0]}
/* dentro de la botella nada sale del vidrio: cada punto se encoge hasta caber */
function cabe(o,D){return(x,y,z)=>{if(!D)return[x,y,z];const s=o.seno+x*o.k;if(s>219||s<4)return[x,y,z];const Y=D.q+y*o.k,Z=D.c+z*o.k,r=Math.hypot(Y,Z),m=Math.max(2,PERF.I(s)-.6);if(r<=m)return[x,y,z];const f=m/r;return[x,(Y*f-D.q)/o.k,(Z*f-D.c)/o.k]}}
function cintaF(dt,R,H,k){const o=E3.hoja;if(!CI.A)cinta0(R);const P=[H.x,H.y,H.z],a=H.r*GR_,c=Math.cos(a),s=Math.sin(a);let ac=[0,0,0];if(CI.p&&dt>0){const v=P.map((q,i)=>(q-CI.p[i])/dt);if(CI.v)ac=v.map((q,i)=>clamp((q-CI.v[i])/dt/H.k,-5200,5200));CI.v=v}CI.p=P;const al=[ac[0]*c+ac[1]*s,-ac[0]*s+ac[1]*c,ac[2]],w=((H.r-(CI.r??H.r))*GR_)/Math.max(dt,.001);CI.r=H.r;
 const n=Math.max(1,Math.ceil(dt/.008)),h=Math.min(.012,dt/n),K=nudo(R),fit=cabe(o,o.dentro?H:null),piso=o.dentro?-1e3:-(H.z)/H.k-R*0+.4;
 for(let q=0;q<n;q++){for(const i of [0,1]){const e=i?1:-1;CI.vx[i]+=(-CI.ox[i]*240-CI.vx[i]*9-al[0]*.012-al[1]*.004*e)*h;CI.vy[i]+=(-CI.oy[i]*190-CI.vy[i]*7.5-al[1]*.013-w*e*2.6+(vn(E3.t*1.7+i*5,3)-.5)*3)*h;CI.ox[i]=clamp(CI.ox[i]+CI.vx[i]*h,-.5,.5);CI.oy[i]=clamp(CI.oy[i]+CI.vy[i]*h,-.9,.9)}
  for(const [j,T] of CI.A.entries()){const e=j?1:-1;for(let i=1;i<T.length;i++){const p=T[i],vx=(p.x-p.X)*.965,vy=(p.y-p.Y)*.965,vz=(p.z-p.Z)*.965;p.X=p.x;p.Y=p.y;p.Z=p.z;p.x+=vx-al[0]*h*h*.55;p.y+=vy-al[1]*h*h*.55+w*p.x*h*.10;p.z+=vz-(980+al[2]*.5)*h*h*.6}
   for(let r=0;r<5;r++){T[0].x=K[0]+e*2.2;T[0].y=K[1]+1.6;T[0].z=K[2]-.4;for(let i=1;i<T.length;i++){const A=T[i-1],B=T[i];let dx=B.x-A.x,dy=B.y-A.y,dz=B.z-A.z,l=Math.hypot(dx,dy,dz)||1,f=(l-CI.sg*k)/l*(i==1?1:.5);if(i>1){A.x+=dx*f;A.y+=dy*f;A.z+=dz*f}B.x-=dx*f;B.y-=dy*f;B.z-=dz*f;
     if(i>1){const C=T[i-2];dx=B.x-C.x;dy=B.y-C.y;dz=B.z-C.z;l=Math.hypot(dx,dy,dz)||1;const m=CI.sg*k*1.86;if(l<m){f=(l-m)/l*.32;C.x+=i>2?dx*f:0;C.y+=i>2?dy*f:0;C.z+=i>2?dz*f:0;B.x-=dx*f;B.y-=dy*f;B.z-=dz*f}}
     /* cada punta tiende a abrirse hacia su lado, como queda al cortar la cinta */B.x+=e*.05*k;const r2=Math.hypot(B.y,B.z),m=R+1.1;if(r2<m){B.y*=m/r2;B.z*=m/r2}if(B.z<piso)B.z=piso;[B.x,B.y,B.z]=fit(B.x,B.y,B.z)}}}}}
const _v=[];function lazoMalla(R,k,m,H){if(!CI.A)cinta0(R);const o=E3.hoja,fit=cabe(o,o.dentro?H:null),v=_v;v.length=0;const cr=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],un=a=>{const l=Math.hypot(...a)||1;return a.map(q=>q/l)};
 /* f(u) da el centro, el ancho (vector) y cuánto está fruncida la cinta; de ahí salen la normal y el hilo */
 const tira=(f,n,L,fuera)=>{const S=[];for(let i=0;i<=n;i++)S.push(f(i/n));let a=null;for(let i=0;i<=n;i++){const [p,w,g]=S[i],A=S[Math.max(0,i-1)][0],B=S[Math.min(n,i+1)][0],t=un([B[0]-A[0],B[1]-A[1],B[2]-A[2]]);let N=un(cr(t,un(w)));if(fuera&&N[1]*(p[1]-fuera[1])+N[2]*(p[2]-fuera[2])+N[0]*(p[0]-fuera[0])<0)N=N.map(q=>-q);const q=[-1,1].map(s=>[...fit(p[0]+w[0]*s,p[1]+w[1]*s,p[2]+w[2]*s),...N,...t,s,L<0?L*(1-i/n)-.001:i/n*L,g]);if(a)v.push(...a[0],...a[1],...q[0],...a[1],...q[1],...q[0]);a=q}};
 const K=nudo(R),r=R+.55,vu=Math.min(1,k*1.35);
 /* el tramo que abraza el papel, y lo que todavía cuelga: sale en línea recta de donde se despega y el peso la vence */
 const an_=Math.PI*vu,lib=(1-vu)*Math.PI*r+30*(1-sm(.62,.78,k)),sal=sm(0,.24,k);
 for(const d of [-1,1]){if(vu>.02)tira(u=>{const a=Math.PI-d*u*an_,z=Math.cos(a),y=Math.sin(a),pi=Math.exp(-Math.pow((1-Math.abs(a/Math.PI-1))/.2,2)),w=4.5*(1-.45*pi*sm(.7,1,vu)),q=.985;return[[d*1.5*Math.abs(z)*(z>0?1:.2),r*y*q,r*z*q],[w,0,0],.5*pi]},30,90,[0,0,0]);
  if(lib>1.5&&k<.80){const a=Math.PI-d*an_,z=Math.cos(a),y=Math.sin(a),ty=-d*z,tz=d*y,l=lib*sal;tira(u=>{const q=u*l,on=Math.sin(u*5+k*16+d)*2.2*u*sm(.02,.2,k);let Y=r*y+ty*q,Z=r*z+tz*q-.0062*q*q*(.4+1.2*Math.abs(tz))+on;return[[d*(1.5+u*2.4*Math.sin(k*9)),Y,Math.max(Z,-r+.4+.3*u)],[4.5,.4*Math.sin(u*4+k*12),1.1*Math.sin(u*3+k*10+d)],0]},16,60)}}
 if(k>.5){const c=sm(.5,.75,k);
  for(const i of [0,1]){const s=i?1:-1,q=CI.ox[i],b=CI.oy[i],an=(s<0?-.20:.16)+b,Lp=(33+2*s)*m+2,Hh=(8.6-3*q*s)*Math.sqrt(m)*c,ca=Math.cos(an),sa=Math.sin(an),W0=6.4*(.35+.65*m);
   tira(u=>{const a=u*6.2832,x=(1-Math.cos(a))*.5,e=Lp*Math.pow(x,.86),up=Hh*Math.sin(a)*(.42+.58*x)+2.6*x+(u>.5?-.2:0),ab=Math.pow(Math.sin(Math.PI*Math.min(1,Math.max(0,u))),.62),w=(1.7+W0*ab*(u<.5?1:.86))*(1-.30*Math.exp(-Math.pow((u-.5)/.085,2))),pl=5.2*Math.sin(a)*(.35+.65*x)*Math.sqrt(m),tw=(.34*s+.4*b)*x+.18*Math.sin(a),X=s*e*ca,Y=e*sa*s;return[[K[0]+X*(1-.10*q*s)-sa*s*pl,K[1]+Y-1.5*x+ca*pl,Math.max(K[2]-1+up,Math.sqrt(Math.max(0,(R+1)**2-Y*Y))*.0+R+.9)],[-sa*s*w,ca*w*Math.cos(tw),w*Math.sin(tw)],1-.92*sm(0,.62,x)]},34,70)}
  for(const T of CI.A)tira(u=>{const f=u*(CI.n-1),i=Math.min(CI.n-2,f|0),t=f-i,A=T[i],B=T[i+1],Z=T[Math.max(0,i-1)],D=T[Math.min(CI.n-1,i+2)],cu=j=>.5*((2*A[j])+(B[j]-Z[j])*t+(2*Z[j]-5*A[j]+4*B[j]-D[j])*t*t+(3*A[j]-Z[j]-3*B[j]+D[j])*t*t*t),x=cu('x'),y=cu('y'),z=cu('z'),d=un([B.x-A.x,B.y-A.y,B.z-A.z]),n=un([.12,y,z+3]);let w=un(cr(d,n));const g=1.7+3.1*sm(0,.30,u);return[[x,y,z+.25],w.map(q=>q*g*Math.sqrt(c)),.85*(1-sm(0,.34,u))]},22,-46);
  /* el nudo: una vuelta corta y apretada */tira(u=>{const a=u*6.2832;return[[4.1*Math.sin(a)*c,.4,K[2]+.5+2.9*Math.cos(a)],[.25,3.9*c,0],.34+.3*Math.abs(Math.sin(a))]},18,22,[0,.4,K[2]])}
 return new Float32Array(v)}
/* vuelve a trazar la luz solo si algo cambió: quieta, no cuesta nada */
function traza3(Hd){const R=B3.RT;if(!R)return;const g=B3.g,b=E3.bot,o=E3.hoja,c=E3.cor,v=[b.r*GR_,b.pi||0,b.ro||0,b.ps,...(Hd?[118+(o.seno-118),Hd.q,Hd.c,radio(o)*o.k]:[0,0,0,0]),c.suelto||!c.on?0:221+c.d],k=v.map(x=>x.toFixed(3)).join();if(k==R.k)return;R.k=k;
 g.bindFramebuffer(g.FRAMEBUFFER,R.f);g.viewport(0,0,512,288);g.clearColor(0,0,0,0);g.clear(g.COLOR_BUFFER_BIT);g.enable(g.BLEND);g.blendFunc(g.ONE,g.ONE);const p=uso('rayo');uni3(p,'RQ',v[0],v[1],v[2],0);uni3(p,'RP',v[4],v[5],v[6],v[7]);uni3(p,'RC',v[8],v[8]?11.6:0,HO.W*.5*o.k,0);uni3(p,'PS',b.ps);g.bindVertexArray(R.m.a);g.drawElements(g.TRIANGLES,R.m.n,g.UNSIGNED_SHORT,0);g.blendFunc(g.ONE,g.ONE_MINUS_SRC_ALPHA);g.bindFramebuffer(g.FRAMEBUFFER,null);g.activeTexture(g.TEXTURE10);g.bindTexture(g.TEXTURE_2D,R.t);g.generateMipmap(g.TEXTURE_2D)}
/* la cámara: se acerca a las manos y vuelve; mueve por igual la playa, el mar y la escena en 3D */
const CAM={x:195,y:390,k:1};let CM=[195,390,1],camS='';
function encuadra(){const k=Math.max(1,CAM.k),hx=WU/2/k,hy=HU/2/k,p=Math.min(1,(k-1)*3),fx=Math.min(WU-hx,Math.max(hx,mx(CAM.x)+1.1*p*Math.sin(E3.t*.9))),fy=Math.min(HU-hy,Math.max(hy,my(CAM.y)+1.4*p*Math.sin(E3.t*.7+1)));CM=[fx,fy,k];
 const q=k<1.0005?'':`${((WU/2-fx)*k*U).toFixed(2)}px ${((HU/2-fy)*k*U).toFixed(2)}px|${k.toFixed(4)}`;if(q==camS)return;camS=q;const [t,z]=q.split('|');for(const e of $$('#beach,#ground,#sea,#fx,.stage')){e.style.translate=q?t:'';e.style.scale=q?z:'';if(e.matches('.stage'))e.style.transformOrigin=q?'0 0':''}$('#foco').style.opacity=clamp((k-1)/.4)}
const camCero=()=>{quieto(CAM);Object.assign(CAM,{x:195,y:390,k:1});encuadra()};
const radio=o=>Math.sqrt(o.r0*o.r0+o.esp*Math.max(o.L,0)/Math.PI);
function pinta3(){const {cv,g}=B3,d=Math.min(devicePixelRatio||1,1.75)*B3.q,w=Math.round(VW*d),h=Math.round(VH*d);if(cv.width!=w||cv.height!=h){cv.width=w;cv.height=h}const op_=1-sm(.72,1,E3.bot.ov);if(cv.op!==op_)cv.style.opacity=cv.op=op_;
 const b=E3.bot,o=E3.hoja,c=E3.cor,hay=E3.vis&&(o.on&&o.dentro||!c.suelto);g.enable(g.BLEND);g.blendFunc(g.ONE,g.ONE_MINUS_SRC_ALPHA);
 const cu=()=>{g.bindVertexArray(B3.quad.a);g.drawArrays(g.TRIANGLE_STRIP,0,4)},som=(x,y,hw,hh,r,bl,op,rd)=>{const p=uso('sombra');uni3(p,'X',mx(x),my(y),hw,hh);uni3(p,'Y',r*GR_,bl,op,rd);cu()};
 const Hd=o.on&&o.dentro?dentro3():null,cam4=()=>VW/U>520?[0,0,1,1]:[0,0,1/Math.max(HU/693,WU/390),0];
 const vid=pa=>{if(b.op<=0)return;const p=uso('vidrio');uni3(p,'P',mx(b.x),my(b.y),b.z);uni3(p,'Q',b.r*GR_,b.s,0,b.pit);uni3(p,'PA',pa);uni3(p,'DIN',B3.RT?1:0);uni3(p,'PS',b.ps);uni3(p,'WA',b.wa);uni3(p,'OV',b.ov);uni3(p,'GR',b.gr);uni3(p,'SO',1-b.ov*.8);uni3(p,'HI',hay?1:0);uni3(p,'ZC',Hd?Hd.c+radio(o)*o.k*.45:4);uni3(p,'MO',b.mo||0);uni3(p,'CV',...cam4());uni3(p,'TI',b.pi||0,b.ro||0);cu()};
 const papel_=()=>{const R=radio(o),H=Hd||o,pi=uso('papel'),plano=1-sm(HO.vis-60,HO.vis,o.L);
  if(!o.dentro&&!B3.fuera){if(plano>0){const f=HO.vis-o.L,yy=-o.L-f/2;const a=o.r*GR_,X=o.x-Math.sin(a)*(yy+o.L),Y=o.y+Math.cos(a)*(yy+o.L);som(X+1.5,Y+2.5,HO.W*.45,Math.max(1,f/2),o.r,4,.34*plano,3)}
   if(o.L>2){const k=o.k,q=R*k,up=o.z,li=sm(0,40,o.L);som(o.x+q*.40+up*.58,o.y+q*.62+up*.86,HO.W*.45*k,q*.86,o.r,4+q*.45+up*.16,(.50-.0014*Math.min(up,240))*li,q*.6);if(up<30)som(o.x,o.y+q*.35,HO.W*.45*k,q*.55,o.r,3+up*.2,.34*(1-up/30)*li,q*.3)}}
  const zc=H.z+(o.dentro?0:R*H.k);g.enable(g.DEPTH_TEST);g.clear(g.DEPTH_BUFFER_BIT);const p=uso('papel');uni3(p,'P',mx(H.x),my(H.y),zc);uni3(p,'G',HO.W,HO.H,HO.o,o.r0);uni3(p,'S',o.L,o.esp,o.sp,o.sk);uni3(p,'Q',H.r*GR_,H.k,o.fl||0);uni3(p,'KS',o.L>1&&o.L<HO.vis?1:0,o.pi||0);uni3(p,'AP',o.ap||0,o.le||0);uni3(p,'IN',o.dentro?.4:0);g.bindVertexArray(B3.hoja.a);if(!B3.fuera&&o.L>1){g.disable(g.BLEND);g.enable(g.SAMPLE_ALPHA_TO_COVERAGE)}g.drawElements(g.TRIANGLES,B3.hoja.n,g.UNSIGNED_SHORT,0);g.enable(g.BLEND);g.disable(g.SAMPLE_ALPHA_TO_COVERAGE);
  if(o.lazo>.01){const v=lazoMalla(R,o.lazo,o.moño,{...H,z:zc});g.bindVertexArray(B3.lazo.a);g.bindBuffer(g.ARRAY_BUFFER,B3.lazo.b);g.bufferData(g.ARRAY_BUFFER,v,g.DYNAMIC_DRAW);const l=uso('cinta');uni3(l,'P',mx(H.x),my(H.y),zc);uni3(l,'Q',H.r*GR_,H.k,o.pi||0);g.drawArrays(g.TRIANGLES,0,v.length/12)}g.disable(g.DEPTH_TEST)};
 const cor=()=>{if(!c.on)return;const a=b.r*GR_,s=c.suelto?null:(103+c.d)*b.s*b.pit,x=c.suelto?c.x:b.x+Math.cos(a)*s,y=c.suelto?c.y:b.y+Math.sin(a)*s,z=c.suelto?c.z:b.z,k=c.suelto?c.s:b.s;if(c.suelto&&!B3.fuera){som(x+4+z*.58,y+6+z*.86,12*k*Math.max(.8,Math.cos(c.pt)),9.5*k,c.r,4+z*.12,.44*(1-Math.min(.7,z/300)),5);if(z<14)som(x+1,y+3,11*k,9*k,c.r,3,.30*(1-z/14),5)}const p=uso('corcho');uni3(p,'P',mx(x),my(y),z);uni3(p,'Q',(c.suelto?c.r:b.r)*GR_,k,c.suelto?c.pt:0,1);uni3(p,'PS',c.suelto?c.ps:b.ps+c.ps);cu()};
 if(E3.vis&&b.op>0&&b.ov<.98)traza3(Hd);
 if(hay){g.activeTexture(g.TEXTURE6);if(B3.fw!=w||B3.fh!=h){B3.fw=w;B3.fh=h;g.bindTexture(g.TEXTURE_2D,B3.FI);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,w,h,0,g.RGBA,g.UNSIGNED_BYTE,null);g.bindRenderbuffer(g.RENDERBUFFER,B3.rb);g.renderbufferStorage(g.RENDERBUFFER,g.DEPTH_COMPONENT16,w,h);g.bindFramebuffer(g.FRAMEBUFFER,B3.fb);g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,B3.FI,0);g.framebufferRenderbuffer(g.FRAMEBUFFER,g.DEPTH_ATTACHMENT,g.RENDERBUFFER,B3.rb)}
  g.bindTexture(g.TEXTURE_2D,null);g.bindFramebuffer(g.FRAMEBUFFER,B3.fb);g.viewport(0,0,w,h);g.clearColor(0,0,0,0);g.clear(g.COLOR_BUFFER_BIT|g.DEPTH_BUFFER_BIT);B3.fuera=true;if(o.on&&o.dentro)papel_();if(!c.suelto)cor();B3.fuera=false;g.bindFramebuffer(g.FRAMEBUFFER,null);g.activeTexture(g.TEXTURE6);g.bindTexture(g.TEXTURE_2D,B3.FI)}
 g.viewport(0,0,w,h);g.clearColor(0,0,0,0);g.clearDepth(1);g.clear(g.COLOR_BUFFER_BIT|g.DEPTH_BUFFER_BIT);if(!E3.vis)return;
 const suelto=o.on&&!o.dentro;if(suelto&&!o.encima)papel_();vid(0);if(o.on&&(o.dentro||o.encima))papel_();if(!c.suelto&&b.ov<.98)cor();vid(1);if(c.suelto)cor();destella(b)}
/* dónde pega el sol: en un cilindro el brillo aparece donde la pared mira a medio camino entre el sol y el ojo. En el cuerpo eso pide que la botella esté casi de través a la luz;
   si no, salta al hombro. Al girar, las costuras y las ondas del vidrio lo encienden y lo apagan */
function destella(b){if(b.ov>.7||b.op<=0||!E3.vis)return;const g=B3.g,a=b.r*GR_,ca=Math.cos(a),sa=Math.sin(a),h=[-.2267,-.3347,.9146],ej=h[0]*ca+h[1]*sa+(b.pi||0)*.9,tr=-h[0]*sa+h[1]*ca,cuerpo=Math.exp(-Math.pow(ej/.115,2)),hom=ej>0?Math.exp(-Math.pow((ej-.27)/.13,2))*.75:0,an=Math.atan2(tr,h[2]),gi=an-b.ps,fa=.42+.58*Math.pow(.5+.5*Math.sin(gi*3+.6),3)+.35*Math.pow(.5+.5*Math.sin(gi*7+E3.t*.7),6),f=(cuerpo*(b.wa>.3?1:.55)+hom*.8)*fa*(1-b.ov);if(f<.05||LUZ.noche&&f<.2)return;
 const s=cuerpo>=hom?clamp(74+ej*330+26*Math.sin(gi*1.0),24,134):166,R=PERF.R(s),y=Math.sin(an)*R,x=(s-118)*b.s*b.pit,X=b.x+ca*x-sa*y*b.s,Y=b.y+sa*x+ca*y*b.s,p=uso('destello');g.blendFunc(g.ONE,g.ONE);uni3(p,'X',mx(X),my(Y),(66+62*f)*b.s,b.z+Math.cos(an)*R*b.s);uni3(p,'Y',Math.min(1.15,f)*(LUZ.noche?.5:1),a*.5+.5+Math.sin(E3.t*.8)*.06,0,0);g.bindVertexArray(B3.quad.a);g.drawArrays(g.TRIANGLE_STRIP,0,4);g.blendFunc(g.ONE,g.ONE_MINUS_SRC_ALPHA)}
/* el rollo dentro de la botella: se mide desde el fondo, descansa en la pared de abajo y en el cuello va centrado */
function dentro3(){const o=E3.hoja,b=E3.bot,a=b.r*GR_,k=o.k*b.s,R=radio(o)*o.k,e=sm(196,140,o.seno+hD),q=(25.4-R)*Math.sin(b.al)*e,c=-Math.max(0,25.4-R)*Math.cos(b.al)*e*.8,s=(o.seno-118)*b.s*b.pit;return{x:b.x+Math.cos(a)*s-Math.sin(a)*q*b.s,y:b.y+Math.sin(a)*s+Math.cos(a)*q*b.s,z:b.z+c*b.s,r:b.r,k,q,c}}
/* ---- movimiento ---- */
const borde=x=>{const f=clamp(mx(x)/WU)*(N-1),i=f|0,k=f-i;return edge[i]*(1-k)+edge[Math.min(N-1,i+1)]*k-(HU-780)/2};
let lado=[null,null],vagua=[0,0],pasoT=0,surcoD=0,espuT=0;
/* fuerzas por unidad de masa; 1 unidad ≈ 1,3 mm. La botella pesa 0,38 de lo que pesaría llena de agua */
/* El agua, vista desde la botella: un oleaje que va y viene, remolinos que cambian de sitio, y la corriente. Da velocidad y pendiente en cada punto */
const rem=(x,y,t)=>vn(x*.0105+t*.21+40,y*.0105-t*.16+7);
/* las dos olas largas son las mismas que se ven (OLAS): la botella sube, cabecea y avanza justo con la cresta que le pasa por debajo */
function agua3(x,y,t,b){const e=7,g=5200*(b.rem??1),X0=mx(x),Y0=my(y),[wx,wy]=VAGA(X0,Y0,seaT),X=X0+wx,Y=Y0+wy,o={x:0,y:0,sx:0,sy:0,h:-3};for(let i=0;i<2;i++){const [dx,dy,k,w,a,s]=OLAS[i],f=(X*dx+Y*dy)*k-seaT*w,E=GRUPO(i,X0,Y0,seaT)*a*Math.exp(s*(Math.sin(f)-1)),v=(i?18:46)*(b.osc??1)*Math.sin(f);o.h+=E*1.9;const p=k*s*Math.cos(f)*E*1.25;o.sx+=dx*p;o.sy+=dy*p;o.x+=dx*v;o.y+=dy*v}
 o.x+=(rem(x,y+e,t)-rem(x,y-e,t))/(2*e)*g;o.y-=(rem(x+e,y,t)-rem(x-e,y,t))/(2*e)*g;return o}
/* flotar: dos extremos que el agua empuja distinto, y por eso gira hacia cualquier lado; cabecea y se mece con cada ola y, donde ya no hay agua, la arena la frena */
function flota(dt){const b=E3.bot,n=Math.max(1,Math.ceil(dt/.008)),h=dt/n;const D0=borde(b.x)-b.y,va=b.ed==null?0:clamp((D0+b.y-b.ed)/dt,-500,460);b.ed=D0+b.y;b.va=(b.va||0)+(va-(b.va||0))*(1-Math.exp(-dt/.09));
 for(let q=0;q<n;q++){const t=E3.t+q*h,a=b.r*GR_,c=Math.cos(a),s=Math.sin(a),D=borde(b.x)-b.y,ag=sm(-14,58,D),seco=1-ag;b.ag=ag;let fx=0,fy=0,to=0,pe=0,la=0,al=0,ML=0,MT_=0;
  for(const e of [-1,1]){const X=b.x+c*80*b.s*e,Y=b.y+s*80*b.s*e,A=agua3(X,Y,t,b),d=borde(X)-Y,m=clamp((d+8)/40),fr=Math.exp(-Math.max(0,d)/80);/* cerca del filo manda la ola: empuja al subir y arrastra al bajar */
   const ux=A.x+(b.dx||0),uy=A.y*(1-fr*.6)+(b.dy||0)+b.va*.72*fr,vx=b.vx-b.w*s*80*b.s*e,vy=b.vy+b.w*c*80*b.s*e,rx=ux-vx,ry=uy-vy,L=rx*c+ry*s,T=-rx*s+ry*c,cl=1.5+.004*Math.abs(L),ct=3.1+.010*Math.abs(T),FL=L*cl*m,FT=T*ct*m;
   fx+=(FL*c-FT*s)/2;fy+=(FL*s+FT*c)/2;to+=e*FT/2;ML+=L*m/2;MT_+=T*m/2;pe+=e*m*.16;pe+=(A.sx*c+A.sy*s)*m/2;la+=(-A.sx*s+A.sy*c)*m/2;al+=A.h*m/2}
  b.vx+=fx*h;b.vy+=fy*h;/* un cuerpo alargado en una corriente se pone de través: el agua le gana por los costados */b.w+=(to*2.6/80+(b.gi||0)*ag-clamp(ML*MT_*.0011,-3.2,3.2)*(1-(b.meta?.k||0))-b.w*(.55+7*seco))*h;
  if(b.meta){const k=b.meta.k*ag;b.w+=(((b.meta.r-b.r)*GR_)*8.5*k-b.w*3.4*k)*h}
  /* arena mojada: resbala poco y rueda algo */{/* a lo largo se clava; de través rueda, que cuesta mucho menos */let vs=b.vx*c+b.vy*s,vt=-b.vx*s+b.vy*c;const q=(v,f)=>Math.abs(v)<=f?0:v-Math.sign(v)*f;vs=q(vs,seco*1500*h);vt=q(vt*Math.exp(-seco*.6*h),seco*(b.libre?95:240)*h);b.vx=vs*c-vt*s;b.vy=vs*s+vt*c}
  b.w=clamp(b.w,-2.6,2.6);b.r+=b.w*h/GR_;b.x+=b.vx*h;b.y+=b.vy*h;
  /* cabeceo, balanceo y altura: resortes blandos, como algo liviano sobre el agua */
  b.vpi=(b.vpi||0)+((pe*1.25*ag+.035*ag-(b.pi||0))*46-(b.vpi||0)*3.1)*h;b.pi=clamp((b.pi||0)+b.vpi*h,-.36,.36);const vt=-b.vx*s+b.vy*c;
  /* gira sobre su eje: el agua que pasa por debajo la hace rodar, cada ola la apura o la frena, y nunca se detiene del todo. En la arena rueda sin resbalar */
  b.om+=(((b.vira||0)+MT_/(28.2*b.s)*.85+la*13-b.om)*1.7*ag+(vt/(28.2*b.s)-b.om)*seco*26)*h;b.ro=(b.ro||0)+(clamp(la*1.15,-.34,.34)*ag-(b.ro||0))*(1-Math.exp(-h*7));b.ps+=b.om*h;
  surcoD+=Math.abs(vt)*h;if(seco>.55&&surcoD>1.2){surcoD=0;surco(seco*Math.min(1,Math.abs(vt)/14),1)}
  b.zv=(b.zv||0)+(((8+al)*ag-b.z)*52-(b.zv||0)*5.5)*h;b.z=Math.max(0,b.z+b.zv*h)}
 b.pit=Math.cos(b.pi);b.wa+=((b.ag>.04?.25+.75*b.ag:0)-b.wa)*(1-Math.exp(-dt*6));/* alguna ola la lava por encima */const la=.34*b.ag*Math.max(0,Math.sin(E3.t*1.9+b.x*.02)-.45);b.ov+=(la-b.ov)*(1-Math.exp(-dt*7));if(b.ag>.4)b.gr*=Math.exp(-dt*.9);rodar(dt);
 chapT-=dt;if(b.ag>.35&&chapT<0){chapT=rnd(.55,1.5);suena(GOTA,{v:.10+.14*Math.random(),x:b.x,r:rnd(.75,1)})}espuT-=dt;const ch=Math.abs(b.va)*(b.ag>.05&&D0<120?1:0)+Math.abs(b.w)*26;if(b.ag>.1&&ch>62&&espuT<0){espuT=.07;burst(2,()=>{const k=rnd(-100,95),A=b.r*GR_;return{x:mx(b.x+Math.cos(A)*k)*U,y:my(b.y+Math.sin(A)*k-14)*U,z:6*U,vx:rnd(-30,30)*U,vy:rnd(-20,50)*U,vz:rnd(40,130)*U,f:1.4,l:rnd(.25,.6),q:5,s:rnd(.8,2.2)*U,a:0,w:0,c:['#fff','#e8f7ff','#cfeeff'][Math.random()*3|0]}})}}
function fisica(dt){const b=E3.bot;if(b.flo)return flota(dt);if(!b.fis)return;const a0=b.r*GR_;const ns=Math.max(1,Math.ceil(dt/.006));const Ed=[-1,1].map((e,i)=>{const X=b.x+Math.cos(a0)*76*e,E=borde(X);const v=lado[i]==null||!dt?0:clamp((E-lado[i])/dt,-560,520);lado[i]=E;vagua[i]+=(v-vagua[i])*(1-Math.exp(-dt/.07));return E});
 for(let n=0;n<ns;n++){const h=dt/ns,a=b.r*GR_,c=Math.cos(a),s=Math.sin(a);let fx=0,fy=0,to=0,H=0;for(let i=0;i<2;i++){const e=i?1:-1,Y=b.y+s*76*b.s*e,d=Ed[i]-Y,sube_=vagua[i]>8,hon=d<=0?0:46*(1-Math.exp(-d/125))+(sube_?13*Math.exp(-Math.pow((d-26)/30,2)):0),f=Math.min(1,hon/22);H+=hon/2;
   const uy=(sube_?vagua[i]*.80:vagua[i]*1.12)-(b.mar||0),ux=(b.dx||0)+26*(vn(E3.t*.5+i*3,b.y*.01)-.5),wy=b.vy+b.w*c*76*b.s*e,wx=b.vx-b.w*s*76*b.s*e,ry=uy-wy,rx=ux-wx,m=Math.hypot(rx,ry),D=.017*f*m+.5*f;fx+=rx*D/2;fy+=ry*D/2;to+=e*(ry*D*c-rx*D*s)/2}
  b.h=H;const Nn=Math.max(0,1-H/22),moj=H>.4||b.moj>0;b.moj=H>.4?6:Math.max(0,(b.moj||0)-h);fy-=310*Math.min(1,Nn+.25*Math.min(1,H/8))*(moj?1:.35);
  /* se separa en rodar (de través) y resbalar (a lo largo) */
  let vt=-b.vx*s+b.vy*c,vs=b.vx*c+b.vy*s,ft=-fx*s+fy*c,fs=fx*c+fy*s;const masa=1.25+.6*Nn;vt+=ft/masa*h;vs+=fs/1.3*h;vt*=Math.exp(-h*.35*Nn);const ro=(moj?.0245:.055)*7700*Nn/masa*h;vt=Math.abs(vt)<=ro?0:vt-Math.sign(vt)*ro;const de=.40*7700*Nn*h;vs=Math.abs(vs)<=de?0:vs-Math.sign(vs)*de;
  const R=28.2*b.s;b.om+=(vt/R-b.om)*(1-Math.exp(-h*(Nn*70+.7)));b.w+=(to*76/4300-b.w*(1.6+7*Nn)-b.om*.13*Nn-(b.r-6)*GR_*3.2*Nn*Math.min(1,Math.abs(b.om)*.4))*h;b.r+=b.w*h/GR_;b.ps+=b.om*h;b.vx=vs*c-vt*s;b.vy=vs*s+vt*c;b.x+=b.vx*h;b.y+=b.vy*h;
  const fl=Math.max(0,H-22);b.zv=(b.zv||0)+((fl*.55-b.z)*60-(b.zv||0)*7)*h;b.z=Math.max(0,b.z+b.zv*h);
  surcoD+=Math.hypot(b.vx,b.vy)*h;if(surcoD>1.5&&Nn>.35){surcoD=0;surco(Nn,moj)}
  if(Nn>.3&&moj)b.gr=Math.min(.8,b.gr+Math.abs(b.om)*h*.07);else if(H>14)b.gr*=Math.exp(-h*.9)}
 rodar(dt);const f=clamp(b.h/20);b.wa+=((b.h>.5?.35+.65*f:0)-b.wa)*(1-Math.exp(-dt*5));b.pit=1-.045*clamp(b.h/30)*(1+Math.sin(E3.t*2.3))*.5;
 espuT-=dt;const cho=Math.hypot(vagua[0]-b.vy,vagua[1]-b.vy);if(b.h>2&&cho>150&&espuT<0){espuT=.05;burst(3,()=>{const k=rnd(-100,95),A=b.r*GR_;return{x:mx(b.x+Math.cos(A)*k)*U,y:my(b.y+Math.sin(A)*k-20)*U,z:6*U,vx:rnd(-40,40)*U,vy:rnd(-10,70)*U,vz:rnd(60,190)*U,f:1.4,l:rnd(.3,.7),q:5,s:rnd(1,3)*U,a:0,w:0,c:['#fff','#e8f7ff','#cfeeff'][Math.random()*3|0]}})}}
/* el rollo suelto dentro de la botella: péndulo que la botella arrastra al girar */
function rodar(dt){const b=E3.bot,o=E3.hoja;if(!o.on||!o.dentro)return;const n=Math.max(1,Math.ceil(dt/.008));for(let i=0;i<n;i++){const h=dt/n,obj=-clamp(b.om*.085,-1.05,1.05);b.av+=(-330*Math.sin(b.al-obj)-b.av*7)*h;b.al+=b.av*h;o.sp-=(b.om*1.9)*h}}
/* huella que deja al rodar: una banda baja y pareja, con un borde apenas levantado */
/* la arena húmeda no guarda aristas: cada huella se redondea un poco al hacerse */
let SUA=new Float32Array(0);function suaviza(x0,y0,x1,y1,n=1){x0=Math.max(1,x0|0);y0=Math.max(1,y0|0);x1=Math.min(sw-2,x1|0);y1=Math.min(sh-2,y1|0);const w=x1-x0+1,h=y1-y0+1;if(w<3||h<3)return;if(SUA.length<w*h)SUA=new Float32Array(w*h);while(n--){for(let y=0;y<h;y++)for(let x=0,i=(y+y0)*sw+x0,j=y*w;x<w;x++,i++,j++)SUA[j]=(4*H[i]+2*(H[i-1]+H[i+1]+H[i-sw]+H[i+sw])+H[i-sw-1]+H[i-sw+1]+H[i+sw-1]+H[i+sw+1])/16;for(let y=0;y<h;y++)for(let x=0,i=(y+y0)*sw+x0,j=y*w;x<w;x++,i++,j++)H[i]=SUA[j]}}
let sur0=null,tra=0,chapT=0;function surco(Nn,moj){const b=E3.bot,P={x:b.x,y:b.y,r:b.r},O=sur0&&Math.hypot(P.x-sur0.x,P.y-sur0.y)<26&&Math.abs(P.r-sur0.r)<14?sur0:P;if(O==P)tra=0;sur0=P;if(!H.length||Nn<.05)return;let y0=1e9,y1=-1;const p=(moj?3.1:1.1)*Nn,L_=Math.hypot(P.x-O.x,P.y-O.y),dir=Math.sign(P.y-O.y)||0,pasos=Math.max(1,Math.ceil((Math.hypot(P.x-O.x,P.y-O.y)+Math.abs(P.r-O.r)*GR_*117*b.s)/.7));
 /* se rellena todo lo que barrió desde la última vez, así la huella es una banda continua y no una fila de rayas */
 for(let n=1;n<=pasos;n++){const f=n/pasos,D=tra+L_*f,hon=(moj?1:.12+.88*sm(0,20,D))*(moj?.86+.28*vn(D*.055,3):1+.26*Math.sin(D*.62+2.4*vn(D*.11,3)))*p,x=O.x+(P.x-O.x)*f,y=O.y+(P.y-O.y)*f,a=(O.r+(P.r-O.r)*f)*GR_,c=Math.cos(a),s=Math.sin(a);for(let S=0;S<=150;S+=.8/b.s){const k=(S-118)*b.s,X=Math.round(mx(x+c*k)-sx0),Y=Math.round(my(y+s*k));if(X<3||Y<3||X>sw-4||Y>sh-4)continue;const i=Y*sw+X,bo=S<7||S>143;
   const en=moj?sm(0,30+26*vn(S*.045,3),D-20*vn(S*.03,9)):1;/* la botella se va apoyando: la huella nace de a poco y a trozos, nunca con un canto recto */if(bo){const q=(moj?1.35*Math.pow(vn(X*.16,Y*.09),2.2):.35+1.5*Math.pow(vn(X*.23,Y*.17),1.5))*en*Nn*(1-Math.abs(S<8?S-1:S-149)/7);if(q>0&&H[i]>-.35&&H[i]<q)H[i]=q}else{/* el canto del fondo y el hombro marcan más, y el vidrio peina la arena en el sentido en que rueda */const q=en*hon*(.50+.45*vn(X*.05,Y*.05)+.20*vn(X*.33,Y*.27)+(.10+.38*vn(S*.05,D*.02+4))*Math.pow(.6*vn(S*.21+3*vn(S*.04,D*.02),D*.025)+.4*vn(S*.47+7,D*.04),1.3)+.45*Math.exp(-Math.pow((S-14)/5,2)))*(moj?sm(0,13+8*vn(Y*.11,S<75?2:6),Math.min(S-7,143-S)):sm(0,9,Math.min(S-7,143-S)));H[i]+=(-q-H[i])*(H[i]>-q?.75:.18)}DG[i]=Math.min(.55,DG[i]+.05*en);
   if(n==pasos&&dir&&!bo&&(!moj||Nn>=1.5)){const Z=Math.round(my(y+s*k)+dir*c*8),jx=Math.round(X-dir*s*8);if(Z>2&&Z<sh-3&&jx>2&&jx<sw-3){const j=Z*sw+jx;if(H[j]>-.2)H[j]=Math.max(H[j],.9*Nn*Math.pow(vn(X*.14,Y*.2),1.6))}}
   y0=Math.min(y0,Y);y1=Math.max(y1,Y)}}if(y1>=0&&(!moj||Nn>=1.5))/* rodando estampa muchas veces: alisar en cada una borraba la huella, y cada tantas dejaba rayas parejas */suaviza(mx(P.x)-sx0-125*b.s,y0-2,mx(P.x)-sx0+125*b.s,y1+2);
 tra+=L_;if(y1>=0){alive=true;touch(y0-12,y1+12)}}
/* la arena removida se asienta: los filos de la huella se derrumban y queda una cuna suave */
function asienta(){const b=E3.bot,R=125*b.s;const y=my(b.y);relax(mx(b.x)-sx0-R,y-70,mx(b.x)-sx0+R,Math.min(sh,y+150),5);touch(y-72,y+152)}
/* resortes: nada se mueve en línea recta ni se detiene en seco */
const RES=[];const muelle=(o,k,a,{w=9,z=.78,v=0}={})=>{let r=RES.find(r=>r.o==o&&r.k==k);if(!r)RES.push(r={o,k,v});Object.assign(r,{a,w,z});return r};const quieto=(...ks)=>{for(let i=RES.length;i--;)if(!ks.length||ks.includes(RES[i].o))RES.splice(i,1)};
let ANI=[];const anima3=(ms,f)=>new Promise(ok=>ANI.push({t:0,d:ms/1000,f,ok}));
let bucle3=0,reloj3=0;const quieta3=()=>!RES.length&&!ANI.length&&!E3.bot.fis&&!E3.bot.flo&&!E3.cor.lib;
/* el corcho vuela, bota y rueda hasta pararse */
function vuela(dt){const c=E3.cor;if(!c.lib)return;c.vz-=900*dt;c.x+=c.vx*dt;c.y+=c.vy*dt;c.z+=c.vz*dt;c.r+=c.vr*dt;c.pt+=(c.vp||0)*dt;c.ps+=Math.hypot(c.vx,c.vy)/12*dt;if(c.z<=0){c.z=0;if(c.vz<-70){pisa(.42*Math.min(1,-c.vz/300),c.x);surcoCorcho(c,Math.min(1,-c.vz/260));c.vz*=-.36;c.vx*=.7;c.vy*=.7;c.vr*=.5;c.vp=(c.vp||0)*-.4}else{c.vz=0;c.vp=0;{const q=Math.round(c.pt/Math.PI)*Math.PI;c.pt+=(q-c.pt)*(1-Math.exp(-14*dt))}const f=Math.exp(-6*dt);c.vx*=f;c.vy*=f;c.vr*=f;if((c.tr=(c.tr||0)+Math.hypot(c.vx,c.vy)*dt)>2.2){c.tr=0;estampa(c.x,c.y,c.r,12*c.s,10*c.s,.75,0)}if(Math.hypot(c.vx,c.vy)<3){c.lib=false;estampa(c.x,c.y,c.r,12.4*c.s,10*c.s,1.7,.8)}}}}
function paso3(ms){bucle3=0;if(!B3?.ok||!B3.on)return;if(LIG.n>1&&ms/1000-pasoT<.029)return corre3();const dr=ms/1000-pasoT,dt_=Math.min(.135,Math.max(.001,dr)),pasos=Math.ceil(dt_/.045),dt=dt_/pasos;pasoT=ms/1000;
 /* si al teléfono le cuesta, la botella baja un solo escalón de nitidez, y solo la próxima vez que esté fuera de la vista: cambiarla a la vista se notaba como un estirón */if(reposo3)reposo3=0;else if(dr>.001&&dr<.2){B3.me=(B3.me??.0125)*.92+dr*.08;if(++B3.nm>40&&B3.me>.0235&&LIG.n<2||LIG.n>1&&B3.q>.9)B3.qN=.82}
 if(B3.qN&&!E3.vis){B3.q=B3.qN;B3.qN=0;B3.nm=-1e9}
 /* si el teléfono va lento se dan varios pasos por cuadro: la botella llega cuando llega la ola y no en cámara lenta */for(let v=0;v<pasos;v++){E3.t+=dt;
 for(const r of [...RES]){const n=Math.ceil(dt/.008);for(let i=0;i<n;i++){const h=dt/n;r.v+=((r.a-r.o[r.k])*r.w*r.w-2*r.z*r.w*r.v)*h;r.o[r.k]+=r.v*h}if(Math.abs(r.v)<.004*Math.max(1,Math.abs(r.a))&&Math.abs(r.a-r.o[r.k])<.0015*Math.max(1,Math.abs(r.a))){r.o[r.k]=r.a;RES.splice(RES.indexOf(r),1)}}
 for(const a of [...ANI]){a.t+=dt;const k=Math.min(1,a.t/a.d);a.f(k,dt);if(k>=1){ANI.splice(ANI.indexOf(a),1);a.ok()}}
 fisica(dt);if(!E3.bot.fis&&!E3.bot.flo)rodar(dt);vuela(dt);{const o=E3.hoja;if(o.on&&o.lazo>.3){const H=o.dentro?dentro3():o;cintaF(dt,radio(o),{...H,z:o.dentro?H.z:H.z+radio(o)*H.k},Math.max(.25,Math.min(1,(o.lazo-.3)/.5)))}}}encuadra();pinta3();if(!quieta3()||E3.sigue)corre3();else if(E3.vis&&scene==7&&!document.hidden)reloj3=setTimeout(()=>{reposo3=1;corre3()},document.activeElement?.matches?.('textarea,input')?90:24)}
addEventListener('visibilitychange',()=>{if(!document.hidden)toca3()});let reposo3=0;
const corre3=()=>{if(!bucle3&&B3?.on)bucle3=requestAnimationFrame(paso3)};
const toca3=()=>{if(!B3?.on)return;clearTimeout(reloj3);cancelAnimationFrame(bucle3);bucle3=0;pasoT=performance.now()/1000;corre3()};
/* enciende o apaga la escena en 3D; si el teléfono no puede, queda la foto de la botella */
function bote3(on){if(!B3)return;respira(false);B3.on=on&&B3.ok;B3.cv.style.visibility=B3.on?'visible':'hidden';$('#bot').classList.toggle('foto',!B3.on);if(!B3.on){RES.length=ANI.length=0;E3.bot.fis=E3.bot.flo=false;cancelAnimationFrame(bucle3);clearTimeout(reloj3);bucle3=0;camCero()}else toca3()}
/* la hoja con lo que de verdad se escribió: se copia tal cual está en pantalla */
/* los renglones tal como los partió el navegador */
function renglones(e){const r=document.createRange(),L=[];let y=null;const w=document.createTreeWalker(e,4);for(let n;n=w.nextNode();)for(let i=0;i<n.data.length;i++){r.setStart(n,i);r.setEnd(n,i+1);const b=r.getBoundingClientRect();if(b.width&&n.data[i].trim()&&(y===null||Math.abs(b.top-y)>b.height*.5)){y=b.top;L.push('')}if(L.length)L[L.length-1]+=n.data[i]}return L.map(s=>s.trim()).join('\n')}
function copiaHoja(){const k=2.6,c=document.createElement('canvas'),K=$('#carta'),R0=K.getBoundingClientRect(),u=U;c.width=HO.W*k;c.height=HO.H*k;const x=c.getContext('2d');x.scale(k,k);x.drawImage(CARDI,0,0,HO.W,HO.H);const at=e=>{let l=0,t=0;for(let n=e;n&&n!=K;n=n.offsetParent){l+=n.offsetLeft;t+=n.offsetTop}return[l/u,t/u,e.offsetWidth/u,e.offsetHeight/u]},fo=(e)=>{const s=getComputedStyle(e);x.font=`${s.fontWeight} ${parseFloat(s.fontSize)/u}px ${s.fontFamily}`;x.fillStyle=s.webkitTextFillColor&&s.webkitTextFillColor!='rgba(0, 0, 0, 0)'?s.webkitTextFillColor:s.color;return{fs:parseFloat(s.fontSize)/u,lh:parseFloat(s.lineHeight)/u||parseFloat(s.fontSize)/u*1.2,al:s.textAlign}};
 const parte=(t,w)=>{const L=[];for(const p of t.split('\n')){let l='';for(const q of p.split(/(?<=\s)/)){if(l&&x.measureText((l+q).trimEnd()).width>w){L.push(l.trimEnd());l=q}else l+=q}L.push(l.trimEnd())}return L};
 const pon=(e,t,pad=0)=>{const [l,p,w]=at(e),f=fo(e),L=t.includes('\n')?t.split('\n'):parte(t,w-pad*2+3);x.textBaseline='middle';x.textAlign=f.al=='center'?'center':'left';L.forEach((s,i)=>x.fillText(s,f.al=='center'?l+w/2:l+pad,p+f.lh*(i+.5)))};
 if(modo=='escribir'||LIBRO){const T=$('#m-t'),[l,t,w,h_]=at(T),f=fo(T);x.save();x.beginPath();x.rect(l,t,w,h_);x.clip();x.textAlign=f.al=='center'?'center':'left';x.textBaseline='middle';const col=x.fillStyle;const L=parte(T.value,w-8),off=T.scrollTop/u;for(let i=0;i<Math.ceil((h_+off)/f.lh);i++){x.fillStyle='rgba(20,93,147,.24)';x.fillRect(l,t+f.lh*(i+1)-1-off,w,1);x.fillStyle=col;if(L[i])x.fillText(L[i],f.al=='center'?l+w/2:l+4,t+f.lh*(i+.5)-off)}x.restore();const s=$('.firma span');pon(s,s.textContent);const F=$('#m-f'),[a,b,,d]=at(F);fo(F);x.textAlign='left';x.textBaseline='middle';x.fillText(F.value,a,b+d/2);x.fillStyle='rgba(20,93,147,.4)';x.fillRect(a,b+d-1,at(F)[2],1)}
 else for(const e of [$('#m-h'),$('#m-p')])pon(e,renglones(e));
 B3.sube(0,B3.TA,c)}
let CARDI=null;const CARDR='CARDIMG';
const enSuelo=()=>{Object.assign(E3.hoja,{on:true,L:0,r0:26,esp:5,sp:0,k:1,z:0,r:.7,sk:16,lazo:0,moño:1,dentro:0,encima:false,pi:0,ap:0,le:0});ejeHoja()};
/* el rollo avanza sobre la hoja: su eje está siempre en la línea de contacto */
function ejeHoja(){const o=E3.hoja,a=.7*GR_,y=HO.cy+HO.H/2-HO.o-o.L-HO.cy;o.x=HO.cx-Math.sin(a)*y;o.y=HO.cy+Math.cos(a)*y;o.r=.7}
const vidrioS=(v=1)=>{suena('vidrio',{v:.45*v,x:E3.bot.x,r:.95});buzz(8)},corchoS=(tapa)=>{tapa?suena('tapa',{v:.36,x:E3.bot.x,r:.9}):suena('corcho',{v:.55,x:E3.bot.x});buzz(14)};
const saltaCorcho=()=>{const b=E3.bot,c=E3.cor,a=b.r*GR_,s=130*b.s;Object.assign(c,{suelto:true,x:b.x+Math.cos(a)*s,y:b.y+Math.sin(a)*s,z:b.z,r:b.r,s:b.s,ps:b.ps});corchoS()};
/* para guardar el mensaje la botella gira sobre la arena y queda con el cuello hacia el papel */
const bocY=()=>Math.min(596,390+HU/2-118*1.2-16),BOC=()=>({x:184,y:bocY(),z:0,r:-81,s:1.2});
const PESO={r:{w:3.1,z:.66},x:{w:3.5,z:.84},y:{w:3,z:.84},s:{w:5,z:1},z:{w:7,z:.7}},alza=(q,o={})=>{for(const k in q)muelle(E3.bot,k,q[k],{...PESO[k],...o})},golpe=(k,v)=>{const r=RES.find(r=>r.o==E3.bot&&r.k==k)||muelle(E3.bot,k,E3.bot[k],{w:9,z:.5});r.v+=v};
const eje=d=>{const b=E3.bot,a=b.r*GR_;return[b.x+Math.cos(a)*d*b.s,b.y+Math.sin(a)*d*b.s]},gira=(a,b,k)=>a+(b-a)*k;
/* una mano no arranca ni frena de golpe, y nunca va perfectamente recta */
const mano=k=>k*k*k*(k*(k*6-15)+10),pulso=(t,s)=>(vn(t*2.6+s,s)-.5)*2;
/* gira apoyada en la arena: al deslizarse también rueda un poco y deja su marca */
/* al levantarse, los bordes del hueco se derrumban y la huella vieja queda apenas insinuada */
function alisa(){const b=E3.bot,R=135*b.s,x0=Math.max(1,Math.round(mx(b.x)-sx0-R)),x1=Math.min(sw-2,Math.round(mx(b.x)-sx0+R)),y0=Math.max(1,Math.round(my(b.y)-70)),y1=Math.min(sh-2,Math.round(my(b.y)+78));if(!alive)return;anima3(1500,(k,dt)=>{const q=Math.exp(-dt*1.7);for(let y=y0;y<=y1;y++){const v=Math.min(1,(y-y0)/16,(y1-y)/16);for(let x=x0,i=y*sw+x0;x<=x1;x++,i++)if(H[i]||DG[i]){const z=1-(1-q)*Math.max(0,Math.min(v,(x-x0)/34,(x1-x)/34));H[i]*=z;DG[i]*=z}}touch(y0,y1)})}
function acomoda(q,o){const b=E3.bot;alisa();alza(q,o);let r=b.r,y=b.y,m=0;return anima3(1900,(k,dt)=>{b.ps+=(b.y-y)/(28.2*b.s)*.85+(b.r-r)*GR_*.55;b.av+=(b.r-r)*.05;m+=Math.abs(b.r-r)+Math.abs(b.y-y)*.4;r=b.r;y=b.y;}).then(asienta)}
/* mientras espera, la arena va cediendo bajo su peso y el vidrio se acomoda: vaivenes mínimos, cada vez distintos */
function respira(on){const b=E3.bot;if(respira.a){ANI.splice(ANI.indexOf(respira.a),1);respira.a=null}if(!on)return;let r0=0,p0=0,t=0;const s=rnd(0,60);ANI.push(respira.a={t:0,d:1e9,ok(){},f:(_,dt)=>{t+=dt;const k=sm(0,1.2,t),r=k*((vn(t*.55+s,2)-.5)*2.6+(vn(t*1.4+s,8)-.5)*.7),p=k*(vn(t*.42+s,5)-.5)*.34;b.r+=r-r0;b.ps+=p-p0;b.om=(p-p0)/Math.max(dt,.001);r0=r;p0=p}})}
/* el corcho sale girando, bota y se queda cerca */
function destapa(vx,vy){const c=E3.cor;saltaCorcho();Object.assign(c,{lib:true,marca:0,pt:0,vx,vy,vz:250,vr:210,vp:7.5})}
/* y vuelve: se levanta, se alinea con la boca y entra a presión, con un último empujón */
async function tapa(){const c=E3.cor,b=E3.bot;c.lib=false;quieto(c);const x=c.x,y=c.y,z=c.z,p=c.ps,s0=c.s,t0=((c.pt%6.2832)+9.4248)%6.2832-3.1416,r=((c.r-b.r)%360+540)%360-180;await anima3(430,k=>{const e=mano(k),[X,Y]=eje(133);c.x=gira(x,X,e);c.y=gira(y,Y,mano(clamp(k*1.08)));c.z=gira(z,b.z+2,e)+46*Math.sin(k*Math.PI);c.r=b.r+r*(1-mano(clamp(k*1.25)));c.pt=t0*(1-mano(clamp(k*1.25)));c.s=gira(s0,b.s,e);c.ps=p+1.1*k});
 c.suelto=false;c.pt=0;c.d=30;c.ps=0;await anima3(300,k=>{const u=1-Math.pow(1-k,2.6);c.d=30-30*u;c.ps=1.3*u});corchoS(true);golpe('y',34);golpe('r',-5)}
/* El papel guardó la curva de la mano: la orilla se levanta, dobla y el frente corre a velocidad casi pareja mientras el rollo engorda.
   La velocidad sale de una fuerza y un roce, no de una curva dibujada; por eso arranca lento, crece sin tirones y al final sigue de largo */
/* la huella del papel. Al enrollarse, el rollo aprieta la arena que la hoja tapaba: queda una cama lisa, con vetas de cada vuelta y un cordón en los costados.
   ya, yb: tramo que acaba de recorrer · f: cuánto pesa */
const HP=167;let hIni=0;function huella(ya,yb,f){if(!H.length)return;const cx=mx(E3.hoja.x)-sx0,a=Math.max(3,Math.round(Math.min(ya,yb))),b=Math.min(sh-4,Math.round(Math.max(ya,yb)));if(b<a)return;for(let Y=a;Y<=b;Y++){const bo=c=>HP-3+13*(vn(Y*.028,c)-.5)+5*(vn(Y*.16,c+5)-.5),wl=bo(3),wr=bo(41),gl=sm(.22,.62,vn(Y*.045,17)),gr=sm(.22,.62,vn(Y*.045,63));for(let X=Math.max(3,Math.ceil(cx-wl-9)),e=Math.min(sw-4,cx+wr+9);X<=e;X++){const u=X-cx,d=Math.min(u+wl,wr-u),i=Y*sw+X;if(OB[i])continue;/* la primera orilla tampoco es recta */const n=sm(0,13,Math.abs(Y-hIni)-15*vn(X*.035,8)-5*vn(X*.19,2));if(n<=0)continue;if(d>0){const q=-f*n*(.62+.34*vn(X*.05,Y*.06)+.75*Math.pow(vn(X*.013+9,Y*.17),2.2))*sm(0,11,d);if(H[i]>q)H[i]=q;DG[i]=Math.max(DG[i],.20*f*n)}else{const q=f*n*1.25*(u<0?gl:gr)*Math.exp(-Math.pow((d+3.4)/2.5,2))*(.2+1.2*vn(X*.21,Y*.11));if(H[i]<q){H[i]=q;DG[i]=Math.max(DG[i],.34*f*n)}}}}alive=true;touch(a-2,b+2)}
/* donde el rollo se queda quieto, su peso abre una cuna a lo largo: más honda en unos tramos que en otros */
function cuna(f,y=E3.hoja.y){if(!H.length)return;const o=E3.hoja,cx=mx(o.x)-sx0,cy=my(y)+1.5,R=Math.max(7,radio(o)*.62),A=HP+2,s=Math.sin(o.r*GR_);for(let u=-A;u<=A;u++){const X=Math.round(cx+u),z=sm(0,20,A-Math.abs(u))*(.45+.8*vn(u*.021,4)),c=cy+u*s+5*(vn(u*.024,7)-.5),w=R*(.7+.55*vn(u*.04,2));if(X<3||X>sw-4)continue;for(let Y=Math.max(3,Math.ceil(c-w-7)),e=Math.min(sh-4,c+w+7);Y<=e;Y++){const i=Y*sw+X,d=Math.abs(Y-c)-w;if(OB[i])continue;if(d<0){const q=-1.8*f*z*Math.sqrt(1-Math.pow(1+d/w,2))*(.8+.35*vn(X*.3,Y*.3));if(H[i]>q)H[i]=q;DG[i]=Math.max(DG[i],.24)}else{const q=1.5*f*z*Math.exp(-Math.pow((d-2.2)/2.1,2))*Math.pow(vn(X*.11,Y*.09),1.4)*(Y>c?1.2:.8);if(H[i]<q){H[i]=q;DG[i]=Math.max(DG[i],.36)}}}}alive=true;suaviza(cx-A,cy-R*2-8,cx+A,cy+R*2+8);touch(cy-R*2-12,cy+R*2+12)}
function enrolla(){const o=E3.hoja;let hy=hIni=my(HO.cy+HO.H/2-HO.o)+4;return new Promise(ok=>{let v=0,t=0,n=0;const sd=rnd(0,50),hs=sostiene('papel',.48);const a={t:0,d:1e9,ok(){},f:(_,dt)=>{t+=dt;hs.pon(.12+v/300);const p=o.L/HO.vis,ti=.90+.22*vn(o.L*.011+sd,sd),/* arranca despacio, toma vuelo y va cediendo al final: el rollo pesa cada vez más */meta=(78+215*sm(0,.34,p)-150*sm(.60,1,p))*ti,m=1+p*.9;v+=(meta-v)*(1-Math.exp(-dt*5.5/m));o.L=Math.min(HO.vis,o.L+v*dt);const q=o.L/HO.vis;
   o.r0=27-13*sm(0,.9,q);o.esp=5.6-1.1*sm(.2,1,q);o.fl=1.12-.34*sm(.3,1,q);o.sk=13*Math.sin(t*1.7+sd)*sm(0,.15,q)*(1-sm(.7,1,q));ejeHoja();{const y=my(o.y);if(hy-y>=1){huella(y,hy,.75+.45*q);hy=y}}if(!n){n=1;buzz(6)}if(q>=1){hs.pon(.25);setTimeout(()=>hs.fin(),420);ANI.splice(ANI.indexOf(a),1);sigueRodando(v);ok(v)}}};ANI.push(a)})}
/* ya sin hoja por delante, el rollo sigue rodando por su propio impulso hasta que la arena lo para, y la última orilla queda a la vista */
function sigueRodando(v){const o=E3.hoja;let w=v,fal=Math.max(6,(2.25+o.sp)*radio(o));const la=w/fal;let hy=my(o.y);return new Promise(ok=>{const a={t:0,d:1e9,ok(){},f:(_,dt)=>{const R=radio(o);w=fal*la;const ds=fal*(1-Math.exp(-la*dt));fal-=ds;o.y-=ds;o.sp-=ds/R;o.le=Math.min(1,(o.le||0)+dt*1.6);/* la cuna queda donde va a detenerse; una vez en el aire ya no toca la arena */if(hy!=null){const y=my(o.y);if(hy-y>=1){huella(y,hy,1.2);hy=y}if(fal<9){cuna(1,o.y-fal);hy=null}}if(fal<.35){ANI.splice(ANI.indexOf(a),1);ok()}}};ANI.push(a)})}
/* al abrirse, el peso de la hoja la tiende; las últimas vueltas corren y la orilla cabecea antes de rendirse */
async function desenrolla(){const o=E3.hoja,sd=rnd(0,50);let hy=hIni=my(o.y);let n=0;const hs=sostiene('papel',.48);await new Promise(ok=>{let v=0,t=0;const a={t:0,d:1e9,ok(){},f:(_,dt)=>{t+=dt;hs.pon(.12+v/310);const p=1-o.L/HO.vis,meta=Math.min((95+225*sm(0,.30,p))*(.90+.22*vn(o.L*.011+sd,sd)),o.L*3.1+3);v+=(meta-v)*(1-Math.exp(-dt*6));o.L=Math.max(0,o.L-v*dt);const q=1-o.L/HO.vis;o.r0=10+17*sm(0,.8,q);o.esp=4.2+1.4*sm(0,.6,q);o.fl=.5+.5*sm(0,.5,q);o.sk=12*Math.sin(t*1.6+sd)*sm(0,.15,q)*(1-sm(.65,1,q));ejeHoja();/* el rollo va delante de la hoja y deja su cordón de arena a los lados */{const y=my(o.y);if(y-hy>=1){huella(hy,y,1.2-.4*q);hy=y}}if(o.L<=1.2){hs.fin();suena('papel2',{v:.28,d:.5,r:.9});ANI.splice(ANI.indexOf(a),1);ok()}}};ANI.push(a)});
 const L=o.L;await anima3(260,k=>{o.L=L*(1-mano(k));ejeHoja()});o.L=0}
/* apretar y atar: la hoja se ciñe, la cinta da la vuelta y el moño se abre */
function ata(){const o=E3.hoja,r0=o.r0,e0=o.esp,f0=o.fl;CI.A=null;suena('cruje',{v:.34,t:.3,d:.8,r:.85});return anima3(1150,k=>{o.lazo=k<.6?.74*(k/.6):.74+.26*sm(.6,.8,k);/* la cinta jala y el papel cede: primero de golpe y luego un poco más */const a=sm(.30,.62,k)*.8+.2*sm(.66,.9,k);o.r0=gira(r0,5,a);o.esp=gira(e0,2.3,a);o.fl=gira(f0,.25,a);o.ap=sm(.42,.70,k)*(1+.35*Math.sin(clamp((k-.6)/.3)*Math.PI));const m=clamp((k-.60)/.40);o.moño=1-Math.exp(-m*4.6)*Math.cos(m*7.5)*(1-m*.2)})}
/* de la arena a la botella: sube, se inclina buscando la boca, y entra. Adentro ya no hay dibujo: lo empuja la mano, el cuello lo roza,
   el moño se aprieta al pasar, y al soltarlo resbala, golpea el fondo, rebota apenas y se recuesta en el vidrio */
function pasa(A,ms,ida){const o=E3.hoja,b=E3.bot,sp=A.sp||0,sd=rnd(0,40);let F0=null;const K1=()=>kD*b.s,vuelo=(f,F)=>{const [[Mx,My],[Cx,Cy],Fr,Fz,Fk]=F;if(o.dentro){o.dentro=0;o.encima=true}const e=mano(clamp(f*.93+.07*f)),i=1-e,te=1-Math.pow(f,3);
   o.x=i*i*A.x+2*i*e*Cx+e*e*Mx+pulso(f*2,sd)*3*te*Math.sin(f*Math.PI);o.y=i*i*A.y+2*i*e*Cy+e*e*My+pulso(f*2,sd+9)*3*te*Math.sin(f*Math.PI);o.k=gira(1,Fk,mano(clamp(f*1.3)));const g=mano(clamp((f-.04)/.84));o.r=gira(.7,Fr,g)+2.6*Math.sin(f*5)*(1-f);o.z=gira(0,Fz-radio(o)*Fk,e)+92*Math.sin(Math.PI*Math.pow(f,.8));o.pi=.46*Math.sin(Math.PI*Math.pow(f,1.25))*(1-.2*f);o.sp=sp+.35*Math.sin(f*Math.PI)},
  boca=()=>[eje(FUE-118),eje(FUE-23),b.r,b.z,K1()];
 if(ida)return anima3(ms*.62,k=>vuelo(k,boca())).then(()=>new Promise(ok=>{o.dentro=1;o.encima=false;o.pi=0;o.k=kD;o.seno=FUE;b.al=b.av=0;suena('papel2',{v:.48,r:1.15});let v=-250,t=0,roz=0,fondo=0,hecho=0;vidrioS(.28);golpe('r',2);const a={t:0,d:1e9,ok(){},f:(_,dt)=>{const n=Math.ceil(dt/.004),h=dt/n;t+=dt;
   for(let i=0;i<n;i++){const s=o.seno,cu=Math.exp(-Math.pow((s-206)/15,2)),mano_=s>150;/* mientras la mano empuja: se traba y suelta en la boca */
    if(mano_){const meta=-(205+30*vn(t*3+sd,sd))*(1-.30*cu);v+=(meta-v)*(1-Math.exp(-h*9))}else v+=(-120-v*1.1)*h*1.0;/* suelto: cae por el vidrio inclinado y roza */
    if(!mano_&&fondo)v-=Math.sign(v)*Math.min(Math.abs(v),240*h);o.seno+=v*h;o.moño=1-.42*cu;b.av+=(vn(t*9,sd)-.5)*h*30*(s<190?1:0);
    if(o.seno<FON){o.seno=FON;const g=-v;if(!fondo){vidrioS(.55);golpe('y',g*.10);golpe('r',g*.012)}v=g*.26;b.av+=g*.012;if(++fondo>2||g<26){v=0;hecho=1}}}
   if(s_(o.seno)&&!roz)roz=1;o.sp+=v*.0009*Math.sin(t*9)*dt*60*.1;if(fondo&&!a.ya){a.ya=1;ok()}if(hecho||t>3){o.seno=Math.max(FON,o.seno);ANI.splice(ANI.indexOf(a),1);ok()}}},s_=s=>s<250;ANI.push(a)}));
 /* al sacarlo: un par de tirones cortos y luego sale de una vez */
 return anima3(ms*.42,k=>{const e=mano(k)*.94+.06*k;o.seno=gira(FON,FUE,e);o.moño=1-.42*Math.exp(-Math.pow((o.seno-206)/15,2))}).then(()=>{F0=boca();return anima3(ms*.62,k=>vuelo(1-k,F0))}).then(()=>{o.pi=0})}
async function zarpar3(){busy=true;$('#f7').classList.remove('show');fadeL('#e-bot');const b=E3.bot,o=E3.hoja,K=$('#carta');finLlega();copiaHoja();dvT=dpT=0;for(const e of [$('#m-va'),$('#m-no')])e.animate([{opacity:1},{opacity:0}],{duration:160,fill:'forwards'});await wait(180);
 enSuelo();o.encima=true;E3.sigue=true;toca3();await nap();K.style.visibility='hidden';grit=null;
 /* mientras el papel se enrolla, la botella se destapa y gira hacia él: todo es un mismo movimiento */
 const rueda=enrolla();await wait(190);suena('tira',{v:.46,x:b.x,d:.45});await wait(330);destapa(14,74);while(o.L<250)await wait(30);const gir=acomoda(BOC());await rueda;respira(true);
 ata();await wait(1010);await pasa({x:o.x,y:o.y,sp:o.sp},1450,true);await gir;await wait(90);await tapa();
 $('#m-t').value='';/* un respiro: la botella queda en la arena, con el mensaje adentro, y recién entonces la marea empieza a subir */
 await wait(60);await marea();
 b.flo=false;E3.vis=false;E3.sigue=false;pinta3();sandClear();modo='enviado';REST[7]=[];settle(7);dv=dp=0;for(const e of [$('#m-va'),$('#m-no')])e.getAnimations().forEach(a=>a.cancel());$('#m1').hidden=true;$('#f7a').hidden=$('#f7c').hidden=true;$('#f7b').hidden=false;$('#bot').hidden=true;bote3(false);HINT[7]();$('#f7').classList.add('show');busy=false}
/* si algo la toma mientras todavía se mece en su hueco, el vaivén se suelta y no pelea con el movimiento nuevo */const finLlega=()=>{const a=E3.an;if(!a)return;E3.an=null;const i=ANI.indexOf(a);if(i>=0)ANI.splice(i,1);seca3();a.li()};
/* el vidrio mojado se va secando al aire */
function seca3(){const b=E3.bot;if(b.mo>.01&&B3?.on&&scene==7){b.mo*=.9;setTimeout(seca3,220)}else b.mo=0}
const aFlote=(q={})=>{finLlega();const b=E3.bot;RES.splice(0,RES.length,...RES.filter(r=>r.o==CAM));Object.assign(b,{vx:0,vy:0,om:0,w:0,zv:0,vpi:0,pi:0,ro:0,dx:0,dy:0,gi:0,vira:0,libre:0,rem:1,osc:1,ed:null,va:0,ag:0,meta:null,flo:true},q)};
/* la ola sube sin prisa, la moja, la levanta y la hace girar; se queda un momento flotando a su aire y la resaca se la lleva mar adentro */
async function marea(){respira(false);const b=E3.bot,s0=b.s,lado_=Math.random()<.5?-1:1;aFlote();clearL();const sube=surge(Math.min(HU-6,my(b.y)+215),2.5);let t=0,ido=false,va=0;b.libre=1;b.vira=0;
 const viaje=new Promise(ok=>{const a={t:0,d:1e9,ok(){},f:(_,dt)=>{t+=dt;const D=borde(b.x)-b.y;if(b.ag>.45)va+=dt;b.gi=lado_*(4.6*sm(.2,1.5,va)*(1-.55*sm(2.6,4.4,va))+2.2*Math.sin(va*1.7));b.vira=-lado_*2.3*sm(.1,1.4,va);/* la corriente crece de a poco; si el filo la alcanza, jala más */
   const m=sm(.5,3,va);b.dy=-(10+250*m)-(va>1.1?Math.max(0,120-D)*2.4:0);b.dx=lado_*46*Math.sin(va*1.1)+(195-b.x)*.5;if(!ido&&va>1.25){ido=true;surge(null,4.3)}
   if(b.y<-(HU-780)/2-165*b.s||t>13){ANI.splice(ANI.indexOf(a),1);ok()}}};ANI.push(a)});await viaje;while(flood)await wait(60)}
/* así llega: entra flotando detrás de la ola, rodando sobre su eje y girando a su aire. El agua la sube un poco más allá de su sitio, y al retirarse la suelta:
   la resaca la hace rodar playa abajo, de vuelta hacia el mar, y va dejando su huella hasta que la arena la frena. Al final se mece en su propio hueco */
function llegar(){const b=E3.bot,[X,Y,R,S]=BOTE[modo],lado_=Math.random()<.5?-1:1,sub_=-(modo=='leer'?118:58),X0=X-lado_*13,Y0=Y+sub_,R0=R+lado_*13;E3.sigue=true;Object.assign(b,{x:195+lado_*rnd(50,95),y:-(HU-780)/2-150,r:R+lado_*rnd(125,165),s:S,z:6,wa:1,ov:0,gr:0,mo:0,libre:0});aFlote({vy:120,wa:1,meta:{r:R0,k:0},vira:lado_*1.5});toca3();let t=0,fin=0,m=null;E3.cerca_=false;
 return E3.llega=new Promise(ok=>{const a=E3.an={t:0,d:1e9,ok(){},li:ok,f:(_,dt)=>{t+=dt;const dx=X0-b.x,dy=Y0-b.y,d=Math.hypot(dx,dy),D=borde(b.x)-b.y,A=agua3(b.x,b.y,E3.t,b),pu=clamp(1.02+A.y*.016+.10*Math.sin(t*1.3),.35,1.75);/* la cresta que pasa por debajo la empuja; el valle la deja atrás */E3.cerca_=d<150;
   if(!m){b.meta.k=sm(640,210,d);b.rem=.55+.6*sm(20,220,d);b.osc=.95+.75*sm(10,200,d);b.vira=lado_*(.25+.7*sm(40,260,d))}
   if(b.ag>.10&&!m){const v=Math.min(280,d*1.9)*pu,al=clamp((D-40)/70);b.dx=dx/(d||1)*v;b.dy=dy/(d||1)*v*(dy>0?al:1);b.gi=lado_*-.35*sm(120,400,d)}
   else if(t>1){/* el agua la soltó: desde aquí manda la arena. Velocidad y freno salen de la distancia que falta; el rumbo se corrige porque una punta frena antes que la otra */
    if(!m){b.flo=false;b.zv=0;m={x:b.x,y:b.y,r:b.r,L:Math.max(8,Math.abs(b.y-Y)),q:0,v:0,ho:0,sg:Math.sign(Y-b.y)||-1,s:0,sv:0,g:0,gv:0,gu:0,fa:rnd(0,6.28)};m.v=Math.min(60,Math.abs(b.vy)*(b.vy*m.sg>0?1:.25));m.ex=clamp(b.vx,-160,160);m.ey=clamp(b.vy*m.sg>0?0:b.vy,-160,160);m.er=clamp(b.w/GR_,-120,120);b.vx=b.vy=0;suena('roce',{v:.38,x:b.x,d:2.6,sube:.2,r:.9});pisa(.5,b.x)}
    fin+=dt;const ps0=b.ps,y0=b.y,r0=b.r;/* se acaba de posar poco a poco: el cabeceo y la altura que traía del agua se apagan, no se cortan */b.pi*=Math.exp(-dt*5);b.ro*=Math.exp(-dt*5);b.pit=Math.cos(b.pi);b.z*=Math.exp(-dt*9);
    if(m.q<1){/* la resaca jala a golpes, cada vez con menos agua; después solo queda el roce. Llega a su sitio todavía rodando */const r_=m.q*m.L,golpe=.45+1.1*Math.pow(Math.sin(fin*2.15+.5),2),jala=165*sm(0,.3,fin)*Math.max(0,1-m.q*1.7)*golpe*(.75+.5*vn(r_*.06,7)),falta=m.L-r_,VF=30,roce=m.q<.5?26:Math.max(0,(m.v*m.v-VF*VF)/(2*Math.max(1.2,falta)));m.v=Math.max(VF*.6,m.v+(jala-roce)*dt);m.q=Math.min(1,m.q+m.v*dt/m.L);if(m.q>=1)m.sv=m.v}
    else{/* se pasa un poco, el borde del hueco la devuelve y se mece rodando sobre sí misma, cada vez menos */m.ho+=dt;for(let i=0,h=dt/4;i<4;i++){m.sv+=(-27*m.s-2.1*m.sv)*h;m.s+=m.sv*h}}
    /* no es un cilindro: el cuello es más delgado y pesa menos, así que al rodar se adelanta y se atrasa, y el rumbo llega después que el cuerpo */
    const e=m.q,g=e*e*(3-2*e),in_=.26*(1-Math.exp(-fin/.26))*(1-g),zig=Math.sin(Math.PI*Math.min(1,e*1.02))*Math.sin(b.ps*1.15+m.fa);for(let i=0,h=dt/4;i<4;i++){m.gv+=((g-m.g)*34-m.gv*4.6)*h;m.g+=m.gv*h}m.gu+=((m.sv*.16*lado_)-m.gu)*(1-Math.exp(-dt*5));
    b.x=m.x+(X-m.x)*g+m.ex*in_+4.5*zig;b.y=m.y+(Y-m.y)*e+m.sg*m.s+m.ey*in_*(1-e);b.r=m.r+(R-m.r)*m.g+m.er*in_+4.2*zig+m.gu;
    b.om=(b.y-y0)/(28.2*b.s)/Math.max(dt,.001);b.ps=ps0+(b.y-y0)/(28.2*b.s);b.vx=0;b.vy=(b.y-y0)/Math.max(dt,.001);
    surcoD+=Math.abs(b.y-y0);if(surcoD>.9&&m.q<1){surcoD=0;surco((1.15+.45*m.q)*sm(60,30,Math.abs(b.r-R)),1)}else if(m.q>=1&&!m.ya){m.ya=1;surco(1.5,1);asienta()}b.wa*=Math.exp(-dt*3.4);b.ov*=Math.exp(-dt*5);/* la arena mojada se le pega al rodar y da vueltas con ella */b.gr=Math.min(.60,b.gr+Math.abs(b.om)*dt*.16);b.mo=.9*(1-Math.exp(-fin*4))*Math.exp(-Math.max(0,fin-.8)*.3);rodar(dt);
    if(m.q>=1&&m.ho>1.3&&!m.li){m.li=1;ok()}
    if(m.q>=1&&m.ho>4.2){Object.assign(b,{x:X,y:Y,r:R,z:0,wa:0,ov:0,pit:1,pi:0,ro:0,vx:0,vy:0,om:0,vira:0});ANI.splice(ANI.indexOf(a),1);E3.an=null;if(!busy)E3.sigue=false;E3.llega=null;seca3()}}}};ANI.push(a)})}
/* un cilindro que se clava: hueco redondeado con su misma forma y su mismo rumbo, y alrededor el labio de arena que desplazó. La huella se queda cuando el corcho se levanta */
function estampa(x,y,r,l,w,p,la){if(!H.length)return;const cx=mx(x)-sx0+1.5,cy=my(y)+2.5,a=r*GR_,c=Math.cos(a),s=Math.sin(a),R=Math.ceil(Math.hypot(l,w)+7);for(let v=-R;v<=R;v++)for(let u=-R;u<=R;u++){const X=Math.round(cx+u),Y=Math.round(cy+v);if(X<2||Y<2||X>sw-3||Y>sh-3)continue;const f=(u*c+v*s),g=(-u*s+v*c),dx=Math.abs(f)-l,dy=Math.abs(g)-w,d=Math.hypot(Math.max(dx,0),Math.max(dy,0))+Math.min(Math.max(dx,dy),0),i=Y*sw+X;
  if(d<0){const q=-p*Math.sqrt(Math.max(.12,1-(g/w)**2))*sm(1.5,-6,d)*(.86+.28*vn(X*.5,Y*.5));if(H[i]>q){H[i]=q;DG[i]=Math.min(1,DG[i]+.25)}}else if(la&&d<6){const q=la*p*.62*Math.exp(-Math.pow((d-1.7)/1.9,2))*(.35+1.1*vn(X*.27+3,Y*.27))*(v>0?1.15:.8);if(H[i]>-.3&&H[i]<q){H[i]=q;DG[i]=Math.min(1,DG[i]+.4)}}}
 alive=true;suaviza(cx-R,cy-R,cx+R,cy+R,2);relax(cx-R,cy-R,cx+R,cy+R,2);touch(cy-R-2,cy+R+2)}
function surcoCorcho(c,f=1){estampa(c.x,c.y,c.r,12*c.s*Math.max(.8,Math.abs(Math.cos(c.pt))),10*c.s,2.5*f,1);const n=Math.round(20*f);burst(n,()=>{const a=rnd(0,6.283),v=rnd(14,64)*f;return{x:(mx(c.x)+Math.cos(a)*9)*U,y:(my(c.y)+Math.sin(a)*8)*U,z:0,vx:(Math.cos(a)*v+c.vx*.3)*U,vy:(Math.sin(a)*v*.8+c.vy*.3)*U,vz:rnd(24,120)*f*U,f:1.6,l:rnd(.6,1.3),q:2,s:rnd(.6,1.7)*U,a:0,w:0,g:1,c:SANDC[Math.random()*5|0]}});pisa(.4*f,c.x)}
/* traer: el invitado abre la botella de los novios */
async function abrir3(){busy=true;const b=E3.bot,o=E3.hoja,c=E3.cor,K=$('#carta');$('#abre').hidden=true;fadeL('#e-bot');modo='abierta';carta7();K.style.visibility='hidden';$(LIBRO?'#m1':'#m2').hidden=false;copiaHoja();E3.sigue=true;b.fis=false;finLlega();ANI.length=0;Object.assign(b,{wa:0,ov:0,z:0,pit:1,pi:0,ro:0,flo:false});E3.llega=null;toca3();
 respira(false);vidrioS(.3);acomoda(BOC()).then(()=>modo=='abierta'&&busy&&respira(true));muelle(b,'al',0,{w:7,z:.5});await wait(260);suena('tira',{v:.50,x:b.x,d:.5});await anima3(200,k=>{c.ps=.9*k;c.d=5*k*k});destapa(30,60);await wait(300);papel();
 const A={x:HO.cx,y:HO.cy+HO.H/2-HO.o-HO.vis,sp:o.sp};const va=pasa(A,1250,false);await wait(560);const [bx,by,br,bs]=BOTE.abierta;const vu=acomoda({x:bx,y:by,z:0,s:bs,r:br},{w:4.6});await va;
 const tapon=wait(120).then(tapa);o.L=HO.vis;o.sp=0;o.z=0;o.k=1;o.r=.7;shock(195,o.y,34);cuna(.9);const m0=o.moño,p0=o.sp;await anima3(480,k=>{o.sp=p0*(1-mano(k));o.ap=1-k;o.le=1-k;o.moño=m0*(1-sm(0,.6,k));o.lazo=1-sm(.35,1,k);o.r0=5+5*k;o.esp=2.3+1.9*k;o.fl=.25+.25*k});ejeHoja();await desenrolla();await Promise.all([tapon,vu]);respira(false);RES.length=0;camCero();
 /* la hoja real ocupa su lugar */
 K.style.visibility='';for(const e of $$('#m2>*'))if(e.id!='m-h'&&e.id!='m-p')e.animate([{opacity:0},{opacity:1}],{duration:600});await nap();await nap();o.on=false;
 REST[7]=[CARTA7];seat(7,200);HINT[7]();$('#f7a').hidden=$('#f7b').hidden=true;$('#f7c').hidden=false;$('#f7').classList.add('show');busy=false;E3.sigue=false}
/* deja la botella en su sitio según el momento; si viene del mar, primero flota hasta ahí */
const cardi=async()=>{if(CARDI)return true;const i=new Image;i.src=CARDR;try{await i.decode();CARDI=i;return true}catch(e){return false}};
function monta3(){RES.length=ANI.length=0;const b=E3.bot,o=E3.hoja;Object.assign(b,{ps:.4,vx:0,vy:0,om:0,w:0,z:0,wa:0,ov:0,gr:0,al:.12,av:0,pit:1,pi:0,ro:0,fis:false,flo:false,s:1,mo:0});CI.A=null;Object.assign(E3.cor,{on:true,d:0,suelto:false,lib:false,ps:0,pt:0,z:0});camCero();E3.sigue=false;E3.llega=null;E3.vis=modo!='enviado'&&modo!='todas'&&!inicio3.pend;const [x,y,r,s]=BOTE[modo]||[195,390,0,1];Object.assign(b,{x,y,r,s});
 if(modo=='leer')Object.assign(o,{on:true,dentro:1,encima:false,L:HO.vis,r0:5,esp:2.3,sp:-2.2,k:kD,seno:FON,lazo:1,moño:.85,sk:0,fl:.25,pi:0,ap:1,le:1});else o.on=false}
async function pon3(){if(calm)return;if(E3.llega||modo=='todas')return;const m=modo;if(!await cardi())return;if(!await hacerB3()||scene!=7||modo!=m)return bote3(false);monta3();if(modo=='enviado')return bote3(false);bote3(true)}
/* la que estaba en la arena no desaparece: la ola nueva la levanta y se la lleva de lado */
async function saca3(){const b=E3.bot,la=b.x<195?-1:1;if(E3.vis===false)return;while(flood?.up&&borde(b.x)<b.y-40)await wait(30);E3.hoja.on=!!E3.hoja.dentro;aFlote();E3.sigue=true;toca3();let t=0;await new Promise(ok=>{const a={t:0,d:1e9,ok(){},f:(_,dt)=>{t+=dt;b.gi=-la*6*sm(0,.6,t);b.vira=la*2.2;b.dx=la*(60+420*sm(.1,1.3,t));b.dy=-40-120*sm(.2,1.4,t);if(Math.abs(b.x-195)>WU/2+165*b.s||t>4){ANI.splice(ANI.indexOf(a),1);ok()}}};ANI.push(a)});b.flo=false;E3.vis=false}
/* al abrir la página: el agua de espera se aparta y ya se la ve venir flotando */
async function inicio3(){const t0=performance.now();inicio3.pend=0;while(!B3?.on&&performance.now()-t0<2600)await wait(60);if(!B3?.on){await calmWater();inicio3.ya=true;return}E3.vis=false;up_ok=true;inicio3.ya=true;await calmWater();monta3();llegar();for(let i=0;i<64&&E3.llega&&!E3.cerca_;i++)await wait(50)}inicio3.pend=0;
/* la ola que tapa la escena anterior ya la trae: empieza a verse detrás del frente, cuando el mar cubrió media pantalla */
async function trae3(){if(calm)return;const m=modo;if(B3?.on&&scene==7)await saca3();if(m=='enviado'||m=='todas'){if(B3)bote3(false);return}if(!await cardi()||!await hacerB3()||modo!=m)return;while(flood?.up&&borde(195)<330)await wait(40);monta3();bote3(true);llegar()}
