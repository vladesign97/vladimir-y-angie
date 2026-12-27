/* sombra de una gaviota. Pasa casi todo el tiempo planeando: alas largas y angostas, con la muñeca adelantada y las puntas afinadas hacia atrás.
   De vez en cuando da dos o tres golpes amplios y lentos. El hombro manda, el antebrazo lo sigue y la punta llega tarde y se dobla con el aire */
function gull(){if(calm||$('.ave'))return;const M=236,c=document.createElement('canvas'),g=c.getContext('2d'),c2=document.createElement('canvas'),q2=c2.getContext('2d');c.className='ave';c.setAttribute('aria-hidden','true');$('.stage.over').prepend(c);
 let a=null;const ala=()=>({a:.14,va:0,b:.06,vb:0,m:-.06,vm:0,e:.1,ve:0}),vuela=()=>{setTimeout(vuela,rnd(30000,48000));if(busy||a||document.hidden||LUZ.noche||scene==6||quality<.5)return;const w=WU/2+105,iz=Math.random()<.6;/* entra por un lado y cruza hacia el mar */
  a={x:195+(iz?-w:w),y:rnd(430,620),h:(iz?-.36:Math.PI+.36)+rnd(-.10,.10),v:74,b:0,vb:0,alt:58,f:0,k:0,n:0,esp:rnd(1.2,2.2),s:rnd(0,9),t:0,z:0,vz:0,fr:1.55,W:[ala(),ala()],last:performance.now()};const q=Math.min(1.5,devicePixelRatio||1);for(const k of [c,c2])k.width=k.height=Math.round(M*U*q);c.style.width=c.style.height=M*U+'px';a.q=c.width/M;requestAnimationFrame(paso)};
 const re=(o,k,v,t,w,z,h)=>{o[v]+=((t-o[k])*w*w-2*z*w*o[v])*h;o[k]+=o[v]*h};
 function paso(now){if(!a)return;const d=Math.min(.05,(now-a.last)/1000);a.last=now;a.t+=d;
  // planeo largo; cuando pierde altura, dos o tres golpes sin prisa. La fuerza crece y se apaga de a poco: nunca arranca de golpe
  if(a.n>0){const f0=a.f;a.f+=d*a.fr;if(Math.floor(a.f)>Math.floor(f0)){a.n--;a.fr=rnd(1.45,1.75);if(!a.n)a.esp=rnd(3.4,5.6)}}else if((a.esp-=d)<0){a.n=2+(Math.random()*2|0);a.f=0}
  a.k+=((a.n>0?1:0)-a.k)*(1-Math.exp(-d*2.4));if(!a.n&&a.k>.04)a.f+=d*a.fr*a.k;
  const u=a.f%1,an=u<.54?u/.54*.5:.5+(u-.54)/.46*.5,A=a.k,sube=u<.54?0:Math.pow(Math.sin((an-.5)*6.2832),2),baja=u<.54?Math.pow(Math.sin(an*6.2832),2)*A:0,ho=.15+.03*Math.sin(a.t*.9+a.s)+A*(.02+.50*Math.cos(an*6.2832));
  const n=Math.max(1,Math.ceil(d/.005)),h=d/n;for(let i=0;i<n;i++)a.W.forEach((w,j)=>{const L=j?1:-1,aire=(vn(a.t*1.1+j*7,a.s)-.5)*.055;// el aire mueve cada ala por su cuenta
   re(w,'a','va',ho+aire,30,.9,h);re(w,'b','vb',w.a*.80-.09+aire,19,.72,h);re(w,'m','vm',w.b-.12,14,.62,h);re(w,'e','ve',.10+A*.42*sube+.16*Math.max(0,L*a.b)+aire,15,.9,h)});
  re(a,'z','vz',baja*3.2-sube*A*2,11,.7,d);
  a.v+=((76+baja*22-a.v)*.8)*d;a.alt+=((58+4*Math.sin(a.t*.5)-a.alt)*.4+baja*7)*d;
  // vira muy abierto, ladeándose de a poco
  re(a,'b','vb',.34*(vn(a.t*.24+a.s,3)-.5)*2,1.7,1,d);a.h+=a.b*.42*d;
  a.x+=Math.cos(a.h)*a.v*d;a.y+=(Math.sin(a.h)*a.v+3*Math.sin(a.t*.7))*d;
  if(a.t>22||a.x<195-WU/2-160||a.x>195+WU/2+160||a.y<390-HU/2-140||busy&&(a.o=(a.o??1)-d*1.6)<0){a=null;c.style.opacity=0;return}
  dibuja();c.style.opacity=.27*(a.o??1)*clamp(a.t*2);c.style.transform=`translate(${(a.x-M/2)*U}px,${(a.y-M/2)*U}px)`;requestAnimationFrame(paso)}
 // une los puntos con una curva suave
 const curva=(P,i0)=>{for(let i=i0;i<P.length-1;i++){const A=P[Math.max(0,i-1)],B=P[i],C=P[i+1],D=P[Math.min(P.length-1,i+2)];q2.bezierCurveTo(B[0]+(C[0]-A[0])/6,B[1]+(C[1]-A[1])/6,C[0]-(D[0]-B[0])/6,C[1]-(D[1]-B[1])/6,C[0],C[1])}};
 function dibuja(){const s=(1+(a.alt-58)*.006)*1.08,ca=Math.cos(a.h),sa=Math.sin(a.h),cb=Math.cos(a.b),sb=Math.sin(a.b);q2.setTransform(1,0,0,1,0,0);q2.clearRect(0,0,c.width,c.height);q2.fillStyle='#000';
  // p: hacia delante, l: hacia el ala, z: altura sobre el cuerpo; al ladearse un ala baja y la otra sube, y el sol de lado separa la sombra según la altura
  const P=(p,l0,z0)=>{const l=l0*cb-z0*sb,z=z0*cb+l0*sb;return[(M/2+(p*ca-l*sa+(z+a.z)*.42)*s)*a.q,(M/2+(p*sa+l*ca+(z+a.z)*.32)*s)*a.q]};
  a.W.forEach((w,j)=>{const L=j?1:-1,e=w.e,T=[[7,3,0]],seg=(l,ba,al)=>{const o=T[T.length-1],q=l*Math.cos(al);T.push([o[0]-q*Math.sin(ba),o[1]+q*Math.cos(ba),o[2]+l*Math.sin(al)])};
   // hueso: brazo corto hacia delante, antebrazo largo, y la mano que barre hacia atrás hasta la punta. Al recogerse, la muñeca se adelanta y la mano se cierra
   seg(16,-.30-.18*e,w.a);seg(27,-.13-.42*e,w.b);seg(22,.34+.62*e,w.m);seg(25,.60+.78*e,w.m-.05-.05*Math.max(0,w.vb));
   const mz=(A,B,t)=>A.map((q,i)=>q+(B[i]-q)*t),V=(X,p=0)=>P(X[0]+p,L*X[1],X[2]),[H,C,W,N,F]=T;
   // borde de ataque limpio y borde de salida casi recto: el ala se afina de forma pareja hasta la punta
   const B=[P(12,0,0),V(H,2.2),V(C,1.6),V(mz(C,W,.6),1.5),V(W,1),V(N,.3),V(F)],R=[V(F),V(mz(N,F,.45),-5.6),V(N,-9.4),V(mz(W,N,.35),-13.6),V(W,-16.6),V(mz(C,W,.5),-17.6),V(C,-17.8),V(mz(H,C,.4),-17),P(-13,0,0)];
   q2.beginPath();q2.moveTo(...B[0]);curva(B,0);curva(R,0);q2.closePath();q2.fill()});
  // cuerpo lleno, cabeza redonda, pico corto y cola en abanico corto
  const co=6.2+2.4*Math.abs(a.b)+1.2*(1-a.k),gi=a.b*4;q2.beginPath();q2.moveTo(...P(30,0,0));q2.quadraticCurveTo(...P(27.500,1,0),...P(26,2.3,0));q2.bezierCurveTo(...P(24,4.3,0),...P(20,4.2,0),...P(16,4.8,0));q2.bezierCurveTo(...P(8,7.2,0),...P(-4,7.4,0),...P(-15,3.6,0));q2.lineTo(...P(-28,co+gi,0));q2.quadraticCurveTo(...P(-30,gi,0),...P(-28,-co+gi,0));q2.lineTo(...P(-15,-3.6,0));q2.bezierCurveTo(...P(-4,-7.4,0),...P(8,-7.2,0),...P(16,-4.8,0));q2.bezierCurveTo(...P(20,-4.2,0),...P(24,-4.3,0),...P(26,-2.3,0));q2.quadraticCurveTo(...P(27.500,-1,0),...P(30,0,0));q2.fill();
  g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,c.width,c.height);g.shadowColor='#1d1408';g.shadowBlur=(2.6+a.alt*.045)*a.q;g.shadowOffsetX=4000;g.drawImage(c2,-4000,0)}
 gull.fuera=()=>({a,dibuja,c,c2,paso});setTimeout(vuela,8000);gull.ya=vuela}
