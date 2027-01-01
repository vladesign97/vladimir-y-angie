/**
 * Mensajes en la botella y recordatorios para los invitados. Archivo aparte: sin él, confirmar y el panel funcionan igual.
 * Los mensajes se guardan en la pestaña Mensajes y los teléfonos que pidieron aviso en la pestaña Recordatorios.
 */
const HOJAS = { Mensajes: ['Fecha', 'Invitación', 'Firma', 'Mensaje', 'En el libro', 'Enlace', 'Marca'], Recordatorios: ['Enlace', 'Dispositivo', 'Alta'] };
function pestana(n) {
  const libro = SpreadsheetApp.getActive();
  let h = libro.getSheetByName(n);
  if (!h) { h = libro.insertSheet(n); h.getRange(1, 1, 1, HOJAS[n].length).setValues([HOJAS[n]]).setFontWeight('bold').setBackground('#90D5FF'); h.setFrozenRows(1); if (n === 'Mensajes') h.setColumnWidth(2, 220).setColumnWidth(4, 520); }
  return h;
}
function leer(n) { const h = pestana(n), k = h.getLastRow() - 1; return k < 1 ? [] : h.getRange(2, 1, k, HOJAS[n].length).getValues(); }
/** El apóstrofo inicial hace que la hoja lo guarde como texto: lo que escriba un invitado nunca se ejecuta como fórmula. */
const texto = t => /^[=+\-@'\t]/.test(t) ? "'" + t : t;
const carta = (t, n) => String(t || '').replace(/[\u0000-\u0009\u000b-\u001f\u007f\u200b-\u200c\u200e\u200f\u202a-\u202e\u2066-\u2069]/g, ' ').replace(/ *\n */g, '\n').replace(/\n{3,}/g, '\n\n').replace(/ {2,}/g, ' ').trim().slice(0, n);

/** Lo que puede pedir un invitado, sin llave: solo escribe, nunca lee lo de otros. */
function invitado(d) {
  if (d.a === 'clave') return { pub: identidad().pub };
  if (d.a === 'msj') {
    const r = conTurno(() => escribir(d));
    // un aviso que falla nunca estropea el mensaje
    if (r.nuevo) try { noticia(r.nuevo + (varios(r.nuevo) ? ' les escribieron' : ' les escribió'), 'Dejó un mensaje en la botella. Está en el panel.'); } catch (x) {}
    delete r.nuevo;
    return r;
  }
  if (d.a === 'rec') return conTurno(() => apuntar(d));
  if (d.a === 'dejo') return { ya: leer('Mensajes').some(r => r[5] === String(d.id)) };
  if (d.a === 'libro') { const k = guardado('RECUERDOS'); if (!k || d.r !== k) return { error: 'llave' }; if (d.v) visita(d); return { L: mensajes().filter(m => m.v).map(m => ({ n: m.n, f: m.f, t: m.t, at: m.at })) }; }
  return null;
}
function escribir(d) {
  const g = busca(d.id), t = carta(d.t, 300), u = String(d.u || '').replace(/[^a-z0-9]/g, '').slice(0, 24);
  if (!g) return { gone: true };
  if (!registrar(g, d)) return AJENO;
  if (!t || u.length < 8) return { error: 'datos' };
  const L = leer('Mensajes').filter(r => r[5] === g.id);
  if (L.some(r => r[6] === 'm' + u)) return { ok: true };
  if (L.length) return { lleno: true };
  const h = pestana('Mensajes');
  h.getRange(h.getLastRow() + 1, 1, 1, 7).setValues([[new Date(), texto(g.name), texto(carta(d.f, 40).replace(/\n/g, ' ') || g.name), texto(t), 'Sí', g.id, 'm' + u]]);
  return { ok: true, nuevo: g.name };
}
/** El nombre sale siempre de la lista de invitados: si lo corrigen en el panel, el libro también cambia. */
function mensajes() {
  const quien = {};
  filas().forEach(g => { quien[g.id] = g.name; });
  return leer('Mensajes').filter(r => r[3] !== '').map(r => {
    const antes = String(r[1]), n = quien[r[5]] || antes, f = String(r[2]);
    return { at: new Date(r[0]).getTime(), n: n, f: f === antes ? n : f, t: String(r[3]), v: r[4] === 'No' ? 0 : 1, u: String(r[6]), id: String(r[5]) };
  });
}
/** Seguimiento del libro: cuántas veces se abrió, desde cuántos teléfonos y cuándo fue la última. Nunca guarda quién. */
function visita(d) {
  try { conTurno(() => { const v = guardado('LIBRO') || { n: 0, d: 0, t: 0 }; v.n++; if (d.n) v.d++; v.t = Date.now(); guardado('LIBRO', v); }); } catch (x) {}
}
function apuntar(d) {
  const g = busca(d.id), s = String(d.s);
  if (!g || !entra(g, d)) return { gone: true };
  if (!SERVICIOS.test(s)) return { error: 'datos' };
  const L = leer('Recordatorios'), i = L.findIndex(r => r[1] === s), h = pestana('Recordatorios');
  if (i >= 0) h.getRange(i + 2, 1).setValue(g.id);
  else if (L.filter(r => r[0] === g.id).length >= 12) return { lleno: true };
  else h.appendRow([g.id, s, new Date()]);
  return { ok: true };
}

/** Lo que puede pedir el panel (doPost ya comprobó la llave). */
function recuerdos(d) {
  if (d.a === 'msjs') {
    const rec = {};
    leer('Recordatorios').forEach(r => { rec[r[0]] = (rec[r[0]] || 0) + 1; });
    return { L: mensajes(), r: guardado('RECUERDOS') || conTurno(() => guardado('RECUERDOS') || guardado('RECUERDOS', (Utilities.getUuid() + Utilities.getUuid()).replace(/-/g, '').slice(0, 48))), rec: rec, vis: guardado('LIBRO') || { n: 0, d: 0, t: 0 }, prog: guardado('PROGRAMADO') || 0 };
  }
  if (d.a === 'msjv') return conTurno(() => { const i = leer('Mensajes').findIndex(r => r[6] === d.u); if (i < 0) return { gone: true }; pestana('Mensajes').getRange(i + 2, 5).setValue(d.v ? 'Sí' : 'No'); return { ok: true }; });
  return null;
}

/* ---- los tres avisos: se acerca la fecha límite, hoy es la boda y la boda empieza (hora de Nicaragua) ---- */
const AVISOS = {
  plazo1: { t: Date.UTC(2027, 0, 30, 16), a: 'pendiente', ttl: 172800 },
  plazo2: { t: Date.UTC(2027, 1, 5, 16), a: 'pendiente', ttl: 86400 },
  dia: { t: Date.UTC(2027, 2, 13, 15), a: 'si', ttl: 21600 },
  hora: { t: Date.UTC(2027, 2, 13, 22, 30), a: 'si', ttl: 10800 }
};
function tocaAvisar() {
  const k = Object.keys(AVISOS).find(k => Math.abs(Date.now() - AVISOS[k].t) < 45 * 60000);
  if (!k) return;
  const falta = AVISOS[k].t - Date.now();
  if (falta > 300000) return;
  if (falta > 0) Utilities.sleep(falta);
  // solo uno lo manda, aunque despierten varios
  if (!conTurno(() => { if (guardado('HECHO_' + k)) return false; guardado('HECHO_' + k, Date.now()); return true; })) return;
  const quien = {}, L = [];
  filas().forEach(g => { quien[g.id] = g.status; });
  leer('Recordatorios').forEach(r => { if (quien[r[0]] === AVISOS[k].a && L.indexOf(r[1]) < 0) L.push(r[1]); });
  const id = identidad(), muertos = [], enviar = X => {
    const otra = [];
    for (let i = 0; i < X.length; i += 40) {
      const T = X.slice(i, i + 40);
      let R;
      try { R = UrlFetchApp.fetchAll(T.map(s => ({ url: s, method: 'post', muteHttpExceptions: true, headers: { TTL: String(AVISOS[k].ttl), Urgency: 'high', Authorization: 'vapid t=' + pase(s, id) + ', k=' + id.pub } }))).map(r => r.getResponseCode()); } catch (x) { R = T.map(() => 0); }
      R.forEach((c, j) => { if (c === 404 || c === 410) muertos.push(T[j]); else if (c < 200 || c >= 300) otra.push(T[j]); });
    }
    return otra;
  };
  const fallan = enviar(L);
  if (fallan.length) { Utilities.sleep(15000); enviar(fallan); }
  if (muertos.length) conTurno(() => { const h = pestana('Recordatorios'); leer('Recordatorios').map((r, i) => [r[1], i + 2]).filter(x => muertos.indexOf(x[0]) >= 0).reverse().forEach(x => h.deleteRow(x[1])); });
}
