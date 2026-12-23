// js/revision.js
// Responsabilidad: revisión del presupuesto al empezar el año (DA-45): la franja de enero, las
// pantallas (ingresos, ahorro, gastos con las deudas, una vez al año y el reto del año), el guardado y el cierre, que invita a crear la meta del año.
// Depende de: utils.js, firebase-paths.js, finanzas.js (presupuestoHeredado, calcPresupuestoBase,
// filtrarCategoriasPorPerfil, avisoDeudas), presupuesto.js (la barra del ahorro), reto.js (_mesReto),
// metas.js (metas, editarMeta, verMetas y sus cuentas, para el cierre), ui.js (renderConfigHogarAcciones).
// No usa D ni curM: siempre trabaja sobre enero, aunque la persona esté mirando otro mes.

let _rev = null;        // la revisión abierta
let _revAnio = null;    // el año que se puede revisar; null = no hay invitación

const _revTx = (uno, varios) => ((window.HOGAR.meta || {}).tipoHogar === 'soltero' ? uno : varios);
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
  if (cfgAbierta) renderConfigHogarAcciones();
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

// De cada $100 que entraron en los últimos seis meses cerrados, cuántos quedaron anotados, contando el ahorro.
// null si no hay ingresos o gastos con que saberlo.
const REV_ANOTADO = 70;
async function _revAnotado() {
  const hoy = new Date(), fin = hoy.getFullYear() * 12 + hoy.getMonth() - 1, leer = lectorUnico();
  const ms = (await Promise.all([5, 4, 3, 2, 1, 0].map(i => _mesReto(Math.floor((fin - i) / 12), (fin - i) % 12, leer)))).filter(r => r.hay && r.inc > 0);
  if (!ms.length) return null;
  const suma = f => ms.reduce((s, r) => s + f(r), 0);
  return { pct: Math.min(100, Math.round(suma(r => r.gastos + r.ahorro.act) / suma(r => r.inc) * 100)), de: MONTHS[ms[0].m].toLowerCase(), a: MONTHS[ms[ms.length - 1].m].toLowerCase(), n: ms.length };
}

// ── ABRIR ─────────────────────────────────────────────────────────────────────

window.abrirRevisionAnio = async function() {
  const velo = document.getElementById('revisionModal');
  velo.classList.remove('oculto');
  document.getElementById('revInner').innerHTML = `
  <div class="ventana-pagina"><div class="ventana-cuerpo centrado"><p class="onb-sub">Cargando...</p></div>
    <div class="pie recorrido"><button class="btn btn-texto" onclick="cerrarRevisionAnio()">Cancelar</button></div></div>`;
  try {
    const [T, gastos, anotado] = await Promise.all([_revCargarEnero(), _revCargarGastos(), _revAnotado()]);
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
      ingresos: ingresosDelMes(T.income, null).fijos.map(f => ({ i: f.i, guardada: T.income[f.i].label, label: _revEtiquetaIngreso(f), duenio: f.duenio, orig: f.value, val: f.value, fixed: true })),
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
    // Deudas que ya tienen monto van en la lista, como cualquier categoría; si no, con su interruptor (DA-44)
    const prendida = getPerfilFlags().tieneDeudas;
    _rev.deudas = { enLista: _rev.cats.some(c => c.nom === 'Deudas'), on: prendida, orig: prendida, val: 0 };
    // Con poco anotado, los demás retos se miden a ciegas: se sugiere empezar por ahí
    const actual = (window.HOGAR.meta || {}).reto || null;
    _rev.anotado = anotado;
    _rev.sugerido = anotado && anotado.pct < REV_ANOTADO ? 'invisible' : null;
    _rev.retoAntes = retoOpciones((window.HOGAR.meta || {}).tipoHogar).some(o => o.id === actual) ? actual : null;
    _rev.reto = _rev.sugerido || _rev.retoAntes;
    const arriba = _rev.cats.filter(_revArriba);
    _rev.abierto = !arriba.length; // sin nada que conversar, la lista va abierta
    _rev.pasos = ['ingresos', 'ahorro', 'gastos', 'anual', 'reto'].filter(x => (x !== 'anual' || _rev.anuales.length) && (x !== 'ahorro' || _rev.ahorro.hay));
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
const _revCuotas = () => !_rev.deudas.enLista && _rev.deudas.on ? _rev.deudas.val : 0;
const _revTotal  = () => _rev.cats.reduce((s, c) => s + _revValor(c), 0) + _revCuotas();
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

// Lo que va quedando en las pantallas, con forma de presupuesto: lo de cada mes, sin lo de una vez al año
function _revPresupuesto() {
  const cat = (name, budget) => ({ name, items: [{ label: name, budget }] });
  return {
    income: _rev.ingresos.map(r => ({ label: r.guardada, value: r.val, fixed: true, duenio: r.duenio })),
    categories: _rev.cats.map(c => cat(c.nom, _revValor(c))).concat(cat('Ahorro', _rev.ahorro.val), _revCuotas() ? cat('Deudas', _revCuotas()) : [])
  };
}

// La cuenta del mes y, si aplica, el aviso de las cuotas
function _revCuenta() {
  const P = _revPresupuesto(), ing = ingresosDelMes(P.income, null), uno = _revTx(true, false);
  return `<div class="cuenta">${filasCuenta({ inc: ing.total, ahorro: _rev.ahorro.val, gastos: _revTotal(), uno })}</div>${avisoDeudas(P.categories, ing, 0, uno)}`;
}
const _revPintarCuenta = () => { document.getElementById('revCuenta').innerHTML = _revCuenta(); };

function _revFilaDeudas() {
  const d = _rev.deudas;
  if (d.enLista) return '';
  return `<div class="interruptor">
    <div class="int-cabeza" onclick="revDeudas()">
      <div class="int-datos"><span class="ico">💳</span><div><div class="nom">Deudas</div><div class="des">Tarjetas, créditos, libranzas</div></div></div>
      <div class="int-sw${d.on ? ' on' : ''}"></div>
    </div>${d.on ? `<div class="int-monto"><div class="campo"><label>Cuotas al mes <span class="ayuda">sin la hipoteca ni el carro</span></label>${_revCaja(d.val, 'revCuotas(this.value)')}</div></div>` : ''}
  </div>`;
}

function _revReto() {
  const tipo = (window.HOGAR.meta || {}).tipoHogar, a = _rev.anotado;
  const ops = retoOpciones(tipo).sort((x, y) => (y.id === _rev.sugerido) - (x.id === _rev.sugerido));
  const cuando = a && (a.n === 1 ? `En ${a.de}` : `De ${a.de} a ${a.a}`);
  const sigue  = _rev.retoAntes === 'invisible';
  const porque = _rev.retoAntes === 'justo' ? _revTx('sin eso no se ve por qué llegas justo', 'sin eso no se ve por qué llegan justos') : 'con todo anotado, lo demás se decide mejor';
  return _revCab('🎯', `El reto de ${_revAnio}`, `Uno solo, para cumplirlo mes a mes.${_rev.retoAntes ? ` En ${_revAnio - 1} fue «${retoTexto(_rev.retoAntes, tipo)}».` : ''}`)
    + (_rev.sugerido ? `<div class="aviso bien"><span>${cuando} ${a.pct === 1 ? 'quedó anotado' : 'quedaron anotados'} <b>$${a.pct} de cada $100</b> que entraron. ${_revTx('Te', 'Les')} conviene ${sigue ? 'seguir con' : 'empezar por'} <b>${retoTexto('invisible', tipo)}</b>: ${porque}.</span></div>` : '')
    + `<div class="opciones">${ops.map(o => `
      <button class="opcion${_rev.reto === o.id ? ' sel' : ''}" aria-pressed="${_rev.reto === o.id}" onclick="revReto('${o.id}')">
        <span class="ico">${o.icon}</span><span class="txt"><span class="tit">${o.label}</span><span class="des">Meta: ${RETOS[o.id].meta.charAt(0).toLowerCase() + RETOS[o.id].meta.slice(1)}</span></span>
      </button>`).join('')}</div>`;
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
      + _revFilaDeudas()
      + `<div id="revCuenta" class="rev-cuenta">${_revCuenta()}</div>`
      + (_rev.meses ? `<p class="rev-nota">Lo gastado es ${_rev.meses === 1 ? 'lo del único mes' : `el promedio de los ${_rev.meses} meses`} en que ${_revTx('registraste', 'registraron')} gastos.</p>` : '');
  }

  if (pantalla === 'anual') return _revCab('🗓️', 'Lo que llega una vez al año', `Los valores de ${antes}. ${_revTx('Cambia los que ya sepas.', 'Cambien los que ya sepan.')}`)
    + `<div class="campos">${_rev.anuales.map((a, i) => `<div class="campo"><label>${escHtml(a.label)} <span class="insignia bien">${a.mes}</span></label>${_revCaja(a.val, `revAnual(${i},this.value)`)}</div>`).join('')}</div>`;

  if (pantalla === 'reto') return _revReto();

  const a = _rev.ahorro;
  const sub = a.real !== null && a.orig ? `En ${antes}, ${_revTx('ahorraste', 'ahorraron')} ${fmt(a.real)} al mes de ${fmt(a.orig)}.`
    : a.orig ? `En ${antes}, ${_revTx('planeaste', 'planearon')} ahorrar ${fmt(a.orig)} al mes.`
    : 'Aunque sea con poco, sirve para crear el hábito.';
  return _revCab('🐷', _revTx('Primero, lo tuyo', 'Primero, lo de ustedes'), sub)
    + `<div class="campos"><div class="campo"><label for="revAho">Ahorro <span class="ayuda">al mes</span></label>${_revCaja(a.val, 'revAhorro(this.value)').replace('<input ', '<input id="revAho" ')}</div><div id="barraRevision"></div></div>`;
}

// La misma barra de Config y del onboarding (DA-43), sobre enero y lo que se lleva escrito
function _revAbrirBarra() {
  _barraA = {
    id: 'barraRevision', uno: _revTx(true, false), propuesto: null,
    leer: () => ({ pres: _revPresupuesto(), flags: { ...getPerfilFlags(), tieneDeudas: true }, mes: 0, adic: null }),
    actual: () => _rev.ahorro.val,
    poner: v => { _rev.ahorro.val = v; document.getElementById('revAho').value = v || ''; }
  };
  _pintarBarraAhorro();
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
      <button class="btn btn-primario" onclick="${ultima ? 'guardarRevisionAnio()' : `revIr(${n + 1})`}" ${_rev.guardando ? 'disabled' : ''}>${!ultima ? 'Continuar →' : _rev.guardando ? 'Guardando…' : `Empezar ${_revAnio}`}</button>
    </div>
  </div>`;
  inner.dataset.paso = n;
  if (_rev.pasos[n - 1] === 'ahorro') _revAbrirBarra();
  inner.querySelector('.ventana-cuerpo').scrollTop = y;
}

// ── HANDLERS ──────────────────────────────────────────────────────────────────

window.revIr      = function(n) { _rev.paso = n; _rev.error = ''; _revPinta(); };
window.revAbrir   = function() { _rev.abierto = !_rev.abierto; _revPinta(); };
window.revModo    = function(i, modo) { _rev.cats[i].modo = modo; _revPinta(); };
window.revIngreso = function(i, v) { _rev.ingresos[i].val = leerMonto(v); };
window.revAnual   = function(i, v) { _rev.anuales[i].val = leerMonto(v); };
window.revAhorro  = function(v) { _rev.ahorro.val = leerMonto(v); _pintarBarraAhorro(); };
window.revDeudas  = function() { _rev.deudas.on = !_rev.deudas.on; _revPinta(); };
window.revCuotas  = function(v) { _rev.deudas.val = leerMonto(v); _revPintarCuenta(); };
window.revReto    = function(id) { _rev.reto = id; _revPinta(); };
// Mientras se escribe no se repinta la pantalla, para no cerrar el teclado
window.revOtro = function(i, v) {
  _rev.cats[i].otro = leerMonto(v);
  document.getElementById('revV' + i).textContent = fmt(_rev.cats[i].otro);
  _revPintarCuenta();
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
  _revCerrarConMeta();
  renderFranjaRevision();
  renderAll();
  if (cfgAbierta) pintarConfig();
};

// ── EL CIERRE: LA META DEL AÑO ────────────────────────────────────────────────
// Ya quedó guardado: están juntos y acaban de decidir cuánto ahorrar. Es el momento de decir para qué

function _revCerrarConMeta() {
  const vivas = Object.values(metas).filter(m => m.nombre && m.para && m.en && !_mCumplida(m)), ahorro = vivas.filter(m => !_mEsDeuda(m));
  const cuotas = _revPresupuesto().categories.filter(c => c.name === 'Deudas').reduce((s, c) => s + c.items[0].budget, 0);
  const uno = _revTx(true, false), nombres = ahorro.map(m => `<b>${escHtml(m.nombre)}</b>`);
  const ya = !nombres.length ? '' : `<p class="onb-sub">Ya ${_revTx('tienes', 'tienen')} ${nombres.length > 2 ? `${nombres.length} metas en marcha` : nombres.join(' y ')}.</p>`;
  document.getElementById('revInner').innerHTML = `
  <div class="ventana-pagina">
    <div class="ventana-cuerpo centrado rev-cierre">
      ${_revCab('🎉', `Listo, ya ${_revTx('tienes', 'tienen')} presupuesto para ${_revAnio}`, `¿Y qué ${_revTx('quieres', 'quieren')} lograr este año? Un paseo, un arreglo de la casa, un colchón para imprevistos o salir de una deuda.`)}
      ${ya}${_revCierreDeudas(vivas.filter(_mEsDeuda), cuotas, uno)}
    </div>
    <div class="pie pregunta">
      <button class="btn btn-primario ancho" onclick="revCrearMeta()">${ahorro.length ? 'Crear otra meta' : 'Crear una meta'}</button>
      <button class="btn btn-texto" onclick="cerrarRevisionAnio()">Ahora no</button>
    </div>
  </div>`;
}

// Lo que piden al mes las deudas, frente a las cuotas que se acaban de poner
function _revCierreDeudas(deudas, cuotas, uno) {
  const pide = deudas.filter(m => _mFalta(m) && _mPara(m) > _mHoy()).reduce((s, m) => s + _mAlMes(_mFalta(m), _mPara(m)), 0);
  if (!pide) return '';
  const cuales = deudas.length > 1 ? (uno ? 'tus deudas' : 'sus deudas') : 'la deuda';
  if (cuotas >= pide) return `<div class="aviso bien"><span>💳 Las cuotas que ${uno ? 'pusiste' : 'pusieron'}, ${_mCifra(cuotas)} al mes, alcanzan para salir de ${cuales} a tiempo, sin contar intereses.</span></div>`;
  return `<div class="aviso atencion"><span>💳 Para salir de ${cuales} a tiempo hacen falta ${_mCifra(pide)} al mes, y ${cuotas ? `${uno ? 'pusiste' : 'pusieron'} ${_mCifra(cuotas)}` : `no ${uno ? 'pusiste' : 'pusieron'} cuotas`}. ${uno ? 'Puedes' : 'Pueden'} mover la fecha en Metas o cambiar las cuotas en ⚙️&nbsp;Configuración.</span></div>`;
}

window.revCrearMeta = function() {
  cerrarRevisionAnio();
  verMetas();
  editarMeta('', '', { para: _revAnio + '-12' }); // la meta del año: hasta diciembre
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
  const d = _rev.deudas;
  if (!d.enLista && d.on && d.val) {
    // Un mes heredado de antes de DA-44 no trae la categoría
    if (!T.categories.some(c => c.name === 'Deudas')) T.categories.push(defD().categories.find(c => c.name === 'Deudas'));
    _revRepartir(T.categories.find(c => c.name === 'Deudas'), d.val);
  }
  _rev.anuales.forEach(a => {
    const item = buscar(a.cat) && buscar(a.cat).items.find(r => r.label === a.label);
    if (item) item.budget = a.val;
  });
  const yo = { uid: window.UID, nombre: ((window.HOGAR.miembros || {})[window.UID] || {}).nombre || '', en: new Date().toISOString() };
  const cambiaReto = _rev.reto && _rev.reto !== (window.HOGAR.meta || {}).reto, retoPor = { uid: yo.uid, nombre: yo.nombre };
  await db.ref(`hogares/${window.HOGAR.codigoHogar}`).update({
    [`pl/${_revAnio}/0`]: stripAutoItems(JSON.parse(JSON.stringify(T))),
    [`meta/revision/${_revAnio}`]: yo,
    ...(cambiaReto ? { 'meta/reto': _rev.reto, 'meta/retoPor': retoPor } : {}),
    ...(d.on !== d.orig ? { 'perfil/tieneDeudas': d.on } : {})
  });
  if (cambiaReto) Object.assign(window.HOGAR.meta, { reto: _rev.reto, retoPor });
  if (d.on !== d.orig) window.HOGAR.perfil = Object.assign(window.HOGAR.perfil || {}, { tieneDeudas: d.on });
  window.HOGAR.meta.revision = Object.assign({}, window.HOGAR.meta.revision, { [_revAnio]: yo });
}
