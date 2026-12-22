// js/reto.js
// Responsabilidad: la tarjeta del reto en Cómo vamos (DA-43, paso 4): una meta, un paso para hoy y los meses logrados.
// Depende de: utils.js (RETOS, retoTexto, fmt), firebase-paths.js (lectorUnico), finanzas.js (D, dailyMes,
//             disponibleDelMes), analisis.js (totalesDiarios, categoriasDelMes, HORMIGA_UMBRAL), ui.js (go, goAn)
// Solo lee, con una excepción: "Ya lo hablamos" guarda el mes en meta/retoHablado. Lo demás se anota en Hoy.

const RETO_MESES        = 6;    // meses cerrados que muestra la tarjeta
const RETO_HORMIGA      = 0.10; // desde qué parte de mercado y salidas se nombran los gastos hormiga
const RETO_VARIABLES    = { 'Alimentación': 'mercado', 'Entretenimiento y Salidas': 'salidas' };

let _retoMeses = {}; // meses cerrados ya leídos: se vacía al entrar a Cómo vamos
let _retoTurno = 0;  // una pintada vieja que termina tarde no pisa a la nueva
function olvidarMesesReto() { _retoMeses = {}; }

// ── DATOS ─────────────────────────────────────────────────────────────────────

const _sumaCats = (cats, k) => cats.reduce((s, c) => s + c[k], 0);

// Lo que la tarjeta necesita de un mes
function _resumenReto(data, totales, adicionales, y, m) {
  const cats = categoriasDelMes(data, totales, m);
  const { inc, gastos } = disponibleDelMes(filtrarCategoriasPorPerfil(data.categories || []), totales, ingresosDelMes(data.income, adicionales), m);
  const ahorro  = cats.filter(c => c.name.includes('Ahorro'));
  const deGasto = cats.filter(c => !c.name.includes('Ahorro'));
  const varias  = deGasto.filter(c => RETO_VARIABLES[c.name] && c.bud > 0); // sin monto no hay con qué comparar
  return { y, m, inc, gastos, deGasto,
    ahorro:    { act: _sumaCats(ahorro, 'act'), bud: _sumaCats(ahorro, 'bud') },
    variables: { act: _sumaCats(varias, 'act'), bud: _sumaCats(varias, 'bud'), cats: varias.map(c => c.name),
                 nombre: varias.map(c => RETO_VARIABLES[c.name]).join(' y ') } };
}

async function _mesReto(y, m, leer) {
  const clave = `${window.HOGAR.codigoHogar}|${y}-${m}`;
  if (!_retoMeses[clave]) {
    _retoMeses[clave] = (async () => {
      const [mes, diario, adic] = await Promise.all([leer(dKey(y, m)), leer(diarioMesKey(y, m)), leer(adKey(y, m))]);
      const r = _resumenReto(mes.val() || await presupuestoHeredado(y, m, leer), totalesDiarios(diario), adic.val(), y, m);
      r.hormiga = { total: 0, n: 0 };
      diario.forEach(dia => { dia.forEach(it => {
        const v = it.val().amount || 0;
        if (v > 0 && v < HORMIGA_UMBRAL) { r.hormiga.total += v; r.hormiga.n++; }
      }); });
      r.hay = r.gastos + r.ahorro.act > 0;
      return r;
    })();
    _retoMeses[clave].catch(() => { delete _retoMeses[clave]; });
  }
  return _retoMeses[clave];
}

// Lo que se puede gastar en la semana (lunes a domingo, sin salirse del mes). El monto se fija al empezar la
// semana y cada gasto lo baja completo. porDia: { día: gastado }.
function cupoSemana(limite, gastado, porDia, hoy) {
  const ultimo = new Date(hoy.getFullYear(), hoy.getMonth() + 1, 0).getDate();
  const d   = hoy.getDate(), dow = (hoy.getDay() + 6) % 7;
  const ini = Math.max(1, d - dow), fin = Math.min(ultimo, d + 6 - dow);
  const semana = Object.keys(porDia).reduce((s, k) => s + (+k >= ini ? porDia[k] : 0), 0);
  const cupo   = (limite - (gastado - semana)) / (ultimo - ini + 1) * (fin - ini + 1);
  return { semana: Math.floor((cupo - semana) / 1000) * 1000, mes: limite - gastado, dias: ultimo - d + 1,
           hasta: fin === ultimo ? `Hasta el ${ultimo}` : 'Hasta el domingo' };
}

// ── QUÉ DICE CADA RETO ────────────────────────────────────────────────────────
// c: { uno, vivo, cerrado, meses, hoy, mes }. vivo: el mes en curso, o null si se mira uno cerrado.
// cerrado: el último mes cerrado con gastos, o null. Devuelve { meta, dato, sub, boton: [texto, acción], historia, logro }.
// enCurso: el mes puede quedar logrado antes de cerrar. valor: la historia va en barras.

const _mesTxt   = r => MONTHS[r.m].toLowerCase();
const _cifra    = n => `<b class="reto-cifra">${typeof n === 'number' ? fmt(n) : n}</b>`;
const _diasTxt  = n => n === 1 ? 'hoy es el último día' : `faltan ${n} días`;
const _lista    = a => a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' y ' + a[a.length - 1];
const _mayuscula = t => t.charAt(0).toUpperCase() + t.slice(1);
const _BOTON_GASTO = ['Anotar un gasto', "retoAnotar()"];

// Llegamos justos y Gasto más de lo que gano: el monto de la semana
function _retoSemana(c) {
  const v = c.vivo.variables;
  if (!(v.bud > 0)) return { dato: c.uno ? 'Primero ponle un monto a mercado y salidas.' : 'Primero pónganle un monto a mercado y salidas.',
    boton: ['Poner un monto', "retoConfig('bud')"] };
  const q = cupoSemana(v.bud, v.act, c.vivo.porDia(v.cats), c.hoy);
  const faltan = _diasTxt(q.dias);
  if (q.mes < 0) return { dato: `Este mes ${v.nombre} ya ${v.cats.length > 1 ? 'pasaron' : 'pasó'} lo planeado por ${_cifra(-q.mes)}`,
    sub: `${_mayuscula(faltan)}. Lo que ${c.uno ? 'puedas' : 'puedan'} dejar para el otro mes, ayuda.`, boton: _BOTON_GASTO };
  const quedan = q.dias === 1 ? `${c.uno ? 'Te' : 'Les'} quedan ${fmt(q.mes)} para hoy, último día del mes.` : `${c.uno ? 'Te' : 'Les'} quedan ${fmt(q.mes)} para ${q.dias} días.`;
  if (q.semana <= 0) return { dato: `Lo de esta semana para ${v.nombre} ya se usó.`, sub: quedan, boton: _BOTON_GASTO };
  return { dato: `${q.hasta} ${c.uno ? 'puedes' : 'pueden'} gastar ${_cifra(q.semana)} en ${v.nombre}`, sub: quedan, boton: _BOTON_GASTO };
}

const _alcanzo = r => r.variables.bud > 0 && r.variables.act <= r.variables.bud;

const RETO_TARJETA = {
  justo(c) {
    const ultimo = new Date(c.mes.y, c.mes.m + 1, 0).getDate();
    const t = { meta: `Que la plata de mercado y salidas alcance hasta el ${ultimo}`, historia: 'Meses en que alcanzó', logro: _alcanzo };
    if (c.vivo) return { ...t, ..._retoSemana(c) };
    const v = c.cerrado && c.cerrado.variables;
    if (!v || !(v.bud > 0)) return t;
    if (v.act <= v.bud) return { ...t, dato: `En ${_mesTxt(c.cerrado)} alcanzó y sobraron ${_cifra(v.bud - v.act)}` };
    // Muchos meses seguidos por encima apuntan a un presupuesto corto, no a un mal mes
    const racha = v.cats.map(n => {
      let i = 0;
      for (const r of [...c.meses].reverse()) { const k = r.deGasto.find(x => x.name === n); if (k && k.bud > 0 && k.act > k.bud) i++; else break; }
      return { n, i };
    }).sort((a, b) => b.i - a.i)[0];
    return { ...t, dato: `En ${_mesTxt(c.cerrado)} ${c.uno ? 'te pasaste' : 'se pasaron'} ${_cifra(v.act - v.bud)}`,
      sub: racha.i >= 3 ? `<b>${escHtml(racha.n)}</b> va ${racha.i} meses seguidos por encima. Quizá su presupuesto se quedó corto.` : '',
      boton: racha.i >= 3 ? ['Revisar el presupuesto', "retoConfig('bud')"] : null };
  },

  sobregasto(c) {
    const salio = r => r.gastos + r.ahorro.act;
    const t = { meta: RETOS.sobregasto.meta, historia: 'Meses en que lo lograste', logro: r => r.inc > 0 && salio(r) <= r.inc };
    const r = c.vivo || c.cerrado;
    if (!r) return t;
    const pasado = r.inc > 0 && salio(r) > r.inc;
    if (pasado) return { ...t, dato: `En ${_mesTxt(r)} salieron ${_cifra(salio(r) - r.inc)} más de lo que entró`,
      sub: c.vivo ? 'Lo que puedas dejar para el otro mes, ayuda.' : '', boton: c.vivo ? _BOTON_GASTO : null };
    if (c.vivo) return { ...t, ..._retoSemana(c) };
    return r.inc > 0 ? { ...t, dato: `En ${_mesTxt(r)} te quedaron ${_cifra(r.inc - salio(r))}` } : t;
  },

  invisible(c) {
    const pct = r => r.inc > 0 ? Math.min(100, Math.round((r.gastos + r.ahorro.act) / r.inc * 100)) : 0;
    const sabe = c.uno ? 'sabes' : 'saben';
    const t = { meta: RETOS.invisible.meta, historia: `De cada $100, cuánto ${sabe}`, valor: pct, logro: r => pct(r) >= 90, deAnio: 'con casi todo anotado' };
    const r = c.cerrado;
    if (!r) return { ...t, dato: `${c.uno ? 'Anota' : 'Anoten'} todo lo que ${c.uno ? 'pagues' : 'paguen'} este mes, también lo grande: arriendo, servicios, colegio.`,
      sub: `Al cerrar el mes ${c.uno ? 'verás' : 'verán'} aquí cuánto ${sabe}.`, boton: c.vivo ? _BOTON_GASTO : null };
    if (!(r.inc > 0)) return { ...t, valor: null, dato: `Para saberlo falta anotar cuánto entra al mes.`, boton: ['Anotar los ingresos', "retoConfig('ing')"] };
    const p = pct(r), falta = r.deGasto.filter(x => x.bud > 0 && !x.act).sort((a, b) => b.bud - a.bud).map(x => x.name);
    const ver = falta.slice(0, 4).map(n => `<b>${escHtml(n)}</b>`);
    if (falta.length > 4) ver.push(`${falta.length - 4} más`);
    return { ...t, dato: `De cada $100 que entraron en ${_mesTxt(r)}, ${sabe} en qué se fueron ${_cifra('$' + p)}`,
      sub: falta.length ? `No hay gastos anotados en ${_lista(ver)}. Si los ${c.uno ? 'pagaste, anótalos' : 'pagaron, anótenlos'}.`
        : p >= 90 ? `${c.uno ? 'Ya sabes' : 'Ya saben'} casi todo. Lo que más pesó: <b>${escHtml(r.deGasto.slice().sort((a, b) => b.act - a.act)[0].name)}</b>.`
        : 'Lo demás sobró o quedó sin anotar.',
      boton: falta.length ? ['Anotar lo que falta', `retoAnotar(${r.y},${r.m},'${falta[0]}')`] : null, sinFaltantes: !falta.length };
  },

  ahorro(c) {
    const t = { enCurso: true, meta: RETOS.ahorro.meta, historia: c.uno ? 'Meses en que ahorraste' : 'Meses en que ahorraron', logro: r => r.ahorro.act > 0 };
    const r = c.vivo || c.cerrado;
    if (!r) return t;
    const { act, bud } = r.ahorro, mes = _mesTxt(r);
    if (!(bud > 0) && !act) return { ...t, dato: c.uno ? 'Todavía no has puesto cuánto separar al mes.' : 'Todavía no han puesto cuánto separar al mes.', boton: ['Poner un monto', "retoConfig('aho')"] };
    if (act >= bud) return { ...t, dato: `✓ ${c.uno ? 'Ya separaste' : 'Ya separaron'} ${_cifra(act)} de ${mes}` };
    if (!c.vivo) return { ...t, dato: `En ${mes} faltó separar ${_cifra(bud - act)}` };
    return { ...t, dato: `Falta separar ${_cifra(bud - act)} de ${mes}`,
      sub: act ? `Van ${fmt(act)} de ${fmt(bud)}.` : 'El mejor día es el día que entra la plata.',
      boton: [c.uno ? 'Ya lo separé' : 'Ya lo separamos', `retoAnotar(null,null,'Ahorro',${bud - act})`] };
  },

  acuerdo(c) {
    const hablado = (window.HOGAR.meta && window.HOGAR.meta.retoHablado) || {};
    const clave   = r => r.y + '-' + String(r.m + 1).padStart(2, '0');
    const t = { enCurso: true, meta: RETOS.acuerdo.meta, historia: 'Meses en que lo hablaron', logro: r => !!hablado[clave(r)],
      desde: Object.keys(hablado).sort()[0] || '9999' };
    if (!c.vivo) return { ...t, dato: hablado[clave(c.mes)] ? `✓ En ${_mesTxt(c.mes)} lo hablaron` : `En ${_mesTxt(c.mes)} no quedó anotado que lo hablaran` };
    const ya = hablado[clave(c.vivo)];
    if (ya) { const f = new Date(ya.en); return { ...t, dato: `✓ Lo hablaron el ${f.getDate()} de ${MONTHS[f.getMonth()].toLowerCase()}`, sub: 'Nos vemos el otro mes.', boton: null }; }
    const cats = c.vivo.deGasto.map(x => ({ ...x, ...estadoSemaforo(x.act, x.bud) }));
    const mas  = (e, k) => cats.filter(x => x.estado === e).sort((a, b) => k(b) - k(a))[0];
    const roja = mas('alerta', x => x.act - x.bud), ambar = mas('atencion', x => x.pct), sin = mas('neutro', x => x.act);
    const dias = new Date(c.vivo.y, c.vivo.m + 1, 0).getDate() - c.hoy.getDate() + 1;
    const sigue = MONTHS[(c.vivo.m + 1) % 12].toLowerCase(), n = x => `<b>${escHtml(x.name)}</b>`;
    const tema = roja ? `${n(roja)} ya pasó lo planeado por ${fmt(roja.act - roja.bud)}. ¿Le suben el presupuesto o paran hasta ${sigue}?`
      : ambar ? `${n(ambar)} ya usó casi todo su presupuesto y ${_diasTxt(dias)}. ¿Lo suben o paran hasta ${sigue}?`
      : sin && sin.act > 0 ? `Van ${fmt(sin.act)} en ${n(sin)}, que no tiene presupuesto. ¿Le ponen uno?`
      : `¿Qué gasto de ${sigue} quieren decidir juntos?`;
    return { ...t, dato: `Para hablar en ${_mesTxt(c.vivo)}: ${tema}`, boton: ['Ya lo hablamos', 'retoHablado()'] };
  }
};

// ── PINTAR ────────────────────────────────────────────────────────────────────

function _historiaReto(t, meses) {
  let ms = meses;
  if (t.desde) ms = ms.filter(r => r.y + '-' + String(r.m + 1).padStart(2, '0') >= t.desde);
  if (!ms.length || (!t.logro && !t.valor)) return '';
  const col = r => {
    const mes = MSHORT[r.m];
    if (t.valor) { const v = t.valor(r); return `<div class="reto-mes"><b>$${v}</b><div class="reto-barra" style="height:${Math.max(3, Math.round(v * .6))}px"></div><span>${mes}</span></div>`; }
    const si = r.hay !== false && t.logro(r) || (t.desde && t.logro(r));
    return `<div class="reto-mes"><span class="reto-punto${si ? ' si' : ''}" role="img" aria-label="${si ? 'Sí' : 'No'}">${si ? '✓' : ''}</span><span>${mes}</span></div>`;
  };
  return `<div class="reto-historia"><p>${t.historia}</p><div class="reto-meses">${ms.map(col).join('')}</div></div>`;
}

// El reto del año (DA-45, DA-46): los 12 meses, si el hogar hizo la revisión de ese año. meses: los que ya empezaron.
function _anioReto(t, y, meses, hoy, uno) {
  const esActual = r => r.y === hoy.getFullYear() && r.m === hoy.getMonth();
  const si = r => (r.hay || !!t.desde) && t.logro(r) && (!esActual(r) || !!t.enCurso);
  const col = (_, k) => {
    const r = meses[k], letra = `<span aria-hidden="true">${MONTHS[k][0]}</span>`;
    if (t.valor && r && !esActual(r)) { const v = r.hay ? t.valor(r) : 0; return `<div class="reto-mes"><b>${v}</b><div class="reto-barra" style="height:${Math.max(3, Math.round(v * .6))}px"></div>${letra}</div>`; }
    const pend = !r || (esActual(r) && !si(r)), ok = !!r && si(r);
    return `<div class="reto-mes"><span class="reto-punto${ok ? ' si' : pend ? ' pend' : ''}" role="img" aria-label="${MONTHS[k]}: ${ok ? 'sí' : pend ? 'por cerrar' : 'no'}">${ok ? '✓' : ''}</span>${letra}</div>`;
  };
  const n = meses.filter(si).length;
  return `<div class="reto-historia"><p>${uno ? 'Tu' : 'Su'} reto de ${y}: <b>${n} de 12 meses</b>${t.deAnio ? ' ' + t.deAnio : ''}</p><div class="reto-meses anio">${Array.from({ length: 12 }, col).join('')}</div></div>`;
}

// La carga de las cuotas, en los dos retos donde la plata no alcanza (DA-44)
function _deudasReto(id, c) {
  return c.vivo && ['justo', 'sobregasto'].includes(id) ? avisoDeudas(window._catsFiltradas || [], ingresosMesActual(), c.vivo.m, c.uno) : '';
}

// Los gastos hormiga del último mes cerrado, solo si pesan
function _hormigaReto(id, t, c) {
  const r = c.cerrado;
  if (!r || !['invisible', 'justo', 'sobregasto'].includes(id) || (id === 'invisible' && !t.sinFaltantes)) return '';
  if (!(r.variables.act > 0) || r.hormiga.total < r.variables.act * RETO_HORMIGA) return '';
  return `<div class="reto-extra">🐜 En ${_mesTxt(r)} se fueron <b>${fmt(r.hormiga.total)}</b> en ${r.hormiga.n} gasto${r.hormiga.n === 1 ? '' : 's'} pequeño${r.hormiga.n === 1 ? '' : 's'}.
    A la mitad, son ${fmt(r.hormiga.total / 2)} más para ahorrar cada mes. <button class="enlace" onclick="retoAnalisis('hor',${r.y},${r.m})">Ver Hormiga ›</button></div>`;
}

async function renderReto() {
  const el = document.getElementById('rReto');
  if (!el || !window.HOGAR) return;
  const turno = ++_retoTurno;
  const meta = window.HOGAR.meta || {}, uno = esHogarSolo(), id = meta.reto;
  if (!RETO_TARJETA[id]) {
    el.innerHTML = `<div class="seccion reto"><p class="reto-meta">${uno ? '¿Qué quieres lograr con la plata?' : '¿Qué quieren lograr con la plata?'}</p>
      <p class="reto-sub">${uno ? 'Elige un reto y aquí verás qué hacer cada semana.' : 'Elijan un reto y aquí verán qué hacer cada semana.'}</p>
      <div><button class="btn btn-primario chico" onclick="cambiarMeta()">Elegir un reto</button></div></div>`;
    return;
  }
  const hoy = new Date(), y = curY, m = curM;
  const orden = (a, b) => a * 12 + b, ahora = orden(hoy.getFullYear(), hoy.getMonth()), visto = orden(y, m);
  const pintar = (t, c) => {
    el.innerHTML = `<div class="seccion reto ${id}">
      <span class="etiqueta-seccion">${RETOS[id].icon} ${uno ? 'Tu' : 'Su'} reto: ${retoTexto(id, meta.tipoHogar)}</span>
      ${t.meta ? `<p class="reto-meta">${t.meta}</p>` : ''}
      ${t.dato ? `<p class="reto-dato">${t.dato}</p>` : ''}
      ${t.sub ? `<p class="reto-sub">${t.sub}</p>` : ''}
      ${t.boton ? `<div><button class="btn btn-primario chico" onclick="${t.boton[1]}">${t.boton[0]}</button></div>` : ''}
      ${c ? _deudasReto(id, c) + _hormigaReto(id, t, c) + (c.anio && t.logro ? _anioReto(t, y, c.anio, hoy, uno) : _historiaReto(t, c.meses)) : ''}</div>`;
  };
  const enCurso = visto === ahora;
  if (enCurso && (dailyMes.clave !== y + '-' + m)) { if (!el.innerHTML) pintar({ sub: 'Cargando...' }); return; } // llega con syncDailyMonth
  if (el.dataset.mes !== y + '-' + m) { el.dataset.mes = y + '-' + m; pintar({ sub: 'Cargando...' }); }
  try {
    // Seis meses cerrados: hasta el que se mira o, si es el actual o uno futuro, hasta el anterior al actual
    const ultimo = Math.min(visto, ahora - 1), leer = lectorUnico();
    let meses = await Promise.all(Array.from({ length: RETO_MESES }, (_, i) => ultimo - RETO_MESES + 1 + i)
      .map(k => _mesReto(Math.floor(k / 12), k % 12, leer)));
    if (turno !== _retoTurno) return;
    const primero = meses.findIndex(r => r.hay); // antes del primer gasto no hay meses que mostrar
    meses = primero < 0 ? [] : meses.slice(primero);
    const fin = meses[meses.length - 1];
    let vivo = null;
    if (enCurso) {
      vivo = _resumenReto(D, dailyTotals, ADIC, y, m);
      vivo.porDia = cats => Object.fromEntries(Object.entries(dailyMes.dias).map(([d, t]) => [d, cats.reduce((s, n) => s + (t[n] || 0), 0)]));
    }
    // Con la revisión de ese año hecha, la historia son los 12 meses del reto del año
    let anio = null;
    if ((meta.revision || {})[y]) {
      anio = await Promise.all(Array.from({ length: 12 }, (_, k) => k).filter(k => orden(y, k) <= ahora).map(k => _mesReto(y, k, leer)));
      if (turno !== _retoTurno) return;
    }
    const c = { uno, vivo, hoy, meses, anio, mes: { y, m }, cerrado: fin && fin.hay ? fin : null };
    if (visto > ahora) { const t = RETO_TARJETA[id](c); pintar({ ...t, dato: '', sub: `Empieza el 1 de ${MONTHS[m].toLowerCase()}.`, boton: null }, { ...c, cerrado: null }); return; }
    const t = RETO_TARJETA[id](c);
    if (!t.dato) t.sub = `No hay gastos anotados en ${MONTHS[m].toLowerCase()}.`;
    pintar(t, c);
  } catch(e) {
    console.error('renderReto:', e);
    if (turno === _retoTurno) pintar({ sub: 'No pudimos traer los datos del reto. Revisa tu conexión.', boton: ['Reintentar', 'renderReto()'] });
  }
}

// ── ACCIONES ──────────────────────────────────────────────────────────────────

// Lleva a Hoy. Con mes, al último día de ese mes; con categoría y monto, los deja puestos: guardar sigue siendo Registrar.
window.retoAnotar = function(y, m, cat, monto) {
  dailyDate = y == null ? new Date() : new Date(y, m + 1, 0);
  go('d');
  irHoy('g');
  const sel = document.getElementById('dCat');
  const op  = cat && [...sel.options].find(o => o.value.replace(/^\S+\s/, '') === cat);
  if (op) { sel.value = op.value; onDailyCatChange(); }
  if (monto) document.getElementById('dAmt').value = Math.round(monto).toLocaleString('es-CO');
  window.scrollTo(0, 0);
  if (monto) toast('Revisa el monto y toca Registrar');
};

// id: la sección de Config, 'ing', 'aho' o 'bud'
// Se repite al terminar de pintar: antes, Ahorro sigue oculta y a la página le falta alto para llegar (Fase 109)
window.retoConfig = async function(id) {
  abrirConfig();
  cfgAbrir(id);
  const ir = () => document.getElementById('cfg-sec-' + id).scrollIntoView({ block: 'start' });
  ir();
  await cfgPintada;
  if (cfgAbierta) ir();
};

window.retoAnalisis = function(sub, y, m) {
  go('x');
  if (y != null && (y !== curYx || m !== curMx)) { curYx = y; curMx = m; renderAnalisis(); }
  goAn(sub);
  window.scrollTo(0, 0);
};

window.retoHablado = async function() {
  if (!navigator.onLine) { toast('Necesitas conexión para guardarlo'); return; }
  const clave = curY + '-' + String(curM + 1).padStart(2, '0');
  const ruta  = `hogares/${window.HOGAR.codigoHogar}/meta/retoHablado/${clave}`;
  const dato  = { por: miUid(), en: Date.now() };
  const poner = v => { const h = window.HOGAR.meta.retoHablado = { ...window.HOGAR.meta.retoHablado }; if (v) h[clave] = v; else delete h[clave]; renderReto(); };
  try {
    await db.ref(ruta).set(dato);
    poner(dato);
    toast('✓ Quedó anotado', async () => {
      try { await db.ref(ruta).remove(); poner(null); } catch(e) { console.error('retoHablado:', e); toast('No se pudo deshacer'); }
    });
  } catch(e) { console.error('retoHablado:', e); toast('No se pudo guardar. Intenta de nuevo.'); }
};
