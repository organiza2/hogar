// js/firebase-paths.js
// Responsabilidad: paths centralizados de Firebase.
// Depende de: window.HOGAR (cargado por hogar.js antes de arrancar)
// Expone: dKey(), dayKey(), adKey(), adAnioKey(), diarioMesKey(), pendKey(), hogarKey(), metasKey(), leerRuta(), lectorUnico()
//
// ⚠️  Este módulo reemplaza las funciones dKey/dayKey/hKey/vKey
//     del monolito v1 que usaban FBK='Anny1130'.
//     Ahora usan window.HOGAR.codigoHogar como raíz.
//     hKey() eliminado en Fase 37 — nodo hist huérfano, nadie lo leía.
//     vKey() eliminado en Fase 40 — módulo viaje v1 nunca implementado en v2.

function dKey(y, m) {
  return `hogares/${window.HOGAR.codigoHogar}/pl/${y}/${m}`;
}

// Ingresos adicionales de un mes (DA-42): viven aparte del presupuesto, mes 0–11 como pl (DA-4).
function adKey(y, m) {
  return `hogares/${window.HOGAR.codigoHogar}/adicionales/${y}/${m}`;
}

function adAnioKey(y) {
  return `hogares/${window.HOGAR.codigoHogar}/adicionales/${y}`;
}

function dayKey(d) {
  const y  = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  return `hogares/${window.HOGAR.codigoHogar}/daily/${y}/${mm}/${dd}`;
}

// Los gastos diarios de un mes entero
function diarioMesKey(y, m) {
  return `hogares/${window.HOGAR.codigoHogar}/daily/${y}/${String(m + 1).padStart(2, '0')}`;
}

// Pendientes del hogar (DA-48): un solo nodo, sin partir por mes
function pendKey() {
  return `hogares/${window.HOGAR.codigoHogar}/pendientes`;
}

// La raíz del hogar: para escribir en dos nodos a la vez (metas.js)
function hogarKey() {
  return `hogares/${window.HOGAR.codigoHogar}`;
}

// Metas de ahorro (DA-49). Ojo: meta, sin s, es la ficha del hogar
function metasKey() {
  return hogarKey() + '/metas';
}

function leerRuta(ruta) {
  return db.ref(ruta).once('value');
}

// Lector para una pantalla que mira muchos meses: no repite ninguna lectura, y pide pl y adicionales por año
// entero, no mes por mes. Se crea uno en cada pintada, para no quedarse con datos viejos.
function lectorUnico() {
  const hechas = {};
  const una = ruta => hechas[ruta] || (hechas[ruta] = leerRuta(ruta));
  return ruta => {
    const mes = ruta.match(/^(.*\/(?:pl|adicionales)\/\d+)\/(\d+)$/);
    return mes ? una(mes[1]).then(snap => snap.child(mes[2])) : una(ruta);
  };
}
