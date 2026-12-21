// js/finanzas.js
// Responsabilidad: presupuesto mensual — subMonth, save, recalc, renderResumen, defD.
// Depende de: config.js (db), utils.js, offline.js, firebase-paths.js, ui.js

// ── ESTADO ────────────────────────────────────────────────────────────────────

let curY = new Date().getFullYear();
let curM = new Date().getMonth();
let D    = {};
let ADIC = {};      // adicionales/{curY}/{curM} (DA-42): { pushId: { label, value, duenio, por, en } }
let ADIC_ANIO = {}; // adicionales/{curY}: { mes: { pushId: … } } — Config muestra los del año (D-I2)
let unsub    = null;
let refAdic = null, unsubAdic = null;
let _mesD    = null; // de qué mes es D: los adicionales que llegan antes que su mes no se pintan con el D anterior
let wTimer   = null;
let dailyTotals = {};
let _migrating  = false;
let user = '';

// ── ARRANQUE ──────────────────────────────────────────────────────────────────

function arrancarFinanzas() {
  const fu = firebase.auth(firebase.app('fp')).currentUser;
  if (fu) {
    const mbr = window.HOGAR && window.HOGAR.miembros && window.HOGAR.miembros[fu.uid];
    user = mbr ? mbr.nombre : (fu.displayName || fu.email || '').split(' ')[0].split('@')[0];
  }
  updateWhoChip();
  subMonth();
  appLista();
}

function updateWhoChip() {
  const c = document.getElementById('uChip');
  if (!c) return;
  c.textContent = user;
  c.classList.toggle('oculto', !user);
  const dw = document.getElementById('dWhoChip');
  if (dw) dw.textContent = user;
}

// ── DEFAULT DATA ──────────────────────────────────────────────────────────────

function defD() {
  return {
    income: [
      { label:'Salario',       value:0, fixed:true  },
      { label:'Otros ingresos',value:0, fixed:false }
    ],
    categories: [
      { name:'Vivienda', items:[
        { label:'Arriendo / Hipoteca', value:0, budget:0, fixed:true  },
        { label:'Administración',      value:0, budget:0, fixed:true  },
        { label:'Agua y Energía',      value:0, budget:0, fixed:true  },
        { label:'Gas',                 value:0, budget:0, fixed:true  },
        { label:'Internet',            value:0, budget:0, fixed:true  },
        { label:'Telefonía',           value:0, budget:0, fixed:false },
        { label:'Mantenimiento Hogar', value:0, budget:0, fixed:false }
      ]},
      { name:'Alimentación', items:[
        { label:'Frutas y Verduras', value:0, budget:0, fixed:false },
        { label:'Aseo y Víveres',    value:0, budget:0, fixed:false },
        { label:'Loncheras',         value:0, budget:0, fixed:false }
      ]},
      { name:'Transporte', items:[
        { label:'Combustible',            value:0, budget:0, fixed:false },
        { label:'Transporte Público',     value:0, budget:0, fixed:false },
        { label:'Peajes',                 value:0, budget:0, fixed:false },
        { label:'Parqueaderos',           value:0, budget:0, fixed:false },
        { label:'Mantenimiento Vehículo', value:0, budget:0, fixed:false },
        { label:'Cuota Crédito / Leasing',value:0, budget:0, fixed:true  }
      ]},
      { name:'Entretenimiento y Salidas', items:[
        { label:'Streaming',    value:0, budget:0, fixed:true  },
        { label:'Restaurantes', value:0, budget:0, fixed:false },
        { label:'Cine',         value:0, budget:0, fixed:false },
        { label:'Salidas',      value:0, budget:0, fixed:false },
        { label:'Viajes',       value:0, budget:0, fixed:false },
        { label:'Vacaciones',   value:0, budget:0, fixed:false }
      ]},
      { name:'Vestuario', items:[
        { label:'Ropa',      value:0, budget:0, fixed:false },
        { label:'Zapatos',   value:0, budget:0, fixed:false },
        { label:'Uniformes', value:0, budget:0, fixed:false }
      ]},
      { name:'Salud y Belleza', items:[
        { label:'Medicina Prepagada',   value:0, budget:0, fixed:true  },
        { label:'Gimnasio',             value:0, budget:0, fixed:true  },
        { label:'Droguería',            value:0, budget:0, fixed:false },
        { label:'Cita Médica',          value:0, budget:0, fixed:false },
        { label:'Cita Pediátrica',      value:0, budget:0, fixed:false },
        { label:'Peluquería',           value:0, budget:0, fixed:false },
        { label:'Servicios Estéticos',  value:0, budget:0, fixed:false }
      ]},
      { name:'Educación', items:[
        { label:'Universidad',                value:0, budget:0, fixed:true  },
        { label:'Colegio',                    value:0, budget:0, fixed:true  },
        { label:'Jardín',                     value:0, budget:0, fixed:true  },
        { label:'Matrícula',                  value:0, budget:0, fixed:false },
        { label:'Actividades Extracurriculares', value:0, budget:0, fixed:false }
      ]},
      { name:'Seguros e Impuestos', items:[
        { label:'Seguro de Vida',     value:0, budget:0, fixed:true  },
        { label:'Seguro de Hogar',    value:0, budget:0, fixed:true  },
        { label:'Seguro Vehículo',    value:0, budget:0, fixed:true  },
        { label:'SOAT',               value:0, budget:0, fixed:true, months:[8] },
        { label:'Impuestos Vehículo', value:0, budget:0, fixed:true, months:[4] },
        { label:'Impuesto Predial',   value:0, budget:0, fixed:true, months:[3] }
      ]},
      { name:'Regalos y Celebraciones', items:[
        { label:'Regalos',       value:0, budget:0, fixed:false },
        { label:'Celebraciones', value:0, budget:0, fixed:false }
      ]},
      { name:'Ahorro', items:[
        { label:'Ahorro Programado', value:0, budget:0, fixed:true  },
        { label:'Fondo Emergencia',  value:0, budget:0, fixed:false }
      ]},
      { name:'Servicio Doméstico', items:[
        { label:'Salario',             value:0, budget:0, fixed:true             },
        { label:'Prestaciones',        value:0, budget:0, fixed:true             },
        { label:'Intereses Cesantías', value:0, budget:0, fixed:true, months:[0] },
        { label:'Cesantías',           value:0, budget:0, fixed:true, months:[1] },
        { label:'Prima Junio',         value:0, budget:0, fixed:true, months:[5] },
        { label:'Prima Diciembre',     value:0, budget:0, fixed:true, months:[11]}
      ]},
      { name:'Mascotas', items:[
        { label:'Alimento',                  value:0, budget:0, fixed:false },
        { label:'Veterinario',               value:0, budget:0, fixed:false },
        { label:'Vacunas y desparasitación', value:0, budget:0, fixed:false },
        { label:'Baño y peluquería',         value:0, budget:0, fixed:false },
        { label:'Guardería / Paseador',      value:0, budget:0, fixed:true  },
        { label:'Arena y accesorios',        value:0, budget:0, fixed:false }
      ]}
    ]
  };
}


// ── FLAGS DE PERFIL — DA-C3 ───────────────────────────────────────────────────
// Lee los flags del perfil del hogar para filtrar categorías e ítems.
// Default true para todos — hogar sin perfil completo ve todo.
// Excepción DA-31: tieneMascotas es opt-in (=== true) — hogar sin el campo no ve Mascotas.
// DA-39: cinco flags más, leídos con !== false — sin el campo = visible, para que los hogares
// existentes no pierdan categorías que usan; la categoría se oculta solo cuando alguien la apaga.

function getPerfilFlags() {
  const p = (window.HOGAR && window.HOGAR.perfil) || {};
  return {
    tieneVehiculo:  p.tieneVehiculo  !== false,
    tieneEmpleada:  p.tieneEmpleada  !== false,
    tieneEducacion: p.tieneEducacion !== false,
    tieneSeguros:   p.tieneSeguros   !== false,
    tieneMascotas:  p.tieneMascotas  === true,
    tieneTransporte:      p.tieneTransporte      !== false,
    tieneSalud:           p.tieneSalud           !== false,
    tieneEntretenimiento: p.tieneEntretenimiento !== false,
    tieneRegalos:         p.tieneRegalos         !== false,
    tieneVestuario:       p.tieneVestuario       !== false
  };
}

// Filtra ítems de una categoría según los flags del perfil.
// flags opcional: el resumen del onboarding pasa los toggles elegidos, que aún no están guardados (DA-36).
function filtrarItemsPorPerfil(catName, items, flags) {
  const f = flags || getPerfilFlags();
  return items.filter(item => {
    const l = item.label || '';
    // Ítems de vehículo — solo si tieneVehiculo
    if (!f.tieneVehiculo && (
      l.includes('Combustible') || l.includes('SOAT') ||
      l.includes('Vehículo') || l.includes('vehículo') ||
      l.includes('Leasing') || l.includes('leasing')
    )) return false;
    return true;
  });
}

// ¿La categoría aplica al perfil del hogar? Regla única de visibilidad: la usan Config, Cómo vamos,
// Análisis (vía filtrarCategoriasPorPerfil) y los selectores de Hoy (daily.js). nombre puede traer
// el emoji de DAILY_ITEMS. flags opcional: el resumen del onboarding pasa los que aún no están guardados.
function categoriaVisible(nombre, flags) {
  const f = flags || getPerfilFlags();
  const n = nombre || '';
  if (!f.tieneEmpleada  && n.includes('Servicio Doméstico')) return false;
  if (!f.tieneEducacion && n.includes('Educación'))          return false;
  if (!f.tieneSeguros   && n.includes('Seguros'))            return false;
  if (!f.tieneMascotas  && n.includes('Mascotas'))           return false;
  // DA-39: solo un false explícito oculta — un objeto flags sin la clave (p. ej. el que arma el
  // resumen del onboarding) también deja la categoría visible. Salud oculta toda «Salud y Belleza».
  if (f.tieneTransporte      === false && n.includes('Transporte'))      return false;
  if (f.tieneSalud           === false && n.includes('Salud'))           return false;
  if (f.tieneEntretenimiento === false && n.includes('Entretenimiento')) return false;
  if (f.tieneRegalos         === false && n.includes('Regalos'))         return false;
  if (f.tieneVestuario       === false && n.includes('Vestuario'))       return false;
  return true;
}

// Filtra las categorías completas según los flags del perfil
function filtrarCategoriasPorPerfil(categories, flags) {
  const f = flags || getPerfilFlags();
  return categories.filter(c => categoriaVisible(c.name, f)).map(c => ({
    ...c,
    items: filtrarItemsPorPerfil(c.name, c.items || [], f)
  }));
}

// ── INGRESOS POR PERSONA — DA-42 ──────────────────────────────────────────────
// ÚNICA función que lee los ingresos de un mes. Los fijos viven en pl/{año}/{mes}/income;
// los adicionales, en adicionales/{año}/{mes}. Las filas sin `duenio` (hogares anteriores a DA-42)
// se traducen al leer (D-I4), sin reescribir Firebase. duenio: uid, 'pareja' (por asignar desde
// el onboarding) o null (sin dueño). `i` es la posición de la fila en income.

const _normTxt      = s => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim().toLowerCase();
const _primerNombre = s => _normTxt(s).split(/\s+/)[0] || '';

// uid del único miembro cuyo primer nombre coincide; null si no hay ninguno o hay dos.
function miembroPorNombre(nombre, miembros) {
  const n = _primerNombre(nombre);
  if (!n) return null;
  const uids = Object.keys(miembros || {}).filter(u => _primerNombre(miembros[u] && miembros[u].nombre) === n);
  return uids.length === 1 ? uids[0] : null;
}

function ingresosDelMes(income, adicionales, hogar) {
  const h        = hogar || window.HOGAR || {};
  const meta     = h.meta || {};
  const miembros = h.miembros || {};
  const uids     = Object.keys(miembros);
  const esMbr    = u => !!(u && miembros[u]);

  // Quien configuró el presupuesto (DA-37), si no quien creó el hogar
  const confUid   = meta.configuradoPor && meta.configuradoPor.uid;
  const principal = esMbr(confUid) ? confUid : (esMbr(meta.creadoPor) ? meta.creadoPor : null);
  // Con dos miembros, el segundo ingreso es del otro, sea pareja o familia (Jaime, 20 dic)
  const otro      = (uids.length === 2 && principal) ? uids.find(u => u !== principal) : 'pareja';
  // El ingreso por asignar es de quien lo reclamó (D-I8); en En pareja, de quien se unió: pasa a ser suyo
  // al unirse (criterio 2 de Jaime). En Familia espera a que alguien diga que es suyo.
  const resolver  = d => {
    if (d !== 'pareja') return d;
    if (meta.pareja && esMbr(meta.pareja.uid)) return meta.pareja.uid;
    return (meta.tipoHogar === 'pareja' && otro !== 'pareja') ? otro : d;
  };

  const porEtiqueta = label => {
    const t = _normTxt(label);
    if (t === 'ingreso principal' || t === 'salario') return principal;
    if (t === 'segundo ingreso') return otro;
    const m = t.match(/^ingreso (?:de )?(.+)$/);
    return m ? miembroPorNombre(m[1], miembros) : null;
  };
  // Ingreso principal y Segundo ingreso ponen un ingreso de la pareja por encima del otro, e Ingreso [Nombre]
  // repite el nombre que ya está en el encabezado: se leen como «Ingreso fijo» (vocabulario del mockup
  // aprobado, criterio 3 de Jaime) y así se guardan cuando el hogar guarda el mes.
  const etiqueta = label => {
    const t = _normTxt(label);
    if (t === 'ingreso principal' || t === 'segundo ingreso') return 'Ingreso fijo';
    const m = t.match(/^ingreso (?:de )?(.+)$/);
    return (m && miembroPorNombre(m[1], miembros)) ? 'Ingreso fijo' : label;
  };

  const fijos = [], extras = [];
  (income || []).forEach((r, i) => {
    if (!r) return;
    const value = r.value || 0;
    if (r.fixed && !r.extra) {
      fijos.push({ ...r, label: etiqueta(r.label), value, i, duenio: resolver(r.duenio !== undefined ? r.duenio : porEtiqueta(r.label)) });
    } else if (value > 0) {
      // Filas no fijas de pl: adicional de su mes; `quien` (v2.3) dice de quién es
      const duenio = r.duenio !== undefined ? r.duenio : miembroPorNombre(r.quien, miembros);
      extras.push({ label: r.label, value, i, duenio: resolver(duenio), enPl: true });
    }
    // Otros ingresos en 0 y demás filas no fijas sin valor: desaparecen
  });
  Object.keys(adicionales || {}).forEach(id => {
    const a = adicionales[id];
    if (a && a.value > 0) extras.push({ ...a, id, duenio: resolver(a.duenio === undefined ? null : a.duenio) });
  });

  const suma = rows => rows.reduce((s, r) => s + r.value, 0);
  return { fijos, adicionales: extras, total: suma(fijos) + suma(extras) };
}

// ÚNICO cálculo de lo esperado según ingresos (DA-42): { uid: parte } con partes que suman 1, o null si no se
// puede comparar. Solo cuentan los fijos del mes: una prima no cambia lo que le toca a cada uno.
// uids: quienes anotaron gastos en el mes; null si alguno no es miembro del hogar.
// Se compara solo si esas personas son las mismas que tienen ingreso fijo, y son dos o más: quien no tiene ingreso
// gasta plata del hogar, y de quien no anotó no se sabe si pagó. Con un ingreso sin dueño, la parte sería falsa.
function parteSegunIngresos(income, uids) {
  const miembros = (window.HOGAR && window.HOGAR.miembros) || {};
  const fijos    = ingresosDelMes(income, null).fijos.filter(f => f.value > 0);
  if (fijos.some(f => !f.duenio || !miembros[f.duenio])) return null;
  const porUid = {};
  fijos.forEach(f => { porUid[f.duenio] = (porUid[f.duenio] || 0) + f.value; });
  const con = Object.keys(porUid);
  if (con.length < 2 || con.length !== uids.length || !uids.every(u => u && porUid[u])) return null;
  const total = con.reduce((s, u) => s + porUid[u], 0);
  con.forEach(u => { porUid[u] /= total; });
  return porUid;
}

// Los ingresos guardados de cualquier mes; un mes sin nodo los hereda, como en Cómo vamos (DA-24)
async function incomeDeMes(y, m, leer = leerRuta) {
  if (_mesD === y + '-' + m) return D.income;
  const mes = (await leer(dKey(y, m))).val();
  return (mes || await presupuestoHeredado(y, m, leer)).income;
}

// Los ingresos del mes que se está viendo
function ingresosMesActual() {
  return ingresosDelMes(D.income, ADIC);
}

function miUid() {
  const fu = firebase.auth(firebase.app('fp')).currentUser;
  return fu ? fu.uid : null;
}

// Primer nombre de un miembro, con la primera letra en mayúscula (ANNY → Anny)
function nombreMiembro(uid) {
  const m = window.HOGAR && window.HOGAR.miembros && window.HOGAR.miembros[uid];
  const n = String((m && m.nombre) || '').trim().split(/\s+/)[0];
  return n ? n.charAt(0).toUpperCase() + n.slice(1).toLowerCase() : '';
}

// Un adicional como se guarda en adicionales/{año}/{mes} (regla de Firebase: label de 1 a 60, value > 0)
function registroAdicional(a) {
  const uid = miUid();
  const o = {
    label: String(a.label || '').trim().slice(0, 60) || 'Ingreso adicional',
    value: a.value,
    por:   a.por || uid,
    en:    a.en  || Date.now()
  };
  if (a.duenio) o.duenio = a.duenio;
  return o;
}

// La forma nueva de los ingresos de un mes (D-I4: se guarda cuando el hogar guarda ese mes): en pl solo los
// fijos, cada uno con su dueño; las filas no fijas con valor pasan a adicionales. `quitar`: posición de una fila
// de income que no se pasa (porque se está editando o borrando aparte).
function formaNuevaIngresos(income, quitar) {
  const ing   = ingresosDelMes(income, null);
  const fijos = ing.fijos.map(({ i, ...r }) => {
    if (r.duenio === null || r.duenio === undefined) delete r.duenio;
    return r;
  });
  const adicionales = {};
  ing.adicionales.filter(a => a.enPl && a.i !== quitar).forEach(a => {
    adicionales[db.ref().push().key] = registroAdicional({
      label: a.label, value: a.value, duenio: a.duenio,
      por: (a.duenio && a.duenio !== 'pareja') ? a.duenio : null
    });
  });
  return { income: fijos, adicionales };
}

// Filas que siguen en pl de los otros meses del año (hogares anteriores a DA-42), para Config (D-I2).
// Se leen solo los income, una vez por año; olvidarPlExtras(m) las descarta cuando ese mes se guarda.
let _plAnio = { y: null, meses: {}, listo: false };

function cargarPlExtras(y) {
  if (_plAnio.y === y) return;
  _plAnio = { y, meses: {}, listo: false };
  Promise.all([...Array(12).keys()].map(m =>
    db.ref(dKey(y, m) + '/income').once('value').then(s => { _plAnio.meses[m] = s.val(); }).catch(() => {})
  )).then(() => {
    if (_plAnio.y !== y) return;
    _plAnio.listo = true;
    if (curTab === 'c' && typeof renderIngresosConfig === 'function') renderIngresosConfig();
  });
}

function olvidarPlExtras(m) {
  if (_plAnio.y !== null) _plAnio.meses[m] = null;
}

// Los adicionales del año que se está viendo, cada uno con su mes
function adicionalesDelAnio() {
  const out = [];
  for (let m = 0; m < 12; m++) {
    const income = m === curM ? D.income : (_plAnio.y === curY ? _plAnio.meses[m] : null);
    ingresosDelMes(income, (ADIC_ANIO && ADIC_ANIO[m]) || {}).adicionales.forEach(a => out.push({ ...a, mes: m }));
  }
  return out;
}

// ── PRESUPUESTO BASE — DA-8 ───────────────────────────────────────────────────
// ÚNICA función que calcula provisión mensual. Nunca calcular inline.

function calcPresupuestoBase(item, mesActual) {
  const b = item.budget || 0;
  if (!b) return 0;
  // months tiene prioridad — si existe, es un ítem de fecha fija independiente de frecuencia
  if (item.months && item.months.length) {
    return item.months.includes(mesActual) ? b : 0;
  }
  const frec = item.frecuencia || 'mensual';
  if (frec === 'mensual') return b;
  const divisores = { bimestral:2, trimestral:3, semestral:6, anual:12 };
  return Math.round(b / (divisores[frec] || 1));
}

// ── LO DISPONIBLE DEL MES — DA-43 (D-A3) ──────────────────────────────────────
// ÚNICA función de la cifra grande de Cómo vamos y del Disponible de Semáforo:
//   lo que entra − el ahorro planeado − lo gastado, sin la categoría Ahorro.
// Sin ingresos, lo planeado sin ahorro − lo gastado (Jaime, 21 dic).
// cats: ya filtradas por el perfil. totales: los gastos diarios por categoría. ing: ingresosDelMes.
function disponibleDelMes(cats, totales, ing, mes) {
  const suma     = (cs, f) => cs.reduce((s, c) => s + f(c), 0);
  const plan     = c => planItems(c).reduce((s, r) => s + calcPresupuestoBase(r, mes), 0);
  const gastado  = c => planItems(c).reduce((s, r) => s + (r.value || 0), 0) + (totales[c.name] || 0);
  const esAhorro = c => c.name.includes('Ahorro');
  const deGasto  = cats.filter(c => !esAhorro(c));
  const ahorro   = suma(cats.filter(esAhorro), plan);
  const planeado = suma(deGasto, plan);
  const gastos   = suma(deGasto, gastado);
  return { inc: ing.total, ahorro, planeado, gastos, disponible: (ing.total > 0 ? ing.total - ahorro : planeado) - gastos };
}

// ── LA CUENTA DEL MES — DA-43 (guía 6.7) ──────────────────────────────────────
// ÚNICA función que la pinta: el ahorro va primero y no entra en Se van. Filas para un .cuenta.
// c: { inc, ahorro, gastos, uno, detalle, hastaHoy }. hastaHoy: gastos reales del mes en curso. uno: hogar de una persona. detalle: filas bajo Ingresan (detalleIngresos).
// Sin ingresos no hay cuenta que hacer (Jaime, 21 dic): quedan solo Primero ahorran y Se van.
function filasCuenta({ inc, ahorro, gastos, uno, detalle, hastaHoy }) {
  const menos = n => n ? '−' + fmt(n) : fmt(0);
  const fila  = (k, v, cl) => `<div class="fila ${cl || ''}"><span>${k}</span><span class="num">${v}</span></div>`;
  const queda = inc - ahorro - gastos;
  const filaAhorro = fila(uno ? 'Primero ahorras' : 'Primero ahorran', inc > 0 ? menos(ahorro) : fmt(ahorro), 'resta');
  const filaSeVan  = fila(hastaHoy ? 'Se van hasta hoy' : 'Se van', inc > 0 ? menos(gastos) : fmt(gastos), 'resta');
  if (!(inc > 0)) return filaAhorro + filaSeVan;
  return fila(uno ? 'Ingresa' : 'Ingresan', fmt(inc)) + (detalle || '')
    + filaAhorro
    + fila('Para gastar', fmt(inc - ahorro), 'subtotal')
    + filaSeVan
    + fila(uno ? 'Te queda' : 'Les queda', fmt(queda), 'total' + (queda < 0 ? ' negativo' : ''));
}

// De quién es cada ingreso, bajo Ingresan (D-I6): una fila por persona y otra de adicionales, en el orden de Config.
// ing: lo que devuelve ingresosDelMes. '' si hay una sola parte: repetiría el total.
function detalleIngresos(ing, uno) {
  const miembros = (window.HOGAR && window.HOGAR.miembros) || {};
  const suma     = rows => rows.reduce((s, r) => s + r.value, 0);
  const partes   = [];
  if (uno) partes.push(['Fijo', suma(ing.fijos)]);
  else {
    const orden = Object.keys(miembros).sort((a, b) => (miembros[b].rol === 'propietario') - (miembros[a].rol === 'propietario'));
    orden.forEach(u => partes.push([u === miUid() ? 'Tú' : nombreMiembro(u), suma(ing.fijos.filter(f => f.duenio === u))]));
    partes.push([nombrePorAsignar(), suma(ing.fijos.filter(f => f.duenio === 'pareja'))]);
    partes.push(['Sin asignar', suma(ing.fijos.filter(f => f.duenio !== 'pareja' && !miembros[f.duenio]))]);
  }
  partes.push(['Adicionales', suma(ing.adicionales)]);
  const con = partes.filter(p => p[1] > 0);
  if (con.length < 2) return '';
  return con.map(([k, v]) => `<div class="fila parte"><span>${escHtml(k)}</span><span class="num">${fmt(v)}</span></div>`).join('');
}

// ── SUBSCRIBE MES ─────────────────────────────────────────────────────────────

function subMonth() {
  if (unsub) { db.ref(dKey(curY, curM)).off('value', unsub); unsub = null; }
  if (refAdic) { refAdic.off('value', unsubAdic); refAdic = null; }
  ADIC = {}; ADIC_ANIO = {};
  _mesD = null;
  renderMLabel();
  const mes = curY + '-' + curM;
  refAdic   = db.ref(adAnioKey(curY));
  unsubAdic = refAdic.on('value', snap => {
    ADIC_ANIO = snap.val() || {};
    ADIC = ADIC_ANIO[curM] || {};
    if (_mesD === mes) renderAll();
  });
  unsub = db.ref(dKey(curY, curM)).on('value', snap => {
    if (_migrating) return;
    const v = snap.val();
    if (v) {
      _migrating = true;
      if (v.categories) v.categories = v.categories.map(cat => ({
        ...cat,
        name:  canonicalLabel(cat.name  || ''),
        items: (cat.items || []).map(it => ({ ...it, label: canonicalLabel(it.label || '') }))
      }));
      const result = migrateCategories(v);
      D = stripAutoItems(result.data || result);
      _mesD = curY + '-' + curM;
      if (result.changed) db.ref(dKey(curY, curM)).set(stripAutoItems(JSON.parse(JSON.stringify(D))));
      _migrating = false;
      if (D.categories) D.categories.forEach(cat => cat.items.forEach(item => {
        if (item.months && !item.months.includes(curM)) item.value = 0;
      }));
    } else {
      loadFixed(); return;
    }
    renderAll();
    if (typeof syncDailyMonth === 'function') syncDailyMonth();
    if (curTab === 'x' && typeof renderAnalisis === 'function') renderAnalisis();
    setSS('ok');
  });
}

// El presupuesto que hereda un mes sin nodo (DA-24). La usan loadFixed y la revisión de año (DA-45).
// leer: cómo se lee una ruta; Análisis pasa el suyo, que no repite lecturas
async function presupuestoHeredado(y, m, leer = leerRuta) {
  // Buscar hacia atrás hasta 12 meses para encontrar un mes con budgets configurados
  let py = y, pm = m - 1;
  if (pm < 0) { pm = 11; py--; }
  let prev = null;
  for (let i = 0; i < 12; i++) {
    try {
      const snap = await leer(dKey(py, pm));
      const val = snap.val();
      if (val && val.categories && val.categories.some(c => (c.items || []).some(r => (r.budget || 0) > 0))) {
        prev = val;
        break;
      }
    } catch(e) { break; }
    pm--;
    if (pm < 0) { pm = 11; py--; }
  }
  const nd = defD();
  if (prev) {
    // Solo los fijos, con su dueño: los adicionales cuentan solo en su mes (DA-42)
    if (prev.income) nd.income = prev.income.filter(r => r && r.fixed && !r.extra).map(r => ({ ...r }));
    if (prev.categories) nd.categories = prev.categories.map(c => ({
      ...c,
      items: planItems(c).map(r => {
        const ok = !r.months || r.months.includes(m);
        return { ...r, label: canonicalLabel(r.label || ''), value: (r.fixed && ok) ? r.value : 0 };
      })
    }));
  }
  return nd;
}

async function loadFixed() {
  const mes = curY + '-' + curM;
  const nd  = await presupuestoHeredado(curY, curM);
  if (mes !== curY + '-' + curM) return; // se cambió de mes mientras se buscaba el heredado
  D = nd;
  _mesD = mes;
  renderAll();
  if (typeof syncDailyMonth === 'function') syncDailyMonth();
  setSS('ok');
}

// ── SAVE ──────────────────────────────────────────────────────────────────────

function save() {
  setSS('wait');
  clearTimeout(wTimer);
  wTimer = setTimeout(() => {
    const y = curY, m = curM;
    // Forma nueva de los ingresos (DA-42). Sin conexión los adicionales se quedan en pl: la cola no avisa
    // al listener de adicionales y se dejarían de ver hasta sincronizar. La lectura los traduce igual.
    const nueva = formaNuevaIngresos(D.income);
    const ups   = {};
    if (navigator.onLine) {
      D.income = nueva.income;
      Object.keys(nueva.adicionales).forEach(k => { ups[`adicionales/${y}/${m}/${k}`] = nueva.adicionales[k]; });
    } else {
      const duenioDe = {};
      ingresosDelMes(D.income, null).fijos.forEach(f => { duenioDe[f.i] = f.duenio; });
      D.income = (D.income || []).map((r, i) => (duenioDe[i] && r.duenio === undefined) ? { ...r, duenio: duenioDe[i] } : r);
    }
    const data = stripAutoItems(JSON.parse(JSON.stringify(D)));
    let op = { type:'set', path:dKey(y, m), data };
    if (Object.keys(ups).length) {
      // Una sola escritura: el mes sin los adicionales y los adicionales en su nodo, o ninguno de los dos
      ups[`pl/${y}/${m}`] = data;
      op = { type:'update', path:`hogares/${window.HOGAR.codigoHogar}`, data: ups };
      olvidarPlExtras(m);
    }
    if (!navigator.onLine) { oqAdd(op); updateOfflineUI(); return; }
    db.ref(op.path)[op.type](op.data)
      .then(() => setSS('ok'))
      .catch(() => { oqAdd(op); updateOfflineUI(); });
  }, 800);
}

// ── NAVEGACIÓN MES ────────────────────────────────────────────────────────────

window.chM = function(d) {
  ocultarToast(); // un Deshacer pendiente es del mes que se deja
  curM += d;
  if (curM > 11) { curM = 0; curY++; }
  if (curM < 0)  { curM = 11; curY--; }
  dailyTotals = {};
  subMonth();
};

// ── RECALC ────────────────────────────────────────────────────────────────────

function recalc() {
  if (!D.income) return;
  if (curTab === 'm') renderResumen();
}

// ── RENDER ALL ────────────────────────────────────────────────────────────────
// Llamado por subMonth. Renderiza según tab activo.

function renderAll() {
  if (!D.income) return;
  if (D.categories) D.categories = D.categories.map(cat => ({ ...cat, items: normalizeCategoryItems(cat) }));
  // Aplicar filtro de perfil — oculta categorías/ítems según flags del hogar
  window._catsFiltradas = filtrarCategoriasPorPerfil(D.categories || []);
  renderMLabel();
  recalc();
  if (curTab === 'd' && typeof populateCatSel === 'function') populateCatSel();
  if (curTab === 'm' && typeof renderResumen   === 'function') renderResumen();
  if (curTab === 'c' && _cfgEsperaD) renderConfigPresupuesto();
  if (curTab === 'c' && typeof renderIngresosConfig === 'function') renderIngresosConfig();
  // Las cifras del banner del segundo miembro salen de D (DA-36, DA-37)
  if (typeof renderBannerMiembro2 === 'function') renderBannerMiembro2();
}

// ── RENDER RESUMEN — tab 📊 ───────────────────────────────────────────────────
// Solo lectura. Ahorro fijo arriba. Semáforo por categoría. Quién pagó abajo.

function renderResumen() {
  if (!D.income) return;

  const cats = window._catsFiltradas || D.categories || [];

  const ing = ingresosMesActual();
  const { inc, ahorro, planeado, gastos, disponible } = disponibleDelMes(cats, dailyTotals, ing, curM);

  // Categorías con datos — usando cats filtradas
  const catsData = cats.map(c => {
    const items = planItems(c);
    const act   = items.reduce((s, r) => s + (r.value || 0), 0) + (dailyTotals[c.name] || 0);
    const bud   = items.reduce((s, r) => s + calcPresupuestoBase(r, curM), 0);
    return { name: c.name, act, bud, ...estadoSemaforo(act, bud) }; // pct y estado
  }).filter(c => c.act > 0 || c.bud > 0);

  // Icono de categoría
  const icon = name => {
    const clean = name.replace(/^\S+\s/, '');
    return ICONS[clean] || ICONS[name] || '💸';
  };

  const displayName = name => name.replace(/^[\u{1F000}-\u{1FFFF}\u{2600}-\u{27FF}\uFE0F\u20E3\u200D🏠🍽️🚗🎬👕❤️📚🛡️🎁💰🏡💸]+\s*/u, '').trim() || name;

  // ── BLOQUE AHORRO FIJO ────────────────────────────────────────────────────────
  const ahorroData = catsData.find(c => c.name.includes('Ahorro'));
  const ahorroEl   = document.getElementById('rAhorro');
  if (ahorroEl) {
    if (ahorroData && ahorroData.bud > 0) {
      const { pct, estado } = estadoAhorro(ahorroData.act, ahorroData.bud);
      const cumplido = estado === 'bien';
      const pctBar   = Math.min(pct, 100);
      const badge    = cumplido
        ? `<span class="insignia bien sobre">✓ cumplido</span>`
        : `<span class="insignia atencion">faltan ${fmt(ahorroData.bud - ahorroData.act)}</span>`;
      ahorroEl.classList.remove('oculto');
      ahorroEl.innerHTML = `
        <div class="ahorro-cab">
          <span class="ahorro-ico">🐷</span>
          <span class="ahorro-nom">Ahorro del mes</span>
          ${badge}
          <div class="ahorro-cifras">
            <div class="ahorro-val">${fmt(ahorroData.act)}</div>
            <div class="ahorro-meta">de ${fmt(ahorroData.bud)}</div>
          </div>
        </div>
        <div class="barra consumo sobre-bien">
          <div class="barra-relleno" style="width:${pctBar}%"></div>
        </div>`;
    } else {
      ahorroEl.classList.add('oculto');
    }
  }

  // ── SEMÁFORO CATEGORÍAS (sin Ahorro) ─────────────────────────────────────────
  // El color de toda la tarjeta sale de la clase del estado (componentes.css)
  const tarjeta = (c) => {
    const abierto = c.estado === 'alerta' || c.estado === 'atencion';
    const badge   = c.estado === 'alerta'   ? fmt(c.act - c.bud) + ' de más'
                  : c.estado === 'atencion' ? 'quedan ' + fmt(c.bud - c.act) : '';
    const detalle = c.estado === 'neutro' ? `Gastado ${fmt(c.act)}`
      : `Gastado ${fmt(c.act)} de ${fmt(c.bud)}` + (abierto ? '' : ` · quedan ${fmt(c.bud - c.act)}`);

    const pctBar  = c.bud > 0 ? Math.min(c.pct, 100) : 0;
    const barra   = extra => `
        <div class="barra consumo${extra}">
          <div class="barra-relleno ${c.estado}" style="width:${pctBar}%"></div>
        </div>`;

    return `
    <div class="estado ${c.estado}" onclick="toggleResCat(this)">
      <div class="estado-cab">
        <div class="estado-lado">
          <span class="estado-ico">${icon(c.name)}</span>
          <span class="estado-nom">${displayName(c.name)}</span>
        </div>
        <div class="estado-lado">
          ${badge ? `<span class="estado-val">${badge}</span>` : barra(' mini')}
          <span class="chevron${abierto ? '' : ' cerrado'}"></span>
        </div>
      </div>
      <div class="estado-det${abierto ? '' : ' plegado'}">
        ${c.bud > 0 ? barra(abierto ? ' sobre-' + c.estado : '') : ''}
        <p class="estado-gasto">${detalle}</p>
      </div>
    </div>`;
  };

  const catsNoAhorro = catsData.filter(c => !c.name.includes('Ahorro'));
  const rojos        = catsNoAhorro.filter(c => c.estado === 'alerta');
  const amarillos    = catsNoAhorro.filter(c => c.estado === 'atencion');
  const conProblema  = [...rojos, ...amarillos];

  const el = document.getElementById('resumenCats');
  if (el) el.innerHTML = conProblema.map(c => tarjeta(c)).join('');

  // ── BARRA DE PROGRESO ─────────────────────────────────────────────────────────
  // Contra lo planeado sin ahorro (DA-43); sin presupuesto, contra lo que entra
  const base   = planeado > 0 ? planeado : inc - ahorro;
  const progEl = document.getElementById('rProgreso');
  if (progEl && base > 0) {
    const { pct, estado } = estadoSemaforo(gastos, base);
    progEl.innerHTML = `
      <div class="consumo-txt">
        <span>Gastado ${fmt(gastos)}</span>
        <span>de ${fmt(base)}${planeado > 0 ? ' planeado' : ''}</span>
      </div>
      <div class="barra consumo gruesa">
        <div class="barra-relleno ${estado}" style="width:${Math.min(pct, 100)}%"></div>
      </div>`;
  } else if (progEl) {
    progEl.innerHTML = '';
  }

  // ── TODO BIEN ─────────────────────────────────────────────────────────────────
  const todoBienEl = document.getElementById('rTodoBien');
  if (todoBienEl) {
    if (conProblema.length === 0 && catsData.length > 0) {
      todoBienEl.classList.remove('oculto');
      todoBienEl.innerHTML = `
        <div class="todo-bien">
          <span class="todo-bien-ico">✅</span>
          <span class="todo-bien-txt">El resto de categorías van bien</span>
        </div>`;
    } else {
      todoBienEl.classList.add('oculto');
    }
  }

  // ── CABECERA ──────────────────────────────────────────────────────────────────
  const dEl = document.getElementById('rDisp');
  if (dEl) { dEl.textContent = fmt(disponible); dEl.className = 'r-disp-val ' + (disponible >= 0 ? 'g' : 'r'); }

  // ── MÁS DEL MES ───────────────────────────────────────────────────────────────
  // El plegable vive en index.html: así no se cierra solo cada vez que se repinta
  const uno = esHogarSolo(), hoy = new Date();
  document.getElementById('rMas').classList.toggle('oculto', !(inc > 0));
  document.getElementById('rCuenta').innerHTML = filasCuenta({ inc, ahorro, gastos, uno, detalle: detalleIngresos(ing, uno),
    hastaHoy: curY === hoy.getFullYear() && curM === hoy.getMonth() });
}

// Toggle expand/colapsar tarjeta de categoría en Resumen
window.toggleResCat = function(el) {
  const cerrado = el.querySelector('.estado-det').classList.toggle('plegado');
  el.querySelector('.chevron').classList.toggle('cerrado', cerrado);
};

// ── FIN finanzas.js ───────────────────────────────────────────────────────────
