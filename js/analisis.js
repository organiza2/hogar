// js/analisis.js
// Responsabilidad: tab Análisis — Semáforo, Tendencia, Hormiga, ¿Quién pagó?
// Depende de: utils.js, firebase-paths.js, finanzas.js (D, curY, curM, dailyTotals)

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
  renderSemaforo();
  await renderTendencia();
  await renderHormiga();
  await renderQuienPago();
  if (!document.querySelector('.subpestana.on')) goAn('sem');
}

// ── SEMÁFORO ──────────────────────────────────────────────────────────────────

function renderSemaforo() {
  const sem = document.getElementById('an-sem');
  if (!sem) return;

  // Si el mes del análisis es el mismo que el resumen, usar D en memoria
  // Si es diferente, cargar de Firebase
  const mismomes = (curYx === curY && curMx === curM);

  if (mismomes) {
    _renderSemaforoConData(sem, D, dailyTotals, curM, ADIC);
  } else {
    const mm = String(curMx + 1).padStart(2, '0');
    Promise.all([
      db.ref(dKey(curYx, curMx)).once('value'),
      db.ref(`hogares/${window.HOGAR.codigoHogar}/daily/${curYx}/${mm}`).once('value'),
      db.ref(adKey(curYx, curMx)).once('value')
    ]).then(([snapMes, snapDaily, snapAdic]) => {
      // Si el mes no tiene datos en Firebase, usar D como fuente de budgets con valores en 0
      const raw = snapMes.val();
      const d = raw || {
        income: (D && D.income) ? D.income.map(r => ({ ...r, value: r.fixed ? r.value : 0 })) : [],
        categories: (D && D.categories) ? D.categories.map(c => ({
          ...c, items: (c.items || []).map(r => ({ ...r, value: 0 }))
        })) : []
      };
      // Acumular gastos daily por categoría (sin emoji, igual que syncDailyMonth)
      const totals = {};
      snapDaily.forEach(daySnap => {
        daySnap.forEach(item => {
          const v = item.val();
          if (!v.amount) return;
          const rawCat = (v.category || '').replace(/^\S+\s/, '');
          const cat = CAT_RENAMES[rawCat] || rawCat;
          totals[cat] = (totals[cat] || 0) + v.amount;
        });
      });
      _renderSemaforoConData(sem, d, totals, curMx, snapAdic.val());
    });
  }
}

function _renderSemaforoConData(sem, data, totals, mes, adicionales) {
  if (!data.categories) { sem.innerHTML = '<div class="sem-vacio">Sin datos este mes</div>'; return; }
  const tInc = ingresosDelMes(data.income, adicionales).total; // fijos + adicionales del mes (DA-42)
  // A3: aplicar filtro de perfil — mismo comportamiento que renderResumen
  const _catsF = filtrarCategoriasPorPerfil(data.categories);
  const tExp = _catsF.reduce((s, c) =>
    s + planItems(c).reduce((ss, r) => ss + (r.value || 0), 0) + (totals[c.name] || 0), 0);
  const tBud = _catsF.reduce((s, c) =>
    s + planItems(c).reduce((ss, r) => ss + calcPresupuestoBase(r, mes != null ? mes : curM), 0), 0);
  const avail = (tBud > 0 ? tBud : tInc) - tExp;

  const cats = _catsF.map(c => {
    const act = planItems(c).reduce((s, r) => s + (r.value || 0), 0) + (totals[c.name] || 0);
    const bud = planItems(c).reduce((s, r) => s + calcPresupuestoBase(r, mes != null ? mes : curM), 0);
    return { name: c.name, act, bud };
  }).filter(c => c.act > 0 || c.bud > 0);

  sem.innerHTML = `
    <div class="cards">
      <div class="card"><div class="cl">Ingresos</div><div class="cv g">${fmt(tInc)}</div></div>
      <div class="card"><div class="cl">Gasto real</div><div class="cv r">${fmt(tExp)}</div></div>
      <div class="card"><div class="cl">Presupuesto</div><div class="cv">${tBud > 0 ? fmt(tBud) : 'Sin definir'}</div></div>
      <div class="card"><div class="cl">Disponible</div><div class="cv ${avail >= 0 ? 'g' : 'r'}">${fmt(avail)}</div></div>
    </div>
    <div class="seccion">
      <div class="seccion-cab"><span class="etiqueta-seccion">Por categoría</span></div>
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

async function renderTendencia() {
  const el = document.getElementById('an-ten');
  if (!el) return;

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
      const mm = String(m + 1).padStart(2, '0');
      const [snapMes, snapDaily, snapAdic] = await Promise.all([
        db.ref(dKey(y, m)).once('value'),
        db.ref(`hogares/${window.HOGAR.codigoHogar}/daily/${y}/${mm}`).once('value'),
        db.ref(adKey(y, m)).once('value')
      ]);

      const d = snapMes.val();
      const expMes = d && d.categories
        ? d.categories.reduce((s, c) =>
            s + (c.items || []).filter(it => !it.auto).reduce((ss, r) => ss + (r.value || 0), 0), 0)
        : 0;
      const inc = ingresosDelMes(d && d.income, snapAdic.val()).total; // DA-42

      // Sumar gastos daily del mes
      let expDaily = 0;
      snapDaily.forEach(daySnap => {
        daySnap.forEach(item => { expDaily += (item.val().amount || 0); });
      });

      return { lbl, exp: expMes + expDaily, inc };
    } catch(e) { return { lbl, exp: 0, inc: 0 }; }
  }));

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

async function renderHormiga() {
  const el = document.getElementById('an-hor');
  if (!el) return;

  try {
    const mm   = String(curMx + 1).padStart(2, '0');
    const snap = await db.ref(`hogares/${window.HOGAR.codigoHogar}/daily/${curYx}/${mm}`).once('value');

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
// Balance por miembro vs proporción esperada según ingresos del perfil

async function renderQuienPago() {
  const el = document.getElementById('an-who');
  if (!el) return;

  el.innerHTML = `<div class="an-cargando">Cargando...</div>`;

  try {
    const mm   = String(curMx + 1).padStart(2, '0');
    const snap = await db.ref(`hogares/${window.HOGAR.codigoHogar}/daily/${curYx}/${mm}`).once('value');

    // Acumular totales y por categoría por miembro
    const totales = {};
    const porCat  = {};

    snap.forEach(daySnap => daySnap.forEach(itemSnap => {
      const v   = itemSnap.val();
      if (!v.who || !v.amount) return;
      totales[v.who] = (totales[v.who] || 0) + v.amount;
      const rawCat = (v.category || 'Otros').replace(/^\S+\s/, '');
      const cat    = CAT_RENAMES[rawCat] || rawCat;
      if (!porCat[cat]) porCat[cat] = {};
      porCat[cat][v.who] = (porCat[cat][v.who] || 0) + v.amount;
    }));

    const miembros = Object.keys(totales);
    const total    = Object.values(totales).reduce((s, v) => s + v, 0);

    if (!miembros.length || !total) {
      el.innerHTML = `<div class="seccion an-vacio">
        <div class="an-vacio-ico">👥</div>
        <div class="an-vacio-tit">Sin gastos registrados este mes</div>
        <div class="an-vacio-sub">Los gastos del Tab Hoy aparecerán aquí</div>
      </div>`;
      return;
    }

    // Color por miembro, según su posición: clases persona-1 a persona-4 (finanzas.css)
    const colMap = {};
    miembros.forEach((m, i) => { colMap[m] = 'persona-' + (i % 4 + 1); });

    // Proporción esperada desde ingresos del perfil
    let ingTotPerfil = 0;
    const ingPerfil = {};
    if (window.HOGAR && window.HOGAR.miembros) {
      Object.values(window.HOGAR.miembros).forEach(mbr => {
        if (mbr.nombre && mbr.ingreso) {
          ingPerfil[mbr.nombre] = mbr.ingreso;
          ingTotPerfil += mbr.ingreso;
        }
      });
    }

    // ── BALANCE GLOBAL ────────────────────────────────────────────────────────
    const filasBalance = miembros.map(nombre => {
      const monto  = totales[nombre] || 0;
      const pctReal = Math.round((monto / total) * 100);
      const col    = colMap[nombre];
      const ini    = nombre.substring(0, 2).toUpperCase();
      return `
        <div class="who-fila">
          <div class="who-avatar ${col}">${ini}</div>
          <div class="who-info">
            <div class="who-cab">
              <span>${nombre}</span>
              <span>${fmt(monto)} · ${pctReal}%</span>
            </div>
            <div class="barra consumo who-barra">
              <div class="barra-relleno ${col}" style="width:${pctReal}%"></div>
            </div>
          </div>
        </div>`;
    }).join('');

    // Proporción esperada según ingresos
    let esperadoHtml = '';
    if (ingTotPerfil > 0 && miembros.length > 1) {
      const partes = miembros.map(n => {
        const pct = ingPerfil[n] ? Math.round((ingPerfil[n] / ingTotPerfil) * 100) : 0;
        return `${n} ${pct}%`;
      }).join(' · ');
      esperadoHtml = `
        <div class="who-esperado">
          <span>Esperado según ingresos</span>
          <span>${partes}</span>
        </div>`;
    }

    // ── VEREDICTO ─────────────────────────────────────────────────────────────
    let veredictoHtml = '';
    if (ingTotPerfil > 0 && miembros.length > 1) {
      const diffs = miembros.map(nombre => {
        const pctReal = (totales[nombre] || 0) / total;
        const pctEsp  = ingPerfil[nombre] ? ingPerfil[nombre] / ingTotPerfil : 0;
        return { nombre, diff: Math.round((pctReal - pctEsp) * total) };
      });
      const maxDiff = diffs.reduce((a, b) => Math.abs(a.diff) > Math.abs(b.diff) ? a : b);
      const umbral  = total * 0.05;
      if (Math.abs(maxDiff.diff) <= umbral) {
        veredictoHtml = `
          <div class="who-veredicto bien">
            ✅ Están nivelados. La proporción de pagos va acorde a sus ingresos.
          </div>`;
      } else if (maxDiff.diff > 0) {
        veredictoHtml = `
          <div class="who-veredicto atencion">
            ⚖️ <strong>${maxDiff.nombre}</strong> ha pagado ${fmt(Math.abs(maxDiff.diff))} más de lo esperado este mes.
          </div>`;
      }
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
      const barras   = miembros.map(nombre => {
        const monto = vals[nombre] || 0;
        const w     = catTotal > 0 ? Math.round((monto / catTotal) * 100) : 0;
        const col   = colMap[nombre];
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
    const leyenda = miembros.map(nombre => {
      return `<div class="an-clave">
        <div class="who-clave-color ${colMap[nombre]}"></div>${nombre}
      </div>`;
    }).join('');

    el.innerHTML = `
      <div class="seccion">
        <div class="seccion-cab"><span class="etiqueta-seccion">Balance del mes</span></div>
        ${filasBalance}
        ${esperadoHtml}
      </div>
      ${veredictoHtml}
      <div class="seccion">
        <div class="seccion-cab"><span class="etiqueta-seccion">Por categoría</span></div>
        <div class="who-leyenda">${leyenda}</div>
        ${filasCat || '<div class="an-nada">Sin datos</div>'}
      </div>`;

  } catch(e) {
    console.error('renderQuienPago:', e);
    el.innerHTML = '<div class="seccion an-nada">Sin datos disponibles</div>';
  }
}
