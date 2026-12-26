/* el agua del primer instante: mismo oleaje, mismos colores y mismo reloj que el mar completo (FS_SEA en app.js), sin esperar ninguna descarga */
/* pantalla completa de verdad. En Android y computadora la da el navegador al tocar el sello. Safari de iPhone no la ofrece, pero sí deja que la página
   se dibuje debajo de la hora y de la barra de direcciones cuando el documento es más alto que la ventana y está desplazado justo esa franja:
   el lienzo mide toda la pantalla, el documento se queda quieto en esa posición y las coordenadas del dedo se corrigen con PANTALLA.top */
window.PANTALLA=(()=>{const d=document.documentElement,n=navigator,ios=/iPhone/.test(n.userAgent)&&!/CriOS|FxiOS|EdgiOS|OPT\/|GSA|FBAN|FBAV|Instagram/.test(n.userAgent),ver=+(n.userAgent.match(/Version\/(\d+)/)||[])[1]||(window.CSS?.supports?.('anchor-name','--a')?26:0);
 const long=Math.max(screen.width,screen.height),tops={667:20,736:20,812:47,844:47,852:59,874:62,896:47,912:68,926:47,932:59,956:62};
 const o={on:false,top:0,ios:ios&&ver>=26,alto:()=>tops[long]??59,size:()=>long,/* responde si la pantalla cambió, para esperar el tamaño nuevo antes de animar */
  async ask(){const f=d.requestFullscreen||d.webkitRequestFullscreen;if(!f||!matchMedia('(pointer:coarse)').matches||document.fullscreenElement||document.webkitFullscreenElement||matchMedia('(display-mode:standalone),(display-mode:fullscreen)').matches)return false;const h=innerHeight;try{await Promise.race([f.call(d,{navigationUI:'hide'}),new Promise((_,k)=>setTimeout(k,900))]);for(let i=0;i<14&&innerHeight==h;i++)await new Promise(k=>setTimeout(k,25));await new Promise(k=>setTimeout(k,60));return innerHeight!=h}catch(e){return false}}};
 const fit=()=>{const on=ios&&ver>=26&&innerWidth<innerHeight&&innerHeight<long-(n.standalone?70:0)&&innerHeight>long*.6;o.on=on;o.top=on?(tops[long]??59):0;d.classList.toggle('full',on);d.style.setProperty('--fh',long+'px');d.style.setProperty('--oy',o.top+'px');if(on&&Math.abs(scrollY-o.top)>.5)scrollTo(0,o.top)};
 if('PANEL'!='1'&&ios){fit();for(const e of ['resize','pageshow','scroll','orientationchange','visibilitychange'])(e=='visibilitychange'?document:window).addEventListener(e,()=>!document.body.classList.contains('nv')&&fit())}if('PANEL'=='1'&&o.ios)d.style.setProperty('--ah',long+o.alto()+'px');return o})();
(()=>{const box=document.getElementById('agua'),cv=box.firstChild,A=window.AG={t0:performance.now(),end(){A.off=1;g&&g.getExtension('WEBGL_lose_context')?.loseContext()}};
const g=cv.getContext('webgl',{alpha:false,antialias:false,powerPreference:'high-performance'});if(!g)return;
const fs=`precision highp float;uniform vec2 R;uniform float K,T,FM;uniform sampler2D F;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
float ca(vec2 uv){vec2 p=mod(uv*6.2831,6.2831)-250.,i=p;float c=1.;for(int k=0;k<4;k++){float t=T*.45*(1.-3.5/float(k+1));i=p+vec2(cos(t-i.x)+sin(t+i.y),sin(t-i.y)+cos(t+i.x));c+=1./length(vec2(p.x/(sin(i.x+t)/.005),p.y/(cos(i.y+t)/.005)));}c=1.17-pow(c/4.,1.4);return pow(abs(c),8.);}
void main(){vec2 p=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y)/K;float d=R.y/K+110.+9.*sin(p.x*.0105+T*.23)+4.*sin(p.x*.031-T*.34)-p.y;
vec2 q=vec2(n(p*.018+T*.12),n(p*.018+7.-T*.1))-.5+(vec2(n(p*.055+T*.34),n(p*.055+3.-T*.31))-.5)*.30;
vec3 c=mix(vec3(.565,.835,1.),vec3(.36,.70,.90),smoothstep(110.,620.,d));c+=min(ca((p+q*16.)/310.),1.4)*vec3(.30,.27,.22);c*=1.+(n(p*.012+vec2(0,T*.15))-.5)*.12;
float gt=n(p*.42+vec2(T*.9,-T*.7))*n(p*.37-vec2(T*.8,T*.5));c+=smoothstep(.62,.80,gt)*vec3(.34,.32,.28);c=mix(vec3(.47,.41,.34),c,mix(.15,.985,smoothstep(0.,250.,d)));
float bx=p.x*.94+p.y*.34,y2=(p.y*.94-p.x*.34-d*.5+q.y*26.)/372.;vec2 u=vec2((bx+q.x*30.+90.*n(p*.004))/560.+.37,.04+.60*abs(fract(y2)*2.-1.));u.x=1.-abs(mod(u.x,2.)-1.);
float f=clamp(texture2D(F,u).r*smoothstep(120.,300.,d)*(.25+.6*n(p*.011+3.))*1.32-.10,0.,1.)*(.90+.16*n(p*.22+vec2(T*.7,-T*.5)))*FM;
gl_FragColor=vec4(mix(c,vec3(.965,.985,1.)-vec3(.075,.05,.03)*(1.-smoothstep(.2,.9,f)),f),1.);}`;
const p=g.createProgram();for(const [t,s] of [[g.VERTEX_SHADER,'attribute vec2 a;void main(){gl_Position=vec4(a,0,1);}'],[g.FRAGMENT_SHADER,fs]]){const x=g.createShader(t);g.shaderSource(x,s);g.compileShader(x);g.attachShader(p,x)}
g.linkProgram(p);g.useProgram(p);g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);const l=g.getAttribLocation(p,'a');g.enableVertexAttribArray(l);g.vertexAttribPointer(l,2,g.FLOAT,false,0,0);
const u=k=>g.getUniformLocation(p,k),uR=u('R'),uK=u('K'),uT=u('T'),uF=u('FM'),still=matchMedia('(prefers-reduced-motion:reduce)').matches;g.bindTexture(g.TEXTURE_2D,g.createTexture());g.texImage2D(g.TEXTURE_2D,0,g.LUMINANCE,1,1,0,g.LUMINANCE,g.UNSIGNED_BYTE,new Uint8Array(1));
let w=0,h=0,fm=0,was=0,ready=false;
const draw=()=>{if(A.off||g.isContextLost())return;const W=innerWidth,H=window.PANTALLA?.on?PANTALLA.size():'PANEL'=='1'&&PANTALLA.ios?PANTALLA.size()+PANTALLA.alto():innerHeight,now=performance.now(),d=Math.min(devicePixelRatio||1,1.6,Math.sqrt(9e5/(W*H)));if(w!=W||h!=H){w=W;h=H;cv.width=Math.round(W*d);cv.height=Math.round(H*d);g.viewport(0,0,cv.width,cv.height)}
 const e=document.getElementById('esp');if(!ready&&e&&e.complete&&e.naturalWidth){ready=true;g.texImage2D(g.TEXTURE_2D,0,g.LUMINANCE,g.LUMINANCE,g.UNSIGNED_BYTE,e);for(const k of [g.TEXTURE_WRAP_S,g.TEXTURE_WRAP_T])g.texParameteri(g.TEXTURE_2D,k,g.CLAMP_TO_EDGE);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR)}
 if(ready)fm=Math.min(1,fm+(was?now-was:16)/420);was=now;const U=A.panel?Math.min(W/390,1.25):Math.min(W/390,H/780);
 g.uniform2f(uR,cv.width,cv.height);g.uniform1f(uK,cv.width/W*U);g.uniform1f(uT,still?3:(now-A.t0)/1000);g.uniform1f(uF,fm*fm*(3-2*fm));g.drawArrays(g.TRIANGLES,0,3);A.n=(A.n||0)+1;if(!still||fm<1)requestAnimationFrame(draw)};
draw()})();
