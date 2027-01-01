/* Enlace por familia: nombre + cupos + sal + verificación, solo con letras y números */
const ABC='abcdefghijklmnopqrstuvwxyzáéíóúüñ .,&\'-()0123456789^|',UP=ABC.indexOf('^'),SEP=UP+1,B32='abcdefghijkmnpqrstuvwxyz23456789';
const fnv=a=>{let h=0x811c9dc5^0x5ea51de;for(const v of a)h=Math.imul(h^v,16777619)>>>0;h^=h>>>15;return h>>>0};
const mix=(b,k)=>{let s=k+1;return b.map(v=>{s=Math.imul(s,1103515245)+12345>>>0;return v^(s>>>16&63)})};
const pack=(v,f,t)=>{let a=0,n=0,o=[];for(const x of v){a=a<<f|x;n+=f;while(n>=t){n-=t;o.push(a>>n&(1<<t)-1)}a&=(1<<n)-1}return[o,a,n]};
const sixes=k=>[k>>12&63,k>>6&63,k&63];
const codeOf=k=>[...pack(sixes(k).concat(0),6,5)[0]].slice(0,4).map(i=>B32[i]).join('').toUpperCase();
const clean=t=>[...t.normalize('NFC').replace(/\s+/g,' ').trim()].filter(c=>{const i=ABC.indexOf(c.toLowerCase());return i>=0&&i<UP}).join('').trim();
function encodeInvite(name,members,salt=crypto.getRandomValues(new Uint8Array(6))){const b=[members.length,...[...salt].map(x=>x&63)];const put=t=>{for(const ch of clean(t)){const l=ch.toLowerCase();if(l!==ch)b.push(UP);b.push(ABC.indexOf(l))}};put(name);if(members.some(Boolean))for(const m of members){b.push(SEP);put(m)}
 const k=fnv(b)&0x3ffff,[o,a,n]=pack(sixes(k).concat(mix(b,k)),6,5);if(n)o.push(a<<5-n&31);return{hash:'inv-'+o.map(i=>B32[i]).join(''),code:codeOf(k)}}
function decodeInvite(h){const m=/^#?inv-([a-z0-9]+)$/i.exec(h||'');if(!m)return null;const q=[...m[1].toLowerCase()].map(c=>B32.indexOf(c));if(q.includes(-1))return{bad:true};
 const [v,ra,rn]=pack(q,5,6);if(ra||rn>4||v.length<11)return{bad:true};const k=v[0]<<12|v[1]<<6|v[2],b=mix(v.slice(3),k);if((fnv(b)&0x3ffff)!==k||!b[0])return{bad:true};
 let s='',up=false;for(const i of b.slice(7)){const c=ABC[i];if(c==='^'){up=true;continue}s+=up?c.toUpperCase():c;up=false}
 const p=s.split('|');return{name:p[0],seats:b[0],code:codeOf(k),members:Array.from({length:b[0]},(_,i)=>p[i+1]||''),hash:'inv-'+m[1].toLowerCase()}}
/* enlace corto: los primeros ocho signos del largo. No lleva el nombre: la hoja dice de quién es. Los largos siguen sirviendo igual */
const cortoDe=id=>id.slice(4,12),esCorto=h=>/^#?([a-km-np-z2-9]{8})$/i.exec(h||'')?.[1].toLowerCase();
