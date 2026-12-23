// js/offline.js
// Responsabilidad: cola offline con localStorage. Sincronización automática.
// Depende de: utils.js (toast), ui.js (setSS, curTab)
// Validado en uso real — viaje Europa mayo 2026. No modificar la lógica core.

const OQ_KEY = 'fp_offline_queue';

// ── COLA ──────────────────────────────────────────────────────────────────────

function oqLoad() {
  try { return JSON.parse(localStorage.getItem(OQ_KEY) || '[]'); } catch(e) { return []; }
}

function oqSave(q) {
  try { localStorage.setItem(OQ_KEY, JSON.stringify(q)); } catch(e) { console.error('oqSave', e); }
}

function oqAdd(item) {
  const q = oqLoad();
  q.push({ ...item, _ts: Date.now() });
  oqSave(q);
  updateOfflineUI();
}

// Lo que ya se guardó por otro lado sale de la cola (pendientes.js, metas.js)
function oqQuitar(id) {
  const q = oqLoad(), queda = q.filter(x => x.id !== id);
  if (queda.length === q.length) return;
  oqSave(queda);
  updateOfflineUI();
}

// «2 gastos», o «2 cambios» si hay algo más que gastos
function oqQueSube(q) {
  const que = q.every(x => x.path.includes('/daily/')) ? 'gasto' : 'cambio';
  return `${q.length} ${que}${q.length > 1 ? 's' : ''}`;
}

function oqSize() {
  return oqLoad().length;
}

// ── UI ────────────────────────────────────────────────────────────────────────

function updateOfflineUI() {
  const online  = navigator.onLine;
  const pending = oqSize();
  const banner  = document.getElementById('offlineBanner');
  const d       = document.getElementById('sdot');
  const l       = document.getElementById('slbl');

  if (banner) {
    if (!online) {
      banner.classList.remove('oculto');
      banner.innerHTML = `📵 Sin conexión — lo que ${esHogarSolo() ? 'anotes' : 'anoten'} se guarda en este teléfono` +
        (pending > 0 ? ` <span class="insignia alerta sobre">${pending} por subir</span>` : '');
    } else if (pending > 0) {
      banner.classList.remove('oculto');
      banner.innerHTML = `☁️ Sincronizando ${oqQueSube(oqLoad())}...`;
    } else {
      banner.classList.add('oculto');
    }
  }

  if (d && l) {
    if (!online)       { d.className = 'punto offline'; l.textContent = 'Sin conexión'; }
    else if (pending > 0) { d.className = 'punto pending'; l.textContent = 'Por subir: ' + pending; }
  }
}

// ── SINCRONIZACIÓN ────────────────────────────────────────────────────────────

async function syncOfflineQueue() {
  if (!navigator.onLine) return;
  const q = oqLoad();
  if (!q.length) return;
  updateOfflineUI();

  const failed = [];
  let negados = 0;
  for (const item of q) {
    try {
      if      (item.type === 'push')   await db.ref(item.path).push(item.data);
      else if (item.type === 'set')    await db.ref(item.path).set(item.data);
      else if (item.type === 'update') await db.ref(item.path).update(item.data);
    } catch(e) {
      console.error('syncOfflineQueue item failed:', e);
      // Un pendiente que Firebase no acepta (la otra persona lo borró) no se arregla reintentando
      if (e.code === 'PERMISSION_DENIED' && item.path.endsWith('/pendientes')) { negados++; pendNegado(); }
      else if (e.code === 'PERMISSION_DENIED' && item.modulo === 'metas') {
        // La meta ya no existe. Lo que cambió del gasto se guarda igual (metas.js)
        if (!item.respaldo) { negados++; metaNegada(); }
        else await db.ref(item.path).update(item.respaldo).catch(() => failed.push({ ...item, data: item.respaldo, respaldo: null }));
      }
      else failed.push(item);
    }
  }

  oqSave(failed);
  updateOfflineUI();

  if (failed.length === 0 && q.length > 0) {
    if (!negados) toast(`✓ ${oqQueSube(q)} sincronizado${q.length > 1 ? 's' : ''}`);
    setSS('ok');
    if (typeof refreshDaily  === 'function') refreshDaily();
    if (typeof syncDailyMonth === 'function') syncDailyMonth();
  } // lo que quede pendiente lo dice la franja
}

// ── EVENTOS DE CONECTIVIDAD ───────────────────────────────────────────────────

// Sin gastos pendientes nadie más vuelve a pintar el estado: el punto se quedaba en rojo (Fase 82)
window.addEventListener('online',  () => { updateOfflineUI(); if (!oqSize()) setSS('ok'); syncOfflineQueue(); });
window.addEventListener('offline', () => { updateOfflineUI(); });
