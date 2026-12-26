// js/presupuesto.js
// Responsabilidad: onboarding Presupuesto Base (5 pantallas + resumen, DA-39 y DA-40)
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
// los once flags se precargan con === true, así que un hogar sin el campo ve el toggle apagado.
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

// Onboarding completo: arranca en Ingresos con el tipo de Crear hogar; P1 no se repite (DA-37).
// DA-40: el reto ya no se pregunta aquí (se pregunta al crear el hogar y se cambia en "Cambiar nuestro
// reto"), así que es el mismo recorrido de Reconfigurar. Lo abren "Armar el presupuesto", el recordatorio
// y Config → "Configurar presupuesto base".
function iniciarOnboarding() {
  _onbData = _precargaHogar();
  _onbStep = 3;
  _renderStep();
  document.getElementById('presupuestoModal').classList.remove('oculto');
}

window.cerrarOnboarding = function() {
  document.getElementById('presupuestoModal').classList.add('oculto');
};

// Actualizar nuestro hogar (Config, DA-39): P1 → la lista de toggles sin montos, y guarda tipo y
// los once flags; no toca montos ni reto. Los toggles arrancan como el hogar los ve hoy
// (getPerfilFlags), como en Reconfigurar: guardar sin tocarlos no oculta nada.
window.abrirActualizarHogar = function() {
  const flags = getPerfilFlags();
  _onbData = Object.assign(_precargaHogar(), { _soloFlags: true, _conTipo: true });
  _FLAGS_PERFIL.forEach(k => { _onbData[k] = flags[k]; });
  _onbStep = 1;
  _renderStep();
  document.getElementById('presupuestoModal').classList.remove('oculto');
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
  document.getElementById('presupuestoModal').classList.remove('oculto');
};

// Reconfigurar presupuesto 🧹 (DA-39) — Ingresos → Ahorro → Lo esencial → ¿Qué más? → Lo que se
// puede ajustar → Resumen. Sin reto (DA-37): se cambia solo en "Cambiar nuestro reto", y Reconfigurar
// no escribe meta/reto. Se reconoce por _orig.
// Los once toggles arrancan como el hogar los ve hoy (getPerfilFlags), igual que lee _leerDActual:
// antes los cinco de DA-35 se precargaban con === true y el vehículo con !== false, y en un hogar
// sin el campo el total de transporte cambiaba de ítem sin que nadie lo tocara.
window.cambiarTipoHogar = function() {
  const actual = _leerDActual();
  const flags  = getPerfilFlags();
  _onbData = Object.assign({}, actual, { _orig: actual }); // al guardar solo se escribe lo que cambió
  _FLAGS_PERFIL.forEach(k => { _onbData[k] = flags[k]; });
  _onbStep = 3;
  _renderStep();
  document.getElementById('presupuestoModal').classList.remove('oculto');
};

// ── RENDER PASO ───────────────────────────────────────────────────────────────

function _renderStep() {
  const inner = document.getElementById('onbInner');
  if (!inner) return;
  // DA-40: el scroll vive en .ventana-cuerpo, que se repinta entero. Repintar la misma pantalla
  // (prender un toggle) conserva la posición; una pantalla nueva arranca arriba.
  const prev = inner.querySelector('.ventana-cuerpo');
  const y = (prev && inner.dataset.paso === String(_onbStep)) ? prev.scrollTop : 0;
  switch (_onbStep) {
    case 1:  inner.innerHTML = _tpl1(); break;
    case 2:  inner.innerHTML = _tpl2(); break;
    case 3:  inner.innerHTML = _tpl3(); break;
    case 41: inner.innerHTML = _tplEsencial(); break; // DA-39
    case 42: inner.innerHTML = _tplMas(); break;
    case 43: inner.innerHTML = _tplAhorro(); _abrirBarraOnb(); break;
    case 44: inner.innerHTML = _tplAjustar(); break;
    case 45: inner.innerHTML = _tplCategorias(); break; // Actualizar nuestro hogar
    default: inner.innerHTML = _tplResumen(); break;
  }
  inner.dataset.paso = _onbStep;
  const body = inner.querySelector('.ventana-cuerpo');
  if (body) body.scrollTop = y;
}

// ── BARRA DE PROGRESO ─────────────────────────────────────────────────────────

// DA-40: onboarding completo y Reconfigurar tienen el mismo recorrido, de 1 a 5 (ingresos = 1).
function _prog(step) {
  const n     = step - 1;
  const total = 5;
  const pct = Math.round((n / total) * 100);
  return `<div class="progreso"><div class="barra"><div class="barra-relleno" style="width:${pct}%"></div></div><span class="n-de-m">${n} de ${total}</span></div>`;
}

// ── PANTALLA 1 — ¿Cómo es su hogar? ──────────────────────────────────────────

function _tpl1() {
  const sel = t => _onbData.tipoHogar === t ? ' sel' : '';
  return `
<div class="ventana-pagina">
  <div class="ventana-cuerpo">
    <div class="onb-emoji">🏠</div>
    <h2 class="onb-title">¿Cómo es tu hogar?</h2>
    <p class="onb-sub">Cuéntanos cómo está organizado tu hogar para mostrarte lo que tiene sentido para ti.</p>
    <div class="opciones">
      ${TIPOS_HOGAR.map(t => `
      <button class="opcion${sel(t.id)}" onclick="onbTipo('${t.id}')">
        <span class="ico">${t.icon}</span><span class="txt"><span class="tit">${t.label}</span><span class="des">${t.sub}</span></span>
      </button>`).join('')}
    </div>
  </div>
  <div class="pie recorrido">
    <button class="btn btn-texto" onclick="cerrarOnboarding()">Cancelar</button>
    <button class="btn btn-primario" onclick="onbNext()" ${!_onbData.tipoHogar ? 'disabled' : ''}>Continuar →</button>
  </div>
</div>`;
}

window.onbTipo = function(t) { _onbData.tipoHogar = t; _renderStep(); };

// ── FLAGS DEL PERFIL EN EL ONBOARDING ─────────────────────────────────────────

// DA-35: los cinco flags son opt-in — arrancan apagados y cada hogar prende lo que tiene.
// (DA-31 hizo esto primero solo con Mascotas; DA-44 suma Deudas.)
// DA-39: cinco flags más. Sin valor cuentan como prendidos, como en getPerfilFlags (finanzas.js);
// los flujos que los preguntan los precargan siempre como true o false explícito.
const _FLAGS_DA39 = ['tieneTransporte', 'tieneSalud', 'tieneEntretenimiento', 'tieneRegalos', 'tieneVestuario'];
const _FLAGS_PERFIL = ['tieneVehiculo', 'tieneEmpleada', 'tieneEducacion', 'tieneSeguros', 'tieneMascotas', 'tieneDeudas'].concat(_FLAGS_DA39);
function _flagOn(key) {
  return _FLAGS_DA39.includes(key) ? _onbData[key] !== false : _onbData[key] === true;
}

// Los once flags tal como están en _onbData, para filtrar el resumen (DA-36) y guardar.
function _flagsOnb() {
  const f = {};
  _FLAGS_PERFIL.forEach(k => { f[k] = _flagOn(k); });
  // DA-39: el vehículo se pregunta dentro de Transporte; sin Transporte no hay vehículo.
  f.tieneVehiculo = f.tieneVehiculo && f.tieneTransporte;
  return f;
}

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
    <p class="aviso nota">El reto anterior era «${desc.label[desc.para === 'uno' ? 0 : 1]}», que es ${desc.para === 'uno' ? 'para una persona' : 'para parejas y familias'}. ${_tx('Elige el que te queda ahora.','Elijan el que les queda ahora.')}</p>`;
  // DA-40: esta pantalla ya solo la abre "Cambiar nuestro reto" (cambiarMeta): una sola pantalla, sin barra.
  return `
<div class="ventana-pagina">
  <div class="ventana-cuerpo">
    <div class="onb-emoji">🤔</div>
    <h2 class="onb-title">${_tx('¿Cuál es tu mayor reto?','¿Cuál es su mayor reto?')}</h2>
    <p class="onb-sub">${_tx('Así podemos mostrarte lo que más importa para ti.','Así podemos mostrarte lo que más importa para ustedes.')}</p>
    ${aviso}
    <div class="opciones">
      ${opts.map(o => `
      <button class="opcion${_onbData.reto === o.id ? ' sel' : ''}" onclick="onbReto('${o.id}')">
        <span class="ico">${o.icon}</span><span class="txt"><span class="tit">${o.label}</span><span class="des">${o.sub}</span></span>
      </button>`).join('')}
    </div>
  </div>
  <div class="pie recorrido">
    <button class="btn btn-texto" onclick="cerrarOnboarding()">Cancelar</button>
    <button class="btn btn-primario" onclick="onbNext()" ${!_onbData.reto ? 'disabled' : ''}>Continuar →</button>
  </div>
</div>`;
}

window.onbReto = function(r) { _onbData.reto = r; _renderStep(); };

// ── PANTALLA 3 — ¿Con cuánto cuentan? ────────────────────────────────────────

// De quién es el segundo campo (D-I3): la otra persona si ya está en el hogar; si no, queda por asignar.
// Con más de dos miembros también queda por asignar: cada adulto confirma el suyo o lo agrega en Config.
function _duenioSegundoCampo() {
  const tipo = _onbData.tipoHogar || (window.HOGAR && window.HOGAR.meta && window.HOGAR.meta.tipoHogar) || '';
  if (tipo === 'soltero') return null;
  const otros = Object.keys((window.HOGAR && window.HOGAR.miembros) || {}).filter(u => u !== miUid());
  return otros.length === 1 ? otros[0] : 'pareja';
}

// Un campo de ingreso del onboarding. Si la persona tiene más de un fijo, muestra la suma y se cambia
// en Config (D-I3).
function _campoIngreso(id, key, label, ayuda, varios) {
  return `
      <div class="campo">
        <label for="${id}">${label}</label>
        <div class="campo-caja"><span class="pre">$</span>
          <input type="text" inputmode="decimal" id="${id}" ${varios ? 'readonly' : ''}
            value="${_onbData[key] || ''}" placeholder="0"
            oninput="_onbData.${key}=leerMonto(this.value)"/>
        </div>
        ${varios ? '<span class="ayuda">Son varios ingresos: se cambian en ⚙️&nbsp;Configuración.</span>' : ayuda ? `<span class="ayuda">${ayuda}</span>` : ''}
      </div>`;
}

function _tpl3() {
  const tipoHogar = _onbData.tipoHogar || (window.HOGAR && window.HOGAR.meta && window.HOGAR.meta.tipoHogar) || '';
  const otro      = _duenioSegundoCampo();
  let lbl2 = '', ayuda2 = '';
  if (otro && otro !== 'pareja') {
    lbl2 = `El de ${escHtml(nombreMiembro(otro))}`; ayuda2 = `${escHtml(nombreMiembro(otro))} verá que lo escribiste tú.`;
  } else if (tipoHogar === 'familia') {
    lbl2 = 'El de quien organiza el hogar contigo'; ayuda2 = 'Cuando se una, le preguntamos si es suyo.';
  } else {
    lbl2 = 'El de tu pareja'; ayuda2 = 'Cuando se una, lo verá como suyo y lo podrá cambiar.';
  }
  return `
<div class="ventana-pagina">
  ${_prog(2)}
  <div class="ventana-cuerpo">
    <div class="onb-emoji">💵</div>
    <h2 class="onb-title">${_tx('¿Con cuánto cuentas cada mes?','¿Con cuánto cuentan cada mes?')}</h2>
    <p class="onb-sub">${_tx('Lo que te entra fijo cada mes. Bonos y primas los agregas después, en el mes que lleguen.','Lo que les entra fijo cada mes. Bonos y primas los agregan después, en el mes que lleguen.')}</p>
    <div class="campos">
      ${_campoIngreso('oInc1', 'inc1', 'Tu ingreso fijo', '', _onbData._inc1Varios)}
      ${otro ? _campoIngreso('oInc2', 'inc2', `${lbl2} <span class="insignia">opcional</span>`, ayuda2, _onbData._inc2Varios) : ''}
    </div>
  </div>
  <div class="pie recorrido">
    <button class="btn btn-texto" onclick="onbSkip()">Saltar por ahora</button>
    <button class="btn btn-primario" onclick="onbNext()">Continuar →</button>
  </div>
</div>`;
}

// ── CAMPO DE MONTO (DA-39: lo esencial, toggles y ahorro) ───────────────────────

function _campo(id, key, label, ayuda) {
  return `
      <div class="campo">
        <label>${label}${ayuda ? ` <span class="ayuda">${ayuda}</span>` : ''}</label>
        <div class="campo-caja"><span class="pre">$</span>
          <input type="text" inputmode="decimal" id="${id}"
            value="${_onbData[key] || ''}" placeholder="0"
            oninput="_onbData.${key}=leerMonto(this.value)"/>
        </div>
      </div>`;
}

// ── DA-39 — ONBOARDING DIRECTO A LOS MONTOS ───────────────────────────────────
// Ingresos, ahorro y tres grupos de gasto por qué tan fijos son (orden de la Fase 101).
// Mockup de los grupos: docs/mockups/onboarding-montos.html, con el ahorro en su lugar de antes.

// ¿Qué más pagan?: lo que unos hogares pagan y otros no. Lo que se puede ajustar: lo que se recorta si un mes aprieta.
// Cada toggle, al prenderse, abre su monto ahí mismo. Seguros no lleva monto (DA-23).
const _COMPROMISOS = [
  { flag:'tieneTransporte', key:'transporte', icon:'🚌', name:'Transporte',          desc:'Pasajes, gasolina, apps',          campo:'Total al mes',   ayuda:'todo junto — lo desglosas en ⚙️&nbsp;Configuración', vehiculo:true },
  { flag:'tieneEmpleada',   key:'empleada',   icon:'🤝', name:'Servicio Doméstico',  desc:'Empleada, niñera',                 campo:'Salario al mes', ayuda:'primas y cesantías en ⚙️&nbsp;Configuración' },
  { flag:'tieneEducacion',  key:'educacion',  icon:'📚', name:'Educación',           desc:'Colegio, universidad, útiles',     campo:'Total al mes',   ayuda:'lo desglosas en ⚙️&nbsp;Configuración' },
  { flag:'tieneSalud',      key:'salud',      icon:'💊', name:'Salud y belleza',     desc:'Droguería, citas, gimnasio, peluquería', campo:'Total al mes', ayuda:'lo desglosas en ⚙️&nbsp;Configuración' },
  { flag:'tieneSeguros',                      icon:'🛡️', name:'Seguros e Impuestos', desc:'SOAT, predial, pólizas',           nota:true },
  { flag:'tieneMascotas',   key:'mascota',    icon:'🐶', name:'Mascotas',            desc:'Alimento, veterinario, vacunas',   campo:'Total al mes',   ayuda:'lo desglosas en ⚙️&nbsp;Configuración' },
  { flag:'tieneDeudas',     key:'deuda',      icon:'💳', name:'Deudas',              desc:'Tarjetas, créditos, libranzas',    campo:'Cuotas al mes',  ayuda:'sin la hipoteca ni el carro' }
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
    cuerpo = `<div class="nota">🛡️ Casi todos se pagan una vez al año. ${_tx('Los configuras','Los configuran')} en ⚙️&nbsp;Configuración, cada uno en su mes.</div>`;
  } else if (on) {
    cuerpo = `<div class="int-monto">${_campo('o_' + o.key, o.key, o.campo, o.ayuda)}</div>`;
  }
  if (on && o.vehiculo) {
    const v = _onbData.tieneVehiculo;
    cuerpo += `
      <div class="segmento-fila"><span>${_tx('¿Tienes carro o moto?','¿Tienen carro o moto?')}</span>
        <div class="segmento">
          <button class="${v === true ? 'sel' : ''}" onclick="onbCarro(true)">Sí</button>
          <button class="${v === false ? 'sel' : ''}" onclick="onbCarro(false)">No</button>
        </div>
      </div>`;
  }
  return `
      <div class="interruptor">
        <div class="int-cabeza" onclick="onbToggleMonto('${o.flag}')">
          <div class="int-datos"><span class="ico">${o.icon}</span>
            <div><div class="nom">${o.name}</div><div class="des">${o.desc}</div></div></div>
          <div class="int-sw${on ? ' on' : ''}"></div>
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
  <div class="pie recorrido">
    <button class="btn btn-texto" onclick="onbSkip()">Saltar por ahora</button>
    <button class="btn btn-primario" onclick="onbNext()">${pri || 'Continuar →'}</button>
  </div>`;
}

function _tplEsencial() {
  return `
<div class="ventana-pagina">
  ${_prog(4)}
  <div class="ventana-cuerpo">
    <div class="onb-emoji">📌</div>
    <h2 class="onb-title">Lo esencial</h2>
    <p class="onb-sub">${_tx('Lo que toda casa necesita para funcionar. ¿Cuánto te cuesta cada mes?','Lo que toda casa necesita para funcionar. ¿Cuánto les cuesta cada mes?')}</p>
    <div class="campos">
      ${_campo('oArr', 'arriendo',  '🏠 Vivienda',     'arriendo o cuota, administración')}
      ${_campo('oSvc', 'servicios', '💡 Servicios',    'agua, luz, gas, internet, celular')}
      ${_campo('oMrc', 'mercado',   '🧺 Alimentación', 'mercado y loncheras')}
    </div>
  </div>${_pie()}
</div>`;
}

function _tplMas() {
  return `
<div class="ventana-pagina">
  ${_prog(5)}
  <div class="ventana-cuerpo">
    <div class="onb-emoji">🧩</div>
    <h2 class="onb-title">${_tx('¿Qué más pagas cada mes?','¿Qué más pagan cada mes?')}</h2>
    <p class="onb-sub">${_tx('Prende lo que tengas y escribe cuánto. Lo que no aplique, déjalo apagado.','Prendan lo que tengan y escriban cuánto. Lo que no aplique, déjenlo apagado.')}</p>
    <div class="interruptores">${_COMPROMISOS.map(o => _filaToggle(o)).join('')}</div>
  </div>${_pie()}
</div>`;
}

// El ahorro en pantalla propia, justo después de los ingresos: págate primero (DA-19 y DA-43).
// ── BARRA DEL AHORRO — DA-43, punto 4 ────────────────────────────────────────
// Un solo componente (guía 6.6) para la pantalla del ahorro del onboarding y para Editar ahorro en Config.
// Porcentajes de referencia general, no asesoría financiera: 10 para empezar; 20, la regla 50/30/20.
const AHORRO_META = 10, AHORRO_REFERENCIA = 20, AHORRO_TOPE = 30;
// Montos redondos: de a $10.000, o de a $1.000 si entra menos de un millón
const _redondo = (n, fijos) => { const u = fijos < 1000000 ? 1000 : 10000; return Math.round(n / u) * u; };

// { leer(): presupuesto a mirar y flags, poner(monto al mes), input, uno, propuesto }. propuesto: el 10 %
// que Config muestra y todavía no se ha guardado; null en cuanto alguien toca algo.
let _barraA = null;

function _datosAhorro() {
  const { pres, flags, mes = curM, adic = ADIC } = _barraA.leer(); // la revisión de año mira enero, no el mes abierto
  const t    = _totalesPresupuesto(pres, flags, mes, adic);
  const cats = filtrarCategoriasPorPerfil((pres && pres.categories) || [], flags);
  const plan = nombres => cats.filter(c => nombres.includes(c.name))
    .reduce((s, c) => s + planItems(c).reduce((ss, r) => ss + calcPresupuestoBase(r, mes), 0), 0);
  // El % es sobre los fijos: una prima no es de todos los meses (DA-42)
  const fijos    = t.ing.fijos.reduce((s, f) => s + f.value, 0);
  const esencial = plan(GRUPO_ESENCIAL);
  // Sin pasar de la mitad de lo que queda después de lo esencial y lo de cada mes (D-A6)
  const meta = _redondo(Math.max(0, Math.min(fijos * AHORRO_META / 100, (fijos - esencial - plan(GRUPO_CADA_MES)) / 2)), fijos);
  return { ...t, fijos, esencial, meta, ahorro: t.ahorro + (_barraA.propuesto || 0) };
}

function _pintarBarraAhorro() {
  const el = document.getElementById(_barraA.id);
  if (!el) return;
  const { fijos, inc, ahorro, gastos, esencial, meta } = _datosAhorro();
  if (!(fijos > 0)) { el.innerHTML = ''; return; } // sin ingresos no hay de qué sacar el porcentaje
  const tx  = (uno, varios) => _barraA.uno ? uno : varios;
  const pct = Math.round(ahorro / fijos * 100);
  if (!el.firstElementChild) {
    const marca = (n, txt) => `<span style="left:${n / AHORRO_TOPE * 100}%">${n} %${txt ? `<br>${txt}` : ''}</span>`;
    el.innerHTML = `<div class="barra-pct">
      <div class="barra-pct-cab"><label for="${_barraA.id}R">De lo que ${tx('te entra', 'les entra')}</label><b></b></div>
      <input type="range" id="${_barraA.id}R" min="0" max="${AHORRO_TOPE}" step="1">
      <div class="barra-pct-marcas" aria-hidden="true">${marca(0)}${marca(AHORRO_META, 'para empezar')}${marca(AHORRO_REFERENCIA, 'referencia')}${marca(AHORRO_TOPE)}</div>
      <div class="barra-pct-txt"></div>
    </div>`;
    el.querySelector('input').addEventListener('input', e => _moverAhorro(fijosDe => fijosDe * e.target.value / 100));
  }
  el.querySelector('b').textContent = pct + ' %';
  const r = el.querySelector('input');
  if (document.activeElement !== r || +r.value !== Math.min(pct, AHORRO_TOPE)) r.value = Math.min(pct, AHORRO_TOPE);
  r.style.setProperty('--pct', Math.min(pct, AHORRO_TOPE) / AHORRO_TOPE * 100 + '%');
  r.setAttribute('aria-valuetext', `${pct} %, ${fmt(ahorro)}`);

  const queda = inc - ahorro - gastos;
  const meses = ahorro > 0 && esencial > 0 ? Math.ceil(esencial / ahorro) : 0;
  el.querySelector('.barra-pct-txt').innerHTML = (ahorro < meta ? `
    <div class="aviso bien"><span>Una meta para empezar: <b>${fmt(meta)}</b>, el ${Math.round(meta / fijos * 100)}&nbsp;% de lo que ${tx('te entra', 'les entra')}.</span>
      <div class="aviso-botones"><button class="btn btn-secundario chico" onclick="usarMetaAhorro()">Usar ${fmt(meta)}</button></div></div>` : '')
    + (!(gastos > 0) ? '' : `<p${queda < 0 ? ' class="falta"' : ''}>Con ese ahorro ${queda < 0
        ? `${tx('te', 'les')} faltan ${fmt(-queda)} para lo que ${tx('planeaste', 'planearon')} gastar.`
        : `${tx('te', 'les')} quedan ${fmt(queda)} después de lo que ${tx('planeaste', 'planearon')} gastar.`}</p>`)
    + (meses ? `<p>Fondo para imprevistos: con ${fmt(ahorro)} al mes ${tx('completas', 'completan')} un mes de lo esencial en ${meses > 24 ? 'más de 2 años' : meses === 1 ? '1 mes' : meses + ' meses'}.</p>` : '');
}

// total(fijos): cuánto se quiere ahorrar al mes, contando lo que ya va al fondo; el resto es Ahorro Programado
function _moverAhorro(total) {
  const { fijos, ahorro } = _datosAhorro();
  const otros = ahorro - (_barraA.propuesto || _barraA.actual());
  _barraA.propuesto = null;
  _barraA.poner(Math.max(0, _redondo(total(fijos), fijos) - otros));
  _pintarBarraAhorro();
}
window.usarMetaAhorro = function() { const { meta } = _datosAhorro(); _moverAhorro(() => meta); };

// Onboarding: sin ahorro todavía, la pantalla abre con la meta puesta. En Reconfigurar no: guardar sin
// tocar nada no cambia nada. Quien la borra no la vuelve a ver.
function _abrirBarraOnb() {
  _barraA = {
    id: 'barraAhorro', uno: _tx(true, false), propuesto: null,
    leer: () => {
      const copia = JSON.parse(JSON.stringify((D && D.categories) ? D : defD()));
      _aplicarOnbDataAD(copia);
      return { pres: copia, flags: _flagsOnb() };
    },
    actual: () => _onbData.ahorro || 0,
    poner: v => { _onbData.ahorro = v; document.getElementById('oAho').value = v || ''; }
  };
  const sinTocar = _onbData._metaAhorro === undefined || _onbData.ahorro === _onbData._metaAhorro;
  if (!_onbData._orig && sinTocar && (_onbData._metaAhorro !== undefined || !_onbData.ahorro)) {
    _barraA.poner(0);
    _onbData._metaAhorro = _datosAhorro().meta;
    _barraA.poner(_onbData._metaAhorro);
  }
  document.getElementById('oAho').addEventListener('input', _pintarBarraAhorro);
  _pintarBarraAhorro();
}

function _tplAhorro() {
  return `
<div class="ventana-pagina">
  ${_prog(3)}
  <div class="ventana-cuerpo">
    <div class="onb-emoji">🐷</div>
    <h2 class="onb-title">${_tx('Primero, lo tuyo','Primero, lo de ustedes')}</h2>
    <p class="onb-sub">${_tx('¿Cuánto quieres guardar cada mes?','¿Cuánto quieren guardar cada mes?')}</p>
    <div class="campos">
      <div class="onb-ahorro-card">
        ${_campo('oAho', 'ahorro', '🐷 Ahorro del mes')}
        <p>El ahorro no es lo que sobra: ${_tx('sepáralo','sepárenlo')} primero, aunque sea poco.</p>
      </div>
      <div id="barraAhorro"></div>
    </div>
  </div>${_pie()}
</div>`;
}

function _tplAjustar() {
  return `
<div class="ventana-pagina">
  ${_prog(6)}
  <div class="ventana-cuerpo">
    <div class="onb-emoji">🎢</div>
    <h2 class="onb-title">Lo que se puede ajustar</h2>
    <p class="onb-sub">${_tx('Si un mes aprieta, aquí es donde puedes recortar. Prende lo que uses.','Si un mes aprieta, aquí es donde pueden recortar. Prendan lo que usen.')}</p>
    <div class="interruptores">${_AJUSTABLES.map(o => _filaToggle(o)).join('')}</div>
  </div>${_pie('Ver resumen →')}
</div>`;
}

// Actualizar nuestro hogar (DA-39): los mismos toggles de las pantallas 4 y 6, sin montos.
// Los montos se cambian en Config o en Reconfigurar.
function _tplCategorias() {
  const fila = o => _filaToggle(o, true);
  return `
<div class="ventana-pagina">
  <div class="onb-solo-header">${_tx('Actualizar mi hogar','Actualizar nuestro hogar')}</div>
  <div class="ventana-cuerpo">
    <div class="onb-emoji">🏡</div>
    <h2 class="onb-title">${_tx('¿Qué más pagas cada mes?','¿Qué más pagan cada mes?')}</h2>
    <p class="onb-sub">${_tx('Lo que apagues no aparece en la app. Los montos los cambias en ⚙️&nbsp;Configuración.','Lo que apaguen no aparece en la app. Los montos los cambian en ⚙️&nbsp;Configuración.')}</p>
    <div class="interruptores">${_COMPROMISOS.map(fila).join('')}</div>
    <div class="onb-sep">Lo que se puede ajustar</div>
    <div class="interruptores">${_AJUSTABLES.map(fila).join('')}</div>
  </div>
  <div class="pie recorrido">
    <button class="btn btn-texto" onclick="cerrarOnboarding()">Cancelar</button>
    <button class="btn btn-primario" onclick="onbNext()">Guardar cambios</button>
  </div>
</div>`;
}

// ── RESUMEN ───────────────────────────────────────────────────────────────────

// DA-36: las cifras del resumen salen del presupuesto, no de los campos del onboarding.
// Se aplica lo del onboarding a una copia de D (misma función que al guardar), se filtra con los
// toggles elegidos (DA-39) y se suma con calcPresupuestoBase del mes actual, igual que Cómo vamos.
// La cuenta del mes de un presupuesto (DA-36, DA-43): lo que entra, el ahorro y los gastos sin el ahorro. flags opcional:
// sin flags filtra con el perfil guardado. Lo usan el resumen del onboarding y el banner del segundo miembro.
function _totalesPresupuesto(pres, flags, mes = curM, adic = ADIC) {
  const cats = filtrarCategoriasPorPerfil((pres && pres.categories) || [], flags);
  const ing  = ingresosDelMes(pres && pres.income, adic); // fijos + adicionales del mes (DA-42)
  const plan = cs => cs.reduce((s, c) => s + planItems(c).reduce((ss, r) => ss + calcPresupuestoBase(r, mes), 0), 0);
  const esAhorro = c => c.name.includes('Ahorro');
  return { cats, ing, inc: ing.total, ahorro: plan(cats.filter(esAhorro)), gastos: plan(cats.filter(c => !esAhorro(c))) };
}

function _totalesResumen() {
  const copia = JSON.parse(JSON.stringify((D && D.categories) ? D : defD()));
  _aplicarOnbDataAD(copia);
  return _totalesPresupuesto(copia, _flagsOnb());
}

function _tplResumen() {
  const { cats, ing, inc, ahorro, gastos } = _totalesResumen();
  const deudas = avisoDeudas(cats, ing, curM, _tx(true, false));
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
                 si('tieneDeudas',          'deuda') +
                 si('tieneEntretenimiento', 'entrete') +
                 si('tieneRegalos',         'regalos') +
                 si('tieneVestuario',       'vestuario');
  const incOnb = (_onbData.inc1 || 0) + (_onbData.inc2 || 0);
  const incluyeMas = ahorro + gastos !== sumaOnb || inc !== incOnb;
  const libre  = inc - ahorro - gastos;
  const { pct, estado } = estadoSemaforo(ahorro + gastos, inc); // la misma regla de Cómo vamos

  // DA-40: el onboarding completo suma una línea de valor y el diagnóstico pierde su segunda frase para
  // no repetirla; Reconfigurar no lleva la línea y conserva el diagnóstico entero (Jaime, D1 de la Fase 68).
  const completo = !_onbData._orig;
  const registra = (uno, varios) => completo ? '' : ' ' + _tx(uno, varios);
  let insight = '';
  if (inc > 0) {
    if (estado === 'alerta') insight = `⚠️ ${gastos > inc ? 'Los gastos planeados superan los ingresos.' : _tx('Con ese ahorro no te alcanza para lo que planeaste.','Con ese ahorro no les alcanza para lo que planearon.')} ${_tx('Ajusta algún valor antes de guardar.','Ajusten algún valor antes de guardar.')}`;
    else if (pct > 90) insight = `📊 ${_tx('Estás muy ajustado.','Están muy ajustados.')} Cualquier gasto extra puede desequilibrar el mes.`;
    else if (window.HOGAR && window.HOGAR.meta && window.HOGAR.meta.reto === 'ahorro' && !_onbData.ahorro) insight = `💡 ${_tx('Pusiste ahorro en cero — configúralo aunque sea con poco para crear el hábito.','Pusieron ahorro en cero — configúrenlo aunque sea con poco para crear el hábito.')}`;
    else if (deudas) insight = ''; // Buen margen al lado del aviso de las cuotas se contradice (DA-44)
    else if (libre > inc * 0.2) insight = `🎉 Buen margen disponible.${registra('Registra los gastos diarios para ver la foto completa.','Registren los gastos diarios para ver la foto completa.')}`;
    else insight = `📋 Presupuesto base listo.${registra('Registra los gastos diarios para entender en qué se va el dinero.','Registren los gastos diarios para entender en qué se va el dinero.')}`;
  }

  // Línea de valor (DA-40): igual para todos los retos; también si saltaron los números (D2 de la Fase 68).
  const valorHtml = !completo ? '' : `
    <div class="aviso valor"><span class="aviso-ico">📲</span><span>${_tx(
      'Desde hoy: anota cada gasto en <b>Inicio</b> y mira en <b>Cómo vamos</b> si el mes va como lo planeaste.',
      'Desde hoy: anoten cada gasto en <b>Inicio</b> y vean en <b>Cómo vamos</b> si el mes va como lo planearon.')}</span></div>`;

  // Invitación solo si hay un miembro y el hogar no es de una persona (DA-37)
  const miembros = Object.keys((window.HOGAR && window.HOGAR.miembros) || {}).length;
  const quien    = conQuienSeComparte(_onbData.tipoHogar);
  const invHtml  = miembros < 2 && quien ? `
  <div class="aviso invitacion">
    <p>¿Quieres invitar a ${quien} para que revisen esto juntos?</p>
    <p id="onb-codigo-error" class="campo-error oculto" role="alert"></p>
    <div class="aviso-botones">
      <button class="btn btn-secundario chico" onclick="mostrarCodigoInv()">Compartir código</button>
      <button class="btn btn-texto chico" onclick="this.closest('.aviso').classList.add('oculto')">Lo hago después</button>
    </div>
  </div>` : '';

  return `
<div class="ventana-pagina">
  <div class="ventana-cuerpo onb-resumen">
    <div class="onb-emoji">✅</div>
    <h2 class="onb-title">Así queda el mes</h2>
    ${inc > 0 ? `
    <div class="cuenta">${filasCuenta({ inc, ahorro, gastos, uno: _tx(true, false), detalle: detalleIngresos(ing, _tx(true, false)) })}</div>
    ${deudas}
    ${incluyeMas ? `<p class="onb-res-nota">${_tx('Incluye todo tu presupuesto, no solo lo de estas pantallas.','Incluye todo su presupuesto, no solo lo de estas pantallas.')}</p>` : ''}
    ${insight ? `<div class="aviso nota">${insight}${estado === 'alerta' && gastos <= inc ? `<div class="aviso-botones"><button class="btn btn-secundario chico" onclick="onbAjustarAhorro()">Ajustar el ahorro</button></div>` : ''}</div>` : ''}
    ` : `<p class="onb-sub">Saltaron los números — pueden configurarlos desde ⚙️&nbsp;Configuración en cualquier momento.</p>`}
    ${valorHtml}
    ${invHtml}
  </div>
  <div class="pie recorrido">
    <button class="btn btn-texto" onclick="cerrarOnboarding()">Cancelar</button>
    <button class="btn btn-primario" onclick="guardarPresupuestoBase()">Guardar y empezar →</button>
  </div>
</div>`;
}

window.mostrarCodigoInv = function() {
  const codigo = window.HOGAR && window.HOGAR.codigoHogar;
  if (codigo) copiarCodigo(codigo, 'onb-codigo-error');
};

// ── NAVEGACIÓN ────────────────────────────────────────────────────────────────

// Siguiente pantalla después de la actual (Siguiente y Saltar avanzan igual).
// DA-39 y DA-40: P3 → 41 → 42 → 43 → 44 → resumen; el onboarding completo y Reconfigurar entran en P3.
function _siguiente() {
  // El ahorro va primero, justo después de los ingresos: el orden de la cuenta del mes (DA-43)
  if (_onbStep === 43 && _onbData._desdeResumen) { _onbData._desdeResumen = false; return 99; }
  return { 3: 43, 43: 41, 41: 42, 42: 44, 44: 99 }[_onbStep] || _onbStep + 1;
}

// Desde el resumen, cuando el ahorro es lo que hace pasarse: vuelve a la barra, que ya conoce los gastos
window.onbAjustarAhorro = function() {
  _onbData._desdeResumen = true;
  _onbStep = 43;
  _renderStep();
};

window.onbNext = function() {
  _leerCampos(_onbStep);
  if (_onbStep === 1)  { _onbStep = 45; _renderStep(); return; }   // Actualizar nuestro hogar
  if (_onbStep === 45) { guardarPresupuestoBase(); return; }
  if (_onbStep === 2 && _onbData._soloMeta) { guardarPresupuestoBase(); return; }
  _onbStep = _siguiente();
  _renderStep();
};

window.onbSkip = function() {
  // Saltar el ahorro no acepta la meta que la pantalla traía puesta
  if (_onbStep === 43 && _onbData.ahorro === _onbData._metaAhorro) _onbData.ahorro = 0;
  _onbStep = _siguiente();
  _renderStep();
};

function _leerCampos(step) {
  const g = id => {
    const el = document.getElementById(id);
    return el ? leerMonto(el.value) : 0;
  };
  if (step === 3) { _onbData.inc1 = g('oInc1'); _onbData.inc2 = g('oInc2'); }
  // DA-39: los montos de las pantallas 3 a 6 los escribe _campo en _onbData con oninput.
}

// ── GUARDAR ───────────────────────────────────────────────────────────────────

window.guardarPresupuestoBase = async function() {
  const soloFlags = _onbData._soloFlags === true;
  const conTipo   = _onbData._conTipo   === true; // Actualizar mi hogar: también guarda tipoHogar
  const soloMeta  = _onbData._soloMeta  === true;
  const esFlujoParcial = soloFlags || soloMeta;
  const cH = window.HOGAR && window.HOGAR.codigoHogar;
  let flags = null;
  if (cH) {
    const updates = {};
    // Quién guarda: el banner del segundo miembro nombra a esta persona (DA-37)
    const yo = { uid: window.UID,
                 nombre: (window.HOGAR.miembros && window.HOGAR.miembros[window.UID] && window.HOGAR.miembros[window.UID].nombre)
                         || (window.CURRENT_USER && window.CURRENT_USER.nombre) || '' };
    // Flujo completo o Reconfigurar presupuesto
    if (!esFlujoParcial) {
      updates['meta/presupuestoBase'] = true;
      updates['meta/configuradoPor']  = yo;
    }
    // Guardar tipoHogar: flujo completo, Reconfigurar o Actualizar mi hogar
    if ((conTipo || !esFlujoParcial) && _onbData.tipoHogar) {
      updates['meta/tipoHogar'] = _onbData.tipoHogar;
    }
    // Guardar reto: solo "Cambiar nuestro reto" (DA-40: el onboarding ya no lo pregunta)
    if (soloMeta && _onbData.reto) {
      updates['meta/reto'] = _onbData.reto;
    }
    // Quién eligió el reto, cada vez que se guarda (Jaime, sesión v2.4: opción B)
    if (updates['meta/reto']) updates['meta/retoPor'] = yo;
    // Guardar flags de perfil: soloFlags o flujo completo/reconfigurar
    if (!soloMeta) {
      // DA-35 y DA-39: se guardan los once como true o false explícito — un toggle sin tocar queda
      // en false. Los flujos que no preguntan los cinco de DA-39 los precargan como el hogar los ve.
      flags = _flagsOnb();
      Object.keys(flags).forEach(k => { updates['perfil/' + k] = flags[k]; });
      updates['perfil/perfilCompleto'] = true;
    }
    // Si no se guarda, la ventana sigue abierta y en memoria no cambia nada (DA-41, paso 8)
    const ok = await guardarEnVentana('presupuestoModal', document.querySelector('#onbInner .pie .btn-primario'), 'Guardando…',
      () => db.ref(`hogares/${cH}`).update(updates), 'No se pudo guardar.');
    if (!ok) return;
    if (!esFlujoParcial) _aplicarOnbDataAD();
    // La copia en memoria tiene que quedar igual a Firebase: si no, el siguiente flujo
    // (Reconfigurar, Cambiar mi meta) precarga el reto viejo y lo vuelve a escribir.
    if (updates['meta/tipoHogar'] && window.HOGAR.meta) window.HOGAR.meta.tipoHogar = updates['meta/tipoHogar'];
    if (flags) window.HOGAR.perfil = Object.assign(window.HOGAR.perfil || {}, flags, { perfilCompleto: true });
    if (updates['meta/reto'] && window.HOGAR.meta) window.HOGAR.meta.reto = updates['meta/reto'];
    if (updates['meta/presupuestoBase'] && window.HOGAR.meta) window.HOGAR.meta.presupuestoBase = true;
    if (updates['meta/configuradoPor'] && window.HOGAR.meta) window.HOGAR.meta.configuradoPor = yo;
    if (updates['meta/retoPor'] && window.HOGAR.meta) window.HOGAR.meta.retoPor = yo;
  } else if (!esFlujoParcial) _aplicarOnbDataAD();
  if (!esFlujoParcial) save();
  // Reconfigurar (_orig) no es un onboarding nuevo: no se registra (Fase 52)
  if (!esFlujoParcial && !_onbData._orig && typeof trackEvent === 'function') trackEvent('onboarding_completado');
  cerrarOnboarding();
  toast(soloMeta ? '✓ Reto guardado' : soloFlags ? '✓ Hogar actualizado' : '✓ Presupuesto guardado');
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

  // Reconfigurar trae _orig (lo precargado): solo se escribe lo que la persona cambió.
  // Onboarding inicial (sin _orig): se escribe todo lo que tenga valor, como siempre.
  // Antes Reconfigurar reescribía todo: Agua y Energía absorbía Gas + Internet sin quitarlos
  // (confirmado en campo, SNBDPA dic 2026) e Ingresos se reconstruía desde cero.
  const orig   = _onbData._orig || null;
  const cambio = key => !orig || (_onbData[key] || 0) !== (orig[key] || 0);

  // Ingresos por dueño (DA-42, D-I3): «Tu ingreso fijo» es de quien llena la pantalla y el segundo campo
  // de la otra persona, o por asignar. Sin Ingreso principal ni Otros ingresos. Reemplaza setInc(0/1) de DA-32.
  const yo    = miUid();
  const otroD = _duenioSegundoCampo();
  // Quién lo escribió, cuando no es el dueño (D-I1)
  const conRastro = f => {
    if (f.duenio === yo) delete f.editadoPor;
    else f.editadoPor = { uid: yo, nombre: user, en: Date.now() };
    return f;
  };
  if (!orig) {
    T.income = [];
    if (_onbData.inc1) T.income.push({ label: 'Ingreso fijo', value: _onbData.inc1, fixed: true, duenio: yo });
    if (_onbData.inc2 && otroD) T.income.push(conRastro({ label: 'Ingreso fijo', value: _onbData.inc2, fixed: true, duenio: otroD }));
    // Una fila aunque sea en 0: un mes sin income no se pinta
    if (!T.income.length) T.income = [{ label: 'Ingreso fijo', value: 0, fixed: true, duenio: yo }];
  } else {
    if (!T.income) T.income = [];
    // Antes de cambiar nada, cada fijo queda con su dueño escrito: guardar cambia configuradoPor y de él
    // depende de quién es Ingreso principal en los meses sin la forma nueva (caso 3 de D-I4, Jaime 20 dic)
    const ing = ingresosDelMes(T.income, null);
    ing.fijos.forEach(f => { if (T.income[f.i].duenio === undefined && f.duenio) T.income[f.i].duenio = f.duenio; });
    const porDuenio = (duenio, val) => {
      const suyos = ing.fijos.filter(f => f.duenio === duenio);
      if (suyos.length > 1) return; // varios fijos: el campo muestra la suma y se cambian en Config
      if (suyos.length === 1) T.income[suyos[0].i] = conRastro({ ...T.income[suyos[0].i], value: val });
      else if (val) T.income.push(conRastro({ label: 'Ingreso fijo', value: val, fixed: true, duenio }));
    };
    if (cambio('inc1')) porDuenio(yo, _onbData.inc1 || 0);
    if (cambio('inc2') && otroD) porDuenio(otroD, _onbData.inc2 || 0);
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
  total('tieneDeudas',    'deuda',     'Deudas',    'Tarjetas de Crédito', ['Créditos', 'Libranzas']); // DA-44
}

// ── RECORDATORIO "AÚN NO TIENEN PRESUPUESTO" (DA-37) ──────────────────────────
// Reemplaza el banner "✨ Nueva función disponible". Lo ve cualquier miembro mientras falte
// meta/presupuestoBase; abre el onboarding en Ingresos (DA-40). "Después" lo oculta hasta la próxima apertura.
// Llamado desde app.js en onHogarReady() y al guardar el presupuesto.

function verificarRecordatorioPresupuesto() {
  const el   = document.getElementById('recordatorioPresupuesto');
  const meta = window.HOGAR && window.HOGAR.meta;
  if (!el || !meta) return;
  if (meta.presupuestoBase) { el.classList.add('oculto'); el.innerHTML = ''; return; }
  const uno = meta.tipoHogar === 'soltero';
  const t   = (a, b) => uno ? a : b;
  el.innerHTML = `
  <div class="aviso franja bien">
    <div class="aviso-tit"></div>
    <div>${t('Ármalo para ver si te alcanza el mes.', 'Ármenlo para ver si les alcanza el mes.')} Son pocas pantallas.</div>
    <div class="aviso-botones">
      <button class="btn btn-primario chico" onclick="iniciarOnboarding()">Armarlo ahora →</button>
      <button class="btn btn-texto chico" onclick="document.getElementById('recordatorioPresupuesto').classList.add('oculto')">Después</button>
    </div>
  </div>`;
  // Quien se unió lee quién creó el hogar; el nombre va como texto, no como HTML.
  const creador = meta.creadoPor && meta.creadoPor !== window.UID && meta.nombreCreador;
  el.querySelector('.aviso-tit').textContent = creador
    ? `${meta.nombreCreador} creó el hogar, pero aún no tienen presupuesto`
    : t('Aún no tienes presupuesto', 'Aún no tienen presupuesto');
  el.classList.remove('oculto');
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
  if (!_bannerM2) { banner.classList.add('oculto'); return; }
  if (!D || !D.income) return; // sin presupuesto cargado todavía: renderAll lo vuelve a llamar
  const { cats, ing, inc, ahorro, gastos } = _totalesPresupuesto(D);
  const b = _bannerM2;
  const retoTxt = b.reto ? retoTexto(b.reto, b.tipoHogar) : null;
  const retoLinea = !retoTxt ? '' : b.retoYo ? `Reto que elegiste: «${retoTxt}»`
    : b.retoAutor ? `Reto que eligió ${escHtml(b.retoAutor)}: «${retoTxt}»`
    : `Reto del hogar: «${retoTxt}»`; // reto anterior a meta/retoPor: no se adivina quién lo eligió
  banner.innerHTML = `
  <div class="aviso franja atencion">
    <div><strong>${escHtml(b.autor)}</strong> armó el presupuesto del mes.</div>
    <div class="cuenta">${filasCuenta({ inc, ahorro, gastos, uno: false, detalle: detalleIngresos(ing, false) })}</div>
    ${avisoDeudas(cats, ing, curM, false)}
    ${retoLinea ? `<div class="m2-reto">${retoLinea}</div>` : ''}
    <div class="m2-q">¿Estás de acuerdo con estos números?</div>
    ${b.error ? avisoError('No se pudo guardar.') : ''}
    <div class="aviso-botones">
      <button class="btn btn-primario chico" onclick="bannerAcuerdo(this)">Se ve bien 👍</button>
      <button class="btn btn-secundario chico" onclick="bannerAjuste()">Tengo un ajuste</button>
    </div>
  </div>`;
  banner.classList.remove('oculto');
}

window.bannerAcuerdo = async function(boton) {
  const uid = firebase.auth(firebase.app('fp')).currentUser?.uid;
  const cH  = window.HOGAR && window.HOGAR.codigoHogar;
  if (uid && cH) {
    boton.disabled = true;
    try { await conLimite(() => db.ref(`hogares/${cH}/miembros/${uid}/acuerdoPresupuesto`).set(true)); }
    catch(e) {
      console.error('bannerAcuerdo:', e);
      if (_bannerM2) { _bannerM2.error = true; renderBannerMiembro2(); }
      return;
    }
  }
  _bannerM2 = null;
  document.getElementById('bannerMiembro2').classList.add('oculto');
  toast('✓ Quedaron de acuerdo con el presupuesto.');
};

// D-I5: Config con Ingresos, Ahorro y Presupuesto de gastos abiertos, lo demás plegado, y la fila propia marcada (G3).
// Sin toast (D12): la fila marcada dice dónde mirar.
window.bannerAjuste = function() {
  _bannerM2 = null;
  document.getElementById('bannerMiembro2').classList.add('oculto');
  marcarMisIngresos = true;
  abrirConfig();
  ['hogar', 'acc'].forEach(cfgPlegar);
  ['ing', 'aho', 'bud'].forEach(cfgAbrir);
  const fila = document.querySelector('#ingresosConfig .cfg-income-row.marcada');
  if (fila) fila.scrollIntoView({ block: 'center' });
};

// ── CONFIG — SECCIONES AHORRO Y PRESUPUESTO DE GASTOS ─────────────────────────────────────────

// true: Config se abrió antes de que llegara el presupuesto; renderAll la vuelve a pintar (Fase 85)
let _cfgEsperaD = false;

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

  // Sin el presupuesto en memoria no se sabe si el hogar tiene uno: no se ofrece configurarlo
  _cfgEsperaD = !D.categories;
  const secAhorro = document.getElementById('cfg-sec-aho');
  secAhorro.classList.add('oculto');
  if (_cfgEsperaD) { el.innerHTML = '<p class="cfg-empty">Cargando...</p>'; return; }

  // Año sin meses guardados (enero): vale el presupuesto heredado que loadFixed dejó en D (Fase 85)
  if (!Object.keys(budgetAnual).length) {
    D.categories.forEach(cat => (cat.items || []).forEach(item => {
      if (item.budget > 0) budgetAnual[`${cat.name}|${item.label}`] = item.budget;
    }));
  }

  // Presupuesto no configurado si no hay ningún budget > 0 en ningún mes
  const tieneBudget = Object.keys(budgetAnual).length > 0;
  if (!tieneBudget) {
    el.innerHTML = `
    <p class="cfg-empty">No hay presupuesto configurado todavía.</p>
    <button class="btn btn-primario ancho" onclick="iniciarOnboarding()">
      Configurar presupuesto base
    </button>`;
    return;
  }

  // El valor de un ítem es el del mes abierto, que es el que se edita. El máximo del año (DA-18) solo para
  // un ítem de fecha fija sin valor en este mes, o si el mes no tiene presupuesto. Antes mandaba siempre el
  // máximo: bajar un monto no se veía (Fase 99)
  const mesConPlan = D.categories.some(c => (c.items || []).some(i => i.budget > 0));
  const getBudget = (catName, itemLabel, delMes) => {
    const cat  = D.categories.find(c => c.name === catName);
    const item = cat && (cat.items || []).find(i => i.label === itemLabel);
    const fijo = item && item.months && item.months.length;
    return delMes || (mesConPlan && !fijo ? 0 : budgetAnual[`${catName}|${itemLabel}`]) || 0;
  };

  // A3: Config solo muestra las categorías que aplican al perfil del hogar
  // El ahorro nunca se suma con los gastos: tiene su propia sección (DA-43, punto 7)
  const esAhorro = c => c.name.includes('Ahorro');
  const visibles = filtrarCategoriasPorPerfil(D.categories || []);
  const ahorro   = visibles.filter(esAhorro), gastos = visibles.filter(c => !esAhorro(c));

  // Lo planeado de unas categorías en un mes, y en los doce
  const totalMes = (cs, m) => cs.reduce((s, cat) =>
    s + planItems(cat).reduce((ss, r) =>
      ss + calcPresupuestoBase({ ...r, budget: getBudget(cat.name, r.label, r.budget) }, m), 0), 0);
  const totalAnio = cs => Array.from({ length: 12 }, (_, m) => totalMes(cs, m)).reduce((a, b) => a + b, 0);

  // ci es el índice en D.categories (no en las visibles) — necesario para abrirModalCategoria
  const indice = cat => D.categories.findIndex(c => c.name === cat.name);

  // Los ítems de una categoría, con su botón de editar
  const detalle = (cat, editar) => planItems(cat).map(r => {
    const tieneMes = r.months && r.months.length;
    const mesBadge = tieneMes
      ? `<span class="insignia bien">${MESES_CORTO[r.months[0]]}</span>`
      : '';
    const freqBadge = !tieneMes && r.frecuencia && r.frecuencia !== 'mensual'
      ? `<span class="insignia">${r.frecuencia}</span>` : '';
    const budget = getBudget(cat.name, r.label, r.budget);
    return `
      <div class="cfg-item-row">
        <span class="cfg-item-lbl">${r.label} ${mesBadge || freqBadge}</span>
        <span class="cfg-item-right"><span class="cfg-item-val">${budget ? fmt(budget) : '—'}</span></span>
      </div>`;
  }).join('') + `
        <div class="cfg-cat-accion">
          <button class="cfg-edit-cat-btn" onclick="abrirModalCategoria(${indice(cat)})">✏️ ${editar}</button>
        </div>`;

  const cats = gastos.map((cat) => {
    const ci = indice(cat);
    const items = planItems(cat);
    // DA-43, punto 7: la cifra es la del mes, y las filas suman exactamente el Total mes.
    // Los ítems de abajo siguen con su valor completo y la insignia de su mes (DA-18).
    const total = items.reduce((s, r) => s + calcPresupuestoBase({ ...r, budget: getBudget(cat.name, r.label, r.budget) }, curM), 0);
    // Nada que pagar este mes, pero sí en otros: "Se paga en Abr y Sep", nunca $0 ni Sin definir
    const otrosMeses = total ? [] : [...new Set(items
      .filter(r => r.months && r.months.length && getBudget(cat.name, r.label, r.budget) > 0)
      .flatMap(r => r.months))].sort((a, b) => a - b).map(m => MESES_CORTO[m]);
    const sinDef = total === 0 && !otrosMeses.length;
    const cifra = total ? fmt(total)
      : otrosMeses.length ? `Se paga en ${otrosMeses.slice(0, -1).join(', ')}${otrosMeses.length > 1 ? ' y ' : ''}${otrosMeses.at(-1)}`
      : 'Sin definir';

    return `
    <div class="cfg-cat-item${sinDef ? ' cfg-cat-undef' : ''}">
      <div class="cfg-cat-hdr" onclick="cfgCatToggle(${ci})">
        <span class="cfg-cat-name">${cat.name}</span>
        <span class="cfg-cat-right">
          <span class="cfg-cat-tot${otrosMeses.length ? ' texto' : ''}">${cifra}</span>
          <span class="chevron cerrado" id="cfg-cat-chev-${ci}"></span>
        </span>
      </div>
      <div class="cfg-cat-body plegado" id="cfg-cat-body-${ci}">
        ${detalle(cat, 'Editar categoría')}
      </div>
    </div>`;
  }).join('');

  // Los mismos dos cuadros en las dos secciones; el total de gastos da lo mismo que Se van
  const cuadros = (verbo, cs) => `
  <div class="cfg-resumen">
    ${cuadroResumen(`Lo que ${esHogarSolo() ? 'planeaste' : 'planearon'} ${verbo} en ${MONTHS[curM].toLowerCase()}`, [['', totalMes(cs, curM)]], 'Total mes')}
    ${cuadroResumen(`Para todo ${curY}`, [['', totalAnio(cs)]], 'Total año')}
  </div>`;
  el.innerHTML = `<div>${cats}</div>${cuadros('gastar', gastos)}`;
  if (ahorro.length) {
    document.getElementById('ahorroConfig').innerHTML =
      `<div class="cfg-ahorro">${ahorro.map(c => detalle(c, 'Editar ahorro')).join('')}</div>${cuadros('ahorrar', ahorro)}`;
    secAhorro.classList.remove('oculto');
  }
}

window.cfgCatToggle = function(ci) {
  const body = document.getElementById('cfg-cat-body-' + ci);
  const chev = document.getElementById('cfg-cat-chev-' + ci);
  if (!body) return;
  const cerrado = body.classList.toggle('plegado');
  if (chev) chev.classList.toggle('cerrado', cerrado);
};

// ── MODAL EDITAR CATEGORÍA ────────────────────────────────────────────────────

// Editar ahorro: la barra va bajo Ahorro Programado. Sin ahorro, abre en la meta y se guarda con Listo.
function _abrirBarraCfg(ci, cuerpo) {
  const LBL   = 'Ahorro Programado';
  const item  = () => D.categories[ci].items.find(r => r.label === LBL) || {};
  const fila  = [...cuerpo.querySelectorAll('.cfg-modal-row')].find(f => f.querySelector('.cfg-modal-lbl').textContent.trim() === LBL);
  if (!fila) return;
  const input = fila.querySelector('input');
  // Con otra frecuencia, la caja lleva el valor completo: $300.000 al mes son $900.000 cada trimestre
  const veces = () => 1200000 / (calcPresupuestoBase({ ...item(), budget: 1200000 }, curM) || 1200000);
  fila.insertAdjacentHTML('afterend', '<div id="barraAhorroCfg"></div>');
  _barraA = {
    id: 'barraAhorroCfg', uno: esHogarSolo(), propuesto: null,
    leer:   () => ({ pres: D }),
    actual: () => calcPresupuestoBase(item(), curM),
    poner:  v => { input.value = v * veces() || ''; updBudgetModal(ci, LBL, String(v * veces())); }
  };
  const { ahorro, meta } = _datosAhorro();
  if (!ahorro && meta) { _barraA.propuesto = meta; input.value = meta; }
  cuerpo.oninput = cuerpo.onchange = e => {
    if (!_barraA || e.target.type === 'range') return;
    // Tocar otra caja no descarta la meta; tocar la del ahorro, sí
    if (fila.contains(e.target)) _barraA.propuesto = null;
    _pintarBarraAhorro();
  };
  _pintarBarraAhorro();
}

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
      ? `<select class="cfg-freq-sel con-mes"
           onchange="updMesModal(${ci},'${r.label}',this.value)">
           ${MESES.map((m, idx) => `<option value="${idx}"${idx === mesActual ? ' selected' : ''}>${m}</option>`).join('')}
         </select>`
      : `<select class="cfg-freq-sel" onchange="updFrecuenciaModal(${ci},'${r.label}',this.value)">
           ${freqs.map(f => `<option value="${f}"${(r.frecuencia||'mensual')===f?' selected':''}>${f}</option>`).join('')}
         </select>`;
    return `
    <div class="cfg-modal-row">
      <label class="cfg-modal-lbl">${r.label}${tieneMes ? ` <span class="cfg-modal-mes">(${MESES[r.months[0]]})</span>` : ''}</label>
      <div class="cfg-modal-monto">
        <div class="campo-caja"><span class="pre">$</span>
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
  const cuerpo = document.getElementById('cfgCatModalBody');
  cuerpo.innerHTML = rows;
  _barraA = null;
  if (cat.name.includes('Ahorro')) _abrirBarraCfg(ci, cuerpo);
  modal.classList.remove('oculto');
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
  D.categories[ci].items[ri].budget = leerMonto(val);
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

// guardar: con Listo se guarda la meta de ahorro propuesta; con ✕, no
window.cerrarModalCategoria = function(guardar) {
  if (guardar && _barraA && _barraA.propuesto) _barraA.poner(_barraA.propuesto);
  _barraA = null;
  const modal = document.getElementById('cfgCatModal');
  if (modal) modal.classList.add('oculto');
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

// ── MODALES DE INGRESOS (DA-42, D-I1 a D-I3) ────────────────────────────────

// Opciones de ¿De quién? (D-I2, D-I3): los miembros y, mientras alguien no se una, el lugar por asignar
function _opcionesDuenio(sel) {
  const mbrs = (window.HOGAR && window.HOGAR.miembros) || {};
  const ops  = Object.keys(mbrs).map(u => [u, nombreMiembro(u)]);
  const tipo = ((window.HOGAR || {}).meta || {}).tipoHogar;
  if (tipo !== 'soltero' && (Object.keys(mbrs).length < 2 || sel === 'pareja')) ops.push(['pareja', nombrePorAsignar()]);
  return ops.map(([v, t]) => `<option value="${v}"${v === sel ? ' selected' : ''}>${escHtml(t)}</option>`).join('');
}

const _montoDe = id => leerMonto(document.getElementById(id).value);

// ── Ingreso fijo: agregar (i = -1), editar o borrar. Vive en el mes que se está viendo, como hoy. ──

window.abrirModalIngreso = function(i) {
  const modal = document.getElementById('cfgIngModal');
  if (!modal || !D || !D.income) return;
  const nuevo = i < 0;
  const f     = nuevo ? null : ingresosMesActual().fijos.find(x => x.i === i);
  if (!nuevo && !f) return;
  const solo  = esHogarSolo();
  const yo    = miUid();
  const d     = nuevo ? yo : f.duenio;
  // ¿De quién? al agregar y cuando el ingreso no tiene dueño (D-I4: ¿De quién es?), o está por asignar
  // y ya hay alguien más en el hogar
  const varios   = Object.keys((window.HOGAR && window.HOGAR.miembros) || {}).length > 1;
  const pregunta = !solo && (nuevo || !d || (d === 'pareja' && varios));
  document.getElementById('cfgIngIndex').value = i;
  document.getElementById('cfgIngLabel').value = nuevo ? '' : (f.label || '');
  document.getElementById('cfgIngInput').value = nuevo ? '' : (f.value || '');
  document.getElementById('cfgIngQuienCampo').classList.toggle('oculto', !pregunta);
  document.getElementById('cfgIngQuien').innerHTML = _opcionesDuenio(d || yo);
  document.getElementById('cfgIngModalTitle').textContent =
    nuevo ? 'Agregar ingreso fijo'
    : solo ? 'Tu ingreso fijo'
    : d === 'pareja' ? `Ingreso fijo de ${nombrePorAsignar(true)}`
    : d ? `Ingreso fijo de ${nombreMiembro(d)}` : 'Ingreso fijo';
  // Editar el de otro deja rastro y la ventana lo dice (D-I1)
  document.getElementById('cfgIngAyuda').textContent =
    (solo || nuevo || !d || d === yo) ? ''
    : d === 'pareja' ? (varios ? '' : `Cuando ${nombrePorAsignar(true)} se una, lo verá como suyo.`)
    : `${nombreMiembro(d)} verá que lo cambiaste tú.`;
  document.getElementById('cfgIngCancelar').classList.toggle('oculto', !nuevo);
  document.getElementById('cfgIngBorrar').classList.toggle('oculto', nuevo);
  ['cfgIngLabel', 'cfgIngInput'].forEach(c => errorCampo(c, ''));
  modal.classList.remove('oculto');
};

window.cerrarModalIngreso = function() {
  const modal = document.getElementById('cfgIngModal');
  if (modal) modal.classList.add('oculto');
};

window.guardarModalIngreso = function() {
  const i     = parseInt(document.getElementById('cfgIngIndex').value);
  const label = (document.getElementById('cfgIngLabel').value || '').trim();
  const val   = _montoDe('cfgIngInput');
  if (hayErrores([['cfgIngLabel', !label && 'Escribe qué es este ingreso.']])) return;
  if (!D.income) D.income = [];
  const yo       = miUid();
  const pregunta = !document.getElementById('cfgIngQuienCampo').classList.contains('oculto');
  const nuevo    = i < 0;
  const f        = nuevo ? null : ingresosMesActual().fijos.find(x => x.i === i);
  if (!nuevo && !f) { cerrarModalIngreso(); return; }
  const duenio   = pregunta ? document.getElementById('cfgIngQuien').value : (nuevo ? yo : f.duenio);
  const fila     = nuevo ? { fixed: true } : { ...D.income[i] };
  fila.label = label; fila.value = val;
  if (duenio) fila.duenio = duenio; else delete fila.duenio;
  // Rastro: quién lo escribió cuando no es el dueño (D-I1)
  if (yo && duenio !== yo) fila.editadoPor = { uid: yo, nombre: user, en: Date.now() };
  else delete fila.editadoPor;
  if (nuevo) D.income.push(fila); else D.income[i] = fila;
  recalc(); save();
  toast(nuevo ? '✓ Ingreso agregado' : '✓ Ingreso actualizado');
  cerrarModalIngreso();
  renderIngresosConfig();
};

// Borrar (D10): con Deshacer. save() lo pone en la cola si no hay conexión.
window.borrarIngresoEditado = function() {
  const i = parseInt(document.getElementById('cfgIngIndex').value);
  if (!D.income || !D.income[i]) return;
  const [ingreso] = D.income.splice(i, 1);
  const pintar = () => { recalc(); save(); renderIngresosConfig(); };
  pintar();
  cerrarModalIngreso();
  toast('✓ Ingreso borrado', () => { D.income.splice(Math.min(i, D.income.length), 0, ingreso); pintar(); });
};

// ── Ingreso adicional (D-I2): vive en adicionales/{año}/{mes}, aparte del presupuesto, y no crea el mes.
// Uno que siga en pl (hogar anterior a DA-42) se pasa al nodo nuevo al editarlo o borrarlo, junto con los
// demás de su mes, en una sola escritura. ──

let _adicEditado = null; // { mes, id, i }: id si vive en el nodo nuevo, i si sigue en pl

window.abrirModalIngresoExtra = function(mes, id, i) {
  const modal = document.getElementById('cfgIngExtraModal');
  if (!modal) return;
  const nuevo = !id && !(i >= 0);
  const a     = nuevo ? null : adicionalesDelAnio().find(x => x.mes === mes && (id ? x.id === id : (x.enPl && x.i === i)));
  if (!nuevo && !a) return;
  _adicEditado = nuevo ? null : { mes, id, i };
  const solo = esHogarSolo();
  document.getElementById('cfgIngExtraLabel').value = nuevo ? '' : a.label;
  document.getElementById('cfgIngExtraMonto').value = nuevo ? '' : a.value;
  document.getElementById('cfgIngExtraQuienCampo').classList.toggle('oculto', solo);
  document.getElementById('cfgIngExtraQuien').innerHTML = _opcionesDuenio(nuevo ? miUid() : (a.duenio || miUid()));
  document.getElementById('cfgIngExtraMes').innerHTML =
    MONTHS.map((n, m) => `<option value="${m}"${m === mes ? ' selected' : ''}>${n} ${curY}</option>`).join('');
  document.getElementById('cfgIngExtraCancelar').classList.toggle('oculto', !nuevo);
  document.getElementById('cfgIngExtraBorrar').classList.toggle('oculto', nuevo);
  ['cfgIngExtraLabel', 'cfgIngExtraMonto'].forEach(c => errorCampo(c, ''));
  avisoVentana('cfgIngExtraModal', '');
  modal.classList.remove('oculto');
};

window.cerrarModalIngresoExtra = function() {
  const modal = document.getElementById('cfgIngExtraModal');
  if (modal) modal.classList.add('oculto');
};

// Escrituras de un cambio a un adicional: borra el original (del nodo, o pasando su mes de pl a la forma nueva
// sin él) y, si hay `nuevo`, lo escribe en el mes que diga. Una sola escritura sobre el hogar.
async function _escriturasAdicional(orig, nuevo) {
  const ups = {};
  if (orig && orig.id) ups[`adicionales/${curY}/${orig.mes}/${orig.id}`] = null;
  if (orig && orig.i >= 0) {
    const income = orig.mes === curM ? D.income : (await db.ref(dKey(curY, orig.mes) + '/income').once('value')).val();
    const forma  = formaNuevaIngresos(income, orig.i);
    ups[`pl/${curY}/${orig.mes}/income`] = forma.income;
    Object.keys(forma.adicionales).forEach(k => { ups[`adicionales/${curY}/${orig.mes}/${k}`] = forma.adicionales[k]; });
  }
  if (nuevo) {
    const k = (orig && orig.id && orig.mes === nuevo.mes) ? orig.id : db.ref().push().key;
    ups[`adicionales/${curY}/${nuevo.mes}/${k}`] = registroAdicional(nuevo);
  }
  return ups;
}

// Después de escribir: si el mes de pl que cambió es el que se está viendo, D ya no lleva esas filas
function _despuesDeAdicional(orig, ups) {
  if (orig && orig.i >= 0) {
    if (orig.mes === curM) D.income = ups[`pl/${curY}/${orig.mes}/income`];
    olvidarPlExtras(orig.mes);
  }
  recalc();
  renderIngresosConfig();
}

window.guardarModalIngresoExtra = async function() {
  const label = (document.getElementById('cfgIngExtraLabel').value || '').trim();
  const val   = _montoDe('cfgIngExtraMonto');
  const mes   = parseInt(document.getElementById('cfgIngExtraMes').value);
  const solo  = esHogarSolo();
  const quien = solo ? miUid() : document.getElementById('cfgIngExtraQuien').value;
  if (hayErrores([
    ['cfgIngExtraLabel', !label && 'Escribe qué es este ingreso.'],
    ['cfgIngExtraMonto', !val && 'Escribe el monto.']
  ])) return;
  const orig  = _adicEditado;
  const previo = orig ? adicionalesDelAnio().find(x => x.mes === orig.mes && (orig.id ? x.id === orig.id : (x.enPl && x.i === orig.i))) : null;
  const nuevo = { label, value: val, mes, duenio: quien,
                  por: (previo && previo.por) || miUid(), en: (previo && previo.en) || Date.now() };
  let ups = null;
  const ok = await guardarEnVentana('cfgIngExtraModal', document.getElementById('cfgIngExtraGuardar'), 'Guardando…', async () => {
    ups = await _escriturasAdicional(orig, nuevo);
    await db.ref(`hogares/${window.HOGAR.codigoHogar}`).update(ups);
  }, 'No se pudo guardar.');
  if (!ok) return;
  _despuesDeAdicional(orig, ups);
  toast(orig ? '✓ Ingreso actualizado' : '✓ Ingreso adicional guardado');
  cerrarModalIngresoExtra();
};

window.borrarIngresoExtra = async function() {
  const orig = _adicEditado;
  if (!orig) return;
  const a = adicionalesDelAnio().find(x => x.mes === orig.mes && (orig.id ? x.id === orig.id : (x.enPl && x.i === orig.i)));
  if (!a) return;
  let ups = null;
  const ok = await guardarEnVentana('cfgIngExtraModal', document.getElementById('cfgIngExtraBorrar'), 'Borrando…', async () => {
    ups = await _escriturasAdicional(orig, null);
    await db.ref(`hogares/${window.HOGAR.codigoHogar}`).update(ups);
  }, 'No se pudo borrar.');
  if (!ok) return;
  _despuesDeAdicional(orig, ups);
  cerrarModalIngresoExtra();
  // Deshacer lo devuelve al nodo nuevo, en su mes
  const y = curY;
  toast('✓ Ingreso borrado', () => {
    db.ref(`${adAnioKey(y)}/${orig.mes}`).push(registroAdicional(a))
      .catch(() => toast('No se pudo deshacer. ' + REVISA_CONEXION));
  });
};

window.updBudget = function(ci, ri, v) {
  const val = leerMonto(v);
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
    // Por dueño, no por posición (DA-42, D-I3): lo mío y lo de la otra persona; con varios, la suma
    ...(() => {
      const fijos = ingresosMesActual().fijos;
      const de    = d => fijos.filter(f => f.duenio === d);
      const suma  = d => de(d).reduce((s, f) => s + f.value, 0);
      const otroD = _duenioSegundoCampo();
      return { inc1: suma(miUid()), _inc1Varios: de(miUid()).length > 1,
               inc2: otroD ? suma(otroD) : 0, _inc2Varios: !!otroD && de(otroD).length > 1 };
    })(),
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
    deuda:      g('Deudas','Tarjetas de Crédito') + g('Deudas','Créditos') + g('Deudas','Libranzas'),
    // DA-39: mismos ítems que _aplicarOnbDataAD reparte
    salud:      g('Salud','Medicina Prepagada') + g('Salud','Droguería') + g('Salud','Cita Médica') +
                g('Salud','Cita Pediátrica'),
    regalos:    g('Regalos','Regalos') + g('Regalos','Celebraciones'),
    vestuario:  g('Vestuario','Ropa') + g('Vestuario','Zapatos') + g('Vestuario','Uniformes'),
    tipoHogar:  (window.HOGAR && window.HOGAR.meta && window.HOGAR.meta.tipoHogar) || '',
    reto:       (window.HOGAR && window.HOGAR.meta && window.HOGAR.meta.reto) || ''
  };
}
