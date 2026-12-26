set -e
python3 build.py
python3 - <<'P'
import re,os
s=re.findall(r'<script[^>]*data-v>(.*?)</script>',open('dist/prueba.html').read(),re.S)
open(os.environ['TMPDIR']+'/t.js','w').write(s[-1])
P
node --check $TMPDIR/t.js && echo sintaxis ok
# copia del código fuente que se guarda en el repositorio (nunca la lista de invitados ni la llave)
mkdir -p codigo && cp agua.js sw.js app.webmanifest app.js panel.js codec.js sand.js clock.js mock.js panel.css panel.part.html template.html build.py mk.sh verificar.py subir.sh nube/Codigo.gs nube/Avisos.gs codigo/ && mkdir -p codigo/melodia && cp melodia/componer.py melodia/instrumentos.py melodia/revisar.py codigo/melodia/
