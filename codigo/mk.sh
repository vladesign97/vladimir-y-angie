set -e
python3 build.py
python3 - <<'P'
import re,os
s=re.findall(r'<script[^>]*data-v>(.*?)</script>',open('dist/prueba.html').read(),re.S)
open(os.environ['TMPDIR']+'/t.js','w').write(s[-1])
P
node --check $TMPDIR/t.js && echo sintaxis ok
# copia del código fuente que se guarda en el repositorio (nunca la lista de invitados ni la llave)
mkdir -p codigo && cp libro.js libro.css agua.js sw.js app.webmanifest app.js botella.js mensaje.js gaviota.js panel.js codec.js sand.js clock.js mock.js panel.css mesas.css panel.part.html template.html build.py mk.sh verificar.py subir.sh nube/Codigo.gs nube/Avisos.gs nube/Recuerdos.gs nube/Programar.gs nube/Fotos.gs nube/Mesas.gs mesas.js sw-invitado.js mensajes-prueba.js boda.ics recordar.ics codigo/ && mkdir -p codigo/sonidos && cp sonidos/niveles.py sonidos/armar.py sonidos/FUENTES.md codigo/sonidos/ && mkdir -p codigo/voces && cp voces/dialogo.py voces/oir.py codigo/voces/ && mkdir -p codigo/horno && cp horno/hornear.py horno/cielo.py codigo/horno/ && mkdir -p codigo/melodia && cp melodia/componer.py melodia/instrumentos.py melodia/revisar.py codigo/melodia/
