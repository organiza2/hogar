// js/app.js
// Responsabilidad: punto de entrada. Solo orquesta.
// Depende de: config.js, auth.js, hogar.js, ui.js, finanzas.js, daily.js, presupuesto.js

document.addEventListener('DOMContentLoaded', function() {
  checkPWA();
  initLogin();
});

// Callback que auth.js llama cuando el usuario está autenticado.
async function onUserReady(firebaseUser) {
  window.UID          = firebaseUser.uid;
  window.CURRENT_USER = { nombre: (firebaseUser.displayName || '').split(' ')[0], email: firebaseUser.email };
  try {
    const codigo = await conLimite(() => getCodigoHogar(window.UID));
    if (!codigo) { mostrarOnboarding(); return; }
    await conLimite(() => loadHogar(codigo));
    onHogarReady();
  } catch(e) {
    console.error('Error al verificar hogar:', e);
    errorAbrirHogar();
  }
}

// "No pudimos abrir tu hogar", en la tarjeta del login (guía 6.9). Al volver la conexión reintenta solo.
function errorAbrirHogar() {
  document.getElementById('loginCard').classList.add('sin-hogar');
  showLoginScreen();
}

window.reintentarHogar = function() {
  const card = document.getElementById('loginCard');
  if (!card.classList.contains('sin-hogar') || !auth.currentUser) return;
  card.classList.remove('sin-hogar');
  onLoginSuccess(auth.currentUser);
};

window.addEventListener('online', window.reintentarHogar);

// Se llama cuando el hogar está cargado en window.HOGAR.
async function onHogarReady() {
  console.log('Hogar listo:', window.HOGAR.codigoHogar, window.HOGAR.meta.nombre);
  // Parche: escribir nombre en el nodo miembro si no existe todavía
  const uid = window.UID;
  const cH  = window.HOGAR.codigoHogar;
  const mbr = window.HOGAR.miembros && window.HOGAR.miembros[uid];
  if (mbr && !mbr.nombre && window.CURRENT_USER && window.CURRENT_USER.nombre) {
    try {
      await db.ref(`hogares/${cH}/miembros/${uid}/nombre`).set(window.CURRENT_USER.nombre);
      await db.ref(`hogares/${cH}/miembros/${uid}/email`).set(window.CURRENT_USER.email || '');
      window.HOGAR.miembros[uid].nombre = window.CURRENT_USER.nombre;
    } catch(e) { console.warn('parche nombre miembro:', e); }
  }
  if (typeof arrancarFinanzas === 'function') arrancarFinanzas();
  // Telemetría piloto: usuario activo, máximo 1 vez por día (Fase 34)
  if (typeof trackEvent === 'function') {
    const hoy = new Date().toISOString().slice(0, 10).replace(/-/g, '');
    const key = `usuario_activo_${hoy}`;
    if (!localStorage.getItem(key)) {
      trackEvent('usuario_activo');
      localStorage.setItem(key, '1');
    }
  }
  // Verificar banner para miembro 2 (no bloquea el arranque)
  if (typeof verificarBannerMiembro2 === 'function') {
    verificarBannerMiembro2().catch(e => console.warn('banner check:', e));
  }
  // Recordatorio para cualquier miembro mientras el hogar no tenga presupuesto (DA-37)
  if (typeof verificarRecordatorioPresupuesto === 'function') verificarRecordatorioPresupuesto();
  // Invitación a revisar el presupuesto, solo en enero (DA-45)
  verificarRevisionAnio().catch(e => console.warn('revisión de año:', e));
}

// Llamado por finanzas.js cuando todo está listo para mostrar la app.
function appLista() {
  updateOfflineUI();
  if (navigator.onLine) { setSS('ok'); syncOfflineQueue(); }
  subPendientes();
  subMetas();
  go('d');
}

