"""Arma los tres diálogos: Vladimir y Angie se turnan, con el mismo volumen y el mismo aire. Uso: python3 voces/dialogo.py"""
import json,subprocess,numpy as np,re
SR=44100;W=json.load(open('voces/tomas/palabras.json'))
# toma de cada quien y palabra con la que empieza su segunda frase
D={'si':('si-v2','Gracias','si-a2','Gracias'),'no':('no-v1','Ese','no-a1','Ya'),'dia':('dia-v2','La','dia-a2','con')}
GAP={'si':(.10,.34,.34),'no':(.12,.42,.42),'dia':(.40,.36,.40)}# respiro entre turnos
def leer(n):
    f='highpass=f=70,loudnorm=I=-18:TP=-2:LRA=9,aresample=%d'%SR
    return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f'voces/tomas/{n}.mp3','-af',f,'-ac','1','-f','f32le','-'],capture_output=True,check=True).stdout,np.float32).copy()
def partes(n,pal):
    x=leer(n);w=W[n];i=max(k for k,q in enumerate(w) if k>1 and re.sub(r'\W','',q[2])==pal)
    h=SR//100;e=np.array([np.sqrt((x[j:j+h]**2).mean()) for j in range(0,len(x)-h,h)]);db=20*np.log10(e+1e-7);on=db>-46
    a,b=int((w[i-1][1]-.25)*100),int((w[i][0]+.25)*100)# el silencio más largo entre las dos frases
    best=(0,a);s=None
    for j in range(a,b+1):
        if not on[j]:
            s=j if s is None else s
            if j-s+1>best[0]:best=(j-s+1,s)
        else:s=None
    c0,c1=best[1],best[1]+best[0];K=np.flatnonzero(on)
    def corta(p,q):
        y=x[max(0,p*h-h*4):min(len(x),q*h+h*10)].copy();f=h*2;y[:f]*=np.linspace(0,1,f);y[-h*6:]*=np.linspace(1,0,h*6)**1.5;return y
    print(n,'pausa',best[0]*10,'ms');return corta(K[0],c0),corta(c1,K[-1]+1)
for k,(v,pv,a,pa) in D.items():
    v1,v2=partes(v,pv);a1,a2=partes(a,pa);out=np.zeros(0,np.float32)
    for s,g in zip((v1,a1,v2,a2),(0,)+GAP[k]):out=np.concatenate([out,np.zeros(int(max(0,g-.10)*SR),np.float32),s])
    out.tofile('voces/tomas/_m.f32')
    subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','1','-i','voces/tomas/_m.f32','-af','loudnorm=I=-17:TP=-1.5:LRA=11,aresample=44100','-c:a','libmp3lame','-b:a','80k',f'assets/voz-{k}.mp3'],check=True)
    print(k,round(len(out)/SR,2),'s')
