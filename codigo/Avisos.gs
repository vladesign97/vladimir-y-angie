/**
 * Avisos al teléfono cuando alguien responde. Archivo aparte y opcional: sin él, todo lo demás funciona igual.
 * Pide un permiso nuevo de Google: conectarse a otro servicio (el de notificaciones de Apple, Google, Mozilla o Microsoft).
 * El aviso viaja vacío: el teléfono pregunta a esta hoja, con la llave del panel, qué pasó. Ningún nombre pasa por terceros.
 * Opcional, para que Claude también se entere: propiedades del script CLAUDE_URL y CLAUDE_TOKEN,
 * los que da Claude al crear una tarea programada con activador API.
 */
const SITIO = 'https://vladesign97.github.io/vladimir-y-angie/';
const SERVICIOS = /^https:\/\/([a-z0-9-]+\.push\.apple\.com|fcm\.googleapis\.com|[a-z0-9-]+\.notify\.windows\.com|updates\.push\.services\.mozilla\.com)\/[\x21-\x7e]{10,900}$/;
const guardado = (k, v) => { const p = PropertiesService.getScriptProperties(); if (v === undefined) return JSON.parse(p.getProperty(k) || 'null'); p.setProperty(k, JSON.stringify(v)); return v; };

/** Lo que el panel puede pedir (doPost ya comprobó la llave). */
function empuje(d) {
  if (d.a === 'avisos') return { pub: identidad().pub };
  if (d.a === 'ultimo') return novedades();
  if (!SERVICIOS.test(String(d.s))) return { error: 'datos' };
  if (d.a === 'sus') return conTurno(() => { guardado('SUSCRITOS', (guardado('SUSCRITOS') || []).filter(s => s !== d.s).concat(d.s).slice(-10)); return { ok: true }; });
  if (d.a === 'des') { olvidar([d.s]); return { ok: true }; }
  // unos segundos de margen para salir del panel: con él abierto, el iPhone no muestra la tira
  if (d.a === 'prueba') { Utilities.sleep(6000); guardado('PRUEBA', Date.now()); }
  if (d.a === 'prueba') return { ok: empujar([d.s])[0] };
  return { error: 'accion' };
}
function olvidar(L) { conTurno(() => guardado('SUSCRITOS', (guardado('SUSCRITOS') || []).filter(s => L.indexOf(s) < 0))); }

/** Lo que el teléfono pregunta al recibir un aviso: las últimas respuestas, de la más vieja a la más nueva. */
function novedades() {
  const p = guardado('PRUEBA') || 0, L = guardado('NOVEDADES') || [];
  if (Date.now() - p < 60000) L.push({ t: 'Los avisos ya funcionan', n: 'Así les llegará cada respuesta de sus invitados.', at: p });
  L.sort((x, y) => x.at - y.at);
  return Object.assign({ t: '', L: L }, L[L.length - 1]);
}
/** «Familia Pérez nos acompaña», «Ana y Luis nos acompañan». */
const varios = nombre => !/^(familia|flia)/i.test(nombre) && /(,|&| y | e )/i.test(nombre);
function redactar(a, total) {
  const v = varios(a.nombre), ya = total === 1 ? 'Ya hay 1 persona confirmada.' : 'Ya son ' + total + ' personas confirmadas.';
  if (!a.n) return { t: a.nombre + (v ? ' no podrán venir' : ' no podrá venir'), n: (a.antes ? 'Cambió su respuesta. ' : '') + (total ? (total === 1 ? 'Sigue 1 persona confirmada.' : 'Siguen ' + total + ' personas confirmadas.') : 'Todavía no hay personas confirmadas.') };
  const t = a.nombre + (v ? ' nos acompañan' : ' nos acompaña'), c = a.seats === 1 ? '' : a.n === a.seats ? 'Vienen los ' + a.n + '. ' : (a.n === 1 ? 'Viene 1' : 'Vienen ' + a.n) + ' de ' + a.seats + '. ';
  return { t: t, n: (a.antes ? 'Cambió su respuesta. ' : '') + c + (total === a.n && !a.antes ? '¡La primera confirmación!' : ya) };
}
/** Deja la novedad para los teléfonos de los novios y los despierta. */
function noticia(t, n) {
  // dentro del turno: dos a la vez dejan dos novedades
  conTurno(() => { const L = guardado('NOVEDADES') || []; L.push({ t: t, n: n, at: Math.max(Date.now(), L.length ? L[L.length - 1].at + 1 : 0) }); guardado('NOVEDADES', L.slice(-12)); });
  try { empujar(guardado('SUSCRITOS') || []); } catch (x) {}
}
function avisar(a) {
  const total = filas().reduce((s, g) => s + (g.status === 'si' ? g.count : 0), 0), linea = a.nombre + ': ' + a.texto;
  const r = redactar(a, total);
  noticia(r.t, r.n);
  const p = PropertiesService.getScriptProperties(), url = p.getProperty('CLAUDE_URL'), t = p.getProperty('CLAUDE_TOKEN');
  if (url && t) try {
    UrlFetchApp.fetch(url, { method: 'post', contentType: 'application/json', muteHttpExceptions: true,
      headers: { Authorization: 'Bearer ' + t, 'anthropic-version': '2023-06-01', 'anthropic-beta': 'experimental-cc-routine-2026-04-01' }, payload: JSON.stringify({ text: linea + '. Van ' + total + '.' }) });
  } catch (x) {}
}
/** Ejecútala una vez desde el editor para que Google pida el permiso y se cree la identidad de los avisos. */
function prepararAvisos() { UrlFetchApp.fetch(SITIO, { muteHttpExceptions: true }); identidad(); }

function empujar(L) {
  if (!L.length) return [];
  const id = identidad(), R = UrlFetchApp.fetchAll(L.map(s => ({ url: s, method: 'post', muteHttpExceptions: true,
    headers: { TTL: '86400', Urgency: 'high', Authorization: 'vapid t=' + pase(s, id) + ', k=' + id.pub } }))).map(r => r.getResponseCode());
  const muertos = L.filter((s, i) => R[i] === 404 || R[i] === 410);
  if (muertos.length) olvidar(muertos);
  return R.map(c => c >= 200 && c < 300);
}

/* ---- firma ES256 (P-256), que Apps Script no trae ---- */
const Pp = BigInt('0xffffffff00000001000000000000000000000000ffffffffffffffffffffffff'), Nn = BigInt('0xffffffff00000000ffffffffffffffffbce6faada7179e84f3b9cac2fc632551');
const GG = [BigInt('0x6b17d1f2e12c4247f8bce6e563a440f277037d812deb33a0f4a13945d898c296'), BigInt('0x4fe342e2fe1a7f9b8ee7eb4a7c0f9e162bce33576b315ececbb6406837bf51f5')];
const O0 = BigInt(0), O1 = BigInt(1), O2 = BigInt(2), O3 = BigInt(3), O8 = BigInt(8);
const mod = (a, m) => { const r = a % m; return r < O0 ? r + m : r; };
function inverso(a, m) { let [x, y, u, v] = [mod(a, m), m, O1, O0]; while (x > O1) { const q = y / x; [x, y] = [y - q * x, x]; [u, v] = [v - q * u, u]; } return mod(u, m); }
function doble([X, Y, Z]) {
  if (!Z) return [X, Y, Z];
  const zz = mod(Z * Z, Pp), yy = mod(Y * Y, Pp), s = mod(BigInt(4) * X * yy, Pp), m = mod(O3 * (X - zz) * (X + zz), Pp), x = mod(m * m - O2 * s, Pp);
  return [x, mod(m * (s - x) - O8 * yy * yy, Pp), mod(O2 * Y * Z, Pp)];
}
function suma([X, Y, Z], [x, y]) {
  if (!Z) return [x, y, O1];
  const zz = mod(Z * Z, Pp), h = mod(x * zz - X, Pp), r = mod(y * zz * Z - Y, Pp);
  if (!h) return r ? [O1, O1, O0] : doble([X, Y, Z]);
  const hh = mod(h * h, Pp), hhh = mod(h * hh, Pp), v = mod(X * hh, Pp), a = mod(r * r - hhh - O2 * v, Pp);
  return [a, mod(r * (v - a) - Y * hhh, Pp), mod(Z * h, Pp)];
}
function porG(k) {
  let q = [O1, O1, O0];
  for (const b of k.toString(2)) { q = doble(q); if (b === '1') q = suma(q, GG); }
  const i = inverso(q[2], Pp), ii = mod(i * i, Pp);
  return [mod(q[0] * ii, Pp), mod(q[1] * ii * i, Pp)];
}
const hex = B => B.map(b => ((b + 256) % 256).toString(16).padStart(2, '0')).join('');
const bytes = h => h.match(/../g).map(x => { const n = parseInt(x, 16); return n > 127 ? n - 256 : n; });
const h64 = n => n.toString(16).padStart(64, '0');
const b64 = x => Utilities.base64EncodeWebSafe(x).replace(/=+$/, '');
const sha = x => Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, x);

/** Se crea sola una vez y se queda en las propiedades del script; nunca sale de aquí. */
function identidad() {
  const ya = guardado('AVISOS_ID');
  if (ya) return ya;
  return conTurno(() => {
    const otra = guardado('AVISOS_ID');
    if (otra) return otra;
    let d;
    do d = BigInt('0x' + hex(sha(Array.from({ length: 8 }, () => Utilities.getUuid()).join('')))); while (d < O1 || d >= Nn);
    const q = porG(d);
    return guardado('AVISOS_ID', { d: h64(d), pub: b64(bytes('04' + h64(q[0]) + h64(q[1]))) });
  });
}
function firmar(texto, d) {
  const e = hex(sha(texto)), z = BigInt('0x' + e), D = BigInt('0x' + d);
  for (let i = 0; ; i++) {
    const k = BigInt('0x' + hex(Utilities.computeHmacSha256Signature(bytes(e + (i % 256).toString(16).padStart(2, '0')), bytes(d))));
    if (k < O1 || k >= Nn) continue;
    const r = mod(porG(k)[0], Nn), s = mod(inverso(k, Nn) * (z + r * D), Nn);
    if (r && s) return b64(bytes(h64(r) + h64(s)));
  }
}
/** Pase firmado para cada servicio; dura 12 horas y se reutiliza, porque Apple rechaza que cambie a cada rato. */
function pase(s, id) {
  const aud = /^https:\/\/[^/]+/.exec(s)[0], P = guardado('PASES') || {}, ahora = Math.floor(Date.now() / 1000);
  if (P[aud] && P[aud].exp - ahora > 3600) return P[aud].t;
  const exp = ahora + 43200, c = b64(JSON.stringify({ typ: 'JWT', alg: 'ES256' })) + '.' + b64(JSON.stringify({ aud: aud, exp: exp, sub: SITIO }));
  P[aud] = { t: c + '.' + firmar(c, id.d), exp: exp };
  guardado('PASES', P);
  return P[aud].t;
}
