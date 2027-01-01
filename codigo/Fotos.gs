/**
 * Dos colecciones que no se mezclan, en la misma hoja y separadas por la primera letra de su clave:
 *   f…            fotos de la invitación: salen bajo la arena desde ya.
 *   b…, yt:, gd:  fotos y videos de la boda: los recuerdos, que los invitados solo ven cuando la boda ya empezó.
 * Las ponen los novios. Viven en la hoja «Fotos» de este mismo documento: no hace falta ningún permiso nuevo.
 * Los invitados solo los reciben con su enlace, y solo cuando los novios deciden mostrarlos.
 * Una celda admite 50 000 signos, así que cada foto se guarda en trozos, uno por celda, a partir de la columna D.
 */
const MAX_FOTOS = 60, MAX_ARENA = 12, LA_BODA = Date.UTC(2027, 2, 13, 22, 30), TROZO = 49000, TROZOS = 12;

function hojaFotos() {
  const libro = SpreadsheetApp.getActive();
  let h = libro.getSheetByName('Fotos');
  if (!h) { h = libro.insertSheet('Fotos'); h.getRange(1, 1, 1, 4).setValues([['Foto', 'Subida', 'Miniatura', 'Contenido (no tocar)']]).setFontWeight('bold').setBackground('#90D5FF'); h.setFrozenRows(1); }
  return h;
}
function listaFotos() {
  const h = SpreadsheetApp.getActive().getSheetByName('Fotos'), n = h ? h.getLastRow() - 1 : 0;
  return n < 1 ? [] : h.getRange(2, 1, n, 3).getValues().map((r, i) => ({ fila: i + 2, u: String(r[0]), m: String(r[2]) })).filter(f => f.u);
}
const mostradas = () => PropertiesService.getScriptProperties().getProperty('FOTOS') === '1';
const esBoda = u => /^(b|yt:|gd:)/.test(u), deInv = () => listaFotos().filter(f => !esBoda(f.u)), deBoda = () => listaFotos().filter(f => esBoda(f.u));
const bodaVisible = () => PropertiesService.getScriptProperties().getProperty('FOTOSB') !== '0';
const cuantasFotos = () => mostradas() ? recuerda('fotos', () => deInv().length) : 0;
/** Cambia si cambia cualquier foto, también cuando la cantidad es la misma. */
const marcaFotos = () => mostradas() ? recuerda('fotosm', () => deInv().map(f => f.u.slice(1, 7)).join('')) : '';
const cuantasBoda = () => Date.now() >= LA_BODA && bodaVisible() ? recuerda('boda', () => deBoda().length) : 0;
function enlaceVideo(s) {
  let m = /^https:\/\/(?:www\.|m\.)?(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:[^#]*&)?v=|shorts\/|embed\/))([\w-]{11})(?![\w-])/.exec(s.trim());
  if (m) return 'yt:' + m[1];
  m = /^https:\/\/drive\.google\.com\/(?:file\/d\/|open\?id=)([\w-]{20,80})/.exec(s.trim());
  return m ? 'gd:' + m[1] : '';
}
const deNovios = d => { const k = PropertiesService.getScriptProperties().getProperty('LLAVE'); return !!k && d.k === k; };

function fotosInvitado(d) {
  if (d.a !== 'fotos' && d.a !== 'foto') return null;
  const suyo = deNovios(d);
  if (!suyo) {
    // las fotos bajo la arena las ve cualquiera, también quien abre la invitación pública; las de la boda, solo cada familia con la suya
    const boda = d.a === 'foto' ? esBoda(String(d.u)) : d.s === 'boda';
    if (boda) {
      const g = recuerda('filas', filas).find(g => g.id === String(d.id)) || busca(d.id);
      if (!g || !entra(g, d)) return { gone: true };
    }
    if (!(boda ? cuantasBoda() : cuantasFotos())) return d.a === 'fotos' ? { L: [] } : { gone: true };
  }
  const L = listaFotos(), P = b => L.filter(f => esBoda(f.u) === b).map(f => ({ u: f.u, m: f.m, t: '' }));
  if (d.a === 'fotos') return Object.assign({ L: P(d.s === 'boda') }, suyo ? { v: mostradas() ? 1 : 0, B: P(true), w: bodaVisible() ? 1 : 0 } : {});
  const f = L.find(f => f.u === String(d.u));
  if (!f || /^(yt|gd):/.test(f.u)) return { gone: true };
  // cada trozo lleva una x delante para que la hoja nunca lo tome por un número o una fórmula
  return { d: hojaFotos().getRange(f.fila, 4, 1, TROZOS).getValues()[0].map(x => String(x || '').slice(1)).join('') };
}
function fotosNovios(d) {
  if (d.a === 'muestra') { PropertiesService.getScriptProperties().setProperty(d.s === 'boda' ? 'FOTOSB' : 'FOTOS', d.v ? '1' : '0'); olvida(); return { ok: true }; }
  if (d.a === 'sube') {
    const JPG = /^data:image\/jpeg;base64,\/9j\/[A-Za-z0-9+\/=]*$/, foto = String(d.d || ''), mini = String(d.m || '');
    if (foto.length > TROZO * TROZOS || mini.length > TROZO || !JPG.test(foto) || !JPG.test(mini)) return { error: 'datos' };
    return conTurno(() => {
      const B = d.s === 'boda';
      if (B ? deBoda().length >= MAX_FOTOS : deInv().length >= MAX_ARENA) return { error: 'llena' };
      const u = (B ? 'b' : 'f') + Utilities.getUuid().replace(/-/g, ''), T = [];
      for (let i = 0; i < foto.length; i += TROZO) T.push('x' + foto.slice(i, i + TROZO));
      hojaFotos().appendRow([u, new Date(), mini].concat(T));
      return { f: { u: u, m: mini, t: '' } };
    });
  }
  // un video no se sube aquí: pesa demasiado. Se guarda su enlace de YouTube («No listado») o de Drive («Cualquier persona con el enlace»)
  if (d.a === 'video') {
    const u = enlaceVideo(String(d.v || ''));
    if (!u) return { error: 'datos' };
    return conTurno(() => {
      const L = deBoda();
      if (L.length >= MAX_FOTOS) return { error: 'llena' };
      if (!L.some(f => f.u === u)) hojaFotos().appendRow([u, new Date(), '']);
      return { f: { u: u, m: '', t: '' } };
    });
  }
  if (d.a === 'quita') return conTurno(() => {
    const f = listaFotos().find(f => f.u === String(d.u));
    if (f) hojaFotos().deleteRow(f.fila);
    return { ok: true };
  });
  return null;
}
