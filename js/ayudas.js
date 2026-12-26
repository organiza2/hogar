// js/ayudas.js
// Responsabilidad: las ayudas de la primera vez (DA-53): un globo por pantalla, que dice para qué sirve y qué tocar.
// Depende de: finanzas.js (miUid, nombreMiembro), utils.js (fmt, escHtml), analisis.js (HORMIGA_UMBRAL), metas.js (metas),
//             ui.js (esHogarSolo, curTab, cfgAbierta, go, irHoy, cerrarConfig, toast)
// La llaman go, irHoy, goAn y abrir o cerrar Configuración (ui.js).
//
// No bloquea: la app se usa igual con el globo puesto. Las vistas se guardan en el teléfono, por persona.

let _ayMemoria = {}; // por si el teléfono no deja guardar: al menos no vuelve hasta reabrir

const _ayTx    = (uno, varios) => esHogarSolo() ? uno : varios;
const _ayClave = () => `ayudas_${window.HOGAR.codigoHogar}_${miUid()}`;
function _ayVistas() {
  try { return { ..._ayMemoria, ...JSON.parse(localStorage.getItem(_ayClave()) || '{}') }; } catch(e) { return _ayMemoria; }
}
// Según haya otra persona, varias o ninguna
function _ayQuienes(una, varias, nadie) {
  const otros = Object.keys(window.HOGAR.miembros || {}).filter(u => u !== miUid());
  return otros.length > 1 ? varias : otros.length ? una(escHtml(nombreMiembro(otros[0]) || 'La otra persona')) : nadie;
}

// globo: debajo de qué va · flecha: hacia dónde señala, en % del ancho · si: solo sale cuando se cumple
const AYUDAS = {
  g: { globo: '#hoy-g .seccion', tit: () => 'Anota aquí cada gasto', txt: () => `Escribe cuánto fue, elige la categoría y toca <b>Registrar</b>.${_ayQuienes(o => ` ${o} también lo verá en su celular.`, ' Los demás también lo verán en su celular.', '')}` },
  p: { globo: () => _pAbierto ? '#pnForm' : '#pnMas', tit: () => 'Apunta lo que hay que hacer', txt: () => `Toca <b>+&nbsp;¿Qué hay que hacer?</b>, escribe qué es y para cuándo. Si tiene hora, ponla también: <b>cita médica 3&nbsp;pm</b>.${_ayTx('', ' Quien lo vaya a hacer toca <b>Me&nbsp;encargo</b>.')}` },
  t: { globo: () => Object.keys(metas).length ? '#pd .subpestanas' : '#hoy-t', tit: () => 'Ahorrar para algo o salir de una deuda', txt: () => `Toca <b>Nueva meta</b> y escribe cuánto y para cuándo. La app ${_ayTx('te', 'les')} dice cuánto poner cada mes.` },
  m: { globo: '#rReto', si: () => !!(window.HOGAR.meta || {}).reto, tit: () => _ayTx('Cómo va tu reto', 'Cómo va su reto'), txt: () => `Arriba dice qué hacer ahora para cumplirlo. Con mirarlo una vez por semana basta.` },
  sem: { globo: '#px .subpestanas', flecha: 12, tit: () => 'En qué se va la plata', txt: () => `Compara lo que ${_ayTx('gastaste', 'gastaron')} con lo que ${_ayTx('planeaste', 'planearon')} en cada categoría. En rojo está lo que ya se pasó.` },
  ten: { globo: '#px .subpestanas', flecha: 37, tit: () => _ayTx('¿Gastas más o menos que antes?', '¿Gastan más o menos que antes?'), txt: () => `Muestra cuánto ${_ayTx('gastaste', 'gastaron')} en cada uno de los últimos seis meses. En rojo están los meses en que salió más de lo que entró.` },
  hor: { globo: '#px .subpestanas', flecha: 63, tit: () => 'Los gastos pequeños, sumados', txt: () => `Junta los de menos de ${fmt(HORMIGA_UMBRAL)}, como el café o el parqueadero. Uno solo no se nota; todos juntos, sí.` },
  who: { globo: '#px .subpestanas', flecha: 88, tit: () => _ayTx('Lo que has anotado', 'Qué parte pagó cada uno'), txt: () => _ayTx('Muestra tus gastos del mes, por categoría.', 'Sale de lo que cada uno anota en Inicio. No es para cobrarse: es para ver si van parejos con lo que le entra a cada uno.') },
  c: { globo: '#cfg-sec-hogar', tit: () => _ayTx('Tu presupuesto y tus datos', 'El presupuesto y los datos del hogar'), txt: () => `Aquí se cambia lo que entra, el ahorro y cuánto ${_ayTx('planeas', 'planean')} gastar.${esHogarSolo() ? '' : _ayQuienes(() => ' Lo que cambies lo ven los dos.', ' Lo que cambies lo ven todos.', ' Con el código de <b>Mi hogar</b> se une la otra persona.')}` }
};

function _ayDonde() {
  const activa = (xs, pref, clase, tiene) => xs.find(x => document.getElementById(pref + x).classList.contains(clase) === tiene);
  if (cfgAbierta) return 'c';
  if (curTab === 'x') return activa(['sem', 'ten', 'hor', 'who'], 'an-', 'on', true);
  return curTab === 'd' ? activa(['g', 'p', 't'], 'hoy-', 'oculto', false) : curTab;
}

function pintarAyuda() {
  const antes = document.getElementById('ayudaGlobo');
  if (antes) antes.remove();
  const k = _ayDonde(), a = AYUDAS[k];
  if (!a || _ayVistas()[k] || (a.si && !a.si())) return;
  const donde = typeof a.globo === 'function' ? a.globo() : a.globo;
  const el = document.createElement('div');
  el.id = 'ayudaGlobo';
  el.className = 'globo';
  el.style.setProperty('--flecha', (a.flecha || (donde === '#pd .subpestanas' ? 84 : 50)) + '%');
  el.innerHTML = `<div class="globo-caja" role="note"><b class="globo-tit">${a.tit()}</b><p>${a.txt()}</p>
    <button class="btn btn-texto" onclick="ayudaVista('${k}')">Entendido</button></div>`;
  document.querySelector(donde).insertAdjacentElement('afterend', el);
}

window.ayudaVista = function(k) {
  _ayMemoria[k] = 1;
  try { localStorage.setItem(_ayClave(), JSON.stringify(_ayVistas())); } catch(e) { /* queda en memoria */ }
  pintarAyuda();
};

window.verAyudas = function() {
  _ayMemoria = {};
  try { localStorage.removeItem(_ayClave()); } catch(e) { /* no había nada guardado */ }
  cerrarConfig();
  go('d');
  irHoy('g');
  toast('✓ Las ayudas vuelven a salir');
};

// Quien ya usó la pantalla ya entendió: el globo se va solo, salvo que el formulario marque un error
document.addEventListener('click', ev => {
  if (!document.getElementById('ayudaGlobo')) return;
  const de = { g: '.daily-form', p: '#pnForm', t: '#hoy-t' };
  const k = Object.keys(de).find(x => ev.target.closest(`${de[x]} .btn`) && !ev.target.closest('.aviso'));
  if (k && k === _ayDonde()) setTimeout(() => { if (!document.querySelector(de[k] + ' .con-error')) ayudaVista(k); }, 0);
});
