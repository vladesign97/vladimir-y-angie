"""«Uno, tres, tres»: melodía original para Vladimir y Angie. La composición nace aquí, nota por nota: no parte de
ninguna obra ni de un generador. La tocan instrumentos reales grabados nota a nota y cedidos al dominio público (CC0).
Las tres primeras notas son los grados 1-3-3 de la escala: 13 de marzo. Primero canta una voz, luego otra, y al final las dos juntas."""
import numpy as np,subprocess
from scipy.signal import lfilter,butter,sosfilt,fftconvolve
SR=44100;R=np.random.default_rng(1303);E8=.405;BAR=6*E8
N=dict(C=0,D=2,E=4,F=5,G=7,A=9,B=11)
def m(s):                                    # 'F#5' -> nota midi
    a=1 if '#' in s else -1 if 'b' in s else 0;return 12*(int(s[-1])+1)+N[s[0]]+a
def swell(n,a,r):
    e=np.ones(n);k=min(n,int(a*SR));e[:k]=np.sin(np.linspace(0,np.pi/2,k))**2;k=min(n,int(r*SR));e[-k:]*=np.cos(np.linspace(0,np.pi/2,k))**2;return e
import sys;sys.path.insert(0,'melodia');from instrumentos import guitar,piano,cello,bell
# ---- partitura -------------------------------------------------------------------------------------------------
# acorde: bajo y cuatro cuerdas del arpegio
CH={'D':'D3 A3 D4 E4 F#4','Bm':'B2 F#3 A3 D4 F#4','G':'G2 D3 B3 D4 F#4','As':'A2 E3 A3 D4 E4','A':'A2 E3 A3 C#4 E4','F#m':'F#2 C#3 A3 C#4 E4','Bm9':'B2 F#3 A3 D4 E4','Em':'E2 B2 G3 D4 E4','Gm':'G2 D3 Bb3 D4 E4','D/A':'A2 F#3 A3 D4 F#4',
 'A/G':'G2 E3 A3 C#4 E4','F#7':'A#2 F#3 A#3 C#4 E4','E9':'E2 B2 G#3 D4 F#4','D/F#':'F#2 D3 A3 D4 E4'}
CH={k:[m(x) for x in v.replace('A#2','Bb2').replace('A#3','Bb3').split()] for k,v in CH.items()}
A1='D|Bm|G|As|F#m|Bm9|Em|As A';A2='D|Bm|G|Gm|D/A|Bm|Em A|D';B='G|A/G|F#m|Bm|Em|F#7|Bm E9|As A'
H=('D|G|D|As|'+A1+'|'+A2+'|'+B+'|'+A2+'|G|Gm|D|D').split('|')
V1='''D5 2 F#5 1 F#5 3|E5 2 D5 1 A4 3|B4 2 D5 1 F#5 2 E5 1|E5 5 - 1|E5 2 F#5 1 A5 3|F#5 2 E5 1 D5 2 C#5 1|B4 2 D5 1 F#5 3|E5 4 - 2'''
V2='''D5 2 F#5 1 F#5 3|E5 2 F#5 1 A5 3|B5 2 A5 1 F#5 2 D5 1|E5 3 D5 3|F#5 2 E5 1 D5 2 A4 1|B4 2 D5 1 F#5 3|E5 3 C#5 2 D5 1|D5 5 - 1'''
VB='''B5 3 A5 2 F#5 1|A5 3 E5 3|A5 2 F#5 1 E5 2 C#5 1|D5 5 - 1|G5 3 F#5 2 E5 1|F#5 2 E5 1 C#5 3|D5 3 F#5 2 G#5 1|A5 4 - 2'''
# la otra voz: responde en los silencios y al final camina junto a la primera
C2='''- 3 D4 2 E4 1|- 3 F#4 3|- 6|- 2 A3 1 C#4 2 E4 1|- 6|- 3 F#4 3|- 6|- 3 E4 2 C#4 1'''
C4='''F#4 3 A4 3|F#4 2 A4 1 F#4 3|D4 3 B4 3|Bb4 3 G4 3|A4 3 F#4 3|D4 3 A4 3|G4 3 G4 3|F#4 5 - 1'''
END='D5 2 B4 1 D5 3|D5 3 Bb4 3|A4 2 D5 1 F#5 3|D5 6'
def line(txt,bar):
    for i,b in enumerate(txt.split('|')):
        q=b.split();p=0
        for s,d in zip(q[::2],q[1::2]):
            if s!='-':yield bar+i,p,m(s),float(d)
            p+=float(d)
BARS=len(H);TOT=int((BARS*BAR+5)*SR);dry=np.zeros((2,TOT));wet=np.zeros((2,TOT))
# respiración: el pulso cede un poco al cerrar cada frase, como una ola
T=[0.];
for b in range(BARS):T.append(T[-1]+BAR*(1+(.035 if b%8==3 else 0)+(.06 if b in(27,35) else 0)+(.05*(b-BARS+3) if b>BARS-3 else 0)))
at=lambda b,p:T[b]+(T[b+1]-T[b])*p/6
def put(y,t,pan,send,gain=1):
    y=np.stack([y[0]*np.cos(pan*np.pi/2),y[1]*np.sin(pan*np.pi/2)])*1.35
    i=max(0,int(t*SR));y=y[:,:TOT-i]*gain;dry[:,i:i+y.shape[1]]+=y;wet[:,i:i+y.shape[1]]+=y*send
arc=lambda b:.80+.20*np.sin(np.pi*np.clip((b-2)/34,0,1))         # la pieza crece y vuelve a la calma
for b,h in enumerate(H):
    c=h.split();
    pat=((0,2,3,4,None,3),(0,None,3,4,3,2),(0,2,4,3,None,2),(0,1,3,4,3,None))[b%4] if b<20 or b>=36 else ((0,2,3,4,3,2),(0,2,4,3,4,2))[b%2]
    for p in range(6):
        ch=CH[c[0] if len(c)==1 or p<3 else c[1]];last=b==BARS-1
        if last and p>0:break
        idx=pat[p] if len(c)==1 else (0,2,3)[p%3] if p<3 else (0,3,4)[p%3]
        if idx is None:continue
        v=(.80 if idx==0 else .55 if p==3 else .44)*arc(b)*R.uniform(.86,1.08);put(guitar(ch[idx],v,E8*(6 if idx==0 else 4.5)),at(b,p)+R.normal(.004,.009),.40,.26,.80)
    if last:
        for j,x in enumerate(CH['D']):put(guitar(x,.5,4.5),at(b,0)+.07*j,.4,.4,.8)
    if b>=12:                                                       # los chelos entran como marea
        k=.40*min(1,(b-11)/6)*(1 if b<36 else .75)
        for j,cc in enumerate(c):
            ch=CH[cc];d=(T[b+1]-T[b])/len(c)
            for x,q in ((ch[0]+12 if ch[0]<40 else ch[0],.9),(ch[2],.7)):put(cello(x,q*k,d,.38),at(b,3*j)-.10,.42 if q>.8 else .62,.5,.62)
def sing(txt,bar,inst,v,pan,send,g):
    for b,p,n,d in line(txt,bar):
        L=at(b,min(p+d,6))-at(b,p);vv=v*arc(b)*(1.06 if p==0 else .95)*R.uniform(.94,1.05)*(1+.010*(n-74));t=at(b,p)+R.normal(0,.008)
        put(inst(n,vv,L*1.04),t,pan,send,g)
sing(V1,4,piano,.62,.56,.42,1.65);sing(C2,4,guitar,.55,.34,.35,.62)
sing(V2,12,piano,.68,.56,.42,1.65)
sing(VB,20,piano,.74,.56,.45,1.65)
sing(V2,28,piano,.76,.56,.45,1.75)
arco=lambda n,v,d:cello(n-12,v,d+.1,.16)
sing(C4,28,arco,.62,.46,.5,.66);sing(C4,28,guitar,.34,.32,.35,.5)
sing(END,36,piano,.52,.56,.55,1.6)
for b,p,n in((20,4.5,'F#6'),(22,3,'E6'),(24,4.5,'D6'),(27,4,'E6'),(27,5,'A6'),(30,3,'D6'),(35,3,'A6'),(38,4,'F#6'),(39,1,'A6')):put(bell(m(n)-12,.55,.6),at(b,p),R.uniform(.25,.75),.9,.5)
# ---- sala: cola larga y cálida, abierta como la orilla
n=int(2.8*SR);t=np.arange(n)/SR;ir=np.zeros((2,n))
for c in(0,1):
    w=R.normal(size=n)
    for lo,hi,rt,a in((120,500,2.3,1),(500,2000,2.0,.8),(2000,6000,1.1,.42)):ir[c]+=sosfilt(butter(2,[lo,hi],'band',fs=SR,output='sos'),w)*np.exp(-6.9*t/rt)*a
    ir[c]*=np.minimum(1,t/.018);ir[c]/=np.sqrt((ir[c]**2).sum())
mix=dry+np.stack([fftconvolve(wet[c],ir[c])[:TOT] for c in(0,1)])*.62
mix=np.stack([sosfilt(butter(2,48,'high',fs=SR,output='sos'),x) for x in mix]);end=int((T[-1]+1.6)*SR);mix=mix[:,:end];k=int(3*SR);mix[:,-k:]*=np.cos(np.linspace(0,np.pi/2,k))**2
mix=np.tanh(mix/np.abs(mix).max()*1.25)*.8
from scipy.io import wavfile;wavfile.write('melodia/mezcla.wav',SR,(mix.T*32767).astype(np.int16));print('dur',end/SR,'compases',BARS)
subprocess.run('ffmpeg -v error -y -i melodia/mezcla.wav -af loudnorm=I=-16:TP=-1.5:LRA=11,aresample=44100 -b:a 112k melodia/melodia.mp3',shell=True,check=True)
