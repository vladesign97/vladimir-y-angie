/**
 * Invitados de la boda de Vladimir y Angie.
 * Recibe las respuestas de la invitación y alimenta el panel de los novios. Los datos viven solo en esta hoja.
 * @OnlyCurrentDoc
 */
const COLS = ['Enlace', 'Código', 'Nombre', 'Lugares', 'Respuesta', 'Asistirán', 'Respondió', 'Creada'];

/** Se ejecuta una sola vez: prepara la hoja y crea la llave privada del panel. */
function preparar() {
  const libro = SpreadsheetApp.getActive(), props = PropertiesService.getScriptProperties();
  let h = libro.getSheetByName('Invitados');
  if (!h) {
    h = libro.insertSheet('Invitados', 0);
    h.getRange(1, 1, 1, COLS.length).setValues([COLS]).setFontWeight('bold').setBackground('#90D5FF');
    h.setFrozenRows(1);
    h.setColumnWidth(1, 260).setColumnWidth(3, 240);
  }
  if (!props.getProperty('LLAVE')) props.setProperty('LLAVE', (Utilities.getUuid() + Utilities.getUuid()).replace(/-/g, ''));
  let p = libro.getSheetByName('Panel');
  if (!p) p = libro.insertSheet('Panel', 1);
  p.getRange('A1:A3').setValues([
    ['Enlace privado del panel. Quien lo tenga puede ver y cambiar la lista: compártelo solo entre ustedes dos.'],
    ['https://vladimiryangie.github.io/panel/#k=' + props.getProperty('LLAVE')],
    ['No borres ni cambies el orden de las columnas de la hoja Invitados.']]);
  p.setColumnWidth(1, 900);
  // el lugar vive solo aquí: la página pública no lo trae, se entrega únicamente a quien abre un enlace vigente
  if (!p.getRange('A5').getValue()) p.getRange('A5:A7').setValues([['Lugar (columna B)'], ['Ciudad (columna B)'], ['Enlace del mapa (columna B)']]);
  if (!p.getRange('A9').getValue()) p.getRange('A9:A11').setValues([['Banco, para transferencias (columna B)'], ['Número de cuenta (columna B)'], ['A nombre de (columna B)']]);
}
/** Última hora para responder: 6 de febrero de 2027, medianoche de Nicaragua. */
const LIMITE = Date.UTC(2027, 1, 7, 6);

/** Si el enlace del panel se filtra: ejecuta esto y el anterior deja de servir. */
function cambiarLlave() {
  PropertiesService.getScriptProperties().deleteProperty('LLAVE').deleteProperty('SUSCRITOS').deleteProperty('RECUERDOS');
  preparar();
}

const json = o => ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
const hoja = () => SpreadsheetApp.getActive().getSheetByName('Invitados');
const limpio = t => String(t || '').replace(/[^0-9A-Za-zÁÉÍÓÚÜÑáéíóúüñ .,&'()\-]/g, '').replace(/\s+/g, ' ').replace(/^[^0-9A-Za-zÁÉÍÓÚÜÑáéíóúüñ(]+/, '').trim().slice(0, 40);
const ESTADO = { 'Confirmó': 'si', 'No asistirá': 'no' }, TEXTO = { si: 'Confirmó', no: 'No asistirá', pendiente: 'Pendiente' };

/* La lista se guarda 20 segundos en memoria para responder más rápido a quien solo mira; todo lo que escribe lee siempre la hoja. */
const memoria = () => CacheService.getScriptCache();
const olvida = () => { try { memoria().removeAll(['filas', 'lugar', 'regalo', 'fotos', 'fotosm', 'boda', 'mesas']); } catch (x) {} };
function recuerda(k, f) {
  try { const v = memoria().get(k); if (v) return JSON.parse(v); } catch (x) {}
  const v = f();
  try { memoria().put(k, JSON.stringify(v), 20); } catch (x) {}
  return v;
}
/** Si ustedes escriben directo en la hoja, el cambio se ve de inmediato. */
function onEdit() { olvida(); }

function filas() {
  const h = hoja(), n = h.getLastRow() - 1;
  if (n < 1) return [];
  return h.getRange(2, 1, n, 10).getValues().map((r, i) => ({
    fila: i + 2, id: String(r[0]), code: String(r[1]), name: String(r[2]), seats: Number(r[3]) || 1,
    status: ESTADO[r[4]] || 'pendiente', count: Number(r[5]) || 0,
    rt: r[6] ? new Date(r[6]).getTime() : 0, at: r[7] ? new Date(r[7]).getTime() : 0, tel: String(r[9] || '') })).filter(g => /^inv-/.test(g.id));
}
const lugar = () => recuerda('lugar', leerLugar);
/** Datos para una transferencia (Panel, B9:B11 y, si hay una segunda, B13:B15). Solo los recibe quien confirmó que viene; si la cuenta está vacía, la invitación no ofrece esa opción. */
const regalo = () => recuerda('regalo', leerRegalo);
function leerRegalo() {
  const p = SpreadsheetApp.getActive().getSheetByName('Panel'), v = p ? p.getRange('B9:B15').getDisplayValues().map(r => String(r[0]).trim()) : [];
  const una = i => v[i + 1] ? { b: v[i], c: v[i + 1], n: v[i + 2] } : null, L = [una(0), una(4)].filter(Boolean);
  return L[0] ? Object.assign({}, L[0], L[1] ? { o: L[1] } : {}) : { b: '', c: '', n: '' };
}
function leerLugar() {
  const p = SpreadsheetApp.getActive().getSheetByName('Panel'), v = p ? p.getRange('B5:B7').getValues().map(r => String(r[0]).trim()) : [];
  return v[0] ? { n: v[0], t: v[1], m: /^https:\/\//.test(v[2]) ? v[2] : '' } : null;
}
const publico = g => { const o = Object.assign({}, g), T = telefonos(g); delete o.fila; o.tel = T.L.length; o.cupo = T.c; o.p = paseDe(g.id); return o; };

/**
 * El enlace personal solo vale en el teléfono del invitado. El primero que toca la invitación queda registrado (columna J);
 * en cualquier otro, el mismo enlace abre la invitación pública: sin nombre, sin lugar, sin cuentas y sin poder responder.
 * Los novios pueden abrir un lugar más desde su panel. Columna J: {c: cuántos teléfonos caben, L: [[clave, señas, última visita]]}.
 */
const AJENO = { publica: true, gone: true };
let llave_ = null;
const laLlave = () => llave_ === null ? llave_ = PropertiesService.getScriptProperties().getProperty('LLAVE') || '' : llave_;
function telefonos(g) {
  try { const T = JSON.parse(g.tel); if (Array.isArray(T.L)) return { c: Number(T.c) || 1, L: T.L }; } catch (x) {}
  return { c: 1, L: [] };
}
/** Pase de vista previa: abre una sola invitación, solo para mirar, y no registra ningún teléfono. */
const paseDe = id => Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, laLlave() + ':' + id).slice(0, 12).map(b => ('0' + (b & 255).toString(16)).slice(-2)).join('');
const signos = (v, n) => { const t = String(v || ''); return /^[a-z0-9]+$/.test(t) && t.length >= n && t.length <= 40 ? t : ''; };
/**
 * 0 ajeno · 1 registrado · 2 los novios · 3 hay lugar libre · 4 el mismo aparato con otra clave.
 * Otro navegador, una ventana privada o la app instalada no comparten memoria: bastan las señas (modelo e idioma).
 * El costo: otro teléfono del mismo modelo e idioma también entraría con ese enlace.
 */
function entra(g, d) {
  if (laLlave() && (d.k === laLlave() || d.p && d.p === paseDe(g.id))) return 2;
  const t = signos(d.tel, 20), s = signos(d.s_, 6), T = telefonos(g);
  if (!t) return 0;
  if (T.L.some(x => x[0] === t)) return 1;
  if (T.L.length < T.c) return 3;
  return s && T.L.some(x => x[1] === s) ? 4 : 0;
}
/** Siempre dentro de conTurno y con la fila recién leída. */
function registrar(g, d) {
  const e = entra(g, d), t = signos(d.tel, 20), s = signos(d.s_, 6), T = telefonos(g);
  if (!e || e === 2) return e;
  const i = e === 1 ? T.L.findIndex(x => x[0] === t) : e === 4 ? T.L.findIndex(x => x[1] === s) : T.L.length;
  T.L[i] = [t, s || (T.L[i] || [])[1] || '', Date.now()];
  guardaTel(g, T);
  return 1;
}
function guardaTel(g, T) {
  hoja().getRange(1, 10).setValue('Teléfonos');
  hoja().getRange(g.fila, 10).setValue(JSON.stringify(T));
}
/** Desde el panel: abrir lugar para un teléfono más, o empezar de cero. */
function cambiaTel(d) {
  const g = busca(d.id);
  if (!g) return { gone: true };
  const T = telefonos(g);
  guardaTel(g, d.v === 'cero' ? { c: 1, L: [] } : { c: Math.min(12, T.L.length + 1), L: T.L });
  return { g: publico(busca(d.id)) };
}

function doGet() { return json({ ok: true }); }

function doPost(e) {
  try {
    const d = JSON.parse(e.postData.contents);
    if (d.a === 'inv') return json(ver(d));
    if (d.a === 'corta') return json(corta(d));
    if (d.a === 'resp') {
      const r = conTurno(() => responder(d)), aviso = r.aviso;
      delete r.aviso;
      // un aviso que falla nunca estropea la respuesta del invitado
      if (aviso) try { anotar(aviso); if (typeof avisar === 'function') avisar(aviso); } catch (x) {}
      return json(r);
    }
    if (typeof fotosInvitado === 'function') { const r = fotosInvitado(d); if (r) return json(r); }
    if (typeof invitado === 'function') { const r = invitado(d); if (r) return json(r); }
    const llave = PropertiesService.getScriptProperties().getProperty('LLAVE');
    if (!llave || d.k !== llave) return json({ error: 'llave' });
    if (d.a === 'list') return json({ list: recuerda('filas', filas).map(publico), corta: String(PropertiesService.getScriptProperties().getProperty('DIRECCION') || '1') });
    if (d.a === 'add') return json(conTurno(() => crear(d)));
    if (d.a === 'edit') return json(conTurno(() => editar(d)));
    if (d.a === 'tel') return json(conTurno(() => cambiaTel(d)));
    if (d.a === 'del') return json(conTurno(() => borrar(d)));
    if (typeof fotosNovios === 'function') { const r = fotosNovios(d); if (r) return json(r); }
    if (typeof mesas === 'function') { const r = mesas(d); if (r) return json(r); }
    if (typeof recuerdos === 'function') { const r = recuerdos(d); if (r) return json(r); }
    if (typeof empuje === 'function') return json(empuje(d));
    return json({ error: 'accion' });
  } catch (x) {
    return json({ error: 'datos' });
  }
}

function conTurno(f) {
  const l = LockService.getScriptLock();
  l.waitLock(20000);
  try { const r = f(); SpreadsheetApp.flush(); return r; } finally { olvida(); l.releaseLock(); }
}
const busca = id => filas().find(g => g.id === String(id));

/** Lo único que puede leer un invitado: su propia invitación y el lugar. */
const suya = (g, previa) => ({ name: g.name, seats: g.seats, status: g.status, count: g.count, v: g.rt, lugar: lugar(), regalo: g.status === 'si' || previa ? regalo() : null, mesa: g.status === 'si' && typeof susMesas === 'function' ? susMesas(g.id) : [], fotos: typeof cuantasFotos === 'function' ? cuantasFotos() : 0, fm: typeof marcaFotos === 'function' ? marcaFotos() : '', boda: typeof cuantasBoda === 'function' ? cuantasBoda() : 0 });
function ver(d) {
  const g = recuerda('filas', filas).find(g => g.id === String(d.id)) || busca(d.id);
  return g ? abre(g, d) : { gone: true };
}
function abre(g, d) {
  let e = entra(g, d);
  const T = telefonos(g), yo = T.L.find(x => x[0] === d.tel);
  if (e === 4 || e === 3 && d.reg || e === 1 && Date.now() - yo[2] > 864e5) {
    e = conTurno(() => { g = busca(g.id); return g ? registrar(g, d) : 0; });
    if (!g) return { gone: true };
  }
  return e ? Object.assign(suya(g, e === 2 && d.ver), e === 3 ? { libre: 1 } : {}) : AJENO;
}
/** Enlace corto: los primeros ocho signos del largo. Si dos invitaciones empezaran igual no se abre ninguna, y nunca la de otra familia. */
function corta(d) {
  const c = String(d.c || '').toLowerCase();
  if (!/^[a-z0-9]{8}$/.test(c)) return { gone: true };
  const de = L => L.filter(g => g.id.indexOf('inv-' + c) === 0);
  let L = de(recuerda('filas', filas));
  if (!L.length) L = de(filas());
  if (L.length !== 1) return { gone: true };
  const r = abre(L[0], d);
  return r.gone ? r : Object.assign({ id: L[0].id }, r);
}
/**
 * Una invitación es una sola fila, y conTurno atiende las respuestas de una en una: por muchos teléfonos que respondan
 * a la vez, nunca hay dos registros. Gana la primera; para cambiarla hay que haber visto la última (d.v), así nadie
 * pisa sin querer lo que acaba de responder otra persona de la familia.
 */
function responder(d) {
  const g = busca(d.id);
  if (!g) return { gone: true };
  if (!registrar(g, d)) return AJENO;
  const n = Math.max(0, Math.min(g.seats, Math.floor(Number(d.n)) || 0)), s = n ? 'si' : 'no', antes = g.status !== 'pendiente';
  const igual = antes && g.status === s && g.count === n;
  if (igual) return suya(g);
  if (Date.now() > LIMITE) return Object.assign(suya(g), { cerrado: true });
  if (antes && d.v !== undefined && Math.abs((Number(d.v) || 0) - g.rt) > 5) return Object.assign(suya(g), { ya: true });
  hoja().getRange(g.fila, 5, 1, 3).setValues([[TEXTO[s], n, new Date()]]);
  SpreadsheetApp.flush();
  return Object.assign(suya(busca(d.id)), { aviso: { nombre: g.name, seats: g.seats, n: n, antes: antes, texto: (antes ? 'Cambió su respuesta: ' : '') + (n ? (n === 1 ? 'viene 1' : 'vienen ' + n) + ' de ' + g.seats : 'no asistirá') } });
}
/** Bitácora de respuestas, de la más vieja a la más nueva. */
function anotar(a) {
  const libro = SpreadsheetApp.getActive();
  let h = libro.getSheetByName('Avisos');
  if (!h) { h = libro.insertSheet('Avisos'); h.getRange(1, 1, 1, 3).setValues([['Cuándo', 'Invitación', 'Qué pasó']]).setFontWeight('bold').setBackground('#90D5FF'); h.setFrozenRows(1); h.setColumnWidth(2, 240).setColumnWidth(3, 300); }
  h.appendRow([new Date(), a.nombre, a.texto]);
}
/** El enlace corto, listo para copiar desde la hoja (columna I). Es solo una comodidad: nada lo lee de vuelta. */
const paraEnviar = id => SITIO + '#' + String(id).slice(4, 12);
function enlaces() {
  const h = hoja(), L = filas();
  h.getRange(1, 9).setValue('Enlace para enviar').setFontWeight('bold').setBackground('#90D5FF');
  L.forEach(g => h.getRange(g.fila, 9).setValue(paraEnviar(g.id)));
}
const lugares = v => Math.max(1, Math.min(12, Math.floor(Number(v)) || 1));
function crear(d) {
  const name = limpio(d.name);
  if (!name || !/^inv-[a-z0-9]{10,200}$/.test(d.id)) return { error: 'datos' };
  if (!busca(d.id)) hoja().appendRow([d.id, String(d.code || '').replace(/[^A-Z0-9]/g, '').slice(0, 6), name, lugares(d.seats), TEXTO.pendiente, 0, '', new Date(), paraEnviar(d.id)]);
  return { g: publico(busca(d.id)) };
}
function editar(d) {
  const g = busca(d.id), name = limpio(d.name);
  if (!g) return { gone: true };
  if (!name) return { error: 'datos' };
  const seats = lugares(d.seats), toca = !!TEXTO[d.status], s = toca ? d.status : g.status, n = s === 'si' ? Math.max(1, Math.min(seats, Math.floor(Number(toca ? d.count : g.count)) || 1)) : 0;
  // si los novios no tocaron la respuesta, se conserva la que haya enviado el invitado
  const cambio = s !== g.status || n !== g.count;
  hoja().getRange(g.fila, 3, 1, 5).setValues([[name, seats, TEXTO[s], n, s === 'pendiente' ? '' : cambio || !g.rt ? new Date() : new Date(g.rt)]]);
  return { g: publico(busca(d.id)) };
}
function borrar(d) {
  const g = busca(d.id);
  if (g) hoja().deleteRow(g.fila);
  return { ok: true };
}
