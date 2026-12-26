// js/ui.js
// Responsabilidad: navegación entre tabs, toast, setSS, renderMLabel, go().
// Depende de: utils.js (MONTHS), offline.js (oqSize, updateOfflineUI)

let curTab = 'd';
let cfgAbierta = false; // Config va encima de la pestaña, no en su lugar: curTab no cambia
let cfgPintada = null; // promesa: Config terminó de pintar ahorro y presupuesto (la espera retoConfig)

// ── NAVEGACIÓN TABS ───────────────────────────────────────────────────────────

function go(tab) {
  if (cfgAbierta) _ocultarConfig();
  const cur = document.getElementById('p' + curTab);
  if (cur) cur.classList.remove('on');
  const curBtn = document.getElementById('tab-' + curTab);
  if (curBtn) curBtn.classList.remove('on');

  curTab = tab;
  const next = document.getElementById('p' + tab);
  if (next) next.classList.add('on');
  const nextBtn = document.getElementById('tab-' + tab);
  if (nextBtn) nextBtn.classList.add('on');

  if (tab === 'd') {
    updateDayLabel();
    if (typeof populateCatSel === 'function') populateCatSel();
    if (typeof subDaily       === 'function') subDaily();
    pendNuevo = null;
    pintarPendientes();
    pintarMetas();
  }
  if (tab === 'm') {
    olvidarMesesReto(); // un gasto de otro mes pudo cambiar desde la última vez
    if (typeof renderResumen === 'function') renderResumen();
  }
  if (tab === 'x') {
    if (typeof curYx !== 'undefined') { curYx = curY; curMx = curM; }
    if (typeof renderAnalisis === 'function') renderAnalisis();
  }
  pintarAyuda();
}

// Los módulos de Inicio (DA-48, DA-55): 'p' Pendientes, 'g' Gastos, 't' Metas (DA-49). Al salir de Inicio y volver, queda el que
// estaba. En cuál abre la app lo decide subPendientes (pendientes.js)
function irHoy(sub) {
  ['g', 'p', 't'].forEach(s => {
    document.getElementById('hoy-' + s).classList.toggle('oculto', s !== sub);
    document.getElementById('hoyt-' + s).classList.toggle('on', s === sub);
  });
  pendNuevo = null;
  pintarPendientes();
  pintarMetas();
  pintarAyuda();
}

// ── CONFIG, ENCIMA DE LA PESTAÑA (DA-48, Fase 110) ────────────────────────────

// Lo que se está viendo: 'c' con Config abierta; si no, la pestaña
function vista() { return cfgAbierta ? 'c' : curTab; }

function pintarConfig() {
  renderConfigHogar();
  renderIngresosConfig();
  cfgPintada = renderConfigPresupuesto();
  renderConfigHogarAcciones();
}

// Lo que cambia las pantallas de abajo. Si al cerrar es igual, no se repintan y quedan como estaban
let _cfgHuella = '';
function _huellaHogar() {
  return JSON.stringify([D, ADIC_ANIO, dailyTotals, window.HOGAR && [window.HOGAR.meta, window.HOGAR.perfil]]);
}

function abrirConfig() {
  if (!cfgAbierta) _cfgHuella = _huellaHogar();
  cfgAbierta = true;
  const panel = document.getElementById('pc');
  panel.querySelector('.panel-cuerpo').scrollTop = 0;
  panel.classList.add('on');
  panel.focus({ preventScroll: true });
  pintarConfig();
  pintarAyuda();
}

function _ocultarConfig() {
  cfgAbierta = false;
  marcarMisIngresos = false;
  document.getElementById('pc').classList.remove('on');
  pintarAyuda();
}

// conTeclado: devuelve el foco al ⚙️. Con el dedo no, porque el iPhone podría dejarle el anillo verde
function cerrarConfig(conTeclado) {
  _ocultarConfig();
  if (conTeclado) document.getElementById('btnConfig').focus({ preventScroll: true });
  if (_huellaHogar() === _cfgHuella) return;
  if (curTab === 'd') {
    const item = document.getElementById('dItem'), antes = item.value;
    populateCatSel();
    if ([...item.options].some(o => o.value === antes)) { item.value = antes; onDailyItemChange(); }
    pintarPendientes(); // tú o ustedes, según el tipo de hogar
    pintarMetas(); // y el ahorro planeado
  }
  if (curTab === 'm') { olvidarMesesReto(); renderResumen(); }
  if (curTab === 'x') renderAnalisis();
}

function goAn(sub) {
  ['sem','ten','hor','who'].forEach(s => {
    document.getElementById('an-' + s)?.classList.remove('on');
    document.getElementById('ant-' + s)?.classList.remove('on');
  });
  document.getElementById('an-'  + sub)?.classList.add('on');
  document.getElementById('ant-' + sub)?.classList.add('on');
  if (sub === 'sem' && typeof renderSemaforo    === 'function') renderSemaforo();
  if (sub === 'ten' && typeof renderTendencia   === 'function') renderTendencia();
  if (sub === 'hor' && typeof renderHormiga     === 'function') renderHormiga();
  if (sub === 'who' && typeof renderQuienPago   === 'function') renderQuienPago();
  pintarAyuda();
}

// ── LABEL DEL MES ─────────────────────────────────────────────────────────────

function renderMLabel() {
  const el = document.getElementById('mLbl');
  if (el) el.textContent = MONTHS[curM] + ' ' + curY;
}

// ── SYNC STATUS ───────────────────────────────────────────────────────────────

function setSS(s) {
  if (!navigator.onLine) { updateOfflineUI(); return; }
  const d = document.getElementById('sdot');
  const l = document.getElementById('slbl');
  if (!d || !l) return;
  const pending = oqSize();
  if (pending > 0 && s === 'ok') {
    d.className = 'punto pending'; l.textContent = 'Por subir: ' + pending; return;
  }
  d.className = 'punto' + (s === 'ok' ? ' ok' : s === 'wait' ? ' wait' : '');
  l.textContent = s === 'ok' ? 'Sincronizado' : s === 'wait' ? 'Guardando...' : 'Sin conexión';
}

// ── TOAST ─────────────────────────────────────────────────────────────────────
// Solo confirma éxitos (guía 6.10). deshacer: función que devuelve lo borrado; agrega el botón y dura más.

let _toastReloj = null;

function toast(msg, deshacer) {
  const t = document.getElementById('toast');
  if (!t) return;
  clearTimeout(_toastReloj);
  t.textContent = msg;
  if (deshacer) {
    const b = document.createElement('button');
    b.className = 'toast-deshacer';
    b.textContent = 'Deshacer';
    b.onclick = () => { ocultarToast(); deshacer(); };
    t.appendChild(b);
  }
  t.classList.toggle('con-boton', !!deshacer);
  t.classList.add('on');
  _toastReloj = setTimeout(ocultarToast, deshacer ? 6000 : 2500);
}

function ocultarToast() {
  clearTimeout(_toastReloj);
  document.getElementById('toast').classList.remove('on', 'con-boton');
}

// ── ERRORES (guía 6.2 y 6.9) ──────────────────────────────────────────────────

const REVISA_CONEXION = 'Revisa tu conexión e intenta de nuevo.';

function avisoError(titulo, detalle = REVISA_CONEXION) {
  return `<div class="aviso alerta" role="alert"><b>${titulo}</b><span>${detalle}</span></div>`;
}

// Aviso encima del pie de una ventana. Sin título, lo quita.
function avisoVentana(id, titulo) {
  const pie = document.querySelector('#' + id + ' .pie');
  if (!pie) return;
  const previo = pie.previousElementSibling;
  if (previo && previo.matches('.aviso.alerta')) previo.remove();
  if (!titulo) return;
  ocultarToast(); // que un ✓ anterior no quede encima del error
  pie.insertAdjacentHTML('beforebegin', avisoError(titulo));
}

// Error debajo de su campo, con el borde en rojo. Sin mensaje, lo quita; también se va al escribir.
function errorCampo(id, msg) {
  const campo = document.getElementById(id);
  if (!campo) return;
  const caja = campo.closest('.campo-caja') || campo;
  const previo = document.getElementById('err-' + id);
  if (previo) previo.remove();
  caja.classList.toggle('con-error', !!msg);
  if (!msg) { campo.removeAttribute('aria-invalid'); campo.removeAttribute('aria-describedby'); return; }
  campo.setAttribute('aria-invalid', 'true');
  campo.setAttribute('aria-describedby', 'err-' + id);
  const p = document.createElement('p');
  p.id = 'err-' + id;
  p.className = 'campo-error';
  p.setAttribute('role', 'alert');
  p.textContent = '⚠ ' + msg;
  caja.insertAdjacentElement('afterend', p);
  ['input', 'change'].forEach(ev => campo.addEventListener(ev, () => errorCampo(id, ''), { once: true }));
}

// Muestra los errores de [id, mensaje] que traigan mensaje y lleva al primero. true si hay alguno.
function hayErrores(pares) {
  pares.forEach(([id, msg]) => errorCampo(id, msg));
  const malo = pares.find(([, msg]) => msg);
  if (malo) document.getElementById(malo[0]).focus();
  return !!malo;
}

// Escribe en Firebase desde una ventana: el botón dice qué pasa mientras tanto y, si falla, la ventana no
// se cierra, conserva lo escrito y muestra el aviso. Devuelve true solo si quedó guardado.
async function guardarEnVentana(id, boton, gerundio, fn, error) {
  if (boton.disabled) return false;
  const botones = [...document.querySelectorAll('#' + id + ' .pie .btn')];
  const texto = boton.textContent;
  avisoVentana(id, '');
  botones.forEach(b => { b.disabled = true; });
  boton.textContent = gerundio;
  try {
    await conLimite(fn);
    return true;
  } catch(e) {
    console.error(id + ':', e);
    avisoVentana(id, error);
    return false;
  } finally {
    botones.forEach(b => { b.disabled = false; });
    boton.textContent = texto;
  }
}

// Copia el código del hogar. Si el teléfono no deja, lo escribe en el elemento idError.
function copiarCodigo(codigo, idError) {
  const el = document.getElementById(idError);
  const falla = () => { el.innerHTML = `No se pudo copiar. El código es <span class="cfg-code">${escHtml(codigo)}</span>.`; el.classList.remove('oculto'); };
  el.classList.add('oculto');
  if (!navigator.clipboard) { falla(); return; }
  navigator.clipboard.writeText(codigo).then(() => toast('✓ Código copiado')).catch(falla);
}

// ── LABEL DÍA ─────────────────────────────────────────────────────────────────

function updateDayLabel() {
  const el = document.getElementById('dayLbl');
  if (!el) return;
  const hoy  = new Date();
  const esHoy  = dailyDate.toDateString() === hoy.toDateString();
  const ayer   = new Date(hoy); ayer.setDate(hoy.getDate() - 1);
  const esAyer = dailyDate.toDateString() === ayer.toDateString();
  const dias   = ['Dom','Lun','Mar','Mié','Jue','Vie','Sáb'];
  el.textContent = esHoy ? 'Hoy' : esAyer ? 'Ayer' :
    dias[dailyDate.getDay()] + ' ' + dailyDate.getDate() + ' ' + MSHORT[dailyDate.getMonth()];
}

// ── CONFIG TAB ────────────────────────────────────────────────────────────────

function cfgToggle(id) {
  const body = document.getElementById('cfg-body-' + id);
  const chev = document.getElementById('cfg-chev-' + id);
  if (!body) return;
  const open = !body.classList.contains('plegado');
  body.classList.toggle('plegado', open);
  if (chev) chev.classList.toggle('cerrado', open);
}

// Deja desplegada una sección de Config
function cfgAbrir(id) {
  if (document.getElementById('cfg-body-' + id).classList.contains('plegado')) cfgToggle(id);
}

function cfgPlegar(id) {
  const body = document.getElementById('cfg-body-' + id);
  if (body && !body.classList.contains('plegado')) cfgToggle(id);
}

// Tengo un ajuste (D-I5): la fila propia de Ingresos va marcada hasta que se sale de Config
let marcarMisIngresos = false;

function renderConfigHogar() {
  const el = document.getElementById('hogarInfo');
  if (!el || !window.HOGAR) return;
  const { nombre } = window.HOGAR.meta;
  // DA-38: el tipo vive solo en meta/tipoHogar; loadHogar normaliza los hogares con meta/tipo
  // (antes "Crear hogar" escribía meta/tipo y P1 meta/tipoHogar).
  const tipo = window.HOGAR.meta.tipoHogar;
  const codigo   = window.HOGAR.codigoHogar;
  const miembros = Object.entries(window.HOGAR.miembros || {});
  const tipoLabel = { soltero: 'Soltero/a', pareja: 'Pareja', familia: 'Familia' }[tipo] || tipo || '—';
  const uno       = tipo === 'soltero';
  const retoTxt   = retoTexto(window.HOGAR.meta.reto, tipo); // solo texto, sin ícono (mockup mi-hogar-reto)

  const chips = miembros.map(([uid, m]) => {
    const esCurrent = uid === window.UID;
    const nombre = m.nombre || (esCurrent && window.CURRENT_USER && window.CURRENT_USER.nombre) || '?';
    const initials = nombre.split(' ').map(p => p[0]).join('').slice(0,2).toUpperCase();
    return `<div class="cfg-member-chip">
      <div class="cfg-avatar">${initials}</div>
      <span>${nombre}</span>
    </div>`;
  }).join('');

  el.innerHTML = `
    <div class="cfg-info-row">
      <span class="cfg-info-lbl">Nombre</span>
      <span class="cfg-info-right">
        <span class="cfg-info-val">${escHtml(nombre) || '—'}</span>
        <button class="cfg-edit-btn" onclick="abrirModalNombre()" aria-label="Editar nombre del hogar">✏️</button>
      </span>
    </div>
    <div class="cfg-info-row">
      <span class="cfg-info-lbl">Tipo</span>
      <span class="cfg-info-val">${tipoLabel}</span>
    </div>
    <div class="cfg-info-row cfg-reto">
      <span class="cfg-info-lbl">${uno ? 'Mi reto' : 'Nuestro reto'}</span>
      ${retoTxt ? `<span class="cfg-info-val">${retoTxt}</span>`
                : `<span class="cfg-info-val cfg-vacio">Sin elegir</span>`}
    </div>
    <div class="cfg-info-row">
      <span class="cfg-info-lbl">Código</span>
      <span class="cfg-info-val cfg-code">${codigo}</span>
    </div>
    ${miembros.length ? `
    <div class="cfg-info-row arriba">
      <span class="cfg-info-lbl">Miembros</span>
      <div class="cfg-members-row">${chips}</div>
    </div>` : ''}
    `;
}

// ── MODAL NOMBRE DEL HOGAR (DA-37) ────────────────────────────────────────────
// Mismo patrón que el modal de ingresos (abrirModalIngreso). Un nombre vacío no se guarda.

window.abrirModalNombre = function() {
  const modal = document.getElementById('cfgNombreModal');
  const input = document.getElementById('cfgNombreInput');
  if (!modal || !input || !window.HOGAR) return;
  input.value = window.HOGAR.meta.nombre || '';
  errorCampo('cfgNombreInput', '');
  avisoVentana('cfgNombreModal', '');
  modal.classList.remove('oculto');
  input.focus();
};

window.cerrarModalNombre = function() {
  const modal = document.getElementById('cfgNombreModal');
  if (modal) modal.classList.add('oculto');
};

window.guardarModalNombre = async function() {
  const nombre = (document.getElementById('cfgNombreInput').value || '').trim();
  if (hayErrores([['cfgNombreInput', !nombre && 'Escribe el nombre del hogar.']])) return;
  const meta = window.HOGAR && window.HOGAR.meta;
  if (!meta) return;
  if (nombre !== meta.nombre) {
    const ok = await guardarEnVentana('cfgNombreModal', document.getElementById('cfgNombreGuardar'), 'Guardando…',
      () => db.ref(`hogares/${window.HOGAR.codigoHogar}/meta/nombre`).set(nombre), 'No se pudo guardar.');
    if (!ok) return;
    meta.nombre = nombre;
    renderConfigHogar();
    toast('✓ Nombre actualizado');
  }
  window.cerrarModalNombre();
};

// Config → Ingresos (DA-42, D-I1 y D-I2): los fijos por persona, con el nombre de miembros y no del texto;
// los adicionales del año con su mes; Total mes = fijos + adicionales del mes que se está viendo.
function esHogarSolo() {
  return ((window.HOGAR && window.HOGAR.meta) || {}).tipoHogar === 'soltero';
}

// Quien todavía no se une, según el tipo de hogar (D-I3)
function nombrePorAsignar(minuscula) {
  const t = esHogarSolo() ? '' : (((window.HOGAR || {}).meta || {}).tipoHogar === 'familia' ? 'Quien organiza contigo' : 'Tu pareja');
  return minuscula ? t.toLowerCase() : t;
}

function fechaCorta(ms) {
  const d = new Date(ms);
  return `${d.getDate()} ${MONTHS[d.getMonth()].slice(0, 3).toLowerCase()}`;
}

function renderIngresosConfig() {
  const el = document.getElementById('ingresosConfig');
  if (!el) return;
  if (!D || !D.income) { el.innerHTML = ''; return; }
  cargarPlExtras(curY);

  const solo     = esHogarSolo();
  const miembros = (window.HOGAR && window.HOGAR.miembros) || {};
  const ing      = ingresosMesActual();
  const yo   = miUid();
  const fila = (t, sub, v, accion, insignia, mio) => `
      <div class="cfg-income-row${mio && marcarMisIngresos ? ' marcada' : ''}">
        <span class="cfg-income-info">${insignia || ''}<span><span class="cfg-income-lbl">${t}</span>${sub ? `<span class="cfg-income-sub">${sub}</span>` : ''}</span></span>
        <span class="cfg-income-right">
          <span class="cfg-income-val">${fmt(v || 0)}</span>
          <button class="cfg-edit-btn" aria-label="Editar" onclick="${accion}">✏️</button>
        </span>
      </div>`;

  let html = `<div class="seccion-cab"><span class="etiqueta-seccion">${solo ? 'Tus ingresos fijos' : 'Ingresos fijos del hogar'}</span><span class="etiqueta-seccion cfg-cab-nota">cada mes</span></div>`;

  // Fijos por persona: primero quien creó el hogar, luego los demás; después el por asignar y los sin dueño
  const orden = Object.keys(miembros).sort((a, b) => (miembros[b].rol === 'propietario') - (miembros[a].rol === 'propietario'));
  const grupos = orden.concat(['pareja', null]).map(d => [d, ing.fijos.filter(f => (f.duenio === undefined ? null : f.duenio) === d || (d === null && f.duenio && f.duenio !== 'pareja' && !miembros[f.duenio]))]);
  grupos.forEach(([d, fijos]) => {
    if (!fijos.length) return;
    if (!solo) {
      const titulo = d === 'pareja' ? nombrePorAsignar() : d === null ? 'Sin asignar' : nombreMiembro(d);
      html += `<p class="cfg-member-lbl">${escHtml(titulo)}</p>`;
    }
    fijos.forEach(f => {
      const e = f.editadoPor;
      const escribio = (e && e.uid && e.uid !== f.duenio) ? `Lo escribió ${escHtml(nombreMiembro(e.uid) || e.nombre || '')}` : '';
      let sub = '';
      // Por asignar: si nadie más se ha unido, todavía no hay de quién; si ya hay, que digan de quién es
      const solito = Object.keys(miembros).length < 2;
      if (d === 'pareja' && solito) sub = `<span class="insignia">aún no se une</span>${escribio ? ' ' + escribio : ''}`;
      else if (d === 'pareja') sub = '¿De quién es?';
      else if (d === null && !solo) sub = '¿De quién es?';
      else if (escribio)     sub = `${escribio} · ${fechaCorta(e.en)}`;
      html += fila(escHtml(f.label || 'Ingreso fijo'), sub, f.value, `abrirModalIngreso(${f.i})`, '', f.duenio === yo);
    });
  });
  html += `<button class="cfg-agregar-btn" onclick="abrirModalIngreso(-1)">＋ Agregar ingreso fijo</button>`;

  // Adicionales del año, cada uno con su mes (como DA-18)
  html += `<div class="seccion-cab cfg-cab-sep"><span class="etiqueta-seccion">Adicionales</span><span class="etiqueta-seccion cfg-cab-nota">solo cuentan en su mes</span></div>`;
  const delAnio = adicionalesDelAnio();
  delAnio.forEach(a => {
    const quien = (!solo && a.duenio && a.duenio !== 'pareja') ? escHtml(nombreMiembro(a.duenio)) : '';
    const ref   = a.id ? `'${a.id}'` : `null`;
    html += fila(escHtml(a.label), quien, a.value, `abrirModalIngresoExtra(${a.mes}, ${ref}, ${a.enPl ? a.i : -1})`,
      `<span class="insignia fijo">${MONTHS[a.mes].slice(0, 3)}</span>`);
  });
  html += `<button class="cfg-agregar-btn" onclick="abrirModalIngresoExtra(curM, null, -1)">＋ Agregar adicional</button>`;

  const fijosMes = ing.fijos.reduce((s, f) => s + f.value, 0);
  const adicMes  = ing.adicionales.reduce((s, a) => s + a.value, 0);
  const fijos    = solo ? 'Fijos' : 'Fijos del hogar';
  // El año, como el del presupuesto: doce meses de lo fijo de hoy, más los adicionales, cada uno una vez
  html += `<div class="cfg-resumen">`
    + cuadroResumen(`Lo que ingresa en ${MONTHS[curM].toLowerCase()}`, [[fijos, fijosMes], ['Adicionales del mes', adicMes]], 'Total mes')
    + cuadroResumen(`Para todo ${curY}`, [[fijos, fijosMes * 12], ['Adicionales del año', delAnio.reduce((s, a) => s + a.value, 0)]], 'Total año')
    + `</div>`;
  el.innerHTML = html;
}

// Cuadro resumen de Config (guía 6.7): título, filas [etiqueta, valor] y su suma en verde.
// Con una sola parte, la fila repetiría el total: queda solo el total
function cuadroResumen(titulo, filas, total) {
  const fila = ([k, v], cl) => `<div class="fila${cl || ''}"><span>${k}</span><span class="num">${fmt(v)}</span></div>`;
  return `<span class="etiqueta-seccion">${titulo}</span>
    <div class="cuenta">${filas.length > 1 ? filas.map(f => fila(f)).join('') : ''}${fila([total, filas.reduce((s, f) => s + f[1], 0)], ' total')}</div>`;
}

// ── CONFIGURACIÓN DEL HOGAR — sección al final de Config ─────────────────────

function renderConfigHogarAcciones() {
  const el = document.getElementById('hogarAcciones');
  if (!el) return;
  const meta = (window.HOGAR && window.HOGAR.meta) || {};
  const uno  = meta.tipoHogar === 'soltero'; // mi / nuestro, como _tx() del onboarding
  el.innerHTML = `${_revAnio ? `
    <div class="fila-accion" onclick="abrirRevisionAnio()">
      <span class="fila-accion-txt">Revisar el presupuesto de ${_revAnio}</span>
      <span class="flecha">›</span>
    </div>` : ''}
    <div class="fila-accion" onclick="abrirActualizarHogar()">
      <span class="fila-accion-txt">${uno ? 'Actualizar mi hogar' : 'Actualizar nuestro hogar'}</span>
      <span class="flecha">›</span>
    </div>
    <div class="fila-accion" onclick="cambiarMeta()">
      <span class="fila-accion-txt">${uno ? 'Cambiar mi reto' : 'Cambiar nuestro reto'}</span>
      <span class="flecha">›</span>
    </div>
    <div class="fila-accion" onclick="verAyudas()">
      <span class="fila-accion-txt">Ver las ayudas otra vez</span>
      <span class="flecha">›</span>
    </div>
    <div class="fila-accion peligro" onclick="cambiarTipoHogar()">
      <span class="fila-accion-txt">Reconfigurar presupuesto 🧹</span>
      <span class="flecha">›</span>
    </div>`;
}

// ── PWA iOS ───────────────────────────────────────────────────────────────────

function checkPWA() {
  if (navigator.userAgent.match(/iPhone|iPad/) && !navigator.standalone) {
    const el = document.getElementById('pwab');
    if (el) el.classList.remove('oculto');
  }
}
