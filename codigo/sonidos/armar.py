"""Arma los sonidos de la invitación a partir de grabaciones reales (ver FUENTES.md).
Deja audio/cama.mp3 (el mar de fondo, en bucle sin costura), audio/efectos.mp3 (todos los sonidos cortos en fila)
y audio/efectos.json (dónde empieza y cuánto dura cada uno). Uso: python3 sonidos/armar.py"""
import subprocess,json,os
import numpy as np
os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__))));SR=44100;T=os.environ.get('TMPDIR','/tmp')
def lee(i,a,d,af='',c=1):
    f='highpass=f=45'+(','+af if af else '')
    r=subprocess.run(['ffmpeg','-v','error','-i',f'sonidos/origen/{i}.mp3','-af',f,'-ac',str(c),'-ar',str(SR),'-f','f32le','-'],capture_output=True,check=True).stdout
    x=np.frombuffer(r,'f4').reshape(-1,c).astype('f8');return x[int(a*SR):int((a+d)*SR)].copy()
def orilla(x,e,s):
    n,m=int(e*SR),int(s*SR)
    if n:x[:n]*=np.sin(np.linspace(0,np.pi/2,n))[:,None]**2
    if m:x[-m:]*=np.cos(np.linspace(0,np.pi/2,m))[:,None]**2
    return x
def tope(x,db):return x*10**(db/20)/np.abs(x).max()
def mp3(x,f,k):
    p=T+'/s.f32';x.astype('f4').tofile(p);subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac',str(x.shape[1]),'-i',p,'-b:a',k,'-map_metadata','-1',f],check=True)
# cama: olas de Hawái con brisa entre palmas muy por debajo; el final se cruza con el comienzo
L,C=44,4;m=lee('450755',3,L+C,c=2);v=lee('423800',62,L+C,c=2);r=lambda x:np.sqrt((x**2).mean())
x=m/r(m)+v/r(v)*.34;n=C*SR;k=np.linspace(0,np.pi/2,n)[:,None];y=x[:L*SR].copy();y[:n]=y[:n]*np.sin(k)+x[L*SR:]*np.cos(k);y*=10**(-23/20)/r(y);y=np.tanh(y/.9)*.9
# un margen a cada lado: el bucle se toma por dentro, donde el mp3 no deja silencio
M=int(.25*SR);mp3(np.concatenate([y[-M:],y,y[:M]]),'audio/cama.mp3','80k')
nr='afftdn=nr=14:nf=-50'
E={'ola1':('450755',61.6,9.2,'',.5,2.4,-3),'ola2':('450755',21.2,8.6,'',.5,2.4,-3),'resaca':('450755',25.4,7.4,'highpass=f=500',.7,3,-6),
 'gav1':('318092',3.05,3.3,'highpass=f=400',.02,.7,-3),'gav2':('75195',.05,.85,'highpass=f=400',.02,.2,-3),'gav3':('318092',9.3,2.9,'highpass=f=400',.1,.9,-3),
 'corcho':('533740',1.16,.55,'',.004,.2,-2),'tira':('347353',1.05,.95,'',.05,.1,-4),'tapa':('347353',2.02,.6,'',.01,.2,-3),
 'papel':('522185',.35,3.0,nr,.06,.4,-4),'papel2':('522185',3.3,1.5,nr,.05,.3,-4),'cruje':('398897',.06,1.1,nr,.01,.3,-4),
 'roce':('576088',.4,7.2,'',.05,.05,-6),'arena1':('349460',.18,.42,'',.01,.22,-3),'arena2':('349460',.86,.5,'',.01,.26,-3),'arena3':('349460',.5,.36,'',.01,.2,-3),'granos':('199332',9.2,1.7,'',.01,.9,-4),
 'gota1':('390391',2.7,.55,'',.005,.25,-3),'gota2':('390391',8.4,.6,'',.005,.25,-3),'gota3':('390391',16.45,.75,'',.005,.3,-3),
 'vidrio':('608709',0,.55,'',.002,.3,-3)}
S=[np.zeros((SR//4,1))];t=.25;O={}
for q,(i,a,d,af,e,s,db) in E.items():
    x=lee(i,a,d,af)
    if d<1:                       # lo corto arranca justo en su golpe
        z=np.abs(x[:,0]);p=int(np.argmax(z>z.max()*.12));p=max(0,p-int(.008*SR));x=x[p:]
    x=tope(orilla(x,e,min(s,len(x)/SR*.6)),db);w=np.zeros((int(.18*SR),1));O[q]=[round(t,3),round(len(x)/SR,3)];S+=[x,w];t+=(len(x)+len(w))/SR
mp3(np.concatenate(S),'audio/efectos.mp3','88k');json.dump(O,open('audio/efectos.json','w'),separators=(',',':'));print(len(O),'sonidos',round(t,1),'s',[os.path.getsize('audio/'+f)//1024 for f in('cama.mp3','efectos.mp3')],'KB')
import subprocess,sys;subprocess.run([sys.executable,'sonidos/niveles.py'],check=True)  # anota cuánto suena cada uno
