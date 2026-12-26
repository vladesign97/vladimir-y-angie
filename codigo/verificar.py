"""Compara byte a byte lo que hay en Claude con el repositorio de GitHub y con la web en vivo. Uso: sh mk.sh && python3 verificar.py"""
import os,hashlib,json,time,filecmp,sys
from urllib.request import urlopen,Request
from concurrent.futures import ThreadPoolExecutor
REPO='vladesign97/vladimir-y-angie';WEB='https://vladesign97.github.io/vladimir-y-angie/'
get=lambda u:urlopen(Request(u,headers={'User-Agent':'verificar','Cache-Control':'no-cache'}),timeout=25).read()
sha=lambda b:hashlib.sha1(b'blob %d\0'%len(b)+b).hexdigest()
local={}
for base,pre in (('site',''),('codigo','codigo/')):
    for d,_,fs in os.walk(base):
        for f in fs:
            p=os.path.join(d,f)
            if f[0]!='.':local[pre+os.path.relpath(p,base)]=open(p,'rb').read()
tree={x['path']:x['sha'] for x in json.loads(get(f'https://api.github.com/repos/{REPO}/git/trees/main?recursive=1'))['tree'] if x['type']=='blob'}
bad=[f'GitHub distinto: {p}' if p in tree else f'Falta en GitHub: {p}' for p,b in local.items() if tree.get(p)!=sha(b)]
bad+=[f'Sobra en GitHub: {p}' for p in tree if p not in local and p not in('README.md','.nojekyll')]
def web(p):
    try:return None if get(WEB+p+f'?{time.time()}')==local[p] else f'Web distinta: {p}'
    except Exception as e:return f'Web: {p} {e}'
with ThreadPoolExecutor(8) as x:bad+=[r for r in x.map(web,[p for p in local if not p.startswith('codigo/')]) if r]
print('\n'.join(bad) or f'Todo igual: {len(local)} archivos en Claude, GitHub y la web');sys.exit(bool(bad))
