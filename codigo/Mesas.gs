/**
 * Mesas de la boda. Las acomodan los novios desde su panel; la hoja «Mesas» guarda quién va en cada una y se puede imprimir tal cual.
 * Una fila por familia sentada. Una mesa vacía ocupa una fila sin invitado.
 */
const COLS_MESAS = ['N.º', 'Mesa', 'Invitado', 'Personas', 'Clave'], MAX_MESAS = 60, LUGARES_MESA = 10;

/** Solo llega aquí quien trae la llave del panel. */
function mesas(d) {
  if (d.a === 'mesas') return leerMesas();
  if (d.a === 'mesasg') return conTurno(() => guardarMesas(d));
  return null;
}
function hojaMesas() {
  const libro = SpreadsheetApp.getActive();
  let h = libro.getSheetByName('Mesas');
  if (!h) {
    h = libro.insertSheet('Mesas');
    h.getRange(1, 1, 1, COLS_MESAS.length).setValues([COLS_MESAS]).setFontWeight('bold').setBackground('#90D5FF');
    h.setFrozenRows(1);
    h.setColumnWidth(2, 180).setColumnWidth(3, 260).setColumnWidth(5, 240);
  }
  return h;
}
const versionMesas = () => Number(PropertiesService.getScriptProperties().getProperty('MESAS')) || 0;
function leerMesas() {
  const h = SpreadsheetApp.getActive().getSheetByName('Mesas'), n = h ? h.getLastRow() - 1 : 0, M = [], de = {};
  (n > 0 ? h.getRange(2, 1, n, COLS_MESAS.length).getValues() : []).forEach(r => {
    const k = String(r[0]);
    if (!k) return;
    if (!de[k]) M.push(de[k] = { n: String(r[1]), g: [] });
    const p = Math.floor(Number(r[3])) || 0, id = String(r[4]);
    if (p > 0 && id) de[k].g.push({ id: id, p: p, n: String(r[2]) });
  });
  return { M: M, v: versionMesas() };
}
/** Lo único que un invitado sabe de las mesas: el número de la suya (dos, si la familia quedó repartida). Nunca quién más se sienta ahí. */
function susMesas(id) {
  const M = recuerda('mesas', leerMesas).M;
  return M.map((m, i) => m.g.some(g => g.id === id) ? i + 1 : 0).filter(Boolean);
}
/** Gana quien guardó primero: si la otra persona guardó mientras tanto, no se pisa y se devuelve lo suyo. */
function guardarMesas(d) {
  if (!Array.isArray(d.M) || d.M.length > MAX_MESAS) return { error: 'datos' };
  if (Number(d.v) !== versionMesas()) return Object.assign(leerMesas(), { ya: true });
  const L = [];
  for (let i = 0; i < d.M.length; i++) {
    const m = d.M[i], nombre = limpio(m.n) || 'Mesa ' + (i + 1);
    const G = (Array.isArray(m.g) ? m.g : []).map(g => ({ id: String(g.id), p: Math.floor(Number(g.p)) || 0, n: limpio(g.n) })).filter(g => g.p > 0 && /^inv-[a-z0-9]{10,200}$/.test(g.id));
    if (G.reduce((s, g) => s + g.p, 0) > LUGARES_MESA) return { error: 'llena' };
    if (!G.length) L.push([i + 1, nombre, '', 0, '']);
    G.forEach(g => L.push([i + 1, nombre, g.n, g.p, g.id]));
  }
  const h = hojaMesas(), n = h.getLastRow() - 1;
  if (L.length) h.getRange(2, 1, L.length, COLS_MESAS.length).setValues(L);
  if (n > L.length) h.getRange(2 + L.length, 1, n - L.length, COLS_MESAS.length).clearContent();
  PropertiesService.getScriptProperties().setProperty('MESAS', String(versionMesas() + 1));
  return leerMesas();
}
