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
  if (!snap.exists()) throw new Error('Código incorrecto. Verifica con quien te lo compartió.');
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
  document.getElementById('hogarScreen').style.display = 'flex';
  mostrarPaso('paso-decision');
}

function ocultarOnboarding() {
  document.getElementById('hogarScreen').style.display = 'none';
}

function mostrarPaso(id) {
  ['paso-decision', 'paso-crear', 'paso-crear-nombre', 'paso-crear-reto', 'paso-unirse', 'paso-unido', 'paso-listo', 'paso-confirmacion'].forEach(p => {
    const el = document.getElementById(p);
    if (el) el.style.display = (p === id) ? (el.classList.contains('hogar-paso') ? 'flex' : 'block') : 'none';
  });
}

function hogarError(id, msg) {
  const el = document.getElementById(id);
  if (!el) return;
  el.textContent = msg;
  el.style.display = msg ? 'block' : 'none';
}

// Tarjetas de tipo: las mismas de P1 (catálogo TIPOS_HOGAR en utils.js)
function _renderTiposCrear() {
  const el = document.getElementById('ob-tipos');
  if (!el) return;
  el.innerHTML = TIPOS_HOGAR.map(t => `
    <button class="onb-opt${_tipoNuevo === t.id ? ' sel' : ''}" onclick="onbElegirTipo('${t.id}')">
      <span class="oi">${t.icon}</span><span class="ot"><span class="ol">${t.label}</span><span class="os">${t.sub}</span></span>
    </button>`).join('');
  document.getElementById('btn-crear-tipo').disabled = !_tipoNuevo;
}

// Tarjetas del reto (DA-40): las opciones de retoOpciones (utils.js), según el tipo elegido
function _renderRetosCrear() {
  const el = document.getElementById('ob-retos');
  if (!el) return;
  el.innerHTML = retoOpciones(_tipoNuevo).map(o => `
    <button class="onb-opt${_retoNuevo === o.id ? ' sel' : ''}" onclick="onbElegirReto('${o.id}')">
      <span class="oi">${o.icon}</span><span class="ot"><span class="ol">${o.label}</span><span class="os">${o.sub}</span></span>
    </button>`).join('');
  document.getElementById('btn-crear-hogar').disabled = !_retoNuevo || _creandoHogar;
}

// ── HANDLERS (llamados desde onclick en el HTML) ──────────────────────────────

window.onbCrear    = function() { mostrarPaso('paso-crear'); _renderTiposCrear(); };
window.onbUnirse   = function() { mostrarPaso('paso-unirse'); document.getElementById('ob-codigo').focus(); };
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
  hogarError('ob-error-crear', '');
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
  hogarError('ob-error-crear', '');
  _creandoHogar = true;
  btn.disabled = true;
  document.getElementById('btn-crear-sin-reto').disabled = true;
  if (!sinReto) btn.textContent = 'Creando...';
  try {
    const codigo = await crearHogar(window.UID, nombre, _tipoNuevo, reto);
    document.getElementById('listo-nombre').textContent       = nombre;
    document.getElementById('conf-codigo').textContent        = codigo;
    // DA-37: Solo no ve código (queda en Config); pareja y familia, con quién compartirlo
    const quien = conQuienSeComparte(_tipoNuevo);
    document.getElementById('conf-compartir').style.display   = quien ? 'block' : 'none';
    document.getElementById('conf-compartir-txt').textContent = quien ? `Comparte este código con ${quien}:` : '';
    document.getElementById('conf-siguiente').textContent     = _txNuevo('Ahora, tu presupuesto del mes', 'Ahora, el presupuesto del mes');
    document.getElementById('conf-siguiente-sub').textContent =
      `Son pocas pantallas. ${_txNuevo('Puedes', 'Pueden')} saltar lo que todavía no ${_txNuevo('sepas', 'sepan')}.`;
    mostrarPaso('paso-listo');
  } catch(e) {
    hogarError('ob-error-crear', 'Error al crear el hogar. Intenta de nuevo.');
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
  if (!codigo)             { hogarError('ob-error-unirse', 'Ingresa el código del hogar.'); return; }
  if (codigo.length !== 6) { hogarError('ob-error-unirse', 'El código debe tener 6 caracteres.'); return; }
  hogarError('ob-error-unirse', '');
  btn.disabled = true; btn.textContent = 'Verificando...';
  try {
    await unirseHogar(window.UID, codigo);
    const hogar = await loadHogar(codigo);
    // DA-37: antes de entrar, a qué hogar entró y quién lo creó (el código funciona como contraseña)
    const meta    = hogar.meta || {};
    const creador = meta.creadoPor && meta.creadoPor !== window.UID &&
                    ((hogar.miembros[meta.creadoPor] && hogar.miembros[meta.creadoPor].nombre) || meta.nombreCreador);
    document.getElementById('unido-nombre').textContent = meta.nombre || codigo;
    document.getElementById('unido-sub').textContent =
      `${creador ? `Lo creó ${creador}. ` : ''}Desde ahora ven los mismos gastos y el mismo presupuesto.`;
    mostrarPaso('paso-unido');
  } catch(e) {
    hogarError('ob-error-unirse', e.message || 'Error al unirse. Intenta de nuevo.');
    console.error(e);
  } finally {
    btn.disabled = false; btn.textContent = 'Unirme';
  }
};

// "Entrar →" después de unirse: el hogar ya quedó cargado en onbSubmitUnirse
window.onbEntrarUnido = function() {
  ocultarOnboarding();
  if (typeof onHogarReady === 'function') onHogarReady();
};

// Carga el hogar recién creado y entra a la app. true si quedó listo.
async function _entrarAlHogarNuevo() {
  const codigo = document.getElementById('conf-codigo').textContent;
  try {
    await loadHogar(codigo);
    ocultarOnboarding();
    if (typeof onHogarReady === 'function') onHogarReady();
    return true;
  } catch(e) {
    console.error(e);
    alert('Error al cargar el hogar. Recarga la página.');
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
  const codigo = document.getElementById('conf-codigo').textContent;
  if (navigator.clipboard) {
    navigator.clipboard.writeText(codigo)
      .then(() => alert('Código copiado: ' + codigo))
      .catch(() => alert('Tu código: ' + codigo));
  } else {
    alert('Tu código: ' + codigo);
  }
};
