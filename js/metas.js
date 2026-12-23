// js/metas.js
// Responsabilidad: Metas, el tercer módulo de Hoy (DA-49): crear, guardar plata, usarla, pasos, cumplir, corregir, editar y borrar.
//                  Una deuda es un tipo de meta (DA-50): anotar pagos y actualizar cuánto deben.
// Depende de: config.js (db), utils.js (MONTHS, fmt, leerMonto, escHtml, conLimite), offline.js (cola),
//             firebase-paths.js (hogarKey, metasKey, dayKey, leerRuta), finanzas.js (D, disponibleDelMes, getPerfilFlags, miUid, user),
//             daily.js (syncDailyMonth, GUARDADO_SIN_CONEXION, populateCatSel, pintarDeudaGasto), pendientes.js (_pK, _pFecha, _pVarios, _pQuien),
//             ui.js (toast, setSS, hayErrores, avisoError, guardarEnVentana, esHogarSolo)
//
// hogares/{codigo}/metas/{id}: nombre, monto, ya, para «2027-06», por, en · imprevistos: true · cumplida: ms
//   deuda: tipo: 'deuda', clase: tarjeta · credito · libranza, y saldos/{id}: { debe, fecha, por }, lo que dijo el banco
//          duenio: uid, si es personal (DA-51). Manda sobre el que guarda el gasto, que solo vale si la deuda ya no existe
//   aportes/{idGasto}: { monto, fecha, por } · usos/{id}: { monto, que, fecha, por, en } · pasos/{id}: { titulo, hecho }
// ⚠️ metas/ está a una letra de meta/, que es la ficha del hogar.
//
// Una sola cuenta: guardar plata escribe un gasto de Ahorro en daily, con `meta: id`, y su copia en aportes con el
// mismo id. El pago de una deuda es igual, pero el gasto va en Deudas. Los dos lados cambian siempre en UNA escritura: desde aquí o desde Gastos (gastoYAporte).

// ── ESTADO Y LECTURA ──────────────────────────────────────────────────────────

let metas = {};
let metasRef = null, metasOff = null;
let metasEstado = 'cargando'; // 'cargando' · 'ok' · 'error'
let metasAviso  = '';         // algo que no se pudo guardar
let metaAbierta = '';         // id de la tarjeta desplegada
let metasHechas = false;      // Cumplidas, desplegada
let metasMes    = 0;          // el mes en que se pintó: si cambia, se repinta
let _mPaso = '', _mEspera = false; // el paso a medio escribir, y si quedó algo por pintar mientras tanto

// Se escucha todo el tiempo: al editar un ahorro en Gastos hay que saber si su meta existe
function subMetas() {
  if (metasRef) metasRef.off('value', metasOff);
  metas = {}; metasAviso = metaAbierta = _mPaso = ''; metasHechas = _mEspera = false; _mPlan = _mPlanD = null;
  conectarMetas();
}

window.conectarMetas = function() {
  if (metasRef) metasRef.off('value', metasOff);
  const ref = db.ref(metasKey());
  const falla = e => {
    if (ref !== metasRef || metasEstado === 'ok') return;
    console.error('metas:', e);
    metasEstado = 'error';
    pintarMetas();
  };
  metasRef = ref;
  metasEstado = 'cargando';
  pintarMetas();
  metasOff = ref.on('value', snap => {
    if (ref !== metasRef) return;
    metas = snap.val() || {};
    metasEstado = 'ok';
    _mDeudasDeOtro();
    // Lo que cambie la otra persona no corta el paso que se está escribiendo: se pinta al salir del campo
    const campo = document.activeElement;
    if (campo && campo.id === 'mtPaso' && campo.value) { _mEspera = true; return; }
    pintarMetas();
    if (vista() === 'm') pintarLineaMetas();
  }, falla);
  conLimite(() => ref.once('value')).catch(falla); // on() espera para siempre sin avisar
};

// ── ESCRITURA ─────────────────────────────────────────────────────────────────
// Como escribirPend: el SDK avisa a las pantallas al instante y, sin conexión o si tarda, va también a la cola.
// cambios: rutas desde el hogar, porque tocan metas y daily a la vez; null borra. Todo o nada.
// respaldo: lo que igual hay que guardar si Firebase dice que no porque la otra persona borró la meta.

function escribirMetas(cambios, { alNegar, respaldo } = {}) {
  const op = { type: 'update', path: hogarKey(), data: cambios, id: 'm' + Date.now() + Math.random(), modulo: 'metas' };
  if (respaldo) op.respaldo = respaldo;
  const aCola = () => oqAdd(op);
  const reloj = navigator.onLine ? setTimeout(aCola, 15000) : aCola();
  const listo = () => { clearTimeout(reloj); oqQuitar(op.id); setSS('ok'); };
  metasAviso = '';
  if (navigator.onLine) setSS('wait');
  db.ref(op.path).update(cambios).then(listo, e => {
    console.error('escribirMetas:', e);
    listo();
    if (respaldo) { escribirMetas(respaldo); return; }
    metaNegada();
    if (alNegar) alNegar();
  });
  if (Object.keys(cambios).some(r => r.startsWith('daily/'))) syncDailyMonth();
}

// También la llama la cola (offline.js), con lo que quedó de una sesión anterior
function metaNegada() {
  metasAviso = 'No se pudo guardar el último cambio.';
  ocultarToast();
  pintarMetas();
}

// ── UN AHORRO O UN PAGO, SUS DOS LADOS ──────────────────────────────────────────────────

const _mDia = f => dayKey(_pFecha(f)).replace(hogarKey() + '/', ''); // «daily/2027/01/12»

// ÚNICO lugar que arma la escritura de un gasto que es de una meta: un ahorro, o el pago de una deuda. La usan Metas y Gastos (daily.js).
// gasto: como queda en daily, o null para borrarlo. meta: la que tenía. Devuelve { cambios, respaldo }.
// era: la categoría que tenía, por si la meta se borró o no ha llegado y no se sabe si es una deuda.
function gastoYAporte(id, fecha, gasto, meta, era = gasto && gasto.category) {
  const enDaily  = `${_mDia(fecha)}/${id}`, enMeta = `metas/${meta}/aportes/${id}`;
  if (!gasto) return { cambios: { [enDaily]: null, [enMeta]: null } };
  const { meta: _, duenio: __, ...suelto } = gasto;
  // Si dejó de ser ahorro, o de ser un pago de deudas, sale de la meta
  if (!gasto.category.includes(metas[meta] ? _mCat(metas[meta]) : era.includes('Deudas') ? 'Deudas' : 'Ahorro')) return { cambios: { [enDaily]: suelto, [enMeta]: null } };
  // La meta se borró: el gasto sigue siendo de ese mes, pero ya no hay aporte que cambiar
  if (metasEstado === 'ok' && !metas[meta]) return { cambios: { [enDaily]: gasto } };
  const antes = ((metas[meta] || {}).aportes || {})[id];
  return { cambios: { [enDaily]: gasto, [enMeta]: { monto: gasto.amount, fecha, por: (antes && antes.por) || miUid() } },
           respaldo: { [enDaily]: gasto } };
}

// ── CUENTAS DE UNA META ───────────────────────────────────────────────────────

const _mSuma   = xs => Object.values(xs || {}).reduce((s, x) => s + (x.monto || 0), 0);
const _mTotal  = m => (m.ya || 0) + _mSuma(m.aportes);
const _mUsado  = m => _mSuma(m.usos);
const _mQuedan = m => Math.max(0, _mTotal(m) - _mUsado(m));
// El colchón se vuelve a llenar: lo usado baja la barra. En las demás, lo guardado es un logro y no baja
const _mLleva  = m => _mEsDeuda(m) ? Math.max(0, m.monto - _mDebe(m)) : m.imprevistos ? _mQuedan(m) : _mTotal(m);
const _mFalta  = m => _mEsDeuda(m) ? _mDebe(m) : Math.max(0, m.monto - _mLleva(m));

// Una deuda (tipo: 'deuda') usa los mismos aportes: son sus pagos, y el gasto va en Deudas y no en Ahorro.
// saldos/{id}: { debe, fecha, por }, lo que dijo el banco. Manda el último; de ahí se restan los pagos que vinieron después.
const DEUDAS = { tarjeta: ['Tarjeta', 'Tarjetas de Crédito'], credito: ['Crédito', 'Créditos'], libranza: ['Libranza', 'Libranzas'] };
const _mEsDeuda = m => m.tipo === 'deuda';
const _mCat     = m => _mEsDeuda(m) ? 'Deudas' : 'Ahorro';
const _mBanco   = m => Object.entries(m.saldos || {}).filter(([, x]) => x.fecha).map(([id, x]) => ({ id, ...x }))
  .sort((a, b) => b.fecha.localeCompare(a.fecha) || (b.id > a.id ? 1 : -1))[0] || { id: '', debe: m.monto, fecha: m.en ? _pClave(new Date(m.en)) : '' };
function _mDebe(m) {
  if (m.cumplida) return 0;
  const b = _mBanco(m);
  return Math.max(0, b.debe - Object.entries(m.aportes || {}).reduce((s, [id, a]) => s + (a.fecha > b.fecha || (a.fecha === b.fecha && id > b.id) ? a.monto : 0), 0));
}
const _mCumplida = m => _mEsDeuda(m) ? !!m.cumplida : !m.imprevistos && !!(m.cumplida || (!_mFalta(m) && !_mQuedan(m)));

// Los meses como un solo número, para restarlos
const _mHoy   = () => { const d = new Date(); return d.getFullYear() * 12 + d.getMonth(); };
const _mPara  = m => { const [a, b] = m.para.split('-').map(Number); return a * 12 + b - 1; };
const _mMes   = n => `${MONTHS[n % 12].toLowerCase()} de ${Math.floor(n / 12)}`;
const _mAlMes = (falta, para) => Math.ceil(falta / Math.max(1, para - _mHoy()) / 1000) * 1000;

// El ahorro planeado en Config. D puede ser el de otro mes, si se cambió en Cómo vamos: vale el último de este mes
let _mPlan = null;
function _mPlaneado() {
  if (D.income && _mesD === Math.floor(_mHoy() / 12) + '-' + _mHoy() % 12)
    _mPlan = disponibleDelMes(filtrarCategoriasPorPerfil(D.categories || []), {}, ingresosMesActual(), curM).ahorro;
  return _mPlan;
}

// Prende Deudas en este teléfono, sin perder lo que se esté escribiendo en Gastos
function _mPrenderDeudas() {
  window.HOGAR.perfil = { ...window.HOGAR.perfil, tieneDeudas: true };
  const item = document.getElementById('dItem'), antes = item.value;
  populateCatSel();
  if ([...item.options].some(o => o.value === antes)) { item.value = antes; onDailyItemChange(); }
}

// El perfil solo se lee al abrir la app: si la otra persona creó la primera deuda, aquí Deudas seguiría apagada
let _mLeyendo = false;
async function _mDeudasDeOtro() {
  if (_mLeyendo || getPerfilFlags().tieneDeudas || !Object.values(metas).some(_mEsDeuda)) return;
  _mLeyendo = true;
  try {
    if ((await leerRuta(hogarKey() + '/perfil/tieneDeudas')).val() !== true) return; // la apagaron en Configuración
    _mPrenderDeudas();
    if (vista() === 'd') pintarMetas();
    if (vista() === 'm') { olvidarMesesReto(); renderResumen(); }
    if (vista() === 'x') renderAnalisis();
  } catch(e) { console.error('perfil/tieneDeudas:', e); }
  finally { _mLeyendo = false; }
}

// Las cuotas planeadas en Config, igual que _mPlaneado
let _mPlanD = null;
function _mPlaneadoDeudas() {
  if (D.income && _mesD === Math.floor(_mHoy() / 12) + '-' + _mHoy() % 12)
    _mPlanD = filtrarCategoriasPorPerfil(D.categories || []).filter(c => c.name === 'Deudas')
      .reduce((s, c) => s + planItems(c).reduce((t, x) => t + calcPresupuestoBase(x, curM), 0), 0);
  return _mPlanD;
}

// ── LA PANTALLA ───────────────────────────────────────────────────────────────

const _mTx    = (uno, varios) => esHogarSolo() ? uno : varios;
const _mCifra = n => `<span class="meta-n">${fmt(n)}</span>`;
const _mFecha = f => { const d = _pFecha(f), y = d.getFullYear(); return `${d.getDate()} de ${MONTHS[d.getMonth()].toLowerCase()}${y === new Date().getFullYear() ? '' : ' de ' + y}`; };
const _mPor   = uid => _pVarios() ? ' · ' + escHtml(_pQuien(uid)) : '';

function pintarMetas() {
  const el = document.getElementById('hoy-t');
  pintarDeudaGasto();
  metasMes = _mHoy(); _mEspera = false;
  if (metasEstado === 'error') {
    el.innerHTML = `<div class="aviso alerta" role="alert"><span>No pudimos traer las metas. Revisa tu conexión.</span>
      <div class="aviso-botones"><button class="btn btn-primario chico" onclick="conectarMetas()">Reintentar</button></div></div>`;
    return;
  }
  const aviso = metasAviso ? avisoError(metasAviso, 'Míralo en la meta e intenta de nuevo.') : '';
  if (metasEstado === 'cargando') { el.innerHTML = aviso + '<div class="seccion"><p class="pend-nada">Cargando...</p></div>'; return; }

  const todas = Object.entries(metas).filter(([, m]) => m.nombre && m.para && m.en).sort((a, b) => a[1].en - b[1].en);
  if (!todas.length) {
    el.innerHTML = aviso + `<div class="seccion meta"><p class="meta-txt"><b>${_mTx('¿Qué quieres lograr?', '¿Qué quieren lograr juntos?')}</b></p>
      <p class="pend-nada">Un paseo, el arreglo de la casa, un colchón para imprevistos. También sirve para salir de una deuda. ${_mTx('Pones', 'Ponen')} cuánto y para cuándo, y aquí ${_mTx('ves', 'ven')} cuánto hace falta cada mes.</p>
      <button class="btn btn-primario ancho" onclick="editarMeta()">＋ Nueva meta</button></div>`;
    return;
  }
  const vivas = todas.filter(([, m]) => !_mCumplida(m)), hechas = todas.filter(([, m]) => _mCumplida(m));
  el.innerHTML = aviso + _mAvisoPlan(vivas.filter(([, m]) => !_mEsDeuda(m))) + _mAvisoDeudas(vivas) + vivas.map(_mTarjeta).join('')
    + '<button class="btn btn-secundario ancho" onclick="editarMeta()">＋ Nueva meta</button>'
    + (hechas.length ? `<button class="pend-mas meta-hechas" aria-expanded="${metasHechas}" onclick="alternarHechas()"><span>🎉 Cumplidas · ${hechas.length}</span><span class="chevron${metasHechas ? '' : ' cerrado'}"></span></button>`
      + (metasHechas ? hechas.map(_mTarjeta).join('') : '') : '');
}

// Lo que piden al mes todas las metas, frente al ahorro planeado en Config. No reparte la plata entre ellas
function _mAvisoPlan(vivas) {
  const piden = vivas.map(([, m]) => m).filter(m => _mFalta(m) && _mPara(m) > _mHoy()), plan = _mPlaneado();
  if (!piden.length || plan === null) return '';
  const pide = piden.reduce((s, m) => s + _mAlMes(_mFalta(m), _mPara(m)), 0);
  if (pide <= plan) return `<div class="aviso bien"><span>Con los ${_mCifra(plan)} que ${_mTx('planeaste', 'planearon')} ahorrar al mes ${_mTx('te', 'les')} alcanza: hacen falta ${_mCifra(pide)}.</span></div>`;
  const hacen = `Para llegar a tiempo${piden.length > 1 ? ' a todo' : ''} hacen falta ${_mCifra(pide)} al mes`;
  return `<div class="aviso atencion"><span>${plan > 0
    ? `${hacen}, y ${_mTx('planeaste', 'planearon')} ahorrar ${_mCifra(plan)}. ${_mTx('Puedes', 'Pueden')} mover una fecha o ahorrar un poco más.`
    : `${hacen}. ${_mTx('Todavía no tienes', 'Todavía no tienen')} un ahorro planeado: se pone en ⚙️&nbsp;Configuración.`}</span></div>`;
}

// Lo que piden al mes las deudas, frente a las cuotas planeadas. Si alcanza, no se dice nada
function _mAvisoDeudas(vivas) {
  const piden = vivas.map(([, m]) => m).filter(m => _mEsDeuda(m) && _mFalta(m) && _mPara(m) > _mHoy()), plan = _mPlaneadoDeudas();
  const pide = piden.reduce((s, m) => s + _mAlMes(_mFalta(m), _mPara(m)), 0);
  if (!pide || plan === null || pide <= plan) return '';
  const hacen = `Para salir de ${piden.length > 1 ? _mTx('tus deudas', 'sus deudas') : 'la deuda'} a tiempo hacen falta ${_mCifra(pide)} al mes`;
  return `<div class="aviso atencion"><span>${plan > 0
    ? `${hacen}, y ${_mTx('planeaste', 'planearon')} pagar ${_mCifra(plan)}. ${_mTx('Puedes', 'Pueden')} mover la fecha o pagar un poco más.`
    : `${hacen}. ${_mTx('Todavía no tienes', 'Todavía no tienen')} cuotas planeadas: se ponen en ⚙️&nbsp;Configuración.`}</span></div>`;
}

function _mTarjetaDeuda(id, m) {
  const debe = _mDebe(m), para = _mPara(m), fin = _mCumplida(m), abierta = metaAbierta === id, b = _mBanco(m);
  const pct = Math.min(100, Math.floor(_mLleva(m) / m.monto * 100));
  const ritmo = fin ? `🎉 <b>${_mTx('Saliste', 'Salieron')} de esta deuda.</b>`
    : !debe ? `Según lo anotado, ya no ${_mTx('debes', 'deben')} nada. ${_mTx('Confírmalo', 'Confírmenlo')} con el banco: puede quedar algo de intereses.`
    : para === _mHoy() ? `Faltan ${_mCifra(debe)} para terminar este mes, sin contar intereses.`
    : para < _mHoy() ? `La fecha era ${_mMes(para)}: ${_mTx('muévela cuando quieras', 'muévanla cuando quieran')}.`
    : `Pagando ${_mCifra(_mAlMes(debe, para))} al mes ${_mTx('terminas', 'terminan')} en ${_mMes(para)}, sin contar intereses.`;
  return `<div class="seccion meta" data-meta="${id}">
    <button class="meta-cab" aria-expanded="${abierta}" onclick="abrirMeta('${id}')"><b>💳 ${escHtml(m.nombre)}</b><span class="chevron${abierta ? '' : ' cerrado'}"></span></button>
    <div class="barra consumo" role="img" aria-label="${pct} % pagado"><div class="barra-relleno" style="width:${pct}%"></div></div>
    <div class="meta-fila"><span>${_mTx('Debes', 'Deben')} <b>${fmt(debe)}</b></span><span>${_mTx('Empezaste', 'Empezaron')} en ${_mCifra(m.monto)}</span></div>
    <p class="meta-txt">${ritmo}</p>
    ${fin ? (_mDeQuien(m) ? `<p class="meta-banco">${_mDeQuien(m)}.</p>` : '') : `<p class="meta-banco">${_mDeQuien(m) ? _mDeQuien(m) + ' · ' : ''}Último dato del banco: ${_mFecha(b.fecha)}.</p>`}
    ${fin ? '' : debe ? `<button class="btn btn-secundario ancho" onclick="abrirPago('${id}')">Anotar pago</button>`
      : `<button class="btn btn-secundario ancho" onclick="cumplirMeta('${id}', true)">Ya quedó en cero</button><button class="btn btn-texto" onclick="actualizarDeuda('${id}')">Todavía ${_mTx('debo', 'debemos')} algo</button>`}
    ${abierta ? _mDetalleDeuda(id, m, debe, fin) : ''}</div>`;
}

function _mDetalleDeuda(id, m, debe, fin) {
  const lista = xs => Object.entries(xs || {}).filter(([, x]) => x.fecha).sort((a, b) => b[1].fecha.localeCompare(a[1].fecha) || (b[0] > a[0] ? 1 : -1));
  const fila = (x, monto, toca) => `<button class="meta-mov" onclick="${toca}"><span>${_mFecha(x.fecha)}${_mPor(x.por)}</span>${_mCifra(monto)}</button>`;
  const pagos = lista(m.aportes), saldos = lista(m.saldos);
  return `<div class="meta-det">${fin || !debe ? '' : `<button class="btn btn-secundario ancho" onclick="actualizarDeuda('${id}')">Actualizar cuánto ${_mTx('debo', 'debemos')}</button>`}
    ${_mPasos(id, m)}
    ${pagos.length ? `<span class="etiqueta-seccion">Lo que ${_mTx('has', 'han')} pagado</span>` + pagos.map(([g, a]) => fila(a, a.monto, `editarAporte('${id}','${g}')`)).join('') : ''}
    <span class="etiqueta-seccion">Lo que dijo el banco</span>
    ${saldos.map(([k, x]) => fila(x, x.debe, `actualizarDeuda('${id}','${k}')`)).join('')}
    <div class="meta-mov"><span>Al empezar · ${_mFecha(_pClave(new Date(m.en)))}</span>${_mCifra(m.monto)}</div>
    ${fin ? `<button class="btn btn-texto" onclick="cumplirMeta('${id}', false)">Volver a abrirla</button>`
      : debe ? `<button class="btn btn-texto" onclick="cumplirMeta('${id}', true)">Ya quedó en cero</button>` : ''}
    <button class="btn btn-texto" onclick="editarMeta('${id}')">Editar deuda</button></div>`;
}

function _mTarjeta([id, m]) {
  if (_mEsDeuda(m)) return _mTarjetaDeuda(id, m);
  const falta = _mFalta(m), quedan = _mQuedan(m), usado = _mUsado(m), para = _mPara(m), fin = _mCumplida(m), abierta = metaAbierta === id;
  const pct = Math.min(100, Math.floor(_mLleva(m) / m.monto * 100));
  const ritmo = fin ? ''
    : !falta && m.imprevistos ? `🎉 <b>${_mTx('Tu', 'Su')} colchón está completo.</b>`
    : !falta ? (usado ? '' : `🎉 <b>${_mTx('¡Llegaste!', '¡Llegaron!')}</b> Ya ${_mTx('tienes lo que necesitabas', 'tienen lo que necesitaban')}.`)
    : para === _mHoy() ? `Faltan ${_mCifra(falta)} para llegar este mes.`
    : para < _mHoy() ? `Faltan ${_mCifra(falta)}. La fecha era ${_mMes(para)}: ${_mTx('muévela cuando quieras', 'muévanla cuando quieran')}.`
    : `Guardando ${_mCifra(_mAlMes(falta, para))} al mes ${_mTx('llegas', 'llegan')} en ${_mMes(para)}.`;
  const boton = fin ? '' : falta ? ['Guardar plata', 'guardarPlata'] : quedan ? ['Usar plata', 'usarPlata'] : '';
  return `<div class="seccion meta" data-meta="${id}">
    <button class="meta-cab" aria-expanded="${abierta}" onclick="abrirMeta('${id}')"><b>${m.imprevistos ? '🛟 ' : ''}${escHtml(m.nombre)}</b><span class="chevron${abierta ? '' : ' cerrado'}"></span></button>
    <div class="barra consumo" role="img" aria-label="${pct} %"><div class="barra-relleno" style="width:${pct}%"></div></div>
    <div class="meta-fila"><span>${m.imprevistos ? _mTx('Tienes', 'Tienen') : usado ? _mTx('Guardaste', 'Guardaron') : _mTx('Llevas', 'Llevan')} <b>${fmt(_mLleva(m))}</b></span><span>de ${_mCifra(m.monto)}</span></div>
    ${usado && !m.imprevistos ? `<div class="meta-fila"><span>${_mTx('Usaste', 'Usaron')} ${_mCifra(usado)}</span><span>Quedan <b>${fmt(quedan)}</b></span></div>` : ''}
    ${ritmo ? `<p class="meta-txt">${ritmo}</p>` : ''}
    ${boton ? `<button class="btn btn-secundario ancho" onclick="${boton[1]}('${id}')">${boton[0]}</button>` : ''}
    ${abierta ? _mDetalle(id, m) : ''}</div>`;
}

const _mPasos = (id, m) => `<span class="etiqueta-seccion">Qué falta por hacer</span>
    ${Object.entries(m.pasos || {}).map(([pid, p]) => { const t = escHtml(p.titulo); return `<div class="pend-fila${p.hecho ? ' hecho' : ''}">
      <button class="pend-check${p.hecho ? ' on' : ''}" aria-label="${p.hecho ? 'Volver a dejar pendiente' : 'Marcar como hecho'}: ${t}" onclick="marcarPaso('${id}','${pid}')"><span>${p.hecho ? '✓' : ''}</span></button>
      <button class="pend-info" onclick="editarPaso('${id}','${pid}')"><span><span class="pend-tit">${t}</span></span></button></div>`; }).join('')}
    <div class="meta-paso"><input id="mtPaso" type="text" class="modal-text-input" maxlength="80" autocomplete="off" enterkeyhint="done" placeholder="Ej: ${_mEsDeuda(m) ? 'pedir el extracto' : 'cotizar el hotel'}" aria-label="Algo por hacer"
      value="${escHtml(_mPaso)}" oninput="escribirPaso(this.value)" onblur="soltarPaso()" onkeydown="if(event.key==='Enter') agregarPaso('${id}')"/>
      <button class="btn btn-secundario" onclick="agregarPaso('${id}')">Agregar</button></div>`;

function _mDetalle(id, m) {
  const falta = _mFalta(m), quedan = _mQuedan(m), fin = _mCumplida(m);
  const reciente = (a, b) => b[1].fecha.localeCompare(a[1].fecha) || (b[0] > a[0] ? 1 : -1);
  const mov = (txt, monto, toca) => toca ? `<button class="meta-mov" onclick="${toca}"><span>${txt}</span>${_mCifra(monto)}</button>` : `<div class="meta-mov"><span>${txt}</span>${_mCifra(monto)}</div>`;
  // Con fecha: uno que la otra persona borró mientras aquí se editaba sin conexión llega por un momento a medias
  const lista = xs => Object.entries(xs || {}).filter(([, x]) => x.fecha).sort(reciente);
  const usos = lista(m.usos), aportes = lista(m.aportes);
  return `<div class="meta-det">${_mPasos(id, m)}
    ${usos.length ? `<span class="etiqueta-seccion">En qué la ${_mTx('has', 'han')} usado</span>` + usos.map(([uid, u]) => mov(`<b>${escHtml(u.que)}</b> · ${_mFecha(u.fecha)}${_mPor(u.por)}`, u.monto, `editarUso('${id}','${uid}')`)).join('') : ''}
    ${aportes.length || m.ya ? `<span class="etiqueta-seccion">Lo que ${_mTx('has', 'han')} guardado</span>` : ''}
    ${aportes.map(([gid, a]) => mov(_mFecha(a.fecha) + _mPor(a.por), a.monto, `editarAporte('${id}','${gid}')`)).join('')}${m.ya ? mov(`Ya ${_mTx('lo tenías', 'lo tenían')} al empezar`, m.ya) : ''}
    ${falta && quedan && !fin ? `<button class="btn btn-secundario ancho" onclick="usarPlata('${id}')">Usar plata</button>` : ''}
    ${m.cumplida && !m.imprevistos ? `<button class="btn btn-texto" onclick="cumplirMeta('${id}', false)">Volver a abrirla</button>`
      : !falta && !m.imprevistos && quedan ? `<button class="btn btn-texto" onclick="cumplirMeta('${id}', true)">Pasar a Cumplidas</button>` : ''}
    <button class="btn btn-texto" onclick="editarMeta('${id}')">Editar meta</button></div>`;
}

// La app se queda abierta de un mes para otro: el ritmo depende de cuántos meses faltan
document.addEventListener('visibilitychange', () => {
  if (!document.hidden && metasRef && metasMes !== _mHoy()) pintarMetas();
});

window.abrirMeta = function(id) { metaAbierta = metaAbierta === id ? '' : id; _mPaso = ''; pintarMetas(); };
window.alternarHechas = function() { metasHechas = !metasHechas; pintarMetas(); };

function _mVer(id) {
  const el = document.querySelector(`[data-meta="${id}"]`);
  if (el) el.scrollIntoView({ block: 'nearest' });
}

// ── PASOS Y CUMPLIDAS ─────────────────────────────────────────────────────────

window.escribirPaso = v => { _mPaso = v; };
// Con espera: si se salió del campo para tocar Agregar, que el botón no cambie debajo del dedo
window.soltarPaso = () => setTimeout(() => {
  if (_mEspera && (document.activeElement || {}).id !== 'mtPaso') pintarMetas();
}, 300);

window.agregarPaso = function(id) {
  const campo = document.getElementById('mtPaso'), titulo = campo.value.trim();
  if (!titulo) { campo.focus(); return; }
  campo.value = _mPaso = '';
  escribirMetas({ [`metas/${id}/pasos/${db.ref(metasKey()).push().key}`]: { titulo, hecho: false } },
    { alNegar: () => { if (!_mPaso) { _mPaso = titulo; pintarMetas(); } } });
  const nuevo = document.getElementById('mtPaso');
  if (nuevo) nuevo.focus(); // para anotar el siguiente
};

window.marcarPaso = function(id, paso) {
  const p = ((metas[id] || {}).pasos || {})[paso];
  if (p) escribirMetas({ [`metas/${id}/pasos/${paso}/hecho`]: !p.hecho });
};

window.cumplirMeta = function(id, si) {
  const antes = (metas[id] || {}).cumplida || null, ruta = `metas/${id}/cumplida`;
  metaAbierta = '';
  toast(si ? (_mEsDeuda(metas[id] || {}) ? '✓ ' + _mTx('¡Saliste de la deuda!', '¡Salieron de la deuda!') : '✓ Pasó a Cumplidas') : '✓ Quedó abierta otra vez', () => escribirMetas({ [ruta]: antes }));
  escribirMetas({ [ruta]: si ? Date.now() : null });
};

// ── LA VENTANA ────────────────────────────────────────────────────────────────
// Una sola para guardar plata, usarla y crear o editar la meta

let _mGuardar = null, _mBorrar = null;

function _mAbrir(titulo, cuerpo, guardar, borrar, txtBorrar = 'Borrar meta') {
  document.getElementById('meBorrar').textContent = txtBorrar;
  _mGuardar = guardar; _mBorrar = borrar || null;
  document.getElementById('metaModalTit').textContent = titulo;
  document.getElementById('meCuerpo').innerHTML = cuerpo;
  document.getElementById('meCuerpo').scrollTop = 0;
  document.getElementById('meCancelar').classList.toggle('oculto', !!borrar);
  document.getElementById('meBorrar').classList.toggle('oculto', !borrar);
  avisoVentana('metaModal', '');
  ocultarToast(); // con Deshacer dura 6 s y tapaba Guardar
  document.getElementById('metaModal').classList.remove('oculto');
}

window.cerrarMeta = function() {
  document.getElementById('metaModal').classList.add('oculto');
  _mGuardar = _mBorrar = null;
};
window.guardarMeta = () => { if (_mGuardar) _mGuardar(); };
window.borrarMeta  = () => { if (_mBorrar) _mBorrar(); };

const _mCampoMonto = (id, lbl, v, ayuda, extra = '') => `<div class="campo"><label for="${id}">${lbl}</label>
  <div class="campo-caja"><span class="pre">$</span><input type="text" inputmode="numeric" id="${id}" autocomplete="off" placeholder="0" value="${v ? fmt(v).slice(1) : ''}" oninput="milesMeta(this, event);${extra}"/></div>
  ${ayuda ? `<p class="ayuda" id="${id}Ay">${ayuda}</p>` : ''}</div>`;

const _mMonto = id => leerMonto(document.getElementById(id).value);

// Punto de miles al escribir, sin mover el cursor. Lo pegado sí pasa por leerMonto: puede traer centavos
window.milesMeta = function(el, ev) {
  const n = ev && ev.inputType === 'insertFromPaste' ? leerMonto(el.value) : +el.value.replace(/\D/g, '');
  const detras = el.value.slice(el.selectionStart).replace(/\D/g, '').length;
  el.value = n ? fmt(n).slice(1) : '';
  let i = el.value.length;
  for (let k = detras; k > 0 && i > 0;) if (/\d/.test(el.value[--i])) k--;
  el.setSelectionRange(i, i);
};

// ── GUARDAR PLATA ─────────────────────────────────────────────────────────────

window.guardarPlata = function(id) {
  const m = metas[id];
  if (!m) return;
  const falta = _mFalta(m), para = _mPara(m);
  _mAbrir('Guardar plata', `<p class="meta-txt">Para <b>${escHtml(m.nombre)}</b>. Faltan ${_mCifra(falta)}.</p>`
    + _mCampoMonto('mePlata', _mTx('¿Cuánto guardaste?', '¿Cuánto guardaron?'), Math.min(falta, _mAlMes(falta, para)),
        `También queda en el ahorro de ${MONTHS[new Date().getMonth()].toLowerCase()}. No hay que anotarlo dos veces.`), () => {
    const monto = _mMonto('mePlata');
    if (hayErrores([['mePlata', !monto && 'Escribe cuánto fue.']])) return;
    const gid = db.ref(metasKey()).push().key, fecha = _pK(0);
    const gasto = { amount: monto, category: '🐷 Ahorro', item: m.imprevistos ? 'Fondo Emergencia' : 'Ahorro Programado',
      note: m.nombre, who: user, ts: new Date().toISOString(), meta: id };
    const llega = _mFalta(metas[id] || m) <= monto;
    cerrarMeta();
    toast(!navigator.onLine ? '✓ Guardado en este teléfono' : llega ? '✓ ' + _mTx('¡Llegaste a la meta!', '¡Llegaron a la meta!') : `✓ ${_mTx('Guardaste', 'Guardaron')} ${fmt(monto)}`,
      () => escribirMetas(gastoYAporte(gid, fecha, null, id).cambios));
    // Sin respaldo: si la meta ya no existe, tampoco queda el gasto (DA-49)
    escribirMetas(gastoYAporte(gid, fecha, gasto, id).cambios);
    if (typeof trackEvent === 'function') trackEvent('gasto_registrado'); // es un registro de Hoy como cualquiera
  });
};

// ── DEUDA: ANOTAR UN PAGO Y ACTUALIZAR CUÁNTO DEBEN ───────────────────────────

const _mAyudaPago = m => m.clase === 'tarjeta' ? `${_mTx('Anota', 'Anoten')} lo que va para la deuda. Lo que ${_mTx('compraste', 'compraron')} este mes con la tarjeta ya está en Gastos.`
  : m.clase === 'libranza' ? `Si el ingreso que ${_mTx('anotaste', 'anotaron')} ya viene con este descuento, no ${_mTx('anotes', 'anoten')} el pago: ${_mTx('actualiza', 'actualicen')} cuánto ${_mTx('debes', 'deben')}.` : '';

// ÚNICA que escribe un pago: la usan la meta y Gastos. m: la deuda como estaba al elegirla
// Con respaldo: si la otra persona borró la deuda, la plata igual salió y el gasto queda
function anotarPago(id, m, monto, fecha) {
  const gid = db.ref(metasKey()).push().key;
  const { cambios, respaldo } = gastoYAporte(gid, fecha, { amount: monto, category: '💳 Deudas', item: DEUDAS[m.clase][1],
    note: m.nombre, who: user, ts: new Date().toISOString(), meta: id, ...(m.duenio ? { duenio: m.duenio } : {}) }, id);
  toast(navigator.onLine ? `✓ Pago anotado: ${fmt(monto)}` : GUARDADO_SIN_CONEXION, () => escribirMetas(gastoYAporte(gid, fecha, null, id).cambios));
  escribirMetas(cambios, { respaldo });
  if (typeof trackEvent === 'function') trackEvent('gasto_registrado'); // como Guardar plata
}

window.abrirPago = function(id) {
  const m = metas[id];
  if (!m) return;
  const ult = Object.entries(m.aportes || {}).filter(([, a]) => a.fecha).sort((a, b) => b[1].fecha.localeCompare(a[1].fecha) || (b[0] > a[0] ? 1 : -1))[0];
  _mAbrir('Anotar pago', `<p class="meta-txt">De <b>${escHtml(m.nombre)}</b>. ${_mTx('Debes', 'Deben')} ${_mCifra(_mDebe(m))}.</p>`
    + _mCampoMonto('mePlata', _mTx('¿Cuánto pagaste?', '¿Cuánto pagaron?'), ult ? ult[1].monto : _mAlMes(_mDebe(m), _mPara(m)), 'También queda en Gastos, en Deudas. No hay que anotarlo dos veces.')
    + (_mAyudaPago(m) ? `<p class="ayuda">${_mAyudaPago(m)}</p>` : ''), () => {
    const monto = _mMonto('mePlata');
    if (hayErrores([['mePlata', !monto && 'Escribe cuánto fue.']])) return;
    cerrarMeta();
    anotarPago(id, metas[id] || m, monto, _pK(0));
  });
};

// cual: una corrección anterior, para cambiarla o borrarla
window.actualizarDeuda = function(id, cual) {
  const m = metas[id], x = cual && ((m || {}).saldos || {})[cual];
  if (!m || (cual && !x)) return;
  _mAbrir(cual ? 'Editar dato del banco' : `Actualizar cuánto ${_mTx('debo', 'debemos')}`, `<p class="meta-txt">${cual ? `De <b>${escHtml(m.nombre)}</b>.` : `De <b>${escHtml(m.nombre)}</b>. Según lo anotado, ${_mTx('debes', 'deben')} ${_mCifra(_mDebe(m))}.`}</p>`
    + _mCampoMonto('meDebe', cual ? '¿Cuánto decía el banco?' : '¿Cuánto dice el banco?', cual ? x.debe : 0, cual ? '' : 'Es normal que sea más de lo anotado: los intereses también suman.') + (cual ? _mAnoto(x) : ''), () => {
    const debe = _mMonto('meDebe');
    if (hayErrores([['meDebe', !debe && `Escribe cuánto dice. Si ya no ${_mTx('debes', 'deben')} nada, usa «Ya quedó en cero» en la deuda.`]])) return;
    const ruta = `metas/${id}/saldos/${cual || db.ref(metasKey()).push().key}`;
    cerrarMeta();
    toast(navigator.onLine ? '✓ Deuda actualizada' : GUARDADO_SIN_CONEXION, () => escribirMetas({ [ruta]: x || null }));
    // Al corregir, solo la cifra: si la otra persona ya borró ese dato, Firebase no lo acepta y no revive a medias
    escribirMetas(cual ? { [ruta + '/debe']: debe } : { [ruta]: { debe, fecha: _pK(0), por: miUid() } });
  }, cual ? () => _mBorrarDe(() => db.ref(hogarKey() + `/metas/${id}/saldos/${cual}`).remove(), '✓ Dato borrado', () => escribirMetas({ [`metas/${id}/saldos/${cual}`]: x })) : null, 'Borrar dato');
  if (!cual) document.getElementById('meDebe').focus();
};

// ── USAR PLATA ────────────────────────────────────────────────────────────────
// Se anota en la meta y no en Gastos: ya se descontó del mes al guardarla

window.usarPlata = function(id) {
  const m = metas[id];
  if (!m) return;
  _mAbrir('Usar plata', `<p class="meta-txt">De <b>${escHtml(m.nombre)}</b>. ${_mTx('Tienes', 'Tienen')} ${_mCifra(_mQuedan(m))}.</p>
    <div class="campo"><label for="meQue">${_mTx('¿En qué la usaste?', '¿En qué la usaron?')}</label>
      <input type="text" id="meQue" class="modal-text-input" maxlength="60" autocomplete="off" placeholder="Ej: hotel"/></div>`
    + _mCampoMonto('meUso', '¿Cuánto fue?', 0, 'Queda anotado aquí. No va en Gastos, porque ya se descontó al guardarla.'), () => {
    const que = document.getElementById('meQue').value.trim(), monto = _mMonto('meUso'), quedan = _mQuedan(metas[id] || m);
    if (hayErrores([
      ['meQue', !que && 'Escribe en qué fue.'],
      ['meUso', !monto ? 'Escribe cuánto fue.' : monto > quedan && `Solo quedan ${fmt(quedan)}. Lo que pase de ahí va en Gastos.`]
    ])) return;
    const ruta = `metas/${id}/usos/${db.ref(metasKey()).push().key}`;
    cerrarMeta();
    toast(navigator.onLine ? `✓ ${que}: ${fmt(monto)}` : '✓ Guardado en este teléfono', () => escribirMetas({ [ruta]: null }));
    escribirMetas({ [ruta]: { monto, que, fecha: _pK(0), por: miUid(), en: Date.now() } });
  });
  document.getElementById('meQue').focus();
};

// ── CORREGIR UN USO, UN PASO O LO GUARDADO ────────────────────────────────────
// Se toca la fila. Borrar: sin confirmar, con Deshacer; sin conexión no se borra

// escribir: la escritura que borra. deshacer: la que lo devuelve
async function _mBorrarDe(escribir, listo, deshacer) {
  const abierta = _mBorrar;
  if (!await guardarEnVentana('metaModal', document.getElementById('meBorrar'), 'Borrando…', escribir, 'No se pudo borrar.')) return;
  if (_mBorrar === abierta) cerrarMeta();
  toast(listo, deshacer);
}
const _mAnoto = x => `<p class="ayuda">${_pVarios() ? (x.por === miUid() ? 'Lo anotaste tú' : 'Lo anotó ' + escHtml(_pQuien(x.por))) + ' el ' : 'Del '}${_mFecha(x.fecha)}.</p>`;

window.editarUso = function(id, uso) {
  const m = metas[id], u = ((m || {}).usos || {})[uso], ruta = `metas/${id}/usos/${uso}`;
  if (!u) return;
  _mAbrir('Editar plata usada', `<div class="campo"><label for="meQue">${_mTx('¿En qué la usaste?', '¿En qué la usaron?')}</label>
      <input type="text" id="meQue" class="modal-text-input" maxlength="60" autocomplete="off" value="${escHtml(u.que)}"/></div>`
    + _mCampoMonto('meUso', '¿Cuánto fue?', u.monto) + _mAnoto(u), () => {
    const que = document.getElementById('meQue').value.trim(), monto = _mMonto('meUso');
    const hay = Math.max(0, _mTotal(metas[id] || m) - _mUsado(metas[id] || m) + u.monto); // sin contar este uso
    if (hayErrores([
      ['meQue', !que && 'Escribe en qué fue.'],
      ['meUso', !monto ? 'Escribe cuánto fue.' : monto > hay && `Solo hay ${fmt(hay)}. Lo que pase de ahí va en Gastos.`]
    ])) return;
    cerrarMeta();
    toast(navigator.onLine ? `✓ ${que}: ${fmt(monto)}` : GUARDADO_SIN_CONEXION);
    escribirMetas({ [ruta + '/que']: que, [ruta + '/monto']: monto });
  }, () => _mBorrarDe(() => db.ref(hogarKey() + '/' + ruta).remove(), '✓ Uso borrado', () => escribirMetas({ [ruta]: u })), 'Borrar uso');
};

window.editarPaso = function(id, paso) {
  const p = ((metas[id] || {}).pasos || {})[paso], ruta = `metas/${id}/pasos/${paso}`;
  if (!p) return;
  _mAbrir('Editar paso', `<div class="campo"><label for="mePaso">¿Qué hay que hacer?</label>
      <input type="text" id="mePaso" class="modal-text-input" maxlength="80" autocomplete="off" value="${escHtml(p.titulo)}"/></div>`, () => {
    const titulo = document.getElementById('mePaso').value.trim();
    if (hayErrores([['mePaso', !titulo && 'Escribe qué hay que hacer.']])) return;
    cerrarMeta();
    toast(navigator.onLine ? '✓ Paso guardado' : GUARDADO_SIN_CONEXION);
    escribirMetas({ [ruta + '/titulo']: titulo });
  }, () => _mBorrarDe(() => db.ref(hogarKey() + '/' + ruta).remove(), '✓ Paso borrado', () => escribirMetas({ [ruta]: p })), 'Borrar paso');
};

// Lo guardado es un gasto de Ahorro: cambia en los dos lados, igual que desde Gastos
window.editarAporte = function(id, gid) {
  const a = ((metas[id] || {}).aportes || {})[gid];
  if (!a) return;
  const enDaily = `${_mDia(a.fecha)}/${gid}`;
  let gasto = null; // para Deshacer: se lee al borrar
  const pago = _mEsDeuda(metas[id]);
  _mAbrir(pago ? 'Editar pago' : 'Editar plata guardada', _mCampoMonto('mePlata', pago ? _mTx('¿Cuánto pagaste?', '¿Cuánto pagaron?') : _mTx('¿Cuánto guardaste?', '¿Cuánto guardaron?'), a.monto,
      `También cambia en ${pago ? 'los gastos' : 'el ahorro'} de ${MONTHS[_pFecha(a.fecha).getMonth()].toLowerCase()}.`) + _mAnoto(a), () => {
    const monto = _mMonto('mePlata');
    if (hayErrores([['mePlata', !monto && 'Escribe cuánto fue.']])) return;
    cerrarMeta();
    toast(navigator.onLine ? `✓ Guardado: ${fmt(monto)}` : GUARDADO_SIN_CONEXION);
    // Solo el monto y sin respaldo: si la otra persona ya lo borró, Firebase no acepta ninguno de los dos y no revive a medias
    escribirMetas({ [enDaily + '/amount']: monto, [`metas/${id}/aportes/${gid}/monto`]: monto });
  }, () => _mBorrarDe(async () => {
    gasto = (await leerRuta(hogarKey() + '/' + enDaily)).val();
    await db.ref(hogarKey()).update(gastoYAporte(gid, a.fecha, null, id).cambios);
  }, pago ? '✓ Pago borrado' : '✓ Ahorro borrado', () => {
    if (!gasto) return;
    const { cambios, respaldo } = gastoYAporte(gid, a.fecha, gasto, id);
    escribirMetas(cambios, { respaldo });
  }), pago ? 'Borrar pago' : 'Borrar ahorro');
};

// ── CREAR, EDITAR Y BORRAR ────────────────────────────────────────────────────

let _mImp = false, _mEdit = '', _mClase = '', _mDuenio = '';

const _mSeg = (id, ops, sel, fn) => `<div class="segmento meta-tipo" id="${id}" role="group" aria-labelledby="${id}Lbl" tabindex="-1">${ops.map(([v, t]) => `<button type="button" class="${v === sel ? 'sel' : ''}" aria-pressed="${v === sel}" onclick="${fn}('${v}')">${t}</button>`).join('')}</div>`;
const _mSegTipo = sel => `<div class="campo"><label id="meTipoLbl">${_mTx('¿Qué quieres hacer?', '¿Qué quieren hacer?')}</label>${_mSeg('meTipo', [['', 'Guardar'], ['deuda', 'Salir de una deuda']], sel, 'tipoMeta')}</div>`;
// Cambia los campos sin perder lo escrito
window.tipoMeta = function(tipo) {
  if ((tipo === 'deuda') === !!document.getElementById('meClase')) return;
  const x = _mLeer(), c = { nombre: x.nombre, monto: x.monto, para: x.para };
  editarMeta('', tipo, c);
};
window.claseDeuda = function(c) {
  _mClase = c;
  document.getElementById('meClase').outerHTML = _mSeg('meClase', Object.entries(DEUDAS).map(([k, v]) => [k, v[0]]), c, 'claseDeuda');
  errorCampo('meClase', '');
  document.getElementById('meClaseAy').textContent = c === 'credito' ? 'Sin la hipoteca ni el carro: esos van en Vivienda y Transporte.'
    : c === 'libranza' ? `Si el ingreso que ${_mTx('anotaste', 'anotaron')} ya viene con este descuento, no ${_mTx('anotes', 'anoten')} los pagos: solo ${_mTx('actualiza', 'actualicen')} cuánto ${_mTx('debes', 'deben')}.` : '';
};

// ¿De quién es? (DA-51) Sin dueño es del hogar. Solo se pregunta si hay dos personas o más
const _mMiembros = () => Object.keys(window.HOGAR.miembros || {}).sort((a, b) => (window.HOGAR.miembros[b].rol === 'propietario') - (window.HOGAR.miembros[a].rol === 'propietario'));
const _mComun    = () => _mMiembros().length > 2 ? 'Del hogar' : 'De los dos';
const _mDeQuien  = m => _mMiembros().length < 2 ? '' : m.duenio ? 'De ' + escHtml(_pQuien(m.duenio)) : _mComun();
window.duenioDeuda = function(u) {
  const el = document.getElementById('meDuenio');
  if (!el) return;
  _mDuenio = u;
  el.outerHTML = _mSeg('meDuenio', [['', _mComun()], ..._mMiembros().map(x => [x, escHtml(_pQuien(x))])], u, 'duenioDeuda');
  document.getElementById('meDuenioAy').textContent = u ? (_mMiembros().length > 2 ? 'La ven todos' : 'La ven los dos') + ' y suma en los gastos del hogar. En «¿Quién pagó?» sus pagos salen aparte.' : '';
};

function _mEditarDeuda(id, m, cuando) {
  const prende = !getPerfilFlags().tieneDeudas;
  _mAbrir(id ? 'Editar deuda' : 'Nueva meta', (id ? '' : _mSegTipo('deuda'))
    + `<div class="campo"><label for="meNombre">¿Cuál deuda?</label><input type="text" id="meNombre" class="modal-text-input" maxlength="40" autocomplete="off" placeholder="Ej: tarjeta del banco" value="${escHtml(m.nombre)}"/></div>
      <div class="campo"><label id="meClaseLbl">¿Qué es?</label><div id="meClase"></div><p class="ayuda" id="meClaseAy" aria-live="polite"></p></div>`
    + (_mMiembros().length > 1 ? `<div class="campo"><label id="meDuenioLbl">¿De quién es?</label><div id="meDuenio"></div><p class="ayuda" id="meDuenioAy" aria-live="polite"></p></div>` : '')
    + _mCampoMonto('meMonto', id ? _mTx('¿Cuánto debías al empezar?', '¿Cuánto debían al empezar?') : _mTx('¿Cuánto debes hoy?', '¿Cuánto deben hoy?'), m.monto,
        id ? `Lo que ${_mTx('debes', 'deben')} hoy se corrige con «Actualizar».` : 'Lo que diga el banco. Se puede corregir después.', 'ritmoMeta()')
    + cuando('¿Para cuándo ' + _mTx('quieres', 'quieren') + ' terminar?')
    + '<p class="ayuda" id="meRitmo" aria-live="polite"></p>'
    + (prende ? '<p class="aviso nota">Al guardar se prende <b>💳&nbsp;Deudas</b> en Gastos y en ⚙️&nbsp;Configuración, para anotar ahí los pagos.</p>' : ''),
    _mGuardarMeta, id ? _mBorrarMeta : null, 'Borrar deuda');
  claseDeuda(m.clase || '');
  _mDuenio = m.duenio || ''; // aunque no se pregunte
  duenioDeuda(_mDuenio);
  ritmoMeta();
}

window.editarMeta = function(id, tipo, escrito) {
  const m = (id && metas[id]) || { nombre: '', monto: 0, ya: 0, ...escrito };
  const para = m.para ? _mPara(m) : _mHoy() + 12, anio = Math.floor(para / 12), y = new Date().getFullYear();
  const op = (v, sel, txt) => `<option value="${v}"${v === sel ? ' selected' : ''}>${txt}</option>`;
  const anios = [...new Set([anio, 0, 1, 2, 3, 4, 5].map((n, i) => i ? y + n : n))].sort();
  _mEdit = id || '';
  const cuando = lbl => `<div class="campo"><label for="meMes">${lbl}</label><div class="meta-cuando">
        <select id="meMes" class="modal-text-input" onchange="ritmoMeta()">${MONTHS.map((x, i) => op(i, para % 12, x)).join('')}</select>
        <select id="meAnio" class="modal-text-input" aria-label="Año" onchange="ritmoMeta()">${anios.map(a => op(a, anio, a)).join('')}</select></div></div>`;
  if (tipo === 'deuda' || _mEsDeuda(m)) { _mEditarDeuda(id, m, cuando); return; }
  _mAbrir(id ? 'Editar meta' : 'Nueva meta', (id ? '' : _mSegTipo('')) + `<div class="campo"><label for="meNombre">${_mTx('¿Para qué quieres guardar?', '¿Para qué quieren guardar?')}</label>
      <input type="text" id="meNombre" class="modal-text-input" maxlength="40" autocomplete="off" placeholder="Ej: paseo de mitad de año" value="${escHtml(m.nombre)}"/></div>`
    + _mCampoMonto('meMonto', _mTx('¿Cuánto necesitas?', '¿Cuánto necesitan?'), m.monto, '', 'ritmoMeta()')
    + cuando('¿Para cuándo?')
    + _mCampoMonto('meYa', _mTx('¿Ya tienes algo guardado?', '¿Ya tienen algo guardado?'), m.ya, ' ', 'ritmoMeta()')
    + `<div class="meta-imp"><span><b id="meImpLbl">Es para imprevistos</b><span class="ayuda">Va al Fondo Emergencia. Si ${_mTx('la usas, la vuelves', 'la usan, la vuelven')} a llenar.</span></span>
        <div class="segmento" role="group" aria-labelledby="meImpLbl"><button type="button" id="meImpSi" onclick="imprevistosMeta(true)">Sí</button><button type="button" id="meImpNo" onclick="imprevistosMeta(false)">No</button></div></div>
      <p class="ayuda" id="meRitmo" aria-live="polite"></p>`,
    _mGuardarMeta, id ? _mBorrarMeta : null);
  _mPonerImp(!!m.imprevistos);
  ritmoMeta();
  if (!id && !escrito) document.getElementById('meNombre').focus();
};

function _mPonerImp(si) {
  _mImp = si;
  [['meImpSi', si], ['meImpNo', !si]].forEach(([id, on]) => {
    document.getElementById(id).classList.toggle('sel', on);
    document.getElementById(id).setAttribute('aria-pressed', on);
  });
  document.getElementById('meYaAy').textContent = 'Opcional. No cuenta como ahorro de este mes.'
    + (si ? ` Si ya ${_mTx('tienes plata en el Fondo Emergencia, escríbela', 'tienen plata en el Fondo Emergencia, escríbanla')} aquí.` : '');
}

window.imprevistosMeta = function(si) {
  const nombre = document.getElementById('meNombre');
  if (si && !nombre.value.trim()) { nombre.value = 'Colchón para imprevistos'; errorCampo('meNombre', ''); }
  _mPonerImp(si);
  ritmoMeta();
};

const _mLeer = () => {
  const x = { nombre: document.getElementById('meNombre').value.trim(), monto: _mMonto('meMonto'),
    para: document.getElementById('meAnio').value + '-' + String(+document.getElementById('meMes').value + 1).padStart(2, '0') };
  return document.getElementById('meClase') ? { ...x, tipo: 'deuda', clase: _mClase, duenio: _mDuenio || null } : { ...x, ya: _mMonto('meYa'), imprevistos: _mImp || null };
};

window.ritmoMeta = function() {
  const x = { ...metas[_mEdit], ..._mLeer() }, falta = _mFalta(x), meses = _mPara(x) - _mHoy();
  document.getElementById('meRitmo').textContent = !x.monto || !falta ? ''
    : meses <= 0 ? `Elige un mes más adelante para saber cuánto ${_mEsDeuda(x) ? 'pagar' : 'guardar'} al mes.`
    : `Son ${fmt(_mAlMes(falta, _mPara(x)))} al mes, durante ${meses} ${meses === 1 ? 'mes' : 'meses'}${_mEsDeuda(x) ? ', sin contar intereses' : ''}.`;
};

function _mGuardarMeta() {
  const x = _mLeer();
  if (hayErrores([
    ['meNombre', !x.nombre && (_mEsDeuda(x) ? 'Escribe cuál es.' : 'Escribe para qué es.')],
    ...(_mEsDeuda(x) ? [['meClase', !x.clase && 'Elige qué es.']] : []),
    ['meMonto', !x.monto && `Escribe cuánto ${_mEsDeuda(x) ? _mTx('debes', 'deben') : _mTx('necesitas', 'necesitan')}.`]
  ])) return;
  const id = _mEdit || db.ref(metasKey()).push().key, cambios = {};
  if (_mEdit) Object.keys(x).forEach(c => { cambios[`metas/${id}/${c}`] = x[c]; }); // campo por campo: no pisa lo que la otra persona guarde
  else cambios['metas/' + id] = { ...x, por: miUid(), en: Date.now() };
  cerrarMeta();
  toast(navigator.onLine ? (_mEsDeuda(x) ? '✓ Deuda guardada' : '✓ Meta guardada') : GUARDADO_SIN_CONEXION);
  if (_mEsDeuda(x) && !getPerfilFlags().tieneDeudas) { // en la misma escritura
    cambios['perfil/tieneDeudas'] = true;
    _mPrenderDeudas();
  }
  escribirMetas(cambios);
  _mVer(id);
}

// Al borrar una deuda, cada pago se queda con su dueño: si no, uno personal pasaría a contar como del hogar (DA-51)
function _mSinDeuda(id, m) {
  const cambios = { ['metas/' + id]: null };
  Object.entries(m.aportes || {}).forEach(([gid, a]) => { if (a.fecha) cambios[`${_mDia(a.fecha)}/${gid}/duenio`] = m.duenio || null; });
  return cambios;
}

// Como los gastos (DA-41, D10): sin confirmar, con Deshacer; sin conexión no se borra.
// Lo guardado no se borra: sigue siendo ahorro de esos meses.
async function _mBorrarMeta() {
  const id = _mEdit, datos = metas[id];
  if (!datos) { cerrarMeta(); return; }
  const ok = await guardarEnVentana('metaModal', document.getElementById('meBorrar'), 'Borrando…',
    () => _mEsDeuda(datos) ? db.ref(hogarKey()).update(_mSinDeuda(id, datos)) : db.ref(metasKey() + '/' + id).remove(), 'No se pudo borrar.');
  if (!ok) return;
  if (_mEdit === id) cerrarMeta();
  toast(_mEsDeuda(datos) ? '✓ Deuda borrada' : '✓ Meta borrada', () => escribirMetas({ ['metas/' + id]: datos }));
}

// ── LA LÍNEA EN CÓMO VAMOS (DA-52) ────────────────────────────────────────────────────
// Solo en el mes en curso: las metas dicen cómo van hoy, no cómo iban
function pintarLineaMetas() {
  const el = document.getElementById('rMetas'), vivas = Object.values(metas).filter(m => m.nombre && m.para && m.en && !_mCumplida(m));
  const ahorro = vivas.filter(m => !_mEsDeuda(m)), deudas = vivas.filter(_mEsDeuda), suma = (xs, g) => xs.reduce((s, m) => s + g(m), 0);
  const ver = vivas.length && curY * 12 + curM === _mHoy(), partes = [];
  if (ahorro.length === 1) partes.push(`<b>${escHtml(ahorro[0].nombre)}:</b> ${_mTx('llevas', 'llevan')} ${Math.min(100, Math.floor(_mLleva(ahorro[0]) / ahorro[0].monto * 100))}&nbsp;%`);
  if (ahorro.length > 1) partes.push(`<b>${ahorro.length} metas:</b> ${_mTx('llevas', 'llevan')} ${fmt(suma(ahorro, m => Math.min(m.monto, _mLleva(m))))} de ${fmt(suma(ahorro, m => m.monto))}`);
  if (deudas.length) partes.push(`<b>${deudas.length > 1 ? 'Deudas' : escHtml(deudas[0].nombre)}:</b> ${_mTx('debes', 'deben')} ${fmt(suma(deudas, _mDebe))}`);
  el.classList.toggle('oculto', !ver);
  document.getElementById('rMetasTxt').innerHTML = partes.map(p => `<span class="meta-parte">${p}</span>`).join('');
}
window.verMetas = function() { go('d'); irHoy('t'); };
