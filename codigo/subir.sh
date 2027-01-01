#!/bin/sh
# Reconstruye, sube todo al repositorio y comprueba que Claude, GitHub y la web sean idénticos. Uso: sh subir.sh "qué cambió"
set -e
cd "$(dirname "$0")"; A="$PWD"; sh mk.sh
export GIT_SSH_COMMAND="${GIT_SSH_COMMAND:-ssh} -F /dev/null -o IdentitiesOnly=yes -o IdentityFile='\"$A/.llave/id\"' -o UserKnownHostsFile='\"$A/.llave/known_hosts\"' -o ConnectTimeout=20"
G="git --no-pager -c user.name=vladimiryangie -c user.email=vladimiryangie@users.noreply.github.com"
# copia temporal del repositorio, siempre fresca; se borra al terminar
T="$TMPDIR/boda-$$"; mkdir -p "$T"; trap 'rm -rf "$T"' EXIT
$G clone -q --depth 5 --template= git@github.com:vladimiryangie/vladimiryangie.github.io.git "$T/repo"; cd "$T/repo"
rsync -a --delete --exclude .git --exclude README.md --exclude codigo "$A/site/" ./; rsync -a --delete "$A/codigo/" codigo/
# nunca subir la llave del panel, la de GitHub ni datos de invitados
if grep -rIlE 'BEGIN OPEN[S]SH|#[kr]=[0-9a-f]{40}|"LLAVE" *[:=] *"[0-9a-f]{20}' . --exclude-dir=.git; then echo 'ALTO: hay una llave en los archivos'; exit 1; fi
$G add -A; $G diff --cached --quiet && echo 'Nada nuevo que subir' || { $G commit -q -m "${1:-Actualiza la invitación}" -m "Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>"; $G push -q origin HEAD:main; $G log -1 --stat --format=%h\ %s; }
cd "$A"; for i in 1 2 3 4 5 6 7 8 9; do python3 verificar.py > "$TMPDIR/v.txt" 2>&1 && break; sleep 8; done; cat "$TMPDIR/v.txt"
