// js/daily.js
// Responsabilidad: registro de gastos diarios — tab Hoy.
// Depende de: config.js (db), utils.js (DAILY_ITEMS, ICONS, fmt),
//             offline.js, firebase-paths.js,
//             finanzas.js (D, curY, curM, user, dailyTotals),
//             metas.js (metas, gastoYAporte, escribirMetas, anotarPago): un gasto con `meta` cambia también en su meta (DA-49, DA-50)
// v2.0 — selector usa DAILY_ITEMS (categoría + ítem detallado)
//        nota obligatoria cuando ítem = "Otros"

let dailyDate    = new Date();
let dailyUnsub   = null;
let dailyRefPath = '';
let dailyMes     = { clave: '', dias: {} }; // lo de dailyTotals, por día: { día: { categoría: gastado } }
let dailyCargado = ''; // ruta del día que ya llegó: una lectura que falla después no borra la lista

// ── SUBSCRIBE DÍA ─────────────────────────────────────────────────────────────

function subDaily() {
  updateDayLabel();
  populateCatSel();
  suscribirDia();
}

// Aparte de subDaily para que Reintentar no toque lo que esté a medio escribir en el formulario
window.suscribirDia = function() {
  if (dailyUnsub && dailyRefPath) {
    db.ref(dailyRefPath).off('value', dailyUnsub);
    dailyUnsub = null;
  }
  const path = dayKey(dailyDate);
  dailyRefPath = path;
  dailyCargado = '';
  loadDailyPath(path);
  dailyUnsub = db.ref(path).on('value', snap => {
    if (path !== dailyRefPath) return;
    renderDailyData(path, snap.val());
    syncDailyMonth();
  }, e => {
    console.error('subDaily:', e);
    loadDailyPath(path);
  });
};

let dailyItemsCache = [];

function renderDailyData(path, data) {
  if (path !== dailyRefPath) return;
  dailyCargado = path;
  const items = Object.keys(data || {}).map(id => ({ id, ...data[id] }));
  items.sort((a, b) => new Date(b.ts || 0) - new Date(a.ts || 0));
  dailyItemsCache = items;
  renderDailyList(items);
}

async function loadDailyPath(path) {
  try {
    const snap = await db.ref(path).once('value');
    renderDailyData(path, snap.val());
  } catch(e) {
    console.error('loadDailyPath:', e);
    if (path === dailyRefPath && dailyCargado !== path) renderDailyError();
  }
}

function renderDailyError() {
  const esHoy = dailyDate.toDateString() === new Date().toDateString();
  document.getElementById('dDayTotal').textContent = '—';
  document.getElementById('dList').innerHTML = `
    <div class="aviso alerta" role="alert">
      <span>No pudimos traer los gastos de ${esHoy ? 'hoy' : 'este día'}. Revisa tu conexión.</span>
      <div class="aviso-botones"><button class="btn btn-primario chico" onclick="suscribirDia()">Reintentar</button></div>
    </div>`;
}

window.refreshDaily = function() {
  if (dailyRefPath) loadDailyPath(dailyRefPath);
};

// ── NAVEGACIÓN DÍA ────────────────────────────────────────────────────────────

window.chDay = function(d) {
  dailyDate = new Date(dailyDate);
  dailyDate.setDate(dailyDate.getDate() + d);
  subDaily();
};

// ── SELECTOR CATEGORÍA + ÍTEM — DA-10 ────────────────────────────────────────
// Usa DAILY_ITEMS, NUNCA defD().categories

function populateCatSel() {
  const catSel = document.getElementById('dCat');
  if (!catSel) return;
  const prevCat = catSel.value;

  // Filtrar categorías según flags del perfil del hogar
  const cats = Object.keys(DAILY_ITEMS).filter(c => categoriaVisible(c)); // regla única, finanzas.js

  catSel.innerHTML = cats.map(c => `<option value="${c}">${c}</option>`).join('');
  if (prevCat && cats.includes(prevCat)) catSel.value = prevCat;
  populateItemSel();
}

function populateItemSel() {
  const catSel  = document.getElementById('dCat');
  const itemSel = document.getElementById('dItem');
  if (!catSel || !itemSel) return;

  const flags = (typeof getPerfilFlags === 'function') ? getPerfilFlags() : {};
  const ITEMS_VEHICULO = ['Cuota Crédito / Leasing','Combustible','Peajes','Parqueaderos','Mantenimiento Vehículo','SOAT','Seguro Vehículo','Impuestos Vehículo'];

  let items = DAILY_ITEMS[catSel.value] || [];

  // Si no tiene vehículo, filtrar ítems de vehículo en Transporte
  if (!flags.tieneVehiculo && catSel.value.includes('Transporte')) {
    items = items.filter(it => !ITEMS_VEHICULO.includes(it));
  }

  itemSel.innerHTML = items.map(it => `<option value="${it}">${it}</option>`).join('');
  updateNoteRequired();
  pintarDeudaGasto();
}

window.onDailyCatChange = function() {
  populateItemSel();
  updateNoteRequired();
};

// Al elegir Deudas (DA-50): ¿de cuál? La deuda ya dice el ítem y el nombre, así que esos dos campos sobran.
// Con una sola va elegida. deNuevo: se acaba de anotar un pago, se vuelve a preguntar.
// Se repinta cuando cambian las metas: si la deuda elegida ya no está, se pregunta otra vez y no se elige otra sola.
function pintarDeudaGasto(deNuevo) {
  const caja = document.getElementById('dDeudaCaja'), sel = document.getElementById('dDeuda');
  const vivas = !document.getElementById('dCat').value.includes('Deudas') ? []
    : Object.entries(metas).filter(([, m]) => _mEsDeuda(m) && m.nombre && m.en && !_mCumplida(m));
  if (!vivas.length && caja.classList.contains('oculto')) return;
  const antes = deNuevo || !sel.options.length ? null : sel.value;
  const sigue = antes === 'otra' || vivas.some(([id]) => id === antes);
  caja.classList.toggle('oculto', !vivas.length);
  sel.innerHTML = !vivas.length ? '' : (vivas.length > 1 || (antes !== null && !sigue) ? '<option value="">¿De cuál deuda?</option>' : '')
    + vivas.map(([id, m]) => `<option value="${id}">${escHtml(m.nombre)}</option>`).join('') + '<option value="otra">Otra deuda</option>';
  if (sigue) sel.value = antes;
  onDailyDeudaChange();
}

const _pagaDeuda = () => !document.getElementById('dDeudaCaja').classList.contains('oculto') && document.getElementById('dDeuda').value !== 'otra';

window.onDailyDeudaChange = function() {
  const m = metas[document.getElementById('dDeuda').value], usa = _pagaDeuda();
  document.getElementById('dItem').classList.toggle('oculto', usa);
  document.getElementById('dNote').classList.toggle('oculto', usa);
  updateNoteRequired();
  errorCampo('dDeuda', '');
  document.getElementById('dDeudaAy').textContent = !usa || !m ? '' : _pClave(dailyDate) < _mBanco(m).fecha
    ? `Es de antes del último dato del banco (${_mFecha(_mBanco(m).fecha)}): queda en Gastos y la deuda no cambia.` : _mAyudaPago(m);
};

window.onDailyItemChange = function() {
  updateNoteRequired();
};

// Nota obligatoria si ítem = "Otros"
function updateNoteRequired() {
  const itemSel  = document.getElementById('dItem');
  const noteEl   = document.getElementById('dNote');
  const hintEl   = document.getElementById('dNoteHint');
  if (!itemSel || !noteEl) return;
  errorCampo('dNote', '');
  const isOtros = itemSel.value === 'Otros' && !_pagaDeuda();
  noteEl.placeholder = isOtros ? '¿Qué fue? (obligatorio)' : 'Nota (opcional)';
  if (hintEl) {
    hintEl.classList.toggle('oculto', !isOtros);
  }
}

const NOTA_OBLIGATORIA = 'Agrega una nota para poder analizarlo después';
const GUARDADO_SIN_CONEXION = '✓ Guardado. Se sube cuando haya conexión.';

// ── SUBMIT GASTO ──────────────────────────────────────────────────────────────

window.submitDaily = async function() {
  const amt     = leerMonto(document.getElementById('dAmt').value);
  const catSel  = document.getElementById('dCat');
  const itemSel = document.getElementById('dItem');
  const noteEl  = document.getElementById('dNote');
  const note    = noteEl ? noteEl.value.trim() : '';

  const cat      = catSel.value;
  const itemName = itemSel ? itemSel.value : cat;

  if (_pagaDeuda()) {
    const deuda = document.getElementById('dDeuda').value;
    if (hayErrores([['dAmt', !amt && 'Escribe cuánto fue el pago.'], ['dDeuda', !deuda && 'Elige de cuál deuda es.']])) return;
    document.getElementById('dAmt').value = '';
    noteEl.value = ''; // está oculta: lo que tuviera no puede salir en el próximo gasto
    anotarPago(deuda, metas[deuda], amt, _pClave(dailyDate));
    pintarDeudaGasto(true);
    return;
  }

  if (hayErrores([
    ['dAmt',  !amt && 'Escribe cuánto fue el gasto.'],
    ['dCat',  !cat && 'Elige en qué categoría va.'],
    ['dNote', itemName === 'Otros' && !note && NOTA_OBLIGATORIA]
  ])) return;

  const entry = {
    amount:   amt,
    category: cat,
    item:     itemName,
    note:     note || '',
    who:      user,
    ts:       new Date().toISOString()
  };

  // Limpiar formulario
  document.getElementById('dAmt').value = '';
  if (noteEl) noteEl.value = '';
  updateNoteRequired();

  // UI optimista
  const list = document.getElementById('dList');
  if (list) {
    // Extraer nombre sin emoji para buscar en ICONS
    const catName = cat.replace(/^\S+\s/, '');
    const icon    = ICONS[catName] || '💸';
    const time    = new Date().toLocaleTimeString('es-CO', { hour:'2-digit', minute:'2-digit' });
    const div     = document.createElement('div');
    div.className = 'ditem pending';
    div.innerHTML = `
      <div class="ditem-icon">${icon}</div>
      <div class="ditem-info">
        <div class="ditem-note">${note || itemName}</div>
        <div class="ditem-cat">${cat} · ${user} · ${time}</div>
      </div>
      <div class="ditem-amt">${fmt(amt)}</div>`;
    list.insertBefore(div, list.firstChild);
    const tot = document.getElementById('dDayTotal');
    if (tot) {
      const cur = parseFloat((tot.textContent || '0').replace(/[^0-9]/g, '')) || 0;
      tot.textContent = fmt(cur + amt);
    }
  }

  if (!navigator.onLine) {
    oqAdd({ type:'push', path:dayKey(dailyDate), data:entry });
    updateOfflineUI();
    toast(GUARDADO_SIN_CONEXION);
    // El gasto se registra igual via cola offline - la telemetria debe contarlo (Fase 46)
    if (typeof trackEvent === 'function') trackEvent('gasto_registrado');
    return;
  }

  setSS('wait');
  try {
    await db.ref(dayKey(dailyDate)).push(entry);
    setSS('ok');
    toast('✓ Gasto registrado');
    if (typeof trackEvent === 'function') trackEvent('gasto_registrado');
    refreshDaily();
  } catch(e) {
    console.error('submitDaily:', e);
    oqAdd({ type:'push', path:dayKey(dailyDate), data:entry });
    updateOfflineUI();
    toast(GUARDADO_SIN_CONEXION);
    // Mismo caso: el gasto queda en cola y se sincroniza - contarlo (Fase 46)
    if (typeof trackEvent === 'function') trackEvent('gasto_registrado');
  }
};

// ── RENDER LISTA ──────────────────────────────────────────────────────────────

function renderDailyList(items) {
  const total = items.reduce((s, i) => s + (i.amount || 0), 0);
  const tot   = document.getElementById('dDayTotal');
  if (tot) tot.textContent = fmt(total);

  const list = document.getElementById('dList');
  if (!list) return;
  if (!items.length) {
    const esHoy = dailyDate.toDateString() === new Date().toDateString();
    list.innerHTML = `<div class="dia-vacio">Sin gastos registrados ${esHoy ? 'hoy' : 'este día'} 🎉</div>`;
    return;
  }
  list.innerHTML = items.map(item => {
    const time    = new Date(item.ts).toLocaleTimeString('es-CO', { hour:'2-digit', minute:'2-digit' });
    const catName = (item.category || '').replace(/^\S+\s/, '');
    const icon    = ICONS[catName] || ICONS[item.category] || '💸';
    const label   = item.item && item.item !== item.category
      ? item.item + (item.note ? ' — ' + item.note : '')
      : (item.note || item.category);
    if (item.meta) return _filaDeMeta(item, icon, time);
    return `<div class="ditem" onclick="editDaily('${item.id}')">
      <div class="ditem-icon">${icon}</div>
      <div class="ditem-info">
        <div class="ditem-note">${label}</div>
        <div class="ditem-cat">${item.category} · ${item.who || '?'} · ${time}</div>
      </div>
      <div class="ditem-amt">${fmt(item.amount)}</div>
    </div>`;
  }).join('');
}

// Lo guardado en una meta o el pago de una deuda (DA-49, DA-50): se lee de cuál es
function _filaDeMeta(item, icon, time) {
  const donde = item.item === 'Ahorro Programado' ? '' : ' · ' + escHtml(item.item);
  return `<div class="ditem" onclick="editDaily('${item.id}')">
      <div class="ditem-icon">${icon}</div>
      <div class="ditem-info">
        <div class="ditem-note">${escHtml(item.note || item.item)}</div>
        <div class="ditem-cat">${item.category}${donde} · ${escHtml(item.who || '?')} · ${time}</div>
      </div>
      <div class="ditem-amt">${fmt(item.amount)}</div>
    </div>`;
}

// ── EDITAR GASTO ──────────────────────────────────────────────────────────────
// Modal: valor, categoría, ítem, nota. Fecha/hora y "quién" no son editables.

let editingDailyId = null;

window.editDaily = function(id) {
  const item = dailyItemsCache.find(i => i.id === id);
  if (!item) return;
  editingDailyId = id;

  document.getElementById('deAmt').value = item.amount || '';
  populateEditCatSel(item.category);
  populateEditItemSel(item.category, item.item);
  document.getElementById('deNote').value = item.note || '';
  ['deAmt', 'deNote'].forEach(c => errorCampo(c, ''));
  avisoVentana('dailyEditModal', '');
  _pintarDeMeta(item);
  if (item.meta) ocultarToast(); // el Deshacer de Guardar plata tapaba Guardar, y desharía lo que se está editando

  document.getElementById('dailyEditModal').classList.remove('oculto');
};

// De qué meta es el gasto que se edita, y qué pasa si deja de ser ahorro o pago de deudas
function _pintarDeMeta(item) {
  const m = item && item.meta && metas[item.meta], el = document.getElementById('deMeta');
  const deuda = m && _mEsDeuda(m), sale = m && !document.getElementById('deCat').value.includes(_mCat(m));
  el.textContent = !m ? ''
    : deuda && sale ? `Al guardar, deja de contar como pago de «${m.nombre}».`
    : sale  ? `Al guardar, sale de la meta «${m.nombre}», porque ya no es ahorro.`
    : `Es ${deuda ? 'un pago de' : 'de la meta'} «${m.nombre}». Lo que cambies aquí cambia también allá.`;
  el.className = !m ? 'oculto' : sale ? 'aviso atencion' : 'ayuda';
}

function populateEditCatSel(selectedCat) {
  const catSel = document.getElementById('deCat');
  if (!catSel) return;

  const cats = Object.keys(DAILY_ITEMS).filter(c => categoriaVisible(c)); // regla única, finanzas.js

  // Si la categoría guardada ya no está en el catálogo activo, igual se muestra
  // para no perder el dato (caso de registros antiguos o flags cambiados)
  if (selectedCat && !cats.includes(selectedCat)) cats.unshift(selectedCat);

  catSel.innerHTML = cats.map(c => `<option value="${c}">${c}</option>`).join('');
  catSel.value = selectedCat || cats[0];
}

function populateEditItemSel(cat, selectedItem) {
  const itemSel = document.getElementById('deItem');
  if (!itemSel) return;

  const flags = (typeof getPerfilFlags === 'function') ? getPerfilFlags() : {};
  const ITEMS_VEHICULO = ['Cuota Crédito / Leasing','Combustible','Peajes','Parqueaderos','Mantenimiento Vehículo','SOAT','Seguro Vehículo','Impuestos Vehículo'];

  let items = DAILY_ITEMS[cat] || [];
  if (!flags.tieneVehiculo && cat.includes('Transporte')) {
    items = items.filter(it => !ITEMS_VEHICULO.includes(it));
  }

  // Si el ítem guardado no está en el catálogo activo, igual se muestra
  if (selectedItem && !items.includes(selectedItem)) items = [selectedItem, ...items];

  itemSel.innerHTML = items.map(it => `<option value="${it}">${it}</option>`).join('');
  itemSel.value = selectedItem || items[0];
  updateEditNoteRequired();
}

window.onEditCatChange = function() {
  const cat = document.getElementById('deCat').value;
  populateEditItemSel(cat, null);
  _pintarDeMeta(dailyItemsCache.find(i => i.id === editingDailyId));
};

window.onEditItemChange = function() {
  updateEditNoteRequired();
};

function updateEditNoteRequired() {
  const itemSel = document.getElementById('deItem');
  const noteEl  = document.getElementById('deNote');
  const hintEl  = document.getElementById('deNoteHint');
  if (!itemSel || !noteEl) return;
  errorCampo('deNote', '');
  const isOtros = itemSel.value === 'Otros';
  noteEl.placeholder = isOtros ? '¿Qué fue? (obligatorio)' : 'Nota (opcional)';
  if (hintEl) {
    hintEl.classList.toggle('oculto', !isOtros);
  }
}

window.cerrarModalEditDaily = function() {
  document.getElementById('dailyEditModal').classList.add('oculto');
  editingDailyId = null;
};

window.guardarModalEditDaily = async function() {
  if (!editingDailyId) return;

  const amt     = leerMonto(document.getElementById('deAmt').value);
  const cat     = document.getElementById('deCat').value;
  const itemVal = document.getElementById('deItem').value;
  const note    = document.getElementById('deNote').value.trim();

  if (hayErrores([
    ['deAmt',  !amt && 'Escribe cuánto fue el gasto.'],
    ['deNote', itemVal === 'Otros' && !note && NOTA_OBLIGATORIA]
  ])) return;

  const updates = { amount: amt, category: cat, item: itemVal, note: note || '' };
  const path = dayKey(dailyDate) + '/' + editingDailyId;
  const gasto = dailyItemsCache.find(i => i.id === editingDailyId);

  cerrarModalEditDaily();

  if (gasto && gasto.meta) { // los dos lados en una sola escritura, con o sin conexión
    const { id, ...datos } = gasto;
    const { cambios, respaldo } = gastoYAporte(id, _pClave(dailyDate), { ...datos, ...updates }, gasto.meta, gasto.category);
    toast(navigator.onLine ? '✓ Gasto actualizado' : GUARDADO_SIN_CONEXION);
    escribirMetas(cambios, { respaldo });
    return;
  }

  if (!navigator.onLine) {
    oqAdd({ type:'update', path, data:updates });
    updateOfflineUI();
    toast(GUARDADO_SIN_CONEXION);
    return;
  }

  setSS('wait');
  try {
    await db.ref(path).update(updates);
    setSS('ok');
    toast('✓ Gasto actualizado');
    refreshDaily();
    syncDailyMonth();
  } catch(e) {
    console.error('guardarModalEditDaily:', e);
    oqAdd({ type:'update', path, data:updates });
    updateOfflineUI();
    toast(GUARDADO_SIN_CONEXION);
  }
};

// Borrar (DA-41, D10): sin confirmar, con Deshacer. Sin conexión no se borra: queda el aviso en la ventana.
window.borrarGastoEditado = async function() {
  const gasto = dailyItemsCache.find(i => i.id === editingDailyId);
  if (!gasto) return;
  const { id, ...datos } = gasto;
  const path = dayKey(dailyDate) + '/' + id, fecha = _pClave(dailyDate);
  const ok = await guardarEnVentana('dailyEditModal', document.getElementById('deBorrar'), 'Borrando…',
    () => datos.meta ? db.ref(hogarKey()).update(gastoYAporte(id, fecha, null, datos.meta).cambios) : db.ref(path).remove(), 'No se pudo borrar.');
  if (!ok) return;
  if (editingDailyId === id) cerrarModalEditDaily();
  refreshDaily();
  syncDailyMonth();
  toast('✓ Gasto borrado', async () => {
    if (datos.meta) {
      const { cambios, respaldo } = gastoYAporte(id, fecha, datos, datos.meta);
      escribirMetas(cambios, { respaldo });
      return;
    }
    try {
      await conLimite(() => db.ref(path).set(datos));
    } catch(e) {
      console.error('deshacer borrado:', e);
      oqAdd({ type:'set', path, data:datos });
      toast(GUARDADO_SIN_CONEXION);
    }
    refreshDaily();
    syncDailyMonth();
  });
};

// ── SYNC TOTALES CON MES — DA-1 ───────────────────────────────────────────────
// Los gastos diarios NUNCA se escriben en el nodo mensual.
// Se suman en memoria (dailyTotals) por categoría para que recalc() los use.

async function syncDailyMonth() {
  if (!D.categories) return;
  const y = curY, m = curM;
  try {
    const mm   = String(m + 1).padStart(2, '0');
    const snap = await db.ref(`hogares/${window.HOGAR.codigoHogar}/daily/${y}/${mm}`).once('value');
    dailyTotals = {};
    const dias = {};
    snap.forEach(daySnap => daySnap.forEach(itemSnap => {
      const v = itemSnap.val();
      // Compatibilidad v1 (solo category) y v2 (category con emoji)
      // Normalizar: quitar emoji inicial para que coincida con c.name en renderResumen
      const rawCat = v.category || '';
      if (!rawCat) return;
      const catKey = rawCat.replace(/^\S+\s/, '') || rawCat;
      if (!dailyTotals[catKey]) dailyTotals[catKey] = 0;
      dailyTotals[catKey] += v.amount || 0;
      const dia = dias[+daySnap.key] = dias[+daySnap.key] || {};
      dia[catKey] = (dia[catKey] || 0) + (v.amount || 0);
    }));
    dailyMes = { clave: y + '-' + m, dias };
    if (vista() === 'm') renderAll();
    else recalc();
  } catch(e) { console.error('syncDailyMonth:', e); }
}
