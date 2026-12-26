// js/pendientes.js
// Responsabilidad: Pendientes, el primer módulo de Inicio (DA-48, DA-55): la semana de cada uno. Anotar, tomar, marcar, editar y borrar.
// Depende de: config.js (db), utils.js (MONTHS, escHtml, conLimite), offline.js (cola), firebase-paths.js (pendKey),
//             finanzas.js (miUid, nombreMiembro), daily.js (GUARDADO_SIN_CONEXION),
//             ui.js (toast, setSS, errorCampo, avisoError, guardarEnVentana, esHogarSolo, irHoy), ayudas.js (pintarAyuda)
//
// hogares/{codigo}/pendientes/{id}: titulo, por, en · una sola de: fecha «2027-01-12», dias «ma,ju» o mes 10 · hora «19:30»
//   encargos/{fecha}: uid · hechos/{fecha}: { por, en } · siempre: uid, solo si se repite · saltos/{fecha}: true, solo con mes

// ── FECHAS ────────────────────────────────────────────────────────────────────
// Texto AAAA-MM-DD del calendario del teléfono. Nunca toISOString: en Colombia salta de día a las 7 p. m.

const PEND_SIGLAS = ['do','lu','ma','mi','ju','vi','sa'];
const PEND_NOMBRE = ['domingo','lunes','martes','miércoles','jueves','viernes','sábado'];
const PEND_CORTO  = { lu:'Lun', ma:'Mar', mi:'Mié', ju:'Jue', vi:'Vie', sa:'Sáb', do:'Dom' };
const PEND_DIAS_HECHOS = 30; // lo hecho antes se guarda, pero ya no sale en la lista

const _pClave = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
const _pDia   = n => { const d = new Date(); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() + n); return d; };
const _pK     = n => _pClave(_pDia(n));
const _pFecha = f => { const [y, m, d] = f.split('-').map(Number); return new Date(y, m - 1, d, 12); };
const _pFalta = f => Math.round((_pFecha(f) - _pDia(0)) / 864e5);
const _pLargo = f => { const d = _pFecha(f); return `${PEND_NOMBRE[d.getDay()]} ${d.getDate()} de ${MONTHS[d.getMonth()].toLowerCase()}`; };
const _pCuando = f => _pFalta(f) === 0 ? 'hoy' : _pFalta(f) === 1 ? 'mañana' : 'el ' + _pLargo(f);

// Una sola pregunta para todo: ¿este pendiente toca ese día? Lo semanal no se acumula: si pasó, pasó.
// Cada mes (DA-55): si el mes no tiene ese día, vale el último
const _pDelMes = (dia, y, m) => { const ult = new Date(y, m + 1, 0); return _pClave(new Date(ult.getFullYear(), ult.getMonth(), Math.min(dia, ult.getDate()), 12)); };
const _pMesDe  = (dia, f) => _pDelMes(dia, +f.slice(0, 4), +f.slice(5, 7) - 1); // ese día, en el mes de la fecha f
const _pDesdeHoy = (dia, k) => { const h = new Date(); return _pDelMes(dia, h.getFullYear(), h.getMonth() + k); }; // k: cuántos meses después
const _pSalta  = (p, f) => !!(p.saltos && p.saltos[f]);
const _pToca   = (p, f) => p.fecha ? p.fecha === f : p.mes ? !_pSalta(p, f) && _pMesDe(p.mes, f) === f : String(p.dias).split(',').includes(PEND_SIGLAS[_pFecha(f).getDay()]);
const _pHecho = (p, f) => p.hechos && p.hechos[f];
const _pEnc    = (p, f) => (p.encargos || {})[f] || p.siempre || ''; // quien lo tomó esa vez; si no, quien lo hace siempre

// La próxima vez sin hacer, desde hoy
function _pProx(p) {
  const hoy = _pK(0), libre = f => f >= hoy && !_pHecho(p, f) && !_pSalta(p, f);
  if (p.fecha) return libre(p.fecha) ? p.fecha : '';
  const fechas = p.mes ? [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map(k => _pDesdeHoy(p.mes, k)) : [0, 1, 2, 3, 4, 5, 6, 7].map(_pK).filter(f => _pToca(p, f));
  return fechas.find(libre) || '';
}
const _pLejos = p => _pProx(p) > _pK(6);

// Lo de cada mes no se acumula: si quedó sin hacer, sale una sola vez, la última
function _pAtrasado(p) {
  const f = [0, -1].map(k => _pDesdeHoy(p.mes, k)).find(x => x < _pK(0));
  return f && f >= _pClave(new Date(p.en)) && !_pHecho(p, f) && !_pSalta(p, f) ? f : '';
}

// Al pasar a cada mes, o al corregirle el día: lo hecho, lo saltado y quién lo tomó ese mes pasan al día nuevo,
// y el día que ya pasó no nace atrasado. Lo que ya estaba atrasado sigue atrasado.
// Devuelve lo que hay que escribir y cómo queda
function _pCambiosMes(id, p, mes) {
  const cambios = {}, queda = { ...p, fecha: null, dias: null, mes };
  const antes = p.mes ? [-1, 0, 1, 2, 3].map(k => _pDesdeHoy(p.mes, k)) : p.fecha ? [p.fecha] : [];
  ['hechos', 'saltos', 'encargos'].forEach(n => {
    queda[n] = { ...(p[n] || {}) };
    antes.forEach(f => {
      const nueva = _pMesDe(mes, f), v = (p[n] || {})[f];
      if (!v || nueva === f) return;
      delete queda[n][f];
      queda[n][nueva] = v;
      cambios[`${id}/${n}/${f}`] = null;
      cambios[`${id}/${n}/${nueva}`] = v;
    });
  });
  const debia = p.mes ? _pAtrasado(p) : p.fecha && p.fecha < _pK(0) && !_pHecho(p, p.fecha) ? p.fecha : '';
  const debe  = _pAtrasado(queda);
  if (debe && !(debia && debe.slice(0, 7) >= debia.slice(0, 7))) {
    queda.saltos[debe] = true;
    cambios[`${id}/saltos/${debe}`] = true;
  }
  return { cambios, queda };
}
const _pCada  = dias => 'cada ' + dias.split(',').map(d => PEND_NOMBRE[PEND_SIGLAS.indexOf(d)]).join(', ').replace(/, ([^,]*)$/, ' y $1');
const _pRep   = p => p.mes ? 'cada mes, el ' + p.mes : _pCada(p.dias);
const _pOrden = dias => Object.keys(PEND_CORTO).filter(d => dias.includes(d)).join(',');

// ── LA HORA, SACADA DE LO QUE SE ESCRIBE ──────────────────────────────────────
// Solo si no hay duda de que es una hora. Nunca se guarda una que la persona no haya visto.

const _PEND_MOM = '(?:\\s+de\\s+la\\s+(mañana|tarde|noche))';
const _PEND_RX = [
  new RegExp('(?:\\ba\\s+las?\\s+)?\\b([01]?\\d|2[0-3])(?:[:.]([0-5]\\d))?\\s*([ap])\\.?\\s?m\\b\\.?', 'i'),
  new RegExp('(?:\\ba\\s+las?\\s+)?\\b([01]?\\d|2[0-3]):([0-5]\\d)\\b' + _PEND_MOM + '?', 'i'),
  new RegExp('(?:\\ba\\s+las?\\s+)?\\b([01]?\\d|2[0-3])(\\s+y\\s+media|\\s+y\\s+cuarto)?' + _PEND_MOM, 'i'),
  // «a las 3» cuenta si ahí termina la idea; «a las 2 niñas» no
  /\ba\s+las?\s+([01]?\d|2[0-3])(\s+y\s+media|\s+y\s+cuarto)?(?=\s*(?:$|[,.;)]|(?:de|del|en|con|para|por|al|hoy|mañana|donde|cada)\b))/i
];

// { txt: lo que se leyó, h, m, duda: no decía si a. m. o p. m. } o null
function horaDe(t) {
  const medio = t.match(/\b(?:al?|a\s+el)\s+medio\s?d[ií]a\b/i);
  if (medio) return { txt: medio[0], h: 12, m: 0 };
  for (const rx of _PEND_RX) {
    const x = t.match(rx);
    if (!x) continue;
    const min = x[2] || '', z = (x[3] || '').toLowerCase();
    const m = /media/i.test(min) ? 30 : /cuarto/i.test(min) ? 15 : +min;
    let h = +x[1], duda = false;
    if (h <= 12 && z) {
      h = h % 12 + (['p', 'tarde', 'noche'].includes(z) ? 12 : 0);
      if (z === 'noche' && h === 12) h = 0; // las 12 de la noche
    } else if (h >= 1 && h <= 12 && x[1][0] !== '0') {
      duda = true;
      if (h < 7) h += 12; // de 7 a 11, mañana; de 12 a 6, tarde
    }
    return { txt: x[0], h, m, duda };
  }
  return null;
}

const _pH24 = x => String(x.h).padStart(2, '0') + ':' + String(x.m).padStart(2, '0');
function _pH12(v) {
  const [h, m] = v.split(':').map(Number);
  return `${h % 12 || 12}:${String(m).padStart(2, '0')}\u00a0${h < 12 ? 'a' : 'p'}.\u00a0m.`;
}

// La hora sale del título, porque ya se muestra aparte
function sinHora(t, txt) {
  const q = t.replace(txt, ' ').replace(/\s+/g, ' ').replace(/\s+([,.;)])/g, '$1').replace(/^[\s,.;]+|[\s,;]+$/g, '').trim();
  return q || t;
}

// ── ESTADO Y LECTURA ──────────────────────────────────────────────────────────

let pend = {};
let pendRef = null, pendOff = null;
let pendEstado = 'cargando';  // 'cargando' · 'ok' · 'error'
let pendAviso  = '';          // algo que no se pudo guardar
let pendNuevo  = null;        // el recién guardado, marcado en la lista
let pendLuego = false, pendListo = false; // Más adelante y Ya está, desplegados
let pendOtros = {};           // lo de cada persona, desplegado: { uid: true }
// En qué abre: el teléfono recuerda si el hogar ya anotó algo. Se decide una vez, al abrir; cuando llegan los datos,
// la pantalla no se mueve: la persona puede estar escribiendo un gasto
const _pSemKey  = () => 'semana_' + window.HOGAR.codigoHogar;
const _pRecuerda = () => { try { return !!localStorage.getItem(_pSemKey()); } catch(e) { return false; } };
const _pRecordar = si => { try { if (si) localStorage.setItem(_pSemKey(), '1'); else localStorage.removeItem(_pSemKey()); } catch(e) { /* abre en Gastos */ } };
let pendDia = '';             // el día en que se pintó: si cambia, se repinta
let _pTipo = 'sem', _pMes = 0, _pAbierto = false; // al repetir: 'sem' o 'mes', y el día; el formulario, desplegado
let _pExtra = '', _pDias = [], _pHoraNo = '', _pHoraOtra = ''; // el formulario

// Se escucha todo el tiempo, no solo con Pendientes a la vista: al entrar, la lista ya está
function subPendientes() {
  if (pendRef) pendRef.off('value', pendOff);
  pend = {}; pendEstado = 'cargando'; pendAviso = ''; pendNuevo = null; pendLuego = pendListo = false; pendOtros = {};
  abrirFormPend(false);
  irHoy(_pRecuerda() ? 'p' : 'g');
  conectarPendientes();
}

window.conectarPendientes = function() {
  if (pendRef) pendRef.off('value', pendOff);
  const ref = db.ref(pendKey());
  const falla = e => {
    if (ref !== pendRef || pendEstado === 'ok') return;
    console.error('pendientes:', e);
    pendEstado = 'error';
    pintarPendientes();
  };
  pendRef = ref;
  pendEstado = 'cargando';
  pintarPendientes();
  pendOff = ref.on('value', snap => {
    if (ref !== pendRef) return;
    pend = snap.val() || {};
    pendEstado = 'ok';
    _pRecordar(Object.keys(pend).length > 0);
    pintarPendientes();
  }, falla);
  conLimite(() => ref.once('value')).catch(falla); // on() espera para siempre sin avisar
};

// ── ESCRITURA ─────────────────────────────────────────────────────────────────
// cambios: { 'id/hechos/2027-01-12': valor, … }; null borra. El SDK avisa a la lista al instante, con o sin conexión,
// pero lo que tiene por subir se pierde al cerrar la app: por eso, sin conexión o si tarda, va también a la cola.
// El id lo pone el teléfono, así que subir dos veces lo mismo no lo duplica.

function escribirPend(cambios, alNegar) {
  const op = { type: 'update', path: pendKey(), data: cambios, id: 'p' + Date.now() + Math.random() };
  const aCola = () => oqAdd(op);
  const reloj = navigator.onLine ? setTimeout(aCola, 15000) : aCola();
  pendAviso = '';
  if (navigator.onLine) setSS('wait');
  db.ref(op.path).update(cambios).then(() => {
    clearTimeout(reloj);
    oqQuitar(op.id);
    setSS('ok');
  }, e => {
    // Firebase dijo que no: reintentar no sirve. La lista ya volvió sola a como estaba
    console.error('escribirPend:', e);
    clearTimeout(reloj);
    oqQuitar(op.id);
    setSS('ok');
    pendNegado();
    if (alNegar) alNegar();
  });
}

// También la llama la cola (offline.js), con lo que quedó de una sesión anterior
function pendNegado() {
  pendAviso = 'No se pudo guardar el último cambio.';
  ocultarToast();
  pintarPendientes();
}

// ── CREAR ─────────────────────────────────────────────────────────────────────
// Se abre con «+ ¿Qué hay que hacer?». Hoy y Mañana guardan de una vez; Otro día y Se repite piden el día.

const _pTit = () => document.getElementById('pnTit');

function _pLimpiarForm() {
  _pExtra = ''; _pDias = []; _pTipo = 'sem'; _pMes = 0; _pHoraNo = _pHoraOtra = '';
  errorCampo('pnTit', '');
  pintarFormPend();
}

function _pHoraVista() {
  const x = horaDe(_pTit().value);
  if (!x || x.txt === _pHoraNo) return null;
  if (x.txt === _pHoraOtra) x.h = (x.h + 12) % 24;
  return x;
}

window.pintarHoraPend = function() {
  const x = _pHoraVista();
  document.getElementById('pnHora').innerHTML = !x ? '' : `<div class="pend-hora"><b>🕐 ${_pH12(_pH24(x))}</b>
    ${x.duda ? `<button class="btn btn-texto chico" onclick="otraMitadPend()">Es ${x.h < 12 ? 'p' : 'a'}.\u00a0m.</button>` : ''}
    <button class="quita" aria-label="Quitar la hora" onclick="quitarHoraPend()">✕</button></div>`;
};

window.otraMitadPend = function() {
  const x = horaDe(_pTit().value);
  _pHoraOtra = _pHoraOtra === x.txt ? '' : x.txt;
  pintarHoraPend();
};

window.quitarHoraPend = function() {
  _pHoraNo = horaDe(_pTit().value).txt;
  pintarHoraPend();
};

const _pBotonesDias = (elegidos, fn) => `<div class="segmento pend-dias" role="group" aria-label="Qué días">${Object.keys(PEND_CORTO).map(d =>
  `<button type="button" class="${elegidos.includes(d) ? 'sel' : ''}" aria-pressed="${elegidos.includes(d)}" onclick="${fn}('${d}')">${PEND_CORTO[d]}</button>`).join('')}</div>`;

// Se repite: cada semana, ciertos días, o cada mes, un día. Sirve al anotar y al editar
const _pBotonesRep = (tipo, fn) => `<div class="segmento" role="group" aria-label="Cada cuánto">${[['sem', 'Cada semana'], ['mes', 'Cada mes']].map(([a, t]) =>
  `<button type="button" class="${a === tipo ? 'sel' : ''}" aria-pressed="${a === tipo}" onclick="${fn}('${a}')">${t}</button>`).join('')}</div>`;
const _pElegirMes = (dia, id, fn) => `<select id="${id}" class="modal-text-input" aria-label="Qué día del mes" onchange="${fn}(+this.value)"><option value="0">Elige el día</option>${Array.from({ length: 31 }, (_, i) =>
  `<option value="${i + 1}"${i + 1 === dia ? ' selected' : ''}>El ${i + 1}</option>`).join('')}</select>`;
const _pDiceMes  = dia  => !dia ? 'Elige qué día del mes.' : `Queda cada mes, el ${dia}.` + (dia > 28 ? ' Si el mes no lo tiene, el último día.' : '');
const _pDiceDias = dias => dias.length ? 'Queda ' + _pCada(_pOrden(dias)) + '.' : 'Elige uno o varios días.';
window.tipoPend = t => { _pTipo = t; pintarFormPend(); };
window.mesPend  = n => { _pMes = n; pintarFormPend(); };

// Plegado, la semana queda arriba. Cerrarlo borra lo escrito
window.abrirFormPend = function(si) {
  _pAbierto = si;
  if (!si) { _pTit().value = ''; _pLimpiarForm(); }
  pintarPendientes();
  pintarAyuda();
  if (si) _pTit().focus();
};

function pintarFormPend() {
  pintarHoraPend();
  [['pnOtro', 'dia'], ['pnSemanal', 'sem']].forEach(([id, x]) => {
    const b = document.getElementById(id);
    b.classList.toggle('sel', _pExtra === x);
    b.setAttribute('aria-expanded', _pExtra === x);
  });
  const mes = _pTipo === 'mes';
  document.getElementById('pnExtra').innerHTML = _pExtra === 'dia'
    ? `<div class="pend-otra"><input type="date" id="pnFecha" class="modal-text-input" aria-label="Qué día" min="${_pK(0)}" value="${_pK(2)}">
        <button class="btn btn-primario" onclick="crearPendDia()">Guardar</button></div>`
    : _pExtra === 'sem'
    ? _pBotonesRep(_pTipo, 'tipoPend') + (mes ? _pElegirMes(_pMes, 'pnMes', 'mesPend') : _pBotonesDias(_pDias, 'diaPend'))
      + `<button class="btn btn-primario ancho" onclick="crearPendRepite()"${(mes ? _pMes : _pDias.length) ? '' : ' disabled'}>Guardar</button>` : '';
  document.getElementById('pnAyuda').textContent = _pExtra === 'sem' ? (mes ? _pDiceMes(_pMes) : _pDiceDias(_pDias))
    : _pExtra ? 'Elige el día y guarda.' : 'Al tocar Hoy o Mañana, queda guardado.';
}

const _pHayTexto = () => !hayErrores([['pnTit', !_pTit().value.trim() && 'Escribe qué hay que hacer.']]);

window.masPend = function(x) {
  if (!_pHayTexto()) return;
  _pExtra = _pExtra === x ? '' : x;
  pintarFormPend();
};

window.diaPend = function(d) {
  _pDias = _pDias.includes(d) ? _pDias.filter(x => x !== d) : [..._pDias, d];
  pintarFormPend();
};

window.crearPend = n => _pCrear({ fecha: _pK(n) });
window.crearPendDia = function() {
  const f = document.getElementById('pnFecha').value;
  if (!hayErrores([['pnFecha', !f && 'Elige qué día es.']])) _pCrear({ fecha: f });
};
window.crearPendRepite = () => _pCrear(_pTipo === 'mes' ? { mes: _pMes } : { dias: _pOrden(_pDias) });

function _pCrear(cuando) {
  if (!_pHayTexto()) return;
  const escrito = _pTit().value, t = escrito.trim(), hora = _pHoraVista();
  const id = db.ref(pendKey()).push().key;
  const p  = { titulo: hora ? sinHora(t, hora.txt) : t, por: miUid(), en: Date.now(), ...cuando };
  if (hora) p.hora = _pH24(hora);
  const devolver = () => { if (!_pTit().value) { _pTit().value = escrito; pintarHoraPend(); } }; // sin pisar lo que ya se esté escribiendo

  _pTit().value = '';
  _pLimpiarForm();
  _pMostrar(id, p);
  toast(navigator.onLine ? `✓ Guardado ${p.dias || p.mes ? _pRep(p) : 'para ' + _pCuando(p.fecha).split(' de ')[0]}${hora ? ', ' + _pH12(p.hora) : ''}` : '✓ Guardado en este teléfono',
    () => { escribirPend({ [id]: null }); devolver(); });
  escribirPend({ [id]: p }, devolver);
  abrirFormPend(false);
  _pIrAlNuevo();
}

// Lo recién guardado siempre queda a la vista
function _pMostrar(id, p) {
  pendNuevo = id;
  if (_pLejos(p)) { pendLuego = true; return; }
  const f = _pProx(p), q = f && _pVarios() ? _pEnc(p, f) : '';
  if (q && q !== miUid()) pendOtros[q] = true;
}
function _pIrAlNuevo() {
  pintarPendientes();
  const fila = document.querySelector('.pend-fila.marcada');
  if (fila) fila.scrollIntoView({ block: 'nearest' });
}

// ── LA LISTA ──────────────────────────────────────────────────────────────────

const _pPorHora = (a, b) => (a.p.hora || '99').localeCompare(b.p.hora || '99');

function gruposPend() {
  const g = { antes: [], semana: [], luego: [], hechos: [], otros: {} };
  const hoy = _pK(0), yo = miUid(), varios = _pVarios(), desde = Date.now() - PEND_DIAS_HECHOS * 864e5;
  // Lo que tomó otra persona sale de la semana de uno: queda plegado en una línea
  const poner = (lista, x) => {
    const quien = varios ? _pEnc(x.p, x.f) : '';
    if (quien && quien !== yo) (g.otros[quien] = g.otros[quien] || []).push(x); else lista.push(x);
  };
  Object.entries(pend).forEach(([id, p]) => {
    if (!p.fecha && !p.dias && !p.mes) return;
    const debe = p.mes ? _pAtrasado(p) : p.fecha && p.fecha < hoy && !_pHecho(p, p.fecha) ? p.fecha : '';
    if (debe) poner(g.antes, { id, p, f: debe });
    for (let n = 0; n < 7; n++) {
      const f = _pK(n);
      if (_pToca(p, f) && !_pHecho(p, f)) poner(g.semana, { id, p, f });
    }
    if (_pLejos(p)) g.luego.push({ id, p, f: _pProx(p) });
    Object.entries(p.hechos || {}).forEach(([f, h]) => { if (h.en > desde) g.hechos.push({ id, p, f, h }); });
  });
  const porFecha = (a, b) => a.f.localeCompare(b.f) || _pPorHora(a, b);
  [g.antes, g.semana, g.luego, ...Object.values(g.otros)].forEach(l => l.sort(porFecha));
  g.hechos.sort((a, b) => b.h.en - a.h.en);
  return g;
}

const _pQuien = uid => nombreMiembro(uid) || 'otra persona';
const _pSomos = () => Object.keys((window.HOGAR && window.HOGAR.miembros) || {}).length;
// Con una sola persona en el hogar no hay a quién decirle quién se encarga
const _pVarios = () => !esHogarSolo() && _pSomos() > 1;

function _pFila({ id, p, f, h }, ultima) {
  const s = [], varios = _pVarios(), yo = miUid();
  if (h) s.push(!varios ? 'Hecho' : h.por === yo ? 'Lo hiciste tú' : 'Lo hizo ' + escHtml(_pQuien(h.por)));
  else {
    if (f < _pK(0)) s.push('era para ' + (_pFalta(f) === -1 ? 'ayer' : 'el ' + (f.slice(0, 7) === _pK(0).slice(0, 7) ? _pLargo(f).split(' de ')[0] : _pLargo(f))));
    if (p.hora) s.push(_pH12(p.hora));
    if (p.dias) s.push(_pCada(p.dias));
    if (p.mes) s.push('cada mes');
  }
  const quien = !h && varios ? _pEnc(p, f) : '';
  if (quien && f > _pK(6)) s.push(quien === yo ? 'te encargas tú' : 'se encarga ' + escHtml(_pQuien(quien)));
  const libre = !h && varios && !quien, sub = s.join(' · '), tit = escHtml(p.titulo);
  return `<div class="pend-fila${h ? ' hecho' : ''}${ultima ? ' ultima' : ''}${id === pendNuevo && !h ? ' marcada' : ''}">
    <button class="pend-check${h ? ' on' : ''}" aria-label="${h ? 'Volver a dejar pendiente' : 'Marcar como hecho'}: ${tit}" onclick="marcarPend('${id}','${f}')"><span>${h ? '✓' : ''}</span></button>
    <button class="pend-info" onclick="editarPend('${id}','${f}')"><span><span class="pend-tit">${tit}</span>${sub ? `<span class="pend-sub">${_pMayus(sub)}</span>` : ''}</span></button>
    ${libre ? `<button class="btn btn-texto chico" aria-label="Me encargo: ${tit}" onclick="encargarPend('${id}','${f}')">Me encargo</button>` : quien === yo && f <= _pK(6) ? '<span class="pend-tuyo">Tuyo</span>' : ''}
  </div>`;
}

const _pFilas  = xs => xs.map((x, i) => _pFila(x, i === xs.length - 1)).join('');
const _pMayus  = t => t[0].toUpperCase() + t.slice(1);
const _pTitDia = f => { const n = _pFalta(f); return n === 0 ? 'Hoy' : n === 1 ? 'Mañana' : _pMayus(n > 1 && n < 7 ? _pLargo(f).split(' de ')[0] : _pLargo(f)); };
const _pBloque = (tit, xs, cl) => xs.length ? `<p class="etiqueta-seccion pend-dia${cl ? ' ' + cl : ''}">${tit}</p>` + _pFilas(xs) : '';

function pintarPendientes() {
  pendDia = _pK(0);
  const g = gruposPend(), solo = esHogarSolo();
  document.getElementById('pnForm').classList.toggle('oculto', pendEstado === 'error' || !_pAbierto);
  document.getElementById('pnMas').classList.toggle('oculto', pendEstado === 'error' || _pAbierto);
  const el = document.getElementById('pnLista'), aparte = document.getElementById('pnAparte');
  aparte.classList.add('oculto');
  if (pendEstado === 'error') {
    el.innerHTML = `<div class="aviso alerta" role="alert"><span>No pudimos traer los pendientes. Revisa tu conexión.</span>
      <div class="aviso-botones"><button class="btn btn-primario chico" onclick="conectarPendientes()">Reintentar</button></div></div>`;
    return;
  }
  const aviso = pendAviso ? avisoError(pendAviso, 'Míralo en la lista e intenta de nuevo.') : '';
  if (pendEstado === 'cargando') { el.innerHTML = aviso + '<p class="pend-nada">Cargando...</p>'; return; }

  const porDia  = xs => [...new Set(xs.map(x => x.f))].map(f => _pBloque(_pTitDia(f), xs.filter(x => x.f === f))).join('');
  const plegado = (cual, tit, xs, abierto, cuerpo) => xs.length ? `<button class="pend-mas" aria-expanded="${!!abierto}" onclick="alternarPend('${cual}')"><span>${tit}</span><span class="chevron${abierto ? '' : ' cerrado'}"></span></button>${abierto ? cuerpo(xs) : ''}` : '';
  const vacio = !Object.keys(pend).length
    ? ['Aquí ves lo que viene en la semana.', solo ? 'Anota lo que tienes que hacer y los pagos de cada mes.' : 'Anoten lo que hay que hacer y los pagos de cada mes.']
    : ['Semana tranquila.', solo ? 'No tienes nada para los próximos 7 días.' : 'No hay nada para ti en los próximos 7 días.'];
  el.innerHTML = aviso + '<h2 class="pend-semana">🗓️ Tu semana</h2>'
    + _pBloque(solo ? 'Te quedó pendiente' : 'Quedó pendiente', g.antes, 'antes')
    + porDia(g.semana)
    + (g.semana.length || g.antes.length ? '' : `<div class="dia-vacio"><b>${vacio[0]}</b><br>${vacio[1]}</div>`);
  // Lo que no es de esta semana de uno va en su propia caja, más callada
  aparte.innerHTML = Object.entries(g.otros).map(([u, xs]) => plegado('o-' + u, `${escHtml(_pQuien(u))} se encarga de ${xs.length} ${xs.length === 1 ? 'cosa' : 'cosas'}`, xs, pendOtros[u], porDia)).join('')
    + plegado('luego', 'Más adelante · ' + g.luego.length, g.luego, pendLuego, porDia)
    + plegado('listo', 'Ya está · ' + g.hechos.length, g.hechos, pendListo, _pFilas);
  aparte.classList.toggle('oculto', !aparte.innerHTML);
}

// cual: 'luego', 'listo' o 'o-' y el uid de quien se encarga
window.alternarPend = function(cual) {
  if (cual === 'luego') pendLuego = !pendLuego;
  else if (cual === 'listo') pendListo = !pendListo;
  else { const u = cual.slice(2); pendOtros[u] = !pendOtros[u]; }
  pintarPendientes();
};

// La app se queda abierta de un día para otro: al volver, Hoy tiene que ser hoy
document.addEventListener('visibilitychange', () => {
  if (!document.hidden && pendRef && pendDia !== _pK(0)) { pintarFormPend(); pintarPendientes(); }
});

window.marcarPend = function(id, f) {
  const p = pend[id];
  if (!p) return;
  const ruta = `${id}/hechos/${f}`;
  if (_pHecho(p, f)) { escribirPend({ [ruta]: null }); return; }
  toast('✓ Hecho', () => escribirPend({ [ruta]: null }));
  escribirPend({ [ruta]: { por: miUid(), en: Date.now() } });
};

// En algo que se repite, primero pregunta si es solo esta vez o siempre
let _pEncargo = null; // { id, f }

window.encargarPend = function(id, f) {
  const p = pend[id];
  if (!p) return;
  if (p.fecha) { _pTomar(id, f); return; }
  _pEncargo = { id, f };
  document.getElementById('encQue').innerHTML = `<b>${escHtml(p.titulo)}</b><br>${_pMayus(_pRep(p))}`;
  ocultarToast();
  document.getElementById('encModal').classList.remove('oculto');
};

window.cerrarEncargo = function() {
  document.getElementById('encModal').classList.add('oculto');
  _pEncargo = null;
};

window.tomarPend = function(siempre) {
  const { id, f } = _pEncargo;
  cerrarEncargo();
  _pTomar(id, f, siempre);
};

function _pTomar(id, f, siempre) {
  const ruta = siempre ? `${id}/siempre` : `${id}/encargos/${f}`;
  toast(siempre ? '✓ Te encargas tú siempre' : '✓ Te encargas tú', () => escribirPend({ [ruta]: null }));
  escribirPend({ [ruta]: miUid() });
}

// ── EDITAR ────────────────────────────────────────────────────────────────────

let _pEd = null; // { id, f: la fecha de la fila que se tocó, p, modo: h · m · o · s, fecha, dias }

window.editarPend = function(id, f) {
  const p = pend[id];
  if (!p) return;
  const modo = p.dias || p.mes ? 's' : p.fecha === _pK(0) ? 'h' : p.fecha === _pK(1) ? 'm' : 'o';
  _pEd = { id, f, p, modo, fecha: p.fecha || '', dias: p.dias ? p.dias.split(',') : [], tipo: p.mes ? 'mes' : 'sem', mes: p.mes || 0 };
  document.getElementById('peTit').value  = p.titulo;
  document.getElementById('peHora').value = p.hora || '';
  document.getElementById('peAnoto').textContent = !_pVarios() ? '' : 'Lo ' + (p.por === miUid() ? 'anotaste tú' : 'anotó ' + _pQuien(p.por));
  document.getElementById('peSoltar').classList.toggle('oculto', !(_pVarios() && !_pHecho(p, f) && _pEnc(p, f) === miUid()));
  document.getElementById('peSoltar').textContent = p.siempre === miUid() ? 'Ya no me encargo siempre' : 'Ya no me encargo';
  document.getElementById('peSaltar').classList.toggle('oculto', !p.mes || !!_pHecho(p, f));
  document.getElementById('peSaltar').textContent = _pMayus(_pEseMes(f)) + ' no toca';
  ['peTit', 'peCuando'].forEach(c => errorCampo(c, ''));
  avisoVentana('pendModal', '');
  _pPintarCuando();
  ocultarToast(); // con Deshacer dura 6 s y tapaba Guardar
  document.getElementById('pendModal').classList.remove('oculto');
};

window.cerrarPend = function() {
  document.getElementById('pendModal').classList.add('oculto');
  _pEd = null;
};

function _pPintarCuando() {
  const { modo, fecha, dias, tipo, mes } = _pEd;
  document.getElementById('peCuando').innerHTML = [['h','Hoy'], ['m','Mañana'], ['o','Otro día'], ['s','Se repite']].map(([a, t]) =>
    `<button type="button" class="${a === modo ? 'sel' : ''}" aria-pressed="${a === modo}" onclick="cuandoPend('${a}')">${t}</button>`).join('');
  document.getElementById('peExtra').innerHTML = modo === 'o' ? `<input type="date" id="peFecha" class="modal-text-input" aria-label="Qué día" value="${fecha}" onchange="fechaPend(this.value)">`
    : modo === 's' ? _pBotonesRep(tipo, 'tipoEditPend') + (tipo === 'mes' ? _pElegirMes(mes, 'peMes', 'mesEditPend') : _pBotonesDias(dias, 'diaEditPend')) : '';
  document.getElementById('peQueda').textContent = modo === 's' ? (tipo === 'mes' ? _pDiceMes(mes) : _pDiceDias(dias))
    : fecha ? 'Queda para ' + (_pFalta(fecha) === 0 ? 'hoy, ' : _pFalta(fecha) === 1 ? 'mañana, ' : 'el ') + _pLargo(fecha) : '';
}

function _pCambiarCuando(x) {
  Object.assign(_pEd, x);
  errorCampo('peCuando', '');
  _pPintarCuando();
}
window.cuandoPend  = m => _pCambiarCuando({ modo: m, fecha: m === 'h' ? _pK(0) : m === 'm' ? _pK(1) : m === 'o' ? '' : _pEd.fecha });
window.fechaPend   = v => _pCambiarCuando({ fecha: v });
window.diaEditPend = d => _pCambiarCuando({ dias: _pEd.dias.includes(d) ? _pEd.dias.filter(x => x !== d) : [..._pEd.dias, d] });

window.tipoEditPend = t => _pCambiarCuando({ tipo: t });
window.mesEditPend  = n => _pCambiarCuando({ mes: n });
// «este mes», o «en enero» si la fila es de otro mes
const _pEseMes = f => f.slice(0, 7) === _pK(0).slice(0, 7) ? 'este mes' : 'en ' + MONTHS[+f.slice(5, 7) - 1].toLowerCase();

window.saltarPend = function() {
  const ruta = `${_pEd.id}/saltos/${_pEd.f}`, cual = _pMayus(_pEseMes(_pEd.f));
  cerrarPend();
  toast(`✓ ${cual} no. Vuelve el próximo`, () => escribirPend({ [ruta]: null }));
  escribirPend({ [ruta]: true });
};
window.guardarPend = function() {
  const { id, p, modo, fecha, dias, tipo, mes } = _pEd, t = document.getElementById('peTit').value.trim();
  if (hayErrores([
    ['peTit', !t && 'Escribe qué hay que hacer.'],
    ['peCuando', modo === 's' ? (tipo === 'mes' ? !mes && 'Elige qué día del mes.' : !dias.length && 'Elige qué días se repite.') : !fecha && 'Elige qué día es.']
  ])) return;
  const nuevo = { titulo: t, hora: document.getElementById('peHora').value || null,
    fecha: modo === 's' ? null : fecha, dias: modo === 's' && tipo === 'sem' ? _pOrden(dias) : null, mes: modo === 's' && tipo === 'mes' ? mes : null };
  // Campo por campo: no pisa lo que la otra persona marque mientras tanto
  const cambios = {};
  Object.keys(nuevo).forEach(c => { cambios[`${id}/${c}`] = nuevo[c]; });
  const alMes = nuevo.mes && nuevo.mes !== p.mes ? _pCambiosMes(id, p, nuevo.mes) : null;
  if (alMes) Object.assign(cambios, alMes.cambios);
  if (nuevo.dias && p.saltos) cambios[`${id}/saltos`] = null; // saltarse un mes solo existe en lo de cada mes
  // Lo de siempre solo existe en lo que se repite; al dejar de repetirse, quien lo tenía sigue con esa fecha
  if (nuevo.fecha && p.saltos) cambios[`${id}/saltos`] = null;
  if (nuevo.fecha && p.siempre) { cambios[`${id}/siempre`] = null; cambios[`${id}/encargos/${nuevo.fecha}`] = p.siempre; }
  // Si solo cambió de día, quien se encargaba sigue encargado
  const encargado = p.fecha && nuevo.fecha && p.fecha !== nuevo.fecha && !_pHecho(p, p.fecha) && (p.encargos || {})[p.fecha];
  if (encargado) { cambios[`${id}/encargos/${p.fecha}`] = null; cambios[`${id}/encargos/${nuevo.fecha}`] = encargado; }

  cerrarPend();
  _pMostrar(id, { ...(alMes ? alMes.queda : p), ...nuevo });
  toast(!navigator.onLine ? GUARDADO_SIN_CONEXION : `✓ Guardado${nuevo.dias || nuevo.mes ? ', ' + _pRep(nuevo) : ' para ' + _pCuando(nuevo.fecha)}`);
  escribirPend(cambios);
  _pIrAlNuevo();
};

window.soltarPend = function() {
  const { id, f, p } = _pEd, yo = miUid(), cambios = {};
  if (p.siempre === yo) cambios[`${id}/siempre`] = null;
  if ((p.encargos || {})[f] === yo) cambios[`${id}/encargos/${f}`] = null;
  cerrarPend();
  toast('✓ Queda para quien pueda');
  escribirPend(cambios);
};

// Como los gastos (DA-41, D10): sin confirmar, con Deshacer. Sin conexión no se borra: queda el aviso en la ventana.
window.borrarPend = async function() {
  const { id, p } = _pEd, datos = pend[id] || p;
  const ok = await guardarEnVentana('pendModal', document.getElementById('peBorrar'), 'Borrando…',
    () => db.ref(pendKey() + '/' + id).remove(), 'No se pudo borrar.');
  if (!ok) return;
  if (_pEd && _pEd.id === id) cerrarPend();
  toast('✓ Pendiente borrado', () => escribirPend({ [id]: datos }));
};
