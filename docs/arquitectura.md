# 🏗️ Arquitectura Técnica — Organiza2

> Documento de referencia técnica para desarrolladores e IAs que trabajen en el proyecto.
> Versión 2.6 | Julio 2026

---

## ⚠️ Principio Fundacional — DA-0: El Hogar es la entidad principal del sistema

> **Esta decisión es la más importante de toda la arquitectura. Cualquier IA o desarrollador que trabaje en este proyecto debe leerla primero.**

**El Hogar — no el Usuario — es la entidad central de Organiza2.**

Todos los módulos, pantallas, categorías, presupuestos, recordatorios y funcionalidades dependen del perfil del hogar. El usuario existe para autenticarse. El hogar existe para organizar la vida.

| Regla | Descripción |
|-------|-------------|
| **Los datos viven en el hogar** | Toda escritura va a `hogares/[codigoHogar]/...`. Nunca a un nodo personal de usuario. |
| **El perfil determina la UX** | Pantallas, categorías y funciones visibles se derivan de `getCapabilidades(perfil)`. |
| **El usuario referencia al hogar** | `usuarios/[uid]/codigoHogar` es solo un puntero. |
| **Onboarding configura el hogar** | El flujo de primera vez construye el perfil del hogar, no el del usuario. |

---

## 1. Stack Tecnológico

| Capa | Tecnología | Razón |
|------|------------|-------|
| Frontend | HTML + CSS + JS Vanilla | Sin build step, deploy trivial con `git push` |
| Base de datos | Firebase Realtime Database | Sync en tiempo real entre usuarios |
| Autenticación | Firebase Auth (Google) | Gmail alta penetración en Colombia |
| Hosting | GitHub Pages | Gratuito, deploy automático desde `main` |
| PWA | manifest.json + meta tags Apple | Instalable en iPhone y Android |
| Offline | localStorage queue + `navigator.onLine` | Gastos sin conexión → sync automático |
| SW | `sw.js` cache-first shell, network-only Firebase | App abre sin red; cache invalida con `CACHE_NAME` |

**⛔ No usar:** React, Vue, Angular, npm, webpack, ni ningún build tool.

> Esta prohibición rige para este repo (`organiza2/hogar`). El empaque nativo con Capacitor y las Cloud Functions usan npm, y por eso viven en un repo aparte que no modifica `hogar` (DA-29, DA-30).

---

## 2. Estructura de Archivos

```
organiza2/hogar/
├── index.html
├── logo.png                  → Logo oficial (login screen)
├── manifest.json
├── js/
│   ├── config.js             → Firebase init, db + auth globales
│   ├── utils.js              → fmt, canonicalLabel, planItems, DAILY_ITEMS, MONTHS, COLORS, ICONS
│   ├── offline.js            → Cola offline, syncOfflineQueue
│   ├── firebase-paths.js     → dKey(), dayKey() por codigoHogar
│   ├── auth.js               → initLogin, loginWithGoogle, signOutUser
│   ├── hogar.js              → crearHogar, unirseHogar, loadHogar, onboarding UI
│   ├── finanzas.js           → subMonth, save, recalc, renderResumen (solo rojos/amarillos), renderExpSecs, defD
│   ├── presupuesto.js        → onboarding 5 pantallas, guardarPresupuestoBase, banner miembro 2
│   ├── daily.js              → subDaily, submitDaily, renderDailyList, syncDailyMonth
│   ├── analisis.js           → renderSemaforo, renderTendencia, renderHormiga, renderQuienPago
│   ├── ui.js                 → go(), goAn(), toast(), setSS(), updateDayLabel()
│   ├── telemetria.js         → trackEvent(tipo, hogarCodigo?), window.metricasPiloto() (Fase 34, Fase 49)
│   └── app.js                → punto de entrada, onUserReady, onHogarReady, appLista
├── css/
│   ├── base.css              → variables, reset, topbar, chip
│   ├── login.css             → pantalla login Google + onboarding hogar
│   ├── finanzas.css          → tabs, páginas, cards, forms, análisis, resumen
│   └── presupuesto.css       → onboarding presupuesto base, banner miembro 2, config
└── docs/
    ├── REGLAS_IA.md          → reglas para cualquier IA que trabaje en el proyecto
    ├── producto.md
    ├── arquitectura.md  → este archivo
    ├── bitacora.md
    └── decisiones_junio2026.md
```

---

## 3. Estructura de Datos en Firebase

```
organiza2-a09ef (Realtime Database)
├── usuarios/
│   └── [uid]/
│       └── codigoHogar: "SNBDPA"     ← solo un puntero
│
└── hogares/
    └── [codigoHogar]/
        ├── meta/
        │   ├── nombre: "Ibarra Masso"     ← editable en Config (DA-37)
        │   ├── tipoHogar: "familia"       ← único campo del tipo (DA-38)
        │   ├── tipo: "familia"            ← solo hogares anteriores a DA-38; loadHogar lo lee como respaldo
        │   ├── creadoPor: [uid]
        │   ├── nombreCreador: "Jaime"
        │   ├── presupuestoBase: true      ← flag onboarding completado
        │   ├── configuradoPor: { uid, nombre }  ← quién guardó el presupuesto (DA-37)
        │   ├── reto: "invisible"
        │   └── retoPor: { uid, nombre }   ← quién eligió el reto (DA-37)
        ├── miembros/
        │   └── [uid]/
        │       ├── nombre: "Jaime"
        │       ├── email: "..."
        │       └── acuerdoPresupuesto: true
        ├── perfil/
        │   ├── miembros/                  ← nombres y roles para los ingresos (DA-11)
        │   ├── tieneVehiculo, tieneEmpleada, tieneEducacion, tieneSeguros, tieneMascotas
        │   │                              ← DA-35: true/false; getPerfilFlags lee !== false (Mascotas === true)
        │   ├── tieneTransporte, tieneSalud, tieneEntretenimiento, tieneRegalos, tieneVestuario
        │   │                              ← DA-39: sin el campo = visible; solo false oculta
        │   └── perfilCompleto: true       ← sin lector desde DA-37
        ├── pl/                         ← presupuesto mensual
        │   └── [año]/
        │       └── [mes]/
        │           ├── income: []
        │           └── categories: []
        ├── daily/                      ← gastos diarios (DA-1: nunca mezclar con pl/)
        │   └── [año]/
        │       └── [mm]/
        │           └── [dd]/
        │               └── [pushId]/
        │                   ├── amount: 12000
        │                   ├── category: "🍽️ Alimentación"
        │                   ├── item: "Frutas y verduras"
        │                   ├── note: ""
        │                   └── who: "Jaime"
```


> ⚠️ **Convención de claves de tiempo (DA-4):**
> - `pl/` usa mes `0–11` (índice JS, ej: enero = 0)
> - `daily/` usa mes `01–12` (string con cero a la izquierda, ej: enero = "01")
> Ambas convenciones coexisten correctamente — no unificar sin migración de datos.

---

## 4. Tabs de la App

| Tab | ID | Función | Tipo |
|-----|-----|---------|------|
| 💰 Hoy | `pd` | Registro de gastos diarios | Escritura |
| 📊 Cómo vamos | `pm` | Estado del mes — semáforo por categoría | Solo lectura (DA-14) |
| 📈 Análisis | `px` | Semáforo histórico, tendencia, hormiga | Solo lectura |
| ⚙️ Config | `pc` | Info hogar + Presupuesto Base | Configuración (DA-16) |

---

## 5. Funciones Canónicas — No modificar sin revisar

| Función | Archivo | Descripción |
|---------|---------|-------------|
| `planItems(cat)` | `utils.js` | ÚNICA forma de obtener ítems de una categoría — nunca usar `cat.items` directamente |
| `canonicalLabel(s)` | `utils.js` | Corrige encoding corrupto de Firebase — nunca modificar sin revisar migraciones |
| `calcPresupuestoBase(item, mes)` | `finanzas.js` | ÚNICA función que calcula provisión mensual por frecuencia — nunca calcular inline |
| `defD()` | `finanzas.js` | Estructura base de categorías del presupuesto |
| `buildIncomeFromPerfil(perfil)` | `finanzas.js` | Genera ingresos dinámicos desde perfil — nunca hardcodear nombres |
| `renderResumen()` | `finanzas.js` | Renderiza el tab Resumen — solo lectura, semáforo |
| `renderExpSecs()` | `finanzas.js` | Renderiza categorías editables — SOLO se llama desde Config |
| `migrateCategories(data)` | `utils.js` | Migración incremental entre versiones de defD() |
| `TIPOS_HOGAR` | `utils.js` | Catálogo único de tarjetas de tipo de hogar: Crear hogar y P1 (DA-37) |
| `conQuienSeComparte(tipo)` | `utils.js` | *tu pareja* / *quien organiza el hogar contigo*; `null` en Solo (DA-37) |
| `escHtml(t)` | `utils.js` | Escapa texto escrito por personas (nombres) antes de `innerHTML` |
| `categoriaVisible(nombre, flags?)` | `finanzas.js` | ÚNICA regla de visibilidad de una categoría según el perfil (DA-35, DA-39): la usan `filtrarCategoriasPorPerfil` (Config, Cómo vamos, Análisis) y los selectores de Hoy |
| `_precargaHogar()` | `presupuesto.js` | Tipo y los diez flags con `=== true` para el onboarding completo (DA-39: todo apagado en un hogar nuevo) |
| `_flagsOnb()` | `presupuesto.js` | Los diez flags de `_onbData` para filtrar el resumen y guardar; sin Transporte, `tieneVehiculo` es `false` (DA-39) |
| `_totalesPresupuesto(pres, flags)` | `presupuesto.js` | Ingresan / Se van del mes, como Cómo vamos (DA-36): resumen del onboarding y banner del segundo miembro |

---

## 6. Catálogo Único — DA-10 (actualizado Junio 2026)

**`defD()` y `DAILY_ITEMS` son el mismo catálogo.** Desde v2.3 ambos tienen exactamente las mismas categorías e ítems con los mismos labels.

| Constante/Función | Dónde se usa | Propósito |
|------------------|--------------|-----------|
| `defD()` | Tab Config, presupuesto base, onboarding | Planear el mes — incluye `budget`, `fixed`, `months` |
| `DAILY_ITEMS` | Tab Hoy, registro diario | Registrar gastos — incluye `Otros` en cada categoría |

**Diferencia única:** `DAILY_ITEMS` tiene `Otros` en cada categoría. `defD()` no.

**Regla crítica:** Cualquier cambio en categorías o ítems debe aplicarse en los tres artefactos simultáneamente: `defD()` + `DAILY_ITEMS` + `migrateCategories`. Nunca modificar uno sin los otros.

---

## 7. Reglas de calcPresupuestoBase — DA-8

```javascript
// ÚNICA función para calcular provisión mensual
function calcPresupuestoBase(item, mesActual) {
  const b = item.budget || 0;
  if (!b) return 0;
  const frec = item.frecuencia || 'mensual';
  if (frec === 'mensual') return b;
  // Ítems con meses específicos (SOAT en agosto, predial en marzo)
  if (item.months && item.months.length) {
    return item.months.includes(mesActual) ? b : 0;
  }
  // Frecuencias periódicas → prorratear
  const divisores = { bimestral:2, trimestral:3, semestral:6, anual:12 };
  return Math.round(b / (divisores[frec] || 1));
}
```

---

## 8. Reglas de Seguridad Firebase

> **Las reglas viven en `docs/firebase-rules.json`**, copia versionada de las publicadas en la consola de Firebase. No se copian aquí: la copia que había en esta sección quedó vieja en cuanto cambiaron (Fase 51). Al cambiar reglas: comparar primero la consola con el archivo, probar en Rules Playground, publicar y luego commitear el archivo.

**Lógica por nodo:**
| Nodo | Read | Write |
|------|------|-------|
| `usuarios/$uid` | Propio uid | Propio uid |
| `hogares/$codigo` | Miembro del hogar | — |
| `hogares/$codigo/meta` | Cualquier auth (validar código al unirse) | Hogar nuevo o miembro |
| `hogares/$codigo/miembros/$uid` | Propio uid (antes de ser miembro) | Propio uid |
| `hogares/$codigo/perfil` | Hereda de `$codigo` | Hogar nuevo o miembro |
| `hogares/$codigo/pl`, `daily` | Hereda de `$codigo` | Solo miembros |
| `pl/daily/viaje/hist` (raíz, v1) | Bloqueado | Bloqueado |
| `metricas/eventos` | Solo el UID admin (Fase 51) | Cualquier auth (trackEvent) |

---

## 9. Decisiones Arquitecturales (DAs)

| DA | Decisión | Estado |
|----|----------|--------|
| DA-0 | Hogar es la entidad principal — datos en `hogares/[codigoHogar]/` | ✅ Implementado |
| DA-1 | Gastos diarios en `daily/` — nunca mezclar con `pl/` | ✅ Implementado |
| DA-2 | `planItems(cat)` es la fuente canónica de ítems | ✅ Implementado |
| DA-3 | `canonicalLabel()` se aplica al leer de Firebase — nunca modificar | ✅ Implementado |
| DA-4 | Firebase SDK compat v9.23.0 | ✅ |
| DA-5 | Google Login antes de separar JS en módulos | ✅ Implementado |
| DA-6 | Código de hogar = 6 caracteres alfanuméricos uppercase | ✅ Implementado |
| DA-7 | Perfil controla toda la UX — implementado como `filtrarCategoriasPorPerfil()` + `filtrarItemsPorPerfil()` en `presupuesto.js` y `analisis.js` | ✅ Implementado |
| DA-8 | `calcPresupuestoBase(item, mes)` — única función de provisión mensual | ✅ Implementado |
| DA-9 | Perfil progresivo — flags `tieneVehiculo`, `tieneEmpleada`, `tieneEducacion`, `tieneSeguros` y `tieneMascotas` se configuran en P1.5 del onboarding. Desde DA-35 los cinco son opt-in en el onboarding; `finanzas.js` y `daily.js` siguen leyendo con `!== false`, así que un hogar sin perfil ve todas las categorías. **Desde DA-39 (`v2-34`):** P1.5 ya no existe; los flags se preguntan en *¿Qué más pagan cada mes?* y *Lo que se puede ajustar* (Vehículo, dentro de Transporte), hay cinco flags más, y todos se leen en una sola función, `categoriaVisible` (`finanzas.js`) | ✅ Implementado |
| DA-10 | Catálogo único: `defD()` y `DAILY_ITEMS` son idénticos — modificar siempre juntos con `migrateCategories` | ✅ Implementado |
| DA-11 | Ingresos dinámicos desde `buildIncomeFromPerfil()` | ✅ Implementado |
| DA-12 | Cuota crédito vehículo en Transporte, no en Vivienda | ✅ Implementado |
| DA-13 | Restaurantes en Entretenimiento y Salidas — eliminado de Alimentación | ✅ Implementado |
| DA-14 | Tab Resumen es solo lectura — sin inputs | ✅ Implementado |
| DA-15 | Login con logo oficial `logo.png` | ✅ Implementado |
| DA-16 | Config solo muestra configuración — no gastos reales del mes | ✅ Implementado |
| DA-17 | Siempre pedir archivo actual antes de modificarlo — ver REGLAS_IA.md | ✅ Regla activa |
| DA-18 | Config es vista de configuración anual — nunca filtrar ítems de fecha fija (`months[]`) por el mes actual. Siempre mostrar `budget` real con badge del mes | ✅ Implementado |
| DA-19 | Ahorro es indicador de primer nivel — posición fija en Resumen, antes del semáforo | ✅ Implementado |
| DA-20 | `_soloFlags: true` en `_onbData` indica flujo parcial — nunca llama `_aplicarOnbDataAD()` ni `save()` | ✅ Implementado |
| DA-21 | Flujos de actualización del hogar: `_soloFlags` + `_conTipo` (**Actualizar mi hogar** en Config: P1 → P1.5, guarda tipo de hogar y flags sin tocar P2–P5), `_soloMeta` (P2 — cambiar meta). Cada flag controla qué pantallas renderizan y qué botón de guardado aparece. `_soloTipo` (solo P1) se eliminó en Dic 2026 (Fase 50): dejaba sin camino para cambiar las categorías sin pasar por Reconfigurar. **Cambió con DA-39 (`v2-34`):** *Actualizar nuestro hogar* = P1 → la lista de toggles sin montos (`_tplCategorias`), y guarda tipo y los diez flags; *Reconfigurar* = Ingresos → Lo esencial → ¿Qué más pagan? → El ahorro → Lo que se puede ajustar → Resumen, sin reto, barra *1 de 5*. **Cambió con DA-37 (`v2-32`):** se retiró el banner de perfil incompleto y con él `_soloFlags` sin `_conTipo` (`abrirCompletarPerfil`, `abrirActualizarCategorias`); el nombre del hogar se edita en un modal desde Config, y *Reconfigurar presupuesto* (`_orig`) va P1.5 → P3 → P4 → P5 → Resumen, sin P2 y sin escribir `meta/reto`. | ✅ Implementado |
| DA-22 | `admin.html` es el dashboard de seguimiento del piloto. Standalone, mismo repo y Firebase. Solo lectura — no escribe a Firebase. **Actualizada por DA-33 (Dic 2026, sin construir):** pasa a ser herramienta permanente y escribe en dos nodos solo del admin (alta de asesores y valor reportado). Protegido por guard de UID hardcodeado y, desde la Fase 51, por la regla `.read` de `metricas/eventos` limitada a ese UID. Accesible en `organiza2.github.io/hogar/admin.html` | ✅ Implementado |
| DA-23 | `calcPresupuestoBase(item, mes)` chequea `months` antes que `frecuencia`. Si el ítem tiene `months[]`, es de fecha fija — aplica solo en esos meses independientemente de `frecuencia`. El presupuesto base vive en un solo nodo Firebase; los demás meses lo proyectan en memoria. | ✅ Implementado |
| DA-24 | `loadFixed()` busca hacia atrás hasta 12 meses para encontrar el nodo con budgets configurados. El presupuesto no se propaga a los 12 meses en Firebase — vive donde fue configurado (típicamente el mes actual al hacer onboarding). | ✅ Implementado |
| DA-25 | Telemetría del piloto: módulo aislado `telemetria.js`, función única `trackEvent(tipo, hogarCodigo?)`, nodo `metricas/eventos`. El segundo argumento es para eventos que ocurren antes de `loadHogar()` (crear o unirse a un hogar), cuando `window.HOGAR` todavía es `null` — Fase 49. Solo 6 métricas oficiales, sin datos sensibles (montos, categorías, nombres, emails). Registrada originalmente como DA-19 — renumerada en Julio 2026 por colisión. | ✅ Implementado |
| DA-26 | Educación depende de **si hay hijos**, no del tipo de hogar. `soltero` es el único tipo ambiguo (su subtexto en P1 describe quién opera, no quién vive) — por eso P1.5 le hace la pregunta explícita `¿Tienes hijos?` y bloquea el botón hasta responder. `pareja` y `familia` ya lo declararon en P1 y no se les pregunta. La respuesta **no se persiste**: en el flujo `_soloFlags` se infiere de `perfil.tieneEducacion === true`. **Reemplazada por DA-37 (`v2-32`):** se eliminó *¿Tienes hijos?*. Educación aparece para los tres tipos de hogar; sin flag guardado arranca apagada en Solo y En pareja, y prendida en Familia. | 🔁 Reemplazada por DA-37 |
| DA-27 | `admin.html` mide cada hogar **desde su propia fecha de entrada**, no desde `PILOTO_START` global. La tabla semanal recorre las semanas realmente transcurridas (tope `MAX_FILAS`) y los criterios de salida usan la última semana completa. Consecuencia: incorporar hogares nuevos no exige reiniciar el piloto. **Con DA-33 (sin construir):** la ventana por hogar pasa de 4 a 8 semanas y `PILOTO_START` se reemplaza por la fecha de inicio de la validación, que solo filtra la vista de validación. | ✅ Implementado |
| DA-28 | **La versión visible se lee del cache, nunca se escribe a mano.** `index.html` es cache-first, así que un número hardcodeado ahí llega desactualizado al usuario desactualizado y jamás detecta nada. La etiqueta se deriva de `caches.keys()` filtrando el prefijo `organiza2-v` y ordenando **numéricamente** (un `sort()` de strings pone `v2-9` después de `v2-17`). Única fuente de verdad: `CACHE_NAME`. | ✅ Implementado |
| DA-29 | **App nativa iOS como empaque, no como reescritura.** Un repo aparte y público empaqueta `hogar` en un commit fijo con Capacitor; la compilación corre en GitHub Actions (runner `macos-latest`), igual que la DA-41 de VaEnCamino, porque no hay Mac disponible. `hogar` sigue siendo el producto y sigue en vanilla, sin npm. Cada versión nativa se genera cuando se decide publicarla, no con cada commit. iPhone primero (los dos miembros de SNBDPA usan iPhone), distribuido por TestFlight antes de la App Store. Cuenta de Apple Developer Program como persona natural: la empresa se crea antes del primer lanzamiento público. Repo público porque GitHub Actions no cobra los minutos de macOS en repos públicos (*hipótesis*, por verificar al montarlo). Pendiente por verificar al montarlo (*hipótesis*): las versiones de TestFlight caducan a los 90 días; la validación de `producto.md` §9 dura 20 semanas, así que exige subir al menos una versión nueva en la mitad. La primera versión para testers externos pasa por revisión de Apple. **Actualizada 15 dic 2026:** se agrega Android después de iOS (v3.1). Una cuenta personal nueva de Google Play exige una prueba cerrada de al menos 12 testers durante 14 días seguidos antes de producción; una cuenta de organización no, pero necesita número D-U-N-S. Hasta decidir la publicación pública (`producto.md` §9), la app se distribuye solo por TestFlight y prueba cerrada. La app nativa se construye junto con el Planeador, no después, porque las notificaciones remotas de DA-30 necesitan la llave APNs. | 🔲 Ratificada (Dic 2026), sin construir |
| DA-30 | **Notificaciones: locales para recordatorios, remotas como núcleo del Planeador.** Las locales las programa el propio celular, sin servidor ni Firebase. Las remotas (un miembro crea o cambia un evento y al otro le llega el aviso) son el núcleo del Planeador v3.0, no una etapa posterior: requieren Cloud Functions (plan Blaze, vinculando la cuenta de facturación de Google Cloud ya existente y con alerta de presupuesto), FCM y una llave APNs de la cuenta de Apple. Las funciones van en el repo del empaque, no en `hogar`. Blaze se activa cuando arranque ese trabajo, no antes. Qué eventos notifican y a quién se decide en el mockup del Planeador, con la pregunta rectora. Reemplaza la línea de `docs/propuestas/planeador.md` que dejaba el push fuera de v3.0. | 🔲 Ratificada (Dic 2026), sin construir |
| DA-31 | **Mascotas es la primera categoría opt-in.** Flag `tieneMascotas` en P1.5, leído con `=== true` (los demás flags se leen con `!== false`). Motivo: los hogares existentes no tienen el campo, y con el patrón de siempre les aparecería la categoría sin pedirla; además la mayoría de hogares no tiene mascota. Categoría 12 al final del catálogo: Alimento, Veterinario, Vacunas y desparasitación, Baño y peluquería (no "Peluquería", que ya existe en Salud y Belleza), Guardería / Paseador (fijo), Arena y accesorios. Sin campo en P4/P5, como Educación, Servicio Doméstico y Seguros. **Actualizada por DA-35 (Dic 2026):** P4 pregunta el alimento de la mascota, el salario de la empleada y el total de educación cuando el toggle está activo; Seguros sigue sin campo. `migrateCategories` agrega la categoría a todos los hogares; solo se ve con el flag. | ✅ Implementado |
| DA-32 | **Reconfigurar solo escribe lo que la persona cambió.** `cambiarTipoHogar()` guarda en `_onbData._orig` los valores precargados de `_leerDActual()`; `_aplicarOnbDataAD()` compara y solo escribe los campos distintos. Ingresos conserva nombres y filas (incluido *Otros ingresos*). Si cambia el total de Servicios, va completo a Agua y Energía y Gas e Internet quedan en 0 (todo hogar tiene agua y energía; no todos gas o internet). Un 0 escrito a propósito sí se guarda. El onboarding inicial (sin `_orig`) no cambia. Motivo: antes Agua y Energía absorbía Gas + Internet sin quitarlos — confirmado en campo en SNBDPA (+230.000 en Vivienda). | ✅ Implementado |
| DA-33 | **`admin.html` es una herramienta permanente, no el tablero de un piloto, y los hogares guiados se identifican con un código de asesor.** (1) **Grupos:** *propio* (`meta/creadoPor` = `ADMIN_UID`: SNBDPA y pruebas; no se usa el uid de `hogar_creado` porque SNBDPA es anterior a la telemetría), *guiado* (tiene código de asesor) y *autónomo* (el resto). (2) **Una sola página con filtros** (grupo, asesor, mes de entrada) y secciones: embudo (llegada → activación → hábito → valor), tabla por hogar, qué buscan los hogares (`meta/reto`), cuánto tomó (mediana de días hasta el onboarding y de semanas hasta el hábito, contado como la tercera semana seguida con gastos) y asesores. El informe para los consultores es esa vista filtrada, impresa desde el navegador: agregado, sin identificar hogares. (3) **Asesores:** el admin los da de alta a mano (código, nombre, tipo). No hay autorregistro: se reabre cuando llegue un asesor que no se conoce en persona o se ratifique la venta a consultores (`producto.md` §12). (4) **Código en el hogar:** se escribe en Config, no en la creación del hogar; cualquier miembro lo puede cambiar y solo se guarda si existe. Formato distinto del código de hogar (DA-6) y otro nombre en pantalla, para no confundirlo con *Tengo un código*. (5) **Datos:** el vínculo hogar → asesor y los datos del asesor van en nodos que solo lee el admin, no en `meta` (que cualquier usuario con sesión puede leer si conoce el código del hogar, y un referido de un psicólogo es un dato sensible). La app comprueba que un código existe leyendo un hijo de un nodo sin permiso para listar el padre (*hipótesis*, se prueba en el Rules Playground antes de publicar). Lo que reporta el asesor se anota en el admin solo como sí/no con fecha, sin nota libre. Nombres de nodos y reglas se definen en la sesión de código. (6) **Telemetría:** DA-25 no cambia; ni el código de asesor ni el valor son eventos. Motivo: la validación con asesores (`producto.md` §9) necesita separar grupos y asesores, y el admin no debe reescribirse con cada validación. La forma de la fila de Config y de la página pasa por la Regla de Mockup. | 🔲 Ratificada (Dic 2026), aplazada a v3.2 |
| DA-34 | **El reto `acuerdo` se separa en dos ids.** Hoy el mismo id guarda *No nos ponemos de acuerdo* (pareja o familia) y *Gasto más de lo que gano* (soltero) (`presupuesto.js`, P2). El caso soltero recibe el id `sobregasto`; lo ya guardado se traduce al leer según el tipo de hogar (`meta.tipoHogar`; desde DA-38 `loadHogar` lo normaliza antes, desde `meta.tipo` si falta), como DA-3, sin reescribir Firebase: `retoCanonico(meta)` en `utils.js`, aplicada una vez en `loadHogar()`. Lo traducido se escribe con el id nuevo la próxima vez que el hogar guarde el reto. Límite aceptado: un hogar que cambió de tipo con *Reconfigurar* se puede traducir mal. **Mitigado en la Fase 57:** P2 descarta un reto precargado que no es opción de su tipo de hogar (p. ej. `sobregasto` en una familia), así que el hogar tiene que volver a elegir antes de guardar. Motivo: el admin cuenta qué buscan los hogares (DA-33). | ✅ Implementado y validado en campo (Dic 2026) |
| DA-35 | **P4 es "Lo esencial" y pregunta según el perfil del hogar.** (1) **P1.5:** los cinco toggles (Vehículo, Servicio Doméstico, Educación, Seguros, Mascotas) arrancan apagados; cada hogar prende lo que tiene. Lo universal (vivienda, servicios, alimentación, transporte) no lleva toggle. En `presupuesto.js` los cinco se leen y se guardan con `=== true`, así que un toggle sin tocar queda en `false` explícito; `finanzas.js` y `daily.js` no cambian (`!== false`). Confirmado en código: P1.5 no se puede saltar dentro del flujo (no tiene botón de saltar); el hueco es el hogar que nunca abre el onboarding, que sigue viendo todo hasta pasar por P1.5. Por eso los hogares existentes con flags explícitos no cambian. Responder *Sí* a *¿Tienes hijos?* ya no enciende Educación. (2) **P4 "Lo esencial":** arriendo, servicios (total), mercado y loncheras (pasa desde P5), transporte (total: gasolina, cuota y pasajes; con vehículo queda en *Combustible* y sin vehículo en *Transporte Público*, hasta repartirlo en Config), y según toggles: salario de la empleada (primas y cesantías en Config), educación (un total, como servicios; queda en *Colegio* hasta repartirlo en Config) y mascotas (un total; queda en *Alimento* hasta repartirlo en Config). **Ajuste del 15 dic 2026 (Fase 56), ratificado sin mockup nuevo como excepción explícita:** transporte y mascotas pasaron a totales; antes P4 preguntaba gasolina y cuota por separado y solo el alimento de la mascota. Seguros no va en P4: casi todos tienen mes fijo (DA-23); una línea lo explica. (3) **P5 "Lo que se puede ajustar":** entretenimiento y salidas, y el ahorro en un bloque aparte, para no presentarlo como lo primero que se recorta (DA-19). (4) **Esencial / ajustable** sale de la pantalla donde se pregunta cada gasto, sin checkbox por ítem; para lo que el onboarding no pregunta, valor por defecto por categoría en el catálogo (DA-10: `defD()` y `DAILY_ITEMS` juntos). **Aplazado** a la sesión "Asesoría por reto": hoy nada lo leería. (5) **Reconfigurar (DA-32):** `_leerDActual` precarga transporte como suma de Combustible, Transporte Público y Cuota del vehículo (Peajes y Parqueaderos no entran); si cambia el total o el flag de vehículo, va completo al ítem que corresponde y los otros dos quedan en 0. Precarga también empleada (`Servicio Doméstico/Salario`), mascota (`Mascotas/Alimento`) y educación como suma de Universidad, Colegio, Jardín y Extracurriculares (Matrícula no, suele ser anual); si el total cambia, va completo a Colegio y los otros tres quedan en 0, como Servicios. Con el toggle apagado, esos campos no se leen ni se escriben: el valor se conserva. Motivo: P4 decía *sí o sí* (esencial) en el título y *fijos* en el subtítulo, y no preguntaba gastos de toggles activos, así que el resumen podía mostrar "Buen margen" a un hogar que no alcanzaba. Mockup aprobado: `docs/mockups/p4-lo-esencial.html`. **Excepción con DA-37 (`v2-32`):** en el punto (1), Educación arranca prendida en Familia cuando `perfil` no tiene el flag; si lo tiene, manda lo guardado. **Cambia con DA-39 (ratificada, sin código):** los toggles salen de P1.5 y pasan a *¿Qué más pagan cada mes?*, cada uno con su monto; Vehículo deja de ser toggle propio y se pregunta dentro de Transporte; Transporte pasa a ser opcional, y hay cinco flags más. **Al implementar DA-39 (Fase 66, `v2-34`):** P1.5, P4 y P5 ya no existen; el punto (5) sigue vigente. En *Reconfigurar* y *Actualizar nuestro hogar* los toggles se precargan con `getPerfilFlags` (como el hogar los ve hoy), no con `=== true`: el punto (1) rige solo para el onboarding completo. | ✅ Implementado y validado en campo (Dic 2026); P1.5, P4 y P5 reemplazados por DA-39 (`v2-34`) |
| DA-36 | **Las cifras que la app muestra salen del presupuesto, no del onboarding.** El onboarding (P3–P5) es una forma rápida de llenar el presupuesto, sin todo el detalle; lo que se muestra al hogar se calcula siempre sobre el presupuesto completo. Aplicado al resumen del onboarding: `_tplResumen` aplica lo escrito a una copia de `D` con la misma función que guarda (`_aplicarOnbDataAD(copia)`), filtra con los toggles elegidos en P1.5 (`filtrarCategoriasPorPerfil(cats, flags)`, flags opcional) y suma con `calcPresupuestoBase` del mes actual, igual que Cómo vamos; los ingresos salen de `income` completo. Si el total real difiere de lo escrito en estas pantallas, una línea lo aclara (*"Incluye todo su presupuesto, no solo lo de estas pantallas"*). En un hogar nuevo el resultado es el mismo que antes. Motivo: en *Reconfigurar*, SNBDPA veía "50 % comprometido · Buen margen" con un mes real de cerca de 75 % (Fase 61). Cómo vamos y Config ya cumplían la regla; el resumen era el único que calculaba desde los campos (confirmado en código). | ✅ Implementado y validado en campo (Dic 2026) |
| DA-37 | **Entrada al hogar.** (1) **Crear hogar en dos pantallas, una pregunta cada una:** el tipo, con las mismas tarjetas de P1, y el nombre, con el ejemplo *Ibarra Masso*. `crearHogar` corre al final de la segunda y escribe `meta/tipoHogar` (DA-38). Sigue *¡Tu hogar «X» está listo!*, sin más acción que *Continuar*, y después el código y *Armar el presupuesto →* / *Lo hago después*. (2) **El onboarding arranca en P1.5** con el tipo ya puesto y los flags precargados desde `perfil`; P1 no se repite. Lo mismo desde Config → *Configurar presupuesto base*. (3) **P1.5:** un bloque *✓ Incluido* (Vivienda y servicios, Alimentación, Transporte, Ahorro) sin toggles y, debajo, los toggles sin texto intermedio. Sin *¿Tienes hijos?*: Educación aparece para los tres tipos, apagada en Solo y En pareja y prendida en Familia cuando `perfil` no tiene el flag (cambia DA-26, excepción a DA-35). (4) **Se retira el banner *✨ Nueva función disponible*** (`bannerPerfilCompleto`): en el export del 15 dic ningún hogar tiene presupuesto sin perfil. En su lugar, un recordatorio *Aún no tienen presupuesto* para cualquier miembro mientras falte `meta/presupuestoBase`; abre el onboarding en P1.5 y *Después* lo oculta hasta la próxima apertura. (5) **Textos según el tipo de hogar:** el código y la invitación del resumen dicen *tu pareja* (En pareja) o *quien organiza el hogar contigo* (Familia); Solo no ve código ni invitación (el código sigue en Config). (6) **Segundo miembro:** una pantalla única *Ya eres parte de «X». Lo creó [nombre].* El banner muestra Ingresan / Se van / Les queda (calculado como DA-36) y *Reto que eligió [nombre]*, con una sola pregunta, sobre los números. `guardarPresupuestoBase` (flujo completo y Reconfigurar) escribe `meta/configuradoPor` (uid y nombre); el banner nombra a esa persona y lo ve todo miembro distinto de ella. El reto por persona queda para *Asesoría por reto*. (7) **Config:** el nombre se edita con ✏️ en la fila Nombre de *Mi hogar*, en un modal pequeño como `abrirModalIngreso`; un nombre vacío no se guarda. *Actualizar nuestro hogar* sigue P1 → P1.5. *Reconfigurar presupuesto* deja de pasar por P2 y no escribe `meta/reto`; su barra de progreso se renumera (*1 de 3*). Motivo: al crear un hogar el onboarding no arrancaba, P1 repetía el tipo, P1.5 no precargaba, el banner hacía creer que el hogar estaba configurado, los textos de pareja salían a quien vive solo, y el segundo miembro respondía sobre números que no veía (Fases 56 y 58). Mockup aprobado: `docs/mockups/entrada-al-hogar.html`. **Al implementar (Fase 65):** (a) `meta/retoPor` (`{uid, nombre}`) se escribe cada vez que se guarda el reto, y el banner dice *Reto que eligió [nombre]*, *Reto que elegiste* o, si el reto es anterior al campo, *Reto del hogar* (Jaime, opción B frente a usar `configuradoPor` o no nombrar a nadie: el reto lo puede cambiar otra persona en *Cambiar nuestro reto*). (b) `configuradoPor` lo escriben el flujo completo y *Reconfigurar*; sin el campo, el banner usa a `creadoPor`. (c) En Solo la pantalla del código oculta también el separador. (d) P1.5 pierde el subtítulo, como en el mockup. **Campo (16 dic, Jaime, `v2-32`):** P1.5 se sintió pesada, no natural. **Cambió con DA-39 (`v2-34`):** el onboarding arranca en el reto y P1.5 desaparece, con su bloque *✓ Incluido*; Educación ya no arranca prendida en Familia. El resto de la entrada al hogar (puntos 1, 2 y 4 a 8) sigue igual. **Campo (16 dic, Jaime, `v2-34`):** *Crear hogar* en un hogar Solo, de punta a punta; las ventanas de la entrada (`.login-card`) y del onboarding (`#onbInner`) tienen medidas distintas, y el reto tras *Armar el presupuesto* no corresponde a lo que la pantalla promete (bitácora, Fase 66; se rediseña). **Cambió con DA-40 (`v2-35` y `v2-36`, Fases 67 y 68):** *Crear hogar* pasa a tres pantallas (tipo, nombre, reto) y el reto se escribe al crear el hogar; *Armar el presupuesto* entra a Ingresos; la entrada y el onboarding comparten una sola ventana. | ✅ Implementado (`v2-32`); *Crear hogar* validado en campo en Solo (`v2-34`); segundo miembro sin validar |
| DA-38 | **Un solo campo para el tipo de hogar: `meta/tipoHogar`.** `loadHogar` normaliza al leer (`meta.tipoHogar = meta.tipoHogar || meta.tipo`), antes de `retoCanonico`, sin reescribir Firebase, como DA-34. Crear hogar escribe solo `tipoHogar`, y los lectores dejan el respaldo `|| meta.tipo` (`ui.js` dos veces, `retoCanonico`, `abrirActualizarCategorias`, `cambiarMeta`). `meta/tipo` queda solo en los hogares existentes, sin escritura nueva. `admin.html` no lee el tipo del hogar (confirmado en código). Motivo: el tipo vivía en dos campos (Fase 57: Z62SMU con `tipo: "soltero"` y `tipoHogar: "familia"`), y `_leerDActual` y `_tpl3` leían solo `tipoHogar`, así que *Reconfigurar* en un hogar sin onboarding perdía el tipo (confirmado en código). | ✅ Implementado (`v2-32`, Dic 2026), sin validar en campo |
| DA-39 | **Onboarding directo a los montos, en cuatro grupos ordenados por qué tan fijo es el gasto.** Reemplaza P1.5, P4 y P5. Recorrido (barra *1 de 6*): Reto → Ingresos → (3) **Lo esencial:** Vivienda, Servicios y Alimentación, con el nombre de la categoría, los mismos tres campos para los tres tipos de hogar, monto directo y sin toggle; lo que incluye cada uno va en la etiqueta gris → (4) **¿Qué más pagan cada mes?:** Transporte, Servicio Doméstico, Educación, Salud, Seguros e Impuestos, Mascotas → (5) **El ahorro** en pantalla propia, antes de lo que se recorta (*págate primero*, DA-19) → (6) **Lo que se puede ajustar:** Entretenimiento y salidas, Regalos y celebraciones, Vestuario → Resumen (DA-36). En (4) y (6) cada toggle, al prenderse, abre su monto ahí mismo. Seguros sigue sin monto, con la nota de pago anual (DA-23). Transporte pregunta adentro *¿Tienen carro o moto?*, que alimenta `tieneVehiculo`, y el toggle Vehículo desaparece. **Todo lo opcional arranca apagado**, incluida Educación en Familia (reemplaza esa excepción de DA-37). Apagado = la categoría no aparece en Hoy, Cómo vamos ni Config, como en DA-35, así que hay cinco flags nuevos: Transporte, Salud, Entretenimiento, Regalos y Vestuario (los nombres de campo se fijan al implementar). **Por qué (Jaime):** lo esencial garantiza el ingreso y permite el cálculo; lo demás se configura después, con tranquilidad; lo que hace falta es un onboarding que alimente la app para empezar a registrar. Frente a dejar Transporte prendido por defecto (propuesta del asistente: casi todo hogar paga transporte, y apagado infla el *Les queda* del resumen), se eligió todo apagado. **Origen:** prueba de campo de `v2-32` (Jaime, 16 dic): P1.5 se sentía pesada y no natural; el bloque *✓ Incluido* anunciaba lo mismo que P4 preguntaba dos pantallas después (confirmado en código). **Config (Jaime, 16 dic):** *Actualizar nuestro hogar* = P1 + la lista de toggles sin montos; *Reconfigurar* = Ingresos → Lo esencial → ¿Qué más pagan? → Ahorro → Lo que se puede ajustar → Resumen, sin reto (DA-37). **Hogares que ya existen (Jaime, 16 dic):** para los cinco flags nuevos, sin el campo = visible; la categoría solo se oculta cuando alguien la apaga. Así SNBDPA, PCW9BB y Z62SMU no pierden categorías que hoy usan. Es una regla distinta a la de los cinco flags de DA-35 (sin el campo = apagado), a propósito. Mockup aprobado: `docs/mockups/onboarding-montos.html`. **Al implementar (Fase 66, `v2-34`):** (a) Flags `tieneTransporte`, `tieneSalud`, `tieneEntretenimiento`, `tieneRegalos`, `tieneVestuario`; `categoriaVisible` (`finanzas.js`) oculta solo con `=== false`, así que un objeto de flags sin la clave también deja la categoría visible. (b) El toggle de Salud se llama *Salud y belleza*: apagado oculta toda *Salud y Belleza* (Jaime, frente a ocultar solo los ítems de salud). (c) Totales: Salud → Droguería; Regalos → Regalos; Vestuario → Ropa; Entretenimiento → Salidas. En *Reconfigurar* se precarga la suma (Salud: Prepagada, Droguería, Cita Médica, Cita Pediátrica; Regalos: y Celebraciones; Vestuario: Ropa, Zapatos, Uniformes) y, si el total cambia, los demás quedan en 0, como Servicios y Educación (DA-35). Con el toggle apagado el monto no se escribe y se conserva. (d) Precarga según la entrada: onboarding completo con `=== true` (todo apagado); *Reconfigurar* y *Actualizar* con `getPerfilFlags`, para que guardar sin tocar nada no oculte categorías. (e) *¿Carro o moto?* sin contestar cuenta como No, y sin Transporte `tieneVehiculo` se guarda en `false`. (f) *Actualizar nuestro hogar* reusa las filas del mockup sin monto, con *Lo que se puede ajustar* como separador; textos del asistente, aprobados con capturas. **Campo (16 dic, Jaime):** recorrido completo en un hogar Solo, correcto. **Cambió con DA-40 (`v2-35` y `v2-36`, Fases 67 y 68):** el reto sale del onboarding y pasa a *Crear hogar*; el onboarding queda en cinco pantallas, el mismo recorrido de *Reconfigurar* (barra *1 de 5*), y el resumen suma una línea de valor. | ✅ Implementado (`v2-34`, Dic 2026); onboarding completo validado en campo en Solo |
| DA-40 | **El reto se pregunta al crear el hogar, el onboarding son solo los montos, una línea dice para qué sirve la app y la entrada y el onboarding comparten una sola ventana.** (1) **Crear hogar en tres pantallas:** tipo → nombre → reto (*Crear hogar · 3 de 3*). El botón de la pantalla del nombre pasa a ser *Continuar →* y *Crear hogar* se mueve a la del reto: `crearHogar` escribe el hogar, `meta/reto` y `meta/retoPor` en una sola escritura (la regla de `meta` lo permite porque el nodo aún no existe). *Prefiero no decir* crea el hogar sin reto. Las opciones son las de hoy (`retoOpciones`, DA-34). (2) **Texto de la pregunta:** *¿Qué es lo que más les pesa hoy?* (*te* en Solo), con el subtítulo *Empezamos por la plata del mes: es lo primero que Organiza2 les ayuda a ordenar.* Reconoce por dónde se empieza sin prometer otros módulos, y así resuelve el roce entre cinco retos de plata y el invariante *Organiza2 no es una app financiera*. Descartado: retos no financieros (prometen el Planeador sin construir, y la *Asesoría por reto* no tendría qué ofrecerles) y dejar el reto en el onboarding cambiando solo el texto de la confirmación. (3) **El onboarding son cinco pantallas, siempre:** Ingresos → Lo esencial → ¿Qué más pagan? → El ahorro → Lo que se puede ajustar → Resumen, barra *1 de 5*, el mismo recorrido de *Reconfigurar*. *Armar el presupuesto*, el recordatorio y Config → *Configurar presupuesto base* entran por Ingresos. Un hogar sin reto lo elige en *Cambiar nuestro reto*, que es el único lugar donde sigue la pantalla del reto del onboarding. Frente a preguntar el reto en el onboarding cuando falte `meta/reto` (dos variantes del recorrido y de la barra). (4) **Línea de valor en el resumen**, igual para todos los retos y solo en el onboarding completo (no en *Reconfigurar*): *Desde hoy: anoten cada gasto en Hoy y vean en Cómo vamos si el mes va como lo planearon.* (singular en Solo). Nombra solo lo que la app ya hace. El diagnóstico conserva su primera frase y pierde la segunda (*Registren los gastos diarios…*) para no repetir. Descartado: una línea por reto (adelanta la *Asesoría por reto*, `producto.md` §10.5, sin diseñarla) y la línea en *¡Tu hogar está listo!* (todavía sin números que la respalden). (5) **Una sola ventana** para la entrada al hogar (`#hogarScreen`) y el onboarding (`#onbInner`): 420 px de ancho, alto `min(620px, 100dvh − 2rem)`, cabecera y pie fijos y scroll en el cuerpo. En la entrada, los botones pasan a un pie: el principal a lo ancho y, debajo, *← Volver* y la acción secundaria. El login no cambia (es página completa, no ventana sobre la app). Medido en el mockup (evidencia de mockup, no de campo): en 390 × 780 caben todas las pantallas salvo *¿Qué más pagan?* con varios toggles; en 330 × 600 la ventana mide 568 px y el reto y el resumen hacen scroll. Va como `fix` con su propio bump, separado de (1)–(4), para cambiar una variable a la vez. (6) **Textos de las tarjetas de tipo de hogar** (`TIPOS_HOGAR`, `utils.js`; los usan *Crear hogar* y *Actualizar nuestro hogar*): Solo *Yo organizo mi hogar* (antes *Manejo mis finanzas*), En pareja *Organizamos un hogar de dos* (antes *Sin hijos por ahora*), Familia *Organizamos un hogar con hijos* (antes *Con hijos*). Ninguno habla de plata, los tres describen quién organiza, como DA-26, y En pareja y Familia siguen separadas por los hijos. Se pierde el *por ahora* de la pareja: si llegan hijos, el tipo se cambia en *Actualizar nuestro hogar*. El texto sigue debajo del título, como hoy: a la derecha se parte en pantallas de 330 px y deja estas tarjetas distintas a las del reto, que usan el mismo componente (`.onb-opt`). Va en la entrega de (1)–(4). **Origen:** prueba de campo de `v2-34` (Jaime, 16 dic; bitácora, Fase 66). Premisa corregida en la sesión: el login ya muestra tres beneficios (confirmado en código); lo que falta es decirlo después de entrar. Cambia los puntos (1) y (2) de DA-37 y el recorrido de DA-39. Mockup aprobado: `docs/mockups/entrada-reto-valor.html`. **Al implementar (a) (Fase 67, `v2-35`):** la medida vive en `:root` de `base.css` (`--ventana-ancho`, `--ventana-alto`, con `100vh` de respaldo donde no hay `dvh`) y la usan `#hogarScreen .login-card` y `#onbInner`. *Unirse* y *Ya eres parte* llevan el mismo pie que el resto de la entrada (Jaime, frente a dejarles los botones en el cuerpo). Con el scroll en `.onb-body`, `_renderStep` conserva la posición al repintar la misma pantalla y una pantalla nueva arranca arriba.  **Al implementar (b) (Fase 68, `v2-36`):** el onboarding completo deja de escribir el reto (lo escribe `crearHogar` junto con `retoPor`, o *Cambiar nuestro reto*); cambiar el tipo descarta un reto que ya no es opción; la línea de valor también va cuando saltaron los números, y el diagnóstico pierde su segunda frase solo donde está la línea, no en *Reconfigurar* (Jaime). **En campo (Fase 69):** *← Volver* solo va centrado debajo del botón principal; la fila queda solo para dos acciones (*3 de 3*) (Jaime). | ✅ Implementada (`v2-35` a `v2-37`, Dic 2026), validada en campo |
| DA-41 | **Sistema de diseño en capas, con dueño en `docs/ui_guide.md`, y su migración en ocho pasos, un bump por paso.** (1) **Arquitectura de CSS:** `base.css` es la única fuente de valores: tokens con nombre en español y por rol (color, letra, espacio, radio, sombra, movimiento, medidas y capas); ningún hex, tamaño, radio ni sombra fuera de él, tampoco en el JavaScript ni en `style="…"`. Única excepción: los colores del logo de Google dentro de su SVG. `componentes.css` (nuevo, se carga después de `base.css`) tiene cada componente compartido una sola vez: ventana y pies, botón, campo, opción, interruptor, Sí/No, barras, tarjetas, tarjeta de estado de *Cómo vamos*, avisos, toast, insignias, filas, barra superior y pestañas. `login.css`, `finanzas.css` y `presupuesto.css` quedan solo con lo propio de sus pantallas. Los estilos que hoy escribe el JavaScript pasan a clases. `admin.html` queda fuera: es standalone y tiene su propio `:root` (DA-22). (2) **Dueño (D1-A):** `docs/ui_guide.md` es dueña de todas las reglas visuales, incluidas las que vivían en el skill (DM Mono solo para números, el logo oficial, la Regla de Branding). El skill, `REGLAS_IA.md` y `producto.md` §13 solo remiten a ella. La guía nombra cada token y su uso, sin valores (D2-A). (3) **Decisiones de la sesión (Jaime ratificó las ocho recomendaciones del asistente, 17 dic):** D3-A, las ocho variables que se usan sin existir (34 usos) se resuelven como el último mockup aprobado (`entrada-reto-valor.html`): filas de interruptor con fondo y borde, pista de progreso visible, textos secundarios en gris; frente a conservar lo que se ve hoy o aplazar. D4-A, primero los pasos idénticos y después los visibles; frente a migrar todo junto por componente (la comparación píxel a píxel deja de servir de árbitro) o solo los idénticos. D5-A, escalas de letra, espacio y radio sacadas del uso (42 tamaños de letra a 7); frente a un token por valor actual o una escala nueva. D6-A, clases con nombres neutrales en español (`.btn`, `.campo`, `.opcion`, `.interruptor`…); frente a conservar `.onb-*` en Config y `.btn-google` como botón genérico. D7-A, el toast solo confirma éxitos; el error va junto al campo o como aviso dentro de la pantalla, sin `alert()`; frente a toast de error con color propio o dejarlo como está. Queda en la guía como regla y como deuda: se migra al tocar cada pantalla, fuera de estos pasos. D8-B, dos verdes: `--color-marca` para barras, interruptor, selección y foco, y `--color-accion`, más oscuro y ya en uso, para el fondo del botón primario y todo texto verde (blanco sobre el verde de marca da 3,39:1); frente a oscurecer el verde de marca o anotarlo como deuda. (4) **Migración, un bump al final de cada paso:** 1. colores a tokens (incluye renombrar las siete variables actuales); 2. `componentes.css`: se mueven los componentes compartidos, se borran las siete reglas de la entrada al hogar repetidas en `finanzas.css` y las clases sin uso (verificando antes que no se arman concatenando texto), y se renombran las clases de un solo componente; 3. estilos del JavaScript y de `index.html` a clases, y los umbrales del semáforo, hoy repetidos en `finanzas.js`, `analisis.js` y `presupuesto.js`, en una sola función; 4. las ocho variables (D3); 5. un color por rol: un solo ámbar y un solo verde claro, el gris de pistas a `--color-texto-suave`, el ahorro faltante en atención en vez de alerta, el interruptor apagado más oscuro (3:1) y el texto de error en `--color-alerta-texto`; 6. componentes unificados: un solo botón primario sobre `--color-accion`, el pie de los modales de Config, el código del hogar en DM Mono, el logo en *Bienvenido*, foco visible, hover solo con `@media (hover: hover)`, y el contenido de las franjas limitado a `--pagina-ancho`; 7. escalas de letra, espacio y radio y área táctil de 44 px; 8. mensajes y borrar (D9, D10, D12): los errores de validación pasan junto a su campo y los del sistema a un aviso dentro de la pantalla o la ventana, que no se cierra y conserva lo escrito; los dos `alert()` de arranque pasan a un aviso con **Reintentar** en la tarjeta del login; `guardarPresupuestoBase` deja de confirmar un guardado que falló; *Ya eres parte de «X»* pasa a *Ya eres parte del hogar «X»* (Jaime, en campo); se quitan el toast de gastos pendientes (lo dice la franja) y el de *Ajusta los valores en Config* (Config abre con *Presupuesto base* desplegado); el × sale de las filas de gastos y de ingresos extra, y *Borrar gasto* / *Borrar ingreso* pasan al modal de edición, en el lugar de *Cancelar*, con un toast *✓ … borrado* que deja deshacer. Los textos aprobados están en la bitácora (sesión "Sistema de diseño"). **Antes del paso 1:** un `fix` propio con su bump (`v2-38`) para que la barra global de *Cómo vamos* llegue a rojo (D11): el ancho se recorta en 100 %, el color no. Así la función única del semáforo del paso 3 nace correcta y su comparación sigue en 0. (5) **Árbitro de cada paso:** Chrome sin interfaz con Firebase simulado, en los flujos de las Fases 67 a 69 a 390 × 780 y 330 × 600. Los pasos 1 a 3 deben dar diferencia 0, la base simulada idéntica y ningún error de JavaScript. En los pasos 4 a 8, las diferencias solo pueden estar donde las lista la sección 4 del mockup. Después de cada paso visible, validación en el teléfono. (6) **Segunda parte de la sesión (Jaime ratificó las cuatro recomendaciones del asistente, 17 dic), para que nada quede fuera:** D9-A, los mensajes se migran en un paso 8, cuando ya existen los componentes de error; frente a hacerlo al tocar cada pantalla (sin fecha) o antes de DA-41 (CSS que el paso 6 reemplaza). D10-A, borrar desde el modal de edición, con Deshacer en el toast y sin confirmación; frente a dejar el × en la fila con Deshacer o confirmar cada borrado. D11-A, el `fix` de la barra global antes del paso 1; frente a meterlo en el paso 3 (deja de ser idéntico) o dejarlo así. D12, los textos de los mensajes, aprobados tal cual. **Origen:** bitácora, Fase 69 ("los estilos no tienen un solo dueño") y sesión "Sistema de diseño" (17 dic 2026), con la guía de VaEnCamino (`ui_implementation_guide.md`) como modelo de estructura, no de valores. Mockup aprobado: `docs/mockups/sistema-diseno.html` (Jaime, 17 dic, con la guía). | 🔲 Ratificada (17 dic 2026), sin construir |
| DA-42 | **Ingresos por persona: cada ingreso fijo tiene dueño por uid, los adicionales solo cuentan en su mes y viven aparte del presupuesto.** 🟡 **Propuesta, por ratificar con el mockup** (`docs/mockups/ingresos-y-reto.html`, sección 6; aquí va la opción recomendada de cada decisión, D-I1 a D-I8). **Origen:** validación de campo del segundo miembro (bitácora, 17 dic): los ingresos no tienen dueño, Config adivina de quién es cada uno buscando el nombre en la etiqueta y quien se une no tiene dónde poner su sueldo. Criterios de entrada de Jaime: los dos ven y editan los ingresos de los dos; el segundo ingreso del onboarding es de la pareja y pasa a ser suyo cuando se une; *Ingresos fijos del hogar*, *Adicionales* y *Total*, sin *Otros ingresos*; los adicionales cuentan solo en el mes en que se declaran. **Confirmado en código (`v2-37`), además del diagnóstico de la bitácora:** (a) nadie escribe `perfil/miembros` desde DA-37 (`crearHogar` deja `perfil: {_init: true}`), así que `buildIncomeFromPerfil` siempre da *Ingreso principal* + *Otros ingresos* y DA-11 no opera; (b) Config → Ingresos no es anual: muestra y guarda el mes navegado en *Cómo vamos* (`curM`); (c) al abrir un mes sin nodo, `loadFixed` copia todas las filas de ingreso y deja en 0 las no fijas, así que los adicionales del mes anterior reaparecen en $0; (d) declarar un adicional para otro mes sin nodo escribe ese mes con `defD()`: ese mes queda sin presupuesto; (e) *¿Quién pagó?* lee `miembros/{uid}/ingreso`, que nadie escribe, así que *Esperado según ingresos* y el veredicto no salen (lo que `producto.md` §7 da por hecho). (c) a (e) no se vieron en campo. **(1) Datos (D-I7):** los fijos siguen en `pl/{año}/{mes}/income`, cada fila con `duenio` (uid, o `"pareja"` mientras está por asignar) y `editadoPor` (`{uid, nombre, en}`) cuando la cambia alguien que no es el dueño. Los adicionales salen de `pl` a `hogares/{c}/adicionales/{año}/{mes}/{pushId}` (`{label, value, duenio, por, en}`; mes 0–11 como `pl`, DA-4): nunca se proyectan y declarar uno no crea un mes. `meta/pareja` (`{uid, nombre}`) resuelve el lugar por asignar cuando alguien lo reclama, sin reescribir los meses. Regla nueva para `adicionales`, como `daily` (escriben miembros); se prueba en el Rules Playground y se actualiza `docs/firebase-rules.json`. Nombres de campo finales al implementar. **(2) Config → Ingresos (D-I1, D-I2):** fijos agrupados por persona, con el nombre de `miembros` y no del texto; cualquiera edita cualquier fila, y si no es el dueño la fila lo dice (*Lo escribió Jaime · 16 dic*) y el modal lo avisa (*Anny verá que lo cambiaste tú*). Adicionales del año, cada uno con su insignia de mes (como DA-18), con *¿De quién?* en el modal. *Total mes* = fijos + *Adicionales del mes*, el mismo mes del *Total mes* de Presupuesto base. Borrar, desde el modal (D10). **(3) Onboarding, Ingresos (D-I3):** *¿Con cuánto cuentan cada mes?*; *Tu ingreso fijo* y, en En pareja y Familia, *El de tu pareja* / *El de quien organiza el hogar contigo* (opcional), que queda por asignar; si el otro miembro ya está, el campo lleva su nombre y su uid. *Reconfigurar* lee y escribe por dueño, no por posición (cambia el `setInc(0/1)` de DA-32); si alguien tiene más de un fijo, su campo muestra la suma y no se edita ahí. Más adultos agregan el suyo al unirse o en Config. **(4) Quien se une (D-I8):** si hay un ingreso por asignar, *Ya eres parte del hogar «X»* pasa a *Continuar →* y sigue *Unirse · 2 de 2*: En pareja, *¿Cuánto te entra cada mes?* con el valor puesto (ya es suyo: criterio 2); Familia, *¿Este ingreso es tuyo?* Sí / No, porque puede unirse otro adulto. **(5) *Tengo un ajuste* (D-I5):** Config con *Ingresos* y *Presupuesto base* abiertos y la fila propia marcada; sin toast. **(6) Banner y resumen (D-I6):** la cuenta del mes de DA-43 con el ingreso de cada uno bajo *Ingresan*. **(7) Hogares existentes (D-I4):** traducción al leer, sin reescribir Firebase, como DA-3 y DA-34: *Ingreso [Nombre]* → el miembro con ese primer nombre; *Ingreso principal* y *Salario* → `configuradoPor`, si no `creadoPor`; *Segundo ingreso* → por asignar (en En pareja con dos miembros, el otro); *Otros ingresos* con valor → adicional de su mes, sin dueño; en 0, desaparece; filas no fijas de `pl` → adicionales de su mes; lo que no coincide → por asignar, con *¿De quién es?* en Config. Se guarda con la forma nueva cuando el hogar guarde ese mes. Antes de construir: exportar SNBDPA y los hogares de prueba (*hipótesis* hasta verlo). **Cambia:** reemplaza DA-11; DA-32 en lo de ingresos (por dueño, sin *Otros ingresos*); DA-36 (*Ingresan* = fijos + adicionales del mes). No contradice DA-16: un adicional es un ingreso declarado, no un gasto real. *¿Quién pagó?* puede leer estos ingresos: se conecta en un paso propio después de construir esto. **Orden:** después del `fix` `v2-38` y de los ocho pasos de DA-41. | 🟡 Propuesta (17 dic 2026), por ratificar |
| DA-43 | **La cuenta del mes pone el ahorro primero, y el reto decide qué bloque de *Cómo vamos* va abierto.** 🟡 **Propuesta, por ratificar con el mockup** (`docs/mockups/ingresos-y-reto.html`; opción recomendada de D-A1 a D-A8). **Antecedente (D-A1):** en septiembre se descartó el ahorro como macro-categoría con % forzado (`producto.md` §10.5). Esto se reabre porque es otra cosa: no fuerza % y el ahorro sigue siendo categoría; cambia la presentación. La evidencia nueva es una contradicción de la propia app, confirmada en código (Fase 69): *Cómo vamos* pone el ahorro aparte (DA-19) y el resumen del onboarding, el banner y el *Total mes* de Config lo suman a los gastos. No es una segunda familia. **(1) La cuenta del mes (D-A2):** *Ingresan · Primero ahorran · Para gastar · Se van · Les queda* (Solo: *Ingresa · Primero ahorras · … · Te queda*), en un componente nuevo de la guía (`.cuenta`, G1) que reemplaza a *Tres cifras* y a la barra de % comprometido en el resumen del onboarding y en el banner del segundo miembro. *Se van* deja de incluir el ahorro; *Les queda* da el mismo número que hoy. Costo medido en el mockup: el banner pasa a 345 px de alto en 390 × 780 y a 381 en 330 × 600. **(2) *Cómo vamos* (D-A3):** la cifra grande es la última línea de la cuenta, en real: lo que entra este mes (fijos + adicionales, DA-42) − el ahorro planeado − lo gastado sin la categoría Ahorro. La barra sigue contra lo planeado sin ahorro (*de $X planeado*). Confirmado en código: hoy es presupuesto − gastado, con el ahorro en los dos, y los ingresos solo se usan si no hay presupuesto. **Riesgo aceptado si se ratifica:** cambia lo que significa el número central, validado en SNBDPA; un hogar con margen ve más que lo que le queda del plan. Lo contienen la barra y el semáforo; se valida en campo. **(3) El reto (D-A4, D-A5):** *el reto decide qué se destaca, no qué existe*, hecho regla: decide qué bloque va abierto, primero entre los bloques y debajo de lo que pide atención (cifra, barra, ahorro y categorías en ámbar o rojo); los demás existen para todos, plegados en *Más del mes* (sección plegable de la guía, también en *Cómo vamos*, G2). *invisible* → *En qué se va*; *justo* → *Cierre del mes* anterior (lugar y forma decididos; la regla de su propuesta concreta se itera aparte con meses reales de SNBDPA; confirmado en código que Análisis no propone qué ajustar); *acuerdo* → *Lo de cada uno* (aporte y pagado de cada uno, con los ingresos de DA-42); *ahorro* → la tarjeta del ahorro abierta; *sobregasto* → *La cuenta del mes*; sin reto, todo plegado. El responsable por categoría queda para una sesión propia, compartida con el Planeador. **(4) Meta de ahorro sugerida (D-A6):** en *El ahorro* del onboarding, para todos: *Una meta para empezar: $X, el 10 % de lo que les entra*, sin pasar de la mitad de lo que queda después de lo esencial y lo que pagan cada mes, redondeado; *Usar $X* la escribe; con el reto *ahorro* va arriba y en verde; si lo fijo se lleva todo lo que entra, no hay sugerencia. El 10 % es *hipótesis* de producto, no asesoría financiera. El faltante sigue en atención (guía §5). **(5) Esencial y ajustable (D-A7; cierra el punto 4 aplazado de DA-35):** por categoría, según la pantalla del onboarding donde se pregunta: *Lo esencial* (Vivienda, Alimentación), *Lo que pagan cada mes* (Transporte, Servicio Doméstico, Educación, Salud y Belleza, Seguros e Impuestos, Mascotas), *Lo que se puede ajustar* (Entretenimiento y Salidas, Regalos y Celebraciones, Vestuario); el ahorro aparte. Una constante junto al catálogo (DA-10), sin campo en Firebase. **(6) Reto por persona (D-A8; DA-37 lo dejó para esta sesión):** uno por hogar, como hoy. **Cambios a la guía, con el mockup:** G1 `.cuenta`; G2 sección plegable dibujada y en *Cómo vamos*, con `.destacado`; G3 fila de dato con segunda línea y estado *marcada*; G4 `.chico` dentro de cualquier aviso (el mockup de DA-41 ya lo usa); vocabulario en §8. **Cambia:** DA-19 (el ahorro sale también de la cifra grande y de la barra), DA-36 (*Se van* sin ahorro; las cifras siguen saliendo del presupuesto), DA-40 punto 4 no (la línea de valor sigue igual para todos). **Contraste con modelos de planeación (17 dic, misma sesión; pestaña 7 del mockup, con fuentes):** la regla 50/30/20 confirma el orden de la cuenta (*Para gastar* = ingresos − ahorro) y que el 10 % es un punto de partida (su referencia es 20 % entre ahorro y deudas); el aporte proporcional al ingreso confirma *Lo de cada uno*; los consejos sobre la prima confirman que los adicionales cuenten solo en su mes. Huecos: el reto *ahorro* no dice para qué se ahorra (D-A9: colchón de un mes de lo esencial, luego tres) y **la app no tiene deudas**, así que no puede calcular la carga financiera (cuotas ÷ ingreso; 30 % riesgo y 40 % vulnerabilidad según el Banco de la República). Propuesta, también por ratificar: categoría opcional *Deudas* con su total en *¿Qué más pagan cada mes?*, y la hipoteca y la cuota del carro marcadas como cuotas donde están (D-D1); las cuotas siguen en *Se van* y la carga aparece debajo de la cuenta solo desde 30 %, sobre los ingresos fijos (D-D2); sin plan de pago por ahora (D-D3). **Jaime (17 dic):** incluir el fondo de emergencia (D-A9) y que las deudas las cubra *Siempre llegamos justos* en lugar de un reto nuevo (D-D4); el bloque de *justo* (y de *sobregasto* en Solo) suma las cuotas y la carga desde 30 %, y su subtítulo pasa de *Siempre falta un poco* a *Falta plata o las cuotas no dejan respirar* (texto aprobado por Jaime). D-A9 y D-D4 quedan decididas; el resto de esta DA sigue por ratificar. Las D-D cambian el catálogo (DA-10) y pueden pasar a una DA propia al ratificarse. **Orden:** se construye con DA-42, después de los ocho pasos de DA-41. | 🟡 Propuesta (17 dic 2026), por ratificar |

---

## 10. Limitaciones Conocidas

### save() — last-write-wins en edición concurrente (B2)

`save()` en `finanzas.js` hace un `set` completo del nodo mensual `pl/[año]/[mes]/`. Si dos miembros del hogar editan el presupuesto en Config simultáneamente, el último en guardar pisa los cambios del primero (debounce de 800ms no es suficiente para cubrir este escenario).

**Impacto real:** muy bajo. Config lo configura típicamente una sola persona. Para que ocurra el conflicto ambos miembros deben estar en Config al mismo tiempo editando campos distintos.

**Solución futura:** migrar `save()` a `update()` por ítem o por categoría en lugar de `set` completo del objeto.

### Unirse a un hogar solo exige conocer el código

`miembros/$uid` deja que cualquier usuario autenticado se agregue a sí mismo a un hogar, así que el código de 6 caracteres funciona como contraseña. Hasta la Fase 51 los códigos se podían leer en `metricas/eventos` con cualquier cuenta; eso se cerró. Lo que queda es el diseño: quien obtenga un código por otra vía puede unirse y leer el hogar.

**Solución futura:** invitación aprobada por el creador del hogar. Es rediseño de producto; conviene resolverlo cuando el Planeador traiga al segundo miembro.

### `admin.html` lee todos los eventos (T2)

El dashboard trae `metricas/eventos` completo en cada carga, sin límite. Medido en Dic 2026 (Fase 54): 482 eventos en 186 días, 61 KB, 0,19 s. Se acepta así, porque los acumulados del dashboard (gastos del piloto, hogares desde su entrada, semanas de registro) necesitan todo el historial, y una ventana de tiempo los rompería.

**Umbral para revisarlo:** más de 20.000 eventos, o que el dashboard tarde más de 3 segundos en cargar. **Solución entonces:** totales precalculados en Firebase en lugar de contar eventos.

---

## 11. Migración Anny1130 — v1 → v2.0

**Estado:** ✅ Ejecutada. Los datos de `pl/Anny1130/2026/` fueron migrados a `hogares/SNBDPA/pl/2026/`.

---

## 12. PWA

```json
{
  "name": "Organiza2",
  "short_name": "Organiza2",
  "start_url": "./index.html",
  "display": "standalone",
  "background_color": "#F5F3EE",
  "theme_color": "#1D9E75"
}
```

---

*Organiza2 — Arquitectura Técnica v2.5 | Junio 2026*
