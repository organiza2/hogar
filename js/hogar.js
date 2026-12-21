// js/hogar.js
// Responsabilidad: crear hogar, unirse, leer hogar, UI de onboarding.
// Depende de: config.js (db), auth.js (window.UID)
// Expone: getCodigoHogar(), crearHogar(), unirseHogar(), loadHogar(),
//         mostrarOnboarding(), ocultarOnboarding(), mostrarPaso()
// Depende también de: utils.js (TIPOS_HOGAR, conQuienSeComparte), presupuesto.js (iniciarOnboarding)

// Variable global del hogar activo — la usan todos los módulos posteriores
window.HOGAR = null; // { codigoHogar, meta, perfil, miembros }

// ── GENERADOR DE CÓDIGO ───────────────────────────────────────────────────────
// Excluye O, 0, I, 1 para evitar confusiones visuales al compartir por WhatsApp
function generarCodigo() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let code = '';
  for (let i = 0; i < 6; i++) code += chars[Math.floor(Math.random() * chars.length)];
  return code;
}

// ── FIREBASE READS / WRITES ───────────────────────────────────────────────────

async function getCodigoHogar(uid) {
  const snap = await db.ref(`usuarios/${uid}/codigoHogar`).once('value');
  return snap.val(); // string o null
}

// reto: id del catálogo RETOS o null (Prefiero no decir). DA-40: va en la misma escritura que meta,
// que la regla permite porque el nodo todavía no existe; retoPor como en guardarPresupuestoBase.
async function crearHogar(uid, nombre, tipo, reto) {
  const codigoHogar = generarCodigo();
  const updates = {};
  const nombreCreador = (window.CURRENT_USER && window.CURRENT_USER.nombre) || 'Propietario';
  const emailCreador  = (window.CURRENT_USER && window.CURRENT_USER.email)  || '';
  const meta = { nombre: nombre.trim(), tipoHogar: tipo, creadoPor: uid, nombreCreador, creadoEn: Date.now() };
  if (reto) { meta.reto = reto; meta.retoPor = { uid, nombre: nombreCreador }; }
  updates[`hogares/${codigoHogar}/meta`]            = meta;
  updates[`hogares/${codigoHogar}/miembros/${uid}`] = { rol: 'propietario', nombre: nombreCreador, email: emailCreador };
  updates[`hogares/${codigoHogar}/perfil`]          = { _init: true };
  updates[`usuarios/${uid}/codigoHogar`]            = codigoHogar;
  await db.ref().update(updates);
  if (typeof trackEvent === 'function') trackEvent('hogar_creado', codigoHogar);
  return codigoHogar;
}

async function unirseHogar(uid, codigoHogar) {
  const codigo = codigoHogar.trim().toUpperCase();
  const snap = await db.ref(`hogares/${codigo}/meta`).once('value');
  if (!snap.exists()) throw Object.assign(new Error('Código incorrecto. Verifica con quien te lo compartió.'), { delCodigo: true });
  const miembroSnap = await db.ref(`hogares/${codigo}/miembros/${uid}`).once('value');
  if (miembroSnap.exists()) {
    await db.ref(`usuarios/${uid}/codigoHogar`).set(codigo);
    return { ok: true, meta: snap.val(), yaEraMiembro: true };
  }
  // Escrituras separadas — evita evaluación de reglas en path raíz
  const nombreMiembro = (window.CURRENT_USER && window.CURRENT_USER.nombre) || 'Miembro';
  const emailMiembro  = (window.CURRENT_USER && window.CURRENT_USER.email)  || '';
  await db.ref(`hogares/${codigo}/miembros/${uid}`).set({ rol: 'miembro', nombre: nombreMiembro, email: emailMiembro });
  await db.ref(`usuarios/${uid}/codigoHogar`).set(codigo);
  if (typeof trackEvent === 'function') trackEvent('hogar_unido', codigo);
  return { ok: true, meta: snap.val() };
}

async function loadHogar(codigoHogar) {
  const snap = await db.ref(`hogares/${codigoHogar}`).once('value');
  if (!snap.exists()) throw new Error('Hogar no encontrado: ' + codigoHogar);
  const data = snap.val();
  const meta = data.meta || {};
  meta.tipoHogar = meta.tipoHogar || meta.tipo; // DA-38: un solo campo, normalizado al leer
  if (meta.reto) meta.reto = retoCanonico(meta); // DA-34: traducción al leer
  window.HOGAR = {
    codigoHogar,
    meta,
    perfil:   data.perfil   || {},
    miembros: data.miembros || {}
  };
  return window.HOGAR;
}

// ── UI DE ONBOARDING ──────────────────────────────────────────────────────────

// Tipo elegido en "Crear hogar · 1 de 3" y reto en "3 de 3". crearHogar corre al final de la tercera
// pantalla, con tipo, nombre y reto juntos: no puede quedar un hogar sin tipo (DA-37, DA-40).
let _tipoNuevo = null;
let _retoNuevo = null;
let _creandoHogar = false; // evita dos hogares si se toca Enter mientras se crea

// Singular / plural según el tipo elegido, como _tx() del onboarding
function _txNuevo(uno, varios) { return _tipoNuevo === 'soltero' ? uno : varios; }

function mostrarOnboarding() {
  document.getElementById('hogarScreen').classList.remove('oculto');
  mostrarPaso('paso-decision');
}

function ocultarOnboarding() {
  document.getElementById('hogarScreen').classList.add('oculto');
}

function mostrarPaso(id) {
  ['paso-decision', 'paso-crear', 'paso-crear-nombre', 'paso-crear-reto', 'paso-unirse', 'paso-unido', 'paso-unido-ingreso', 'paso-listo', 'paso-confirmacion'].forEach(p => {
    const el = document.getElementById(p);
    if (el) el.classList.toggle('oculto', p !== id);
  });
}

// Tarjetas de tipo: las mismas de P1 (catálogo TIPOS_HOGAR en utils.js)
function _renderTiposCrear() {
  const el = document.getElementById('ob-tipos');
  if (!el) return;
  el.innerHTML = TIPOS_HOGAR.map(t => `
    <button class="opcion${_tipoNuevo === t.id ? ' sel' : ''}" onclick="onbElegirTipo('${t.id}')">
      <span class="ico">${t.icon}</span><span class="txt"><span class="tit">${t.label}</span><span class="des">${t.sub}</span></span>
    </button>`).join('');
  document.getElementById('btn-crear-tipo').disabled = !_tipoNuevo;
}

// Tarjetas del reto (DA-40): las opciones de retoOpciones (utils.js), según el tipo elegido
function _renderRetosCrear() {
  const el = document.getElementById('ob-retos');
  if (!el) return;
  el.innerHTML = retoOpciones(_tipoNuevo).map(o => `
    <button class="opcion${_retoNuevo === o.id ? ' sel' : ''}" onclick="onbElegirReto('${o.id}')">
      <span class="ico">${o.icon}</span><span class="txt"><span class="tit">${o.label}</span><span class="des">${o.sub}</span></span>
    </button>`).join('');
  document.getElementById('btn-crear-hogar').disabled = !_retoNuevo || _creandoHogar;
}

// ── HANDLERS (llamados desde onclick en el HTML) ──────────────────────────────

window.onbCrear    = function() { mostrarPaso('paso-crear'); _renderTiposCrear(); };
window.onbUnirse   = function() { mostrarPaso('paso-unirse'); errorCampo('ob-codigo', ''); avisoVentana('paso-unirse', ''); document.getElementById('ob-codigo').focus(); };
window.mostrarPaso = mostrarPaso;

// Un reto ya elegido que no es opción del tipo nuevo (sobregasto es solo para una persona) se descarta
window.onbElegirTipo = function(t) {
  _tipoNuevo = t;
  if (_retoNuevo && !retoOpciones(t).some(o => o.id === _retoNuevo)) _retoNuevo = null;
  _renderTiposCrear();
};

window.onbElegirReto = function(r) { _retoNuevo = r; _renderRetosCrear(); };

window.onbTipoContinuar = function() {
  if (!_tipoNuevo) return;
  document.getElementById('ob-nombre-titulo').textContent = _txNuevo('¿Cómo se llama tu hogar?', '¿Cómo se llama su hogar?');
  document.getElementById('ob-nombre-sub').textContent    = _txNuevo('Así lo vas a ver en la app.', 'Así lo van a ver todos en la app.');
  mostrarPaso('paso-crear-nombre');
  window.onbNombreInput();
  document.getElementById('ob-nombre').focus();
};

window.onbNombreInput = function() {
  document.getElementById('btn-crear-nombre').disabled = !document.getElementById('ob-nombre').value.trim();
};

// "Continuar →" del nombre: lleva al reto (DA-40); el hogar todavía no se crea
window.onbNombreContinuar = function() {
  if (!document.getElementById('ob-nombre').value.trim()) return;
  document.getElementById('ob-reto-titulo').textContent = _txNuevo('¿Qué es lo que más te pesa hoy?', '¿Qué es lo que más les pesa hoy?');
  document.getElementById('ob-reto-sub').textContent    =
    `Empezamos por la plata del mes: es lo primero que Organiza2 ${_txNuevo('te', 'les')} ayuda a ordenar.`;
  avisoVentana('paso-crear-reto', '');
  mostrarPaso('paso-crear-reto');
  _renderRetosCrear();
};

// sinReto: "Prefiero no decir" crea el hogar sin reto (DA-40); se elige después en "Cambiar nuestro reto"
window.onbSubmitCrear = async function(sinReto) {
  if (_creandoHogar) return;
  const nombre = document.getElementById('ob-nombre').value.trim();
  const btn    = document.getElementById('btn-crear-hogar');
  const reto   = sinReto ? null : _retoNuevo;
  if (!_tipoNuevo) { mostrarPaso('paso-crear'); _renderTiposCrear(); return; }
  if (!nombre)     { mostrarPaso('paso-crear-nombre'); window.onbNombreInput(); return; }
  if (!sinReto && !reto) return;
  avisoVentana('paso-crear-reto', '');
  _creandoHogar = true;
  btn.disabled = true;
  document.getElementById('btn-crear-sin-reto').disabled = true;
  if (!sinReto) btn.textContent = 'Creando...';
  try {
    // Sin límite de tiempo: reintentar una escritura que sí va a llegar crearía dos hogares
    if (!navigator.onLine) throw new Error('sin conexión');
    const codigo = await crearHogar(window.UID, nombre, _tipoNuevo, reto);
    document.getElementById('listo-nombre').textContent       = nombre;
    document.getElementById('conf-codigo').textContent        = codigo;
    // DA-37: Solo no ve código (queda en Config); pareja y familia, con quién compartirlo
    const quien = conQuienSeComparte(_tipoNuevo);
    document.getElementById('conf-compartir').classList.toggle('oculto', !quien);
    document.getElementById('conf-compartir-txt').textContent = quien ? `Comparte este código con ${quien}:` : '';
    document.getElementById('conf-siguiente').textContent     = _txNuevo('Ahora, tu presupuesto del mes', 'Ahora, el presupuesto del mes');
    document.getElementById('conf-siguiente-sub').textContent =
      `Son pocas pantallas. ${_txNuevo('Puedes', 'Pueden')} saltar lo que todavía no ${_txNuevo('sepas', 'sepan')}.`;
    mostrarPaso('paso-listo');
  } catch(e) {
    avisoVentana('paso-crear-reto', 'No se pudo crear el hogar.');
    console.error(e);
  } finally {
    _creandoHogar = false;
    btn.textContent = 'Crear hogar';
    document.getElementById('btn-crear-sin-reto').disabled = false;
    _renderRetosCrear();
  }
};

window.onbSubmitUnirse = async function() {
  const codigo = document.getElementById('ob-codigo').value.trim().toUpperCase();
  const btn    = document.getElementById('btn-unirse-hogar');
  if (hayErrores([['ob-codigo', !codigo ? 'Ingresa el código del hogar.' : codigo.length !== 6 && 'El código debe tener 6 caracteres.']])) return;
  avisoVentana('paso-unirse', '');
  btn.disabled = true; btn.textContent = 'Verificando...';
  try {
    await conLimite(() => unirseHogar(window.UID, codigo));
    const hogar = await conLimite(() => loadHogar(codigo));
    // DA-37: antes de entrar, a qué hogar entró y quién lo creó (el código funciona como contraseña)
    const meta    = hogar.meta || {};
    const creador = meta.creadoPor && meta.creadoPor !== window.UID &&
                    ((hogar.miembros[meta.creadoPor] && hogar.miembros[meta.creadoPor].nombre) || meta.nombreCreador);
    document.getElementById('unido-nombre').textContent = meta.nombre || codigo;
    document.getElementById('unido-sub').textContent =
      `${creador ? `Lo creó ${creador}. ` : ''}Desde ahora ven los mismos gastos y el mismo presupuesto.`;
    // D-I8: si hay un ingreso por asignar, Ya eres parte sigue a Unirse · 2 de 2
    _porAsignar = await conLimite(_buscarPorAsignar).catch(() => null);
    _esMio = null;
    document.getElementById('btn-unido-entrar').textContent = _porAsignar ? 'Continuar →' : 'Entrar →';
    mostrarPaso('paso-unido');
  } catch(e) {
    if (e.delCodigo) errorCampo('ob-codigo', e.message);
    else avisoVentana('paso-unirse', 'No pudimos unirte al hogar.');
    console.error(e);
  } finally {
    btn.disabled = false; btn.textContent = 'Unirme';
  }
};

// "Entrar →" después de unirse: el hogar ya quedó cargado en onbSubmitUnirse
window.onbEntrarUnido = function() {
  if (_porAsignar) { _renderUnidoIngreso(); mostrarPaso('paso-unido-ingreso'); return; }
  _entrarUnido();
};

function _entrarUnido() {
  ocultarOnboarding();
  if (typeof onHogarReady === 'function') onHogarReady();
}

// ── UNIRSE · 2 DE 2 (DA-42, D-I8) ─────────────────────────────────────────────
// Quien crea el hogar escribe el ingreso de la otra persona y queda por asignar (duenio "pareja").
// En pareja ya es de quien se une: confirma o corrige. En Familia se pregunta, porque puede unirse
// otro adulto (y un hijo mayor no debe quedar con el sueldo de su mamá).

let _porAsignar = null; // { y, m, k, value, escribio }: la fila por asignar del mes más reciente con ingresos
let _esMio      = null; // Familia: null sin contestar, true o false

async function _buscarPorAsignar() {
  const meta = window.HOGAR.meta || {};
  if (meta.tipoHogar === 'soltero') return null;
  if (meta.pareja && window.HOGAR.miembros[meta.pareja.uid]) return null;
  const hoy = new Date();
  let y = hoy.getFullYear(), m = hoy.getMonth();
  for (let n = 0; n < 12; n++) {
    const inc = (await db.ref(dKey(y, m) + '/income').once('value')).val();
    if (inc) {
      const k = Object.keys(inc).find(c => inc[c] && inc[c].fixed && inc[c].duenio === 'pareja');
      if (k !== undefined) {
        const r = inc[k], e = r.editadoPor;
        const escribio = (e && (nombreMiembro(e.uid) || e.nombre)) || (meta.configuradoPor && meta.configuradoPor.nombre) || meta.nombreCreador || '';
        return { y, m, k, value: r.value || 0, escribio };
      }
      if (Object.values(inc).some(r => r && r.fixed)) return null; // el mes más reciente no tiene nada por asignar
    }
    m--; if (m < 0) { m = 11; y--; }
  }
  return null;
}

function _renderUnidoIngreso() {
  const el = document.getElementById('paso-unido-ingreso');
  const p  = _porAsignar;
  const familia = (window.HOGAR.meta || {}).tipoHogar === 'familia';
  const quien   = escHtml(p.escribio);
  const campo = (ayuda) => `
      <div class="campo">
        <label for="unidoInc">Tu ingreso fijo</label>
        <div class="campo-caja"><span class="pre">$</span>
          <input type="text" inputmode="decimal" id="unidoInc" value="${p.value || ''}" placeholder="0"/>
        </div>
        ${ayuda ? `<span class="ayuda">${ayuda}</span>` : ''}
      </div>`;
  let cuerpo, pie;
  if (familia) {
    const op = (v, ico, tit, des) => `
        <button class="opcion${_esMio === v ? ' sel' : ''}" onclick="onbEsMio(${v})">
          <span class="ico">${ico}</span><span class="txt"><span class="tit">${tit}</span>${des ? `<span class="des">${des}</span>` : ''}</span>
        </button>`;
    cuerpo = `
      <h2 class="onb-title">¿Este ingreso es tuyo?</h2>
      <p class="onb-sub">${quien ? quien + ' escribió' : 'Quedó escrito'} <span class="cfg-mono">${fmt(p.value)}</span> como el ingreso fijo de quien organiza el hogar.</p>
      <div class="opciones">
        ${op(true, '🙋', 'Sí, es mío', '')}
        ${op(false, '👤', 'No, es de otra persona', 'Tu ingreso lo agregas en Config')}
      </div>
      ${_esMio === true ? campo('Si no es así, cámbialo.') : ''}`;
    pie = `<button class="btn btn-primario ancho" id="btn-unido-ing" onclick="onbUnidoIngreso()"${_esMio === null ? ' disabled' : ''}>Entrar →</button>`;
  } else {
    cuerpo = `
      <h2 class="onb-title">¿Cuánto te entra cada mes?</h2>
      <p class="onb-sub">${quien ? quien + ' escribió este valor' : 'Este valor quedó escrito'} como tu ingreso fijo. Si no es así, cámbialo.</p>
      ${campo('')}
      <p class="aviso nota">Bonos y primas los agregas en Config, en el mes que lleguen.</p>`;
    pie = `<button class="btn btn-primario ancho" id="btn-unido-ing" onclick="onbUnidoIngreso()">Así está, entrar →</button>`;
  }
  el.innerHTML = `
    <div class="ventana-cuerpo campos">
      <p class="etiqueta-seccion">Unirse · 2 de 2</p>
      <div class="onb-emoji">💵</div>
      ${cuerpo}
    </div>
    <div class="pie pregunta">
      ${pie}
      <button class="btn btn-texto" onclick="onbUnidoDespues()">Lo hago después</button>
    </div>`;
}

window.onbEsMio = function(v) { _esMio = v; _renderUnidoIngreso(); };

// Reclama el ingreso: meta/pareja (sin reescribir los meses) y, si cambió el valor, la fila con su dueño
async function _reclamarIngreso(valor) {
  const uid    = window.UID;
  const nombre = (window.HOGAR.miembros[uid] && window.HOGAR.miembros[uid].nombre) || (window.CURRENT_USER && window.CURRENT_USER.nombre) || '';
  const p      = _porAsignar;
  const ups    = { 'meta/pareja': { uid, nombre } };
  if (valor !== null && valor !== p.value) {
    const ruta = `pl/${p.y}/${p.m}/income/${p.k}`;
    const fila = (await db.ref(`hogares/${window.HOGAR.codigoHogar}/${ruta}`).once('value')).val() || {};
    delete fila.editadoPor; // ahora lo escribió su dueño
    ups[ruta] = { ...fila, value: valor, duenio: uid };
  }
  await db.ref(`hogares/${window.HOGAR.codigoHogar}`).update(ups);
  window.HOGAR.meta.pareja = { uid, nombre };
}

window.onbUnidoIngreso = async function() {
  const familia = (window.HOGAR.meta || {}).tipoHogar === 'familia';
  if (familia && _esMio === false) { _porAsignar = null; _entrarUnido(); return; }
  const inp   = document.getElementById('unidoInc');
  const valor = inp ? (parseFloat(inp.value.replace(/[^0-9.]/g, '')) || 0) : null;
  const ok = await guardarEnVentana('paso-unido-ingreso', document.getElementById('btn-unido-ing'), 'Guardando…',
    () => _reclamarIngreso(valor), 'No se pudo guardar.');
  if (!ok) return;
  _porAsignar = null;
  _entrarUnido();
};

// En pareja ya es suyo (criterio 2): Lo hago después también lo deja como suyo. En Familia queda por asignar.
window.onbUnidoDespues = async function() {
  if ((window.HOGAR.meta || {}).tipoHogar !== 'familia') {
    try { await conLimite(() => _reclamarIngreso(null)); } catch(e) { console.error('onbUnidoDespues:', e); }
  }
  _porAsignar = null;
  _entrarUnido();
};

// Carga el hogar recién creado y entra a la app. true si quedó listo.
async function _entrarAlHogarNuevo() {
  const codigo = document.getElementById('conf-codigo').textContent;
  try {
    await conLimite(() => loadHogar(codigo));
    ocultarOnboarding();
    if (typeof onHogarReady === 'function') onHogarReady();
    return true;
  } catch(e) {
    console.error(e);
    ocultarOnboarding();
    errorAbrirHogar();
    return false;
  }
}

// "Lo hago después": entra a Hoy sin presupuesto
window.onbConfirmado = async function() { await _entrarAlHogarNuevo(); };

// "Armar el presupuesto →": entra y abre el onboarding en Ingresos con el tipo ya puesto (DA-37, DA-40)
window.onbArmarPresupuesto = async function() {
  if (await _entrarAlHogarNuevo() && typeof iniciarOnboarding === 'function') iniciarOnboarding();
};

window.onbCopiarCodigo = function() {
  copiarCodigo(document.getElementById('conf-codigo').textContent, 'conf-codigo-error');
};
