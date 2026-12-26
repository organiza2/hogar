// js/analisis.js
// Responsabilidad: tab Análisis — Semáforo, Tendencia, Hormiga, ¿Quién pagó?
// Depende de: utils.js, firebase-paths.js, finanzas.js (D, curY, curM, dailyTotals), metas.js (metas: de quién es cada deuda)

// Mes propio del tab Análisis — independiente del tab Resumen
let curYx = new Date().getFullYear();
let curMx = new Date().getMonth();

function updateXLabel() {
  const el = document.getElementById('xLbl');
  if (el) el.textContent = MONTHS[curMx] + ' ' + curYx;
}

window.chMx = function(d) {
  curMx += d;
  if (curMx > 11) { curMx = 0; curYx++; }
  if (curMx < 0)  { curMx = 11; curYx--; }
  renderAnalisis();
};

async function renderAnalisis() {
  updateXLabel();
  // Las cuatro a la vez y con el mismo lector: ninguna espera a otra ni repite lecturas.
  // goAn (ui.js) las llama de a una y sin lector: por eso cada una crea el suyo si no lo recibe
  const leer = lectorUnico();
  renderSemaforo(leer);
  await Promise.all([renderTendencia(leer), renderHormiga(leer), renderQuienPago(leer)]);
  if (!document.querySelector('.subpestana.on')) goAn('sem');
}

// ── SEMÁFORO ──────────────────────────────────────────────────────────────────

function renderSemaforo(leer = lectorUnico()) {
  const sem = document.getElementById('an-sem');
  if (!sem) return;

  // Si el mes del análisis es el mismo que el resumen, usar D en memoria
  // Si es diferente, cargar de Firebase
  const mismomes = (curYx === curY && curMx === curM);

  if (mismomes) {
    _renderSemaforoConData(sem, D, dailyTotals, curM, ADIC);
  } else {
    const y = curYx, m = curMx; // si se cambia de mes mientras carga, esta pasada no pinta
    Promise.all([
      leer(dKey(y, m)),
      leer(diarioMesKey(y, m)),
      leer(adKey(y, m))
    ]).then(async ([snapMes, snapDaily, snapAdic]) => {
      // Un mes sin nodo hereda ingresos y presupuesto, como en Cómo vamos (DA-24)
      const d = snapMes.val() || await presupuestoHeredado(y, m, leer);
      if (y !== curYx || m !== curMx) return;
      _renderSemaforoConData(sem, d, totalesDiarios(snapDaily), m, snapAdic.val());
    });
  }
}

// Gastos diarios de un mes por categoría, sin emoji. snap: el nodo daily/{año}/{mes}
function totalesDiarios(snap) {
  const totals = {};
  snap.forEach(dia => { dia.forEach(item => {
    const v = item.val();
    if (!v.amount) return;
    const rawCat = (v.category || '').replace(/^\S+\s/, '');
    const cat = CAT_RENAMES[rawCat] || rawCat;
    totals[cat] = (totals[cat] || 0) + v.amount;
  }); });
  return totals;
}

// Categorías de un mes con lo gastado y lo planeado: { name, act, bud }. Semáforo y la tarjeta del reto
function categoriasDelMes(data, totals, mes) {
  return filtrarCategoriasPorPerfil(data.categories || []).map(c => {
    const act = planItems(c).reduce((s, r) => s + (r.value || 0), 0) + (totals[c.name] || 0);
    const bud = planItems(c).reduce((s, r) => s + calcPresupuestoBase(r, mes), 0);
    return { name: c.name, act, bud };
  }).filter(c => c.act > 0 || c.bud > 0);
}

function _renderSemaforoConData(sem, data, totals, mes, adicionales) {
  if (!data.categories) { sem.innerHTML = '<div class="sem-vacio">Sin datos este mes</div>'; return; }
  const ing = ingresosDelMes(data.income, adicionales); // fijos + adicionales del mes (DA-42)
  // A3: aplicar filtro de perfil — mismo comportamiento que renderResumen
  const _catsF = filtrarCategoriasPorPerfil(data.categories);
  // La misma cifra de Cómo vamos (DA-43)
  const { inc, ahorro, planeado, gastos, disponible } = disponibleDelMes(_catsF, totals, ing, mes);

  const cats = categoriasDelMes(data, totals, mes);

  const uno = esHogarSolo();
  sem.innerHTML = `
    <div class="cards">
      <div class="card"><div class="cl">${uno ? 'Ingresa' : 'Ingresan'}</div><div class="cv g">${fmt(inc)}</div></div>
      <div class="card"><div class="cl">${uno ? 'Primero ahorras' : 'Primero ahorran'}</div><div class="cv">${fmt(ahorro)}</div></div>
      <div class="card"><div class="cl">Gastado</div><div class="cv r">${fmt(gastos)}</div></div>
      <div class="card"><div class="cl">Disponible</div><div class="cv ${disponible >= 0 ? 'g' : 'r'}">${fmt(disponible)}</div></div>
    </div>
    <div class="seccion">
      <div class="seccion-cab"><span class="etiqueta-seccion">Por categoría</span><span class="consumo-txt sem-plan">${planeado > 0 ? 'Gastos planeados ' + fmt(planeado) : 'Sin presupuesto'}</span></div>
      ${cats.map(c => {
        const esAhorro = c.name.includes('Ahorro');
        const { pct, estado } = esAhorro ? estadoAhorro(c.act, c.bud) : estadoSemaforo(c.act, c.bud);
        const detalle = !(c.bud > 0) ? 'Sin presupuesto'
          : !esAhorro ? fmt(c.bud - c.act) + ' disponible'
          : estado === 'bien' ? '✓ cumplido' : 'faltan ' + fmt(c.bud - c.act);
        const badge = c.bud > 0 ? `<span class="insignia ${estado}">${pct}%</span>` : '';
        return `<div class="sem-row">
          <div class="sem-dot ${estado}"></div>
          <div class="sem-cat">${ICONS[c.name] || '📁'} ${c.name}<br>
            <span class="sem-sub">${detalle}</span>
          </div>
          <div class="sem-der">
            <div class="sem-val">${fmt(c.act)}</div>
            <div class="sem-pct">${badge}</div>
          </div>
        </div>`;
      }).join('') || '<div class="sem-vacio corto">Sin datos este mes</div>'}
    </div>`;
}

// ── TENDENCIA ─────────────────────────────────────────────────────────────────

async function renderTendencia(leer = lectorUnico()) {
  const el = document.getElementById('an-ten');
  if (!el) return;

  const y0 = curYx, m0 = curMx; // si se cambia de mes mientras carga, esta pasada no pinta
  el.innerHTML = `<div class="an-cargando">Cargando...</div>`;

  // Construir lista de 6 meses hacia atrás desde curMx
  const meses = [];
  for (let i = 5; i >= 0; i--) {
    let m = curMx - i, y = curYx;
    if (m < 0) { m += 12; y--; }
    meses.push({ m, y, lbl: MSHORT[m] });
  }

  // Cargar datos mensuales + daily para cada mes
  const datos = await Promise.all(meses.map(async ({ m, y, lbl }) => {
    try {
      const [snapMes, snapDaily, snapAdic] = await Promise.all([
        leer(dKey(y, m)),
        leer(diarioMesKey(y, m)),
        leer(adKey(y, m))
      ]);

      const d = snapMes.val();
      const expMes = d && d.categories
        ? d.categories.reduce((s, c) =>
            s + (c.items || []).filter(it => !it.auto).reduce((ss, r) => ss + (r.value || 0), 0), 0)
        : 0;
      // Un mes sin nodo hereda los ingresos, como en Cómo vamos (DA-24)
      const inc = ingresosDelMes(d ? d.income : await incomeDeMes(y, m, leer), snapAdic.val()).total; // DA-42

      // Sumar gastos daily del mes
      let expDaily = 0;
      snapDaily.forEach(daySnap => {
        daySnap.forEach(item => { expDaily += (item.val().amount || 0); });
      });

      return { lbl, exp: expMes + expDaily, inc };
    } catch(e) { return { lbl, exp: 0, inc: 0 }; }
  }));
  if (y0 !== curYx || m0 !== curMx) return;

  // Calcular promedio de los 5 meses anteriores (excluye el actual)
  const anteriores = datos.slice(0, 5).filter(d => d.exp > 0);
  const promedio   = anteriores.length
    ? Math.round(anteriores.reduce((s, d) => s + d.exp, 0) / anteriores.length)
    : 0;
  const actual     = datos[datos.length - 1];
  const delta      = promedio > 0 ? Math.round(((actual.exp - promedio) / promedio) * 100) : 0;

  const maxVal = Math.max(...datos.map(d => Math.max(d.exp, d.inc)), 1);

  // Tarjetas resumen
  const sentido   = delta <= 0 ? 'baja' : 'sube';
  const deltaHtml = promedio > 0
    ? `<div class="ten-delta ${sentido}">
        ${delta <= 0 ? '▼' : '▲'} ${Math.abs(delta)}% vs promedio
       </div>`
    : '';

  const tarjetas = `
  <div class="ten-cifras">
    <div class="ten-cifra">
      <div class="ten-cifra-k">Promedio 5 meses</div>
      <div class="ten-cifra-v">${promedio > 0 ? fmt(promedio) : '—'}</div>
    </div>
    <div class="ten-cifra">
      <div class="ten-cifra-k">Este mes</div>
      <div class="ten-cifra-v ${sentido}">${actual.exp > 0 ? fmt(actual.exp) : '—'}</div>
      ${deltaHtml}
    </div>
  </div>`;

  // Leyenda
  const leyenda = `
  <div class="ten-leyenda">
    <div class="an-clave">
      <div class="ten-clave-color gastos"></div>Gastos
    </div>
    <div class="an-clave">
      <div class="ten-clave-color actual"></div>Mes actual
    </div>
    <div class="an-clave">
      <div class="ten-clave-color ingresos"></div>Ingresos
    </div>
  </div>`;

  // Barras
  const barras = datos.map((d, i) => {
    const isNow  = i === datos.length - 1;
    const wExp   = Math.round((d.exp / maxVal) * 100);
    const wInc   = Math.round((d.inc / maxVal) * 100);
    const sobreIngresos = d.inc > 0 && d.exp > d.inc;
    const claseBar = isNow ? 'actual' : sobreIngresos ? 'alerta' : 'gastos';
    const claseVal = sobreIngresos ? ' alerta' : isNow ? ' actual' : '';
    return `
    <div class="ten-row${isNow ? ' actual' : ''}">
      <div class="ten-mes">${d.lbl}</div>
      <div class="ten-barras">
        <div class="ten-bar-wrap"><div class="ten-bar ${claseBar}" style="width:${d.exp > 0 ? Math.max(wExp, 1) : 0}%"></div></div>
        ${d.inc > 0 ? `<div class="ten-bar-wrap ingresos"><div class="ten-ingresos" style="width:${wInc}%"></div></div>` : ''}
      </div>
      <div class="ten-val${claseVal}">${d.exp > 0 ? fmt(d.exp) : '—'}</div>
    </div>`;
  }).join('');

  // Insight
  let insightTxt = '';
  if (promedio > 0 && actual.exp > 0) {
    const diff = Math.abs(actual.exp - promedio);
    if (delta <= -10) insightTxt = `Están <strong>${fmt(diff)} por debajo</strong> del promedio. Buen mes 👍`;
    else if (delta >= 10) insightTxt = `Están <strong>${fmt(diff)} por encima</strong> del promedio. Ojo con el gasto ⚠️`;
    else insightTxt = `Gasto similar al promedio histórico.`;
  } else if (actual.exp === 0) {
    insightTxt = `Sin gastos registrados este mes todavía.`;
  }

  const insightHtml = insightTxt ? `
  <div class="ten-nota">
    <span class="ten-nota-ico">📉</span>
    <span class="ten-nota-txt">${insightTxt}</span>
  </div>` : '';

  el.innerHTML = `
  <div class="seccion">
    <div class="seccion-cab"><span class="etiqueta-seccion">Gastos vs ingresos — últimos 6 meses</span></div>
    ${tarjetas}
    ${leyenda}
    ${barras}
    ${insightHtml}
  </div>`;
}

// ── HORMIGA ───────────────────────────────────────────────────────────────────
// Gastos pequeños y frecuentes — umbral: menos de $20.000
// Lógica: filtra daily items por monto, agrupa por categoría, muestra por día

const HORMIGA_UMBRAL = 20000;

async function renderHormiga(leer = lectorUnico()) {
  const el = document.getElementById('an-hor');
  if (!el) return;

  const y = curYx, m = curMx; // si se cambia de mes mientras carga, esta pasada no pinta
  try {
    const snap = await leer(diarioMesKey(y, m));
    if (y !== curYx || m !== curMx) return;

    // Acumuladores — solo gastos hormiga (monto < umbral)
    const catTotals  = {}; // { categoria: { total, count } }
    const diaTotals  = { 0:0, 1:0, 2:0, 3:0, 4:0, 5:0, 6:0 };
    let totalHormiga = 0;
    let countHormiga = 0;

    // Acumulador total de gastos del mes (para el insight)
    let totalMes = 0;

    snap.forEach(daySnap => {
      daySnap.forEach(item => {
        const v   = item.val();
        const amt = v.amount || 0;
        totalMes += amt;

        if (amt > 0 && amt < HORMIGA_UMBRAL) {
          totalHormiga += amt;
          countHormiga++;
          const rawCat = (v.category || 'Otros').replace(/^\S+\s/, '');
          const cat = CAT_RENAMES[rawCat] || rawCat;
          if (!catTotals[cat]) catTotals[cat] = { total: 0, count: 0 };
          catTotals[cat].total += amt;
          catTotals[cat].count++;
          const d = new Date(curYx, curMx, parseInt(daySnap.key));
          diaTotals[d.getDay()] += amt;
        }
      });
    });

    if (countHormiga === 0) {
      el.innerHTML = `<div class="seccion an-vacio">
        <div class="an-vacio-ico">🐜</div>
        <div class="an-vacio-tit">Sin gastos hormiga este mes</div>
        <div class="an-vacio-sub">Son gastos menores a ${fmt(HORMIGA_UMBRAL)}</div>
      </div>`;
      return;
    }

    // Insight dinámico — compara con otros gastos cotidianos del mes
    const promedio   = Math.round(totalHormiga / countHormiga);
    const pctDelMes  = totalMes > 0 ? Math.round((totalHormiga / totalMes) * 100) : 0;
    let insightTexto = '';
    if (pctDelMes >= 10) {
      insightTexto = `Representan el <strong>${pctDelMes}%</strong> de tus gastos del mes — más de lo que parece.`;
    } else if (pctDelMes > 0) {
      insightTexto = `Representan el <strong>${pctDelMes}%</strong> de tus gastos del mes.`;
    } else {
      insightTexto = `Gastos pequeños que suman sin que uno se dé cuenta.`;
    }

    // Categorías ordenadas por total descendente
    const sortedCats = Object.entries(catTotals)
      .sort((a, b) => b[1].total - a[1].total);
    const maxCat = sortedCats[0][1].total;

    // Días de la semana
    const DIAS  = ['Dom','Lun','Mar','Mié','Jue','Vie','Sáb'];
    const maxDia = Math.max(...Object.values(diaTotals), 1);

    el.innerHTML = `
      <div class="seccion">
        <div class="hor-nota">
          <div class="hor-nota-fila">
            <span class="hor-nota-ico">🐜</span>
            <span class="hor-nota-txt">${insightTexto}</span>
          </div>
        </div>
        <div class="hor-cifras">
          <div class="hor-cifra">
            <span class="hor-cifra-v">${fmt(totalHormiga)}</span>
            <span class="hor-cifra-k">Total hormiga</span>
          </div>
          <div class="hor-cifra">
            <span class="hor-cifra-v">${countHormiga}</span>
            <span class="hor-cifra-k">Gastos pequeños</span>
          </div>
          <div class="hor-cifra">
            <span class="hor-cifra-v">${fmt(promedio)}</span>
            <span class="hor-cifra-k">Promedio c/u</span>
          </div>
        </div>
        <div class="hor-umbral">
          <span class="hor-cifra-k">Umbral: menos de ${fmt(HORMIGA_UMBRAL)}</span>
        </div>
      </div>

      <div class="seccion">
        <div class="seccion-cab"><span class="etiqueta-seccion">Dónde se van</span></div>
        ${sortedCats.map(([cat, data]) => {
          const w = Math.round((data.total / maxCat) * 100);
          return `<div class="hor-item">
            <div class="hor-info">
              <div class="hor-cab">
                <span class="hor-cat">${ICONS[cat] || '💸'} ${cat}</span>
                <span class="hor-veces">${data.count} vez${data.count !== 1 ? 'es' : ''}</span>
              </div>
              <div class="barra hor-barra">
                <div class="barra-relleno alerta" style="width:${w}%"></div>
              </div>
            </div>
            <span class="hor-val">${fmt(data.total)}</span>
          </div>`;
        }).join('')}
      </div>

      <div class="seccion">
        <div class="seccion-cab"><span class="etiqueta-seccion">Cuándo más gastas</span></div>
        ${DIAS.map((dia, i) => {
          const w     = Math.round((diaTotals[i] / maxDia) * 100);
          const esFin = (i === 0 || i === 6);
          return `<div class="ten-row">
            <div class="ten-mes${esFin ? ' finde' : ''}">${dia}</div>
            <div class="ten-bar-wrap"><div class="ten-bar ${esFin ? 'alerta' : 'gastos'}" style="width:${diaTotals[i] > 0 ? Math.max(w, 2) : 0}%"></div></div>
            <div class="ten-val">${fmt(diaTotals[i])}</div>
          </div>`;
        }).join('')}
      </div>`;

  } catch(e) {
    console.error('renderHormiga:', e);
    el.innerHTML = '<div class="seccion an-nada">Sin datos disponibles</div>';
  }
}

// ── ¿QUIÉN PAGÓ? ──────────────────────────────────────────────────────────────
// Cuánto anotó cada persona en Hoy y, si se puede comparar, lo esperado según sus ingresos fijos (DA-42).
// Mide quién anotó, no quién pagó: `who` es quien tenía la sesión abierta. Por eso va en porcentajes y sin saldos.

const QUIEN_MARGEN = 0.05; // hasta 5 puntos de diferencia, van parejos

// uid de quien anotó un gasto: `who` guarda el nombre. null si no coincide con un solo miembro.
function _uidDeQuien(who, miembros) {
  const iguales = Object.keys(miembros).filter(u => _normTxt(miembros[u] && miembros[u].nombre) === _normTxt(who));
  return iguales.length === 1 ? iguales[0] : miembroPorNombre(who, miembros);
}

async function renderQuienPago(leer = lectorUnico()) {
  const el = document.getElementById('an-who');
  if (!el) return;

  const y = curYx, m = curMx; // si se cambia de mes mientras carga, esta pasada no pinta
  el.innerHTML = `<div class="an-cargando">Cargando...</div>`;

  try {
    const snap = await leer(diarioMesKey(y, m));
    if (y !== curYx || m !== curMx) return;

    const personas = window.HOGAR.miembros || {};

    // Acumular totales y por categoría. La clave es el uid; si el nombre no es de un miembro, el nombre
    const totales = {};
    const porCat  = {};
    const suyas   = {}; // deudas personales (DA-51): { uid: { total, de: { nombre de la deuda: pagado } } }

    snap.forEach(daySnap => daySnap.forEach(itemSnap => {
      const v   = itemSnap.val();
      if (!v.who || !v.amount) return;
      // El pago de una deuda personal es de su dueño, lo anote quien lo anote, y no entra al balance del hogar
      const deuda = metas[v.meta], duenio = (deuda || v).duenio; // sin la deuda vale lo que guardó el gasto
      if (v.meta && duenio && personas[duenio]) {
        const nom = (deuda && deuda.nombre) || v.note, d = suyas[duenio] = suyas[duenio] || { total: 0, de: {} };
        d.total += v.amount; d.de[nom] = (d.de[nom] || 0) + v.amount;
        return;
      }
      const quien = _uidDeQuien(v.who, personas) || v.who;
      totales[quien] = (totales[quien] || 0) + v.amount;
      const rawCat = (v.category || 'Otros').replace(/^\S+\s/, '');
      const cat    = CAT_RENAMES[rawCat] || rawCat;
      if (!porCat[cat]) porCat[cat] = {};
      porCat[cat][quien] = (porCat[cat][quien] || 0) + v.amount;
    }));

    // Mismo orden que Config: primero quien creó el hogar. El color sale de ese orden, no de quién anotó
    // primero en el mes, para que cada persona conserve el suyo de un mes a otro.
    const orden    = Object.keys(personas).sort((a, b) => (personas[b].rol === 'propietario') - (personas[a].rol === 'propietario'));
    const todos    = orden.concat(Object.keys(totales).filter(q => !personas[q]));
    const miembros = todos.filter(q => totales[q]);
    const total    = Object.values(totales).reduce((s, v) => s + v, 0);

    const hay = Object.keys(suyas).length > 0;
    if ((!miembros.length || !total) && !hay) {
      el.innerHTML = `<div class="seccion an-vacio">
        <div class="an-vacio-ico">👥</div>
        <div class="an-vacio-tit">Sin gastos registrados este mes</div>
        <div class="an-vacio-sub">Los gastos anotados en Inicio aparecerán aquí</div>
      </div>`;
      return;
    }

    const colMap = {}, nombres = {};
    todos.forEach((q, i) => {
      colMap[q] = 'persona-' + (i % 4 + 1); // clases persona-1 a persona-4 (finanzas.css)
      const corto    = personas[q] ? nombreMiembro(q) : q;
      const repetido = orden.filter(u => nombreMiembro(u) === corto).length > 1;
      nombres[q] = escHtml(repetido && personas[q] ? personas[q].nombre : corto);
    });

    // Sin los ingresos la vista sigue sirviendo: se muestra sin lo esperado
    let esperado = null;
    if (miembros.length > 1) {
      try { esperado = parteSegunIngresos(await incomeDeMes(y, m, leer), miembros.map(q => personas[q] ? q : null)); }
      catch(e) { console.error('incomeDeMes:', e); }
      if (y !== curYx || m !== curMx) return;
    }

    // ── BALANCE GLOBAL ────────────────────────────────────────────────────────
    const pct = parte => Math.round(parte * 100);
    const filasBalance = miembros.map(q => {
      const pctReal = pct(totales[q] / total);
      const col     = colMap[q];
      const ini     = Array.from(personas[q] ? nombreMiembro(q) : q).slice(0, 2).join('').toUpperCase();
      return `
        <div class="who-fila">
          <div class="who-avatar ${col}">${escHtml(ini)}</div>
          <div class="who-info">
            <div class="who-cab">
              <span>${nombres[q]}</span>
              <span>${fmt(totales[q])} · ${pctReal}%</span>
            </div>
            <div class="barra consumo who-barra">
              <div class="barra-relleno ${col}" style="width:${pctReal}%"></div>
            </div>
          </div>
        </div>`;
    }).join('');

    // ── ESPERADO Y VEREDICTO ──────────────────────────────────────────────────
    // Textos aprobados por Jaime (21 dic): porcentajes, sin pesos y sin «de más». No son saldos entre personas.
    let esperadoHtml = '';
    if (esperado) {
      const partes = miembros.map(q => `${nombres[q]} ${pct(esperado[q])}%`).join(' · ');
      const mayor  = miembros
        .map(q => ({ q, real: totales[q] / total, dif: totales[q] / total - esperado[q] }))
        .reduce((a, b) => b.dif > a.dif ? b : a);
      const parejos = Number(mayor.dif.toFixed(4)) <= QUIEN_MARGEN; // 65 % contra 60 % son 5 puntos justos
      const texto   = parejos
        ? 'Este mes van parejos con lo que le entra a cada uno.'
        : `Este mes ${nombres[mayor.q]} anotó el ${pct(mayor.real)}% de los gastos${hay ? ' del hogar' : ''}. Según lo que le entra a cada uno, sería el ${pct(esperado[mayor.q])}%.`;
      esperadoHtml = `
        <div class="who-esperado">
          <span>Esperado según ingresos</span>
          <span>${partes}</span>
        </div>
        <div class="aviso ${parejos ? 'bien' : 'nota'} who-aviso">
          <div>${texto}</div>
          <div class="who-aviso-pie">Cuenta lo que cada uno anotó en Inicio.</div>
        </div>`;
    }

    // ── POR CATEGORÍA ─────────────────────────────────────────────────────────
    const catsOrdenadas = Object.entries(porCat)
      .filter(([, vals]) => Object.values(vals).reduce((s, v) => s + v, 0) > 0)
      .sort((a, b) => {
        const ta = Object.values(a[1]).reduce((s, v) => s + v, 0);
        const tb = Object.values(b[1]).reduce((s, v) => s + v, 0);
        return tb - ta;
      });

    const filasCat = catsOrdenadas.map(([cat, vals]) => {
      const catTotal = Object.values(vals).reduce((s, v) => s + v, 0);
      const barras   = miembros.map(q => {
        const monto = vals[q] || 0;
        const w     = catTotal > 0 ? Math.round((monto / catTotal) * 100) : 0;
        const col   = colMap[q];
        return `
          <div class="who-cat-fila">
            <div class="barra consumo who-cat-barra">
              <div class="barra-relleno ${col}" style="width:${w}%"></div>
            </div>
            <span class="who-cat-monto">${fmt(monto)}</span>
          </div>`;
      }).join('');
      return `
        <div class="who-cat">
          <div class="who-cat-nom">${ICONS[cat] || '💸'} ${cat}</div>
          ${barras}
        </div>`;
    }).join('');

    // Leyenda
    const leyenda = miembros.map(q => {
      return `<div class="an-clave">
        <div class="who-clave-color ${colMap[q]}"></div>${nombres[q]}
      </div>`;
    }).join('');

    const filasSuyas = orden.filter(q => suyas[q]).map(q => `
        <div class="who-fila">
          <div class="who-avatar ${colMap[q]}">${escHtml(Array.from(nombreMiembro(q)).slice(0, 2).join('').toUpperCase())}</div>
          <div class="who-info">
            <div class="who-cab"><span>${nombres[q]}</span><span>${fmt(suyas[q].total)}</span></div>
            <div class="who-deudas">${Object.entries(suyas[q].de).map(([n, v]) => escHtml(n) + (Object.keys(suyas[q].de).length > 1 ? ' ' + fmt(v) : '')).join(' · ')}</div>
          </div>
        </div>`).join('');
    const suyasHtml = !hay ? '' : `
      <div class="seccion">
        <div class="seccion-cab"><span class="etiqueta-seccion">Deudas personales</span></div>
        ${filasSuyas}
        <p class="ayuda">Cada uno paga la suya: no cuentan en el balance del hogar.</p>
      </div>`;
    if (!total) { el.innerHTML = suyasHtml; return; }

    el.innerHTML = `
      <div class="seccion">
        <div class="seccion-cab"><span class="etiqueta-seccion">${hay ? 'Lo del hogar' : 'Balance del mes'}</span></div>
        ${filasBalance}
        ${esperadoHtml}
      </div>${suyasHtml}
      <div class="seccion">
        <div class="seccion-cab"><span class="etiqueta-seccion">Por categoría</span></div>
        <div class="who-leyenda">${leyenda}</div>
        ${filasCat || '<div class="an-nada">Sin datos</div>'}
      </div>`;

  } catch(e) {
    console.error('renderQuienPago:', e);
    if (y !== curYx || m !== curMx) return;
    el.innerHTML = '<div class="seccion an-nada">Sin datos disponibles</div>';
  }
}
