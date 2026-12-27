/** Ejecútala una sola vez desde el editor. Pide permiso para trabajar a su hora aunque nadie tenga la hoja abierta. */
function programarAvisos() {
  ScriptApp.getProjectTriggers().filter(t => t.getHandlerFunction() === 'tocaAvisar').forEach(t => ScriptApp.deleteTrigger(t));
  // Google puede atrasarse: se despierta antes y espera la hora exacta; los otros dos son respaldo por si el primero falla
  Object.keys(AVISOS).forEach(k => [-4, 1, 12].forEach(m => { const f = AVISOS[k].t + m * 60000; if (f > Date.now()) ScriptApp.newTrigger('tocaAvisar').timeBased().at(new Date(f)).create(); }));
  guardado('PROGRAMADO', Date.now());
}
