// js/finanzas.js
// Responsabilidad: presupuesto mensual — subMonth, save, recalc, renderResumen, defD.
// Depende de: config.js (db), utils.js, offline.js, firebase-paths.js, ui.js

// ── ESTADO ────────────────────────────────────────────────────────────────────

let curY = new Date().getFullYear();
let curM = new Date().getMonth();
let D    = {};
let unsub    = null;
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
  c.style.display = user ? 'inline-flex' : 'none';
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

// ── INGRESOS DINÁMICOS — DA-11 ────────────────────────────────────────────────

function buildIncomeFromPerfil(perfil) {
  const miembros = Object.values((perfil && perfil.miembros) || {})
    .filter(m => m.rol === 'adulto' && m.nombre);
  const income = miembros.map(m => ({ label: 'Ingreso ' + m.nombre, value: 0, fixed: true }));
  if (!income.length) income.push({ label: 'Ingreso principal', value: 0, fixed: true });
  income.push({ label: 'Otros ingresos', value: 0, fixed: false });
  return income;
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

// ── SUBSCRIBE MES ─────────────────────────────────────────────────────────────

function subMonth() {
  if (unsub) { db.ref(dKey(curY, curM)).off('value', unsub); unsub = null; }
  renderMLabel();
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

async function loadFixed() {
  // Buscar hacia atrás hasta 12 meses para encontrar un mes con budgets configurados
  let py = curY, pm = curM - 1;
  if (pm < 0) { pm = 11; py--; }
  let prev = null;
  for (let i = 0; i < 12; i++) {
    try {
      const snap = await db.ref(dKey(py, pm)).once('value');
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
    if (prev.income) nd.income = prev.income.map(r => ({ ...r, value: r.fixed ? r.value : 0 }));
    if (prev.categories) nd.categories = prev.categories.map(c => ({
      ...c,
      items: planItems(c).map(r => {
        const ok = !r.months || r.months.includes(curM);
        return { ...r, label: canonicalLabel(r.label || ''), value: (r.fixed && ok) ? r.value : 0 };
      })
    }));
  }
  D = nd;
  renderAll();
  if (typeof syncDailyMonth === 'function') syncDailyMonth();
  setSS('ok');
}

// ── SAVE ──────────────────────────────────────────────────────────────────────

function save() {
  setSS('wait');
  clearTimeout(wTimer);
  wTimer = setTimeout(() => {
    const data = stripAutoItems(JSON.parse(JSON.stringify(D)));
    if (!navigator.onLine) {
      oqAdd({ type:'set', path:dKey(curY, curM), data });
      updateOfflineUI(); return;
    }
    db.ref(dKey(curY, curM)).set(data)
      .then(() => setSS('ok'))
      .catch(() => { oqAdd({ type:'set', path:dKey(curY, curM), data }); updateOfflineUI(); });
  }, 800);
}

// ── NAVEGACIÓN MES ────────────────────────────────────────────────────────────

window.chM = function(d) {
  curM += d;
  if (curM > 11) { curM = 0; curY++; }
  if (curM < 0)  { curM = 11; curY--; }
  dailyTotals = {};
  subMonth();
};

// ── RECALC ────────────────────────────────────────────────────────────────────

function recalc() {
  if (!D.income) return;
  const tInc = D.income.reduce((s, r) => s + (r.value || 0), 0);
  const tExp = D.categories.reduce((s, c) => {
    return s + planItems(c).reduce((ss, r) => ss + (r.value || 0), 0) + (dailyTotals[c.name] || 0);
  }, 0);
  const tBud = D.categories.reduce((s, c) => s + planItems(c).reduce((ss, r) => ss + calcPresupuestoBase(r, curM), 0), 0);
  const tFix = D.categories.reduce((s, c) => s + planItems(c).filter(r => r.fixed).reduce((ss, r) => ss + (r.value || 0), 0), 0);
  const base  = tBud > 0 ? tBud : tInc;
  const avail = base - tExp;
  const pct   = base > 0 ? Math.round((tExp / base) * 100) : 0;

  // Actualizar cards del tab Resumen
  const set = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
  const cls = (id, c)   => { const el = document.getElementById(id); if (el) el.className = c; };

  set('rDisp',  fmt(avail));
  cls('rDisp',  'r-disp-val ' + (avail >= 0 ? 'g' : 'r'));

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
  // Las cifras del banner del segundo miembro salen de D (DA-36, DA-37)
  if (typeof renderBannerMiembro2 === 'function') renderBannerMiembro2();
}

// ── RENDER RESUMEN — tab 📊 ───────────────────────────────────────────────────
// Solo lectura. Ahorro fijo arriba. Semáforo por categoría. Quién pagó abajo.

function renderResumen() {
  if (!D.income) return;

  const cats = window._catsFiltradas || D.categories || [];

  const tInc = D.income.reduce((s, r) => s + (r.value || 0), 0);
  const tExp = cats.reduce((s, c) => {
    return s + planItems(c).reduce((ss, r) => ss + (r.value || 0), 0) + (dailyTotals[c.name] || 0);
  }, 0);
  const tBud = cats.reduce((s, c) => s + planItems(c).reduce((ss, r) => ss + calcPresupuestoBase(r, curM), 0), 0);
  const base  = tBud > 0 ? tBud : tInc;
  const avail = base - tExp;

  const dispColor = avail >= 0 ? 'var(--color-accion)' : 'var(--color-alerta-texto)';

  // Categorías con datos — usando cats filtradas
  const catsData = cats.map(c => {
    const items = planItems(c);
    const act   = items.reduce((s, r) => s + (r.value || 0), 0) + (dailyTotals[c.name] || 0);
    const bud   = items.reduce((s, r) => s + calcPresupuestoBase(r, curM), 0);
    const pct   = bud > 0 ? Math.round((act / bud) * 100) : -1;
    return { name: c.name, act, bud, pct };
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
      const cumplido = ahorroData.act >= ahorroData.bud;
      const pctBar   = Math.min(Math.round((ahorroData.act / ahorroData.bud) * 100), 100);
      const badge    = cumplido
        ? `<span style="font-size:11px;background:var(--color-marca);color:var(--color-marca-tinte);padding:2px 8px;border-radius:20px;">✓ cumplido</span>`
        : `<span style="font-size:11px;background:var(--color-alerta-borde);color:var(--prov-ahorro-falta-texto);padding:2px 8px;border-radius:20px;">faltan ${fmt(ahorroData.bud - ahorroData.act)}</span>`;
      ahorroEl.style.display = 'block';
      ahorroEl.innerHTML = `
        <div style="display:flex;align-items:center;gap:10px;padding:12px 14px;">
          <span style="font-size:18px;">🐷</span>
          <span style="font-size:14px;font-weight:600;color:var(--color-marca-texto);flex:1;">Ahorro del mes</span>
          ${badge}
          <div style="text-align:right;margin-left:4px;">
            <div style="font-size:14px;font-weight:600;color:var(--color-accion);">${fmt(ahorroData.act)}</div>
            <div style="font-size:11px;color:var(--color-marca-texto);">de ${fmt(ahorroData.bud)}</div>
          </div>
        </div>
        <div style="height:4px;background:var(--color-marca-borde);margin:0 14px 12px;border-radius:99px;overflow:hidden;">
          <div style="width:${pctBar}%;height:100%;background:var(--color-marca);border-radius:99px;"></div>
        </div>`;
    } else {
      ahorroEl.style.display = 'none';
    }
  }

  // ── SEMÁFORO CATEGORÍAS (sin Ahorro) ─────────────────────────────────────────
  const tarjeta = (c) => {
    const rojo     = c.pct > 100;
    const amarillo = c.pct > 85 && c.pct <= 100;
    const verde    = c.pct >= 0 && c.pct <= 85;

    let bg, textColor, barColor, barBg, badge, detailText;

    if (rojo) {
      bg = 'var(--color-alerta-tinte)'; textColor = 'var(--color-alerta-texto)'; barColor = 'var(--color-alerta)'; barBg = 'var(--color-alerta-borde)';
      badge = fmt(c.act - c.bud) + ' de más';
      detailText = `<p style="font-size:12px;color:${textColor};margin:0;">Gastado ${fmt(c.act)} de ${fmt(c.bud)}</p>`;
    } else if (amarillo) {
      bg = 'var(--color-atencion-tinte)'; textColor = 'var(--color-atencion-texto)'; barColor = 'var(--color-atencion)'; barBg = 'var(--color-atencion-borde)';
      badge = 'quedan ' + fmt(c.bud - c.act);
      detailText = `<p style="font-size:12px;color:${textColor};margin:0;">Gastado ${fmt(c.act)} de ${fmt(c.bud)}</p>`;
    } else if (verde && c.bud > 0) {
      bg = 'var(--color-superficie)'; textColor = 'var(--color-texto)'; barColor = 'var(--color-marca)'; barBg = 'var(--color-borde)';
      badge = '';
      detailText = `<p style="font-size:12px;color:var(--color-texto-suave);margin:0;">Gastado ${fmt(c.act)} de ${fmt(c.bud)} · quedan ${fmt(c.bud - c.act)}</p>`;
    } else {
      bg = 'var(--color-superficie)'; textColor = 'var(--color-texto)'; barColor = 'var(--color-marca)'; barBg = 'var(--color-borde)';
      badge = '';
      detailText = `<p style="font-size:12px;color:var(--color-texto-suave);margin:0;">Gastado ${fmt(c.act)}</p>`;
    }

    const pctBar  = c.bud > 0 ? Math.min(c.pct, 100) : 0;
    const abierto = rojo || amarillo;
    const chevron = abierto ? '▲' : '▼';
    const miniBar = !abierto ? `
      <div style="width:60px;height:4px;background:${barBg};border-radius:99px;overflow:hidden;">
        <div style="width:${pctBar}%;height:100%;background:${barColor};border-radius:99px;"></div>
      </div>` : '';

    return `
    <div class="res-cat" style="background:${bg};border-radius:12px;padding:12px 14px;cursor:pointer;"
      onclick="toggleResCat(this)">
      <div style="display:flex;align-items:center;justify-content:space-between;">
        <div style="display:flex;align-items:center;gap:8px;">
          <span style="font-size:18px;">${icon(c.name)}</span>
          <span style="font-size:14px;font-weight:600;color:${textColor};">${displayName(c.name)}</span>
        </div>
        <div style="display:flex;align-items:center;gap:8px;">
          ${badge ? `<span style="font-size:12px;color:${textColor};font-weight:600;">${badge}</span>` : miniBar}
          <span style="font-size:11px;color:${textColor};opacity:.6;">${chevron}</span>
        </div>
      </div>
      <div class="res-detail" style="display:${abierto ? 'block' : 'none'};margin-top:8px;">
        ${c.bud > 0 ? `
        <div style="height:4px;background:${barBg};border-radius:99px;margin-bottom:6px;overflow:hidden;">
          <div style="width:${pctBar}%;height:100%;background:${barColor};border-radius:99px;"></div>
        </div>` : ''}
        ${detailText}
      </div>
    </div>`;
  };

  const catsNoAhorro = catsData.filter(c => !c.name.includes('Ahorro'));
  const rojos        = catsNoAhorro.filter(c => c.pct > 100);
  const amarillos    = catsNoAhorro.filter(c => c.pct > 85 && c.pct <= 100);
  const conProblema  = [...rojos, ...amarillos];

  const el = document.getElementById('resumenCats');
  if (el) el.innerHTML = conProblema.map(c => tarjeta(c)).join('');

  // ── BARRA DE PROGRESO ─────────────────────────────────────────────────────────
  const progEl = document.getElementById('rProgreso');
  if (progEl && base > 0) {
    const pctProg  = Math.round((tExp / base) * 100); // sin recortar: el color necesita saber si pasó de 100 (D11)
    const barColor = pctProg > 100 ? 'var(--color-alerta)' : pctProg > 85 ? 'var(--color-atencion)' : 'var(--color-marca)';
    progEl.innerHTML = `
      <div style="display:flex;justify-content:space-between;font-size:12px;color:var(--color-texto-suave);margin-bottom:5px;">
        <span>Gastado ${fmt(tExp)}</span>
        <span>de ${fmt(base)}</span>
      </div>
      <div style="height:7px;background:var(--color-borde);border-radius:99px;overflow:hidden;">
        <div style="width:${Math.min(pctProg, 100)}%;height:100%;background:${barColor};border-radius:99px;"></div>
      </div>`;
  } else if (progEl) {
    progEl.innerHTML = '';
  }

  // ── TODO BIEN ─────────────────────────────────────────────────────────────────
  const todoBienEl = document.getElementById('rTodoBien');
  if (todoBienEl) {
    if (conProblema.length === 0 && catsData.length > 0) {
      todoBienEl.style.display = 'flex';
      todoBienEl.innerHTML = `
        <div style="display:flex;align-items:center;gap:8px;padding:10px 14px;border-radius:10px;background:var(--color-superficie);border:0.5px solid var(--color-borde);">
          <span style="font-size:16px;">✅</span>
          <span style="font-size:13px;color:var(--color-texto-suave);">El resto de categorías van bien</span>
        </div>`;
    } else {
      todoBienEl.style.display = 'none';
    }
  }

  // ── CABECERA ──────────────────────────────────────────────────────────────────
  const dEl = document.getElementById('rDisp');
  if (dEl) { dEl.textContent = fmt(avail); dEl.style.color = dispColor; }
}

// Toggle expand/colapsar tarjeta de categoría en Resumen
window.toggleResCat = function(el) {
  const detail  = el.querySelector('.res-detail');
  const chevron = el.querySelector('span[style*="opacity"]');
  const open    = detail.style.display !== 'none';
  detail.style.display = open ? 'none' : 'block';
  if (chevron) chevron.textContent = open ? '▼' : '▲';
};

// ── FIN finanzas.js ───────────────────────────────────────────────────────────
