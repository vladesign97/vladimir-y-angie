{let vt=1000,q=[],raf=[],id=1;performance.now=()=>vt;const D=Date.now.bind(Date),d0=D();window.requestAnimationFrame=f=>{raf.push(f);return id++};
const rs=window.setTimeout.bind(window);window.setTimeout=(f,ms=0)=>{q.push({f,t:vt+ms,id});return id++};window.clearTimeout=i=>{q=q.filter(x=>x.id!==i)};
const ch=new MessageChannel,w=[];ch.port1.onmessage=()=>w.shift()();const macro=()=>new Promise(r=>{w.push(r);ch.port2.postMessage(0)});
window.adv=async(ms,st=16)=>{for(let e=vt+ms;vt<e;){vt+=st;const due=q.filter(x=>x.t<=vt);q=q.filter(x=>x.t>vt);for(const x of due)x.f();
 for(const a of document.getAnimations()){if(a.playState==='finished')continue;if(a.playState!=='paused')a.pause();a.currentTime=(a.currentTime||0)+st;if(a.currentTime>=a.effect.getComputedTiming().endTime)a.finish()}
 await macro();const r=raf;raf=[];for(const f of r)f(vt);await macro()}return scene+' '+busy}}
