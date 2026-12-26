# equilibrio entre voces y choques: energía de cada instrumento por sección, y notas de la melodía frente al acorde
import sys;src=open('melodia/componer.py').read().split('# ---- sala')[0]
import numpy as np
base=src.split('def put(')[0];rest='def put('+src.split('def put(')[1]
g={};exec(base,g);ST={k:np.zeros(g['TOT']) for k in('guitar','piano','cello','bell')}
who={}
for k in ST:
    f=g[k]
    def w(n,v,d,a=0,f=f,k=k):y=f(n,v,d,a);who[id(y)]=k;g['last']=(k,y);return y
    g[k]=w
def tap(y,t,pan,send,gain=1):
    k=g['last'][0];i=max(0,int(t*44100));z=y.mean(0)[:g['TOT']-i]*gain;ST[k][i:i+len(z)]+=z
exec(rest.replace('def put(','def _put(',1),{**g,'put':tap} if 0 else g.update(tap=tap) or g) if 0 else None
code=rest[rest.index('arc='):];g['put']=tap;exec(code,g)
T=g['T']
for nm,a,b in(('intro',0,4),('A1',4,12),('A2',12,20),('B',20,28),('A3',28,36),('final',36,40)):
    i,j=int(T[a]*44100),int(T[b]*44100);print(nm,{k:round(float(10*np.log10((v[i:j]**2).mean()+1e-12)),1) for k,v in ST.items()})
bad=[]
for txt,bar in((g['V1'],4),(g['V2'],12),(g['VB'],20),(g['V2'],28),(g['C2'],4),(g['C4'],28),(g['END'],36)):
    for b,p,n,d in g['line'](txt,bar):
        c=g['H'][b].split();ch=g['CH'][c[0] if len(c)==1 or p<3 else c[1]]
        if d>=2 and any((n-x)%12==1 for x in ch[1:]):bad.append((b,p,n,c))
print('semitonos sostenidos contra el acorde:',bad)
for k,t in(('V1',g['V1']),('V2',g['V2']),('VB',g['VB']),('C2',g['C2']),('C4',g['C4']),('END',g['END'])):
    e=[i for i,b in enumerate(t.split('|')) if sum(float(x) for x in b.split()[1::2])!=6]
    if e:print('compás incompleto',k,e)
