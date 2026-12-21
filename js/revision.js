// js/revision.js
// Responsabilidad: revisión del presupuesto al empezar el año (DA-45): la franja de enero, las cuatro
// pantallas y el guardado. Mockup aprobado: docs/mockups/revision-anio.html.
// Depende de: utils.js, firebase-paths.js, finanzas.js (presupuestoHeredado, calcPresupuestoBase,
// filtrarCategoriasPorPerfil), ui.js (toast, renderConfigHogarAcciones).
// No usa D ni curM: siempre trabaja sobre enero, aunque la persona esté mirando otro mes.

let _rev = null;        // la revisión abierta
let _revAnio = null;    // el año que se puede revisar; null = no hay invitación

const _revTx = (uno, varios) => ((window.HOGAR.meta || {}).tipoHogar === 'soltero' ? uno : varios);
const _revNum = v => parseInt(String(v).replace(/[^0-9]/g, ''), 10) || 0;
const _revMensuales = cat => planItems(cat).filter(r => !(r.months && r.months.length));
const _revPlan = cat => _revMensuales(cat).reduce((s, r) => s + calcPresupuestoBase(r, 0), 0);
const _revTieneBudget = d => !!(d && d.categories && d.categories.some(c => (c.items || []).some(r => r.budget > 0)));
const _revClave = () => `revision_despues_${window.HOGAR.codigoHogar}_${_revAnio}`;

// ── INVITACIÓN ────────────────────────────────────────────────────────────────
// Solo en enero y solo si el hogar traía presupuesto del año anterior. «?revision» en la dirección la
// abre antes, para validarla en un hogar de prueba; guardar ahí sí escribe enero del año siguiente.

async function verificarRevisionAnio() {
  const hoy = new Date();
  const prueba = new URLSearchParams(location.search).has('revision');
  if (hoy.getMonth() !== 0 && !prueba) return;
  const anio = hoy.getMonth() === 0 ? hoy.getFullYear() : hoy.getFullYear() + 1;
  const snap = await db.ref(`hogares/${window.HOGAR.codigoHogar}/pl/${anio - 1}`).once('value');
  let trae = false;
  snap.forEach(mes => { if (_revTieneBudget(mes.val())) trae = true; });
  if (!trae) return;
  _revAnio = anio;
  renderFranjaRevision();
  if (curTab === 'c') renderConfigHogarAcciones();
}

function renderFranjaRevision() {
  const el = document.getElementById('revisionAnio');
  if (!el) return;
  const hecha = ((window.HOGAR.meta || {}).revision || {})[_revAnio];
  let luego = 0;
  try { luego = Number(localStorage.getItem(_revClave())) || 0; } catch(e) { /* sin almacenamiento: se vuelve a invitar */ }
  const ver = _revAnio && !hecha && Date.now() >= luego;
  el.classList.toggle('oculto', !ver);
  el.innerHTML = !ver ? '' : `
  <div class="aviso franja bien">
    <div class="aviso-tit">Empieza ${_revAnio}</div>
    <div>${_revTx('Tu presupuesto sigue igual que en diciembre. ¿Lo revisas?', 'Su presupuesto sigue igual que en diciembre. ¿Lo revisan juntos?')}</div>
    <div class="aviso-botones">
      <button class="btn btn-primario chico" onclick="abrirRevisionAnio()">Revisarlo →</button>
      <button class="btn btn-texto chico" onclick="revDespues()">Después</button>
    </div>
  </div>`;
}

// «Después» la guarda una semana, en este teléfono
window.revDespues = function() {
  try { localStorage.setItem(_revClave(), String(Date.now() + 7 * 24 * 60 * 60 * 1000)); } catch(e) { /* vuelve al abrir la app */ }
  document.getElementById('revisionAnio').classList.add('oculto');
};

// ── DATOS ─────────────────────────────────────────────────────────────────────

// Enero del año que empieza: el guardado si ya tiene presupuesto; si no, el heredado de diciembre.
async function _revCargarEnero() {
  const snap = await db.ref(dKey(_revAnio, 0)).once('value');
  const enero = snap.val();
  if (_revTieneBudget(enero)) return enero;
  const T = await presupuestoHeredado(_revAnio, 0);
  // Los adicionales de meses pasados se heredan en $0; los de enero ya declarados se conservan
  T.income = T.income.filter(r => !r.extra).concat(((enero && enero.income) || []).filter(r => r.extra && r.value));
  return T;
}

// Lo registrado en el año que terminó: { meses, cats: { categoría: { ítem: total } } }
async function _revCargarGastos() {
  const snap = await db.ref(`hogares/${window.HOGAR.codigoHogar}/daily/${_revAnio - 1}`).once('value');
  const cats = {};
  let meses = 0;
  snap.forEach(mes => {
    let hay = false;
    mes.forEach(dia => { dia.forEach(g => {
      const v = g.val();
      if (!v || !v.amount || !v.category) return;
      hay = true;
      const n = v.category.replace(/^[^\p{L}]+/u, '');
      const cat = cats[CAT_RENAMES[n] || n] = cats[CAT_RENAMES[n] || n] || {};
      const item = ITEM_RENAMES[v.item] || v.item || 'Otros';
      cat[item] = (cat[item] || 0) + v.amount;
    }); });
    if (hay) meses++;
  });
  return { meses, cats };
}

// Promedio al mes de una categoría, o null si no hay con qué comparar. Los gastos fijos no se registran
// día a día: los que no tienen registros cuentan como se planearon. Lo de una vez al año va aparte.
function _revGasto(cat, gastos) {
  const reg = gastos.cats[cat.name];
  if (!reg || !gastos.meses) return null;
  const anuales = planItems(cat).filter(r => r.months && r.months.length).map(r => r.label);
  const items = Object.keys(reg).filter(l => !anuales.includes(l));
  if (!items.length) return null;
  const registrado = items.reduce((s, l) => s + reg[l], 0) / gastos.meses;
  const fijos = _revMensuales(cat).filter(r => r.fixed && !reg[r.label]).reduce((s, r) => s + calcPresupuestoBase(r, 0), 0);
  return { total: Math.round(registrado + fijos), fijos };
}

// ── ABRIR ─────────────────────────────────────────────────────────────────────

window.abrirRevisionAnio = async function() {
  const velo = document.getElementById('revisionModal');
  velo.classList.remove('oculto');
  document.getElementById('revInner').innerHTML = `
  <div class="ventana-pagina"><div class="ventana-cuerpo centrado"><p class="onb-sub">Cargando...</p></div>
    <div class="pie recorrido"><button class="btn btn-texto" onclick="cerrarRevisionAnio()">Cancelar</button></div></div>`;
  try {
    const [T, gastos] = await Promise.all([_revCargarEnero(), _revCargarGastos()]);
    const prev = await db.ref(`hogares/${window.HOGAR.codigoHogar}/pl/${_revAnio - 1}`).once('value');
    const visibles = filtrarCategoriasPorPerfil(T.categories || []);
    const ahorro = visibles.find(c => c.name.includes('Ahorro'));
    const realAhorro = ahorro && _revGasto(ahorro, gastos);
    // Lo de una vez al año puede estar guardado en otro mes del año anterior (DA-18): vale el mayor
    const mayor = (cat, label) => {
      let m = 0;
      prev.forEach(s => { ((s.val() || {}).categories || []).forEach(c => { if (c.name === cat) (c.items || []).forEach(r => { if (r.label === label) m = Math.max(m, r.budget || 0); }); }); });
      return m;
    };
    _rev = {
      paso: 1, abierto: false, guardando: false, error: '', meses: gastos.meses,
      // Los fijos con su dueño (DA-42): cada uno se nombra por la persona, no como principal o segundo
      ingresos: ingresosDelMes(T.income, null).fijos.map(f => ({ i: f.i, guardada: T.income[f.i].label, label: _revEtiquetaIngreso(f), orig: f.value, val: f.value, fixed: true })),
      cats: visibles.filter(c => c !== ahorro).map(c => {
        const plan = _revPlan(c), g = _revGasto(c, gastos);
        return { nom: c.name, plan, gasto: g && g.total, fijos: g && g.fijos, usar: g ? Math.ceil(g.total / 10000) * 10000 : 0, modo: 'igual', otro: plan, fija: plan > 0 && _revMensuales(c).every(r => r.fixed || !r.budget), reg: gastos.cats[c.name] || {} };
      }).filter(c => c.plan || c.gasto),
      anuales: visibles.reduce((l, c) => l.concat(planItems(c).filter(r => r.months && r.months.length).map(r => {
        const v = r.budget || mayor(c.name, r.label);
        return { cat: c.name, label: r.label, mes: r.months.map(m => MSHORT[m]).join(', '), val: v };
      })), []).filter(a => a.val),
      ahorro: { hay: !!ahorro, orig: ahorro ? _revPlan(ahorro) : 0, val: ahorro ? _revPlan(ahorro) : 0, real: realAhorro ? realAhorro.total : null }
    };
    const arriba = _rev.cats.filter(_revArriba);
    _rev.abierto = !arriba.length; // sin nada que conversar, la lista va abierta
    _rev.pasos = _rev.anuales.length ? ['ingresos', 'gastos', 'anual', 'ahorro'] : ['ingresos', 'gastos', 'ahorro'];
    _revPinta();
  } catch(e) {
    console.error('abrirRevisionAnio:', e);
    document.querySelector('#revInner .onb-sub').textContent = 'No pudimos traer el presupuesto. Revisa tu conexión e intenta de nuevo.';
  }
};

window.cerrarRevisionAnio = function() {
  document.getElementById('revisionModal').classList.add('oculto');
  _rev = null;
};

// ── PANTALLAS ─────────────────────────────────────────────────────────────────

const _revArriba = c => c.gasto !== null && c.gasto > c.plan && c.usar !== c.plan;
const _revValor  = c => c.modo === 'igual' ? c.plan : c.modo === 'usar' ? c.usar : c.otro;
const _revTotal  = () => _rev.cats.reduce((s, c) => s + _revValor(c), 0);
const _revCaja   = (val, on) => `<div class="campo-caja"><span class="pre">$</span><input type="text" inputmode="decimal" value="${val || ''}" placeholder="0" oninput="${on}"/></div>`;
const _revCab    = (ico, tit, sub) => `<div class="onb-emoji">${ico}</div><h2 class="onb-title">${tit}</h2><p class="onb-sub">${sub}</p>`;

function _revTarjeta(c) {
  const i = _rev.cats.indexOf(c);
  const plan = c.plan ? `Planeado ${fmt(c.plan)} al mes.` : '';
  let linea;
  if (c.gasto === null) linea = `${plan} ${c.fija ? 'Es fijo: no se registra día a día.' : 'Sin gastos registrados para comparar.'}`;
  else {
    const dif = !c.plan ? _revTx('No lo habías planeado.', 'No lo habían planeado.')
      : c.gasto > c.plan ? `<b>${fmt(c.gasto - c.plan)} más</b> de lo planeado.` : '';
    linea = `${plan} ${_revTx('Gastaste', 'Gastaron')} en promedio ${fmt(c.gasto)}${c.plan ? '' : ' al mes'}${c.fijos ? ', contando lo fijo' : ''}. ${dif}`;
  }
  const b = (modo, txt) => `<button class="${c.modo === modo ? 'sel' : ''}" aria-pressed="${c.modo === modo}" onclick="revModo(${i},'${modo}')">${txt}</button>`;
  return `
  <div class="rev-cat">
    <div class="rev-cab"><span class="ico">${ICONS[c.nom] || '💸'}</span><span class="nom">${escHtml(c.nom)}</span><span class="num" id="revV${i}">${fmt(_revValor(c))}</span></div>
    <p class="rev-lin">${linea}</p>
    <div class="segmento">${b('igual', c.plan ? 'Igual' : 'Dejar en $0')}${c.gasto !== null && c.usar !== c.plan ? b('usar', 'Usar ' + fmt(c.usar)) : ''}${b('otro', 'Otro')}</div>
    ${c.modo === 'otro' ? _revCaja(c.otro, `revOtro(${i},this.value)`) : ''}
  </div>`;
}

function _revEtiquetaIngreso(f) {
  if (f.label !== 'Ingreso fijo') return f.label;
  if (esHogarSolo() || f.duenio === miUid()) return 'Tu ingreso fijo';
  if (f.duenio === 'pareja') return `Ingreso fijo de ${nombrePorAsignar(true)}`;
  return f.duenio ? `Ingreso fijo de ${nombreMiembro(f.duenio)}` : 'Ingreso fijo';
}

function _revCuenta() {
  const entra = _rev.ingresos.reduce((s, r) => s + r.val, 0);
  const queda = entra - _rev.ahorro.val - _revTotal();
  const menos = n => n ? '−' + fmt(n) : fmt(0);
  const fila = (a, b, cl) => `<div class="fila ${cl || ''}"><span>${a}</span><span class="num">${b}</span></div>`;
  return fila(_revTx('Ingresa', 'Ingresan'), fmt(entra))
    + fila(_revTx('Primero ahorras', 'Primero ahorran'), menos(_rev.ahorro.val), 'resta')
    + fila('Para gastar', fmt(entra - _rev.ahorro.val), 'subtotal')
    + fila('Se van', menos(_revTotal()), 'resta')
    + fila(_revTx('Te queda', 'Les queda'), fmt(queda), 'total' + (queda < 0 ? ' negativo' : ''));
}

function _revCuerpo(pantalla) {
  const antes = _revAnio - 1;
  if (pantalla === 'ingresos') return _revCab('📅', _revTx(`¿Con cuánto cuentas en ${_revAnio}?`, `¿Con cuánto cuentan en ${_revAnio}?`),
      _revTx('Cambia solo lo que sea distinto. Lo demás queda igual.', 'Cambien solo lo que sea distinto. Lo demás queda igual.'))
    + `<div class="campos">${_rev.ingresos.map((r, i) => `<div class="campo"><label>${escHtml(r.label)} <span class="ayuda">al mes</span></label>${_revCaja(r.val, `revIngreso(${i},this.value)`)}</div>`).join('')}</div>`;

  if (pantalla === 'gastos') {
    const arriba = _rev.cats.filter(_revArriba).sort((a, b) => (b.gasto - b.plan) - (a.gasto - a.plan));
    const resto  = _rev.cats.filter(c => !arriba.includes(c));
    const sub = arriba.length ? `Esto fue lo que más se salió de lo planeado en ${antes}.`
      : _rev.meses ? `En ${antes} ninguna categoría se salió de lo planeado.`
      : _revTx('Cambia solo lo que sea distinto.', 'Cambien solo lo que sea distinto.');
    return _revCab('🗣️', _revTx('¿Qué cambia este año?', '¿Qué cambian este año?'), sub)
      + (arriba.length ? `<div class="rev-lista">${arriba.map(_revTarjeta).join('')}</div>` : '')
      + (resto.length ? `<button class="rev-mas" aria-expanded="${_rev.abierto}" onclick="revAbrir()"><span>${arriba.length ? 'Lo demás sigue igual' : 'Todo sigue igual'} <small>${resto.length} ${resto.length === 1 ? 'categoría' : 'categorías'}</small></span><span class="chevron${_rev.abierto ? '' : ' cerrado'}"></span></button>` : '')
      + (_rev.abierto ? `<div class="rev-lista">${resto.map(_revTarjeta).join('')}</div>` : '')
      + `<div class="rev-suma"><span>Total al mes</span><span class="num" id="revSuma">${fmt(_revTotal())}</span></div>`
      + (_rev.meses ? `<p class="rev-nota">Lo gastado es ${_rev.meses === 1 ? 'lo del único mes' : `el promedio de los ${_rev.meses} meses`} en que ${_revTx('registraste', 'registraron')} gastos.</p>` : '');
  }

  if (pantalla === 'anual') return _revCab('🗓️', 'Lo que llega una vez al año', `Los valores de ${antes}. ${_revTx('Cambia los que ya sepas.', 'Cambien los que ya sepan.')}`)
    + `<div class="campos">${_rev.anuales.map((a, i) => `<div class="campo"><label>${escHtml(a.label)} <span class="insignia bien">${a.mes}</span></label>${_revCaja(a.val, `revAnual(${i},this.value)`)}</div>`).join('')}</div>`;

  const a = _rev.ahorro;
  const sub = a.real !== null && a.orig ? `En ${antes}, ${_revTx('ahorraste', 'ahorraron')} ${fmt(a.real)} al mes de ${fmt(a.orig)}.`
    : a.orig ? `En ${antes}, ${_revTx('planeaste', 'planearon')} ahorrar ${fmt(a.orig)} al mes.`
    : 'Aunque sea con poco, sirve para crear el hábito.';
  const anual = _rev.anuales.reduce((s, x) => s + x.val, 0);
  return _revCab('🐷', _revTx('¿Cuánto quieres ahorrar?', '¿Cuánto quieren ahorrar?'), sub)
    + (a.hay ? `<div class="campo"><label>Ahorro <span class="ayuda">al mes</span></label>${_revCaja(a.val, 'revAhorro(this.value)')}</div>` : '')
    + `<div class="cuenta" id="revCuenta">${_revCuenta()}</div>`
    + (anual ? `<p class="rev-nota">Aparte, una vez al año: ${fmt(anual)}.</p>` : '');
}

function _revPinta() {
  const inner = document.getElementById('revInner');
  const prev = inner.querySelector('.ventana-cuerpo');
  const y = prev && inner.dataset.paso === String(_rev.paso) ? prev.scrollTop : 0;
  const n = _rev.paso, total = _rev.pasos.length, ultima = n === total;
  inner.innerHTML = `
  <div class="ventana-pagina">
    <div class="progreso"><div class="barra"><div class="barra-relleno" style="width:${Math.round(n / total * 100)}%"></div></div><span class="n-de-m">${n} de ${total}</span></div>
    <div class="ventana-cuerpo">${_revCuerpo(_rev.pasos[n - 1])}</div>
    ${_rev.error ? avisoError(_rev.error) : ''}
    <div class="pie recorrido">
      <button class="btn btn-texto" onclick="${n === 1 ? 'cerrarRevisionAnio()' : `revIr(${n - 1})`}" ${_rev.guardando ? 'disabled' : ''}>${n === 1 ? 'Cancelar' : '← Volver'}</button>
      <button class="btn btn-primario" onclick="${ultima ? 'guardarRevisionAnio()' : `revIr(${n + 1})`}" ${_rev.guardando ? 'disabled' : ''}>${!ultima ? 'Continuar →' : _rev.guardando ? 'Guardando…' : `Guardar ${_revAnio}`}</button>
    </div>
  </div>`;
  inner.dataset.paso = n;
  inner.querySelector('.ventana-cuerpo').scrollTop = y;
}

// ── HANDLERS ──────────────────────────────────────────────────────────────────

window.revIr      = function(n) { _rev.paso = n; _rev.error = ''; _revPinta(); };
window.revAbrir   = function() { _rev.abierto = !_rev.abierto; _revPinta(); };
window.revModo    = function(i, modo) { _rev.cats[i].modo = modo; _revPinta(); };
window.revIngreso = function(i, v) { _rev.ingresos[i].val = _revNum(v); };
window.revAnual   = function(i, v) { _rev.anuales[i].val = _revNum(v); };
window.revAhorro  = function(v) { _rev.ahorro.val = _revNum(v); document.getElementById('revCuenta').innerHTML = _revCuenta(); };
// Mientras se escribe no se repinta la pantalla, para no cerrar el teclado
window.revOtro = function(i, v) {
  _rev.cats[i].otro = _revNum(v);
  document.getElementById('revV' + i).textContent = fmt(_rev.cats[i].otro);
  document.getElementById('revSuma').textContent = fmt(_revTotal());
};

// ── GUARDAR ───────────────────────────────────────────────────────────────────

// Reparte el total nuevo de una categoría entre sus ítems en la proporción que tenían (D-R4), de a miles;
// la diferencia va al ítem mensual más grande, para que la suma dé lo escrito. Si la categoría estaba en
// $0, va completo al ítem donde más se gastó.
function _revRepartir(cat, total, reg) {
  const items = _revMensuales(cat);
  if (!items.length) return;
  const suma = _revPlan(cat);
  if (!suma) {
    const destino = items.slice().sort((a, b) => ((reg || {})[b.label] || 0) - ((reg || {})[a.label] || 0))[0];
    destino.budget = total;
    if (destino.frecuencia) destino.frecuencia = 'mensual';
    return;
  }
  items.forEach(r => { r.budget = Math.round((r.budget || 0) * total / suma / 1000) * 1000; });
  const mayor = items.filter(r => (r.frecuencia || 'mensual') === 'mensual').sort((a, b) => (b.budget || 0) - (a.budget || 0))[0];
  if (mayor) mayor.budget = Math.max(0, (mayor.budget || 0) + total - _revPlan(cat));
}

window.guardarRevisionAnio = async function() {
  if (_rev.guardando) return;
  _rev.guardando = true; _rev.error = '';
  _revPinta();
  try {
    await conLimite(_revEscribir);
  } catch(e) {
    console.error('guardarRevisionAnio:', e);
    if (!_rev) return;
    _rev.guardando = false;
    _rev.error = 'No se pudo guardar.';
    _revPinta();
    return;
  }
  cerrarRevisionAnio();
  renderFranjaRevision();
  toast(`✓ Presupuesto de ${_revAnio} guardado`);
  if (curTab === 'c') go('c');
};

// Se vuelve a leer enero y encima se escribe solo lo que cambió: si el otro miembro editó algo
// mientras tanto, no se pierde.
async function _revEscribir() {
  const T = await _revCargarEnero();
  _rev.ingresos.filter(r => r.val !== r.orig).forEach(r => {
    const fila = T.income[r.i] && T.income[r.i].label === r.guardada ? T.income[r.i] : T.income.find(x => x.label === r.guardada);
    if (fila) fila.value = r.val;
  });
  // filtrarCategoriasPorPerfil copia las categorías pero no los ítems: escribir en ellos escribe en T
  const visibles = filtrarCategoriasPorPerfil(T.categories);
  const buscar = nom => visibles.find(c => c.name === nom);
  _rev.cats.filter(c => _revValor(c) !== c.plan).forEach(c => { const cat = buscar(c.nom); if (cat) _revRepartir(cat, _revValor(c), c.reg); });
  if (_rev.ahorro.hay && _rev.ahorro.val !== _rev.ahorro.orig) _revRepartir(visibles.find(c => c.name.includes('Ahorro')), _rev.ahorro.val);
  _rev.anuales.forEach(a => {
    const item = buscar(a.cat) && buscar(a.cat).items.find(r => r.label === a.label);
    if (item) item.budget = a.val;
  });
  const yo = { uid: window.UID, nombre: ((window.HOGAR.miembros || {})[window.UID] || {}).nombre || '', en: new Date().toISOString() };
  await db.ref(`hogares/${window.HOGAR.codigoHogar}`).update({
    [`pl/${_revAnio}/0`]: stripAutoItems(JSON.parse(JSON.stringify(T))),
    [`meta/revision/${_revAnio}`]: yo
  });
  window.HOGAR.meta.revision = Object.assign({}, window.HOGAR.meta.revision, { [_revAnio]: yo });
}
