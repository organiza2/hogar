// js/presupuesto.js
// Responsabilidad: onboarding Presupuesto Base (6 pantallas + resumen, DA-39)
//                  y sección Presupuesto en tab Config.
// Depende de: config.js (db), utils.js, firebase-paths.js, finanzas.js (D, curM, defD, save, recalc)
// NUEVO en Etapa E (v2.2)

// ── ESTADO ────────────────────────────────────────────────────────────────────

let _onbStep = 1;
let _onbData = {};

// ── HELPER SINGULAR / PLURAL ──────────────────────────────────────────────────
// Devuelve singular si tipoHogar === 'soltero', plural en cualquier otro caso.

function _tx(singular, plural) {
  return _onbData.tipoHogar === 'soltero' ? singular : plural;
}

// ── PUNTOS DE ENTRADA ─────────────────────────────────────────────────────────

// Tipo y flags del hogar para el onboarding completo. DA-39: todo lo opcional arranca apagado —
// los diez flags se precargan con === true, así que un hogar sin el campo ve el toggle apagado.
// Ya no hay excepción de Educación en Familia (reemplaza la de DA-37).
function _precargaHogar() {
  const perfil = (window.HOGAR && window.HOGAR.perfil) || {};
  const d = { tipoHogar: (window.HOGAR && window.HOGAR.meta && window.HOGAR.meta.tipoHogar) || 'pareja' };
  _FLAGS_PERFIL.forEach(k => { d[k] = perfil[k] === true; });
  return d;
}

// Los cinco flags de DA-39 como el hogar los ve hoy (getPerfilFlags: sin el campo = visible).
// Actualizar y Reconfigurar precargan así para que guardar sin tocarlos no oculte nada.
function _flagsVisibles() {
  const f = getPerfilFlags(), d = {};
  _FLAGS_DA39.forEach(k => { d[k] = f[k]; });
  return d;
}

// Onboarding completo (DA-39): arranca en el reto con el tipo de Crear hogar; P1 no se repite.
// Lo abren "Armar el presupuesto", el recordatorio y Config → "Configurar presupuesto base".
function iniciarOnboarding() {
  _onbData = _precargaHogar();
  _onbStep = 2;
  _renderStep();
  document.getElementById('presupuestoModal').style.display = 'flex';
}

window.cerrarOnboarding = function() {
  document.getElementById('presupuestoModal').style.display = 'none';
};

// Actualizar nuestro hogar (Config, DA-39): P1 → la lista de toggles sin montos, y guarda tipo y
// los diez flags; no toca montos ni reto. Los toggles arrancan como el hogar los ve hoy
// (getPerfilFlags), como en Reconfigurar: guardar sin tocarlos no oculta nada.
window.abrirActualizarHogar = function() {
  const flags = getPerfilFlags();
  _onbData = Object.assign(_precargaHogar(), { _soloFlags: true, _conTipo: true });
  _FLAGS_PERFIL.forEach(k => { _onbData[k] = flags[k]; });
  _onbStep = 1;
  _renderStep();
  document.getElementById('presupuestoModal').style.display = 'flex';
};

// Abre solo P2 — cambia la meta/reto del hogar
window.cambiarMeta = function() {
  _onbData = {
    tipoHogar: (window.HOGAR && window.HOGAR.meta && window.HOGAR.meta.tipoHogar) || 'pareja',
    reto:      (window.HOGAR && window.HOGAR.meta && window.HOGAR.meta.reto) || null,
    _soloMeta: true
  };
  _onbStep = 2;
  _renderStep();
  document.getElementById('presupuestoModal').style.display = 'flex';
};

// Reconfigurar presupuesto 🧹 (DA-39) — Ingresos → Lo esencial → ¿Qué más? → Ahorro → Lo que se
// puede ajustar → Resumen. Sin reto (DA-37): se cambia solo en "Cambiar nuestro reto", y Reconfigurar
// no escribe meta/reto. Se reconoce por _orig.
// Los diez toggles arrancan como el hogar los ve hoy (getPerfilFlags), igual que lee _leerDActual:
// antes los cinco de DA-35 se precargaban con === true y el vehículo con !== false, y en un hogar
// sin el campo el total de transporte cambiaba de ítem sin que nadie lo tocara.
window.cambiarTipoHogar = function() {
  const actual = _leerDActual();
  const flags  = getPerfilFlags();
  _onbData = Object.assign({}, actual, { _orig: actual }); // al guardar solo se escribe lo que cambió
  _FLAGS_PERFIL.forEach(k => { _onbData[k] = flags[k]; });
  _onbStep = 3;
  _renderStep();
  document.getElementById('presupuestoModal').style.display = 'flex';
};

// ── RENDER PASO ───────────────────────────────────────────────────────────────

function _renderStep() {
  const inner = document.getElementById('onbInner');
  if (!inner) return;
  switch (_onbStep) {
    case 1:  inner.innerHTML = _tpl1(); break;
    case 15: inner.innerHTML = _tpl15(); break; // P1.5 — ¿Qué quieren presupuestar?
    case 2:  inner.innerHTML = _tpl2(); break;
    case 3:  inner.innerHTML = _tpl3(); break;
    case 4:  inner.innerHTML = _tpl4(); break;
    case 5:  inner.innerHTML = _tpl5(); break;
    case 41: inner.innerHTML = _tplEsencial(); break; // DA-39
    case 42: inner.innerHTML = _tplMas(); break;
    case 43: inner.innerHTML = _tplAhorro(); break;
    case 44: inner.innerHTML = _tplAjustar(); break;
    case 45: inner.innerHTML = _tplCategorias(); break; // Actualizar nuestro hogar
    default: inner.innerHTML = _tplResumen(); break;
  }
}

// ── BARRA DE PROGRESO ─────────────────────────────────────────────────────────

// Onboarding completo (DA-39): reto = 1, ingresos = 2, lo esencial = 3 … lo que se puede ajustar = 6.
// Reconfigurar no pasa por el reto (DA-37), así que su barra va de 1 a 5 (ingresos = 1).
function _prog(step) {
  const reconf = !!_onbData._orig;
  const n      = reconf ? step - 1 : step;
  const total  = reconf ? 5 : 6;
  const pct = Math.round((n / total) * 100);
  return `<div class="onb-prog"><div class="onb-prog-bar"><div class="onb-prog-fill" style="width:${pct}%"></div></div><span class="onb-step-n">${n} de ${total}</span></div>`;
}

// ── PANTALLA 1 — ¿Cómo es su hogar? ──────────────────────────────────────────

function _tpl1() {
  const sel = t => _onbData.tipoHogar === t ? ' sel' : '';
  return `
<div class="onb-page">
  <div class="onb-body">
    <div class="onb-emoji">🏠</div>
    <h2 class="onb-title">¿Cómo es tu hogar?</h2>
    <p class="onb-sub">Cuéntanos cómo está organizado tu hogar para mostrarte lo que tiene sentido para ti.</p>
    <div class="onb-opts">
      ${TIPOS_HOGAR.map(t => `
      <button class="onb-opt${sel(t.id)}" onclick="onbTipo('${t.id}')">
        <span class="oi">${t.icon}</span><span class="ot"><span class="ol">${t.label}</span><span class="os">${t.sub}</span></span>
      </button>`).join('')}
    </div>
  </div>
  <div class="onb-foot">
    <button class="onb-skip" onclick="cerrarOnboarding()">Cancelar</button>
    <button class="onb-pri" onclick="onbNext()" ${!_onbData.tipoHogar ? 'disabled' : ''}>Continuar →</button>
  </div>
</div>`;
}

window.onbTipo = function(t) { _onbData.tipoHogar = t; _renderStep(); };

// ── PANTALLA 1.5 — ¿Qué quieren presupuestar? ────────────────────────────────

// DA-35: los cinco flags son opt-in — arrancan apagados y cada hogar prende lo que tiene.
// (DA-31 hizo esto primero solo con Mascotas.)
// DA-39: cinco flags más. Sin valor cuentan como prendidos, como en getPerfilFlags (finanzas.js);
// los flujos que los preguntan los precargan siempre como true o false explícito.
const _FLAGS_DA39 = ['tieneTransporte', 'tieneSalud', 'tieneEntretenimiento', 'tieneRegalos', 'tieneVestuario'];
const _FLAGS_PERFIL = ['tieneVehiculo', 'tieneEmpleada', 'tieneEducacion', 'tieneSeguros', 'tieneMascotas'].concat(_FLAGS_DA39);
function _flagOn(key) {
  return _FLAGS_DA39.includes(key) ? _onbData[key] !== false : _onbData[key] === true;
}

// Los diez flags tal como están en _onbData, para filtrar el resumen (DA-36) y guardar.
function _flagsOnb() {
  const f = {};
  _FLAGS_PERFIL.forEach(k => { f[k] = _flagOn(k); });
  // DA-39: el vehículo se pregunta dentro de Transporte; sin Transporte no hay vehículo.
  f.tieneVehiculo = f.tieneVehiculo && f.tieneTransporte;
  return f;
}

function _tpl15() {
  const d = _onbData;
  const tog = (key, icon, name, desc) => {
    const on = _flagOn(key);
    return `
    <div class="onb-toggle-row" onclick="onbToggle('${key}')" style="cursor:pointer;">
      <div class="onb-toggle-left">
        <span class="onb-toggle-icon">${icon}</span>
        <div>
          <div class="onb-toggle-name">${name}</div>
          <div class="onb-toggle-desc">${desc}</div>
        </div>
      </div>
      <div class="onb-toggle-sw${on ? ' on' : ''}" id="sw-${key}"></div>
    </div>`;
  };
  const esSolo      = d._soloFlags;
  // DA-37: Educación para los tres tipos de hogar, sin "¿Tienes hijos?". Sin flag guardado,
  // arranca prendida en Familia y apagada en Solo y En pareja; si perfil lo tiene, manda lo guardado.
  // Se resuelve aquí y no al precargar: en "Actualizar nuestro hogar" el tipo puede cambiar en P1.
  if (d.tieneEducacion !== true && d.tieneEducacion !== false) d.tieneEducacion = d.tipoHogar === 'familia';
  return `
<div class="onb-page">
  ${esSolo ? `<div class="onb-solo-header">${_tx('Actualizar mi hogar','Actualizar nuestro hogar')}</div>` : ''}
  <div class="onb-body">
    <div class="onb-emoji">🏡</div>
    <h2 class="onb-title">¿Qué ${_tx('quieres','quieren')} presupuestar?</h2>
    <div class="onb-incluido">
      <div class="onb-inc-t">✓ Incluido</div>
      <div class="onb-inc-chips"><span>🏠 Vivienda y servicios</span><span>🧺 Alimentación</span><span>🚌 Transporte</span><span>🐷 Ahorro</span></div>
    </div>
    <div class="onb-toggle-group">
      ${tog('tieneVehiculo',  '🚗', 'Vehículo',             'Gasolina, seguro, impuestos')}
      ${tog('tieneEmpleada',  '🤝', 'Servicio Doméstico',   'Empleada, niñera')}
      ${tog('tieneEducacion', '📚', 'Educación',            'Colegio, universidad, útiles')}
      ${tog('tieneSeguros',   '🛡️', 'Seguros e Impuestos',  'SOAT, predial, pólizas')}
      ${tog('tieneMascotas',  '🐶', 'Mascotas',             'Alimento, veterinario, vacunas')}
    </div>
  </div>
  <div class="onb-foot">
    <button class="onb-skip" onclick="cerrarOnboarding()">Cancelar</button>
    <button class="onb-pri" onclick="onbNext()">${esSolo ? 'Guardar cambios' : 'Continuar →'}</button>
  </div>
</div>`;
}

window.onbToggle = function(key) {
  _onbData[key] = !_flagOn(key);
  const sw = document.getElementById('sw-' + key);
  if (sw) sw.classList.toggle('on', _flagOn(key));
};

function _tpl2() {
  const opts = retoOpciones(_onbData.tipoHogar); // catálogo único en utils.js (DA-34: sobregasto solo para una persona)
  // Un reto precargado que no es opción de este tipo de hogar (p. ej. "sobregasto" en una familia,
  // tras cambiar el tipo) se descarta: si no, "Continuar" lo guardaría sin que se vea marcado.
  // Se guarda cuál fue para explicarlo: si no, parece que la app olvidó lo que ya se había contestado.
  if (_onbData.reto && !opts.some(o => o.id === _onbData.reto)) {
    _onbData._retoDescartado = _onbData.reto;
    _onbData.reto = null;
  }
  const desc = _onbData._retoDescartado && RETOS[_onbData._retoDescartado];
  const aviso = !desc ? '' : `
    <p class="onb-insight">El reto anterior era «${desc.label[desc.para === 'uno' ? 0 : 1]}», que es ${desc.para === 'uno' ? 'para una persona' : 'para parejas y familias'}. ${_tx('Elige el que te queda ahora.','Elijan el que les queda ahora.')}</p>`;
  // Cambiar mi reto es una sola pantalla: sin la barra "1 de 4".
  return `
<div class="onb-page">
  ${_onbData._soloMeta ? '' : _prog(1)}
  <div class="onb-body">
    <div class="onb-emoji">🤔</div>
    <h2 class="onb-title">${_tx('¿Cuál es tu mayor reto?','¿Cuál es su mayor reto?')}</h2>
    <p class="onb-sub">${_tx('Así podemos mostrarte lo que más importa para ti.','Así podemos mostrarte lo que más importa para ustedes.')}</p>
    ${aviso}
    <div class="onb-opts">
      ${opts.map(o => `
      <button class="onb-opt${_onbData.reto === o.id ? ' sel' : ''}" onclick="onbReto('${o.id}')">
        <span class="oi">${o.icon}</span><span class="ot"><span class="ol">${o.label}</span><span class="os">${o.sub}</span></span>
      </button>`).join('')}
    </div>
  </div>
  <div class="onb-foot">
    ${_onbData._soloMeta
      // Cambiar mi meta: solo existe P2, y "Prefiero no decir" guardaba sin cambiar nada.
      ? `<button class="onb-skip" onclick="cerrarOnboarding()">Cancelar</button>`
      : `<button class="onb-skip" onclick="onbSkip()">Prefiero no decir</button>`}
    <button class="onb-pri" onclick="onbNext()" ${!_onbData.reto ? 'disabled' : ''}>Continuar →</button>
  </div>
</div>`;
}

window.onbReto = function(r) { _onbData.reto = r; _renderStep(); };

// ── PANTALLA 3 — ¿Con cuánto cuentan? ────────────────────────────────────────

function _tpl3() {
  const perfil     = (window.HOGAR && window.HOGAR.perfil) || {};
  const miembros   = Object.values(perfil.miembros || {}).filter(m => m.rol === 'adulto' && m.nombre);
  const tipoHogar  = _onbData.tipoHogar || (window.HOGAR && window.HOGAR.meta && window.HOGAR.meta.tipoHogar) || '';
  const esSoltero  = tipoHogar === 'soltero';
  const lbl1 = miembros[0] ? 'Ingreso de ' + miembros[0].nombre : 'Ingreso principal';
  const lbl2 = miembros[1] ? 'Ingreso de ' + miembros[1].nombre : 'Segundo ingreso';
  return `
<div class="onb-page">
  ${_prog(2)}
  <div class="onb-body">
    <div class="onb-emoji">💵</div>
    <h2 class="onb-title">${_tx('¿Con cuánto cuentas este mes?','¿Con cuánto cuentan este mes?')}</h2>
    <p class="onb-sub">${_tx('Solo el total que recibes. Los detalles los ajustas después.','Solo el total que llega al hogar. Los detalles los ajustan después.')}</p>
    <div class="onb-fields">
      <div class="onb-field">
        <label>${lbl1}</label>
        <div class="onb-iw"><span class="onb-pre">$</span>
          <input type="text" inputmode="decimal" id="oInc1"
            value="${_onbData.inc1 || ''}" placeholder="0"
            oninput="_onbData.inc1=parseFloat(this.value.replace(/[^0-9.]/g,''))||0"/>
        </div>
      </div>
      ${!esSoltero ? `
      <div class="onb-field">
        <label>${lbl2} <span class="onb-badge">opcional</span></label>
        <div class="onb-iw"><span class="onb-pre">$</span>
          <input type="text" inputmode="decimal" id="oInc2"
            value="${_onbData.inc2 || ''}" placeholder="0"
            oninput="_onbData.inc2=parseFloat(this.value.replace(/[^0-9.]/g,''))||0"/>
        </div>
      </div>` : ''}
    </div>
  </div>
  <div class="onb-foot">
    <button class="onb-skip" onclick="onbSkip()">Saltar por ahora</button>
    <button class="onb-pri" onclick="onbNext()">Continuar →</button>
  </div>
</div>`;
}

// ── CAMPO DE MONTO (P4, P5) ───────────────────────────────────────────────────

function _campo(id, key, label, badge) {
  return `
      <div class="onb-field">
        <label>${label}${badge ? ` <span class="onb-badge">${badge}</span>` : ''}</label>
        <div class="onb-iw"><span class="onb-pre">$</span>
          <input type="text" inputmode="decimal" id="${id}"
            value="${_onbData[key] || ''}" placeholder="0"
            oninput="_onbData.${key}=parseFloat(this.value.replace(/[^0-9.]/g,''))||0"/>
        </div>
      </div>`;
}

// ── PANTALLA 4 — Lo esencial (DA-35) ──────────────────────────────────────────
// Pregunta lo universal y, según los toggles de P1.5, empleada, educación y mascota.
// Seguros no va aquí: casi todos tienen mes fijo (DA-23).

function _tpl4() {
  const tieneVeh = _onbData.tieneVehiculo === true;
  return `
<div class="onb-page">
  ${_prog(3)}
  <div class="onb-body">
    <div class="onb-emoji">📌</div>
    <h2 class="onb-title">Lo esencial</h2>
    <p class="onb-sub">${_tx('Lo que necesitas cada mes para que la casa funcione, aunque varíe un poco.','Lo que necesitan cada mes para que la casa funcione, aunque varíe un poco.')}</p>
    <div class="onb-fields">
      ${_campo('oArr', 'arriendo',   '🏠 Arriendo o cuota del apartamento')}
      ${_campo('oSvc', 'servicios',  '💡 Servicios', 'total estimado — lo desglosas en Config')}
      ${_campo('oMrc', 'mercado',    '🧺 Mercado y loncheras', 'estimado')}
      ${_campo('oTrn', 'transporte', tieneVeh ? '🚗 Transporte' : '🚌 Transporte', 'total — gasolina, cuota, pasajes; lo desglosas en Config')}
      ${_onbData.tieneEmpleada === true ? _campo('oEmp', 'empleada', '🤝 Salario de la empleada', 'primas y cesantías en Config') : ''}
      ${_flagOn('tieneEducacion') ? _campo('oEdu', 'educacion', '📚 Educación', 'total mensual — lo desglosas en Config') : ''}
      ${_onbData.tieneMascotas === true ? _campo('oMas', 'mascota', '🐶 Mascotas', 'total mensual — lo desglosas en Config') : ''}
      ${_onbData.tieneSeguros === true ? `<p class="onb-fuera">🛡️ Seguros e impuestos no van aquí: casi todos se pagan una vez al año (SOAT, predial). ${_tx('Los configuras','Los configuran')} en Config, cada uno en su mes.</p>` : ''}
    </div>
  </div>
  <div class="onb-foot">
    <button class="onb-skip" onclick="onbSkip()">Saltar por ahora</button>
    <button class="onb-pri" onclick="onbNext()">Continuar →</button>
  </div>
</div>`;
}

// ── PANTALLA 5 — Lo que se puede ajustar (DA-35) ──────────────────────────────
// El ahorro va en un bloque aparte: no es lo primero que se recorta (DA-19).

function _tpl5() {
  return `
<div class="onb-page">
  ${_prog(4)}
  <div class="onb-body">
    <div class="onb-emoji">🎢</div>
    <h2 class="onb-title">Lo que se puede ajustar</h2>
    <p class="onb-sub">${_tx('Si un mes aprieta, aquí es donde puedes recortar.','Si un mes aprieta, aquí es donde pueden recortar.')}</p>
    <div class="onb-fields">
      ${_campo('oEnt', 'entrete', '🍿 Entretenimiento y salidas')}
      <div class="onb-sep">Y antes de todo lo demás</div>
      <div class="onb-ahorro-card">
        ${_campo('oAho', 'ahorro', `🐷 ¿Cuánto ${_tx('quieres','quieren')} guardar?`)}
        <p>El ahorro no es lo que sobra: ${_tx('sepáralo','sepárenlo')} primero, aunque sea poco.</p>
      </div>
    </div>
  </div>
  <div class="onb-foot">
    <button class="onb-skip" onclick="onbSkip()">Saltar por ahora</button>
    <button class="onb-pri" onclick="onbNext()">Ver resumen →</button>
  </div>
</div>`;
}

// ── DA-39 — ONBOARDING DIRECTO A LOS MONTOS ───────────────────────────────────
// Cuatro grupos por qué tan fijo es el gasto. Mockup aprobado: docs/mockups/onboarding-montos.html.

// Pantalla 4: lo que unos hogares pagan y otros no. Pantalla 6: lo que se recorta si un mes aprieta.
// Cada toggle, al prenderse, abre su monto ahí mismo. Seguros no lleva monto (DA-23).
const _COMPROMISOS = [
  { flag:'tieneTransporte', key:'transporte', icon:'🚌', name:'Transporte',          desc:'Pasajes, gasolina, apps',          campo:'Total al mes',   badge:'todo junto — lo desglosas en Config', vehiculo:true },
  { flag:'tieneEmpleada',   key:'empleada',   icon:'🤝', name:'Servicio Doméstico',  desc:'Empleada, niñera',                 campo:'Salario al mes', badge:'primas y cesantías en Config' },
  { flag:'tieneEducacion',  key:'educacion',  icon:'📚', name:'Educación',           desc:'Colegio, universidad, útiles',     campo:'Total al mes',   badge:'lo desglosas en Config' },
  { flag:'tieneSalud',      key:'salud',      icon:'💊', name:'Salud y belleza',     desc:'Droguería, citas, gimnasio, peluquería', campo:'Total al mes', badge:'lo desglosas en Config' },
  { flag:'tieneSeguros',                      icon:'🛡️', name:'Seguros e Impuestos', desc:'SOAT, predial, pólizas',           nota:true },
  { flag:'tieneMascotas',   key:'mascota',    icon:'🐶', name:'Mascotas',            desc:'Alimento, veterinario, vacunas',   campo:'Total al mes',   badge:'lo desglosas en Config' }
];
const _AJUSTABLES = [
  { flag:'tieneEntretenimiento', key:'entrete',   icon:'🍿', name:'Entretenimiento y salidas', desc:'Restaurantes, streaming, cine', campo:'Total al mes' },
  { flag:'tieneRegalos',         key:'regalos',   icon:'🎁', name:'Regalos y celebraciones',  desc:'Cumpleaños, fechas especiales', campo:'Total al mes' },
  { flag:'tieneVestuario',       key:'vestuario', icon:'👕', name:'Vestuario',                 desc:'Ropa, zapatos, uniformes',      campo:'Total al mes' }
];

// sinMonto: Actualizar nuestro hogar muestra solo el toggle (y el carro dentro de Transporte).
function _filaToggle(o, sinMonto) {
  const on = _flagOn(o.flag);
  let cuerpo = '';
  if (sinMonto) {
    // nada: sin monto ni nota
  } else if (on && o.nota) {
    cuerpo = `<div class="onb-nota">🛡️ Casi todos se pagan una vez al año. ${_tx('Los configuras','Los configuran')} en Config, cada uno en su mes.</div>`;
  } else if (on) {
    cuerpo = `<div class="onb-toggle-monto">${_campo('o_' + o.key, o.key, o.campo, o.badge)}</div>`;
  }
  if (on && o.vehiculo) {
    const v = _onbData.tieneVehiculo;
    cuerpo += `
      <div class="onb-carro"><span>${_tx('¿Tienes carro o moto?','¿Tienen carro o moto?')}</span>
        <div class="onb-carro-opts">
          <button class="${v === true ? 'sel' : ''}" onclick="onbCarro(true)">Sí</button>
          <button class="${v === false ? 'sel' : ''}" onclick="onbCarro(false)">No</button>
        </div>
      </div>`;
  }
  return `
      <div class="onb-toggle-row con-monto">
        <div class="onb-toggle-head" onclick="onbToggleMonto('${o.flag}')">
          <div class="onb-toggle-left"><span class="onb-toggle-icon">${o.icon}</span>
            <div><div class="onb-toggle-name">${o.name}</div><div class="onb-toggle-desc">${o.desc}</div></div></div>
          <div class="onb-toggle-sw${on ? ' on' : ''}"></div>
        </div>${cuerpo}
      </div>`;
}

// Prender o apagar repinta: el monto se abre o se cierra. Lo escrito ya está en _onbData (oninput).
window.onbToggleMonto = function(flag) {
  _onbData[flag] = !_flagOn(flag);
  _renderStep();
};
// ¿Carro o moto? sin contestar cuenta como No (=== true, como DA-35); con Transporte apagado
// tieneVehiculo se guarda en false (_flagsOnb).
window.onbCarro = function(v) { _onbData.tieneVehiculo = v; _renderStep(); };

function _pie(pri) {
  return `
  <div class="onb-foot">
    <button class="onb-skip" onclick="onbSkip()">Saltar por ahora</button>
    <button class="onb-pri" onclick="onbNext()">${pri || 'Continuar →'}</button>
  </div>`;
}

function _tplEsencial() {
  return `
<div class="onb-page">
  ${_prog(3)}
  <div class="onb-body">
    <div class="onb-emoji">📌</div>
    <h2 class="onb-title">Lo esencial</h2>
    <p class="onb-sub">${_tx('Lo que toda casa necesita para funcionar. ¿Cuánto te cuesta cada mes?','Lo que toda casa necesita para funcionar. ¿Cuánto les cuesta cada mes?')}</p>
    <div class="onb-fields">
      ${_campo('oArr', 'arriendo',  '🏠 Vivienda',     'arriendo o cuota, administración')}
      ${_campo('oSvc', 'servicios', '💡 Servicios',    'agua, luz, gas, internet, celular')}
      ${_campo('oMrc', 'mercado',   '🧺 Alimentación', 'mercado y loncheras')}
    </div>
  </div>${_pie()}
</div>`;
}

function _tplMas() {
  return `
<div class="onb-page">
  ${_prog(4)}
  <div class="onb-body">
    <div class="onb-emoji">🧩</div>
    <h2 class="onb-title">${_tx('¿Qué más pagas cada mes?','¿Qué más pagan cada mes?')}</h2>
    <p class="onb-sub">${_tx('Prende lo que tengas y escribe cuánto. Lo que no aplique, déjalo apagado.','Prendan lo que tengan y escriban cuánto. Lo que no aplique, déjenlo apagado.')}</p>
    <div class="onb-toggle-group">${_COMPROMISOS.map(o => _filaToggle(o)).join('')}</div>
  </div>${_pie()}
</div>`;
}

// El ahorro en pantalla propia, antes de lo que se recorta: págate primero (DA-19).
function _tplAhorro() {
  return `
<div class="onb-page">
  ${_prog(5)}
  <div class="onb-body">
    <div class="onb-emoji">🐷</div>
    <h2 class="onb-title">${_tx('Primero, lo tuyo','Primero, lo de ustedes')}</h2>
    <p class="onb-sub">${_tx('¿Cuánto quieres guardar cada mes?','¿Cuánto quieren guardar cada mes?')}</p>
    <div class="onb-fields">
      <div class="onb-ahorro-card">
        ${_campo('oAho', 'ahorro', '🐷 Ahorro del mes')}
        <p>El ahorro no es lo que sobra: ${_tx('sepáralo','sepárenlo')} primero, aunque sea poco.</p>
      </div>
    </div>
  </div>${_pie()}
</div>`;
}

function _tplAjustar() {
  return `
<div class="onb-page">
  ${_prog(6)}
  <div class="onb-body">
    <div class="onb-emoji">🎢</div>
    <h2 class="onb-title">Lo que se puede ajustar</h2>
    <p class="onb-sub">${_tx('Si un mes aprieta, aquí es donde puedes recortar. Prende lo que uses.','Si un mes aprieta, aquí es donde pueden recortar. Prendan lo que usen.')}</p>
    <div class="onb-toggle-group">${_AJUSTABLES.map(o => _filaToggle(o)).join('')}</div>
  </div>${_pie('Ver resumen →')}
</div>`;
}

// Actualizar nuestro hogar (DA-39): los mismos toggles de las pantallas 4 y 6, sin montos.
// Los montos se cambian en Config o en Reconfigurar.
function _tplCategorias() {
  const fila = o => _filaToggle(o, true);
  return `
<div class="onb-page">
  <div class="onb-solo-header">${_tx('Actualizar mi hogar','Actualizar nuestro hogar')}</div>
  <div class="onb-body">
    <div class="onb-emoji">🏡</div>
    <h2 class="onb-title">${_tx('¿Qué más pagas cada mes?','¿Qué más pagan cada mes?')}</h2>
    <p class="onb-sub">${_tx('Lo que apagues no aparece en la app. Los montos los cambias en Config.','Lo que apaguen no aparece en la app. Los montos los cambian en Config.')}</p>
    <div class="onb-toggle-group">${_COMPROMISOS.map(fila).join('')}</div>
    <div class="onb-sep">Lo que se puede ajustar</div>
    <div class="onb-toggle-group">${_AJUSTABLES.map(fila).join('')}</div>
  </div>
  <div class="onb-foot">
    <button class="onb-skip" onclick="cerrarOnboarding()">Cancelar</button>
    <button class="onb-pri" onclick="onbNext()">Guardar cambios</button>
  </div>
</div>`;
}

// ── RESUMEN ───────────────────────────────────────────────────────────────────

// DA-36: las cifras del resumen salen del presupuesto, no de los campos del onboarding.
// Se aplica lo del onboarding a una copia de D (misma función que al guardar), se filtra con los
// toggles de P1.5 y se suma con calcPresupuestoBase del mes actual, igual que Cómo vamos.
// Ingresos y gastos del mes actual de un presupuesto, como Cómo vamos (DA-36). flags opcional:
// sin flags filtra con el perfil guardado. Lo usan el resumen del onboarding y el banner del segundo miembro.
function _totalesPresupuesto(pres, flags) {
  const cats = filtrarCategoriasPorPerfil((pres && pres.categories) || [], flags);
  return {
    inc:    ((pres && pres.income) || []).reduce((s, r) => s + (r.value || 0), 0),
    gastos: cats.reduce((s, c) => s + planItems(c).reduce((ss, r) => ss + calcPresupuestoBase(r, curM), 0), 0)
  };
}

function _totalesResumen() {
  const copia = JSON.parse(JSON.stringify((D && D.categories) ? D : defD()));
  _aplicarOnbDataAD(copia);
  return _totalesPresupuesto(copia, _flagsOnb());
}

function _tplResumen() {
  const { inc, gastos } = _totalesResumen();
  // Lo escrito en estas pantallas: si difiere del total real, una línea lo aclara.
  // DA-35 y DA-39: los montos de toggle solo cuentan si el toggle está prendido (el valor puede venir precargado).
  const si = (flag, key) => _flagOn(flag) ? (_onbData[key] || 0) : 0;
  const sumaOnb = (_onbData.arriendo  || 0) + (_onbData.servicios || 0) +
                 (_onbData.mercado   || 0) + (_onbData.ahorro    || 0) +
                 si('tieneTransporte',      'transporte') +
                 si('tieneEmpleada',        'empleada') +
                 si('tieneEducacion',       'educacion') +
                 si('tieneSalud',           'salud') +
                 si('tieneMascotas',        'mascota') +
                 si('tieneEntretenimiento', 'entrete') +
                 si('tieneRegalos',         'regalos') +
                 si('tieneVestuario',       'vestuario');
  const incOnb = (_onbData.inc1 || 0) + (_onbData.inc2 || 0);
  const incluyeMas = gastos !== sumaOnb || inc !== incOnb;
  const libre  = inc - gastos;
  const pct    = inc > 0 ? Math.round((gastos / inc) * 100) : 0;

  let insight = '';
  if (inc > 0) {
    if (pct > 100) insight = `⚠️ Los gastos planeados superan los ingresos. ${_tx('Ajusta algún valor antes de guardar.','Ajusten algún valor antes de guardar.')}`;
    else if (pct > 90) insight = `📊 ${_tx('Estás muy ajustado.','Están muy ajustados.')} Cualquier gasto extra puede desequilibrar el mes.`;
    else if (_onbData.reto === 'ahorro' && !_onbData.ahorro) insight = `💡 ${_tx('Pusiste ahorro en cero — configúralo aunque sea con poco para crear el hábito.','Pusieron ahorro en cero — configúrenlo aunque sea con poco para crear el hábito.')}`;
    else if (libre > inc * 0.2) insight = `🎉 Buen margen disponible. ${_tx('Registra los gastos diarios para ver la foto completa.','Registren los gastos diarios para ver la foto completa.')}`;
    else insight = `📋 Presupuesto base listo. ${_tx('Registra los gastos diarios para entender en qué se va el dinero.','Registren los gastos diarios para entender en qué se va el dinero.')}`;
  }

  // Invitación solo si hay un miembro y el hogar no es de una persona (DA-37)
  const miembros = Object.keys((window.HOGAR && window.HOGAR.miembros) || {}).length;
  const quien    = conQuienSeComparte(_onbData.tipoHogar);
  const invHtml  = miembros < 2 && quien ? `
  <div class="onb-inv">
    <p>¿Quieres invitar a ${quien} para que revisen esto juntos?</p>
    <div style="display:flex;gap:.5rem;flex-wrap:wrap;">
      <button class="onb-sec" onclick="mostrarCodigoInv()">Compartir código</button>
      <button class="onb-ghost" onclick="this.closest('.onb-inv').style.display='none'">Lo hago después</button>
    </div>
  </div>` : '';

  return `
<div class="onb-page">
  <div class="onb-body" style="padding-top:1.5rem;">
    <div class="onb-emoji">✅</div>
    <h2 class="onb-title">Así queda el mes</h2>
    ${inc > 0 ? `
    <div class="onb-res-row">
      <div class="onb-res-card"><span class="onb-rl">${_tx('Ingresa','Ingresan')}</span><span class="onb-rv g">${fmt(inc)}</span></div>
      <div class="onb-res-card"><span class="onb-rl">Se van</span><span class="onb-rv">${fmt(gastos)}</span></div>
      <div class="onb-res-card"><span class="onb-rl">${_tx('Te queda','Les queda')}</span><span class="onb-rv ${libre >= 0 ? 'g' : 'r'}">${fmt(libre)}</span></div>
    </div>
    ${pct > 0 ? `<div class="onb-bar-wrap">
      <div class="onb-bar-fill" style="width:${Math.min(pct,100)}%;background:${pct>100?'#D85A30':pct>85?'#BA7517':'#1D9E75'};"></div>
    </div>
    <span style="font-size:.72rem;color:#9b9b97;display:block;text-align:right;margin-top:.2rem;">${pct}% comprometido</span>` : ''}
    ${incluyeMas ? `<p class="onb-res-nota">${_tx('Incluye todo tu presupuesto, no solo lo de estas pantallas.','Incluye todo su presupuesto, no solo lo de estas pantallas.')}</p>` : ''}
    ${insight ? `<p class="onb-insight">${insight}</p>` : ''}
    ` : `<p class="onb-sub">Saltaron los números — pueden configurarlos desde ⚙️ Config en cualquier momento.</p>`}
    ${invHtml}
  </div>
  <div class="onb-foot" style="border-top:1px solid var(--color-border);margin-top:1rem;">
    <button class="onb-skip" onclick="cerrarOnboarding()">Cancelar</button>
    <button class="onb-pri" onclick="guardarPresupuestoBase()">Guardar y empezar →</button>
  </div>
</div>`;
}

window.mostrarCodigoInv = function() {
  const codigo = window.HOGAR && window.HOGAR.codigoHogar;
  if (!codigo) return;
  if (navigator.clipboard) {
    navigator.clipboard.writeText(codigo)
      .then(() => toast('📋 Código copiado: ' + codigo))
      .catch(() => toast('Código del hogar: ' + codigo));
  } else {
    toast('Código del hogar: ' + codigo);
  }
};

// ── NAVEGACIÓN ────────────────────────────────────────────────────────────────

// Siguiente pantalla después de la actual (Siguiente y Saltar avanzan igual desde P2 en adelante).
// DA-39: P2 → P3 → 41 → 42 → 43 → 44 → resumen. Reconfigurar entra en P3.
function _siguiente() {
  if (_onbStep === 3)  return 41;
  if (_onbStep === 44) return 99;
  if (_onbStep >= 41)  return _onbStep + 1;
  return _onbStep >= 5 ? 99 : _onbStep + 1;
}

window.onbNext = function() {
  _leerCampos(_onbStep);
  if (_onbStep === 1)  { _onbStep = 45; _renderStep(); return; }   // Actualizar nuestro hogar
  if (_onbStep === 45) { guardarPresupuestoBase(); return; }
  if (_onbStep === 15) {
    if (_onbData._soloFlags) { guardarPresupuestoBase(); return; }
    _onbStep = _onbData._orig ? 3 : 2; _renderStep(); return; // Reconfigurar salta P2 (DA-37)
  }
  if (_onbStep === 2 && _onbData._soloMeta) { guardarPresupuestoBase(); return; }
  _onbStep = _siguiente();
  _renderStep();
};

window.onbSkip = function() {
  if (_onbStep === 15) {
    if (_onbData._soloFlags) { guardarPresupuestoBase(); return; }
    _onbStep = _onbData._orig ? 3 : 2; _renderStep(); return; // Reconfigurar salta P2 (DA-37)
  }
  if (_onbStep === 2 && _onbData._soloMeta) { guardarPresupuestoBase(); return; }
  _onbStep = _siguiente();
  _renderStep();
};

function _leerCampos(step) {
  const g = id => {
    const el = document.getElementById(id);
    return el ? (parseFloat(el.value.replace(/[^0-9.]/g, '')) || 0) : 0;
  };
  if (step === 3) { _onbData.inc1 = g('oInc1'); _onbData.inc2 = g('oInc2'); }
  // Campos de toggle (DA-35): si no se renderizaron, se conserva lo que había.
  const gSi = (id, key) => { if (document.getElementById(id)) _onbData[key] = g(id); };
  if (step === 4) {
    _onbData.arriendo   = g('oArr');
    _onbData.servicios  = g('oSvc');
    _onbData.mercado    = g('oMrc');
    _onbData.transporte = g('oTrn');
    gSi('oEmp', 'empleada');
    gSi('oEdu', 'educacion');
    gSi('oMas', 'mascota');
  }
  if (step === 5) {
    _onbData.entrete = g('oEnt');
    _onbData.ahorro  = g('oAho');
  }
}

// ── GUARDAR ───────────────────────────────────────────────────────────────────

window.guardarPresupuestoBase = async function() {
  const soloFlags = _onbData._soloFlags === true;
  const conTipo   = _onbData._conTipo   === true; // Actualizar mi hogar: también guarda tipoHogar
  const soloMeta  = _onbData._soloMeta  === true;
  const esFlujoParcial = soloFlags || soloMeta;
  if (!esFlujoParcial) _aplicarOnbDataAD();
  const cH = window.HOGAR && window.HOGAR.codigoHogar;
  if (cH) {
    try {
      const updates = {};
      // Quién guarda: el banner del segundo miembro nombra a esta persona (DA-37)
      const yo = { uid: window.UID,
                   nombre: (window.HOGAR.miembros && window.HOGAR.miembros[window.UID] && window.HOGAR.miembros[window.UID].nombre)
                           || (window.CURRENT_USER && window.CURRENT_USER.nombre) || '' };
      // Flujo completo o Reconfigurar presupuesto
      if (!esFlujoParcial) {
        updates['meta/presupuestoBase'] = true;
        updates['meta/configuradoPor']  = yo;
        // Reconfigurar (_orig) no escribe el reto: no lo pregunta (DA-37)
        if (_onbData.reto && !_onbData._orig) updates['meta/reto'] = _onbData.reto;
      }
      // Guardar tipoHogar: flujo completo, Reconfigurar o Actualizar mi hogar
      if ((conTipo || !esFlujoParcial) && _onbData.tipoHogar) {
        updates['meta/tipoHogar'] = _onbData.tipoHogar;
        if (window.HOGAR.meta) window.HOGAR.meta.tipoHogar = _onbData.tipoHogar;
      }
      // Guardar reto: soloMeta o flujo completo
      if (soloMeta && _onbData.reto) {
        updates['meta/reto'] = _onbData.reto;
      }
      // Quién eligió el reto, cada vez que se guarda (Jaime, sesión v2.4: opción B)
      if (updates['meta/reto']) updates['meta/retoPor'] = yo;
      // Guardar flags de perfil: soloFlags o flujo completo/reconfigurar
      if (!soloMeta) {
        // DA-35 y DA-39: se guardan los diez como true o false explícito — un toggle sin tocar queda
        // en false. Los flujos que no preguntan los cinco de DA-39 los precargan como el hogar los ve.
        const flags = _flagsOnb();
        Object.keys(flags).forEach(k => { updates['perfil/' + k] = flags[k]; });
        updates['perfil/perfilCompleto'] = true;
        window.HOGAR.perfil = Object.assign(window.HOGAR.perfil || {}, flags, { perfilCompleto: true });
      }
      await db.ref(`hogares/${cH}`).update(updates);
      // La copia en memoria tiene que quedar igual a Firebase: si no, el siguiente flujo
      // (Reconfigurar, Cambiar mi meta) precarga el reto viejo y lo vuelve a escribir.
      if (updates['meta/reto'] && window.HOGAR.meta) window.HOGAR.meta.reto = updates['meta/reto'];
      if (updates['meta/presupuestoBase'] && window.HOGAR.meta) window.HOGAR.meta.presupuestoBase = true;
      if (updates['meta/configuradoPor'] && window.HOGAR.meta) window.HOGAR.meta.configuradoPor = yo;
      if (updates['meta/retoPor'] && window.HOGAR.meta) window.HOGAR.meta.retoPor = yo;
    } catch(e) { console.error('guardarPresupuestoBase:', e); }
  }
  if (!esFlujoParcial) save();
  // Reconfigurar (_orig) no es un onboarding nuevo: no se registra (Fase 52)
  if (!esFlujoParcial && !_onbData._orig && typeof trackEvent === 'function') trackEvent('onboarding_completado');
  cerrarOnboarding();
  toast('✅ Guardado');
  if (typeof renderAll === 'function') renderAll();
  if (!esFlujoParcial) renderConfigPresupuesto();
  // "Mi hogar" muestra tipo y reto, y las acciones dicen mi/nuestro según el tipo: se repintan siempre.
  if (typeof renderConfigHogar         === 'function') renderConfigHogar();
  if (typeof renderConfigHogarAcciones === 'function') renderConfigHogarAcciones();
  verificarRecordatorioPresupuesto();
};

// T: presupuesto sobre el que se escribe. Sin argumento es D (guardar); el resumen pasa una copia
// para calcular sus cifras con la misma lógica, sin tocar D (DA-36).
function _aplicarOnbDataAD(T) {
  if (!T) {
    if (!D || !D.categories) D = defD();
    T = D;
  }

  const perfil   = (window.HOGAR && window.HOGAR.perfil) || {};
  const miembros = Object.values(perfil.miembros || {}).filter(m => m.rol === 'adulto' && m.nombre);

  // Reconfigurar trae _orig (lo precargado): solo se escribe lo que la persona cambió.
  // Onboarding inicial (sin _orig): se escribe todo lo que tenga valor, como siempre.
  // Antes Reconfigurar reescribía todo: Agua y Energía absorbía Gas + Internet sin quitarlos
  // (confirmado en campo, SNBDPA dic 2026) e Ingresos se reconstruía desde cero.
  const orig   = _onbData._orig || null;
  const cambio = key => !orig || (_onbData[key] || 0) !== (orig[key] || 0);

  // Ingresos
  if (!orig) {
    T.income = [];
    if (_onbData.inc1) {
      T.income.push({ label: miembros[0] ? 'Ingreso ' + miembros[0].nombre : 'Ingreso principal', value: _onbData.inc1, fixed: true });
    }
    if (_onbData.inc2) {
      T.income.push({ label: miembros[1] ? 'Ingreso ' + miembros[1].nombre : 'Segundo ingreso', value: _onbData.inc2, fixed: true });
    }
    if (!T.income.length) T.income = buildIncomeFromPerfil(perfil);
    if (!T.income.find(r => r.label === 'Otros ingresos'))
      T.income.push({ label: 'Otros ingresos', value: 0, fixed: false });
  } else {
    // Conserva nombres y demás filas (Otros ingresos incluido): solo cambia el valor tocado.
    // Mismas posiciones que lee _leerDActual (income[0] e income[1]).
    if (!T.income) T.income = [];
    const setInc = (i, val, labelDef) => {
      if (T.income[i]) T.income[i].value = val;
      else if (val) T.income.push({ label: labelDef, value: val, fixed: true });
    };
    if (cambio('inc1')) setInc(0, _onbData.inc1 || 0, 'Ingreso principal');
    if (cambio('inc2')) setInc(1, _onbData.inc2 || 0, 'Segundo ingreso');
  }

  // Helper para poner budget en un ítem de una categoría.
  // En Reconfigurar un 0 también se escribe: la persona borró el valor a propósito.
  const setBudget = (catName, itemLabel, val) => {
    if (!val && !orig) return;
    const cat = T.categories.find(c => c.name.includes(catName));
    if (!cat) return;
    const item = cat.items.find(it => it.label === itemLabel);
    if (item) item.budget = val || 0;
  };

  if (cambio('arriendo'))   setBudget('Vivienda',   'Arriendo / Hipoteca',     _onbData.arriendo);
  // Servicios: el total va a Agua y Energía (todo hogar la tiene); Gas e Internet a 0,
  // porque no todos los hogares los tienen y el total ya los incluye. Se desglosa en Config.
  if (cambio('servicios')) {
    setBudget('Vivienda', 'Agua y Energía', _onbData.servicios);
    if (orig) { setBudget('Vivienda', 'Gas', 0); setBudget('Vivienda', 'Internet', 0); }
  }
  // Transporte es un total, como Servicios (DA-35, ajuste Fase 56): gasolina, cuota y pasajes.
  // Con vehículo va a Combustible; sin vehículo a Transporte Público, porque Combustible se oculta
  // sin vehículo (filtrarItemsPorPerfil). En Reconfigurar, si cambia el total o el flag de vehículo,
  // va completo al ítem que corresponde y los otros dos quedan en 0. Se desglosa en Config.
  const conVeh   = _onbData.tieneVehiculo === true;
  const ITEMS_TRN = ['Combustible', 'Transporte Público', 'Cuota Crédito / Leasing'];
  const itemTrn  = conVeh ? 'Combustible' : 'Transporte Público';
  // DA-39: Transporte es un toggle; apagado no se toca (el valor se conserva).
  if (_flagOn('tieneTransporte') && (cambio('transporte') || (orig && orig._vehOrig !== conVeh))) {
    setBudget('Transporte', itemTrn, _onbData.transporte);
    if (orig) ITEMS_TRN.filter(l => l !== itemTrn).forEach(l => setBudget('Transporte', l, 0));
  }
  if (cambio('mercado') && (orig || _onbData.mercado)) {
    // El residuo va al último ítem: la suma da exactamente lo escrito (antes 500.000 → 500.001).
    const tercio = Math.round((_onbData.mercado || 0) / 3);
    setBudget('Alimentación', 'Frutas y Verduras', tercio);
    setBudget('Alimentación', 'Aseo y Víveres',    tercio);
    setBudget('Alimentación', 'Loncheras',          (_onbData.mercado || 0) - 2 * tercio);
  }
  // DA-39: Entretenimiento es un toggle. El total va a Salidas, como antes; no se reparte.
  if (_flagOn('tieneEntretenimiento') && cambio('entrete'))
    setBudget('Entretenimiento y Salidas', 'Salidas', _onbData.entrete);
  if (cambio('ahorro'))     setBudget('Ahorro',                    'Ahorro Programado', _onbData.ahorro);

  // DA-35: campos de toggle. Con el toggle apagado no se tocan (el valor se conserva).
  // Mascotas es un total (ajuste Fase 56): va a Alimento hasta repartirlo en Config.
  if (_onbData.tieneEmpleada === true && cambio('empleada'))
    setBudget('Servicio Doméstico', 'Salario', _onbData.empleada);
  // Educación es un total, como Servicios (DA-32): va completo a Colegio y, en Reconfigurar,
  // Universidad, Jardín y Extracurriculares quedan en 0. Matrícula no entra: suele ser anual.
  if (_flagOn('tieneEducacion') && cambio('educacion')) {
    setBudget('Educación', 'Colegio', _onbData.educacion);
    if (orig) {
      setBudget('Educación', 'Universidad', 0);
      setBudget('Educación', 'Jardín', 0);
      setBudget('Educación', 'Actividades Extracurriculares', 0);
    }
  }
  if (_onbData.tieneMascotas === true && cambio('mascota'))
    setBudget('Mascotas', 'Alimento', _onbData.mascota);

  // DA-39: Salud, Regalos y Vestuario son totales, como Educación: van completos a un ítem y, en
  // Reconfigurar, los demás que _leerDActual suma quedan en 0. Se desglosan en Config.
  // Salud no toca Gimnasio, Peluquería ni Servicios Estéticos: no entran en el total.
  const total = (flag, key, cat, item, otros) => {
    if (!_flagOn(flag) || !cambio(key)) return;
    setBudget(cat, item, _onbData[key]);
    if (orig) otros.forEach(l => setBudget(cat, l, 0));
  };
  total('tieneSalud',     'salud',     'Salud',     'Droguería', ['Medicina Prepagada', 'Cita Médica', 'Cita Pediátrica']);
  total('tieneRegalos',   'regalos',   'Regalos',   'Regalos',   ['Celebraciones']);
  total('tieneVestuario', 'vestuario', 'Vestuario', 'Ropa',      ['Zapatos', 'Uniformes']);
}

// ── RECORDATORIO "AÚN NO TIENEN PRESUPUESTO" (DA-37) ──────────────────────────
// Reemplaza el banner "✨ Nueva función disponible". Lo ve cualquier miembro mientras falte
// meta/presupuestoBase; abre el onboarding en P1.5. "Después" lo oculta hasta la próxima apertura.
// Llamado desde app.js en onHogarReady() y al guardar el presupuesto.

function verificarRecordatorioPresupuesto() {
  const el   = document.getElementById('recordatorioPresupuesto');
  const meta = window.HOGAR && window.HOGAR.meta;
  if (!el || !meta) return;
  if (meta.presupuestoBase) { el.style.display = 'none'; el.innerHTML = ''; return; }
  const uno = meta.tipoHogar === 'soltero';
  const t   = (a, b) => uno ? a : b;
  el.innerHTML = `
  <div class="rec-pres">
    <div class="rec-pres-t"></div>
    <div class="rec-pres-b">${t('Ármalo para ver si te alcanza el mes.', 'Ármenlo para ver si les alcanza el mes.')} Son pocas pantallas.</div>
    <div class="rec-pres-btns">
      <button class="onb-pri sm" onclick="iniciarOnboarding()">Armarlo ahora →</button>
      <button class="onb-ghost sm" onclick="document.getElementById('recordatorioPresupuesto').style.display='none'">Después</button>
    </div>
  </div>`;
  // Quien se unió lee quién creó el hogar; el nombre va como texto, no como HTML.
  const creador = meta.creadoPor && meta.creadoPor !== window.UID && meta.nombreCreador;
  el.querySelector('.rec-pres-t').textContent = creador
    ? `${meta.nombreCreador} creó el hogar, pero aún no tienen presupuesto`
    : t('Aún no tienes presupuesto', 'Aún no tienen presupuesto');
  el.style.display = 'block';
}

// ── BANNER MIEMBRO 2 ──────────────────────────────────────────────────────────
// DA-37: lo ve todo miembro distinto de quien configuró el presupuesto. Muestra las cifras del mes
// (desde D, como DA-36) y el reto con quien lo eligió, y pregunta una sola cosa: los números.
// verificarBannerMiembro2 decide si aplica; renderBannerMiembro2 pinta, y lo llama también
// renderAll() (finanzas.js), porque D puede llegar después.

let _bannerM2 = null; // { autor, reto, retoYo, retoAutor, tipoHogar } mientras el banner aplica

function renderBannerMiembro2() {
  const banner = document.getElementById('bannerMiembro2');
  if (!banner) return;
  if (!_bannerM2) { banner.style.display = 'none'; return; }
  if (!D || !D.income) return; // sin presupuesto cargado todavía: renderAll lo vuelve a llamar
  const { inc, gastos } = _totalesPresupuesto(D);
  const libre = inc - gastos;
  const b = _bannerM2;
  const retoTxt = b.reto ? retoTexto(b.reto, b.tipoHogar) : null;
  const retoLinea = !retoTxt ? '' : b.retoYo ? `Reto que elegiste: «${retoTxt}»`
    : b.retoAutor ? `Reto que eligió ${escHtml(b.retoAutor)}: «${retoTxt}»`
    : `Reto del hogar: «${retoTxt}»`; // reto anterior a meta/retoPor: no se adivina quién lo eligió
  banner.innerHTML = `
  <div class="banner-m2">
    <div class="banner-m2-txt"><strong>${escHtml(b.autor)}</strong> armó el presupuesto del mes.</div>
    <div class="m2-row">
      <div class="m2-card"><span class="m2-k">Ingresan</span><span class="m2-v g">${fmt(inc)}</span></div>
      <div class="m2-card"><span class="m2-k">Se van</span><span class="m2-v">${fmt(gastos)}</span></div>
      <div class="m2-card"><span class="m2-k">Les queda</span><span class="m2-v ${libre >= 0 ? 'g' : 'r'}">${fmt(libre)}</span></div>
    </div>
    ${retoLinea ? `<div class="m2-reto">${retoLinea}</div>` : ''}
    <div class="m2-q">¿Estás de acuerdo con estos números?</div>
    <div class="banner-m2-btns">
      <button class="onb-pri sm" onclick="bannerAcuerdo()">Se ve bien 👍</button>
      <button class="onb-sec sm" onclick="bannerAjuste()">Tengo un ajuste</button>
    </div>
  </div>`;
  banner.style.display = 'block';
}

window.bannerAcuerdo = async function() {
  const uid = firebase.auth(firebase.app('fp')).currentUser?.uid;
  const cH  = window.HOGAR && window.HOGAR.codigoHogar;
  if (uid && cH) {
    try { await db.ref(`hogares/${cH}/miembros/${uid}/acuerdoPresupuesto`).set(true); }
    catch(e) { console.error(e); }
  }
  _bannerM2 = null;
  document.getElementById('bannerMiembro2').style.display = 'none';
  toast('✅ ¡Están sincronizados!');
};

window.bannerAjuste = function() {
  _bannerM2 = null;
  document.getElementById('bannerMiembro2').style.display = 'none';
  if (typeof go === 'function') go('c');
  toast('💬 Ajusta los valores en Config > Presupuesto');
};

// ── CONFIG — SECCIÓN PRESUPUESTO BASE ─────────────────────────────────────────

async function renderConfigPresupuesto() {
  const el = document.getElementById('budgetConfig');
  if (!el) return;

  // DA-18: Config es vista anual — cargar budget máximo de todos los meses
  // para mostrar el valor real de ítems de fecha fija (SOAT, predial, cesantías, primas)
  const MESES_CORTO = ['Ene','Feb','Mar','Abr','May','Jun','Jul','Ago','Sep','Oct','Nov','Dic'];
  // datosMeses[m] = array de categorías del mes m (con ítems completos)
  const datosMeses = Array(12).fill(null);
  const budgetAnual = {}; // { 'CatName|ItemLabel': maxBudget }

  try {
    const snapsMeses = await Promise.all(
      Array.from({ length: 12 }, (_, m) =>
        db.ref(dKey(curY, m)).once('value')
      )
    );
    snapsMeses.forEach((snap, m) => {
      const d = snap.val();
      if (!d || !d.categories) return;
      // Guardar datos completos del mes para cálculos de totales
      datosMeses[m] = d.categories;
      // Poblar budgetAnual con el máximo por ítem (para mostrar valores en el acordeón)
      d.categories.forEach(cat => {
        (cat.items || []).forEach(item => {
          const key = `${cat.name}|${item.label}`;
          const prev = budgetAnual[key] || 0;
          if ((item.budget || 0) > prev) budgetAnual[key] = item.budget;
        });
      });
    });
  } catch(e) {
    console.warn('renderConfigPresupuesto: no se pudieron cargar todos los meses', e);
  }

  // Presupuesto no configurado si no hay ningún budget > 0 en ningún mes
  const tieneBudget = Object.keys(budgetAnual).length > 0;
  if (!tieneBudget) {
    el.innerHTML = `
    <p class="cfg-empty">No hay presupuesto configurado todavía.</p>
    <button class="btn-primary" style="margin-top:.5rem;" onclick="iniciarOnboarding()">
      Configurar presupuesto base
    </button>`;
    return;
  }

  const getBudget = (catName, itemLabel, fallback) => {
    const key = `${catName}|${itemLabel}`;
    return budgetAnual[key] || fallback || 0;
  };

  // A3: Config solo muestra las categorías que aplican al perfil del hogar
  const catsVisibles = filtrarCategoriasPorPerfil(D.categories || []);

  // Total mes actual — ítems de catsVisibles aplicando calcPresupuestoBase para curM
  const totalMes = catsVisibles.reduce((s, cat) =>
    s + planItems(cat).reduce((cs, r) => {
      const b = getBudget(cat.name, r.label, r.budget);
      return cs + calcPresupuestoBase({ ...r, budget: b }, curM);
    }, 0), 0);

  // Total año — mismos ítems, iterando los 12 meses
  const totalAnio = Array.from({ length: 12 }, (_, m) =>
    catsVisibles.reduce((s, cat) =>
      s + planItems(cat).reduce((cs, r) => {
        const b = getBudget(cat.name, r.label, r.budget);
        return cs + calcPresupuestoBase({ ...r, budget: b }, m);
      }, 0), 0)
  ).reduce((a, b) => a + b, 0);

  const cats = catsVisibles.map((cat) => {
    // ci es el índice en D.categories (no en catsVisibles) — necesario para abrirModalCategoria
    const ci = D.categories.findIndex(c => c.name === cat.name);
    const items = planItems(cat);
    const total = items.reduce((s, r) => s + getBudget(cat.name, r.label, r.budget), 0);
    const sinDef = total === 0;
    const itemRows = items.map((r, ri) => {
      const tieneMes = r.months && r.months.length;
      const mesBadge = tieneMes
        ? `<span class="cfg-freq-badge" style="border-color:var(--color-primary);color:var(--color-primary);">${MESES_CORTO[r.months[0]]}</span>`
        : '';
      const freqBadge = !tieneMes && r.frecuencia && r.frecuencia !== 'mensual'
        ? `<span class="cfg-freq-badge">${r.frecuencia}</span>` : '';
      const badge = mesBadge || freqBadge;
      const budget = getBudget(cat.name, r.label, r.budget);
      return `
      <div class="cfg-item-row">
        <span class="cfg-item-lbl">${r.label}${badge}</span>
        <span class="cfg-item-right"><span class="cfg-item-val">${budget ? fmt(budget) : '—'}</span></span>
      </div>`;
    }).join('');

    return `
    <div class="cfg-cat-item${sinDef ? ' cfg-cat-undef' : ''}">
      <div class="cfg-cat-hdr" onclick="cfgCatToggle(${ci})">
        <span class="cfg-cat-name">${cat.name}</span>
        <span class="cfg-cat-right">
          <span class="cfg-cat-tot">${sinDef ? 'Sin definir' : fmt(total)}</span>
          <span class="cfg-cat-chev" id="cfg-cat-chev-${ci}">▾</span>
        </span>
      </div>
      <div class="cfg-cat-body cfg-collapsed" id="cfg-cat-body-${ci}">
        ${itemRows}
        <div style="display:flex;justify-content:flex-end;padding-top:6px;">
          <button class="cfg-edit-cat-btn" onclick="abrirModalCategoria(${ci})">✏️ Editar categoría</button>
        </div>
      </div>
    </div>`;
  }).join('');

  el.innerHTML = cats + `
  <div class="cfg-bud-footer">
    <div class="cfg-bud-footer-row">
      <span class="cfg-bud-total">Total mes (${MESES_CORTO[curM]})</span>
      <span class="cfg-mono cfg-bud-mes">${fmt(totalMes)}</span>
    </div>
    <div class="cfg-bud-footer-row">
      <span class="cfg-bud-total">Total año</span>
      <span class="cfg-mono">${fmt(totalAnio)}</span>
    </div>
  </div>`;
}

window.cfgCatToggle = function(ci) {
  const body = document.getElementById('cfg-cat-body-' + ci);
  const chev = document.getElementById('cfg-cat-chev-' + ci);
  if (!body) return;
  body.classList.toggle('cfg-collapsed');
  if (chev) chev.classList.toggle('cfg-chev-closed');
};

// ── MODAL EDITAR CATEGORÍA ────────────────────────────────────────────────────

window.abrirModalCategoria = function(ci) {
  const cat = D && D.categories && D.categories[ci];
  if (!cat) return;

  // Cruzar defD() + D para mostrar todos los ítems posibles de la categoría
  const defCat   = defD().categories.find(c => c.name === cat.name);
  const defItems = defCat ? defCat.items : [];
  const itemsD   = planItems(cat);

  // Lista completa: primero los de defD, luego legacy/custom de D
  const items = defItems.map(di => {
    const found = itemsD.find(r => r.label === di.label);
    return found || { ...di, budget: 0 };
  });
  itemsD.forEach(r => {
    if (!items.find(i => i.label === r.label)) items.push(r);
  });

  const MESES = ['Ene','Feb','Mar','Abr','May','Jun','Jul','Ago','Sep','Oct','Nov','Dic'];
  const freqs = ['mensual','bimestral','trimestral','semestral','anual'];

  const rows = items.map((r) => {
    const ri = (D.categories[ci].items || []).findIndex(it => it.label === r.label);
    const tieneMes  = r.months && r.months.length;
    const mesActual = tieneMes ? r.months[0] : null;
    const control = tieneMes
      ? `<select class="cfg-freq-sel" style="border-color:var(--color-primary);background:rgba(29,158,117,.07);color:var(--color-primary);"
           onchange="updMesModal(${ci},'${r.label}',this.value)">
           ${MESES.map((m, idx) => `<option value="${idx}"${idx === mesActual ? ' selected' : ''}>${m}</option>`).join('')}
         </select>`
      : `<select class="cfg-freq-sel" onchange="updFrecuenciaModal(${ci},'${r.label}',this.value)">
           ${freqs.map(f => `<option value="${f}"${(r.frecuencia||'mensual')===f?' selected':''}>${f}</option>`).join('')}
         </select>`;
    return `
    <div class="cfg-modal-row">
      <label class="cfg-modal-lbl">${r.label}${tieneMes ? ` <span style="font-size:10px;color:var(--color-primary);">(${MESES[r.months[0]]})</span>` : ''}</label>
      <div style="display:flex;gap:6px;align-items:center;">
        <div class="onb-iw" style="flex:1;"><span class="onb-pre">$</span>
          <input type="text" inputmode="decimal"
            value="${r.budget || ''}" placeholder="0"
            oninput="updBudgetModal(${ci},'${r.label}',this.value)" />
        </div>
        ${control}
      </div>
    </div>`;
  }).join('');

  const modal = document.getElementById('cfgCatModal');
  if (!modal) return;
  document.getElementById('cfgCatModalTitle').textContent = cat.name;
  document.getElementById('cfgCatModalBody').innerHTML = rows;
  modal.style.display = 'flex';
};

// Helper: obtener o crear ítem en D por label
function _getOrCreateItem(ci, label) {
  if (!D.categories || !D.categories[ci]) return -1;
  let ri = D.categories[ci].items.findIndex(it => it.label === label);
  if (ri < 0) {
    const defCat  = defD().categories.find(c => c.name === D.categories[ci].name);
    const defItem = defCat && defCat.items.find(it => it.label === label);
    D.categories[ci].items.push(defItem
      ? { ...defItem, value: 0, budget: 0 }
      : { label, value: 0, budget: 0, fixed: false });
    ri = D.categories[ci].items.length - 1;
  }
  return ri;
}

window.updBudgetModal = function(ci, label, val) {
  const ri = _getOrCreateItem(ci, label);
  if (ri < 0) return;
  D.categories[ci].items[ri].budget = parseFloat((val||'').replace(/[^0-9.]/g,'')) || 0;
  recalc(); save();
};

window.updFrecuenciaModal = function(ci, label, val) {
  const ri = _getOrCreateItem(ci, label);
  if (ri < 0) return;
  D.categories[ci].items[ri].frecuencia = val;
  recalc(); save();
};

window.updMesModal = function(ci, label, val) {
  const ri = _getOrCreateItem(ci, label);
  if (ri < 0) return;
  D.categories[ci].items[ri].months = [parseInt(val)];
  recalc(); save();
};

window.cerrarModalCategoria = function() {
  const modal = document.getElementById('cfgCatModal');
  if (modal) modal.style.display = 'none';
  renderConfigPresupuesto();
  if (typeof renderIngresosConfig === 'function') renderIngresosConfig();
};

window.updFrecuencia = function(ci, ri, val) {
  if (D.categories && D.categories[ci] && D.categories[ci].items[ri]) {
    D.categories[ci].items[ri].frecuencia = val;
    recalc(); save();
  }
};

window.updMes = function(ci, ri, val) {
  if (D.categories && D.categories[ci] && D.categories[ci].items[ri]) {
    D.categories[ci].items[ri].months = [parseInt(val)];
    recalc(); save();
  }
};

// ── MODAL INGRESO ADICIONAL (EXTRA) ──────────────────────────────────────────

window.abrirModalIngresoExtra = function(quien) {
  const modal = document.getElementById('cfgIngExtraModal');
  if (!modal) return;
  document.getElementById('cfgIngExtraQuien').value  = quien;
  document.getElementById('cfgIngExtraLabel').value  = '';
  document.getElementById('cfgIngExtraMonto').value  = '';
  document.getElementById('cfgIngExtraMes').value    = String(curM);
  document.getElementById('cfgIngExtraTitulo').textContent = `Ingreso adicional — ${quien.charAt(0).toUpperCase() + quien.slice(1).toLowerCase()}`;
  modal.style.display = 'flex';
};

window.cerrarModalIngresoExtra = function() {
  const modal = document.getElementById('cfgIngExtraModal');
  if (modal) modal.style.display = 'none';
};

window.guardarModalIngresoExtra = async function() {
  const quien = document.getElementById('cfgIngExtraQuien').value;
  const label = (document.getElementById('cfgIngExtraLabel').value || '').trim();
  const val   = parseFloat((document.getElementById('cfgIngExtraMonto').value || '').replace(/[^0-9.]/g,'')) || 0;
  const mes   = parseInt(document.getElementById('cfgIngExtraMes').value);

  if (!label) { toast('⚠️ Escribe un nombre para este ingreso'); return; }
  if (!val)   { toast('⚠️ Ingresa un monto'); return; }

  // Si el mes seleccionado es el mes actual, agregar a D.income directamente
  if (mes === curM) {
    if (!D.income) D.income = [];
    D.income.push({ label, value: val, extra: true, quien, fixed: false });
    recalc(); save();
  } else {
    // Guardar en el nodo del mes seleccionado
    try {
      const snap = await db.ref(dKey(curY, mes)).once('value');
      const data = snap.val() || defD();
      if (!data.income) data.income = [];
      data.income.push({ label, value: val, extra: true, quien, fixed: false });
      await db.ref(dKey(curY, mes)).set(data);
    } catch(e) {
      toast('❌ Error al guardar. Intenta de nuevo.');
      console.error(e); return;
    }
  }

  toast('✅ Ingreso adicional guardado');
  cerrarModalIngresoExtra();
  if (typeof renderIngresosConfig === 'function') renderIngresosConfig();
};

window.eliminarIngresoExtra = function(i) {
  if (!D.income || !D.income[i]) return;
  D.income.splice(i, 1);
  recalc(); save();
  toast('🗑️ Ingreso eliminado');
  if (typeof renderIngresosConfig === 'function') renderIngresosConfig();
};

// ── MODAL EDITAR INGRESO ──────────────────────────────────────────────────────

window.abrirModalIngreso = function(i) {
  if (!D || !D.income || !D.income[i]) return;
  const inc  = D.income[i];
  const modal = document.getElementById('cfgIngModal');
  if (!modal) return;
  document.getElementById('cfgIngModalTitle').textContent = inc.label;
  document.getElementById('cfgIngInput').value = inc.value || '';
  document.getElementById('cfgIngIndex').value = i;
  modal.style.display = 'flex';
};

window.cerrarModalIngreso = function() {
  const modal = document.getElementById('cfgIngModal');
  if (modal) modal.style.display = 'none';
};

window.guardarModalIngreso = function() {
  const i   = parseInt(document.getElementById('cfgIngIndex').value);
  const val = parseFloat((document.getElementById('cfgIngInput').value || '').replace(/[^0-9.]/g,'')) || 0;
  if (D.income && D.income[i] !== undefined) {
    D.income[i].value = val;
    recalc(); save();
    toast('✅ Ingreso actualizado');
  }
  cerrarModalIngreso();
  if (typeof renderIngresosConfig === 'function') renderIngresosConfig();
};

window.updBudget = function(ci, ri, v) {
  const val = parseFloat((v || '').replace(/[^0-9.]/g, '')) || 0;
  if (D.categories && D.categories[ci] && D.categories[ci].items[ri]) {
    D.categories[ci].items[ri].budget = val;
    recalc();
    save();
  }
};

// ── VERIFICAR BANNER AL ARRANCAR ──────────────────────────────────────────────
// Llamado desde app.js en onHogarReady()

async function verificarBannerMiembro2() {
  const cH  = window.HOGAR && window.HOGAR.codigoHogar;
  const uid = firebase.auth(firebase.app('fp')).currentUser?.uid;
  if (!cH || !uid) return;
  try {
    const snapMeta = await db.ref(`hogares/${cH}/meta`).once('value');
    const meta     = snapMeta.val() || {};
    if (!meta.presupuestoBase) return;
    // Quien configuró el presupuesto (DA-37). Hogares anteriores a meta/configuradoPor: el creador.
    const conf     = meta.configuradoPor || {};
    const autorUid = conf.uid || meta.creadoPor;
    if (autorUid === uid) return;
    const snapMbr = await db.ref(`hogares/${cH}/miembros/${uid}`).once('value');
    const mbr     = snapMbr.val() || {};
    if (mbr.acuerdoPresupuesto) return;
    const miembros = (window.HOGAR && window.HOGAR.miembros) || {};
    const nombreDe = u => u && miembros[u] && miembros[u].nombre;
    meta.tipoHogar = meta.tipoHogar || meta.tipo; // DA-38, como loadHogar
    const retoPor  = meta.retoPor || {};
    _bannerM2 = {
      autor:     conf.nombre || nombreDe(autorUid) || meta.nombreCreador || 'Tu pareja',
      reto:      meta.reto ? retoCanonico(meta) : null,
      retoYo:    retoPor.uid === uid,
      retoAutor: retoPor.uid ? (retoPor.nombre || nombreDe(retoPor.uid) || null) : null,
      tipoHogar: meta.tipoHogar
    };
    renderBannerMiembro2();
  } catch(e) { console.error('verificarBannerMiembro2:', e); }
}

// ── LEER D ACTUAL (para reconfigurar) ─────────────────────────────────────────

function _leerDActual() {
  const perfil = (window.HOGAR && window.HOGAR.perfil) || {};
  const conVeh = perfil.tieneVehiculo !== false;
  const g = (catName, itemLabel) => {
    if (!D || !D.categories) return 0;
    const cat  = D.categories.find(c => c.name.includes(catName));
    const item = cat && cat.items.find(it => it.label === itemLabel);
    return (item && item.budget) || 0;
  };
  return {
    inc1:       (D.income && D.income[0] && D.income[0].value) || 0,
    inc2:       (D.income && D.income[1] && D.income[1].value) || 0,
    arriendo:   g('Vivienda',                'Arriendo / Hipoteca'),
    servicios:  g('Vivienda',                'Agua y Energía') + g('Vivienda','Gas') + g('Vivienda','Internet'),
    transporte: g('Transporte','Combustible') + g('Transporte','Transporte Público') +
                g('Transporte','Cuota Crédito / Leasing'),
    _vehOrig:   conVeh, // flag de vehículo al leer: si cambia en Reconfigurar, el total cambia de ítem
    mercado:    g('Alimentación',            'Frutas y Verduras') + g('Alimentación','Aseo y Víveres') + g('Alimentación','Loncheras'),
    entrete:    g('Entretenimiento y Salidas','Salidas'),
    ahorro:     g('Ahorro',                  'Ahorro Programado'),
    empleada:   g('Servicio Doméstico',      'Salario'),
    educacion:  g('Educación','Universidad') + g('Educación','Colegio') + g('Educación','Jardín') +
                g('Educación','Actividades Extracurriculares'),
    mascota:    g('Mascotas',                'Alimento'),
    // DA-39: mismos ítems que _aplicarOnbDataAD reparte
    salud:      g('Salud','Medicina Prepagada') + g('Salud','Droguería') + g('Salud','Cita Médica') +
                g('Salud','Cita Pediátrica'),
    regalos:    g('Regalos','Regalos') + g('Regalos','Celebraciones'),
    vestuario:  g('Vestuario','Ropa') + g('Vestuario','Zapatos') + g('Vestuario','Uniformes'),
    tipoHogar:  (window.HOGAR && window.HOGAR.meta && window.HOGAR.meta.tipoHogar) || '',
    reto:       (window.HOGAR && window.HOGAR.meta && window.HOGAR.meta.reto) || ''
  };
}
