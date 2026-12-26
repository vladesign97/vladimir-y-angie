"""Una plantilla y dos salidas: site/ (lo que va a la nube, con archivos aparte) y dist/ (pruebas en un solo archivo, sin red)."""
import base64,subprocess,os,shutil,json
for d in ('dist','site/a','site/panel'):os.makedirs(d,exist_ok=True)
R=lambda p:open(p,encoding='utf-8').read()
chars=''.join(chr(c) for c in range(32,127))+'áéíóúñÁÉÍÓÚÑüÜ¡¿−…'
FONTS=(('Ephesis-Regular','Ephesis',400),('Bellefair','Bellefair',400),('Kalam700','KalamSand',700))
for f,_,_ in FONTS:subprocess.run(['python3','-m','fontTools.subset',f'fonts/{f}.ttf',f'--text={chars}','--flavor=woff2',"--layout-features=*",f'--output-file=fonts/{f}.woff2'],check=True)
IMG=dict(SAND='sand',SHELL='shell',STAR='star',GLASS='glass',BACK='env-back',FRONT='env-front',FLAPIN='flap-in',FLAP='flap',SEAL='seal',SEALT='seal-t',SEALB='seal-b',ENVSH='env-sh')
URL=dict(LETTER='card-l',COUPLE='couple',PLACE='card-p',PAPER='paper',RSVP='card-r',GLASSW='glass-w',GLASSS='glass-s',GLASSR='glass-s2',FOTO='card-f',SAND='sand')
API=R('nube/api.txt').strip() if os.path.exists('nube/api.txt') else ''
SITE='https://vladesign97.github.io/vladimir-y-angie/'
MIME=dict(webp='image/webp',woff2='font/woff2',mp3='audio/mpeg')
def page(ref,head=''):
    css=''.join(f'@font-face{{font-family:"{n}";src:url({ref(f"fonts/{f}.woff2")}) format("woff2");font-weight:{w};font-display:block}}\n' for f,n,w in FONTS)
    h=R('template.html')
    for k,v in (('/*FONTS*/',css),('/*CODEC*/',R('codec.js')),('/*PANELCSS*/',R('panel.css')),('<!--PANEL-->',R('panel.part.html').strip()),('/*PANELJS*/',R('panel.js')),('/*APP*/',R('app.js')),('<!--HEAD-->',head)):h=h.replace(k,v)
    for k,f in IMG.items():h=h.replace(f'src="{k}"',f'src="{ref(f"assets/{f}.webp")}"')
    for k,f in URL.items():h=h.replace(f'url({k})',f'url({ref(f"assets/{f}.webp")})')
    return h.replace('BRUSH64',base64.b64encode(open('v3/roce.mp3','rb').read()).decode()).replace('FOAMIMG',ref('assets/foam.webp')).replace('GRAINIMG',ref('assets/grain.webp')).replace('TUNEURL',ref('audio/uno-tres-tres.mp3')).replace('APIURL',API)
as_panel=lambda h:h.replace("const ROLE='invitacion'","const ROLE='panel'").replace('<title data-v>Vladimir & Angie: nos casamos','<title data-v>Invitados: Vladimir & Angie')
# --- nube
def ext(pre):
    def ref(p):shutil.copy(p,'site/a/'+os.path.basename(p));return pre+'a/'+os.path.basename(p)
    return ref
icon=lambda p:f'<meta name="robots" content="noindex,nofollow"><link rel="icon" href="{p}a/icono.png"><link rel="apple-touch-icon" href="{p}a/icono.png">'
og=''.join(f'<meta property="og:{k}" content="{v}">' for k,v in dict(title='Vladimir &amp; Angie: nos casamos',description='Una invitación que trae el mar. 13 de marzo de 2027, San Juan del Sur.',image=SITE+'a/portada.jpg',type='website',url=SITE,locale='es_NI').items())+'<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:card" content="summary_large_image">'
open('site/index.html','w').write(page(ext(''),icon('')+og));open('site/panel/index.html','w').write(as_panel(page(ext('../'),icon('../'))));open('site/.nojekyll','w').write('')
print('site',sum(os.path.getsize(os.path.join(a,f)) for a,_,c in os.walk('site') for f in c)//1024,'KB; api','sí' if API else 'NO')
# --- pruebas
inl=lambda p:f'data:{MIME[p.rsplit(".",1)[1]]};base64,'+base64.b64encode(open(p,'rb').read()).decode()
t=page(inl);clk=R('clock.js');MOCK=R('mock.js')
FAM=json.loads(subprocess.run(['node','-e',R('codec.js')+""";const o={},I=(k,n,s)=>o[k]=[encodeInvite(n,Array(s).fill(''),[7,7,7,7,7,7]).hash,n,s];I('','Familia Pérez',4);I('-1','Carmen Rodríguez',1);I('-12','Familia Mendoza-Gutiérrez (León)',12);I('-anulada','Familia Ruiz',3);console.log(JSON.stringify(o))"""],capture_output=True,text=True,check=True).stdout)
FAM.update({'-general':['','',0],'-mala':['inv-abcdefgh2345','',0]})
for n,(x,nm,s) in FAM.items():
    seed='' if not s or n=='-anulada' else f"MDB.set({x!r},{{id:{x!r},code:'',name:{nm!r},seats:{s},status:'pendiente',count:0,rt:0}});"
    open(f'dist/prueba{n}.html','w').write(t.replace("'use strict';",clk+MOCK+seed,1).replace('decodeInvite(location.hash)',f"decodeInvite({x!r})",1))
open('dist/panel-prueba.html','w').write(as_panel(t).replace("'use strict';","'use strict';"+MOCK,1).replace("K=store.get()","K='a'.repeat(64)"))

# --- vista previa: tiempo real, sin tocar la hoja de los novios; las respuestas quedan solo en ese navegador
KEEP=";{const k='va-previa';try{for(const [a,b] of JSON.parse(localStorage.getItem(k)||'[]'))MDB.set(a,b)}catch(e){}const f=MOCKAPI;window.MOCKAPI=async o=>{try{for(const [a,b] of JSON.parse(localStorage.getItem(k)||'[]'))MDB.set(a,b)}catch(e){}const r=await f(o);try{localStorage.setItem(k,JSON.stringify([...MDB]))}catch(e){}return r}};"
SEED=''.join(f"MDB.set({x!r},{{id:{x!r},code:'P{i}',name:{nm!r},seats:{s},status:'pendiente',count:0,rt:0,at:{i}}});" for i,(k,(x,nm,s)) in enumerate(FAM.items()) if s and k!='-anulada')
os.makedirs('previa/panel',exist_ok=True)
for n,(x,nm,s) in FAM.items():
    f={'':'index','-1':'una-persona','-12':'doce','-anulada':'anulada','-general':'sin-enlace','-mala':'incompleta'}[n]
    open(f'previa/{f}.html','w').write(t.replace("'use strict';","'use strict';"+MOCK+SEED+KEEP,1).replace('decodeInvite(location.hash)',f"decodeInvite({x!r})",1))
open('previa/panel/index.html','w').write(as_panel(t).replace("'use strict';","'use strict';"+MOCK+SEED+KEEP,1).replace("K=store.get()","K='a'.repeat(64)"))
