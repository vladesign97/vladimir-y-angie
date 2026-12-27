/* ---------- la botella y el papel, en tres dimensiones ----------
   El papel es una hoja que se enrolla sobre sí misma: cada punto conserva su distancia a lo largo de la hoja y pasa a una espiral
   (radio² = radio inicial² + grosor × largo ÷ π), así que el rollo engorda y avanza como uno real.
   La botella es un sólido de vidrio que rueda sin resbalar: el agua la empuja, la arena la frena, la pendiente la devuelve al mar. */
let B3=null;const B3N=`uniform sampler2D Z;float n(vec2 p){vec2 i=floor(p),f=p-i;return textureLod(Z,(i+f*f*(3.-2.*f)+.5)/256.,0.).r;}float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}`,
B3H=`#version 300 es
precision highp float;precision highp sampler2D;uniform vec2 VP;uniform vec3 CM;`,
/* todo se mide en las unidades de la playa; z sale hacia quien mira */
B3C=`vec4 cam(vec3 w){float s=1100./(1100.-w.z);vec2 c=VP*.5,q=c+(w.xy-c)*s;q=c+(q-CM.xy)*CM.z;return vec4(q.x/VP.x*2.-1.,1.-q.y/VP.y*2.,-w.z/1100.,1.);}`,
B3P={
papel:[`in vec2 a;uniform vec3 P;uniform vec4 G,S;uniform vec3 Q;uniform vec2 KS;uniform vec2 AP;out vec2 uv;out vec3 nn;out float ph,dd,hz,fin;${B3C}
/* G: ancho, alto, orilla visible, radio inicial · S: largo enrollado, grosor, giro del rollo, sesgo · Q: rumbo, escala, soltura · KS.y: inclinación · AP: cuánto aprieta la cinta y cuánto se levanta la orilla */
float on(float x,float t){return sin(x*.021+t)*.6+sin(x*.047+t*2.3)*.4;}
vec3 pun(vec2 b,out float f,out float d){float x=(b.x-.5)*G.x,s=b.y*G.y-G.z,pi=3.14159265,u=x/G.x,fl=Q.z,viv=smoothstep(0.,50.,S.x)*(1.-smoothstep(.86,1.,S.x/(G.y-G.z)));
 float L=S.x+(S.w*u+3.6*on(x*.7,1.7)*fl)*viv,g=S.y*(1.+fl*(.9*pow(abs(u*2.),3.)+.10*on(x,.4))),r0=G.w*(1.+fl*.16*on(x,3.1));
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
 float en=smoothstep(0.,1.4,ph);m=normalize(m+(vec3(hx,hy,0.)*.42+vec3(ax,ay,0.)*.85)*en);vec3 l=normalize(vec3(-.42,-.62,.72));
 /* sol, cielo por arriba y arena tibia por debajo; el papel deja pasar algo de luz, así que la sombra nunca se cierra */
 float dl=dot(m,l),so=clamp((dl+.30)/1.30,0.,1.),ci=.5+.5*m.z;vec3 lz=vec3(1.03,1.,.95)*so*.74+vec3(.74,.83,.92)*ci*.30+vec3(.66,.52,.37)*(1.-ci)*.36+vec3(.09,.075,.055);float pl=(1.03*(.72+.30)/1.30*.74+.74*.30+.09);
 vec3 li=lz/pl;li=mix(vec3(1.),li,cara?smoothstep(0.,.25,ph)+(1.-smoothstep(.985,1.,m.z)):1.);li=mix(li,1.-exp(-li*1.75)+.045,en);c=c*li-fi*en;
 if(cara&&ph>.6)c*=vec3(.60,.55,.49)+vec3(.40,.45,.51)*exp(-(ph-.6)*.40);
 if(ph<=0.&&S.x>1.)c*=1.-.46*exp(-dd/7.)-.16*exp(-dd/30.);
 /* canto del papel: un filo claro donde se ve el grueso y, junto a él, la sombra que deja sobre la vuelta de abajo */
 float pu=min(uv.x,1.-uv.x)*383.;c*=1.-.26*exp(-pu/1.4)*en-.08*exp(-pu/8.)*en;float fz=smoothstep(395.,405.,S.x);c+=.10*fz*(1.-smoothstep(5.,8.5,fin))*en;
 float vu=6.2832;if(fz>0.&&!cara){float q=ph-vu;c*=1.-.40*fz*smoothstep(-.10,-.0,q)*(1.-smoothstep(.0,.45,q));}
 c=mix(c,c*vec3(.86,.91,.89),IN);c*=mix(vec3(1.),LU,smoothstep(0.,150.,S.x)*mix(.25,1.,smoothstep(0.,1.2,ph)));c=mix(c,max(c,vec3(.30,.245,.185)*LU),smoothstep(.2,.6,ph));/* dentro del rollo hay penumbra tibia, nunca negro */o=vec4(c,1.)*al;}`],
/* cinta de satén: el brillo corre a lo ancho de los hilos, no en un punto */
cinta:[`in vec3 a;in vec3 b;in vec3 t;in vec3 c;uniform vec3 P;uniform vec3 Q;out vec3 nn,tt,uw;${B3C}
void main(){vec3 p=a;float e=cos(Q.x),f=sin(Q.x),c_=cos(Q.z),d_=sin(Q.z);mat3 R=mat3(e,f,0.,-f,e,0.,0.,0.,1.)*mat3(c_,0.,d_,0.,1.,0.,-d_,0.,c_);nn=R*b;tt=R*t;uw=c;gl_Position=cam(P+R*p*Q.y);gl_Position.z-=.0006;}`,
`in vec3 nn,tt,uw;out vec4 o;uniform vec3 LU;${B3N}
void main(){if(uw.y<0.&&uw.y>-6.5*(1.-abs(uw.x)))discard;vec3 m=normalize(nn),T=normalize(tt),B=cross(m,T);bool rv=m.z<0.;if(rv)m=-m;float u=uw.x,v=uw.y;
 m=normalize(m+B*u*.30+B*(n(vec2(u*2.6+7.,v*.10))-.5)*.75*uw.z+T*(n(vec2(v*.22,u*.8))-.5)*.16);
 vec3 l=normalize(vec3(-.42,-.62,.72)),h=normalize(l+vec3(0.,0.,1.));float d=max(dot(m,l),0.),w=clamp((dot(m,l)+.35)/1.35,0.,1.);
 vec3 X=normalize(cross(m,T));float th=dot(T,h),an=pow(sqrt(max(0.,1.-th*th)),42.)*smoothstep(-.1,.7,dot(m,l)),sh=pow(1.-max(m.z,0.),3.);
 vec3 c0=vec3(.30,.60,.84),c=c0*(.20+.86*w+.16*m.z)+vec3(.46,.60,.68)*an*.50+c0*sh*.30;
 float hi=sin(v*7.5)*.5+.5;c*=.97+.05*hi;c*=1.-.20*smoothstep(.80,.90,abs(u))+.10*smoothstep(.90,1.,abs(u));c*=1.-.55*uw.z*uw.z;if(rv)c*=.80;o=vec4(c*LU,1.);}`],
sombra:[`in vec2 a;uniform vec4 X;uniform vec4 Y;out vec2 q;${B3C}void main(){q=a*(X.zw+Y.y*2.);float c=cos(Y.x),s=sin(Y.x);gl_Position=cam(vec3(X.xy+vec2(q.x*c-q.y*s,q.x*s+q.y*c),0.));}`,
`in vec2 q;out vec4 o;uniform vec4 X,Y;void main(){vec2 d=abs(q)-X.zw+Y.w;float e=length(max(d,0.))+min(max(d.x,d.y),0.)-Y.w,k=smoothstep(Y.y,-Y.y,e);k*=k*(3.-2.*k)*.5+.5;o=vec4(vec3(.17,.115,.06)*k*Y.z,k*Y.z);}`],
/* vidrio de verdad: en cada punto se sigue el rayo a través de las dos paredes, con la ley de Snell, hasta la arena.
   s = a lo largo del eje, t = a lo ancho, z hacia arriba. T9 guarda el perfil: radio de afuera, de adentro y sus pendientes */
vidrio:[`in vec2 a;uniform vec3 P;uniform vec4 Q;out vec2 q;out vec2 wp;${B3C}void main(){vec2 k=mix(vec2(-60.,-74.),vec2(290.,96.),a*.5+.5);q=k;vec2 z=(k-vec2(118.,0.))*Q.y*vec2(Q.w,1.);float c=cos(Q.x),s=sin(Q.x);vec3 w=P+vec3(z.x*c-z.y*s,z.x*s+z.y*c,0.);wp=w.xy;gl_Position=cam(w);}`,
`in vec2 q,wp;out vec4 o;uniform vec4 Q,CV;uniform vec3 LU,P;uniform float PA,PS,T,WA,OV,GR,SO,HI,ZC,MO;uniform vec2 TI;uniform sampler2D F,V,S,I,E,T9;uniform mediump sampler2DArray K;${B3N}${B3C}
vec4 pf(float s){return textureLod(T9,vec2((s+4.)/228.,.5),0.);}
vec3 bch(vec2 c){return textureLod(S,c,.4).rgb;}
vec3 arena(vec2 p){vec2 c=(p-VP*.5)/vec2(390.,693.)*CV.z+.5;vec3 b;if(CV.w<.5)b=bch(c);else{float k=(n(p*.0052+3.)*.7+n(p*.013+8.)*.3)*9.,i=floor(k),f=k-i;vec2 oa=sin(vec2(3.1,7.3)*i+1.)*.43,ob=sin(vec2(3.1,7.3)*(i+1.)+1.)*.43;vec3 m=textureLod(S,vec2(.5),9.).rgb,A=bch(c+oa),B=bch(c+ob);A*=mix(vec3(1),m/textureLod(S,c+oa,6.5).rgb,.8);B*=mix(vec3(1),m/textureLod(S,c+ob,6.5).rgb,.8);b=mix(A,B,smoothstep(.25,.75,f-.35*dot(A-B,vec3(.333))));}
 return b*mix(vec3(1.),vec3(.70,.665,.63),MO);}
/* luz horneada en trece rumbos: al girar la botella, la red de luz cambia de forma como la de verdad. El aire tibio la hace temblar y, sobre el agua, las olas la quiebran */
float luz(vec2 g){float z=P.z/Q.y;vec2 of=vec2(z*.58,z*.86);float c=cos(Q.x),k=sin(Q.x);g-=vec2(of.x*c+of.y*k,-of.x*k+of.y*c);vec2 sl=vec2(-.42*c-.62*k,.42*k-.62*c);float th=degrees(atan(sl.y,sl.x));if(th>0.)g.y=-g.y;th=abs(th)/15.;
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
 if(PA<.5){float v=luz(q),lv=1.-.42*WA,so=clamp(1.-v,0.,1.)*.52*lv,br=clamp(v-1.,0.,1.6)*.26*lv;float con=smoothstep(8.,-3.,sd)*exp(-P.z*.12)*.30*SO*(1.-WA);so=max(so,con);so*=1.-in_;br*=1.-in_;vec4 u=vec4(vec3(.15,.105,.06)*so,so);u+=vec4(vec3(1.,.93,.76)*br,br*.35);
  if(WA>.01){float an=sin(sd*.42-T*5.2+2.*n(wp*.03+T*.4))*exp(-max(sd,0.)/17.)*WA*(1.-in_)*smoothstep(0.,5.,sd);u=mix(u,vec4(.80,.94,1.,1.),max(an,0.)*.26);u=mix(u,vec4(.05,.22,.36,1.),max(-an,0.)*.16);}
  if(WA>.01&&sd<26.){float f=texture(F,vec2(wp.x/210.+T*.02,.12+.62*abs(fract(wp.y/420.-T*.015)*2.-1.))).r,ri=smoothstep(13.*WA+2.,0.,sd+7.*(n(wp*.07+T*.9)-.5))*smoothstep(-9.,0.,sd),fo=smoothstep(.95-ri*.80,1.2-ri*.80,f+.35*n(wp*.33-T));fo*=WA*ri*.72;u=mix(u,vec4(.965,.985,1.,1.),fo*.92);}
  o=vec4(u.rgb*LU,u.a);return;}
 vec4 u=vec4(0.);
 if(in_>0.){float R0=max(f0.r,.6),y=clamp(t,-R0*.998,R0*.998);vec3 p0=vec3(clamp(s,.2,219.2),y,sqrt(max(R0*R0-y*y,.02))),D=vec3(0.,0.,-1.),n0=nor(p0,f0.b,.040);float tt,g=0.,tr=1.;
  vec3 d=refract(D,n0,.6667),p=p0;vec4 co=vec4(0.);vec3 n1=n0;
  if(toca(p0,d,1,-1.,tt)&&tt<30.){g+=tt;p+=d*tt;n1=nor(p,pf(p.x).a,.075);vec3 d2=refract(d,n1,1.5);if(d2==vec3(0.)){d2=reflect(d,n1);tr=.4;}d=d2;
   /* lo que hay adentro se ve a través de la pared, con su aumento y su deformación */
   if(HI>.5&&d.z<-.05){float k=(ZC-p.z)/d.z;vec3 c=p+d*max(k,0.);vec4 z=cam(alm(c));co=texture(I,z.xy*.5+.5);}
   float t2;if(toca(p+d*.02,d,1,1.,t2)){p+=d*t2;vec3 n2=nor(p,pf(p.x).a,.075);vec3 d3=refract(d,-n2,.6667);if(d3!=vec3(0.))d=d3;}}
  float t4;if(toca(p+d*.02,d,0,1.,t4)){g+=min(t4,40.);p+=d*t4;vec3 n3=nor(p,pf(p.x).b,.03),d4=refract(d,-n3,1.5);if(d4==vec3(0.)){d4=normalize(d+vec3(0.,0.,-.8));tr*=.55;}d=d4;}
  float k=max((-28.2-P.z/Q.y-p.z)/min(d.z,-.12),0.);vec2 gd=(p+d*min(k,70.)).xy;gd=mix(q,gd,clamp(1.-WA,0.,1.));
  vec3 G=arena(alm(vec3(gd,0.)).xy);float lz=mix(luz(gd),1.,WA*.8);lz=lz<1.?mix(.66,1.,lz):1.+(min(lz,3.4)-1.)*.42;
  G*=lz*mix(vec3(1.),vec3(1.02,1.,.95),step(1.,lz));G=mix(G,vec3(dot(G,vec3(.333)))*vec3(1.08,1.,.88),.12);vec3 Tr=exp(-g*vec3(.0170,.0070,.0100))*mix(.62,1.,tr);
  /* el papel de adentro también recibe la red de luz */
  vec3 re=mix(G,co.rgb/max(co.a,.01)*(.94+.10*(min(lz,2.)-1.)),co.a);re*=Tr;
  float ca=max(dot(n0,vec3(0.,0.,1.)),0.),Fr=.04+.96*pow(1.-ca,5.);vec3 r1=aw(reflect(D,n0)),r2=aw(reflect(D,n1));re=re*(1.-Fr)+env(r1,L)*Fr*.95;re+=env(r2,L)*(.030+.25*pow(1.-max(n1.z,0.),5.))*Tr;
  /* resplandor: el halo del sol sobre el vidrio liso, que se desliza, crece y se apaga según el rumbo y el vaivén */
  {vec3 ns=normalize(vec3(-clamp(f0.b,-1.5,1.5),p0.y/R0,p0.z/R0));float g0=max(dot(aw(reflect(D,ns)),L),0.),tt_=.78+.44*n(vec2(s*.03+T*1.3,T*.9));re+=vec3(1.,.965,.88)*(pow(g0,22.)*.20+pow(g0,150.)*.55)*tt_;}
  /* la orilla iluminada enciende el borde contrario: la luz viaja por dentro del vidrio */
  float ed=smoothstep(.86,.97,abs(t)/R0);re+=vec3(.70,.92,.84)*ed*(dot(vec3(0.,sign(t),0.),Ll)<0.?.17:.05);
  float af=atan(p0.y,p0.z)-PS;
  for(int i=0;i<2;i++){float an=i==0?af:3.14159-af-2.*PS;vec2 c=vec2(s,mod(an,6.2832)*28.2)/13.,id=floor(c);if(h(id+float(i)*13.)>.84){vec2 o_=.25+.5*vec2(h(id+3.),h(id+9.)),e=(c-id-o_)*13.;e.y*=max(ca,.2);e.x*=.72;float rr=.35+.75*h(id+21.),l=length(e);re+=(smoothstep(rr*.5,0.,length(e+rr*.35))*.6-smoothstep(rr*.45,0.,abs(l-rr))*.18)*(i==0?1.:.5)*ca;}}
  if(GR>.01){vec2 c=vec2(s,mod(af,6.2832)*28.2)/1.5,id=floor(c);float hh=h(id+41.),den=GR*(.04+.60*smoothstep(.48,.78,n(id*.10)));if(hh<den&&s<205.){vec2 e=(c-id-.5+.3*(vec2(h(id+2.),h(id+8.))-.5))*vec2(1.,ca);float l=length(e)*(1.+.5*h(id+11.));float z=smoothstep(.46,.26,l)*ca;vec3 gc=mix(vec3(.46,.36,.25),vec3(.90,.82,.68),h(id+5.))*(.55+.55*dot(n0,Ll));re=mix(re,gc,z*.92);}}
  /* solo se pinta la diferencia con la arena de abajo: así las sombras, la espuma y el agua que pasan se siguen viendo a través */
  vec3 ba=arena(wp);float am=max(mix(.34,.10,WA),co.a*.96),a=clamp(max(am,1.-min(min(re.r/ba.r,re.g/ba.g),re.b/ba.b)),0.,1.);u=vec4(re-(1.-a)*ba,a)*in_;}
 float sc=min(sd,max(abs(t)-12.,abs(s-222.)-12.));float OV_=clamp(OV-TI.x*(s-105.)*.016*WA,0.,1.);if(OV_>.01&&sc<6.){float f=texture(F,vec2(wp.x/240.+.1,.12+.62*abs(fract(wp.y/480.-T*.05)*2.-1.))).r,ns=n(wp*.030+vec2(0.,-T*.9)),k=smoothstep(5.,-2.,sc)*clamp(OV_*(.55+.75*ns),0.,.96);vec3 c=mix(vec3(.47,.77,.95),vec3(.97,.99,1.),smoothstep(.40,.72,f+.25*ns));u=mix(u,vec4(c,1.),k);}
 o=vec4(u.rgb*LU,u.a);}`],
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
 vec3 co=al*(vec3(1.10,1.02,.90)*d*.92+vec3(.60,.72,.86)*ci*.26+vec3(.55,.40,.25)*(1.-ci)*.30);return vec4(co*LU,1.);}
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
 const buf=(d,l,n)=>{const a=g.createVertexArray(),b=g.createBuffer();g.bindVertexArray(a);g.bindBuffer(g.ARRAY_BUFFER,b);if(d)g.bufferData(g.ARRAY_BUFFER,d,g.STATIC_DRAW);let o=0;const st=l.reduce((x,y)=>x+y)*4;l.forEach((c,i)=>{g.enableVertexAttribArray(i);g.vertexAttribPointer(i,c,g.FLOAT,false,st,o);o+=c*4});return{a,b,n}};
 const quad=buf(new Float32Array([-1,-1,1,-1,-1,1,1,1]),[2],4),nx=48,ny=300,d=new Float32Array((nx+1)*(ny+1)*2),ix=new Uint16Array(nx*ny*6);let q=0;for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){d[q++]=i/nx;d[q++]=j/ny}q=0;for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const k=j*(nx+1)+i;ix.set([k,k+1,k+nx+1,k+1,k+nx+2,k+nx+1],q);q+=6}
 const hoja=buf(d,[2],ix.length);const e=g.createBuffer();g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,e);g.bufferData(g.ELEMENT_ARRAY_BUFFER,ix,g.STATIC_DRAW);const lazo=buf(null,[3,3,3,3],0);g.bindVertexArray(null);
 B3={q:1,nm:0,fb,rb,FI,cv,g,pr,quad,hoja,lazo,TA,sube,ok:true,on:false};cv.addEventListener('webglcontextlost',e=>{e.preventDefault();B3.ok=false;cv.style.visibility='hidden';if(scene==7&&!busy)bote3(false)});return B3}catch(e){console.warn(e);return null}}
/* estado de la escena, en unidades de la tarjeta (390 × 780) */
const HO={W:383,H:440,o:17,vis:407,cx:195,cy:394},E3={bot:{x:195,y:656,z:0,r:-7,s:1,ps:.4,vx:0,vy:0,om:0,w:0,fl:0,wa:0,ov:0,gr:0,al:0,av:0,pit:1,op:1},hoja:{on:false,L:0,r0:26,esp:5,sp:0,k:1,x:0,y:0,z:0,r:0,sk:16,lazo:0,moño:1,dentro:0,seno:0},cor:{on:true,d:0,suelto:false,x:0,y:0,z:0,r:0,ps:0,pt:0},t:0};
const kD=.47,hD=HO.W*.46*kD,FON=8+hD,FUE=219+hD+7;
const uni3=(o,k,...v)=>{const g=B3.g;if(!(k in o.u))o.u[k]=g.getUniformLocation(o.p,k);const l=o.u[k];if(l)g['uniform'+v.length+'f'](l,...v)},uso=k=>{const o=B3.pr[k],g=B3.g;g.useProgram(o.p);if(!o.r){o.r=1;for(const [n,i] of [['A',0],['C',1],['F',2],['V',3],['Z',4],['S',5],['I',6],['K',7],['E',8],['T9',9]]){const l=g.getUniformLocation(o.p,n);if(l&&(i<5||k=='vidrio'))g.uniform1i(l,i)}}uni3(o,'VP',WU,HU);uni3(o,'CM',...CM);uni3(o,'LU',...(B3.fuera?[1,1,1]:LUZ.rgb));return o};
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
/* la cámara: se acerca a las manos y vuelve; mueve por igual la playa, el mar y la escena en 3D */
const CAM={x:195,y:390,k:1};let CM=[195,390,1],camS='';
function encuadra(){const k=Math.max(1,CAM.k),hx=WU/2/k,hy=HU/2/k,p=Math.min(1,(k-1)*3),fx=Math.min(WU-hx,Math.max(hx,mx(CAM.x)+1.1*p*Math.sin(E3.t*.9))),fy=Math.min(HU-hy,Math.max(hy,my(CAM.y)+1.4*p*Math.sin(E3.t*.7+1)));CM=[fx,fy,k];
 const q=k<1.0005?'':`${((WU/2-fx)*k*U).toFixed(2)}px ${((HU/2-fy)*k*U).toFixed(2)}px|${k.toFixed(4)}`;if(q==camS)return;camS=q;const [t,z]=q.split('|');for(const e of $$('#beach,#ground,#sea,#fx,.stage')){e.style.translate=q?t:'';e.style.scale=q?z:'';if(e.matches('.stage'))e.style.transformOrigin=q?'0 0':''}$('#foco').style.opacity=clamp((k-1)/.4)}
const camara=(x,y,k,w=4.6)=>{for(const [a,v] of [['x',x],['y',y],['k',k]])muelle(CAM,a,v,{w,z:1})},cerca=()=>camara(196,bocY()-88,Math.min(1.26,HU/600)),lejos=(w=4.6)=>camara(195,390,1,w),camCero=()=>{quieto(CAM);Object.assign(CAM,{x:195,y:390,k:1});encuadra()};
const radio=o=>Math.sqrt(o.r0*o.r0+o.esp*Math.max(o.L,0)/Math.PI);
function pinta3(){const {cv,g}=B3,d=Math.min(devicePixelRatio||1,2)*(quality<.7?.75:1)*B3.q,w=Math.round(VW*d),h=Math.round(VH*d);if(cv.width!=w||cv.height!=h){cv.width=w;cv.height=h}const op_=1-sm(.72,1,E3.bot.ov);if(cv.op!==op_)cv.style.opacity=cv.op=op_;
 const b=E3.bot,o=E3.hoja,c=E3.cor,hay=E3.vis&&(o.on&&o.dentro||!c.suelto);g.enable(g.BLEND);g.blendFunc(g.ONE,g.ONE_MINUS_SRC_ALPHA);
 const cu=()=>{g.bindVertexArray(B3.quad.a);g.drawArrays(g.TRIANGLE_STRIP,0,4)},som=(x,y,hw,hh,r,bl,op,rd)=>{const p=uso('sombra');uni3(p,'X',mx(x),my(y),hw,hh);uni3(p,'Y',r*GR_,bl,op,rd);cu()};
 const Hd=o.on&&o.dentro?dentro3():null,cam4=()=>VW/U>520?[0,0,1,1]:[0,0,1/Math.max(HU/693,WU/390),0];
 const vid=pa=>{if(b.op<=0)return;const p=uso('vidrio');uni3(p,'P',mx(b.x),my(b.y),b.z);uni3(p,'Q',b.r*GR_,b.s,0,b.pit);uni3(p,'PA',pa);uni3(p,'PS',b.ps);uni3(p,'T',E3.t%600);uni3(p,'WA',b.wa);uni3(p,'OV',b.ov);uni3(p,'GR',b.gr);uni3(p,'SO',1-b.ov*.8);uni3(p,'HI',hay?1:0);uni3(p,'ZC',Hd?Hd.c+radio(o)*o.k*.45:4);uni3(p,'MO',b.mo||0);uni3(p,'CV',...cam4());uni3(p,'TI',b.pi||0,b.ro||0);cu()};
 const papel_=()=>{const R=radio(o),H=Hd||o,pi=uso('papel'),plano=1-sm(HO.vis-60,HO.vis,o.L);
  if(!o.dentro&&!B3.fuera){if(plano>0){const f=HO.vis-o.L,yy=-o.L-f/2;const a=o.r*GR_,X=o.x-Math.sin(a)*(yy+o.L),Y=o.y+Math.cos(a)*(yy+o.L);som(X+1.5,Y+2.5,HO.W*.45,Math.max(1,f/2),o.r,4,.34*plano,3)}
   if(o.L>2){const k=o.k,q=R*k,up=o.z,li=sm(0,40,o.L);som(o.x+q*.40+up*.58,o.y+q*.62+up*.86,HO.W*.45*k,q*.86,o.r,4+q*.45+up*.16,(.50-.0014*Math.min(up,240))*li,q*.6);if(up<30)som(o.x,o.y+q*.35,HO.W*.45*k,q*.55,o.r,3+up*.2,.34*(1-up/30)*li,q*.3)}}
  const zc=H.z+(o.dentro?0:R*H.k);g.enable(g.DEPTH_TEST);g.clear(g.DEPTH_BUFFER_BIT);const p=uso('papel');uni3(p,'P',mx(H.x),my(H.y),zc);uni3(p,'G',HO.W,HO.H,HO.o,o.r0);uni3(p,'S',o.L,o.esp,o.sp,o.sk);uni3(p,'Q',H.r*GR_,H.k,o.fl||0);uni3(p,'KS',o.L>1&&o.L<HO.vis?1:0,o.pi||0);uni3(p,'AP',o.ap||0,o.le||0);uni3(p,'IN',o.dentro?.4:0);g.bindVertexArray(B3.hoja.a);if(!B3.fuera&&o.L>1){g.disable(g.BLEND);g.enable(g.SAMPLE_ALPHA_TO_COVERAGE)}g.drawElements(g.TRIANGLES,B3.hoja.n,g.UNSIGNED_SHORT,0);g.enable(g.BLEND);g.disable(g.SAMPLE_ALPHA_TO_COVERAGE);
  if(o.lazo>.01){const v=lazoMalla(R,o.lazo,o.moño,{...H,z:zc});g.bindVertexArray(B3.lazo.a);g.bindBuffer(g.ARRAY_BUFFER,B3.lazo.b);g.bufferData(g.ARRAY_BUFFER,v,g.DYNAMIC_DRAW);const l=uso('cinta');uni3(l,'P',mx(H.x),my(H.y),zc);uni3(l,'Q',H.r*GR_,H.k,o.pi||0);g.drawArrays(g.TRIANGLES,0,v.length/12)}g.disable(g.DEPTH_TEST)};
 const cor=()=>{if(!c.on)return;const a=b.r*GR_,s=c.suelto?null:(103+c.d)*b.s*b.pit,x=c.suelto?c.x:b.x+Math.cos(a)*s,y=c.suelto?c.y:b.y+Math.sin(a)*s,z=c.suelto?c.z:b.z,k=c.suelto?c.s:b.s;if(c.suelto&&!B3.fuera){som(x+4+z*.58,y+6+z*.86,12*k*Math.max(.8,Math.cos(c.pt)),9.5*k,c.r,4+z*.12,.44*(1-Math.min(.7,z/300)),5);if(z<14)som(x+1,y+3,11*k,9*k,c.r,3,.30*(1-z/14),5)}const p=uso('corcho');uni3(p,'P',mx(x),my(y),z);uni3(p,'Q',(c.suelto?c.r:b.r)*GR_,k,c.suelto?c.pt:0,1);uni3(p,'PS',c.suelto?c.ps:b.ps+c.ps);cu()};
 if(hay){g.activeTexture(g.TEXTURE6);if(B3.fw!=w||B3.fh!=h){B3.fw=w;B3.fh=h;g.bindTexture(g.TEXTURE_2D,B3.FI);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,w,h,0,g.RGBA,g.UNSIGNED_BYTE,null);g.bindRenderbuffer(g.RENDERBUFFER,B3.rb);g.renderbufferStorage(g.RENDERBUFFER,g.DEPTH_COMPONENT16,w,h);g.bindFramebuffer(g.FRAMEBUFFER,B3.fb);g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,B3.FI,0);g.framebufferRenderbuffer(g.FRAMEBUFFER,g.DEPTH_ATTACHMENT,g.RENDERBUFFER,B3.rb)}
  g.bindTexture(g.TEXTURE_2D,null);g.bindFramebuffer(g.FRAMEBUFFER,B3.fb);g.viewport(0,0,w,h);g.clearColor(0,0,0,0);g.clear(g.COLOR_BUFFER_BIT|g.DEPTH_BUFFER_BIT);B3.fuera=true;if(o.on&&o.dentro)papel_();if(!c.suelto)cor();B3.fuera=false;g.bindFramebuffer(g.FRAMEBUFFER,null);g.activeTexture(g.TEXTURE6);g.bindTexture(g.TEXTURE_2D,B3.FI)}
 g.viewport(0,0,w,h);g.clearColor(0,0,0,0);g.clearDepth(1);g.clear(g.COLOR_BUFFER_BIT|g.DEPTH_BUFFER_BIT);if(!E3.vis)return;
 const suelto=o.on&&!o.dentro;if(suelto&&!o.encima)papel_();vid(0);if(o.on&&(o.dentro||o.encima))papel_();if(!c.suelto&&b.ov<.98)cor();vid(1);if(c.suelto)cor()}
/* el rollo dentro de la botella: se mide desde el fondo, descansa en la pared de abajo y en el cuello va centrado */
function dentro3(){const o=E3.hoja,b=E3.bot,a=b.r*GR_,k=o.k*b.s,R=radio(o)*o.k,e=sm(196,140,o.seno+hD),q=(25.4-R)*Math.sin(b.al)*e,c=-Math.max(0,25.4-R)*Math.cos(b.al)*e*.8,s=(o.seno-118)*b.s*b.pit;return{x:b.x+Math.cos(a)*s-Math.sin(a)*q*b.s,y:b.y+Math.sin(a)*s+Math.cos(a)*q*b.s,z:b.z+c*b.s,r:b.r,k,q,c}}
/* ---- movimiento ---- */
const borde=x=>{const f=clamp(mx(x)/WU)*(N-1),i=f|0,k=f-i;return edge[i]*(1-k)+edge[Math.min(N-1,i+1)]*k-(HU-780)/2};
let lado=[null,null],vagua=[0,0],pasoT=0,surcoD=0,espuT=0;
/* fuerzas por unidad de masa; 1 unidad ≈ 1,3 mm. La botella pesa 0,38 de lo que pesaría llena de agua */
/* El agua, vista desde la botella: un oleaje que va y viene, remolinos que cambian de sitio, y la corriente. Da velocidad y pendiente en cada punto */
const rem=(x,y,t)=>vn(x*.0105+t*.21+40,y*.0105-t*.16+7);
function agua3(x,y,t,b){const f=y*.026+x*.006-t*2.35+1.6*vn(x*.008,t*.2),e=7,g=5200*(b.rem??1);return{x:14*Math.sin(f*.7+1)+(rem(x,y+e,t)-rem(x,y-e,t))/(2*e)*g,y:58*(b.osc??1)*Math.sin(f)-(rem(x+e,y,t)-rem(x-e,y,t))/(2*e)*g,sy:.17*Math.cos(f),sx:.13*Math.cos(x*.03-t*1.9+y*.012),h:7*Math.sin(f)}}
/* flotar: dos extremos que el agua empuja distinto, y por eso gira hacia cualquier lado; cabecea y se mece con cada ola y, donde ya no hay agua, la arena la frena */
function flota(dt){const b=E3.bot,n=Math.max(1,Math.ceil(dt/.008)),h=dt/n;const D0=borde(b.x)-b.y,va=b.ed==null?0:clamp((D0+b.y-b.ed)/dt,-500,460);b.ed=D0+b.y;b.va=(b.va||0)+(va-(b.va||0))*(1-Math.exp(-dt/.09));
 for(let q=0;q<n;q++){const t=E3.t+q*h,a=b.r*GR_,c=Math.cos(a),s=Math.sin(a),D=borde(b.x)-b.y,ag=sm(-14,58,D),seco=1-ag;b.ag=ag;let fx=0,fy=0,to=0,pe=0,la=0,al=0;
  for(const e of [-1,1]){const X=b.x+c*80*b.s*e,Y=b.y+s*80*b.s*e,A=agua3(X,Y,t,b),d=borde(X)-Y,m=clamp((d+8)/40),fr=Math.exp(-Math.max(0,d)/80);/* cerca del filo manda la ola: empuja al subir y arrastra al bajar */
   const ux=A.x+(b.dx||0),uy=A.y*(1-fr*.6)+(b.dy||0)+b.va*.72*fr,vx=b.vx-b.w*s*80*b.s*e,vy=b.vy+b.w*c*80*b.s*e,rx=ux-vx,ry=uy-vy,L=rx*c+ry*s,T=-rx*s+ry*c,cl=1.5+.004*Math.abs(L),ct=3.1+.010*Math.abs(T),FL=L*cl*m,FT=T*ct*m;
   fx+=(FL*c-FT*s)/2;fy+=(FL*s+FT*c)/2;to+=e*FT/2;pe+=(A.sx*c+A.sy*s)*m/2;la+=(-A.sx*s+A.sy*c)*m/2;al+=A.h*m/2}
  b.vx+=fx*h;b.vy+=fy*h;b.w+=(to*2.6/80+(b.gi||0)*ag-b.w*(.55+9*seco))*h;
  if(b.meta){const k=b.meta.k*ag;b.w+=(((b.meta.r-b.r)*GR_)*5.5*k-b.w*2.4*k)*h}
  /* arena mojada: resbala poco y rueda algo */const ro=seco*1500*h,v=Math.hypot(b.vx,b.vy);if(v>0){const f=Math.max(0,v-ro)/v;b.vx*=f;b.vy*=f}
  b.w=clamp(b.w,-2.6,2.6);b.r+=b.w*h/GR_;b.x+=b.vx*h;b.y+=b.vy*h;
  /* cabeceo, balanceo y altura: resortes blandos, como algo liviano sobre el agua */
  b.vpi=(b.vpi||0)+((pe*1.25*ag+.035*ag-(b.pi||0))*46-(b.vpi||0)*3.1)*h;b.pi=clamp((b.pi||0)+b.vpi*h,-.34,.34);const vt=-b.vx*s+b.vy*c;
  b.om+=((la*15-(b.ro||0)*24)*ag-b.om*1.5+(vt/(28.2*b.s)-b.om)*seco*9)*h;b.ro=clamp(((b.ro||0)+b.om*h)*Math.exp(-h*(.8+6*seco)),-.4,.4);b.ps+=b.om*h;
  b.zv=(b.zv||0)+(((8+al)*ag-b.z)*52-(b.zv||0)*5.5)*h;b.z=Math.max(0,b.z+b.zv*h)}
 b.pit=Math.cos(b.pi);b.wa+=((b.ag>.04?.25+.75*b.ag:0)-b.wa)*(1-Math.exp(-dt*6));/* alguna ola la lava por encima */const la=.34*b.ag*Math.max(0,Math.sin(E3.t*1.9+b.x*.02)-.45);b.ov+=(la-b.ov)*(1-Math.exp(-dt*7));if(b.ag>.4)b.gr*=Math.exp(-dt*.9);rodar(dt);
 espuT-=dt;const ch=Math.abs(b.va)*(b.ag>.05&&D0<120?1:0)+Math.abs(b.w)*26;if(b.ag>.1&&ch>62&&espuT<0){espuT=.07;burst(2,()=>{const k=rnd(-100,95),A=b.r*GR_;return{x:mx(b.x+Math.cos(A)*k)*U,y:my(b.y+Math.sin(A)*k-14)*U,z:6*U,vx:rnd(-30,30)*U,vy:rnd(-20,50)*U,vz:rnd(40,130)*U,f:1.4,l:rnd(.25,.6),q:5,s:rnd(.8,2.2)*U,a:0,w:0,c:['#fff','#e8f7ff','#cfeeff'][Math.random()*3|0]}})}}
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
function surco(Nn,moj){const b=E3.bot,a=b.r*GR_,c=Math.cos(a),s=Math.sin(a);if(!H.length)return;let y0=1e9,y1=-1;const p=(moj?.62:.42)*Nn;for(let k=-116*b.s;k<74*b.s;k+=1){const X=Math.round(mx(b.x+c*k)-sx0),Y=Math.round(my(b.y+s*k));if(X<2||Y<2||X>sw-3||Y>sh-3)continue;const i=Y*sw+X,q=p*(.55+.9*vn(X*.10,Y*.10)),bo=k<-111*b.s||k>69*b.s;for(const j of [i,i+sw,i-sw]){if(bo)H[j]=Math.max(H[j],.26*Nn);else if(H[j]>-q)H[j]+=(-q-H[j])*.55;DG[j]=Math.min(.5,DG[j]+.10)}y0=Math.min(y0,Y);y1=Math.max(y1,Y)}if(y1>=0){alive=true;touch(y0-2,y1+2)}}
/* resortes: nada se mueve en línea recta ni se detiene en seco */
const RES=[];const muelle=(o,k,a,{w=9,z=.78,v=0}={})=>{let r=RES.find(r=>r.o==o&&r.k==k);if(!r)RES.push(r={o,k,v});Object.assign(r,{a,w,z});return r};const quieto=(...ks)=>{for(let i=RES.length;i--;)if(!ks.length||ks.includes(RES[i].o))RES.splice(i,1)};
let ANI=[];const anima3=(ms,f)=>new Promise(ok=>ANI.push({t:0,d:ms/1000,f,ok}));
let bucle3=0,reloj3=0;const quieta3=()=>!RES.length&&!ANI.length&&!E3.bot.fis&&!E3.bot.flo&&!E3.cor.lib;
/* el corcho vuela, bota y rueda hasta pararse */
function vuela(dt){const c=E3.cor;if(!c.lib)return;c.vz-=900*dt;c.x+=c.vx*dt;c.y+=c.vy*dt;c.z+=c.vz*dt;c.r+=c.vr*dt;c.pt+=(c.vp||0)*dt;c.ps+=Math.hypot(c.vx,c.vy)/12*dt;if(c.z<=0){c.z=0;if(c.vz<-70){noise([[0,420,.10*Math.min(1,-c.vz/300),260,2]]);if(!c.marca){c.marca=1;surcoCorcho(c)}c.vz*=-.36;c.vx*=.7;c.vy*=.7;c.vr*=.5;c.vp=(c.vp||0)*-.4}else{c.vz=0;c.vp=0;{const q=Math.round(c.pt/Math.PI)*Math.PI;c.pt+=(q-c.pt)*(1-Math.exp(-14*dt))}const f=Math.exp(-6*dt);c.vx*=f;c.vy*=f;c.vr*=f;if(Math.hypot(c.vx,c.vy)<3)c.lib=false}}}
function paso3(ms){bucle3=0;if(!B3?.ok||!B3.on)return;const dr=ms/1000-pasoT,dt=Math.min(.045,Math.max(.001,dr));pasoT=ms/1000;E3.t+=dt;
 /* si al teléfono le cuesta, baja la nitidez de la botella antes que la fluidez */if(reposo3)reposo3=0;else if(dr>.001&&dr<.2){B3.me=(B3.me??.0125)*.92+dr*.08;if(++B3.nm>14&&B3.me>.0225&&B3.q>.5){B3.q=Math.max(.5,B3.q*.82);B3.nm=0;B3.me=.016}}
 for(const r of [...RES]){const n=Math.ceil(dt/.008);for(let i=0;i<n;i++){const h=dt/n;r.v+=((r.a-r.o[r.k])*r.w*r.w-2*r.z*r.w*r.v)*h;r.o[r.k]+=r.v*h}if(Math.abs(r.v)<.004*Math.max(1,Math.abs(r.a))&&Math.abs(r.a-r.o[r.k])<.0015*Math.max(1,Math.abs(r.a))){r.o[r.k]=r.a;RES.splice(RES.indexOf(r),1)}}
 for(const a of [...ANI]){a.t+=dt;const k=Math.min(1,a.t/a.d);a.f(k,dt);if(k>=1){ANI.splice(ANI.indexOf(a),1);a.ok()}}
 fisica(dt);if(!E3.bot.fis&&!E3.bot.flo)rodar(dt);vuela(dt);{const o=E3.hoja;if(o.on&&o.lazo>.3){const H=o.dentro?dentro3():o;cintaF(dt,radio(o),{...H,z:o.dentro?H.z:H.z+radio(o)*H.k},Math.max(.25,Math.min(1,(o.lazo-.3)/.5)))}}encuadra();pinta3();if(!quieta3()||E3.sigue)corre3();else if(E3.vis&&scene==7&&!document.hidden)reloj3=setTimeout(()=>{reposo3=1;corre3()},document.activeElement?.matches?.('textarea,input')?90:24)}
addEventListener('visibilitychange',()=>{if(!document.hidden)toca3()});let reposo3=0;
const corre3=()=>{if(!bucle3&&B3?.on)bucle3=requestAnimationFrame(paso3)};
const toca3=()=>{if(!B3?.on)return;clearTimeout(reloj3);cancelAnimationFrame(bucle3);bucle3=0;pasoT=performance.now()/1000;corre3()};
/* enciende o apaga la escena en 3D; si el teléfono no puede, queda la foto de la botella */
function bote3(on){if(!B3)return;B3.on=on&&B3.ok;B3.cv.style.visibility=B3.on?'visible':'hidden';$('#bot').classList.toggle('foto',!B3.on);if(!B3.on){RES.length=ANI.length=0;E3.bot.fis=E3.bot.flo=false;cancelAnimationFrame(bucle3);clearTimeout(reloj3);bucle3=0;camCero()}else toca3()}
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
const vidrioS=(v=1)=>{noise([[0,2350,.16*v,520,26],[.004,3780,.09*v,380,30],[0,900,.10*v,120,3]]);buzz(8)},corchoS=()=>{noise([[0,520,.34,260,3],[.012,1250,.16,160,4]]);buzz(14)};
const saltaCorcho=()=>{const b=E3.bot,c=E3.cor,a=b.r*GR_,s=130*b.s;Object.assign(c,{suelto:true,x:b.x+Math.cos(a)*s,y:b.y+Math.sin(a)*s,z:b.z,r:b.r,s:b.s,ps:b.ps});corchoS()};
/* para guardar el mensaje la botella gira sobre la arena y queda con el cuello hacia el papel */
const bocY=()=>Math.min(588,390+HU/2-118*1.3-16),BOC=()=>({x:184,y:bocY(),z:0,r:-81,s:1.3});
const alza=(q,o={})=>{for(const k in q)muelle(E3.bot,k,q[k],{w:5.2,z:.84,...o})},golpe=(k,v)=>{const r=RES.find(r=>r.o==E3.bot&&r.k==k)||muelle(E3.bot,k,E3.bot[k],{w:9,z:.5});r.v+=v};
const eje=d=>{const b=E3.bot,a=b.r*GR_;return[b.x+Math.cos(a)*d*b.s,b.y+Math.sin(a)*d*b.s]},gira=(a,b,k)=>a+(b-a)*k;
/* una mano no arranca ni frena de golpe, y nunca va perfectamente recta */
const mano=k=>k*k*k*(k*(k*6-15)+10),pulso=(t,s)=>(vn(t*2.6+s,s)-.5)*2;
/* gira apoyada en la arena: al deslizarse también rueda un poco y deja su marca */
function acomoda(q,o){const b=E3.bot;alza(q,o);let r=b.r,y=b.y,m=0;return anima3(1100,(k,dt)=>{b.ps+=(b.y-y)/(28.2*b.s)*.6+(b.r-r)*GR_*.35;m+=Math.abs(b.r-r)+Math.abs(b.y-y)*.4;r=b.r;y=b.y;if(m>5&&k<.7){m=0;surco(.32,0)}})}
/* el corcho sale girando, bota y se queda cerca */
function destapa(vx,vy){const c=E3.cor;saltaCorcho();Object.assign(c,{lib:true,marca:0,pt:0,vx,vy,vz:250,vr:210,vp:7.5})}
/* y vuelve: se levanta, se alinea con la boca y entra a presión, con un último empujón */
async function tapa(){const c=E3.cor,b=E3.bot;c.lib=false;quieto(c);const x=c.x,y=c.y,z=c.z,p=c.ps,s0=c.s,t0=((c.pt%6.2832)+9.4248)%6.2832-3.1416,r=((c.r-b.r)%360+540)%360-180;await anima3(430,k=>{const e=mano(k),[X,Y]=eje(133);c.x=gira(x,X,e);c.y=gira(y,Y,mano(clamp(k*1.08)));c.z=gira(z,b.z+2,e)+46*Math.sin(k*Math.PI);c.r=b.r+r*(1-mano(clamp(k*1.25)));c.pt=t0*(1-mano(clamp(k*1.25)));c.s=gira(s0,b.s,e);c.ps=p+1.1*k});
 c.suelto=false;c.pt=0;c.d=30;c.ps=0;await anima3(300,k=>{const u=k<.5?.62*sm(0,.5,k):.62+.38*sm(.62,.95,k);c.d=30-30*u;c.ps=1.3*u});corchoS();golpe('y',34);golpe('r',-5)}
/* El papel guardó la curva de la mano: la orilla se levanta, dobla y el frente corre a velocidad casi pareja mientras el rollo engorda.
   La velocidad sale de una fuerza y un roce, no de una curva dibujada; por eso arranca lento, se traba un poco y al final sigue de largo */
function enrolla(){const o=E3.hoja;return new Promise(ok=>{let v=0,t=0,n=0;const sd=rnd(0,50);const a={t:0,d:1e9,ok(){},f:(_,dt)=>{t+=dt;const p=o.L/HO.vis,ti=.62+.55*vn(o.L*.020+sd,sd)+.14*Math.sin(o.L*.055),meta=(50+470*sm(0,.13,p))*ti,m=1+p*.9;v+=(meta-v)*(1-Math.exp(-dt*9/m));o.L=Math.min(HO.vis,o.L+v*dt);const q=o.L/HO.vis;
   o.r0=27-13*sm(0,.8,q);o.esp=5.6-1.1*sm(.3,1,q);o.fl=1-.30*sm(.5,1,q);o.sk=17*Math.sin(t*2.7+sd)*(1-sm(.8,1,q));ejeHoja();const z=q*6|0;if(z>=n){n=z+1;papel();if(!z)buzz(6)}if(q>=1){ANI.splice(ANI.indexOf(a),1);sigueRodando(v);ok(v)}}};ANI.push(a)})}
/* ya sin hoja por delante, el rollo sigue rodando por su propio impulso hasta que la arena lo para, y la última orilla queda a la vista */
function sigueRodando(v){const o=E3.hoja;let w=v*.62;return new Promise(ok=>{const a={t:0,d:1e9,ok(){},f:(_,dt)=>{const R=radio(o);w=Math.max(0,w-w*1.9*dt-150*dt);o.y-=w*dt;o.sp-=w*dt/R;o.le=Math.min(1,(o.le||0)+dt*2.4);if(w<=0||o.sp<-2.25){ANI.splice(ANI.indexOf(a),1);ok()}}};ANI.push(a)})}
/* al abrirse, el peso de la hoja la tiende; las últimas vueltas corren y la orilla cabecea antes de rendirse */
async function desenrolla(){const o=E3.hoja,sd=rnd(0,50);let n=0;await new Promise(ok=>{let v=0,t=0;const a={t:0,d:1e9,ok(){},f:(_,dt)=>{t+=dt;const p=1-o.L/HO.vis,meta=(90+520*sm(0,.22,p)-150*sm(.72,1,p))*(.68+.5*vn(o.L*.018+sd,sd));v+=(meta-v)*(1-Math.exp(-dt*7));o.L=Math.max(0,o.L-v*dt);const q=1-o.L/HO.vis;o.r0=10+17*sm(0,.8,q);o.esp=4.2+1.4*sm(0,.6,q);o.fl=.5+.5*sm(0,.5,q);o.sk=14*Math.sin(t*2.4+sd)*sm(0,.1,q)*(1-sm(.75,1,q));ejeHoja();const z=q*5|0;if(z>=n){n=z+1;papel()}if(o.L<=26){ANI.splice(ANI.indexOf(a),1);ok()}}};ANI.push(a)});
 const L=o.L;await anima3(760,k=>{o.L=L*Math.exp(-k*4.2)*(.5+.5*Math.cos(k*11))*(1-k);ejeHoja()});o.L=0}
/* apretar y atar: la hoja se ciñe, la cinta da la vuelta y el moño se abre */
function ata(){const o=E3.hoja,r0=o.r0,e0=o.esp,f0=o.fl;CI.A=null;return anima3(1150,k=>{o.lazo=k<.6?.74*(k/.6):.74+.26*sm(.6,.8,k);/* la cinta jala y el papel cede: primero de golpe y luego un poco más */const a=sm(.30,.62,k)*.8+.2*sm(.66,.9,k);o.r0=gira(r0,5,a);o.esp=gira(e0,2.3,a);o.fl=gira(f0,.25,a);o.ap=sm(.42,.70,k)*(1+.35*Math.sin(clamp((k-.6)/.3)*Math.PI));const m=clamp((k-.60)/.40);o.moño=1-Math.exp(-m*4.6)*Math.cos(m*7.5)*(1-m*.2)})}
/* de la arena a la botella: sube, se inclina buscando la boca, y entra. Adentro ya no hay dibujo: lo empuja la mano, el cuello lo roza,
   el moño se aprieta al pasar, y al soltarlo resbala, golpea el fondo, rebota apenas y se recuesta en el vidrio */
function pasa(A,ms,ida){const o=E3.hoja,b=E3.bot,sp=A.sp||0,sd=rnd(0,40);let F0=null;const K1=()=>kD*b.s,vuelo=(f,F)=>{const [[Mx,My],[Cx,Cy],Fr,Fz,Fk]=F;if(o.dentro){o.dentro=0;o.encima=true}const e=mano(clamp(f*.93+.07*f)),i=1-e,te=1-Math.pow(f,3);
   o.x=i*i*A.x+2*i*e*Cx+e*e*Mx+pulso(f*2,sd)*3*te*Math.sin(f*Math.PI);o.y=i*i*A.y+2*i*e*Cy+e*e*My+pulso(f*2,sd+9)*3*te*Math.sin(f*Math.PI);o.k=gira(1,Fk,mano(clamp(f*1.3)));const g=mano(clamp((f-.04)/.84));o.r=gira(.7,Fr,g)+2.6*Math.sin(f*5)*(1-f);o.z=gira(0,Fz-radio(o)*Fk,e)+92*Math.sin(Math.PI*Math.pow(f,.8));o.pi=.46*Math.sin(Math.PI*Math.pow(f,1.25))*(1-.2*f);o.sp=sp+.35*Math.sin(f*Math.PI)},
  boca=()=>[eje(FUE-118),eje(FUE-23),b.r,b.z,K1()];
 if(ida)return anima3(ms*.62,k=>vuelo(k,boca())).then(()=>new Promise(ok=>{o.dentro=1;o.encima=false;o.pi=0;o.k=kD;o.seno=FUE;b.al=b.av=0;let v=-250,t=0,roz=0,fondo=0,hecho=0;vidrioS(.28);golpe('r',2);const a={t:0,d:1e9,ok(){},f:(_,dt)=>{const n=Math.ceil(dt/.004),h=dt/n;t+=dt;
   for(let i=0;i<n;i++){const s=o.seno,cu=Math.exp(-Math.pow((s-206)/15,2)),mano_=s>150;/* mientras la mano empuja: se traba y suelta en la boca */
    if(mano_){const meta=-(215+70*vn(t*7+sd,sd))*(1-.62*cu);v+=(meta-v)*(1-Math.exp(-h*16))}else v+=(-120-v*1.1)*h*1.0;/* suelto: cae por el vidrio inclinado y roza */
    if(!mano_&&fondo)v-=Math.sign(v)*Math.min(Math.abs(v),240*h);o.seno+=v*h;o.moño=1-.42*cu;b.av+=(vn(t*9,sd)-.5)*h*30*(s<190?1:0);
    if(o.seno<FON){o.seno=FON;const g=-v;if(!fondo){vidrioS(.55);golpe('y',g*.10);golpe('r',g*.012)}v=g*.26;b.av+=g*.012;if(++fondo>2||g<26){v=0;hecho=1}}}
   if(s_(o.seno)&&!roz){roz=1;papel()}o.sp+=v*.0009*Math.sin(t*9)*dt*60*.1;if(fondo&&!a.ya){a.ya=1;ok()}if(hecho||t>3){o.seno=Math.max(FON,o.seno);ANI.splice(ANI.indexOf(a),1);ok()}}},s_=s=>s<250;ANI.push(a)}));
 /* al sacarlo: un par de tirones cortos y luego sale de una vez */
 return anima3(ms*.42,k=>{const e=mano(k)*.94+.06*k;o.seno=gira(FON,FUE,e)+3*Math.sin(k*15)*(1-k);o.moño=1-.42*Math.exp(-Math.pow((o.seno-206)/15,2))}).then(()=>{F0=boca();return anima3(ms*.62,k=>vuelo(1-k,F0))}).then(()=>{o.pi=0})}
async function zarpar3(){busy=true;$('#f7').classList.remove('show');fadeL('#e-bot');const b=E3.bot,o=E3.hoja,K=$('#carta');copiaHoja();dvT=dpT=0;for(const e of [$('#m-va'),$('#m-no')])e.animate([{opacity:1},{opacity:0}],{duration:160,fill:'forwards'});await wait(180);
 enSuelo();o.encima=true;E3.sigue=true;toca3();await nap();K.style.visibility='hidden';
 /* mientras el papel se enrolla, la botella se destapa y gira hacia él: todo es un mismo movimiento */
 const rueda=enrolla();await wait(430);destapa(14,74);vidrioS(.25);while(o.L<120)await wait(30);const gir=acomoda(BOC());await rueda;
 await wait(300);const at=ata();await at;await wait(120);setTimeout(cerca,430);await pasa({x:o.x,y:o.y,sp:o.sp},1450,true);await gir;await wait(260);await tapa();
 $('#m-t').value='';/* un respiro: la botella queda en la arena, con el mensaje adentro, y recién entonces la marea empieza a subir */
 lejos(2.4);await wait(620);noise([[0,380,.07,3600,.6],[.7,620,.05,2600,.5]]);await wait(480);await marea();
 b.flo=false;E3.vis=false;E3.sigue=false;pinta3();sandClear();modo='enviado';REST[7]=[];settle(7);dv=dp=0;for(const e of [$('#m-va'),$('#m-no')])e.getAnimations().forEach(a=>a.cancel());$('#m1').hidden=true;$('#f7a').hidden=$('#f7c').hidden=true;$('#f7b').hidden=false;$('#bot').hidden=true;bote3(false);HINT[7]();$('#f7').classList.add('show');busy=false}
const aFlote=(q={})=>{const b=E3.bot;RES.splice(0,RES.length,...RES.filter(r=>r.o==CAM));Object.assign(b,{vx:0,vy:0,om:0,w:0,zv:0,vpi:0,pi:0,ro:0,dx:0,dy:0,gi:0,rem:1,osc:1,ed:null,va:0,ag:0,meta:null,flo:true},q)};
/* la ola sube sin prisa, la moja, la levanta y la hace girar; se queda un momento flotando a su aire y la resaca se la lleva mar adentro */
async function marea(){const b=E3.bot,s0=b.s,lado_=Math.random()<.5?-1:1;aFlote();sandClear();clearL();const sube=surge(Math.min(HU-6,my(b.y)+215),2.5);let t=0,ido=false,va=0;
 const viaje=new Promise(ok=>{const a={t:0,d:1e9,ok(){},f:(_,dt)=>{t+=dt;const D=borde(b.x)-b.y;if(b.ag>.75)va+=dt;b.gi=lado_*(9.5*sm(0,1.1,va)*(1-.6*sm(2.6,4.4,va))+3*Math.sin(va*1.7));/* la corriente crece de a poco; si el filo la alcanza, jala más */
   const m=sm(1.7,3.8,va);b.dy=-(16+250*m)-(va>1.7?Math.max(0,120-D)*2.4:0);b.dx=lado_*46*Math.sin(va*1.1)+(195-b.x)*.5;b.s=s0*(1-.22*sm(60,-620,b.y));if(!ido&&va>1.7){ido=true;surge(null,4.3)}
   if(b.y<-(HU-780)/2-165*b.s||t>13){ANI.splice(ANI.indexOf(a),1);ok()}}};ANI.push(a)});await viaje;while(flood)await wait(60)}
/* así llega: entra flotando detrás de la ola, desde mar abierto, girando a su aire; el agua la acerca, se retira y la deja varada donde quedó */
function llegar(){const b=E3.bot,[X,Y,R,S]=BOTE[modo],lado_=Math.random()<.5?-1:1;E3.sigue=true;Object.assign(b,{x:195+lado_*rnd(50,95),y:-(HU-780)/2-150,r:R+lado_*rnd(150,205),s:S*.86,z:6,wa:1,ov:0,gr:0,mo:0});aFlote({vy:120,wa:1,meta:{r:R,k:0}});toca3();let t=0,fin=0,y0=null,m=0;E3.cerca_=false;
 return E3.llega=new Promise(ok=>{const a={t:0,d:1e9,ok(){},f:(_,dt)=>{t+=dt;const dx=X-b.x,dy=Y-b.y,d=Math.hypot(dx,dy),D=borde(b.x)-b.y,pu=.70+.5*Math.max(0,Math.sin(t*2.3));E3.cerca_=d<150;
   b.s+=(S-b.s)*(1-Math.exp(-dt*1.1));b.meta.k=sm(460,60,d);b.rem=.25+.75*sm(20,220,d);b.osc=.25+.75*sm(10,200,d);
   if(b.ag>.06&&!fin){const v=Math.min(300,d*2.1)*pu,al=clamp((D-40)/70);b.dx=dx/(d||1)*v;b.dy=dy/(d||1)*v*(dy>0?al:1);b.gi=lado_*-.35*sm(120,400,d)}
   else if(t>1){/* varada: lo poco que falta lo hace rodando sobre la arena mojada */if(!fin){fin=.001;b.dx=b.dy=0;b.gi=0;y0=b.y}fin+=dt;const e=1-Math.exp(-dt*3.4*Math.min(1,fin*2.2));b.x+=dx*e;b.r+=(R-b.r)*e;const y=b.y;b.y+=dy*e;b.ps-=(b.y-y)/(28.2*b.s);m+=Math.abs(b.y-y)+Math.abs(dx*e);if(m>1.6){m=0;surco(.6,1)}b.mo=.9*Math.exp(-Math.max(0,fin-.6)*.3);
    if(fin>2.6||fin>.9&&d<.4&&Math.abs(b.r-R)<.3){b.flo=false;Object.assign(b,{x:X,y:Y,r:R,s:S,z:0,wa:0,ov:0,pit:1,pi:0,ro:0});ANI.splice(ANI.indexOf(a),1);if(!busy)E3.sigue=false;E3.llega=null;ok();(function seca(){if(b.mo>.01&&B3?.on&&scene==7){b.mo*=.9;setTimeout(seca,220)}else b.mo=0})()}}}};ANI.push(a)})}
/* el corcho deja su marca al caer */
function surcoCorcho(c){for(let i=0;i<26;i++)speck(mx(c.x+rnd(-13,13)),my(c.y+rnd(-7,9)),1.1);noise([[0,380,.08,300,1.2]])}
/* traer: el invitado abre la botella de los novios */
async function abrir3(){busy=true;const b=E3.bot,o=E3.hoja,c=E3.cor,K=$('#carta');$('#abre').hidden=true;fadeL('#e-bot');modo='abierta';carta7();K.style.visibility='hidden';$(LIBRO?'#m1':'#m2').hidden=false;copiaHoja();E3.sigue=true;b.fis=false;ANI.length=0;Object.assign(b,{wa:0,ov:0,z:0,pit:1,pi:0,ro:0,flo:false});E3.llega=null;toca3();
 vidrioS(.3);acomoda(BOC());muelle(b,'al',0,{w:7,z:.5});cerca();await wait(330);noise([[0,640,.07,700,9]]);await anima3(200,k=>{c.ps=.9*k;c.d=5*k*k});destapa(30,60);await wait(300);papel();
 const A={x:HO.cx,y:HO.cy+HO.H/2-HO.o-HO.vis,sp:o.sp};const va=pasa(A,1250,false);await wait(660);lejos(3.6);const [bx,by,br,bs]=BOTE.abierta;const vu=acomoda({x:bx,y:by,z:0,s:bs,r:br},{w:4.6});await va;
 const tapon=wait(120).then(tapa);o.L=HO.vis;o.sp=0;o.z=0;o.k=1;o.r=.7;shock(195,o.y,34);const m0=o.moño,p0=o.sp;await anima3(480,k=>{o.sp=p0*(1-mano(k));o.ap=1-k;o.le=1-k;o.moño=m0*(1-sm(0,.6,k));o.lazo=1-sm(.35,1,k);o.r0=5+5*k;o.esp=2.3+1.9*k;o.fl=.25+.25*k});ejeHoja();await desenrolla();await Promise.all([tapon,vu]);RES.length=0;camCero();
 /* la hoja real ocupa su lugar */
 K.style.visibility='';for(const e of $$('#m2>*'))if(e.id!='m-h'&&e.id!='m-p')e.animate([{opacity:0},{opacity:1}],{duration:600});await nap();await nap();o.on=false;
 REST[7]=[CARTA7];seat(7,200);HINT[7]();$('#f7a').hidden=$('#f7b').hidden=true;$('#f7c').hidden=false;$('#f7').classList.add('show');busy=false;E3.sigue=false}
/* deja la botella en su sitio según el momento; si viene del mar, primero flota hasta ahí */
const cardi=async()=>{if(CARDI)return true;const i=new Image;i.src=CARDR;try{await i.decode();CARDI=i;return true}catch(e){return false}};
function monta3(){RES.length=ANI.length=0;const b=E3.bot,o=E3.hoja;Object.assign(b,{ps:.4,vx:0,vy:0,om:0,w:0,z:0,wa:0,ov:0,gr:0,al:.12,av:0,pit:1,pi:0,ro:0,fis:false,flo:false,s:1,mo:0});CI.A=null;Object.assign(E3.cor,{on:true,d:0,suelto:false,lib:false,ps:0,pt:0,z:0});camCero();E3.sigue=false;E3.llega=null;E3.vis=modo!='enviado'&&modo!='todas'&&!inicio3.pend;const [x,y,r,s]=BOTE[modo]||[195,390,0,1];Object.assign(b,{x,y,r,s});
 if(modo=='leer')Object.assign(o,{on:true,dentro:1,encima:false,L:HO.vis,r0:5,esp:2.3,sp:-2.2,k:kD,seno:FON,lazo:1,moño:.85,sk:0,fl:.25,pi:0,ap:1,le:1});else o.on=false}
async function pon3(){if(calm)return;if(E3.llega||modo=='todas')return;const m=modo;if(!await cardi())return;if(!await hacerB3()||scene!=7||modo!=m)return bote3(false);monta3();if(modo=='enviado')return bote3(false);bote3(true)}
/* la que estaba en la arena no desaparece: la ola nueva la levanta y se la lleva de lado */
async function saca3(){const b=E3.bot,la=b.x<195?-1:1;if(E3.vis===false)return;while(flood?.up&&borde(b.x)<b.y-40)await wait(30);E3.hoja.on=!!E3.hoja.dentro;aFlote();E3.sigue=true;toca3();let t=0;await new Promise(ok=>{const a={t:0,d:1e9,ok(){},f:(_,dt)=>{t+=dt;b.gi=-la*8*sm(0,.6,t);b.dx=la*(60+420*sm(.1,1.3,t));b.dy=-40-120*sm(.2,1.4,t);if(Math.abs(b.x-195)>WU/2+165*b.s||t>4){ANI.splice(ANI.indexOf(a),1);ok()}}};ANI.push(a)});b.flo=false;E3.vis=false}
/* al abrir la página: el agua de espera se aparta y ya se la ve venir flotando */
async function inicio3(){const t0=performance.now();inicio3.pend=0;while(!B3?.on&&performance.now()-t0<2600)await wait(60);if(!B3?.on){await calmWater();inicio3.ya=true;return}E3.vis=false;up_ok=true;inicio3.ya=true;await calmWater();monta3();llegar();for(let i=0;i<64&&E3.llega&&!E3.cerca_;i++)await wait(50)}inicio3.pend=0;
/* la ola que tapa la escena anterior ya la trae: empieza a verse detrás del frente, cuando el mar cubrió media pantalla */
async function trae3(){if(calm)return;const m=modo;if(B3?.on&&scene==7)await saca3();if(m=='enviado'||m=='todas'){if(B3)bote3(false);return}if(!await cardi()||!await hacerB3()||modo!=m)return;while(flood?.up&&borde(195)<330)await wait(40);monta3();bote3(true);llegar()}
