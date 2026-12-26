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
