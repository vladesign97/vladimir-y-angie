"""Guitarra, piano, chelos y brillo: notas sueltas grabadas de instrumentos reales, dominio público (CC0).
FreePats Spanish Classical Guitar; Versilian VSCO 2 CE (piano de Ivy Audio)."""
import numpy as np,subprocess,glob,os,re
SR=44100;hz=lambda n:440*2**((n-69)/12);NAT=dict(C=0,D=2,E=4,F=5,G=7,A=9,B=11)
def load(p):
    x=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',p,'-ac','2','-ar',str(SR),'-f','f32le','-'],capture_output=True,check=True).stdout,np.float32).reshape(-1,2).T.astype(float)
    e=np.abs(x).max(0);i=max(0,int(np.argmax(e>e.max()*.03))-int(.004*SR));return x[:,i:]
def pitch(x,guess,octs=(-12,0,12)):                          # afinación real de la grabación, cerca de la nota esperada (también prueba octavas)
    y=x.sum(0)[int(.12*SR):int(1.3*SR)];n=2**18;X=np.abs(np.fft.rfft(y*np.hanning(len(y)),n));f=np.arange(len(X))*SR/n;best=(-1e9,None)
    for o in octs:
        sc=0;h=hz(guess+o);c=[]
        for k in range(1,7):
            w=(f>h*k*.972)&(f<h*k*1.028);j=X[w].argmax();v=X[w][j];sc+=np.log(v+1e-9);c.append((v,12*np.log2(f[w][j]/(h*k))))
        for k in range(1,6):                  # penaliza la octava de abajo: sus parciales impares estarían vacíos
            w=(f>h*(k-.5)*.98)&(f<h*(k-.5)*1.02);sc-=.55*np.log(X[w].max()+1e-9)
        if sc>best[0]:best=(sc,guess+o+max(c)[1])
    return best[1]
class Inst:
    def __init__(s,files,rel,octs=(0,)):
        s.rel=rel;s.z=[];s.memo={}
        for p,g in files:x=load(p);q=pitch(x,g,octs);x=x/np.sqrt((x[:,:int(.6*SR)]**2).mean());s.z.append((q,x))
        s.z.sort(key=lambda z:z[0])
    def __call__(s,n,v,dur,attack=0):
        if n not in s.memo:
            q,x=min(s.z,key=lambda z:abs(z[0]-n));r=2**((n-q)/12);t=np.arange(0,min(x.shape[1]-2,int(6*SR*r)),r);s.memo[n]=np.stack([np.interp(t,np.arange(x.shape[1]),c) for c in x])
        L=int((dur+s.rel)*SR);y=s.memo[n][:,:L].copy();L=y.shape[1];k=min(L,int(s.rel*SR));y[:,-k:]*=np.cos(np.linspace(0,np.pi/2,k))**2
        if attack:a=min(L,int(attack*SR));y[:,:a]*=np.sin(np.linspace(0,np.pi/2,a))**2
        return y*v*.11
def name(p):
    a=re.match(r'([A-G])(#?)(\d)',os.path.basename(p));return 12*(int(a[3])+1)+NAT[a[1]]+(a[2]=='#')
guitar=Inst([(p,name(p)) for p in glob.glob('muestras/guitarra/SFZ+FLAC/*/samples/*.flac')],.45)
piano=Inst([(p,21+2*int(os.path.basename(p)[:3])) for p in glob.glob('muestras/piano/*.wav')],.55)
cello=Inst([(p,name(p)) for p in glob.glob('muestras/cello/*.wav')],.9)
bell=Inst([(p,name(p)) for p in glob.glob('muestras/brillo/*.wav')],1.5)
if __name__=='__main__':
    for k,i in(('guitarra',guitar),('piano',piano),('chelo',cello),('brillo',bell)):print(k,[round(float(q),2) for q,_ in i.z])
