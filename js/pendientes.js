// js/pendientes.js
// Responsabilidad: Pendientes, el segundo módulo de Hoy (DA-48): anotar, tomar, marcar, editar y borrar.
// Depende de: config.js (db), utils.js (MONTHS, escHtml, conLimite), offline.js (cola), firebase-paths.js (pendKey),
//             finanzas.js (miUid, nombreMiembro), daily.js (GUARDADO_SIN_CONEXION),
//             ui.js (toast, setSS, errorCampo, avisoError, guardarEnVentana, esHogarSolo, irHoy)
//
// hogares/{codigo}/pendientes/{id}: titulo, por, en · fecha «2027-01-12» o dias «ma,ju», nunca ambas · hora «19:30»
//   encargos/{fecha}: uid · hechos/{fecha}: { por, en }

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
const _pToca  = (p, f) => p.fecha ? p.fecha === f : String(p.dias).split(',').includes(PEND_SIGLAS[_pFecha(f).getDay()]);
const _pHecho = (p, f) => p.hechos && p.hechos[f];
const _pLejos = p => p.fecha ? p.fecha > _pK(1) : !_pToca(p, _pK(0)) && !_pToca(p, _pK(1));
const _pCada  = dias => 'cada ' + dias.split(',').map(d => PEND_NOMBRE[PEND_SIGLAS.indexOf(d)]).join(', ').replace(/, ([^,]*)$/, ' y $1');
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
let pendDia = '';             // el día en que se pintó: si cambia, se repinta
let _pExtra = '', _pDias = [], _pHoraNo = '', _pHoraOtra = ''; // el formulario

// Se escucha todo el tiempo, no solo con Pendientes a la vista: el número de la sub-pestaña depende de esto
function subPendientes() {
  if (pendRef) pendRef.off('value', pendOff);
  pend = {}; pendEstado = 'cargando'; pendAviso = ''; pendNuevo = null; pendLuego = pendListo = false;
  _pLimpiarForm();
  document.getElementById('pnTit').value = '';
  irHoy('g');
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
// El campo siempre a la vista. Hoy y Mañana guardan de una vez; Otro día y Semanal piden el día.

const _pTit = () => document.getElementById('pnTit');

function _pLimpiarForm() {
  _pExtra = ''; _pDias = []; _pHoraNo = _pHoraOtra = '';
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

function pintarFormPend() {
  pintarHoraPend();
  [['pnOtro', 'dia'], ['pnSemanal', 'sem']].forEach(([id, x]) => {
    const b = document.getElementById(id);
    b.classList.toggle('sel', _pExtra === x);
    b.setAttribute('aria-expanded', _pExtra === x);
  });
  document.getElementById('pnExtra').innerHTML = _pExtra === 'dia'
    ? `<div class="pend-otra"><input type="date" id="pnFecha" class="modal-text-input" aria-label="Qué día" min="${_pK(0)}" value="${_pK(2)}">
        <button class="btn btn-primario" onclick="crearPendDia()">Guardar</button></div>`
    : _pExtra === 'sem'
    ? _pBotonesDias(_pDias, 'diaPend') + `<button class="btn btn-primario ancho" onclick="crearPendSemanal()"${_pDias.length ? '' : ' disabled'}>Guardar</button>` : '';
  document.getElementById('pnAyuda').textContent = _pExtra === 'sem' ? (_pDias.length ? 'Queda ' + _pCada(_pOrden(_pDias)) + '.' : 'Elige uno o varios días.')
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
window.crearPendSemanal = () => _pCrear({ dias: _pOrden(_pDias) });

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
  toast(navigator.onLine ? `✓ Guardado ${p.dias ? _pCada(p.dias) : 'para ' + _pCuando(p.fecha).split(' de ')[0]}${hora ? ', ' + _pH12(p.hora) : ''}` : '✓ Guardado en este teléfono',
    () => { escribirPend({ [id]: null }); devolver(); });
  escribirPend({ [id]: p }, devolver);
  _pIrAlNuevo();
}

// Lo recién guardado siempre queda a la vista
function _pMostrar(id, p) {
  pendNuevo = id;
  if (_pLejos(p)) pendLuego = true;
}
function _pIrAlNuevo() {
  pintarPendientes();
  const fila = document.querySelector('.pend-fila.marcada');
  if (fila) fila.scrollIntoView({ block: 'nearest' });
}

// ── LA LISTA ──────────────────────────────────────────────────────────────────

const _pPorHora = (a, b) => (a.p.hora || '99').localeCompare(b.p.hora || '99');

function gruposPend() {
  const g = { antes: [], hoy: [], man: [], luego: [], hechos: [] };
  const hoy = _pK(0), man = _pK(1), desde = Date.now() - PEND_DIAS_HECHOS * 864e5;
  Object.entries(pend).forEach(([id, p]) => {
    if (!p.fecha && !p.dias) return;
    if (p.fecha && p.fecha < hoy && !_pHecho(p, p.fecha)) g.antes.push({ id, p, f: p.fecha });
    if (_pToca(p, hoy) && !_pHecho(p, hoy)) g.hoy.push({ id, p, f: hoy });
    if (_pToca(p, man) && !_pHecho(p, man)) g.man.push({ id, p, f: man });
    if (_pLejos(p)) {
      let n = 2;
      while (!p.fecha && n < 8 && !_pToca(p, _pK(n))) n++;
      const f = p.fecha || _pK(n);
      if (!_pHecho(p, f)) g.luego.push({ id, p, f });
    }
    Object.entries(p.hechos || {}).forEach(([f, h]) => { if (h.en > desde) g.hechos.push({ id, p, f, h }); });
  });
  const porFecha = (a, b) => a.f.localeCompare(b.f) || _pPorHora(a, b);
  g.hoy.sort(_pPorHora); g.man.sort(_pPorHora);
  g.antes.sort(porFecha); g.luego.sort(porFecha);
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
  }
  const quien = !h && varios ? (p.encargos || {})[f] : '';
  if (quien) s.push(quien === yo ? 'te encargas tú' : 'se encarga ' + escHtml(_pQuien(quien)));
  const libre = !h && varios && !quien, sub = s.join(' · '), tit = escHtml(p.titulo);
  return `<div class="pend-fila${h ? ' hecho' : ''}${ultima ? ' ultima' : ''}${id === pendNuevo && !h ? ' marcada' : ''}">
    <button class="pend-check${h ? ' on' : ''}" aria-label="${h ? 'Volver a dejar pendiente' : 'Marcar como hecho'}: ${tit}" onclick="marcarPend('${id}','${f}')"><span>${h ? '✓' : ''}</span></button>
    <button class="pend-info" onclick="editarPend('${id}','${f}')"><span><span class="pend-tit">${tit}</span>${sub ? `<span class="pend-sub">${sub[0].toUpperCase() + sub.slice(1)}</span>` : ''}</span></button>
    ${libre ? `<button class="btn btn-texto chico" aria-label="Me encargo: ${tit}" onclick="encargarPend('${id}','${f}')">Me encargo</button>` : ''}
  </div>`;
}

const _pFilas  = xs => xs.map((x, i) => _pFila(x, i === xs.length - 1)).join('');
const _pBloque = (tit, xs, cl) => xs.length ? `<p class="etiqueta-seccion pend-dia${cl ? ' ' + cl : ''}">${tit}</p>` + _pFilas(xs) : '';

function pintarPendientes() {
  pendDia = _pK(0);
  const g = gruposPend(), n = g.antes.length + g.hoy.length, solo = esHogarSolo();
  // El número es lo de hoy y lo atrasado: así se ve sin entrar
  document.getElementById('hoyt-n').textContent = 'Pendientes' + (n ? ' · ' + n : '');
  document.getElementById('pnForm').classList.toggle('oculto', pendEstado === 'error');
  const el = document.getElementById('pnLista');
  if (pendEstado === 'error') {
    el.innerHTML = `<div class="aviso alerta" role="alert"><span>No pudimos traer los pendientes. Revisa tu conexión.</span>
      <div class="aviso-botones"><button class="btn btn-primario chico" onclick="conectarPendientes()">Reintentar</button></div></div>`;
    return;
  }
  const aviso = pendAviso ? avisoError(pendAviso, 'Míralo en la lista e intenta de nuevo.') : '';
  if (pendEstado === 'cargando') { el.innerHTML = aviso + '<p class="pend-nada">Cargando...</p>'; return; }

  const cerca = _pBloque(solo ? 'Te quedó pendiente' : 'Les quedó pendiente', g.antes, 'antes') + _pBloque('Hoy', g.hoy) + _pBloque('Mañana', g.man);
  const nada  = Object.keys(pend).length ? 'Nada para hoy ni para mañana 🎉'
    : solo ? 'Lo que anotes aquí deja de estar solo en tu cabeza.'
    : `Lo que anoten aquí lo ven ${_pSomos() > 2 ? 'todos' : 'los dos'}, y nadie tiene que acordarse solo.`;
  const porDia = [...new Set(g.luego.map(x => x.f))].map(f => _pBloque(_pLargo(f), g.luego.filter(x => x.f === f))).join('');
  const plegado = (cual, tit, xs, abierto, cuerpo) => xs.length ? `<button class="pend-mas" aria-expanded="${abierto}" onclick="alternarPend('${cual}')"><span>${tit} · ${xs.length}</span><span class="chevron${abierto ? '' : ' cerrado'}"></span></button>${abierto ? cuerpo : ''}` : '';
  el.innerHTML = aviso + (cerca || `<div class="seccion-cab"><span class="etiqueta-seccion">Pendientes</span><span class="seccion-cifra">0</span></div><div class="dia-vacio">${nada}</div>`)
    + plegado('luego', 'Más adelante', g.luego, pendLuego, porDia)
    + plegado('listo', 'Ya está', g.hechos, pendListo, _pFilas(g.hechos));
}

window.alternarPend = function(cual) {
  if (cual === 'luego') pendLuego = !pendLuego; else pendListo = !pendListo;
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

window.encargarPend = function(id, f) {
  const ruta = `${id}/encargos/${f}`;
  toast('✓ Te encargas tú', () => escribirPend({ [ruta]: null }));
  escribirPend({ [ruta]: miUid() });
};

// ── EDITAR ────────────────────────────────────────────────────────────────────

let _pEd = null; // { id, f: la fecha de la fila que se tocó, p, modo: h · m · o · s, fecha, dias }

window.editarPend = function(id, f) {
  const p = pend[id];
  if (!p) return;
  const modo = p.dias ? 's' : p.fecha === _pK(0) ? 'h' : p.fecha === _pK(1) ? 'm' : 'o';
  _pEd = { id, f, p, modo, fecha: p.fecha || '', dias: p.dias ? p.dias.split(',') : [] };
  document.getElementById('peTit').value  = p.titulo;
  document.getElementById('peHora').value = p.hora || '';
  document.getElementById('peAnoto').textContent = !_pVarios() ? '' : 'Lo ' + (p.por === miUid() ? 'anotaste tú' : 'anotó ' + _pQuien(p.por));
  document.getElementById('peSoltar').classList.toggle('oculto', !(_pVarios() && !_pHecho(p, f) && (p.encargos || {})[f] === miUid()));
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
  const { modo, fecha, dias } = _pEd;
  document.getElementById('peCuando').innerHTML = [['h','Hoy'], ['m','Mañana'], ['o','Otro día'], ['s','Semanal']].map(([a, t]) =>
    `<button type="button" class="${a === modo ? 'sel' : ''}" aria-pressed="${a === modo}" onclick="cuandoPend('${a}')">${t}</button>`).join('');
  document.getElementById('peExtra').innerHTML = modo === 'o' ? `<input type="date" id="peFecha" class="modal-text-input" aria-label="Qué día" value="${fecha}" onchange="fechaPend(this.value)">`
    : modo === 's' ? _pBotonesDias(dias, 'diaEditPend') : '';
  document.getElementById('peQueda').textContent = modo === 's' ? (dias.length ? 'Queda ' + _pCada(_pOrden(dias)) : 'Elige uno o varios días.')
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

window.guardarPend = function() {
  const { id, p, modo, fecha, dias } = _pEd, t = document.getElementById('peTit').value.trim();
  if (hayErrores([
    ['peTit', !t && 'Escribe qué hay que hacer.'],
    ['peCuando', modo === 's' ? !dias.length && 'Elige qué días se repite.' : !fecha && 'Elige qué día es.']
  ])) return;
  const nuevo = { titulo: t, hora: document.getElementById('peHora').value || null,
    fecha: modo === 's' ? null : fecha, dias: modo === 's' ? _pOrden(dias) : null };
  // Campo por campo: no pisa lo que la otra persona marque mientras tanto
  const cambios = {};
  Object.keys(nuevo).forEach(c => { cambios[`${id}/${c}`] = nuevo[c]; });
  // Si solo cambió de día, quien se encargaba sigue encargado
  const encargado = p.fecha && nuevo.fecha && p.fecha !== nuevo.fecha && !_pHecho(p, p.fecha) && (p.encargos || {})[p.fecha];
  if (encargado) { cambios[`${id}/encargos/${p.fecha}`] = null; cambios[`${id}/encargos/${nuevo.fecha}`] = encargado; }

  cerrarPend();
  _pMostrar(id, nuevo);
  toast(!navigator.onLine ? GUARDADO_SIN_CONEXION : `✓ Guardado${nuevo.dias ? ', ' + _pCada(nuevo.dias) : ' para ' + _pCuando(nuevo.fecha)}`);
  escribirPend(cambios);
  _pIrAlNuevo();
};

window.soltarPend = function() {
  const ruta = `${_pEd.id}/encargos/${_pEd.f}`;
  cerrarPend();
  toast('✓ Queda para quien pueda');
  escribirPend({ [ruta]: null });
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
