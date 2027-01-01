"""Una plantilla y dos salidas: site/ (lo que va a la nube, con archivos aparte) y dist/ (pruebas en un solo archivo, sin red)."""
import base64,subprocess,os,shutil,json,hashlib
for d in ('dist','site/a','site/panel'):os.makedirs(d,exist_ok=True)
R=lambda p:open(p,encoding='utf-8').read()
chars=''.join(chr(c) for c in range(32,127))+'áéíóúñÁÉÍÓÚÑüÜ¡¿−…'
FONTS=(('Ephesis-Regular','Ephesis',400),('Bellefair','Bellefair',400),('Kalam700','KalamSand',700))
for f,_,_ in FONTS:subprocess.run(['python3','-m','fontTools.subset',f'fonts/{f}.ttf',f'--text={chars}','--flavor=woff2',"--layout-features=*",f'--output-file=fonts/{f}.woff2'],check=True)
IMG=dict(SAND='sand',SHELL='shell',STAR='star',GLASS='glass',BACK='env-back',FRONT='env-front',FLAPIN='flap-in',FLAP='flap',SEAL='seal',SEALT='seal-t',SEALB='seal-b',ENVSH='env-sh',BOTV='botella-vacia',BOTL='botella')
URL=dict(LETTER='card-l',PLACE='card-p',PAPER='paper',RSVP='card-r',HUMEDAD='humedad',GLASSW='glass-w',GLASSS='glass-s',GLASSR='glass-s2',FOTO='card-f',SAND='sand')
# las fotos del pase van en fotos/ (se ordenan por nombre). Mientras no estén, el sitio usa la única que hay
import glob
FOTOS=sorted(glob.glob('fotos/*.webp'))
API=R('nube/api.txt').strip() if os.path.exists('nube/api.txt') else ''
SITE='https://vladimiryangie.github.io/'
VOCES='const VOCES=true' in R('mensaje.js')
MIME=dict(webp='image/webp',woff2='font/woff2',mp3='audio/mpeg')
def page(ref,head=''):
    css=''.join(f'@font-face{{font-family:"{n}";src:url({ref(f"fonts/{f}.woff2")}) format("woff2");font-weight:{w};font-display:block}}\n' for f,n,w in FONTS)
    h=R('template.html')
    for k,v in (('/*FONTS*/',css),('/*AGUA*/',R('agua.js')),('/*CODEC*/',R('codec.js')),('/*PANELCSS*/',R('panel.css')+R('mesas.css')),('<!--PANEL-->',R('panel.part.html').strip()),('/*PANELJS*/',R('mesas.js')+R('panel.js')),('/*APP*/',R('app.js')),('/*MENSAJE*/','const LIBRO=null;\n'+R('botella.js')+R('mensaje.js')),('<!--HEAD-->',head)):
        assert k in h,k
        h=h.replace(k,v)
    for k,f in IMG.items():h=h.replace(f'src="{k}"',f'src="{ref(f"assets/{f}.webp")}"').replace(f'url({k})',f'url({ref(f"assets/{f}.webp")})')
    for k,f in URL.items():h=h.replace(f'url({k})',f'url({ref(f"assets/{f}.webp")})')
    h=h.replace("'LASFOTOS'",','.join(repr(ref(p)) for p in (FOTOS or ['assets/couple.webp']))).replace('src="ESPUMA"','src="data:image/webp;base64,'+base64.b64encode(open('assets/espuma-s.webp','rb').read()).decode()+'"')
    return h.replace('SNDMAP',R('audio/efectos.json')).replace('SNDCAMA',ref('audio/cama.mp3')).replace('SNDEFECTOS',ref('audio/efectos.mp3')).replace('FOAMIMG',ref('assets/foam.webp')).replace('GRAINIMG',ref('assets/grain.webp')).replace('VOZSI',ref('assets/voz-si.mp3') if VOCES else '').replace('VOZNO',ref('assets/voz-no.mp3') if VOCES else '').replace('VOZDIA',ref('assets/voz-dia.mp3') if VOCES else '').replace('BOTLUZ',ref('assets/bot-luz.webp')).replace('BOTCIELO',ref('assets/bot-cielo.webp')).replace('CARDIMG',ref('assets/card-r.webp')).replace('TUNEURL',ref('audio/uno-tres-tres.mp3')).replace('APIURL',API)
as_panel=lambda h:h.replace("'PANEL'!='1'",'false').replace("'PANEL'=='1'",'true').replace('A=window.AG={t0','A=window.AG={panel:1,t0').replace("const ROLE='invitacion'","const ROLE='panel'").replace('<title data-v>Vladimir & Angie: nos casamos','<title data-v>Invitados: Vladimir & Angie')
# --- nube
def ext(pre):
    def ref(p):USED.add(os.path.basename(p));shutil.copy(p,'site/a/'+os.path.basename(p));return pre+'a/'+os.path.basename(p)+'?v='+hashlib.sha1(open(p,'rb').read()).hexdigest()[:8]
    return ref
USED={'icono.png','portada-mar.jpg'}  # ícono e imagen al compartir: si faltan, la construcción se detiene
for f in USED:shutil.copy('assets/'+f,'site/a/'+f)
icon=lambda p:f'<meta name="robots" content="noindex,nofollow"><link rel="icon" href="{p}a/icono.png"><link rel="apple-touch-icon" href="{p}a/icono.png">'
og=f'<link rel="canonical" href="{SITE}">'+''.join(f'<meta property="og:{k}" content="{v}">' for k,v in dict(title='Vladimir &amp; Angie: nos casamos',description='Una invitación que trae el mar. 13 de marzo de 2027.',image=SITE+'a/portada-mar.jpg',type='website',url=SITE,locale='es_NI').items())+'<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:card" content="summary_large_image">'
# lo que se ve primero se pide desde la cabecera, a la vez que la página
FIRST=lambda p:''.join(f'<link rel="preload" as="fetch" crossorigin href="{ext(p)("assets/"+f+".webp")}">' for f in ('foam','grain'))
open('site/index.html','w').write(page(ext(''),icon('')+FIRST('')+og));PH=icon('../')+'<link rel="manifest" href="app.webmanifest"><meta name="apple-mobile-web-app-title" content="Invitados">'
open('site/panel/index.html','w').write(as_panel(page(ext('../'),PH)));
shutil.copy('sw-invitado.js','site/sw.js');[shutil.copy(f,'site/'+f) for f in ('boda.ics','recordar.ics')]
# el libro es la misma página con otro papel: hereda el mar, la arena, la botella y cada cambio que se haga en la invitación
def libro(ref,head=''):
    h=page(ref,head)
    for a,b in (("const ROLE='invitacion'","const ROLE='libro'"),('const LIBRO=null;',R('libro.js').replace('ORILLA2IMP',ref('assets/imp-orilla2.webp')).replace('ORILLAIMP',ref('assets/imp-orilla.webp'))),('<body>','<body class="libro">'),('</style>',R('libro.css').replace('CARDL',ref('assets/card-r.webp'))+'</style>'),('<title data-v>Vladimir & Angie: nos casamos','<title data-v>Palabras que trajo el mar: Vladimir & Angie'),('Una invitación que trae el mar. 13 de marzo de 2027.','Los mensajes de quienes nos quieren, en una botella.')):
        assert a in h,a
        h=h.replace(a,b,1)
    return h
os.makedirs('site/recuerdos',exist_ok=True);open('site/recuerdos/index.html','w').write(libro(ext('../'),icon('../')+FIRST('../')))
V=hashlib.sha1((R('site/recuerdos/index.html')+R('site/sw.js')+R('site/index.html')+R('site/panel/index.html')+R('sw.js')).encode()).hexdigest()[:8]
h=R('site/panel/index.html').replace('VERSIONID',V);open('site/panel/index.html','w').write(h);[open(p,'w').write(x) for p,x in [(p,R(p).replace('VERSIONID',V)) for p in ('site/index.html','site/recuerdos/index.html')]];open('site/version.txt','w').write(V)
shutil.copy('sw.js','site/panel/sw.js');open('site/panel/app.webmanifest','w').write(R('app.webmanifest').replace('ICONSIZE','180x180'));open('site/.nojekyll','w').write('')
for f in os.listdir('site/a'):
    if f not in USED:os.remove('site/a/'+f)
print('site',sum(os.path.getsize(os.path.join(a,f)) for a,_,c in os.walk('site') for f in c)//1024,'KB; api','sí' if API else 'NO')
# --- pruebas
inl=lambda p:f'data:{MIME[p.rsplit(".",1)[1]]};base64,'+base64.b64encode(open(p,'rb').read()).decode()
FOTOS=FOTOS or sorted(glob.glob('fotos-prueba/*.webp'));t=page(inl);clk=R('clock.js');MOCK=R('mock.js')
FAM=json.loads(subprocess.run(['node','-e',R('codec.js')+""";const o={},I=(k,n,s)=>o[k]=[encodeInvite(n,Array(s).fill(''),[7,7,7,7,7,7]).hash,n,s];I('','Familia Pérez',4);I('-1','Carmen Rodríguez',1);I('-12','Familia Mendoza-Gutiérrez (León)',12);I('-anulada','Familia Ruiz',3);console.log(JSON.stringify(o))"""],capture_output=True,text=True,check=True).stdout)
FAM.update({'-general':['','',0],'-mala':['inv-abcdefgh2345','',0]})
for n,(x,nm,s) in FAM.items():
    seed='' if not s or n=='-anulada' else f"MDB.set({x!r},{{id:{x!r},code:'',name:{nm!r},seats:{s},status:'pendiente',count:0,rt:0}});"
    open(f'dist/prueba{n}.html','w').write(t.replace("'use strict';",clk+MOCK+seed,1).replace('decodeInvite(location.hash)',f"decodeInvite({x!r})",1))
open('dist/libro-prueba.html','w').write(libro(inl).replace("'use strict';","'use strict';"+clk+MOCK+R('mensajes-prueba.js'),1))
open('dist/panel-prueba.html','w').write(as_panel(t).replace("'use strict';","'use strict';"+MOCK,1).replace("K=store.get()","K='a'.repeat(64)"))

# --- vista previa: tiempo real, sin tocar la hoja de los novios; las respuestas quedan solo en ese navegador
LUG=lambda u:'window.LUGAR='+R('nube/lugar.json').strip()+f";window.PUBURL=new URL('{u}',location.href).href;window.COMPURL='{SITE}';"
KEEP=lambda u:";"+LUG(u)+"{const k='va-previa';try{for(const [a,b] of JSON.parse(localStorage.getItem(k)||'[]'))MDB.set(a,b)}catch(e){}const f=MOCKAPI;window.MOCKAPI=async o=>{try{for(const [a,b] of JSON.parse(localStorage.getItem(k)||'[]'))MDB.set(a,b)}catch(e){}const r=await f(o);try{localStorage.setItem(k,JSON.stringify([...MDB]))}catch(e){}return r}};"
SEED=''.join(f"MDB.set({x!r},{{id:{x!r},code:'P{i}',name:{nm!r},seats:{s},status:'pendiente',count:0,rt:0,at:{i}}});" for i,(k,(x,nm,s)) in enumerate(FAM.items()) if s and k!='-anulada')
# previa/ carga igual que la web (archivos aparte); revision/ lleva cada página completa en un solo archivo
shutil.rmtree('previa',ignore_errors=True);os.makedirs('previa/panel');os.makedirs('revision',exist_ok=True);shutil.copytree('site/a','previa/a')
def demo(h,u,x=None):
    h=h.replace("'use strict';","'use strict';"+MOCK+SEED+(R('mensajes-prueba.js') if x is None else '')+KEEP(u),1)
    return as_panel(h).replace("K=store.get()","K='a'.repeat(64)") if x is None else h.replace('decodeInvite(location.hash)',f"decodeInvite({x!r})",1)
W=page(ext(''),icon(''))
# en las vistas previas, ?hora=17.5 enseña la playa a esa hora
HORA=lambda h:h.replace('<script data-v>','<script data-v>{const h=/[?&]hora=([\\d.]+)/.exec(location.search);if(h)window.PRUEBA={hora:+h[1]%24}}</script><script data-v>',1)
os.makedirs('previa/recuerdos',exist_ok=True)
for r,o in ((ext('../'),'previa/recuerdos/index.html'),(inl,'revision/libro.html')):open(o,'w').write(HORA(libro(r)).replace("'use strict';","'use strict';"+MOCK+SEED+R('mensajes-prueba.js'),1))
for n,(x,nm,s) in FAM.items():
    f={'':'index','-1':'una-persona','-12':'doce','-anulada':'anulada','-general':'sin-enlace','-mala':'incompleta'}[n]
    open(f'previa/{f}.html','w').write(HORA(demo(W,'sin-enlace.html',x)));open(f"revision/{'familia' if f=='index' else f}.html",'w').write(HORA(demo(t,'sin-enlace.html',x)))
# etapas y horas que todavía no llegan, para poder verlas hoy: la víspera, el día, después de la boda, el atardecer y la noche
X,NM,ST=FAM['']
for f,(cuando,hora,st) in {'noche':('Date.now()',21,'pendiente'),'atardecer':('Date.now()',17.6,'pendiente'),'faltan-45':('Date.UTC(2027,0,27,18)',12,'pendiente'),'faltan-20':('Date.UTC(2027,1,21,18)',12,'pendiente'),'faltan-7':('Date.UTC(2027,2,6,18)',12,'si'),'dia-boda':('Date.UTC(2027,2,13,16,12)',10.2,'si'),'cuenta-final':('Date.UTC(2027,2,13,22,29,20)',16.5,'si'),'aviso-plazo':('Date.UTC(2027,1,5,16)',10,'pendiente'),'aviso-hora':('Date.UTC(2027,2,13,22,31)',16.5,'si'),'despues':('Date.UTC(2027,3,2,17)',11,'si')}.items():
    for base,out in ((W,'previa'),(t,'revision')):
        h=demo(base,'sin-enlace.html',X).replace('<script data-v>',f"<script data-v>window.PRUEBA={{ahora:{cuando},hora:{hora},aviso:{str(f[:5]=='aviso').lower()}}};",1)
        h=h.replace("'use strict';"+MOCK+SEED+KEEP('sin-enlace.html'),"'use strict';"+MOCK+SEED+LUG('sin-enlace.html')+(f"MDB.get({X!r}).status='si';MDB.get({X!r}).count=4;MDB.get({X!r}).rt=1;" if st=='si' else ''),1)
        open(f'{out}/{f}.html','w').write(h)
open('previa/panel/index.html','w').write(HORA(demo(page(ext('../'),icon('../')),'../sin-enlace.html')));open('revision/panel.html','w').write(demo(t,'sin-enlace.html').replace("'../recuerdos/'","'libro.html'"))
