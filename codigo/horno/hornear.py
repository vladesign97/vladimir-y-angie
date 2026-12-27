"""Luz real de la botella: se lanzan millones de rayos de sol a través del vidrio y se anota dónde caen sobre la arena.
Sale assets/bot-luz.webp (trece rumbos, uno debajo del otro). El cielo que refleja el vidrio, assets/bot-cielo.webp, lo hace cielo.py."""
import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter as G
rng=np.random.default_rng(7);sm=lambda a,b,x:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
def R(s):
    b=28.2*np.maximum(1-np.clip(1-s/13,0,1)**3.6,0)**.28;k=sm(142,199,s);k=k*.75+.25*sm(0,1,k);r=b+(12.7-b)*k
    return r+3.1*np.sqrt(np.maximum(0,1-np.abs((s-207.5)/4.6)**2))+2.5*np.sqrt(np.maximum(0,1-np.abs((s-215.4)/4)**2))
def Ri(s):return np.where(s<6.5,0,np.minimum(R(s)-(2.3+1.3*sm(150,200,s)),25.9*np.maximum(1-np.clip(1-(s-6.5)/12,0,1)**2.6,0)**.42))
X=np.linspace(-4,224,2281);T=[R(X)*(X>0)*(X<219.4),Ri(X)*(X<219.4)];D=[np.clip(np.gradient(t,X),-5,5) for t in T]
f=lambda a,x:np.interp(x,X,a)
def hit(o,d,c,far):
    x=o[:,0].copy();ok=np.ones(len(o),bool);t=np.zeros(len(o));a=(d[:,1:]**2).sum(1)+1e-9;b=(o[:,1:]*d[:,1:]).sum(1);q=(o[:,1:]**2).sum(1)
    for _ in range(7):
        r=f(T[c],x);z=b*b-a*(q-r*r);ok=z>0;t=(-b+far*np.sqrt(np.maximum(z,0)))/a;x=.35*x+.65*(o[:,0]+d[:,0]*t)
    x=o[:,0]+d[:,0]*t;return ok&(t>1e-3)&(x>0)&(x<219.4)&(f(T[c],x)>.5),t
_h=G(rng.standard_normal((256,512)),(9,17),mode='wrap');_h=_h/_h.std()+.45*(lambda q:q/q.std())(G(rng.standard_normal((256,512)),(5,7),mode='wrap'))
HX,HA=np.gradient(_h,axis=1)*1.5,np.gradient(_h,axis=0)*1.5
def nor(p,c):
    r=np.maximum(np.hypot(p[:,1],p[:,2]),.01);n=np.stack([-f(D[c],p[:,0]),p[:,1]/r,p[:,2]/r],1)
    if c:  # el vidrio soplado no tiene pared pareja: esas ondas son las que dibujan hilos de luz
        j=(p[:,0]*2).astype(int)%512;i=((np.arctan2(p[:,2],p[:,1])/6.2832+1)*256).astype(int)%256;e=HX[i,j]*.27;g=HA[i,j]*.27
        n[:,0]+=e;n[:,1]-=p[:,2]/r*g;n[:,2]+=p[:,1]/r*g
    return n/np.linalg.norm(n,axis=1,keepdims=True)
def refr(d,n,e):
    c=-(d*n).sum(1);k=1-e*e*(1-c*c);ok=k>0;out=e*d+(e*c-np.sqrt(np.maximum(k,0)))[:,None]*n;return np.where(ok[:,None],out,d+2*c[:,None]*n),ok,.04+.96*(1-np.clip(np.abs(c),0,1))**5
W,H=700,340;L0=np.array([-.42,-.62,.72]);L0/=np.linalg.norm(L0)
def mapa(h):
    a=np.radians(h);L=np.array([L0[0]*np.cos(a)+L0[1]*np.sin(a),-L0[0]*np.sin(a)+L0[1]*np.cos(a),L0[2]]);acc=np.zeros((H,W));N=1300000
    for it in range(16):
        g=np.stack([rng.uniform(-60,290,N),rng.uniform(-74,96,N),np.full(N,-28.2)],1);d=np.tile(-L,(N,1));o=g+L*160;w=np.ones(N);p=g.copy()
        ok,t=hit(o,d,0,-1);i=np.where(ok)[0];o1=o[i]+d[i]*t[i,None];n=nor(o1,0);d1,_,F=refr(d[i],n,1/1.5);w1=1-F
        hi,t2=hit(o1+d1*.01,d1,1,-1);op=o1.copy();dp=d1.copy();path=np.zeros(len(i))
        j=np.where(hi)[0];q=o1[j]+d1[j]*t2[j,None];path[j]+=t2[j];d2,k2,F=refr(d1[j],nor(q,1),1.5);w1[j]*=1-F
        _,t3=hit(q+d2*.01,d2,1,1);q2=q+d2*t3[:,None];d3,_,F=refr(d2,-nor(q2,1),1/1.5);w1[j]*=np.where(k2,1-F,.1);op[j]=q2;dp[j]=d3
        ex,t4=hit(op+dp*.01,dp,0,1);q3=op+dp*t4[:,None];path+=np.maximum(t4,0);d4,k4,F=refr(dp,-nor(q3,0),1.5);w1*=np.where(k4&ex,1-F,.05)*np.exp(-path*.034)
        s=(-28.2-q3[:,2])/np.minimum(d4[:,2],-.05);p[i]=q3+d4*np.maximum(s,0)[:,None];w[i]=w1
        acc+=np.histogram2d(p[:,1],p[:,0],bins=(H,W),range=((-74,96),(-60,290)),weights=w)[0]
    v=acc/(N*14/(W*H));v=G(v,1.5);return v/np.median(v[:16])
from multiprocessing import get_context
# un mapa por cada 15 grados entre la botella y el sol; el otro medio giro es su espejo. Así la luz cambia de forma mientras la botella gira
RU=[np.degrees(np.arctan2(L0[1],L0[0]))+15*i for i in range(13)]
if __name__=='__main__':
    V=np.concatenate(get_context('fork').Pool(4).map(mapa,RU),0);print(V.min(),V.max(),V.shape);Image.fromarray((np.sqrt(np.clip(V/4,0,1))*255).round().astype('uint8')).convert('RGB').save('assets/bot-luz.webp',quality=86,method=6)
