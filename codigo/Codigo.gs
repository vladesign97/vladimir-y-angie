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
    ['https://vladesign97.github.io/vladimir-y-angie/panel/#k=' + props.getProperty('LLAVE')],
    ['No borres ni cambies el orden de las columnas de la hoja Invitados.']]);
  p.setColumnWidth(1, 900);
}

/** Si el enlace del panel se filtra: ejecuta esto y el anterior deja de servir. */
function cambiarLlave() {
  PropertiesService.getScriptProperties().deleteProperty('LLAVE');
  preparar();
}

const json = o => ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
const hoja = () => SpreadsheetApp.getActive().getSheetByName('Invitados');
const limpio = t => String(t || '').replace(/[^0-9A-Za-zÁÉÍÓÚÜÑáéíóúüñ .,&'()\-]/g, '').replace(/\s+/g, ' ').replace(/^[^0-9A-Za-zÁÉÍÓÚÜÑáéíóúüñ(]+/, '').trim().slice(0, 40);
const ESTADO = { 'Confirmó': 'si', 'No asistirá': 'no' }, TEXTO = { si: 'Confirmó', no: 'No asistirá', pendiente: 'Pendiente' };

function filas() {
  const h = hoja(), n = h.getLastRow() - 1;
  if (n < 1) return [];
  return h.getRange(2, 1, n, COLS.length).getValues().map((r, i) => ({
    fila: i + 2, id: String(r[0]), code: String(r[1]), name: String(r[2]), seats: Number(r[3]) || 1,
    status: ESTADO[r[4]] || 'pendiente', count: Number(r[5]) || 0,
    rt: r[6] ? new Date(r[6]).getTime() : 0, at: r[7] ? new Date(r[7]).getTime() : 0 })).filter(g => /^inv-/.test(g.id));
}
const publico = g => { const o = Object.assign({}, g); delete o.fila; return o; };

function doGet() { return json({ ok: true }); }

function doPost(e) {
  try {
    const d = JSON.parse(e.postData.contents);
    if (d.a === 'inv') return json(ver(d));
    if (d.a === 'resp') return json(conTurno(() => responder(d)));
    const llave = PropertiesService.getScriptProperties().getProperty('LLAVE');
    if (!llave || d.k !== llave) return json({ error: 'llave' });
    if (d.a === 'list') return json({ list: filas().map(publico) });
    if (d.a === 'add') return json(conTurno(() => crear(d)));
    if (d.a === 'edit') return json(conTurno(() => editar(d)));
    if (d.a === 'del') return json(conTurno(() => borrar(d)));
    return json({ error: 'accion' });
  } catch (x) {
    return json({ error: 'datos' });
  }
}

function conTurno(f) {
  const l = LockService.getScriptLock();
  l.waitLock(20000);
  try { const r = f(); SpreadsheetApp.flush(); return r; } finally { l.releaseLock(); }
}
const busca = id => filas().find(g => g.id === String(id));

/** Lo único que puede leer un invitado: su propia invitación. */
function ver(d) {
  const g = busca(d.id);
  return g ? { name: g.name, seats: g.seats, status: g.status, count: g.count } : { gone: true };
}
function responder(d) {
  const g = busca(d.id);
  if (!g) return { gone: true };
  if (g.status !== 'pendiente') return { name: g.name, seats: g.seats, status: g.status, count: g.count };
  const n = Math.max(0, Math.min(g.seats, Math.floor(Number(d.n)) || 0)), s = n ? 'si' : 'no';
  hoja().getRange(g.fila, 5, 1, 3).setValues([[TEXTO[s], n, new Date()]]);
  return { name: g.name, seats: g.seats, status: s, count: n };
}
const lugares = v => Math.max(1, Math.min(12, Math.floor(Number(v)) || 1));
function crear(d) {
  const name = limpio(d.name);
  if (!name || !/^inv-[a-z0-9]{10,200}$/.test(d.id)) return { error: 'datos' };
  if (!busca(d.id)) hoja().appendRow([d.id, String(d.code || '').replace(/[^A-Z0-9]/g, '').slice(0, 6), name, lugares(d.seats), TEXTO.pendiente, 0, '', new Date()]);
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
