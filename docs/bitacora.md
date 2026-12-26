# 📓 Organiza2 — Bitácora Técnica v2.3

> Historial completo de desarrollo, decisiones y aprendizajes
> Abril — Junio 2026

---

## 1. Resumen Ejecutivo

| ✅ Logros | 🔲 Pendientes post-piloto |
|-----------|--------------------------|
| App PWA en producción | Exportar mes a PDF |
| Login Google + Firebase Auth (Etapa A) | Exportar año a Excel |
| Modelo de Hogar + código invitación (Etapa B) | Feedback in-app con Discord |
| Migración datos a hogares/ (Etapa C) | Indicador ítems variables por mes |
| **Piloto activo — Junio 2026 ✅** | Orden categorías por frecuencia |
| Finanzas v2 arquitectura modular (Etapa D) | |
| Migración Anny1130 → hogares/SNBDPA/ ✅ | |
| Etapa E completa ✅ | |
| Tab Resumen rediseñado — solo lectura ✅ | |
| Semáforo por categoría ✅ | |
| Pantalla login con logo ✅ | |
| Config limpio — sin residuos v1 ✅ | |
| REGLAS_IA.md creado ✅ | |
| Proyecto Claude con todos los archivos ✅ | |
| Bloque 1: íconos globales utils.js + index.html ✅ | |
| Bloque 4: renderHormiga() real ✅ | |
| Bloque 2: onboarding presupuesto.js ✅ | |
| Bloque 3: rediseño tab Config ✅ | |
| fix: Vestuario y Regalos en defD() y migrateCategories() ✅ | |
| fix: onboarding P4 — servicios/transporte va a ítem principal ✅ | |
| fix: Config modal — selector de mes para ítems de fecha fija ✅ | |
| feat: Tendencia rediseñada — daily incluido, barras dobles, promedio ✅ | |
| fix: iOS decimal — todos los inputs ya correctos ✅ | |
| fix: Servicio Doméstico en Tab Hoy (DAILY_ITEMS) ✅ | |
| feat: Ahorro fijo arriba en Resumen — después de Ingresan/Gastado ✅ | |
| feat: ¿Quién ha pagado? — sección nueva al final del Resumen ✅ | |
| fix: dailyTotals normaliza catKey sin emoji — Resumen correcto ✅ | |
| feat: Ingresos adicionales por miembro en Config ✅ | |
| feat: C3 — P1.5 flags de perfil, filtro categorías/ítems por hogar ✅ | |
| fix: Bug #23 — onboarding soltero muestra un solo campo de ingreso ✅ | |
| feat: Mi hogar con tipo + botones "Actualizar categorías" / "Cambiar tipo" ✅ | |
| fix: Tab Hoy filtra ítems de vehículo según tieneVehiculo ✅ | |
| fix: Tab Resumen usa categorías filtradas por perfil ✅ | |
| fix: abrirCompletarPerfil no sobreescribe ingresos (_soloFlags) ✅ | |
| fix: Bug #40 — renderHormiga categorías sin emoji duplicado ni nombre v1 ✅ | |
| fix: Bug #41 — P1.5 header simple y "Guardar cambios" en flujos _solo ✅ | |
| fix: Bug #42 — "Actualizar mi hogar" (P1+P1.5) y "Reconfigurar presupuesto 🧹" ✅ | |
| fix: Bug #43 — barra progreso 1-4, sin barra P1/P1.5, 3 flujos Config ✅ | |
| fix: `who` usa nombre canónico del hogar en lugar de displayName Google ✅ | |
| feat: tab "Resumen" renombrado a "Cómo vamos" — diseño simplificado ✅ | |
| feat: barra de progreso gastado/presupuesto reemplaza mini cards ✅ | |
| feat: semáforo muestra solo rojos/amarillos + "El resto van bien" ✅ | |
| feat: sub-tab "¿Quién pagó?" en Análisis — balance proporcional por ingresos ✅ | |
| fix: A2 eduFlag — Pareja/Soltero no guardan tieneEducacion:true ✅ | |
| fix: A3 — filtro C3 aplicado en Config y Semáforo ✅ | |
| fix: C2 _soloHogar huérfano eliminado de _tpl15 ✅ | |
| fix: C5 textos — Registren y desglosas ✅ | |
| feat: Servicio Doméstico — Intereses Cesantías, Cesantías, Prima Junio/Dic + DA-10 ✅ | |
| refactor: inline styles → CSS — index.html de 51 a 19 atributos style ✅ | |

---

## 2. Cronología de Desarrollo

### 📅 Fases 1-6 — v1.x (Abril — Mayo 2026)
*(ver versiones anteriores de la bitácora)*

### 📅 Fase 7 — Auditoría estratégica y redefinición v2.0 (Junio 2026)

**Decisión:** Organiza2 no es una app financiera. Es una plataforma de decisiones familiares.
Lema redefinido: *"Organizamos tu vida en pareja."*

- El Hogar pasa a ser la entidad principal (DA-0)
- Módulos redefinidos: Finanzas · Planeador · Alimentación
- Regla de validación: no construir Planeador ni Alimentación hasta validar Finanzas v2 con familias reales

**Documentos generados:** `producto_v2_3.md`, `arquitectura_v2_3.md`, `README_v2_3.md`, `bitacora_v2_3.md`

### 📅 Fase 8 — v2.1 / Etapas A-D (Junio 2026)

- **Etapa A:** Login Google con Firebase Auth
- **Etapa B:** Modelo de Hogar — crear/unirse por código de invitación
- **Etapa C:** Migración de datos a `hogares/[codigoHogar]/`
- **Etapa D:** Finanzas v2 reconstruida con arquitectura modular (14 archivos JS)

**Estado:** App en producción en `organiza2.github.io/hogar`
**Hogar activo:** SNBDPA ("Ibarra Masso") — 2 miembros (Jaime + Anny)

### 📅 Fase 9 — Diseño del Presupuesto Base y Onboarding (Junio 2026)

Sesión de diseño antes de implementar Etapa E. Decisiones principales:
- DA-10: dos niveles de detalle (presupuesto agrupado vs registro diario detallado)
- 10 categorías oficiales v2.0
- Catálogo DAILY_ITEMS: 56 ítems
- Onboarding conversacional: *"¿Cómo es su hogar?"* antes de cualquier número
- Nota obligatoria en "Otros"
- DA-11: ingresos dinámicos desde perfil

### 📅 Fase 10 — Etapa E implementada (Junio 2026)

**Lo que se construyó:**
- `defD()` v2.0 — 10 categorías oficiales
- `DAILY_ITEMS` — 56 ítems para registro diario, separado de `defD()`
- `calcPresupuestoBase(item, mes)` — función canónica de frecuencias (DA-8)
- `buildIncomeFromPerfil(perfil)` — ingresos dinámicos desde perfil (DA-11)
- Onboarding 5 pantallas + resumen conversacional
- Sección Presupuesto Base en tab Config
- Banner miembro 2 "¿Estás de acuerdo?"
- Nota obligatoria al elegir "Otros" en registro diario
- Selector de 2 niveles en tab Hoy (categoría → ítem)

### 📅 Fase 11 — Tab Resumen rediseñado (Junio 2026)

**Solución:**
- Solo lectura — sin inputs
- Número grande de disponible como protagonista (verde/rojo)
- Semáforo por categoría: rojo / amarillo (>85%) / verde
- Ahorro siempre expandido con "✓ cumplido"
- Orden: rojo → amarillo → ahorro cumplido → verde → sin presupuesto

**Archivos modificados:** `js/finanzas.js`, `js/ui.js`, `index.html`

### 📅 Fase 12 — Pantalla de login rediseñada (Junio 2026)

- Logo oficial `logo.png`
- Beneficios: ✅ Saben en qué se va el dinero / ✅ Deciden juntos, sin sorpresas / ✅ Paz mental a fin de mes

**Archivos modificados:** `css/login.css`, `index.html`

### 📅 Fase 13 — Bugs post-integración y limpieza Config (Junio 2026)

Ver sección 3 — Registro de Bugs.

**Decisión de Config (DA-16):** El tab Config solo muestra configuración del hogar y presupuesto base.

### 📅 Fase 14 — Regla de Oro y proyecto Claude (Junio 2026)

- Creado `REGLAS_IA.md` en la raíz del repo
- Todos los archivos del proyecto subidos al proyecto Claude
- Regla de Oro establecida: siempre preguntar si el archivo está actualizado antes de modificarlo

### 📅 Fase 15 — Sesión de diseño y refactoring íconos (Junio 2026)

**Sesión de diseño completa antes de implementar:**
- Mockup tab Config aprobado — secciones colapsables, modal por categoría, Reconfigurar 🧹
- Mockup Hormiga real aprobado — filtro por umbral, insight dinámico, categorías con conteo
- Revisión completa de íconos — 7 cambios globales aprobados + 10 cambios onboarding
- Revisión completa de textos onboarding — corrección singular/plural, función `_tx()`
- Eliminación opción Mixto P1, opción P2 dinámica según tipoHogar

**Implementado (Bloque 1 y 4):**
- `utils.js` — 5 íconos ICONS + 5 claves DAILY_ITEMS
- `index.html` — tab Hoy 💰→✏️, sub-tab Tendencia 📈→📉
- `analisis.js` — `renderHormiga()` reescrita con lógica real (umbral $20.000)

### 📅 Fase 16 — Bloque 2: onboarding presupuesto.js (Junio 2026)

**Cambios implementados en `presupuesto.js`:**

| # | Cambio |
|---|--------|
| 1 | `_tx(singular, plural)` — función nueva, devuelve singular si `tipoHogar === 'soltero'` |
| 2 | P1: eliminado botón Mixto |
| 3 | P1: textos fijos en singular ("tu hogar", "para ti") — P1 aún no conoce tipoHogar |
| 4 | P2: emoji `💭→🤔` |
| 5 | P2: ícono opción `invisible` `🌫️→💸` |
| 6 | P2: opción `acuerdo` dinámica — soltero ve `😰 Gasto más de lo que gano` |
| 7 | P2: opciones `justo` y `ahorro` con `_tx()` |
| 8 | P2: título y subtítulo con `_tx()` |
| 9 | P3: título y subtítulo con `_tx()` |
| 10 | P4: emoji `🏠→📌` |
| 11 | P4: cuota vehículo `🚗 Cuota crédito del vehículo` → `💳 Cuota del vehículo` |
| 12 | P5: emoji `🛒→🎢` |
| 13 | P5: subtítulo con `_tx()` |
| 14 | P5: `🍽️→🧺` mercado, `🎬→🍿` entretenimiento, `💰→🐷` ahorro |
| 15 | P5: `¿Cuánto quieres/quieren guardar?` con `_tx()` |
| 16 | Resumen: `Ingresa/Ingresan`, `Te queda/Les queda`, insights con `_tx()` |

### 📅 Fase 17 — Bloque 3: rediseño tab Config (Junio 2026)

**Diseño:** mockup aprobado antes de implementar — secciones colapsables, acordeón por categoría, modales de edición.

**Cambios en `index.html`:**
- Tab Config reemplazado — 4 secciones colapsables (`cfg-sec`): Mi hogar, Ingresos, Presupuesto base, Cerrar sesión
- Nuevos contenedores: `#hogarInfo`, `#ingresosConfig`, `#budgetConfig`
- Modal editar categoría (`#cfgCatModal`) con título dinámico y body generado por JS
- Modal editar ingreso (`#cfgIngModal`) con input de monto
- Eliminado: `danger-sec`, `btn-danger`, `cleanDuplicates` del HTML

**Cambios en `ui.js`:**
- `renderConfigHogar()` reescrita — chips de miembros con avatar de iniciales
- `cfgToggle(id)` nueva — colapsa/expande secciones Config
- `renderIngresosConfig()` nueva — lista de ingresos con ✏️ por fila
- `go('c')` actualizado — llama `renderIngresosConfig()` además de las existentes

**Cambios en `presupuesto.js`:**
- `renderConfigPresupuesto()` reescrita — acordeón por categoría, categorías sin definir atenuadas, footer con total + Reconfigurar
- `cfgCatToggle(ci)` nueva — abre/cierra acordeón de categoría
- `abrirModalCategoria(ci)` nueva — modal con inputs de budget + selector de frecuencia por ítem
- `cerrarModalCategoria()` nueva — cierra modal y refresca Config
- `updFrecuencia(ci, ri, val)` nueva — actualiza frecuencia de ítem y guarda
- `abrirModalIngreso(i)` nueva — modal para editar monto de ingreso
- `cerrarModalIngreso()` / `guardarModalIngreso()` nuevas

**Cambios en `presupuesto.css`:**
- Estilos viejos de Config reemplazados completamente
- Nuevas clases: `cfg-sec`, `cfg-sec-hdr`, `cfg-sec-body`, `cfg-collapsed`, `cfg-chev`

### 📅 Fase 18 — Revisión técnica pre-piloto y fixes onboarding/Config (Junio 2026)

**Problemas identificados y resueltos:**

| # | Problema | Fix |
|---|----------|-----|
| C1 | Servicios del hogar se dividía en 3 partes iguales | Valor completo a `Agua y Energía`, Gas e Internet en $0 |
| C2 | Modal Config no permitía cambiar mes en ítems de fecha fija | Selector de mes (Ene–Dic) cuando ítem tiene `months[]` |
| C4 | Labels de servicios/transporte en P4 no aclaraban que era estimado | Badge "total estimado — lo desglosás en Config" |

**Aprendizaje clave:** El onboarding recoge estimados agrupados. Config recoge el detalle real.

### 📅 Fase 19 — Tendencia rediseñada + confirmación fix iOS (Junio 2026)

**Fix iOS decimal:** Todos los inputs ya tenían `type="text" inputmode="decimal"` — sin cambios.

**`renderTendencia()` reescrita en `analisis.js`:**
- Incluye gastos `daily/` — carga en paralelo con nodo mensual
- Tarjetas resumen: promedio 5 meses anteriores vs mes actual + delta %
- Barras dobles: sólida = gastos · con borde = ingresos
- Color semáforo, leyenda, insight dinámico al final

### 📅 Fase 20 — Revisión pre-piloto producción + parche budgets SNBDPA (Junio 2026)

Sesión de validación en producción y resolución de problemas específicos del hogar SNBDPA.

### 📅 Fase 21 — Fix definitivo Config budget anual (Junio 2026)

**Fix definitivo — `renderConfigPresupuesto()` convertida a `async`:**
- Carga los 12 meses del año en paralelo con `Promise.all`
- Construye `budgetAnual = { 'CatName|ItemLabel': maxBudget }` con el valor máximo de cualquier mes
- `getBudget(catName, itemLabel, fallback)` reemplaza el acceso directo a `r.budget`

**Archivo:** `js/presupuesto.js`
**Commit:** `fix: Config carga budget anual — ítems fecha fija muestran valor real (DA-18)`

### 📅 Fase 22 — Pre-piloto: Resumen mejorado + Servicio Doméstico en Tab Hoy (Junio 2026)

**Contexto:** Sesión de revisión pre-piloto a partir de nota de voz con hallazgos del usuario. Se identificaron bugs reales y se aprobaron mejoras de UX mediante mockups antes de implementar.

**Hallazgos identificados:**

| # | Hallazgo | Tipo | Decisión |
|---|----------|------|----------|
| H1 | Servicio Doméstico no aparece en Tab Hoy | Bug | Fix inmediato |
| H2 | dailyTotals acumulaba con clave con emoji — no coincidía con c.name | Bug | Fix inmediato |
| H3 | Ahorro enterrado en semáforo, sin prominencia | UX | Fix inmediato — sube a posición fija |
| H4 | Sin visibilidad de quién está pagando | Feature | Implementado — sección nueva al final del Resumen |
| H5 | Ingresos adicionales / bonos no existen en v2.2 | Feature | Pendiente — próxima sesión |
| H6 | Onboarding no activa/desactiva categorías por tipoHogar | Feature | Pendiente — pre-piloto |

**Mockups aprobados antes de implementar:**
- Tab Resumen completo: disponible → Ingresan/Gastado → Ahorro fijo → semáforo → ¿Quién ha pagado?
- Tres iteraciones hasta aprobación final

**Cambios implementados:**

`js/utils.js`:
- Agregada clave `'🤝 Servicio Doméstico'` a `DAILY_ITEMS` con ítems: Salario empleada, Salario niñera, Prestaciones, Otros

`js/daily.js` — `syncDailyMonth()`:
- `catKey` ahora normaliza quitando emoji inicial con `.replace(/^\S+\s/, '')` antes de acumular en `dailyTotals`
- Garantiza que `dailyTotals['Servicio Doméstico']` coincida con `c.name` en `renderResumen()`

`js/finanzas.js`:
- `renderResumen()` refactorizada: Ahorro sale del orden de categorías, se renderiza en bloque fijo `#rAhorro` entre mini cards y semáforo
- Semáforo ahora excluye Ahorro — orden: rojo → amarillo → verde → sin presupuesto
- Nueva función `renderQuienPago()` — lee `daily/[año]/[mm]` completo, acumula por `v.who`, renderiza en `#rQuienPago` con barra proporcional, monto y % por miembro. Se oculta si no hay registros.

`index.html`:
- Agregado `<div id="rAhorro">` entre mini cards y `#resumenCats`
- Agregado `<div id="rQuienPago">` después de `#resumenCats`

**Archivos modificados:** `js/utils.js`, `js/daily.js`, `js/finanzas.js`, `index.html`
**Commit sugerido:** `feat: Resumen mejorado — ahorro arriba, quién pagó, fix Servicio Doméstico Tab Hoy`

### 📅 Fase 23 — Ingresos adicionales por miembro en Config (Junio 2026)

**Contexto:** Identificado en auditoría de nota de voz. En v1 existían ingresos adicionales (bonos, primas). En v2.2 se perdieron al reconstruir `buildIncomeFromPerfil()`. Las familias piloto necesitan poder registrar bonos e ingresos variables mes a mes.

**Decisiones de diseño:**
- Ingreso adicional vive en Config → Ingresos, no en Tab Hoy (DA-16: Config es configuración del mes)
- Agrupado por miembro — cada persona tiene su bloque independiente
- Es variable: solo vive en el mes activo (`curM`), no se proyecta
- Campo libre de nombre (Bono junio, Freelance, Arriendo…) + monto
- Editable y eliminable después de creado
- Identificado en `D.income` con flags `extra: true` y `quien: nombre`

**Cambios implementados:**

`js/ui.js` — `renderIngresosConfig()` refactorizada:
- Agrupa ingresos por miembro leyendo `perfil.miembros`
- Separa fijos (`!r.extra`) de adicionales (`r.extra`)
- Muestra badges "fijo" / "+ extra" por fila
- Botón ✏️ en fijos, botón ✏️ + × en extras
- Botón "＋ Agregar ingreso — [Nombre]" por miembro
- Ingresos sin miembro asignado (v1 legacy) aparecen al final sin badge

`js/presupuesto.js` — nuevas funciones:
- `abrirModalIngresoExtra(quien)` — abre modal con campos nombre + monto
- `cerrarModalIngresoExtra()` — cierra modal
- `guardarModalIngresoExtra()` — agrega `{ label, value, extra:true, quien, fixed:false }` a `D.income`, llama `recalc()` y `save()`
- `eliminarIngresoExtra(i)` — hace `splice` en `D.income`, llama `recalc()` y `save()`

`index.html`:
- Nuevo modal `#cfgIngExtraModal` con campos: nombre libre + monto + hint "Solo aplica para este mes"

`css/presupuesto.css`:
- Nuevas clases: `.cfg-member-section`, `.cfg-member-lbl`, `.cfg-member-divider`, `.cfg-income-badge`, `.cfg-income-extra`, `.cfg-del-btn`, `.cfg-agregar-btn`

**Archivos modificados:** `js/ui.js`, `js/presupuesto.js`, `index.html`, `css/presupuesto.css`
**Commit:** `feat: ingresos adicionales por miembro en Config — modal agregar/editar/eliminar`

---

*(bugs #1 al #13 — ver versiones anteriores)*

**Bug #14 — Tarjetas verdes del Resumen sin contraste**
- **Fix:** `var(--color-bg)` → `var(--color-surface)` en `renderResumen()`

**Bug #15 — `calcPresupuestoBase` not defined**
- **Fix:** Reconstruir `finanzas.js` combinando ambas versiones
- **Aprendizaje:** Siempre pedir el archivo actual antes de modificarlo → DA-17

**Bug #16 — Config con contenido duplicado (v1 + v2)**
- **Fix:** Eliminar bloques v1 del `index.html` + quitar `renderExpSecs()` de `go('c')`

**Bug #17 — Nombres de categorías cortados en Resumen**
- **Fix:** Función `displayName(name)` con regex Unicode en `finanzas.js`

**Bug #18 — Orden del semáforo incorrecto**
- **Fix:** Ordenar antes de renderizar: `[...rojos, ...amarillos, ...ahorroCumplido, ...verdes, ...sinBud]`

**Bug #19 — Nombres de miembros no aparecen en tab Config**
- **Causa:** `crearHogar()` y `unirseHogar()` nunca persistían `nombre` ni `email`
- **Fix:** `app.js` guarda `{ nombre, email }` en `window.CURRENT_USER`; `hogar.js` escribe al crear/unirse; parche en `onHogarReady()` para hogares existentes

**Bug #20 — Vestuario y Regalos y Celebraciones ausentes en hogares migrados de v1**
- **Fix:** bloque `newCats` en `migrateCategories()` + ambas categorías en `defD()`

**Bug #21 — Servicio Doméstico ausente en Tab Hoy**
- **Causa:** `DAILY_ITEMS` en `utils.js` no incluía la clave `'🤝 Servicio Doméstico'`
- **Fix:** Agregada la clave con ítems: Salario empleada, Salario niñera, Prestaciones, Otros

**Bug #22 — dailyTotals no coincidía con c.name en Resumen**
- **Causa:** `syncDailyMonth()` acumulaba usando `v.category` con emoji pero `renderResumen()` busca por `c.name` sin emoji
- **Fix:** Normalizar `catKey` con `.replace(/^\S+\s/, '')` antes de acumular

**Bug #23 — Onboarding P3 mostraba dos campos de ingreso para hogar Soltero**
- **Causa:** `_tpl3()` siempre renderizaba dos campos sin verificar `tipoHogar`
- **Fix:** Condicionar segundo campo con `!esSoltero`

**Bug #24 — `guardarPresupuestoBase` sobreescribía ingresos al completar perfil**
- **Causa:** `_aplicarOnbDataAD()` se ejecutaba con `inc1/inc2` vacíos al venir de `abrirCompletarPerfil`
- **Fix:** Flag `_soloFlags: true` omite `_aplicarOnbDataAD()` y `save()` — DA-20

**Bug #25 — Ingresos SNBDPA borrados por `save()` prematuro**
- **Fix:** Restaurados manualmente vía consola del navegador con `db.ref(...).set([...])`

**Bug #26 — `onbNext` navegaba a P2 aunque `_soloFlags: true`**
- **Fix:** Detectar `_soloFlags` en `onbNext` y llamar `guardarPresupuestoBase()` directo

**Bug #27 — Toggle switch apagado invisible**
- **Causa:** `background: var(--color-border-secondary)` era casi transparente
- **Fix:** Color explícito `#B4B2A9`

**Bug #28 — `onclick="onbToggle(key, this)"` no funcionaba en móvil**
- **Fix:** `id="sw-${key}"` en cada switch + `getElementById('sw-' + key)` en handler

**Bug #29 — `renderResumen` usaba `D.categories` sin filtrar**
- **Fix:** Usar `window._catsFiltradas` calculado en `renderAll()`

**Bug #30 — `populateItemSel` no filtraba ítems de vehículo**
- **Fix:** Lista `ITEMS_VEHICULO` y filtro por `tieneVehiculo` en `populateItemSel()`

**Bug #31 — Campo `tipo` en Firebase vs `tipoHogar` en código**
- **Fix:** Fallback `meta.tipo || meta.tipoHogar` en todas las lecturas

**Bug #32 — Nombres de miembros en mayúsculas (ANNY)**
- **Fix:** Comparación `.toLowerCase()` + capitalizar primer letra en display

---

### 📅 Fase 24 — C3 completo: filtro de categorías por perfil del hogar (Junio 2026)

**Decisiones clave:**
- P1.5 nueva pantalla entre P1 y P2 con 4 toggles: Vehículo, Servicio Doméstico, Educación (solo Familia), Seguros
- Flags en `hogares/[codigo]/perfil/`: `tieneVehiculo`, `tieneEmpleada`, `tieneEducacion`, `tieneSeguros`, `perfilCompleto`
- Transporte siempre visible — sin vehículo muestra solo "Transporte público" y "Otros"
- Hogares existentes: banner azul "Completa tu perfil" una sola vez al propietario
- Config → Mi hogar: "Actualizar categorías" (P1.5) y "Cambiar tipo de hogar" (onboarding completo)
- Botón "Reconfigurar 🧹" eliminado del footer de Presupuesto base

**Archivos modificados:** `js/presupuesto.js`, `js/app.js`, `js/finanzas.js`, `js/daily.js`, `js/ui.js`, `css/presupuesto.css`, `index.html`

---

## 4. Decisiones Arquitecturales

*(DA-0 al DA-13 — ver arquitectura_v2_3.md)*

**DA-14:** Tab Resumen es solo lectura — sin inputs.
**DA-15:** Login con logo oficial `logo.png`.
**DA-16:** Config solo muestra configuración — no gastos reales del mes.
**DA-17:** Siempre pedir el archivo actual antes de modificarlo — ver `REGLAS_IA.md`.
**DA-18:** Config es una vista de configuración anual — nunca filtrar ítems de fecha fija por el mes actual.
**DA-19:** Ahorro es un indicador de primer nivel en el Resumen — siempre visible en posición fija, no mezclado con el semáforo de categorías.
**DA-20:** `_soloFlags: true` en `_onbData` indica flujo de solo actualización de flags — nunca llama `_aplicarOnbDataAD()` ni `save()`.

---

## 5. Deuda Técnica

### 🟡 Prioridad Media — Post-piloto
- Indicador visual de ítems que varían por mes (cesantías, SOAT, predial) en Config
- Exportar mes a PDF
- Exportar año completo a Excel
- Presupuesto Base se aplica automáticamente al crear mes nuevo
- Feedback in-app conectado a canal Discord
- Orden de categorías e ítems por frecuencia de uso
- Modales inyectados desde JS en lugar de HTML estático (escalabilidad)

### 🟢 Prioridad Baja
- Modo oscuro
- Comparar mes actual vs mismo mes año anterior
- Historial de cambios en presupuesto por ítem
- Bug #23 verificar con cuenta nueva de Google (soltero real)

---

## 6. Aprendizajes Clave

> **Siempre pedir el archivo actual antes de modificarlo.**

> **No rehacer lo que funciona.** Cambios quirúrgicos, no rewrites completos.

> **Mockupear antes de implementar.** Iteraciones en minutos vs horas de commits.

> **Config es configuración, no edición de gastos.**

> **Una mamá mira colores, no números.**

> **El logo en el login comunica identidad. Un emoji no.**

> **Documentar los textos aprobados en la bitácora.**

> **Config es configuración anual, no vista mensual.** — DA-18.

> **Los scripts one-shot de parche son la herramienta correcta para migrar datos puntuales.**

> **El ahorro no es una categoría más — es el primer indicador de disciplina financiera.** — DA-19.

> **Las notas de voz del usuario son auditorías de producto.** Procesarlas sistemáticamente antes de cada piloto.

> **`_soloFlags` es el patrón correcto para flujos parciales del onboarding.** Nunca asumir que un flujo parcial puede llamar funciones de guardado completo — DA-20.

> **Siempre verificar en Firebase antes de asumir pérdida de datos.** Los datos pueden estar intactos aunque la UI no los muestre.

---

## 7. Historial de Commits

| Hash | Descripción |
|------|-------------|
| *(ver commits anteriores)* | Etapas A-D |
| 0bf4024 | feat: Etapa E — Presupuesto Base, onboarding 5 pantallas, DAILY_ITEMS |
| [confirmar] | feat: Resumen mejorado — ahorro arriba, quién pagó, fix Servicio Doméstico Tab Hoy |
| [confirmar] | feat: ingresos adicionales por miembro en Config — modal agregar/editar/eliminar |
| [confirmar] | fix: P3 onboarding oculta segundo ingreso para hogar Soltero |
| [confirmar] | feat: C3 onboarding P1.5 — flags perfil, filtro categorias por hogar, completa tu perfil |
| [confirmar] | fix: abrirCompletarPerfil guarda directo desde P1.5 sin navegar resto del onboarding |
| [confirmar] | fix: toggles P1.5 usan id fijo y getElementById para compatibilidad movil |
| [confirmar] | fix: toggle switch apagado color gris explicito para mayor contraste |
| [confirmar] | fix: renderResumen usa categorias filtradas por perfil del hogar |
| [confirmar] | fix: Tab Hoy filtra items de vehiculo en Transporte segun tieneVehiculo |
| [confirmar] | fix: Transporte sin vehiculo muestra solo Transporte publico y Otros |
| [confirmar] | feat: Mi hogar con tipo + botones actualizar categorias y cambiar tipo de hogar |
| [confirmar] | fix: espaciado cfg-info-row y eliminar boton Reconfigurar de presupuesto base |
| — | docs: marcar pendientes pre-piloto como resueltos — README actualizado a v2.3 |
| — | chore: simplificar título de la app |
| — | ui: reemplazar marca Finanzas por Organiza2 en topbar y manifest |

---

## Fase 25 — Alineación de identidad de marca (Junio 2026)

**Contexto:** Revisión pre-piloto de coherencia entre la visión del producto ("Organiza2 no es una app financiera") y los artefactos visibles al usuario.

**Hallazgos:**
- `<title>` decía "Organiza2 — Finanzas" → desalineado con identidad redefinida
- Topbar mostraba "💰 Finanzas" → primer impacto visual incorrecto
- `manifest.json` tenía `name: "Finanzas — Organiza2"` y `description: "Control de Finanzas Familiares"`
- Documentación (`producto_v2_3.md`, `README_v2_3.md`) desactualizada respecto al estado real

**Cambios aplicados:**
- `index.html`: `<title>` → `Organiza2`; topbar → ícono `icono-181.png` + "Organiza2"
- `manifest.json`: `name` → "Organiza2"; `description` → "Organizamos tu vida en pareja."
- `docs/README_v2_3.md`: versión v2.2 → v2.3; tabla de módulos completada con C3, Config, Análisis
- `docs/producto_v2_3.md`: Sección 11 — pendientes pre-piloto marcados como ✅ resueltos

**Promesas del login validadas:** Las tres promesas ("Saben en qué se va el dinero", "Deciden juntos sin sorpresas", "Paz mental a fin de mes") están alineadas con la visión. No requieren cambio.

**Decisión:** La identidad visible de la app ahora es coherente con la visión de plataforma de organización familiar, no app financiera.

---

## Fase 26 — Bugs pre-piloto resueltos (Junio 2026)

**Contexto:** Revisión exhaustiva antes del lanzamiento del piloto. Detectados y resueltos 6 bugs funcionales y 2 de diseño.

### Commits
| Commit | Descripción |
|--------|-------------|
| — | fix: bugs pre-piloto — onboarding, Config, ingresos, transporte |
| — | docs: Fase 26 — bugs pre-piloto resueltos |

### Bugs resueltos

**Bug #33 — P1 onboarding sin botón Cancelar**
- **Causa:** `_tpl1()` solo tenía botón "Continuar", sin forma de cerrar el modal
- **Fix:** Agregado botón Cancelar en footer de P1
- **Archivo:** `presupuesto.js`

**Bug #34 — `defD()` Transporte incompleto**
- **Causa:** Solo tenía Gasolina y Transporte público — faltaban Peajes, Parqueadero, Mantenimiento, Cuota crédito
- **Fix:** Agregados los 4 ítems faltantes en `defD()`
- **Archivo:** `finanzas.js`

**Bug #35 — Restaurantes en Alimentación**
- **Causa:** `defD()` heredado de v1 tenía Restaurantes en Alimentación
- **Fix:** Eliminado de Alimentación — pertenece a Entretenimiento
- **Archivo:** `finanzas.js`
- **Nota SNBDPA:** requiere limpieza manual en Firebase

**Bug #36 — Modal Config no muestra ítems de fecha fija**
- **Causa:** `abrirModalCategoria` usaba solo `D` (mes actual) — ítems con `months[]` de otros meses no aparecían
- **Fix:** Modal cruza `defD()` + `D`; ítems de otro mes se muestran deshabilitados con badge del mes
- **Archivo:** `presupuesto.js`

**Bug #37 — Onboarding no precarga valores al reconfigurar**
- **Causa:** `_leerDActual()` tenía 3 labels incorrectos: `Arriendo / Hipoteca`, `Combustible`, `Ahorro programado`
- **Fix:** Corregidos a `Hipoteca / Arriendo`, `Gasolina`, `Ahorro mensual`
- **Archivo:** `presupuesto.js`

**Bug #38 — Ingresos adicionales aparecen antes del ingreso base**
- **Causa:** `r.quien === mbr.nombre` fallaba por diferencias de capitalización (ANNY vs Anny)
- **Fix:** Comparación normalizada con `.toLowerCase().includes(primerNombre)`
- **Archivo:** `ui.js`

**Bug #39 — Sección "Configuración del hogar" mezclada con Mi hogar**
- **Causa:** Botones vivían dentro de `renderConfigHogar()` sin separación visual
- **Fix:** Nueva sección colapsable "🔄 Configuración del hogar" al final de Config con diseño de filas tipo texto
- **Archivos:** `ui.js`, `index.html`, `presupuesto.css`

---

## Fase 27 — Sincronización de catálogos DAILY_ITEMS / defD() / onboarding (Junio 2026)

**Contexto:** Durante la preparación del piloto se detectó que `defD()`, `DAILY_ITEMS` y `_aplicarOnbDataAD()` nunca estuvieron sincronizados. La causa raíz fue que crecieron de forma independiente desde v1 sin una revisión cruzada. El problema estaba oculto porque `migrateCategories()` parcheaba los datos de SNBDPA en tiempo real. Al limpiar `pl/` y arrancar desde cero, el problema quedó completamente expuesto.

**Decisiones de producto tomadas:**
- Catálogo único y definitivo — `DAILY_ITEMS` y `defD()` son idénticos en categorías e ítems
- Regla de nomenclatura: primera letra de cada palabra principal en mayúscula (ej. `Frutas y Verduras`)
- `Entretenimiento` renombrado a `Entretenimiento y Salidas`
- `Servicio doméstico` eliminado de Vivienda — tiene su propia categoría
- `Salario empleada` + `Salario niñera` → `Salario` (agrupador único)
- Alimentación: `Mercado` reemplazado por `Frutas y Verduras` · `Aseo y Víveres` · `Loncheras`
- Onboarding P5 "Mercado y loncheras" → divide el valor en 3 partes iguales entre los tres ítems
- Transporte: `Gasolina` → `Combustible` (más genérico)
- Ahorro: `Ahorro mensual` → `Ahorro Programado` + `Fondo Emergencia`
- `Otros` solo en `DAILY_ITEMS` — no en `defD()`
- Educación y Servicio Doméstico agregadas como categorías completas en `defD()`
- Seguros e Impuestos: labels separados (`Seguro de Vida`, `Seguro de Hogar`, `Seguro Vehículo`)

**Archivos modificados:**

| Archivo | Cambio |
|---------|--------|
| `js/finanzas.js` | `defD()` reescrito completo — 11 categorías, 60+ ítems sincronizados |
| `js/utils.js` | `DAILY_ITEMS` sincronizado · `ITEM_RENAMES` expandido · `migrateCategories` actualizada · `ICONS` actualizado |
| `js/presupuesto.js` | `_aplicarOnbDataAD()` labels corregidos · mercado÷3 · `_leerDActual()` actualizado · Bug #36 Opción B (`_getOrCreateItem`) · Botón Cancelar P1 · `tieneBudget` detección |
| `js/daily.js` | `ITEMS_VEHICULO` labels actualizados |

**Limpieza Firebase SNBDPA:**
- `pl/2025` eliminado — sin datos reales, legacy de v1
- `pl/2026` eliminado — datos legacy con labels incorrectos de v1
- `hogares/SNBDPA/pl/2026` · Restaurantes eliminado de Alimentación (12 meses)
- Hogar reconfigurado desde cero con catálogo v2 limpio

**Commits:**
| Commit | Descripción |
|--------|-------------|
| 9fe42ff | fix: bugs pre-piloto — onboarding, Config, ingresos, transporte |
| 705d2ff | fix: modal Config crea ítems nuevos en D al editar — Bug #36 Opción B |
| — | fix: quitar Restaurantes de Alimentación en defD |
| — | fix: detectar presupuesto no configurado por budget=0 |
| — | fix: label Combustible → Gasolina en _aplicarOnbDataAD |
| — | fix: quitar Restaurantes de migrateCategories |
| 5b77a5e | fix: sincronizar defD(), DAILY_ITEMS y onboarding — catálogos unificados v2 |

**Lección aprendida:** `defD()`, `DAILY_ITEMS` y `migrateCategories` son tres artefactos del mismo catálogo — deben modificarse siempre juntos. Cualquier cambio en uno requiere revisión de los otros dos. Documentar esta regla en `REGLAS_IA.md`.

---

## 8. Roadmap

| Versión | Hitos | Estado |
|---------|-------|--------|
| v2.0 | Auditoría · Visión · Documentación | ✅ |
| v2.1 | Login + Hogar + Finanzas modular (Etapas A-D) | ✅ |
| v2.2 | Etapa E: Presupuesto Base · Onboarding · Resumen rediseñado · Login nuevo | ✅ |
| v2.3 | Piloto 5-10 familias — validar con uso real | 🔲 Próximo |
| v3.0 | Planeador MVP | 🔲 |
| v4.0 | Alimentación | 🔲 |
| v5.0 | Monetización | 🔲 |

---

## Fase 31 — Fixes pre-piloto: auditoria v2.3 (Junio 2026)

**Contexto:** Auditoria técnica completa `auditoria_v2_3_junio2026.md`. Se resuelven los tres hallazgos críticos pre-piloto (A1, A2, A3) y dos items de limpieza (C2 y C5).

### Commits
| Commit | Descripción |
|--------|-------------|
| — | fix: A2 eduFlag + A3 filtro Config y Semáforo + C2 _soloHogar + C5 textos |
| — | docs: Fase 31 + reglas Firebase + arquitectura §8 |

### Hallazgos resueltos

**A1 — Reglas de seguridad Firebase** (consola Firebase)
- **Problema:** Las reglas desplegadas tenían `.read: "auth !== null"` en `$codigoHogar` — cualquier usuario autenticado podía leer y escribir en hogares ajenos. La condición de write usaba `|| !data.child('miembros').child(auth.uid).exists()` que siempre evalúa `true`, dejando escritura completamente abierta.
- **Fix:** Reglas nuevas con cuatro niveles de acceso:
  - `$codigoHogar .read` — solo miembros (cubre `loadHogar`)
  - `meta .read` — cualquier auth (cubre validación de código en `unirseHogar`)
  - `meta .write` — hogar nuevo (`!data.exists()`) o miembro
  - `miembros/$uid .read/.write` — solo propio uid (cubre join antes de ser miembro)
  - `perfil .write` — hogar nuevo (`!meta.exists()`) o miembro (cubre `crearHogar` atómico)
  - `pl/daily/hist .write` — solo miembros
  - Nodos raíz v1 (`pl/daily/viaje/hist`) — bloqueados completamente (`false`)
- **Verificación:** `permission_denied` confirmado desde consola del navegador en hogar ajeno.
- **Archivo histórico:** `docs/firebase-rules.json`

**A2 — Bug: hogares Pareja/Soltero guardaban tieneEducacion: true** (`presupuesto.js`)
- **Causa:** El toggle de Educación no se renderiza cuando `tipoHogar !== 'familia'`, por lo que `_onbData.tieneEducacion` queda `undefined`. La expresión `undefined !== false` evalúa a `true`, guardando el flag como activo para todos los hogares no-familia.
- **Fix:** `const eduFlag = (_onbData.tipoHogar === 'familia') ? (_onbData.tieneEducacion !== false) : false;` — aplicado en `updates` y en `window.HOGAR.perfil` dentro de `guardarPresupuestoBase()`.
- **Archivos:** `presupuesto.js` (~línea 517)

**A3 — Filtro C3 no aplicado en Config ni en Semáforo** (`presupuesto.js`, `analisis.js`)
- **Decisión de producto:** Opción A — aplicar el filtro en Config y Análisis para consistencia total.
- **Fix renderConfigPresupuesto:** `catsVisibles = filtrarCategoriasPorPerfil(D.categories || [])` para display y totalGlobal. El `ci` pasado a `abrirModalCategoria` se deriva con `D.categories.findIndex(c => c.name === cat.name)` para mantener el índice original de D — no el índice filtrado.
- **Fix _renderSemaforoConData:** `_catsF = filtrarCategoriasPorPerfil(data.categories)` para tExp, tBud y el listado de categorías. Comportamiento ahora idéntico a `renderResumen`.
- **Archivos:** `presupuesto.js` (~línea 668), `analisis.js` (~línea 53)

**C2 parcial — `_soloHogar` huérfano en `_tpl15()`** (`presupuesto.js`)
- **Causa:** Fase 29 reemplazó el flag `_soloHogar` por `_soloTipo`, pero la condición en `_tpl15` aún lo referenciaba. Nada lo seteaba.
- **Fix:** `const esSolo = d._soloFlags;` (eliminado `|| d._soloHogar`).
- **Archivos:** `presupuesto.js` (~línea 169)

**C5 — Errores de texto en `presupuesto.js`**
- `'Regístren'` → `'Registren'` en `_tplResumen` (tilde incorrecta en imperativo).
- `'desglosás'` → `'desglosas'` en `_tpl4` (voseo; la app usa tuteo en todo el flujo).
- **Archivos:** `presupuesto.js` (~líneas 293, 386)

### Estado auditoria post-Fase 31

> **Histórico.** Foto del estado al cierre de la Fase 31. Los 🔲 de esta tabla se resolvieron después: el estado vigente está en `docs/auditoria_v2_3_junio2026.md`, donde todos los hallazgos figuran ✅.

| Hallazgo | Estado |
|----------|--------|
| A1 — Reglas Firebase | ✅ Resuelto — publicado en consola Firebase |
| A2 — Flag Educación | ✅ Resuelto |
| A3 — Filtro Config + Semáforo | ✅ Resuelto |
| B1–B5 | 🔲 Post-piloto |
| C1 — ~150 líneas muertas finanzas.js | 🔲 Post-piloto |
| C2 — vKey(), raw(), _soloHogar | ✅ _soloHogar resuelto · vKey() y raw() post-piloto |
| C3 — cleanDuplicates/applyFixedYear | 🔲 Post-piloto |
| C4 — 'Otros' en defD() Servicio Doméstico | ✅ Resuelto — Fase 32 |
| C5 — Textos | ✅ Resuelto |
| C6 — Manifest / viewport | 🔲 Post-piloto |
| D1–D4 — Docs | 🔲 Post-piloto |

**🚀 Todos los críticos resueltos — piloto puede arrancar.**

---

## Fase 32 — Servicio Doméstico: estructura final pre-piloto (Junio 2026)

**Contexto:** Pre-piloto. Se definen los ítems definitivos de Servicio Doméstico con tres iteraciones en la misma sesión. Se aclara la distinción DA-10 (Otros en daily sí, en presupuesto no).

### Commits
| Commit | Descripción |
|--------|-------------|
| — | feat: Servicio Domestico — Intereses Cesantias, Cesantias, Prima + fix Prestaciones fixed:true + C4 Otros |
| — | fix: Servicio Domestico — Prima separada en Junio/Diciembre + devolver Otros |
| — | fix: Servicio Domestico — quitar Otros de defD y ensure, DA-10 correcta |
| — | docs: Fase 32 |

### Decisiones de producto

**Prestaciones (EPS + ARL):** se mantiene como ítem separado de las obligaciones anuales. No es redundante — cubre las cotizaciones mensuales al sistema de seguridad social. Corregido de `fixed:false` → `fixed:true`.

**Prima separada en dos ítems:** en Colombia se pagan dos primas semestrales independientes. Tenerlas como un solo ítem `months:[5,11]` impedía presupuestarlas por separado. Se separaron en `Prima Junio` y `Prima Diciembre`.

**Otros — distinción DA-10 confirmada:** `Otros` existe en `DAILY_ITEMS` para registrar gastos imprevistos (horas extras, uniformes, transporte nocturno). No existe en `defD()` porque si no se sabe cuánto va a ser ni si ocurrirá, no tiene sentido presupuestarlo — contaminaría el total del mes con un número inventado.

### Cambios finales — tres artefactos simultáneos (DA-10)

**`defD()` en `finanzas.js`**
- `Prestaciones` — `fixed:false` → `fixed:true`
- Agregados: `Intereses Cesantías` (months:[0]), `Cesantías` (months:[1]), `Prima Junio` (months:[5]), `Prima Diciembre` (months:[11])
- Eliminados: `Prima` (combinada), `Otros`

**`DAILY_ITEMS` en `utils.js`**
- Agregados: `'Intereses Cesantías'`, `'Cesantías'`, `'Prima Junio'`, `'Prima Diciembre'`
- `'Otros'` se conserva (DA-10)

**`migrateCategories()` en `utils.js`**
- `remove`: nombres v1 (Empleada/Niñera), `'Prima'` (combinada), `'Otros'`
- `ensure`: 6 ítems con estructura final

### Incidente SNBDPA — limpieza manual Firebase
Durante el desarrollo se desplegó una versión intermedia con `Prima` (months:[5,11]) que quedó escrita en Firebase antes de ser removida. Al desplegar el fix, `migrateCategories` no ejecutó el `remove` porque todos los `ensure` ya estaban satisfechos. Se limpió manualmente vía consola del navegador.

**No afecta familias del piloto** — sus hogares son nuevos y nunca tuvieron `Prima` combinada.

**Lección registrada:** cuando un ítem cambia de nombre o se divide en commits consecutivos sobre un hogar activo, limpiar Firebase manualmente si ya se había desplegado la versión intermedia.

### Estructura final Servicio Doméstico
| Ítem | Tipo | Mes | Artefacto |
|------|------|-----|-----------|
| Salario | fixed mensual | — | defD + DAILY |
| Prestaciones (EPS/ARL) | fixed mensual | — | defD + DAILY |
| Intereses Cesantías | fixed anual | Enero | defD + DAILY |
| Cesantías | fixed anual | Febrero | defD + DAILY |
| Prima Junio | fixed semestral | Junio | defD + DAILY |
| Prima Diciembre | fixed semestral | Diciembre | defD + DAILY |
| Otros | — | — | solo DAILY |

---

## Fase 33 — Refactor: inline styles → CSS (Junio 2026)

**Contexto:** Pre-piloto. Se mueven los estilos inline de `index.html` a los archivos CSS correspondientes. De 51 atributos `style=` quedan solo 19, todos únicamente `display:none` controlados por JS — no se pueden mover sin cambiar los archivos JS.

### Commit
```
refactor: mover inline styles a CSS — solo display:none queda inline
```

### Archivos modificados
| Archivo | Cambio |
|---------|--------|
| `index.html` | 51 → 19 atributos `style=` (solo `display:none`) |
| `css/login.css` | Clases onboarding hogar: `#hogarScreen`, `.hogar-title`, `.hogar-sub`, `.hogar-btns`, `.hogar-radio-group`, `.hogar-step-title`, `.btn-hogar-primary`, `.paso-conf*` |
| `css/base.css` | `.topbar-logo-img`, `#pwab` |
| `css/finanzas.css` | `.modal-overlay`, `#presupuestoModal` (z-index:300), `#bannerPerfilCompleto`, `.banner-perfil-*`, `#rDisp`, `.r-sec-header`, `.r-disp-label`, `#rProgreso`, `#rAhorro`, `#resumenCats` |
| `css/presupuesto.css` | `.modal-text-input`, `.cfg-modal-row-mt`, `.modal-hint` |

### Decisiones
- `display:none` se mantiene inline — es el estado inicial que JS controla con `element.style.display = 'flex'/'none'`. Moverlo a CSS requeriría cambiar la lógica de toggle en todos los JS.
- `.modal-overlay` unifica el estilo de los 4 modales que tenían el mismo bloque de 7 propiedades repetido. `#presupuestoModal` sobreescribe `z-index` a 300 (vs 310 de los otros).
- Probado localmente con Live Server en `localhost:5500` antes de subir a `main`.

---

## 9. Pre-Piloto — Checklist de Lanzamiento *(histórico — piloto activo desde Junio 2026)*

> ✅ El piloto v2.3 fue lanzado. Esta sección es histórica.

**El piloto v2.3 estaba listo para lanzar.** No había bloqueantes técnicos pendientes.

**Antes de lanzar:**
- Verificar onboarding completo end-to-end en SNBDPA (post limpieza de pl/)
- Confirmar que Tab Hoy, Resumen y Análisis muestran datos correctos con catálogo v2

**Al arrancar el piloto:**
- Mensaje de invitación redactado y aprobado (bit.ly/Organiza2)
- Grupo WhatsApp "Organiza2 · Piloto Familias" creado
- Canal de feedback activo durante 4 semanas
- Criterios de éxito: 3 semanas de uso continuo, al menos 3 familias registrando gastos diariamente

**Post-piloto según feedback:**
- Indicador visual de ítems que varían por mes
- Orden de categorías por frecuencia de uso
- Feedback in-app con Discord
- Personalización: agregar ítems propios al presupuesto (v1 feature, deferred)
- Documentar regla en REGLAS_IA.md: defD() + DAILY_ITEMS + migrateCategories siempre se modifican juntos

## Fase 28 — Bugs pre-piloto: Hormiga, onboarding _soloHogar, botones Config (Junio 2026)

**Contexto:** Revisión de la app antes del lanzamiento del piloto. Detectados 3 bugs funcionales/UX.

### Commits
| Commit | Descripción |
|--------|-------------|
| — | fix: bugs #40 #41 #42 — hormiga categorías, onboarding soloHogar, botones Config |
| — | docs: Fase 28 |

### Bugs resueltos

**Bug #40 — renderHormiga mostraba categorías con emoji duplicado o nombre v1**
- **Causa:** `v.category` en Firebase incluye emoji de prefijo (ej. `"🍿 Entretenimiento y Salidas"`). Al usarlo como clave de agrupación, ICONS no encontraba la entrada y el emoji se duplicaba. Registros anteriores a Fase 27 tenían nombres v1 (`"Entretenimiento"`) sin mapeo.
- **Fix:** Normalizar `v.category` al leer: quitar emoji con `.replace(/^\S+\s/, '')` y aplicar `CAT_RENAMES` para mapear v1 → v2.
- **Archivos:** `utils.js` (nuevo `CAT_RENAMES`), `analisis.js` (línea 260)

**Bug #41 — P1.5 mostraba "1 de 5" y "Continuar →" al venir de _soloFlags/_soloHogar**
- **Causa:** `_tpl15()` siempre renderizaba `_prog(1)` y el botón "Continuar →" sin importar el contexto, generando confusión — el usuario esperaba 4 pasos más.
- **Fix:** En `_tpl15()`, detectar `_soloFlags || _soloHogar` → reemplazar barra de progreso por header simple "Actualizar mi hogar" y cambiar botón a "Guardar cambios".
- **Archivos:** `presupuesto.js`, `presupuesto.css` (nueva clase `.onb-solo-header`)

**Bug #42 — Botones "Configuración del hogar" con nombres confusos**
- **Causa:** "Actualizar categorías" no es lenguaje de usuario final; "Cambiar tipo de hogar" sugería una acción limitada cuando en realidad lanzaba todo el onboarding.
- **Fix:**
  - "Actualizar categorías" → **"Actualizar mi hogar"**: nuevo flujo `_soloHogar:true` — lanza P1 + P1.5, guarda `tipoHogar` en meta + flags de perfil, sin tocar ingresos ni presupuesto.
  - "Cambiar tipo de hogar" → **"Reconfigurar presupuesto 🧹"**: onboarding completo P1→P5, sin cambios de comportamiento.
- **Archivos:** `ui.js`, `presupuesto.js`

### DA-21 — Flujos de actualización del hogar

| Flag | Punto de entrada | Flujo | Qué guarda |
|------|-----------------|-------|------------|
| `_soloFlags: true` | Banner "Completa tu perfil" | Solo P1.5 | flags de perfil |
| `_soloHogar: true` | "Actualizar mi hogar" | P1 → P1.5 | tipoHogar + flags de perfil |
| *(ninguno)* | "Reconfigurar presupuesto 🧹" | P1 → P5 | todo |

## Fase 29 — Rediseño progreso onboarding + 3 flujos de configuración (Junio 2026)

**Contexto:** Durante las pruebas pre-piloto se detectó que la numeración "1 de 5" aparecía dos veces (P1 y P1.5), y que los flujos de configuración desde Config no estaban bien definidos.

### Commits
| Commit | Descripción |
|--------|-------------|
| — | fix: bug #43 — barra de progreso 1-4, sin barra en P1/P1.5, 3 flujos Config |
| — | docs: Fase 29 |

### Bug #43 — Doble "1 de 5" y flujos de configuración mal definidos

**Causa:** P1 y P1.5 ambas mostraban `_prog(1)` — el usuario veía "1 de 5" en dos pantallas consecutivas. Además los botones de Config no tenían flujos bien separados.

**Fix — Progreso:**
- P1 y P1.5: sin barra de progreso (son pantallas de configuración del hogar, previas al presupuesto)
- P2→P5: barra de progreso verde + contador "1 de 4" a "4 de 4"
- `_prog()` reescrita con barra en lugar de puntos

**Fix — Flujos Config:**

| Botón | Flujo | Flag | Qué guarda |
|-------|-------|------|------------|
| Actualizar mi hogar | Solo P1 → guardar | `_soloTipo` | `meta/tipoHogar` |
| Cambiar mi meta | Solo P2 → guardar | `_soloMeta` | `meta/reto` |
| Reconfigurar presupuesto 🧹 | P1.5 → P2 → P3 → P4 → P5 | *(ninguno)* | flags + presupuesto completo |

**DA-21 actualizado:**

| Flag | Punto de entrada | Flujo | Qué guarda |
|------|-----------------|-------|------------|
| `_soloFlags: true` | Banner "Completa tu perfil" | Solo P1.5 | flags de perfil |
| `_soloTipo: true` | "Actualizar mi hogar" | Solo P1 | tipoHogar en meta |
| `_soloMeta: true` | "Cambiar mi meta" | Solo P2 | reto en meta |
| *(ninguno)* | "Reconfigurar presupuesto 🧹" | P1.5 → P2→P5 | flags + presupuesto completo |

**Archivos:** `presupuesto.js`, `presupuesto.css`, `ui.js`

---

## Fase 30 — Rediseño "Cómo vamos" + sub-tab "¿Quién pagó?" (Junio 2026)

**Contexto:** Revisión estratégica de los tabs Resumen y Análisis. El tab Resumen tenía demasiada información para una ama de casa — mini cards frías, estado de texto redundante, categorías verdes innecesarias, y "¿Quién ha pagado?" sin contexto de balance. Se rediseñó completo con enfoque en simplicidad y claridad para el usuario no técnico.

### Decisiones de producto

| Decisión | Resultado |
|----------|-----------|
| Nombre del tab | "Resumen" → **"Cómo vamos"** (sin signos de interrogación en UI) |
| Mini cards "Ingresan / Gastado" | Eliminadas → reemplazadas por **barra de progreso** gastado/presupuesto |
| Estado "Van bien 🟢 / Ojo con el gasto" | Eliminado — redundante con el color del número grande |
| Semáforo de categorías | Solo rojos/amarillos visibles → verdes ocultos con "El resto van bien ✅" |
| "¿Quién ha pagado?" | Movido a **sub-tab propio en Análisis** con balance proporcional |
| Campo `who` en gastos diarios | Corregido: usa `HOGAR.miembros[uid].nombre` en lugar de `displayName` de Google |

### Sub-tab "¿Quién pagó?" — diseño

- Balance global por miembro con barras de porcentaje
- Proporción esperada calculada desde `HOGAR.miembros[uid].ingreso`
- Veredicto automático: *nivelados* / *X pagó $Y más de lo esperado*
- Desglose por categoría con barras dobles (color por miembro)
- Umbral de tolerancia: 5% del total del mes

### Commits

| Commit | Descripción |
|--------|-------------|
| `cfd3bc8` | fix: who usa nombre del hogar en lugar de displayName de Google |
| — | feat: tab Cómo vamos simplificado + sub-tab ¿Quién pagó? en Análisis |

### Archivos modificados

| Archivo | Cambio |
|---------|--------|
| `finanzas.js` | `user` se deriva de `HOGAR.miembros[uid].nombre`; `renderResumen` simplificado; `renderQuienPago` eliminado; variables muertas `rEstado/rInc/rExp` limpiadas |
| `analisis.js` | `renderQuienPago` nueva con balance proporcional + veredicto + por categoría |
| `ui.js` | `goAn()` actualizado para manejar sub-tab `who` |
| `index.html` | Tab "Cómo vamos", HTML simplificado (`rProgreso`, `rTodoBien`), sub-tab `👥 ¿Quién pagó?` |

---

## Fase 34 — Telemetría de Piloto v2.3 (Junio 2026)

**Contexto:** Antes de arrancar el piloto, se implementa una capa mínima de telemetría para responder preguntas de producto sin crear una plataforma de analítica ni depender de herramientas de terceros (no Google Analytics, Mixpanel, Amplitude, Firebase Analytics).

### Commits
| Commit | Descripción |
|--------|-------------|
| — | feat: telemetría piloto — trackEvent + metricasPiloto (Fase 34) |
| — | docs: Fase 34 + DA-19 + reglas Firebase metricas/eventos |

> **Nota (Julio 2026):** La DA de telemetría se registró originalmente como DA-19, colisionando con la DA-19 de Ahorro. Renumerada a **DA-25** en `arquitectura_v2_3.md`. El registro del commit se conserva tal como ocurrió.

### Diseño

Módulo aislado `js/telemetria.js`, independiente del resto del sistema:

- `trackEvent(tipo)` — función pública única. Escribe en `metricas/eventos/{pushId}` solo `{ tipo, timestamp, hogar, uid }`. Maneja errores silenciosamente (`.catch`/`try-catch`) — si Firebase falla, la app sigue funcionando normal.
- `window.metricasPiloto()` — función administrativa, solo consola. Lee `metricas/eventos` y devuelve `{ hogaresCreados, miembrosUnidos, onboardingCompletado, gastosRegistrados, usuariosActivos7d, hogaresCon2MiembrosActivos }`.

**Sin dashboard separado** — todo dentro de Organiza2, mismo repo, mismo deploy. Consulta semanal vía consola del navegador.

### Las 6 métricas oficiales

| Evento | Pregunta |
|--------|----------|
| `hogar_creado` | ¿La gente acepta probar Organiza2? |
| `hogar_unido` | ¿Existe colaboración real dentro del hogar? |
| `onboarding_completado` | ¿El onboarding tiene fricción aceptable? |
| `gasto_registrado` | ¿La app entra en la rutina diaria? |
| `usuario_activo` | ¿Los usuarios vuelven? (máx. 1×día×uid, via localStorage) |
| (calculada) `hogaresCon2MiembrosActivos` | ¿Ambos miembros usan la app? — derivada de `usuario_activo` + `hogar` + `uid`, no es un evento propio |

### Puntos de integración

| Archivo | Cambio |
|---------|--------|
| `telemetria.js` | **Nuevo.** `trackEvent()`, `window.metricasPiloto()` |
| `hogar.js` | `trackEvent('hogar_creado')` al final de `crearHogar()`; `trackEvent('hogar_unido')` al final de `unirseHogar()` (solo en unión nueva, no si `yaEraMiembro`) |
| `presupuesto.js` | `trackEvent('onboarding_completado')` en `guardarPresupuestoBase()`, solo si `!esFlujoParcial` (excluye `_soloFlags`, `_soloTipo`, `_soloMeta`) |
| `daily.js` | `trackEvent('gasto_registrado')` tras `db.ref(dayKey...).push(entry)` exitoso |
| `app.js` | `trackEvent('usuario_activo')` en `onHogarReady()`, gateado por `localStorage['usuario_activo_YYYYMMDD']` |
| `index.html` | `<script src="js/telemetria.js">` cargado después de `auth.js`, antes de `hogar.js` |
| `firebase-rules.json` | Nuevo nodo `metricas/eventos` — `.read`/`.write: auth != null`, `.validate` exige `tipo` (string) y `timestamp` (number) |

### Decisión: `onboarding_completado` — 1 vez por hogar, no por uid

Según el modelo de colaboración (producto_v2_3.md §7), solo el miembro 1 (creador del hogar) ejecuta el onboarding completo y llama `guardarPresupuestoBase()` con `!esFlujoParcial`. El miembro 2 ve el banner de confirmación y, si ajusta algo, pasa por Config — que usa los flujos `_soloFlags`/`_soloTipo`/`_soloMeta`, ya excluidos del evento. Por lo tanto:

> `onboarding_completado` ≈ hogares que completaron el setup inicial — no se duplica por pareja.

### Privacidad

`metricas/eventos/{pushId}` solo contiene `tipo`, `timestamp`, `hogar` (código), `uid`. Nunca montos, categorías, ítems, notas, ingresos, presupuestos, emails ni nombres.

### Bug #44 — `metricasPiloto()` solo contaba 1 evento (Junio 2026)

**Causa:** `snap.forEach(ch => eventos.push(ch.val()))` — `Array.push()` retorna la nueva longitud (número truthy). El `forEach` de Firebase Realtime Database detiene la iteración si el callback retorna un valor truthy. Resultado: solo se procesaba el primer evento del nodo.

**Fix:** `snap.forEach(ch => { eventos.push(ch.val()); });` — callback sin retorno.

**Validado en producción:** smoke test con hogar SNBDPA — `gastosRegistrados: 4`, `usuariosActivos7d: 1` tras el fix.

**Archivos:** `telemetria.js`

### Próxima sesión

- Ejecutar `await window.metricasPiloto()` cada lunes durante el piloto.
- Si se necesita ver evolución temporal o compartir métricas con Anny, considerar `admin.html` simple (mismo repo, mismo Firebase, sin nuevo deploy) — `metricasPiloto()` ya tiene la lógica de lectura lista para reusar.

---

## Fase 35 — Editar registros del día (Junio 2026)

### Contexto

Las familias piloto pueden registrar un gasto con categoría o ítem equivocados (selección rápida en móvil). Antes solo existía borrar y volver a registrar desde cero. Se diseñó un mockup interactivo (aprobado por Jaime y Anny) y se implementó edición in-place.

### Diseño aprobado

- **Acceso:** tocar la fila completa del gasto en Tab Hoy abre el modal de edición. El botón ✕ existente sigue borrando directo, sin abrir el modal (`stopPropagation`).
- **Campos editables:** valor, categoría, ítem, nota.
- **No editables:** fecha/hora, "quién pagó" (`who`) — se mantiene el registro original.

### Implementación

`js/daily.js`:
- `dailyItemsCache` — array en memoria con los gastos del día actual, poblado en `renderDailyData()`, usado para resolver `id → item` al abrir el modal.
- `renderDailyList()` — cada `.ditem` ahora tiene `onclick="editDaily(id)"`; el botón de borrar usa `event.stopPropagation()`.
- `editDaily(id)` — abre `#dailyEditModal`, prellena valor/categoría/ítem/nota desde `dailyItemsCache`.
- `populateEditCatSel()` / `populateEditItemSel()` — mismas reglas de filtrado por flags (`tieneEmpleada`, `tieneEducacion`, `tieneSeguros`, `tieneVehiculo`) que el formulario de registro (DA-10). Si la categoría/ítem guardado ya no está en el catálogo activo (registro antiguo o flags cambiados), se inserta igual al inicio de la lista para no perder el dato.
- `onEditCatChange()` / `onEditItemChange()` / `updateEditNoteRequired()` — recarga de ítems al cambiar categoría y nota obligatoria si ítem = "Otros" (misma regla que registro nuevo).
- `guardarModalEditDaily()` — `db.ref(dayKey + '/' + id).update({amount, category, item, note})`. Si está offline, encola con `oqAdd({type:'update', ...})`.

`js/offline.js`:
- `syncOfflineQueue()` — agregado soporte para operaciones `type:'update'` (`db.ref(path).update(data)`), antes solo existían `push` y `set`.

`index.html`:
- Nuevo modal `#dailyEditModal` — mismo patrón visual que `#cfgIngExtraModal` (`cfg-modal-inner`, `cfg-modal-row`, `modal-text-input`, `onb-iw`).

`css/finanzas.css`:
- `.ditem { cursor: pointer; }` — indica que la fila es interactiva.
- `.ditem.pending { cursor: default; }` — los registros en estado optimista (sin id real) no son clicables.

### Archivos modificados

`js/daily.js`, `js/offline.js`, `index.html`, `css/finanzas.css`

### Commit sugerido

`feat: editar registros diarios (categoría, ítem, valor, nota) — Fase 35`

### Pendiente / notas

- No se tocó `syncDailyMonth()` — al editar, `refreshDaily()` + `syncDailyMonth()` recalculan totales correctamente porque leen de Firebase tras el `update`.
- Si en el futuro se permite editar "quién pagó", revisar impacto en "¿Quién pagó?" (Fase 30, lógica de balance proporcional a ingresos).

---

## Fase 36 — Cierre de hallazgos críticos de auditoría (Junio 2026)

Sesión de verificación y documentación. Los tres hallazgos críticos de `auditoria_v2_3_junio2026.md` estaban resueltos en código pero sin marcar en la auditoría ni registrar en bitácora.

### Hallazgos cerrados

| Hallazgo | Resolución |
|----------|-----------|
| A1 — Reglas Firebase | `firebase-rules.json` rediseñado y desplegado. `meta` abierta a lectura para autenticados (flujo de unirse); resto del hogar restringido a miembros. Nodos raíz v1 bloqueados. Nodo `metricas/eventos` con validación de estructura. |
| A2 — Educación en Pareja/Soltero | `eduFlag` forzado a `false` si `tipoHogar !== 'familia'` en `presupuesto.js`. |
| A3 — Filtro C3 en Config y Análisis | Opción A implementada: `filtrarCategoriasPorPerfil()` aplicado en `renderConfigPresupuesto`, `abrirModalCategoria` y Semáforo de Análisis. |
| B4 — Archivos en Fuentes | `finanzas.css` y `REGLAS_IA.md` confirmados en proyecto Claude. |
| C5 — Textos | "Regístren" → "Registren" y "desglosás" → "desglosas" corregidos en `presupuesto.js`. |
| D5 — Pendientes pre-piloto | Restauración de ingresos SNBDPA: decisión tomada de borrar presupuesto y conservar solo `daily/`; hogar reconfigurado desde la app. Verificación E2E de C3: hecha en producción. |

### Archivos modificados

| Archivo | Cambio |
|---------|--------|
| `auditoria_v2_3_junio2026.md` | A1, A2, A3 marcados ✅; tabla de orden de ejecución actualizada con estados reales |
| `bitacora_v2_3.md` | Este registro (Fase 36) |

### Commit

```
docs: cierre hallazgos críticos auditoría A1 A2 A3 — Fase 36
```

---

## Fase 37 — Eliminación de logH / hKey / nodo hist (Junio 2026)

**Contexto:** El nodo `hist/` acumulaba un log de cada gasto registrado pero ningún módulo lo leía. La Tendencia y el Semáforo histórico leen de `pl/` y `daily/` directamente. Decisión: eliminar.

### Cambios

| Archivo | Cambio |
|---------|--------|
| `finanzas.js` | Eliminada función `logH()` y su llamada en `updExp` |
| `daily.js` | Eliminada llamada a `logH` tras push exitoso; actualizado comentario de encabezado |
| `firebase-paths.js` | Eliminada función `hKey()`; actualizado header con nota histórica |

### Pendiente operativo

Purgar manualmente el nodo `hogares/SNBDPA/hist` desde la consola Firebase (datos huérfanos, no afecta la app).

### Commit

```
fix: eliminar logH hKey y nodo hist huérfano — Fase 37
```

---

## Fase 38 — Fix B1: Semáforo histórico incluye gastos diarios (Junio 2026)

**Contexto:** `renderSemaforo()` en `analisis.js` pasaba `{}` como totals al ver meses históricos, subestimando el gasto real. `renderTendencia` ya cargaba `daily/` correctamente — el Semáforo no.

### Cambio

Bloque `else` de `renderSemaforo()` reemplazado. Antes:
```javascript
db.ref(dKey(curYx, curMx)).once('value').then(snap => {
  const d = snap.val() || { income:[], categories:[] };
  _renderSemaforoConData(sem, d, {});  // totals vacío
});
```

Ahora: carga `pl/` y `daily/` en paralelo con `Promise.all`, acumula gastos daily por categoría normalizando sin emoji (`.replace(/^\S+\s/, '')` + `CAT_RENAMES`) y los pasa como `totals`.

### Archivos modificados

| Archivo | Cambio |
|---------|--------|
| `analisis.js` | Bloque `else` de `renderSemaforo()` — carga daily histórico |

### Commit

```
fix: semáforo histórico incluye gastos daily — Fase 38
```

---

## Fase 39 — Service Worker PWA (Junio 2026)

**Contexto:** La app tenía manifest pero no SW. Instalada como PWA no abría sin conexión. La cola offline de `offline.js` solo funcionaba si la página ya estaba cargada.

### Diseño

- **Cache-first:** shell completo — `index.html`, 4 CSS, 13 JS propios, `logo.png`, `manifest.json`
- **Network-only:** Firebase CDN y Realtime Database (`gstatic.com`, `googleapis.com`, `firebasedatabase.app`, etc.) — nunca cachear
- **Fallback sin red:** devuelve `index.html` desde cache para cualquier ruta no cacheada
- **Versión de cache:** `organiza2-v2-3` — al cambiar, el activate limpia versiones anteriores

El SW complementa `offline.js` — no lo reemplaza. `offline.js` maneja la cola de gastos; el SW permite que la app abra aunque no haya red.

### Archivos modificados

| Archivo | Cambio |
|---------|--------|
| `sw.js` | **Nuevo.** Service worker con cache-first + network-only para Firebase |
| `index.html` | Registro del SW al evento `load` |

### Nota para el futuro

Al actualizar archivos del shell (CSS, JS), incrementar `CACHE_NAME` en `sw.js` (ej. `organiza2-v2-4`) para que los usuarios reciban la versión nueva.

### Commit

```
feat: service worker PWA — cache-first shell, network-only Firebase — Fase 39
```

---

## Fase 40 — Limpieza general C1 C2 C3 C6 (Junio 2026)

Sesión de limpieza de código huérfano identificado en auditoría. Un solo commit agrupa todos los cambios.

### Cambios por hallazgo

| Hallazgo | Cambio |
|----------|--------|
| C1 — Funciones muertas `finanzas.js` | Eliminadas `renderExpSecs`, `addInc`, `delInc`, `updInc`, `togFxInc`, `addCat`, `addItem`, `delItem`, `delCat`, `updExp`, `togFx` y sus llamadas en `recalc()`/`renderAll()` |
| C2 — Huérfanos | Eliminadas `vKey()` en `firebase-paths.js` y `raw()` en `utils.js` |
| C3 — Herramientas de migración | Eliminadas `applyFixedYear` y `cleanDuplicates` de `finanzas.js` |
| C4 — `Otros` en `defD()` | Ya resuelto en sesión anterior — verificado |
| C6 — Manifest y viewport | `manifest.json`: sizes corregido a `181x181`; `index.html`: eliminado `maximum-scale=1.0` |

### Archivos modificados

| Archivo | Cambio |
|---------|--------|
| `finanzas.js` | C1 + C3 — ~150 líneas eliminadas |
| `firebase-paths.js` | C2 — `vKey()` eliminada, header actualizado |
| `utils.js` | C2 — `raw()` eliminada |
| `manifest.json` | C6 — sizes corregido |
| `index.html` | C6 — viewport sin maximum-scale |

### ⚠️ CACHE_NAME debe incrementarse

Este commit modifica `finanzas.js`, `firebase-paths.js`, `utils.js` e `index.html` — todos en el SHELL del SW. Incrementar `CACHE_NAME` en `sw.js` a `organiza2-v2-4`.

### Commit

```
refactor: limpieza C1 C2 C3 C6 — funciones huérfanas y manifest — Fase 40
```

---

## Fase 41 — Bug #45: Restauración Auth Offline iOS PWA (Junio 2026)

### Problema

En iPhone con PWA instalada: cerrar completamente la app → activar modo avión → abrir Organiza2 → aparecía pantalla de Login aunque hubiera sesión válida persistida. Al presionar "Entrar con Google" no ocurría nada. Al reintentar: error `auth/cancelled-popup-request`.

Comportamiento secundario: incluso estando online, al abrir la PWA se veía un parpadeo del Login antes de entrar al hogar.

### Diagnóstico — Causa raíz confirmada

Combinación de tres factores documentados:

| Factor | Descripción |
|--------|-------------|
| **A — HTML** | `#loginScreen` era visible por defecto en el HTML. Firebase tarda 300–800ms en restaurar la sesión de `IndexedDB`. Durante ese tiempo el login ya era visible, aunque hubiera sesión. |
| **B — Firebase SDK v9** | `onAuthStateChanged` siempre emite `null` primero al arrancar — comportamiento esperado y documentado, no un bug. En iOS PWA (Safari standalone), la latencia de `IndexedDB` es mayor que en Chrome/Android. |
| **C — iOS PWA offline** | `signInWithPopup` no puede completarse offline. Al reintentar, Firebase lanza `auth/cancelled-popup-request` por popup doble pendiente. |

Hipótesis evaluadas:
- ❌ A — Race condition `setPersistence` / `onAuthStateChanged`: descartada. `setPersistence` en v9 compat es sincrónico.
- ✅ B — Safari PWA tarda más en restaurar sesión local: confirmada.
- ✅ C — `onAuthStateChanged` devuelve `null` antes de resolver usuario persistido: confirmada, comportamiento esperado.
- ✅ D — Limitación `signInWithPopup` en iOS offline: confirmada.

### Solución aplicada — cambios mínimos

**`index.html`:**
- `#loginScreen` pasa a `display:none` por defecto.
- Nuevo `#checkingScreen` visible por defecto: muestra el logo con opacidad mientras Firebase resuelve. Se oculta cuando `onAuthStateChanged` dispara (con o sin sesión).

**`js/auth.js`:**
- Nueva función `_hideChecking()`: oculta `#checkingScreen`.
- `initLogin()`: llama `_hideChecking()` antes de decidir entre `onLoginSuccess` o `showLoginScreen`. La lógica de `onAuthStateChanged` no cambia.
- `loginWithGoogle()`: bloquea el intento si `!navigator.onLine` con mensaje claro. Ignora silenciosamente `auth/cancelled-popup-request` (doble tap iOS).

**`css/login.css`:**
- Nueva clase `.checking-screen`: `position:fixed; inset:0; display:flex; align-items:center; justify-content:center; background: var(--color-bg); z-index:9999`.

### Validación esperada por caso

| Caso | Resultado esperado |
|------|--------------------|
| A — Online, cerrar y abrir | Sin parpadeo de login. `#checkingScreen` visible ~300ms, luego entra al hogar. |
| B — Offline, cerrar con sesión activa | Entra al hogar sin mostrar login. Firebase restaura sesión de `IndexedDB`. |
| C — Usuario nuevo | `#checkingScreen` breve → Login normal. |
| D — Logout, cerrar, abrir | `#checkingScreen` breve → Login normal. |
| E — Android Chrome PWA | Sin regresiones. `#checkingScreen` imperceptible (~100ms). |
| F — Chrome Desktop | Sin regresiones. |

### Archivos modificados

| Archivo | Cambio |
|---------|--------|
| `index.html` | `#loginScreen` oculto por defecto + nuevo `#checkingScreen` |
| `js/auth.js` | `_hideChecking()` nueva + `initLogin()` + `loginWithGoogle()` |
| `css/login.css` | Clase `.checking-screen` nueva al final |

### ⚠️ CACHE_NAME debe incrementarse

Este commit modifica `index.html`, `js/auth.js` y `css/login.css` — todos en el SHELL del SW. Incrementar `CACHE_NAME` en `sw.js` de `organiza2-v2-4` → `organiza2-v2-5`.

### Commit

```
fix: restauración auth offline iOS PWA — checkingScreen y popup guard — Fase 41
```

---

## Revert Fase 41 — Restauración al estado Fase 40 (Junio 2026)

### Motivo

Los cambios de Fase 41 (Fase 41 → 41f) introdujeron bugs progresivos en la autenticación:

- **Fase 41b:** fallback de `localStorage` pasaba objeto plano a `onLoginSuccess` → loop de login.
- **Fase 41c:** guard `resolved = true` bloqueaba `onAuthStateChanged` permanentemente → login y logout dejaban de funcionar tras el primer disparo.
- **Fase 41d–41e:** parches sobre los bugs anteriores sin resolver la causa raíz.
- **Fase 41f:** `signInWithRedirect` en iOS PWA mostraba "Connecting to the app" y no completaba el flujo.

La autenticación (login, logout, sesión persistida) funcionaba perfectamente antes de Fase 41. El Bug #45 era un parpadeo cosmético de ~500ms que no justificaba el riesgo de romper la autenticación.

### Decisión

Revertir `js/auth.js`, `index.html`, `css/login.css` y `sw.js` al estado del commit `0494b89` (Fase 40).

### Aprendizaje

El Bug #45 (parpadeo de login en iOS PWA offline) es una **limitación real de Firebase Auth en Safari standalone**: `onAuthStateChanged` requiere red para validar el token JWT. No tiene solución limpia sin cambiar la arquitectura de autenticación. Queda documentado como limitación conocida — no como bug a corregir.

### Archivos revertidos

| Archivo | Estado |
|---------|--------|
| `js/auth.js` | Restaurado al estado Fase 40 |
| `index.html` | Restaurado al estado Fase 40 |
| `css/login.css` | Restaurado al estado Fase 40 |
| `sw.js` | Restaurado a `organiza2-v2-4` |

### Commit

```
revert: restaurar auth al estado Fase40 — revertir Fase41
```

---

## Fase 42 — Dashboard admin piloto (Junio 2026)

**Contexto:** Con el piloto activo se necesitaba una forma de revisar las métricas semanalmente sin interpretar números en consola. Se implementó `admin.html` en la raíz del repo — mismo Firebase, sin nuevo deploy, sin dependencias adicionales.

### Diseño

- Página standalone con login Google propio (Firebase Auth compat)
- Guard por UID: solo el administrador del piloto puede acceder — cualquier otro uid ve "Sin acceso" y se desloguea automáticamente
- Lee `metricas/eventos` en tiempo real al abrir y al presionar "Actualizar"
- **Sin escritura a Firebase** — todo es derivado de los eventos existentes, calculado en cliente

### Contenido del dashboard

| Sección | Descripción |
|---------|-------------|
| 5 tarjetas métricas | Hogares creados · Onboarding completo · Hogares con 2 activos · Gastos acumulados · Usuarios activos 7d — con colores semáforo |
| Barras de progreso | Avance hacia cada exit criterion en tiempo real |
| Tabla semanal | S1–S4 calculadas automáticamente agrupando eventos por semana ISO (lunes–domingo) — sin entrada manual |
| Exit criteria | Estado de cada criterio con veredicto ok/pendiente/falla. Banner verde si todos se cumplen. |

### Lógica de semanas

`lunesDe(date)` → lunes de la semana de cualquier fecha. `semanaDelPiloto(date)` → número de semana 1-based desde `PILOTO_START` (2026-06-15). Cada semana agrupa eventos por `timestamp >= tsInicio && timestamp < tsFin`. Los datos de cada columna (hogares, con 2 activos, gastos, usuarios) se calculan sobre el slice de eventos de esa semana.

### Archivos

| Archivo | Cambio |
|---------|--------|
| `admin.html` | **Nuevo.** Dashboard completo en un solo archivo — HTML + CSS + JS inline |

### Commit

```
feat: dashboard admin piloto — admin.html (Fase 42)
docs: Fase 42 + DA-22
```

---

*Organiza2 — Bitácora v2.3 | Junio 2026*

## Fase 43 — Fix footer presupuesto base: total mes y total año (Junio 2026)

**Problema:** El footer de "Presupuesto base" en Config mostraba un único total que sumaba el valor máximo anual de cada ítem sin respetar frecuencias ni meses. Ítems de fecha fija (cesantías, SOAT, predial, primas) se sumaban como si ocurrieran todos los meses, inflando el número.

**Solución:** Dos totales en el footer, calculados correctamente con `calcPresupuestoBase` (DA-8):

- **Total mes (ej: jun)** — solo los ítems que aplican en el mes actual
- **Total año** — suma real de los 12 meses

**Decisión UX:** Se descartó agregar flechas de navegación de mes a Config — Config es configuración, no consulta histórica (DA-16). El mes se indica en la etiqueta del total.

### Archivos

| Archivo | Cambio |
|---------|--------|
| `presupuesto.js` | `totalGlobal` reemplazado por `totalMes` (vía `calcPresupuestoBase(item, curM)`) y `totalAnio` (suma de los 12 meses). Footer HTML actualizado. |
| `presupuesto.css` | `.cfg-bud-footer` en columna con dos filas. Nuevas clases: `.cfg-bud-footer-row`, `.cfg-bud-mes` (verde). |
| `sw.js` | Bump `CACHE_NAME` `organiza2-v2-4` → `organiza2-v2-5` para forzar recarga del shell. |

### Commits

```
fix: footer presupuesto base muestra total mes y total año correctos
fix: estilos footer presupuesto base para dos filas
docs: decisión §12 footer presupuesto base total mes y año
fix: bump cache v2-5 para cargar cambios presupuesto base
```

---

## Fase 44 — Fix cálculo de presupuesto en todos los tabs (Junio 2026)

**Contexto:** Al implementar la Fase 43 (footer con total mes y total año), se descubrió que el bug de cálculo de presupuesto era más profundo — afectaba "Cómo vamos", Análisis y Config. La raíz: `calcPresupuestoBase` chequeaba `frecuencia` antes que `months`, y ningún ítem tenía `frecuencia` guardada en Firebase (todos `undefined`), por lo que todos se trataban como mensuales.

**Bug raíz:** En `calcPresupuestoBase`, el orden de chequeo era incorrecto:
```js
// Antes (bug): frecuencia primero → months nunca se evaluaba
if (frec === 'mensual') return b;
if (item.months && item.months.length) { ... }

// Después (fix): months primero → fecha fija tiene prioridad
if (item.months && item.months.length) { ... }
const frec = item.frecuencia || 'mensual';
if (frec === 'mensual') return b;
```

**Bug secundario:** El presupuesto base solo existe en el nodo de junio en Firebase — no se propaga a otros meses. `loadFixed()` solo buscaba el mes inmediatamente anterior, que también estaba vacío.

**Fixes aplicados:**

| Archivo | Cambio |
|---------|--------|
| `finanzas.js` | `calcPresupuestoBase`: `months` tiene prioridad sobre `frecuencia` |
| `finanzas.js` | `recalc()`: `tBud` usa `calcPresupuestoBase(r, curM)` |
| `finanzas.js` | `renderResumen()`: `tBud` y `bud` por categoría usan `calcPresupuestoBase(r, curM)` |
| `finanzas.js` | `loadFixed()`: busca hacia atrás hasta 12 meses para encontrar mes con budgets |
| `presupuesto.js` | `tieneBudget` movido post-snapshots, usa `Object.keys(budgetAnual).length > 0` |
| `presupuesto.js` | `totalMes` y `totalAnio` calculados desde `catsVisibles` con `calcPresupuestoBase` |
| `analisis.js` | `_renderSemaforoConData` recibe `mes` como parámetro explícito |
| `analisis.js` | Fallback para meses sin datos en Firebase usa `D` con ingresos fijos respetados (`r.fixed ? r.value : 0`) |
| `analisis.js` | `tBud` y `bud` por categoría usan `calcPresupuestoBase(r, mes)` |
| `sw.js` | Bumpeado de v2-9 → v2-13 (múltiples iteraciones por orden incorrecto de commits) |

**Aprendizaje de proceso:** El bump de `sw.js` debe ser siempre el último commit, después de que todos los archivos modificados estén propagados en GitHub Pages. Subir el SW antes congela una versión bugueada en el cache.

**Resultado:** Los tres tabs muestran presupuesto correcto por mes, respetando ítems de fecha fija y proyectando ingresos fijos en meses futuros sin datos.

---

## Fase 45 — Fix visual: tamaño de fuente en totales del presupuesto base (Junio 2026)

**Contexto:** Al revisar el tab Config, se detectó que los valores de "Total mes" y "Total año" en el footer del presupuesto base aparecían con un tamaño de fuente notablemente mayor al resto del tab. El texto de la etiqueta (`.cfg-bud-total`) tenía `font-size: .78rem` correcto, pero el valor numérico (`.cfg-mono`) heredaba el tamaño base del documento por no tener `font-size` propio.

**Fix aplicado:** Se agregó `font-size: .78rem` directamente en `.cfg-bud-footer-row`, para que tanto la etiqueta como el valor hereden el mismo tamaño sin afectar otros usos de `.cfg-mono` en el resto de la app.

| Archivo | Cambio |
|---------|--------|
| `presupuesto.css` | `.cfg-bud-footer-row`: agregado `font-size: .78rem` |
| `sw.js` | Cache bumpeado de v2-13 → v2-14 |

**Aprendizaje de SW:** Esta fase sirvió como prueba intencional del ciclo de actualización de la PWA: hacer push → cerrar la app del multitarea → volver a abrir → verificar que el nuevo SW tome control y el cambio visual se refleje.

---

## Fase 46 — Alineación de documentación (Julio 2026)

**Contexto:** Auditoría de consistencia entre las instrucciones del proyecto Claude y la documentación en Fuentes. Se detectaron desactualizaciones acumuladas durante las Fases 34–45.

**Hallazgos resueltos:**
1. **Colisión DA-19:** la DA de telemetría (Fase 34) reutilizó el número DA-19, ya asignado a "Ahorro es indicador de primer nivel". Decisión: Ahorro conserva DA-19; telemetría renumerada a **DA-25**.
2. **Nombre del repo:** `REGLAS_IA.md` referenciaba `organiza2/finanzas-familia`. Corregido a `organiza2/hogar` (URL app: `organiza2.github.io/hogar`).
3. **Regla de Service Worker documentada:** bump de `CACHE_NAME` en cada deploy con cambios HTML/CSS/JS, siempre en el último commit (aprendizaje Fase 44). Agregada a `REGLAS_IA.md`, instrucciones y contexto maestro.
4. **CONTEXTO_MAESTRO actualizado:** estado "Piloto listo para lanzar" → "Piloto activo"; implementado extendido con Fases 34–45 (telemetría, SW, admin.html, edición de registros); tabla de DAs completa DA-0 a DA-25 con DA-10 en su redacción vigente (catálogo único, tres artefactos).
5. **Instrucciones del proyecto Claude actualizadas** con los mismos cambios.
6. **Regla de Arbitraje — GitHub:** el repo `main` es el árbitro final del estado real del proyecto. Ante duda, la IA verifica Fuentes contra `raw.githubusercontent.com/organiza2/hogar/main/` (verificación canario: `CACHE_NAME` de `sw.js`). Jerarquía de verdad: GitHub `main` → Fuentes → instrucciones/memoria. Agregada a `REGLAS_IA.md`, instrucciones del proyecto y contexto maestro.
7. **README alineado:** DA-10 corregida a su redacción vigente (catálogo único), piloto marcado 🔄 En curso en estado y roadmap, agregados SW/telemetría/admin/edición de registros, y precisada la ubicación de la documentación (proyecto en `docs/` · `README.md` y `REGLAS_IA.md` en la raíz). En `REGLAS_IA.md` se corrigió además la lista de docs de referencia (decía DA-0 a DA-17 y `bitacora_v2_5.md`, archivo inexistente).

| Archivo | Cambio |
|---------|--------|
| `arquitectura_v2_3.md` | DA-19 → Ahorro · DA-25 telemetría · versión 2.6 |
| `bitacora_v2_3.md` | Nota de renumeración en Fase 34 · esta entrada |
| `REGLAS_IA.md` | Repo/URL corregidos · estado piloto · Regla de Service Worker · Regla de Arbitraje |
| `CONTEXTO_MAESTRO_ORGANIZA2.md` | Estado actual + tabla DAs completa + Regla de Arbitraje |
| `README_v2_3.md` | Piloto en curso · DA-10 vigente · SW/telemetría/admin · ubicación docs |

Sin cambios de código — no requiere bump de `sw.js`.

---

## Fase 47 — Fix telemetría offline + hallazgos del piloto (Agosto 2026)

**Contexto:** Revisión de los datos reales del piloto en `admin.html` tras 9 semanas. Los números expusieron un bug de telemetría y una falla de diseño en el onboarding que ningún criterio de salida estaba capturando.

### 1. Bug corregido — gastos offline no contabilizados

`submitDaily()` en `daily.js` llamaba a `trackEvent('gasto_registrado')` únicamente en la ruta de escritura exitosa online. Las dos rutas alternas — `!navigator.onLine` (return temprano) y el `catch` de error de escritura — encolaban el gasto con `oqAdd()` pero salían sin registrar el evento.

**Efecto:** el gasto se guardaba y sincronizaba correctamente, pero la telemetría lo perdía de forma permanente. En una PWA orientada a gama media con conectividad irregular, el uso real es **mayor** que el reportado por el dashboard.

**Fix:** `trackEvent('gasto_registrado')` agregado en ambas rutas. Cambio quirúrgico, dos líneas.

| Archivo | Cambio |
|---------|--------|
| `daily.js` | `trackEvent` en rama offline y en `catch` de `submitDaily()` |
| `sw.js` | Bump `organiza2-v2-14` → `organiza2-v2-15` |

Formalizado como **DA-27**: la telemetría cubre todas las rutas de éxito funcional, no solo la online.

### 2. Hallazgo de datos — discrepancia 152 vs 74

El contador global de `admin.html` reportaba 152 gastos acumulados, mientras la tabla semanal sumaba 74 (S1–S4). La diferencia son ~78 registros en las semanas 5–10, que el dashboard **no renderiza** porque la tabla itera solo hasta `PILOTO_WEEKS = 4`.

Confirma que la telemetría siguió escribiendo — no hubo caída del sistema, sino ceguera del tablero.

### 3. Hallazgo — SNBDPA no aparece en el conteo de hogares

`trackEvent('hogar_creado')` solo se dispara en `hogar.js:36`, al crear un hogar nuevo. SNBDPA existe desde la v2.1, anterior a la Fase 34 (telemetría). El evento nunca ocurrió.

**Consecuencia:** "Hogares creados: 2" subcuenta. Los hogares reales del piloto son **3**. Esto explica la aparente inconsistencia de S2 (3 uids activos · 2 hogares · 0 hogares con 2 activos): son tres hogares con un miembro activo cada uno.

### 4. Hallazgo crítico de producto — P1 colapsa dos preguntas distintas

La pantalla P1 del onboarding (`presupuesto.js:130-138`) ofrece tres opciones cuyo subtexto mezcla dos dimensiones independientes:

| Opción | Etiqueta | Subtexto | Dimensión que describe |
|--------|----------|----------|------------------------|
| `soltero` | Solo | "Manejo mis finanzas" | **Quién opera la app** |
| `pareja` | En pareja | "Sin hijos por ahora" | Composición del hogar |
| `familia` | Familia | "Con hijos" | Composición del hogar |

Un padre casado que lleva el control financiero él solo lee *"Solo · Manejo mis finanzas"* y lo elige con honestidad — está respondiendo a la pregunta que el texto le hace.

**Consecuencia grave:** `presupuesto.js:517` fuerza `tieneEducacion = false` cuando `tipoHogar !== 'familia'`. Por DA-7 el perfil filtra toda la UX, de modo que la categoría 📚 Educación desaparece de P4, P5 y del tab Hoy. Ese usuario **no puede registrar el colegio de su hija** — probablemente su mayor gasto del año.

**Vacío adicional:** no existe casilla para padre o madre soltera con hijos. "En pareja · sin hijos" y "Familia · con hijos" no cubren ese caso.

**Fix aplicado — pregunta explícita en P1.5 (DA-26).** Se evaluaron tres opciones con mockup; ver `decisiones_junio2026.md` §15. La aprobada **no toca P1**: añade la pregunta *"¿Tienes hijos?"* en P1.5, visible únicamente cuando `tipoHogar === 'soltero'` — el único tipo cuyo subtexto habla de operación y no de composición. Es obligatoria: bloquea el botón *Continuar* hasta responderse.

| Caso | `tieneEducacion` | ¿Cambia? |
|------|------------------|----------|
| Familia | `true` | — igual que antes |
| Familia apagando el toggle | `false` | — igual que antes |
| Pareja | `false` | — igual que antes |
| **Soltero con hijos** | **`true`** | ✅ **caso corregido** |
| Soltero con hijos, apaga el toggle | `false` | nuevo, coherente |
| Soltero sin hijos | `false` | — igual que antes |

La respuesta **no se persiste** en Firebase: al reabrir `_soloFlags` se infiere de `perfil.tieneEducacion === true`. Evita un campo de esquema nuevo. La pregunta también aparece en `_soloFlags`, de modo que el hogar ya afectado **se autocorrige** desde *Actualizar mi hogar*, sin los dos pasos manuales que hacían falta.

### 5. Contexto cualitativo del piloto (más valioso que las métricas)

Razones reales por las que ningún hogar tuvo dos miembros activos:

| Hogar | Razón | Naturaleza |
|-------|-------|------------|
| SNBDPA | Celular dañado — no pudo instalar | Barrera técnica |
| Hogar 2 | *"Él llevaba el control del gasto"* | **Señal de producto** |
| Hogar 3 | Fuera del país | Circunstancia |

Dos de tres no constituyen evidencia contra la tesis del producto. La tercera sí es información: sugiere que en el hogar latino puede existir **un administrador financiero, no dos co-registradores**. Si se confirma, el criterio de salida *"≥3 hogares con ambos miembros activos"* estaría midiendo un comportamiento que quizá no deba ocurrir — y el valor para el segundo miembro sería **ver** (tab Resumen, ¿Quién pagó?), no registrar.

> ⚠️ **Salvedad:** una sola respuesta, de un solo hogar. Hipótesis a validar, no hallazgo. No se rediseñan criterios de salida con n=1.

### Defectos detectados en `admin.html`

| # | Problema | Ubicación |
|---|----------|-----------|
| 1 | Tabla semanal congelada en 4 semanas — semanas 5+ invisibles | línea 546 |
| 2 | Header muestra "Semana 4 de 4 · hasta 13 jul" desde julio | línea 392 |
| 3 | Criterio S4 anclado a la semana calendario 4, no a la última completa | línea 434 |
| 4 | `hogaresCon2` acumula histórico, no mide actividad concurrente | líneas 381-388 |
| 5 | `fmt(n)` devuelve `—` para `0` — no distingue "cero" de "sin datos" | línea 338 |
| 6 | Lectura sin límite de `metricas/eventos` | línea 352 |
| 7 | Guard de `ADMIN_UID` es solo client-side; reglas dan `.read` a todo auth | `firebase-rules.json:54` |

**Aprendizaje:** un dashboard con ventana fija se vuelve silenciosamente obsoleto. No falla, no avisa — sigue mostrando datos correctos de un período equivocado.

### Reparación de `admin.html` (misma fase)

| # | Corrección |
|---|-----------|
| 1 | La tabla semanal recorre las semanas **realmente transcurridas** (tope `MAX_FILAS = 16`), no cuatro fijas |
| 2 | Cabecera sin recorte: muestra la semana real del piloto y la fecha de inicio |
| 3 | Criterio de registro anclado a la **última semana completa**, no a la semana calendario 4 |
| 4 | Criterio de sostenimiento: *"≥ 3 hogares con 4+ semanas de registro propio"*, contadas **desde la entrada de cada hogar** — alinea el código con `producto_v2_3.md` §9 |
| 5 | `hogaresCon2` exige concurrencia en alguna semana; antes acumulaba histórico e incluía hogares abandonados |
| 6 | `fmt()` distingue `0` (dato real) de `undefined` (ausencia de dato) |
| 7 | **Sección nueva** — *"Hogares · cada uno desde su entrada"*, con columna de patrón de uso: `2 registran` / `admin + observador` / `1 solo` |

El punto 7 permite medir la hipótesis del administrador único **sin telemetría nueva**: `usuario_activo` sin `gasto_registrado` para un mismo `uid` identifica a un observador.

Pendientes de `admin.html` no abordados: lectura sin límite de `metricas/eventos` y guard de `ADMIN_UID` solo client-side (las reglas dan `.read` a cualquier `auth != null`).

### Archivos entregados en la fase

| Archivo | Cambio |
|---------|--------|
| `daily.js` | Telemetría en rutas offline — refuerza DA-25, sin DA propia |
| `presupuesto.js` | Pregunta *¿Tienes hijos?* en P1.5 + `eduFlag` desacoplado de `tipoHogar` (DA-26) |
| `presupuesto.css` | Estilos `.onb-q`, `.onb-q-t`, `.onb-q-btns` |
| `admin.html` | Ventana real de semanas, anclaje por hogar, patrón de uso |
| `producto_v2_3.md` | Panorama competitivo agosto 2026 (§3) |
| `arquitectura_v2_3.md` | DA-26 y DA-27 |
| `decisiones_junio2026.md` | §15 (opciones evaluadas y decisión adoptada) · §16 (Mascotas aplazada) |
| `REGLAS_IA.md` | Acceso al repo: límites de cuota y frescura por SHA |
| `sw.js` | Bump `v2-14` → `v2-15` → `v2-16` |

### Backlog abierto tras la fase

- **Mascotas como categoría** — propuesta y pospuesta deliberadamente. Gasto real e invisible (veterinario, alimento, vacunas, guardería), ortogonal al tipo de hogar, por lo que encajaría como flag `tieneMascotas` en P1.5. Requiere DA-10 (tres artefactos) y definir la frecuencia de cada ítem. Ventana relevante: conviene **antes** de reclutar la fase 2, para que los hogares nuevos la reciban sin migración
- `_tx()` sigue atado a `tipoHogar === 'soltero'` — lenguaje singular para quien administra solo aunque viva en pareja
- Sin casilla propia para madre o padre soltero con hijos en P1

---

## Fase 48 — Versión visible y aviso de actualización (Agosto 2026)

**Contexto:** durante el piloto no había forma de saber qué versión tenía una familia sin pedirle que abriera las herramientas de desarrollo. Se añade la versión al login y un aviso accionable cuando hay código nuevo.

### El error que se evitó

La primera propuesta era hardcodear el build esperado en `index.html` y compararlo. **No funciona:** `./index.html` está en el `SHELL` del Service Worker con estrategia cache-first. Un usuario desactualizado carga el `index.html` viejo, con el número viejo, que coincide con su cache viejo — y la comparación reporta "al día". El mecanismo sería ciego exactamente en el único caso que debe detectar.

**Solución (DA-28):** la etiqueta se deriva de `caches.keys()` en runtime. Refleja el código que **realmente** está corriendo, no el que debería. Sin segunda fuente de verdad y sin mantenimiento: bumpear `CACHE_NAME` ya actualiza la etiqueta.

### Detalle técnico

| Aspecto | Decisión |
|---------|----------|
| Origen del número | `caches.keys()`, prefijo `organiza2-v` |
| Orden | **Numérico descendente** — `sort()` de strings pone `v2-9` después de `v2-17` |
| Formato | `v2.3 · build 17` — "build" comunica que es técnico y desechable; `v2.3` es la versión de producto |
| Primera visita | Sin cache aún: muestra solo `v2.3`. Comportamiento correcto, no es error |
| Ubicación | Bajo el botón de Google, dentro de `.login-body` |

### Aviso de actualización

`sw.js` ya tenía `skipWaiting()` + `clients.claim()`, de modo que **el Service Worker nuevo se instala y activa solo**. Lo único pendiente es recargar la página para que corra el código nuevo.

Por eso el aviso **no explica cómo instalar nada** — ya está instalado. Ofrece un botón *Actualizar* que hace `location.reload()`. Un toque en lugar de instruir a cada familia sobre cómo cerrar la app por completo, y elimina el problema de iOS que exigía abrirla dos veces.

Detección vía `registration.addEventListener('updatefound')` → `statechange` → `state === 'activated'`, con guarda `navigator.serviceWorker.controller` para no mostrar el aviso en la primera instalación.

**Texto elegido:** *"Hay una versión nueva lista"*, no *"Tu versión está desactualizada"*. Si alguien no abre la app en semanas, verá el aviso apenas entre sin haber hecho nada — informar sin culpar evita que se lea como reproche.

### Archivos

| Archivo | Cambio |
|---------|--------|
| `index.html` | `#appVersion` y `#updBanner` en el login · `_pintarVersion()` y `_avisarActualizacion()` en el registro del SW |
| `css/login.css` | `.login-version`, `.upd`, `.upd-txt`, `.upd button` |
| `sw.js` | Bump `v2-16` → `v2-17` |

### Portabilidad

El patrón es independiente de Organiza2 y se reutilizará en **Follower**. Para trasladarlo solo hay que cambiar el prefijo del filtro (`organiza2-v` → el `CACHE_NAME` correspondiente) y la versión de producto mostrada. Requisitos: que el SW use `skipWaiting()` y que `CACHE_NAME` termine en un entero incremental.

---

## Sesión — Diseño del Planeador v3.0 (Agosto 2026)

**Regla de Validación rota conscientemente.** `docs/producto.md` §9 exige cumplir los criterios de salida del piloto de Finanzas antes de construir Planeador o Alimentación — criterio no cumplido a la fecha (ningún hogar del piloto ha tenido dos miembros simultáneamente activos). Jaime decidió avanzar de todos modos, como product owner, motivado por presión competitiva observada (FamilyWall invirtiendo en publicidad en español). Esa presión fue evaluada en sesión y no se consideró, por sí sola, motivo suficiente — el diferencial de Organiza2 frente a FamilyWall se mantiene intacto (frecuencia latina, servicio doméstico, modelo de pareja no-Todoist). La decisión de romper la regla quedó tomada y nombrada explícitamente, con el riesgo declarado: se diseñó una especificación funcional casi completa sin validación real de ninguna familia.

**Trabajo de la sesión:** diseño completo del Planeador — modelo de datos (`items/` con tipos Recordatorio/Compromiso, `metas/` con sub-pasos), ciclo de responsabilidad compartida sin asignación tipo Todoist (`creadoPor` / `tomadoPor` reversible / `resueltoPor`), integración de solo lectura con Finanzas vía `calcPresupuestoBase` para proyectar avance de metas, y extensión del principio de DA-14 ("solo lectura") de Finanzas hacia Pendientes y Metas — **Hoy actúa, Cómo vamos observa**. Mockup interactivo construido y validado en dispositivo real, con varias iteraciones de corrección en vivo (Meta removida del selector de Pendientes tras confirmarse que ya tenía su propia sub-tab; estado vacío vs. con-metas diferenciado).

**Huecos declarados, no resueltos en esta sesión:**
- Copy final de Recordatorio/Compromiso/Meta — quedó pendiente una ronda de opciones comparadas, nunca se ejecutó.
- Reglas de seguridad de Firebase para `items/` y `metas/` — verificado en `firebase-rules.json`: no existen hoy. Deben diseñarse en la sesión de desarrollo, no se improvisaron aquí.
- Reparto de proyección de ahorro entre múltiples metas activas simultáneas — hipótesis, no confirmado como necesidad real.

**Documento completo:** `docs/propuestas/planeador.md`. **Mockup:** `docs/mockups/planeador.html`.

---

## Sesión — Diseño de Alimentación v1.0 (Agosto 2026)

**Regla de Validación rota conscientemente, extendiendo la excepción de Planeador.** La ratificación de la sesión de Planeador había nombrado explícitamente que "la regla sigue vigente para Alimentación" (`docs/producto.md` §9). Esta sesión revierte esa distinción: Jaime decidió, como product owner, aplicar el mismo criterio de excepción consciente a Alimentación — mismo razonamiento ya evaluado para Planeador (diferenciales estructurales frente a FamilyWall y al panorama de apps de listas/menú), no un motivo nuevo. El criterio de salida del piloto sigue sin cumplirse.

**Origen del diseño: flujo doméstico real de Jaime, no una hipótesis de producto.** Empleada anota faltantes → Jaime valida contra nevera/despensa → compra separando por categoría → registra gasto total por categoría al final, sin precio por producto. Confirmado en campo, pero **n=1** — ningún otro hogar del piloto lo ha mencionado, porque el módulo no existe. Se descartó explícitamente un planificador de menú/loncheras automático como primer enfoque (dominio culinario, no financiero — violaría la Regla de Posicionamiento), dejándolo nombrado como backlog futuro condicionado al mismo flag `tieneEducacion` que ya usa DA-26, activable solo para hogares con hijos en edad escolar.

**Hallazgo de mercado que sostiene el diferencial:** ningún competidor revisado (FamilyWall, apps de menú tipo Mealime, apps de lista tipo AnyList/Bring!, escáneres de recibos tipo GroceryTracker Pro) conecta frecuencia de compra con presupuesto sin depender de precio por producto — todos los análisis de patrón de consumo existentes en el mercado están atados a precio por ítem, justo lo que el flujo real de Jaime rechaza por no tener sentido con productos como la papa o la carne.

**Trabajo de la sesión:** modelo de datos (`alimentacion/listado`, `catalogoHogar`, `historial`), vínculo con Finanzas por categoría — nunca por producto, sin precio individual —, reutilizando el formulario de gasto diario ya existente (DA-1 intacto). Cierre de compra resuelto como recordatorio pasivo, no formulario forzado. Catálogo global semilla construido en conjunto con Jaime (~140 productos en tres categorías, con corrección de duplicados, ortografía y una distinción culinaria real: fríjol seco vs. fríjol verde fresco, tratados como productos distintos a propósito). Convención de normalización fijada explícitamente (minúsculas, sin mayúscula inicial, singular/plural según uso real hablado) para proteger el patrón de consumo de contarse mal.

**Corrección en vivo durante la sesión, documentada porque casi se pierde:** la primera versión del mockup ubicó el patrón de consumo en la tab Análisis, usando la clase CSS `.an-tab` (propia de esa tab en `finanzas.css`) — contradiciendo sin querer que el mockup real de Planeador ya había resuelto este mismo problema con Hoy-actúa/Cómo-vamos-observa (DA-14) y una clase genérica propia, `.sub-tab`, para no acoplar el mecanismo a Análisis. El error se detectó por señalamiento directo de Jaime, no por revisión propia, y se corrigió trayendo el mockup real de Planeador en vez de confiar en el resumen en memoria — Corolario 1 de la Regla de Oro (un solo documento no es toda la búsqueda) aplicado sobre el propio trabajo de la sesión, no solo sobre el código del repo.

**Decisión de ubicación de interfaz, comparada en vivo:** construir Mercado como sub-tab propio (Opción A) apretaba la fila de sub-tabs a 4 elementos en ~360px de ancho — problema real, visible en captura de pantalla del propio Jaime en el mockup (que además destapó un bug de layout no relacionado: `body` sin `flex-direction:column` estiraba el selector de comparación a la altura completa del teléfono). Se construyó una segunda opción (B) dentro del mockup: botón fijo en Pendientes que abre listado o patrón en pantalla propia, reutilizando el patrón real de `modal-overlay`. Jaime eligió B con motivo explícito: *"no compite con nadie, es una feature adicional"* — priorizando no perturbar la navegación principal sobre la visibilidad inmediata de una acción de uso semanal. Costo aceptado y nombrado: Mercado queda un paso más lejos que Gastos, detrás de una tab (Pendientes) que conceptualmente pertenece a Planeador.

**Huecos declarados, no resueltos en esta sesión:**
- Normalización de nombres de producto — el catálogo + autocompletar reduce el problema hacia adelante, no lo elimina; sin mecanismo de fusión retroactiva entre grafías ya separadas en `catalogoHogar`.
- Foto/OCR del listado manuscrito — técnicamente posible, pero exige API de visión externa (reconocimiento de letra manuscrita informal), con las mismas preguntas de costo, proveedor y privacidad que la decisión pospuesta de notificaciones push en Planeador. Queda nombrado como v1.1, no diseñado.
- Catálogo global sin validar con Anny ni con el piloto — construido con conocimiento general de mercado colombiano, no con revisión sistemática.
- Reglas de seguridad de Firebase para `alimentacion/` — mismo hueco que Planeador dejó para `items/`/`metas/`, no diseñadas en esta sesión.

**Documento completo:** `docs/propuestas/alimentacion.md`. **Mockup:** `docs/mockups/alimentacion.html`.

---

## Sesión — Feedback de piloto: presupuesto por tipo, ahorro sugerido, responsable por ítem y agenda .ics (Septiembre 2026)

**Origen:** cuatro notas de voz de una familia del piloto, transcritas por WhatsApp con partes ilegibles, más una foto del Excel personal del mismo hablante. Procesadas con la taxonomía obligatoria (hipótesis / confirmado en código / confirmado en campo) y contrastadas contra `arquitectura.md` y el código vivo antes de aceptar cualquier premisa — **n=1**, un solo hogar, con perfil más sofisticado que el promedio del piloto (Excel propio, portafolio de inversión, usuario previo de Splitwise).

**Hallazgo #1 — Esencial/No esencial como checkbox por ítem.** Propuesta inicial (macro-categoría separada, ahorro forzado primero) se descartó tal cual: el propio Excel del hablante la contradice (Ahorro vive dentro de "Esencial", no aparte). Refinada en conjunto a un flag booleano **por ítem, a decisión de la familia**, agrupado en Cómo Vamos. Confirmado en código que el respaldo semántico ya existe y no se usa: el onboarding P4/P5 (`docs/producto.md` §7, "Presupuesto Base — Onboarding") pregunta exactamente esta distinción (lo que sí o sí hay que pagar / lo que varía) y hoy no queda conectada a nada después de responderse. Candidato fuerte, condicionado a segunda familia que lo pida sin sugerírselo.

**Hallazgo #2 — % de ahorro sugerido (no impuesto), derivado del ingreso.** Mismo patrón: usar P3 (¿con cuánto cuentan?) para proponer una meta editable por la familia. Riesgo de diseño nombrado y no resuelto: si el badge de Ahorro (DA-19) marca "no cumplido" en rojo cuando la familia no llega a la meta sugerida, el tono de reproche que el proyecto evita a propósito (ver Fase 48, aviso de versión) se cuela por la puerta de atrás aunque la meta sea nominalmente opcional. Pendiente de decidir explícito en mockup si se construye.

**Hallazgo #3 — Ingreso variable por rentabilidad de portafolio.** Descartado. Perfil atípico del piloto, sin segunda fuente. Queda solo como registro de que se evaluó y por qué se dejó fuera.

**Hallazgo #4 — Subcategoría dentro de categoría (auto 1/auto 2, mensual/eventual).** Descartado como necesidad de producto. La parte de frecuencia mensual/eventual ya está resuelta por DA-8 (`calcPresupuestoBase`, campo `frecuencia` + `months[]`) a nivel de ítem — el hablante no lo vio en su propio Excel porque su Excel es más plano que el producto real. La parte de "dos instancias de la misma categoría" no requiere cambio de modelo: se resuelve nombrando dos categorías distintas en el catálogo plano actual.

**Hallazgo #5 — Ingresos adicionales/bonificaciones.** El hablante asumió que esto no existía; **confirmado en código que sí existe** (`presupuesto.js`: `abrirModalIngresoExtra`, `guardarModalIngresoExtra`, fila "Otros ingresos" en `income[]`). No es diseño nuevo — queda como tarea de verificar cobertura real, no de construir.

**Hallazgo #6 — Deuda por transacción estilo Splitwise → reformulado a responsable por ítem del presupuesto.** La propuesta literal (saldo cruzado entre personas por gasto puntual, con porcentajes) se descartó explícitamente: `docs/producto.md` §3 tiene a Splitwise catalogado en "Bloque B — Finanzas compartidas", con la debilidad textual *"organizan dinero, no organizan el hogar"* — construirla tal cual habría sido replicar la debilidad ya identificada en la competencia, no una fortaleza propia. El fondo real del comentario, aclarado por Jaime, es distinto: **qué miembro se compromete a pagar qué ítem o categoría, definido al planear el mes** — no una deuda que se salda después. Confirmado en código que no existe ningún campo de responsable/asignado por ítem hoy; lo más cercano es `daily/` (quién registró el gasto real) y `¿Quién pagó?` (comparación agregada de fin de mes), ninguno de los dos captura el compromiso previo. Coherente con el diferencial de "responsabilidad compartida" ya documentado frente a la ola 2025-26 de calendarios familiares. Candidato fuerte junto con #7, con la misma pregunta de granularidad que el Hallazgo #1 (por categoría completa o por ítem).

**Hallazgo #7 — Calendario del hogar → enlace `.ics` estándar, opcional.** Reemplaza una idea previa de sincronización bidireccional vía OAuth con proveedores externos (Google Calendar API), descartada en esta misma sesión por requerir backend y romper el stack cerrado. La versión final, propuesta por Jaime: cada evento de Planeador ya tiene fecha y hora, suficiente para generar un archivo `.ics` client-side, sin backend ni autenticación de terceros — Google Calendar, Outlook y Apple Calendar lo importan o se suscriben nativamente. Viable dentro del stack actual (vanilla JS, sin build tools). Sigue bloqueado por depender de Planeador, que a su vez sigue bloqueado por la Regla de Validación (`docs/producto.md` §9) — pero queda anotado en el backlog de Planeador como opción mucho más barata que la sync bidireccional que se había descartado antes de esta sesión.

**Lección de la sesión, no de ningún hallazgo puntual:** procesar el feedback hallazgo por hallazgo, verificando cada uno contra el código vivo antes de opinar, encontró dos cosas que ya existían y estaban desconectadas (P4/P5, ingreso adicional) y una reformulación (Splitwise → responsable por ítem) que la lectura literal de la transcripción no habría dado. El riesgo que la sesión no resuelve, porque no le corresponde resolverlo: las siete ideas vienen de un solo hogar más sofisticado que el objetivo del piloto — evidencia de una fuente, no señal de que el piloto lo necesite.

---
## Sesión — Revisión de `admin.html` y patrón de adopción por miembro (Septiembre 2026)

**Origen:** revisión conjunta de las capturas del dashboard del piloto (Semana 12, 31 ago) contra el código vivo de `admin.html`, seguida de una pregunta abierta sobre por qué "Hogares con 2 activos" lleva 0 de 3 desde el inicio.

**Hallazgo #1 — El dashboard mide "hogar" con dos criterios distintos, confirmado en código.** La tarjeta "Hogares creados" cuenta eventos de tipo `hogar_creado` (= 2). La tabla de detalle (`porHogarDetalle`) arma la lista desde cualquier evento con campo `hogar`, sin exigir `hogar_creado` (= 3: SNBDPA, PCW9BB, GXNSCB). Los criterios de salida usan la base de 3; "Onboarding completo" usa la base de 2 — dos varas distintas en la misma pantalla. GXNSCB tiene actividad real (3 gastos, 2 semanas) pero nunca disparó (o perdió) el evento `hogar_creado`, y por eso no cuenta en la métrica principal. Pendiente: decidir si se corrige el conteo o se documenta la diferencia de criterio explícitamente en el propio dashboard.

**Hallazgo #2 — Patrón de adopción por miembro, confirmado en campo, 3 de 3 hogares.** Ningún hogar del piloto tiene ambos miembros activos simultáneamente (coincide con "Hogares con 2 activos: 0/3" del dashboard). Detalle por hogar:
- SNBDPA — Anny no instaló la app; la instala Jaime.
- PCW9BB (Xiomy) — instaló, no usa.
- GXNSCB (Carolina) — instaló, no usa.

En los tres casos la persona que no adoptó es la mujer del hogar, y las tres están en iOS. Correlación real pero con una confusión sin resolver: no se sabe todavía si los tres hombres del hogar están en Android, lo que separaría si la variable que pesa es plataforma o rol/género — **con n=3 no se puede distinguir**, y no se debe escribir una conclusión de una sobre la otra sin ese dato.

**Hallazgo #3 — Se descartó la hipótesis técnica de instalación, confirmado en código.** `checkPWA()` (`ui.js`) se ejecuta en `DOMContentLoaded`, antes del login, y muestra banner de instalación ("Agregar a pantalla de inicio") a cualquier iPhone/iPad fuera de modo standalone. El mecanismo existe — la ausencia de instrucción no explica el caso de Anny. Hipótesis abierta sin confirmar: si el link se abrió dentro del navegador embebido de WhatsApp en vez de Safari real, el flujo de instalación no está disponible del todo, independientemente del banner.

**Hallazgo #4 — Se descartó la hipótesis de push/notificaciones, confirmado en código.** No existe ningún mecanismo de notificaciones push implementado hoy, en ninguna plataforma (`grep` de "push"/"Notification" en todo el repo solo devuelve usos de `Array.push` y `Firebase.push`). No puede ser la causa de que Xiomy y Carolina no vuelvan, porque nadie recibe notificación alguna todavía.

**Estado real del piloto, sin filtro de dashboard, a Semana 12 de 12+:** 2-3 hogares con actividad real contra meta de 5-10. De los 4 criterios de salida sustantivos, solo "onboarding completo" muestra progreso (2 de 3, sobre una base cuestionada por el Hallazgo #1); el resto está en 0 o 1 de 3. El hallazgo #2 es la explicación directa y de campo de por qué "hogares con 2 activos" no avanza — no es ruido de telemetría.

**Pendiente antes de cerrar este hallazgo:** confirmar sistema operativo de los tres hombres del piloto, y preguntar directamente a Anny, Xiomy y Carolina (no a través de sus parejas) qué pasó en el momento de instalar/al dejar de usar la app.

---
## Sesión — Cierre del piloto v2.3 y app nativa (Diciembre 2026)

**Origen:** se retomó el proyecto después de tres meses sin commits (último: `8032782`, 2 sep). Primero se comprobó que la copia local, el repo y el canario `CACHE_NAME` (`organiza2-v2-17`) estuvieran iguales, y después se leyó el dashboard del piloto en vivo.

**Hallazgo #1 — El piloto quedó detenido en julio, confirmado en datos.** Al 14 dic (Semana 27): SNBDPA tiene 26 semanas de uso sostenido con un solo usuario. PCW9BB registró por última vez el 27 jul y GXNSCB el 1 jul, con 3 gastos cada uno. Desde la Semana 12 hay un solo usuario activo por semana. Tabla y criterios al cierre en `docs/producto.md` §11.

**Hallazgo #2 — Corrección a la sesión "Revisión de `admin.html`" (Sep 2026), confirmado en datos.** Allí se anotó que GXNSCB "nunca disparó el evento `hogar_creado`". En realidad los 2 eventos `hogar_creado` existen, pero se guardan **sin el campo `hogar`**: vienen de los creadores de PCW9BB y de GXNSCB. El hogar sin ese evento es **SNBDPA**. *Hipótesis:* se creó el 11 jun, antes de que existiera la telemetría. Esto cambia cómo se arregla el conteo de `admin.html`, pendiente y sin urgencia.

**Hallazgo #3 — La adopción de un solo miembro se explica por cómo cada hogar reparte las tareas, confirmado en campo (relatado por Jaime).** En PCW9BB y GXNSCB la app la instalaron los esposos, y el presupuesto es tarea de ellos. No era la plataforma (iOS) ni el género: las finanzas las lleva una sola persona por hogar. Por eso "hogares con 2 activos" no podía pasar de 0 solo con Finanzas. Esto refuerza que Organiza2 no es una app financiera: el segundo miembro, si llega, va a llegar por lo que es de los dos, como el Planeador (*hipótesis*). Antes de este dato, Jaime había atribuido el abandono a la dificultad de instalar; la evidencia de que Xiomy y Carolina sí instalaron no encajaba con esa explicación.

**Hallazgo #4 — Necesidad de campo para el Planeador, confirmado en campo (SNBDPA).** Dicho por Jaime: con dos hijas (7 y 3 años) hay cada vez más tareas, eventos y citas, y varias los han tomado por sorpresa, con la revisión o la asistencia encima del momento. Es la evidencia más fuerte que ha tenido el Planeador. El badge pasivo de la propuesta original no resuelve ese caso, porque solo avisa si alguien abre la app.

**Decisión C — Cerrar el piloto y reformular §9, ratificada por Jaime.** Se reformula la regla, no se elimina: la validación pasa a hacerse con parejas de las consultorías de Saúl y Xiomy, mostrando una demo instalable desde la tienda; se mide por módulo; el Planeador se desbloquea con SNBDPA como primer hogar real. Los criterios concretos de la nueva validación quedan pendientes. Detalle en `docs/producto.md` §9.

**DA-29 y DA-30 — App nativa y notificaciones, ratificadas por Jaime.** Se descartó publicar la PWA como TWA solo en Android (los dos miembros de SNBDPA usan iPhone) y se descartó meter Capacitor en `hogar` (traería npm al repo). Se adoptó la DA-41 de VaEnCamino (compilar en GitHub Actions, sin Mac), que en VaEnCamino sigue sin construir: Organiza2 sería el primero en usarla de verdad. Las notificaciones remotas pasan al núcleo del Planeador porque, dicho por Jaime, son lo que da certeza de qué eventos se han ido registrando en vivo. Cuenta de Apple como persona natural: el nombre del vendedor en la tienda no le importa al usuario final. La pregunta de la empresa (contratos y datos de menores) es más fuerte para VaEnCamino y se resuelve allá antes de su primer contrato.

**Exportación de datos (no es producto).** Para el presupuesto 2027 de SNBDPA se exportaron, solo con lectura desde la sesión de admin, los 371 gastos de `daily/2026` y el presupuesto base de `pl/2026/5`, a una hoja de Claude ("Gastos 2026 SNBDPA"). No se tocó la app. Observaciones: el registro diario no incluye los gastos fijos, que viven en el presupuesto base. Octubre y noviembre suman cerca de la mitad que junio a septiembre (*hipótesis*: menos registro o un mes más tranquilo). Que `pl/2026` solo tenga mayo es esperado por DA-24, no pérdida de datos.

**Pendientes:**
- Inscribirse en el Apple Developer Program como persona y verificar el estado actual de la cuenta en developer.apple.com/account.
- Hablar con Xiomy como canal: por qué no usó la app.
- Validación con Anny antes de construir el Planeador.
- Definir los criterios de la nueva validación (§9).
- Diagnóstico técnico de DA-29: confirmar que GitHub Actions no cobra macOS en repos públicos, que el contenido va empaquetado (no la URL remota) y el código de `hogar` que solo se activa dentro de Capacitor.
- Mockup del Planeador con notificaciones: qué eventos avisan y a quién.
- Decidir si la Parte II de `REGLAS_IA.md` necesita una línea sobre el repo del empaque. Hoy la regla de conflicto la cubre, porque las DA mandan sobre esa lista.

---
## Fase 49 — Conteo de hogares en `admin.html` y origen de `hogar_creado` (Diciembre 2026)

**Contexto:** primer trabajo de Finanzas después del cierre del piloto. El dashboard decía "Hogares creados: 2" cuando los hogares con actividad real eran 3. Era el hallazgo T1 de la revisión de pendientes.

**Causa raíz, confirmado en código.** `crearHogar()` (`hogar.js:36`) llamaba a `trackEvent('hogar_creado')` antes de `loadHogar()`. En ese momento `window.HOGAR` todavía era `null`, así que el evento se guardaba con `hogar: null`. A `hogar_unido` le pasaba lo mismo en `unirseHogar()` (`hogar.js:54`). Esto corrige del todo el Hallazgo #2 de la sesión "Cierre del piloto v2.3": no se había perdido ningún evento, se guardaban sin el código del hogar cada vez. SNBDPA además no tiene `hogar_creado` porque es anterior a la telemetría.

**Cómo contaba `admin.html`, confirmado en código.** "Hogares creados", el acumulado de la tabla semanal y los porcentajes de onboarding y de "2 activos" contaban eventos `hogar_creado`. La tabla de detalle (`porHogarDetalle`) contaba códigos distintos. Eran dos varas en la misma pantalla.

**Decisión C, ratificada por Jaime:** corregir el conteo y también el origen, en commits separados.

| Commit | Archivo | Cambio |
|---|---|---|
| `39ef6f2` | `admin.html` | Hogares = códigos distintos con cualquier evento, con el mismo criterio que `porHogarDetalle`. El acumulado semanal usa la primera actividad de cada hogar |
| `730d294` | `js/telemetria.js`, `js/hogar.js` | `trackEvent(tipo, hogarCodigo?)`: el segundo argumento es opcional y tiene prioridad sobre `window.HOGAR`. `crearHogar` y `unirseHogar` pasan el código |
| `0c0950e` | `sw.js` | Bump `v2-17` → `v2-18`, en el último commit |

Las otras cinco llamadas a `trackEvent` (`app.js`, `daily.js`, `presupuesto.js`) se revisaron y no cambian: ocurren después de `loadHogar()`.

**Verificación, confirmado en campo (Jaime):** el login muestra `build 18`; el dashboard cuenta 3 hogares; un hogar de prueba nuevo guarda `hogar_creado` con el campo `hogar` lleno.

**Fuera de alcance:** los criterios de salida del dashboard siguen siendo los del piloto cerrado. Se reescriben cuando se definan los criterios de la nueva validación (`docs/producto.md` §9). Siguen abiertos T2 (lectura sin límite de `metricas/eventos`) y T3 (guard de `ADMIN_UID` solo en el cliente).

---
## Fase 50 — Mascotas, Actualizar mi hogar y Reconfigurar sin pérdida de datos (Diciembre 2026)

**Contexto:** segunda parte de la opción A de la revisión de pendientes de Finanzas: Mascotas y la casilla de madre o padre soltero. Mockup en `docs/mockups/mascotas.html`.

### Decisiones ratificadas por Jaime

- **Mascotas como categoría opt-in (DA-31).** Seis ítems, sin campo en P5 (opción A del mockup: igual que Educación, Servicio Doméstico y Seguros). El toggle arranca apagado. Ícono 🐶; la primera versión usó 🐾, que en la prueba de campo se confundía.
- **Madre o padre soltero: se cierra sin cambios.** El caso ya funciona por DA-26: elige *Solo* y P1.5 pregunta *¿Tienes hijos?*. Una cuarta opción en P1 sumaría una decisión para todos los hogares y solo cambiaría el nombre del caso, no lo que hace la app.
- **Actualizar mi hogar abre P1 → P1.5 (DA-21 actualizada).** Opción A frente a una fila nueva en Config.
- **Reconfigurar solo escribe lo que cambió (DA-32).** Opción B frente a una advertencia: una advertencia se acepta sin leer y no evita la pérdida.

### Hallazgos

**Actualizar mi hogar solo abría P1, confirmado en código y en campo.** `abrirActualizarHogar()` usaba `_soloTipo` (solo el tipo de hogar). La pantalla de toggles (`abrirActualizarCategorias`) solo se abría desde el banner de perfil incompleto. Para prender Mascotas, Jaime tuvo que usar *Reconfigurar*. **Error del asistente:** el mockup mostraba *Actualizar mi hogar* abriendo P1.5 porque esa pantalla lleva ese título; no se revisó qué hacía el botón de Config. Corolario 3 de la Regla de Oro aplicado al trabajo propio: un título no es un flujo.

**Reconfigurar pisaba datos, confirmado en campo (SNBDPA).** Al guardar, Servicios (precargado como Agua + Gas + Internet) quedaba entero en Agua y Energía, y Gas e Internet seguían con sus valores: Agua y Energía pasó de 450.000 a 680.000 y Vivienda quedó con 230.000 de más. Se comparó contra la hoja "Gastos 2026 SNBDPA" (`pl/2026/5`). Alimentación, Transporte, Entretenimiento e Ingresos no cambiaron con esos valores, pero el código también reconstruía Ingresos desde cero (nombres y *Otros ingresos* en 0). Jaime corrigió Agua y Energía a mano en Config.

**`migrateCategories` siempre reporta cambios, confirmado en código, anterior a esta fase.** `ITEM_RENAMES` tiene dos renombres de identidad (`Ropa → Ropa`, `Zapatos → Zapatos`), así que cada carga de mes reescribe el nodo completo en Firebase (`finanzas.js:215`). No se tocó para no mezclarlo con Mascotas: queda como **T7**.

### Cambios

| Commit | Archivo | Cambio |
|---|---|---|
| `1a7dbc6` | `finanzas.js`, `utils.js`, `presupuesto.js`, `daily.js` | Categoría Mascotas en los tres artefactos de DA-10, flag `tieneMascotas` con `=== true`, toggle en P1.5, filtros en Config, Análisis y los dos selectores de Hoy |
| `fc9a4f0` | `sw.js` | Bump `v2-18` → `v2-19` |
| `43fb7c6` | `presupuesto.js`, `utils.js` | *Actualizar mi hogar*: `_soloFlags` + `_conTipo`, reutiliza la precarga de `abrirActualizarCategorias`; se elimina `_soloTipo`. Ícono 🐶 |
| `4b906e9` | `sw.js` | Bump `v2-19` → `v2-20` |
| `216dd44` | `presupuesto.js` | `_orig` en `cambiarTipoHogar()`; `_aplicarOnbDataAD()` solo escribe lo que cambió |
| `40bf435` | `sw.js` | Bump `v2-20` → `v2-21` |

**Verificación.** En entorno aislado: `defD()` y `DAILY_ITEMS` siguen iguales (12 categorías); un hogar sin el campo ve 11 y con `true` ve 12; *Reconfigurar* sin cambios deja el presupuesto idéntico; Servicios a 700.000 deja Agua y Energía en 700.000 y Gas e Internet en 0; un ingreso cambiado no toca los demás; el onboarding inicial da el mismo resultado que antes. En campo (Jaime, `build 21`): Mascotas se prende y aparece en Hoy y Config; *Actualizar mi hogar* recorre P1 → P1.5 sin tocar el presupuesto; *Reconfigurar* sin cambios deja Vivienda en 2.488.818.

### Pendientes que salen de esta fase

- **P4 según los toggles.** P4 ("lo que sí o sí hay que pagar") pregunta solo arriendo, servicios, transporte y cuota del vehículo: ni salario de la empleada, ni colegio, ni seguros. La pregunta de Jaime sobre si Mascotas debía ir ahí abre una más amplia: ¿P4 debería armar sus campos según lo que el hogar activó? Rediseño de onboarding, sin ratificar.
- **"¿Cuál es tu mayor reto?" como asesoría.** Confirmado en código: `meta/reto` solo alimenta un mensaje del resumen (reto *ahorro* con ahorro en cero). Diseñarlo como asesoría queda para cuando haya evidencia de la validación con las consultorías.
- **T7** — renombres de identidad en `ITEM_RENAMES`.

---
## Fase 51 — Reglas de Firebase: métricas solo para el admin (Diciembre 2026)

**Contexto:** al priorizar los pendientes de Finanzas, T3 (guard de `ADMIN_UID` solo en el cliente) resultó ser un problema de seguridad y no un detalle del dashboard.

**Hallazgo, confirmado en código.** Tres cosas juntas permitían que cualquier persona con cuenta de Google se uniera a un hogar ajeno:
1. `metricas/eventos` tenía `.read: auth != null`;
2. los eventos guardan el código del hogar (desde la Fase 49 también `hogar_creado`, lo que aumentó un poco la exposición);
3. `miembros/$uid` deja que cada usuario se agregue a sí mismo con solo conocer el código.

El riesgo práctico era bajo (pocos usuarios y nadie conocía la ruta), pero la validación con parejas de las consultorías iba a traer datos reales de terceros.

**Decisión A, ratificada por Jaime:** limitar la lectura de `metricas/eventos` al UID admin. Se descartaron B (no guardar el código en los eventos: más cambios y rompe la tabla por hogar de `admin.html`) y C (invitación aprobada por el creador: rediseño de producto, queda en `arquitectura.md` §10). En el mismo cambio se cerró **T6**: se quitó la regla de escritura de `hist` dentro de cada hogar. Ningún código la usa; `hist` solo aparece en `index-v1.html`, sobre el nodo raíz, que ya estaba bloqueado.

**Procedimiento.**
- Antes de reemplazar nada se comparó la consola con `docs/firebase-rules.json`: eran idénticas campo por campo.
- Rules Playground, con las reglas sin publicar:

| Prueba | Resultado |
|---|---|
| Admin lee `metricas/eventos` | allowed ✅ |
| Otro UID lee `metricas/eventos` | denied ✅ |
| Otro UID escribe un evento | allowed ✅ |
| Escribir en `hogares/SNBDPA/hist/x` | denied ✅ |

La primera versión de la cuarta prueba falló porque el simulador no acepta un string suelto como dato (`"x"`); con `{"a":1}` corrió.

**Verificación, confirmado en campo:** reglas publicadas. `admin.html` carga con la cuenta admin y un gasto real pasó el contador de 320 a 321 (S27 de 0 a 1). La regla de escritura de `metricas/eventos` no cambió, así que esa prueba vale aunque el gasto se haya registrado antes de publicar.

**Documentación.** `arquitectura.md` §8 ya no copia el JSON de las reglas: había quedado vieja apenas cambiaron. Apunta a `docs/firebase-rules.json`, que es la única fuente. Se actualizaron la tabla por nodo, DA-22 y una limitación nueva en §10 (unirse solo exige conocer el código).

### Pendientes nuevos

- **T8** — `index-v1.html` (la app v1 completa) sigue publicada en `organiza2.github.io/hogar/index-v1.html`. Las reglas bloquean sus nodos, pero es código viejo al alcance de cualquiera. Decidir si se borra.
- **T9** — *Reconfigurar* registra `onboarding_completado` porque no es flujo parcial. El dashboard muestra "Onboarding completo: 5 (167% de hogares)" con 3 hogares, inflado por las pruebas de la Fase 50; el criterio de salida marca ✓ en falso. Confirmado en código y en campo. Arreglo probable: no registrar el evento en *Reconfigurar* y contar hogares distintos en el dashboard, como en la Fase 49.
- **Observación sin explicar (hipótesis) — resuelta en la Fase 53:** `admin.html` muestra PCW9BB con "2 registran" (dos UIDs con gastos), pero el relato de campo dice que allí usa la app solo el esposo. Puede que Xiomy haya registrado alguno de los 3 gastos, o que el esposo haya usado dos cuentas. Ningún cambio de hoy tocó esa tabla. Sirve para la conversación pendiente con Xiomy.

---
## Fase 52 — Onboarding contado por hogar (T9) (Diciembre 2026)

**Diagnóstico, confirmado en datos.** Se leyeron los eventos de `metricas/eventos` desde `admin.html` con la sesión admin. Los 5 `onboarding_completado` venían de dos hogares: PCW9BB (27 jul, 21:06 y 21:08) y SNBDPA (14 dic: tres eventos de las pruebas de *Reconfigurar* de la Fase 50). **GXNSCB nunca completó el onboarding.** El valor real es **1 de 3** (solo PCW9BB lo hizo con telemetría; el de SNBDPA es anterior). El *"onboarding 2/3"* del cierre del piloto también estaba inflado, porque PCW9BB contaba dos veces: corregido en `producto.md` §11.

**Causa, confirmado en código.** *Reconfigurar* no es un flujo parcial, así que al guardar registraba `onboarding_completado`. El dashboard contaba eventos, no hogares.

**Decisión C, ratificada por Jaime** (mismo patrón que la Fase 49):
- **`admin.html`:** "Onboarding completo" cuenta hogares distintos.
- **`js/presupuesto.js`:** *Reconfigurar* (`_onbData._orig`) ya no registra el evento. No se creó un evento nuevo: DA-25 limita la telemetría a 6 métricas.
- **`sw.js`:** `v2-21` → `v2-22`.

**Datos borrados en Firebase, con autorización de Jaime.** Los tres eventos de prueba de SNBDPA del 14 dic: `-P8q08FvmeumrDw5FUGK`, `-P8q6GwBamjdoYtXakO9` y `-P8q6Q1Y83jldPmljd8C`. Se borró cada uno por su clave, después de comprobar su tipo y su hogar. Quedan los dos de PCW9BB y 481 eventos en total.

**Verificación.**
- **Simulación:** un onboarding nuevo registra el evento y *Reconfigurar* no registra nada.
- **En producción:** el dashboard muestra "Onboarding completo: 1 (33 %)" y el criterio "1 de 3".

---
## Fase 53 — T7 y limpieza de los gastos de SNBDPA (Diciembre 2026)

### T7 — renombres de identidad en `ITEM_RENAMES`

**Causa, confirmado en código.** `'Ropa': 'Ropa'` y `'Zapatos': 'Zapatos'` no cambiaban nada en ninguno de sus tres usos (`canonicalLabel`, `normalizeCategoryItems` y `migrateCategories`). Lo único que hacían era que `migrateCategories` siempre reportara `changed: true`. Como `subMonth()` escucha el mes y lo reescribe completo con `set` cuando hay cambios, cada carga y cada guardado en Config provocaban una segunda escritura completa. Con dos miembros, cada cambio de uno hacía que el teléfono del otro reescribiera el mes entero, lo que agrava B2.

**Decisión A, ratificada por Jaime:** borrar las dos entradas. Se descartó B (dejarlas y filtrar los renombres de identidad en `migrateCategories`), porque agregaba código para un error que solo existía por esas dos líneas. Commits: `utils.js` y bump `v2-22` → `v2-23`.

**Verificación.**
- *En entorno aislado:* un mes al día ya no reporta cambios. Los cambios reales se siguen detectando: Mascotas faltante y el renombre `Gasolina` → `Combustible`.
- *En producción, con la sesión de Jaime en el navegador integrado:* `migrateCategories(D).changed === false` sobre SNBDPA, diciembre de 2026 (12 categorías, Mascotas incluida).

### Inventario de nombres guardados

**Pregunta de Jaime:** si los datos eran de prueba, ¿valía la pena mantener el traductor (`ITEM_RENAMES`) o convenía rehacer la lista desde cero? La respuesta separó dos cosas. El catálogo (`defD()` y `DAILY_ITEMS`) ya es la lista final. El traductor existe para datos guardados con nombres viejos. Además, SNBDPA no es de prueba: son 26 semanas de uso real. **`pl/` se migra, pero `daily/` nunca se reescribe:** se traduce al leer (DA-3).

**Respaldo.** Jaime exportó desde la consola `hogares/SNBDPA`, `hogares/PCW9BB` y `hogares/GXNSCB`. Los archivos quedan fuera del repo porque tienen correos de los miembros.

**Resultado, confirmado en datos.**

| Hogar | Gastos | Fuera del catálogo |
|---|---|---|
| SNBDPA | 372 (Jaime 366, Anny 6) | 44 |
| PCW9BB | 3 (Carolina 1, Luis 2) | 0 |
| GXNSCB | 3 (Xiomara 3) | 0 |

Los presupuestos (`pl/2026/5` y `pl/2026/11`) ya estaban 100 % dentro del catálogo. El nodo `pl/2026/11` es diciembre, porque los meses se cuentan desde 0. Por DA-24, el presupuesto base ahora vive en diciembre, no en mayo. La hoja "Gastos 2026 SNBDPA" quedó como foto de mayo.

Los 44 gastos fuera del catálogo eran:
- 32 de mayo y principios de junio, con la categoría sin emoji y sin ítem (solo nota);
- 8 con la categoría vieja `🍿 Entretenimiento` o `🎬 Entretenimiento`;
- 3 con `Aseo y víveres` en minúscula;
- 1 con `Salario empleada`.

### Limpieza de `daily/` en SNBDPA

**Ratificado por Jaime**, con las propuestas de reubicación por nota. Las que más pesan:
- Fisioterapia y Psicólogo → Cita Médica.
- Mercado y Carnes → Aseo y Víveres.
- Panadería y Arepas → Alimentación › Otros.
- *Saco* pasa de Salud y Belleza a Vestuario › Ropa.
- *Bombas* pasa de Salud y Belleza a Regalos y Celebraciones › Celebraciones.
- *Claude* y *ChatGPT* van a Streaming, como se registran desde julio.

El plan completo (ruta, valores antes y después) quedó en el script de la sesión.

**Procedimiento.** Desde la app, con la sesión de Jaime, se recorrieron los 44 gastos por su clave. Antes de escribir, cada uno se comparó contra el respaldo (categoría, ítem, nota y monto); si no coincidía, no se tocaba. Solo se cambiaron `category` e `item`. Además se quitó `catClean` en los dos registros de 🎬, porque ningún código lo usa.

**Resultado, confirmado en datos.**
- 44 escritos, 0 saltados.
- Relectura completa: 372 registros, **0 fuera del catálogo**, 0 con `catClean`.
- La suma de montos ($38.321.428) es idéntica a la del respaldo: no cambió ningún valor.
- Efecto en Análisis: los totales históricos de mayo y junio se reparten distinto. Por ejemplo, Salud y Belleza de mayo baja por Saco y Bombas.

### Corrección a la Fase 51

La nota sobre PCW9BB atribuía a Xiomy un posible gasto. **Xiomara es dueña de GXNSCB, no de PCW9BB.** En PCW9BB registran Carolina (1 gasto, 20 jun) y Luis (2, 26 y 27 jul), así que el "2 registran" del dashboard es correcto. Error del asistente al mezclar hogares.

### Pendiente: retirar el código heredado

Con `daily/` y `pl/` dentro del catálogo en los tres hogares, `ITEM_RENAMES`, las correcciones de codificación de `canonicalLabel` y los planes viejos de `migrateCategories` ya no traducen nada en estos datos. Se retiran en una fase propia, después de unos días de uso con los datos limpios. En esa fase entran también el nodo `viaje` de SNBDPA (5 gastos en EUR de la v1, sin regla de escritura) y T8 (`index-v1.html`).

---
## Fase 54 — T2 y limpieza de documentación (Diciembre 2026)

**T2 — `admin.html` lee todos los eventos.** Medido en producción con la sesión admin: 482 eventos en 186 días (2,6 por día), 61 KB, lectura en 0,19 s. Proyección (*hipótesis*): con unos 20 hogares activos, cerca de 10.000 eventos al año, alrededor de 1,3 MB.

**Decisión A, ratificada por Jaime:** no se cambia el código y se deja un umbral escrito en `arquitectura.md` §10 (más de 20.000 eventos o más de 3 s de carga). Se descartaron B (leer solo una ventana de tiempo, que rompe los acumulados del dashboard) y C (totales precalculados: demasiado rediseño para el volumen actual; queda como solución cuando se llegue al umbral).

**Limpieza de documentación.**
- La tabla "Estado auditoría post-Fase 31" de esta bitácora queda marcada como histórica y apunta a `docs/auditoria_v2_3_junio2026.md`, donde todos los hallazgos figuran ✅.
- `producto.md` §13 ya no copia el hex ni las fuentes: apunta a `css/base.css` y a `.claude/skills/organiza2/SKILL.md`, como piden las instrucciones del proyecto.

**Datos de prueba.** Jaime borra a mano el gasto de prueba de la Fase 51 (Vivienda › Arriendo / Hipoteca, $50.000, 14 dic).

### Estado de Finanzas al cierre de esta sesión (Fases 49–54)

Resuelto: T1, T3, T6, T7, T9, T2 (aceptado con umbral), Mascotas, *Actualizar mi hogar*, *Reconfigurar* sin pérdida de datos, caso de madre o padre soltero (cerrado sin cambios) y `daily/` de SNBDPA dentro del catálogo.

Pendiente:
- **Retirar el código heredado**, después de unos días con los datos limpios: `ITEM_RENAMES`, las correcciones de codificación de `canonicalLabel`, los planes viejos de `migrateCategories`, el nodo `viaje` de SNBDPA y T8 (`index-v1.html`).
- **T4** — B2, `save()` con `set` completo: limitación aceptada.
- **T5** — `_tx()` decide singular o plural solo por `tipoHogar === 'soltero'`.
- **Backlog de diseño:** P4 según los toggles del hogar, el reto como asesoría y los candidatos de §10.5 de `producto.md`.
- **Criterios de la nueva validación** (`producto.md` §9): el dashboard todavía mide los del piloto cerrado.

---

## Sesión — Criterios de la nueva validación y admin permanente (Diciembre 2026)

**Origen:** sesión de diseño, sin código, para definir los criterios de la nueva validación (`producto.md` §9). Arranque: canario igual en repo y copia (`organiza2-v2-23`, leído por SHA `a2ee09b`).

**Hallazgos.**
- **`admin.html` sigue anclado al piloto, confirmado en código:** `PILOTO_START = 15 jun`, `PILOTO_WEEKS = 4`, metas de "≥ 3 hogares" fijas, el criterio de "2 miembros activos" y el aviso "listo para iniciar diseño del Planeador".
- **El dashboard del piloto juntaba dos fallas distintas, confirmado en campo:** GXNSCB falló en la activación (nunca terminó el onboarding, Fase 52) y PCW9BB en el hábito (onboarding completo, abandono a las ~6 semanas).
- **La telemetría no mide si alguien consulta *Cómo vamos*, confirmado en código.** Se resolvió sin evento nuevo: el valor lo reporta el asesor.
- **`metricasPiloto()` en `telemetria.js` todavía cuenta eventos y no hogares, confirmado en código.** Solo de consola; se decide en la sesión de código.
- **El reto `acuerdo` guarda dos respuestas distintas según el tipo de hogar, confirmado en código** → DA-34.
- **`hogares/$codigo/meta` es legible por cualquier usuario con sesión, confirmado en código** (`firebase-rules.json`). *Hipótesis:* lo necesita el flujo de unirse. Por eso el código de asesor no va en `meta`.
- **"Crear hogar" ya pregunta dos cosas (nombre y tipo), confirmado en código** (`index.html`), y el invariante dice que ninguna pantalla pregunta dos cosas a la vez. Por eso el código de asesor va en Config. Queda abierto.
- **SNBDPA no tiene `hogar_creado`** (Fase 49), así que el grupo *propio* se define por `meta/creadoPor`. *Hipótesis:* SNBDPA tiene ese campo con el uid de Jaime; por verificar en Firebase.
- **TestFlight, hipótesis:** las versiones caducan a los 90 días (foro de desarrolladores de Apple) y la primera versión externa pasa por revisión. Anotado en DA-29.
- **La Parte II de las instrucciones en claude.ai y `REGLAS_IA.md` ya divergen, confirmado en los dos textos:** la copia de claude.ai tiene secciones que el archivo no tiene (identidad visual, más lecciones, protocolo de 6 pasos). Pegar el archivo encima borraría eso. Pendiente decidir cuál manda antes de volver a pegar.

**Decisiones ratificadas por Jaime.**
- **Construir y validar son decisiones distintas** (`producto.md` §9). El Planeador se construye aunque solo lo use SNBDPA. Alimentación sigue la misma regla, después del Planeador (opción C frente a desbloquearla ya o dejarla bloqueada por la validación).
- **Dos grupos, guiado y autónomo, con los mismos criterios.** Cada uno desbloquea lo suyo: el guiado, ofrecer la app a más asesores; el autónomo, la App Store pública y la monetización (opción A frente a "basta con uno" o "solo el guiado").
- **Criterios de Finanzas:** mínimo 5 hogares, 70 % de activación en 7 días, 60 % de hábito (6 de 8 semanas), valor reportado por el asesor, fecha límite a las 20 semanas, "abandonó" = 3 semanas seguidas sin gastos.
- **`admin.html` permanente con filtros y tres grupos; informe agregado para los consultores** (opción A frente a informe por pareja o cuentas para asesores) → DA-33.
- **Código de asesor:** alta manual en el admin, sin autorregistro; la pareja lo escribe en Config (no en la creación del hogar, para no sumar preguntas al registro); cualquier miembro lo cambia y solo se guarda si existe. Primero se recomendó guardar el origen en el evento y luego en `meta`; se cambió a un nodo solo del admin cuando entraron los psicólogos como asesores → DA-33.
- **"Cuánto tomó":** mediana de días hasta el onboarding y de semanas hasta el hábito. **Valor:** sí/no con fecha, sin nota libre. **Reto `acuerdo`:** id nuevo y traducción al leer → DA-34.
- **Venta a consultores:** hipótesis en `producto.md` §12, sin ratificar.
- **Invariante de `REGLAS_IA.md`:** "No construir Planeador ni Alimentación…" se reemplaza por "Construir un módulo y validarlo son decisiones distintas".

**Pendientes.**
- Mockup de `admin.html` y de la fila de Config (Regla de Mockup), antes del código.
- Verificar `meta/creadoPor` de SNBDPA y probar en el Rules Playground la lectura de un código sin listar el nodo.
- ~~Decidir cuál manda entre la Parte II de claude.ai y `REGLAS_IA.md`~~ — resuelto en la misma sesión: la copia de claude.ai era la más completa y pasó al repo como base, con el encabezado del archivo (dónde vive la Parte I) y el invariante nuevo. Desde aquí se sincroniza desde el repo.
- Confirmar con Saúl y Xiomy que las parejas sabrán que el asesor reporta si la app les sirve.

---

## Sesión — Backlog de Finanzas: P4 "Lo esencial" y asesoría por reto (Diciembre 2026)

**Origen:** revisión del backlog de Finanzas (`producto.md` §10.5, más P4 según los toggles y el reto como asesoría) para ratificar qué se construye y qué espera.

**Hallazgos.**
- **P4 mezcla dos ideas, confirmado en código:** el título dice "Lo que sí o sí hay que pagar" (esencial) y el subtítulo "Estos gastos son fijos" (fijo). El mercado, esencial pero variable, está en P5.
- **P4 no pregunta los gastos de los toggles activos, confirmado en código:** empleada, colegio y mascota no entran al resumen del onboarding, que puede mostrar "🎉 Buen margen disponible" a un hogar que no alcanza. En el mockup, un hogar con empleada y colegio pasa de +$1.550.000 a −$850.000.
- **Empleada, Educación, Seguros y Vehículo arrancan encendidos en P1.5, confirmado en código** (se leen con `!== false`). Solo Mascotas arranca apagado (DA-31).
- **`meta/reto` solo se usa en la pantalla final del onboarding, confirmado en código** (`_tplResumen`, reto *ahorro* con ahorro en cero). La sesión de cierre del piloto lo llamó "mensaje del resumen"; es el resumen del onboarding, no la tab Resumen.
- **El catálogo ya marca cada ítem como fijo o variable** (`fixed`, `finanzas.js`), confirmado en código. Esencial es otro eje.

**Decisiones ratificadas por Jaime.**
- **P4 "Lo esencial" según los toggles (DA-35).** Los cinco toggles arrancan apagados; lo universal no lleva toggle (se descartó la propuesta de agregar toggles para vivienda, alimentación y transporte: todos los hogares los tienen, y Vehículo da más información que Transporte). El mercado pasa a P4. Educación es un total, como Servicios, y queda en *Colegio* hasta repartirlo en Config (descartados tres campos separados). Seguros queda fuera de P4. P5 queda con un solo gasto ajustable y el ahorro aparte (opción A frente a fusionar con P4, que preguntaría dos cosas a la vez, o agregar otro gasto). Actualiza DA-31. Mockup aprobado: `docs/mockups/p4-lo-esencial.html`.
- **Esencial / No esencial sin checkbox:** sale de la pantalla donde se pregunta cada gasto. Se ratificó sin la segunda familia que pedía §10.5, como excepción explícita.
- **El reto como eje de la asesoría** (estudio en `producto.md` §10.5). Idea de Jaime: el % de ahorro sugerido sale del reto *ahorro* y el responsable del reto *acuerdo*. Para *justos*, Jaime propuso presupuestar y registrar para ver a fin de mes en qué se va el dinero; se separó de *No sé en qué se va*: uno mira el mes en curso y el otro ajusta el siguiente. Principio: el reto destaca, no oculta.
- **Responsable por categoría:** se asigna en Config, se guarda en el hogar (DA-0) y cada miembro ve "lo que te toca pagar". Solo con dos miembros. Concepto compartido con el Planeador y posible conexión con los recordatorios de DA-30 (*hipótesis*).
- **`.ics`:** se decide en el mockup del Planeador.

**Pendientes.**
- Sesión de diseño "Asesoría por reto": definir los retos *justos* y *gasto más de lo que gano*, y revisar antes qué hace hoy `analisis.js` al cierre del mes.
- Código de DA-35, verificando que el cambio de valores iniciales no afecta a hogares existentes.

---

## Sesión — Reordenamiento de la hoja de ruta (Diciembre 2026)

**Origen:** al listar lo pendiente, Jaime propuso aplazar el admin permanente y el código de asesor y concentrarse en afinar la app, los retos, el Planeador y las tiendas.

**Hallazgos.**
- **Publicar en las tiendas choca con §9, confirmado en el documento:** desde la sesión de criterios, abrir la App Store al público depende de la validación del grupo autónomo.
- **El Planeador necesita la app nativa, confirmado en DA-30:** las notificaciones remotas son su núcleo y requieren la llave APNs de Apple. La app nativa no puede ir después del Planeador.
- **Google Play exige una prueba cerrada para cuentas personales nuevas** (documentación de Google): 12 testers durante 14 días seguidos antes de producción. Las cuentas de organización no la exigen, pero necesitan D-U-N-S.

**Decisiones ratificadas por Jaime.**
- **Orden:** inscripción en Apple Developer (y Google Play) en paralelo → v2.4 afinar Finanzas (DA-35, DA-34, código heredado, Asesoría por reto) → v3.0 Planeador con app iOS y notificaciones → v3.1 Android → v3.2 admin permanente, código de asesor y validación con asesores.
- **Tiendas:** por ahora solo por canales de prueba, TestFlight y prueba cerrada (opción A frente a reformular §9 ya o publicar de forma pública). Si la publicación pública se separa de la validación se decide al terminar el Planeador.
- **DA-33 aplazada a v3.2.** Si una pareja de asesor entra antes, se anota a mano de quién viene, para marcarlo cuando exista el código.

**Pendientes.**
- Inscripción en Apple Developer como persona natural, y decidir cuenta personal u organización en Google Play.
- Siguiente sesión: código de DA-35 y DA-34, o la sesión de diseño "Asesoría por reto".

---

## Fase 55 — P4 "Lo esencial" (DA-35) y reto `sobregasto` (DA-34) (Diciembre 2026)

**Origen:** sesión de código v2.4. Arranque: canario igual en repo y copia (`organiza2-v2-23`; repo leído por rama, no por SHA, porque la API de GitHub no respondió).

**Hallazgos.**
- **P1.5 no se puede saltar dentro del flujo, confirmado en código:** `_tpl15` solo tiene el botón principal; `onbSkip` maneja el paso 15, pero ningún botón lo llama ahí. El guardado escribe los cinco flags explícitos en todo flujo salvo `_soloMeta`, pero los escribía con `!== false`: un toggle sin tocar quedaba en `true`. El hueco que nombraba DA-35 es en realidad el hogar que nunca abre el onboarding (`perfil = {_init:true}`), que ve todo porque `finanzas.js` y `daily.js` leen con `!== false`.
- **Sin vehículo, el transporte de P4 quedaba invisible, confirmado en código:** "🚌 Transporte público" se guardaba en *Combustible*, que `filtrarItemsPorPerfil` oculta sin vehículo. Con los toggles apagados lo habría sufrido todo hogar nuevo sin carro. Commit `fix` aparte.
- **`_leerCampos` devuelve 0 para un campo que no se renderizó, confirmado en código:** en Reconfigurar, apagar el vehículo escribe 0 en la cuota. Comportamiento anterior; no se tocó (una variable a la vez).
- **Nadie más lee `meta.reto`, confirmado en código:** solo `cambiarMeta`, `_leerDActual` y `_tplResumen`; `admin.html` no lo lee.
- **GXNSCB puede no tener flags en `perfil`, hipótesis:** nunca completó el onboarding (Fase 52). Con lo ratificado sigue viendo todo, como antes. Verificable en el respaldo de la Fase 53.

**Decisiones ratificadas por Jaime (todas opción A).**
- **Flags:** en `presupuesto.js` los cinco se leen y se guardan con `=== true`; `finanzas.js` y `daily.js` no cambian. Descartados: precargar encendido a un hogar sin perfil (B) y escribir `false` al crear el hogar (C). *¿Tienes hijos? Sí* ya no enciende Educación.
- **Transporte:** sin vehículo va a *Transporte Público*; en Reconfigurar, si cambió el flag, se escribe en el ítem nuevo.
- **Educación en Reconfigurar:** suma de Universidad, Colegio, Jardín y Extracurriculares (Matrícula no); si cambia, todo a Colegio y los otros tres en 0, como Servicios (DA-32). Con el toggle apagado, empleada, educación y mascota no se leen ni se escriben.
- **Esencial / ajustable en el catálogo (DA-35 punto 4):** aplazado a "Asesoría por reto".
- **DA-34:** id `sobregasto`; `retoCanonico(meta)` en `utils.js`, aplicada una vez en `loadHogar()`.

**Qué se hizo.** Cuatro commits de código, en este orden: el `fix` de transporte, DA-35 (`presupuesto.js` y `css/presupuesto.css`), DA-34 (`utils.js`, `hogar.js` y P2) y el bump de `CACHE_NAME` a `organiza2-v2-24`. La lógica de `_aplicarOnbDataAD`, `_tplResumen` y `retoCanonico` se probó fuera del navegador: un hogar nuevo queda con los cinco flags en `false` explícito; el resumen suma empleada, educación y mascota; Reconfigurar conserva el salario al apagar Servicio Doméstico. **Nada de esto está confirmado en campo.**

**Pendientes.**
- Validar en campo, en un hogar de prueba: onboarding sin tocar toggles (sin Servicio Doméstico, Educación, Seguros ni Mascotas en Cómo vamos; transporte visible), onboarding con los cinco encendidos, Reconfigurar en SNBDPA sin cambios (no debe escribir nada) y P2 como soltero.
- P1.5 sigue diciendo "Vivienda, Alimentación y Ahorro siempre activos"; no menciona Transporte. Texto fuera del mockup, sin tocar.
- Siguiente sesión: diseño "Asesoría por reto".

---

## Fase 56 — Validación de campo de v2.4 y transporte y mascotas como totales (Diciembre 2026)

**Origen:** pruebas de campo de la Fase 55. Sin hogar de prueba, Jaime creó una cuenta de Google aparte (jaimeand78) y el hogar **Z62SMU** ("prueba v2.4", tipo soltero). Sus eventos de telemetría no son de un hogar real: borrarlos o marcarlos antes de medir, como en la Fase 53.

**Confirmado en campo (capturas y export de `hogares/Z62SMU`).**
- P1.5 arranca con los cinco toggles apagados; Educación no aparece para un soltero que responde *No* a *¿Tienes hijos?* (DA-35).
- P2 muestra *Gasto más de lo que gano* a una persona y guarda `meta/reto = "sobregasto"` (DA-34).
- `perfil` queda con los cinco flags como booleanos explícitos; los que no se prendieron, en `false`.
- P4 pregunta según los toggles, con la línea de Seguros; P5 muestra el ahorro aparte; el resumen suma la mascota ($7.350.000). Cada monto queda en su ítem en `pl/`.

**Hallazgos.**
- **El mercado se reparte con redondeo, confirmado en campo y en código:** $500.000 quedan en tres ítems de 166.667, y Alimentación muestra $500.001. Anterior a v2.4.
- **Al crear un hogar, el onboarding no arranca, confirmado en código y en campo:** "Entrar a Organiza2" lleva a Hoy, y al onboarding completo solo se llega desde Config → *Configurar presupuesto base*. *Hipótesis:* explica en parte por qué GXNSCB nunca lo terminó (Fase 52).
- **El banner "✨ Nueva función disponible" abre solo P1.5 (`_soloFlags`), confirmado en código:** se escribió para los hogares anteriores a P1.5, y a un hogar nuevo le hace creer que ya configuró todo.
- **P1.5 no tiene salida, confirmado en código y en campo:** no tiene botón de cancelar ni de volver, el modal no se cierra tocando afuera, y para un soltero el botón queda bloqueado hasta responder *¿Tienes hijos?*, que no se guarda (DA-26).
- **El onboarding completo repite lo ya contestado, confirmado en código y en campo:** P1 vuelve a preguntar el tipo (`meta/tipo` al crear, `meta/tipoHogar` en P1) e `iniciarOnboarding()` no precarga el `perfil`, así que P1.5 sale apagado aunque ya se haya respondido.
- **El texto para la pareja aparece en un hogar de una persona, confirmado en código y en campo:** "Comparte este código con tu pareja" al crear (`index.html`) y la invitación del resumen (`_tplResumen`, que solo mira el número de miembros).

**Decisiones ratificadas por Jaime.**
- **Transporte como total** (opción B frente a mantener gasolina y cuota separadas, que había recomendado el asistente): es más rápido de contestar, sigue el patrón de Servicios y todo hogar gasta en transporte. Con vehículo va a *Combustible*, sin vehículo a *Transporte Público*. En Reconfigurar se precarga la suma de Combustible, Transporte Público y Cuota; si cambia el total o el flag de vehículo, va completo al ítem que corresponde y los otros dos quedan en 0. Costo aceptado, el mismo de Servicios: hasta repartir en Config, un gasto registrado como *Cuota Crédito / Leasing* se compara contra un presupuesto de 0.
- **Mascotas como total**, que queda en *Alimento* hasta repartirlo en Config, como Educación.
- **Excepción explícita a la Regla de Mockup** para estos dos cambios, porque repiten el patrón de Servicios y Educación. El mockup aprobado (`docs/mockups/p4-lo-esencial.html`) queda como estaba.
- **Abrir el onboarding completo al crear el hogar, sin repetir lo ya contestado:** idea de Jaime, pendiente de diseño. Resolvería a la vez el onboarding que no arranca, el banner, P1 repetida y P1.5 sin precarga.

**Qué se hizo.** Un commit `fix` en `presupuesto.js` con transporte y mascotas como totales, y el bump de `CACHE_NAME` a `organiza2-v2-25`. Se probó fuera del navegador: un hogar nuevo con vehículo guarda el total en Combustible; Reconfigurar sin cambios no toca el reparto (200.000 / 0 / 2.000.000); si cambia el total, queda todo en Combustible; si se apaga el vehículo, todo pasa a Transporte Público.

**Pendientes.**
- Validar en campo: transporte y mascotas como totales, prueba 2 (Familia con Servicio Doméstico y Educación), transporte sin vehículo y Reconfigurar en SNBDPA sin cambios (con export previo y revisando que `perfil` tenga los flags explícitos).
- Sesión de diseño con mockup: entrada al hogar (onboarding al crear, banner, salida de P1.5, P1 repetida y precarga, textos de pareja para una persona).
- Ticket: repartir el mercado sin redondeo (el residuo al último ítem).
- Ticket: P1.5 no menciona Transporte entre lo que siempre está activo.

---

## Fase 57 — Prueba 2 en campo, tipo de hogar, reto en memoria y Cancelar (Diciembre 2026)

**Origen:** continuación de las pruebas de campo en Z62SMU (Fase 56), ya con `organiza2-v2-25`.

**Confirmado en campo (capturas y exports de `hogares/Z62SMU`).**
- **Prueba 2:** con *Actualizar mi hogar* → Familia y los cinco toggles, *Reconfigurar* precarga los toggles desde `perfil`, P4 muestra salario, Educación y "🐶 Mascotas", y al guardar quedan *Servicio Doméstico/Salario* = 1.500.000 y *Educación/Colegio* = 900.000 (Universidad, Jardín y Extracurriculares en 0).
- **Transporte como total:** P4 precarga 2.200.000 (Combustible + cuota). Al apagar Vehículo, todo pasa a *Transporte Público* y Combustible y la cuota quedan en 0.
- **P2 de una familia** no ofrece *Gasto más de lo que gano*.

**Hallazgos.**
- **Config mostraba "Soltero/a" en un hogar que ya era Familia, confirmado en datos y en código:** el tipo vive en dos campos (`meta/tipo` al crear, `meta/tipoHogar` en P1) y `renderConfigHogar` (`ui.js`) solo leía `tipo`. El export mostró `tipo: "soltero"` y `tipoHogar: "familia"`. Además, la tarjeta no se repintaba al guardar. Colisión de vocabulario anterior a v2.4.
- **El reto guardado volvía a su valor anterior, confirmado en campo y en código:** `guardarPresupuestoBase` escribe `meta/reto` en Firebase, pero no en `window.HOGAR.meta`. En el segundo *Reconfigurar* se precargó `sobregasto`; P2 de una familia no tiene esa opción, se mostró sin nada marcado, "Continuar" siguió habilitado y se volvió a guardar `sobregasto` sobre el `ahorro` elegido antes. Anterior a v2.4; afecta también a *Cambiar mi meta*.
- **En *Cambiar mi meta*, "Prefiero no decir" guardaba sin cambiar nada y no había forma de cancelar, confirmado en código.**

**Decisiones ratificadas por Jaime.**
- **Tipo de hogar en Config:** leer `tipoHogar || tipo`, como el resto de la app, y repintar la tarjeta al guardar (opción A frente a escribir también `meta/tipo` o unificar con migración).
- **Reto:** actualizar la copia en memoria al guardar, y que P2 descarte un reto precargado que no es opción de ese tipo de hogar, para obligar a elegir (opción A frente a pedir recargar). Mitiga el límite de DA-34.
- **Cancelar ya, donde hace falta** (Jaime cambió la recomendación del asistente, que era esperar a la sesión de diseño): "Cancelar" en P1.5 en todos los flujos, y en *Cambiar mi meta* en lugar de "Prefiero no decir". P2 a P5 del onboarding siguen igual: "Saltar" lleva al resumen, que sí tiene "Cancelar".

**Qué se hizo.** Tres commits `fix` (tipo en Config, reto, Cancelar), documentación y bump de `CACHE_NAME` a `organiza2-v2-26`. Se probó fuera del navegador: P2 de una familia descarta `sobregasto` y deshabilita "Continuar"; tras guardar `ahorro`, la memoria queda en `ahorro` y el siguiente *Reconfigurar* lo precarga; P1.5 y *Cambiar mi meta* muestran "Cancelar".

**Pendientes.**
- Validar en campo los tres `fix` en Z62SMU.
- Prueba 3: *Reconfigurar* en SNBDPA sin cambios, con export previo y `perfil` revisado.
- Sigue la sesión de diseño de la entrada al hogar (Fase 56), ahora sin el punto de Cancelar en P1.5.

---

## Fase 58 — "Mi reto / Nuestro reto" en Config (Diciembre 2026)

**Origen:** pregunta de Jaime al revisar "Mi hogar": dónde debería verse el reto elegido.

**Hallazgos.**
- **Config tenía "Cambiar mi meta" sin mostrar cuál era, confirmado en código** (`ui.js`): la persona cambiaba algo que no veía.
- **Colisión de vocabulario, confirmado en código:** P2 pregunta "¿Cuál es su mayor reto?" y Config decía "meta". Es la única aparición de "meta" en la interfaz.
- **Las etiquetas de los retos vivían solo dentro de `_tpl2`, confirmado en código:** mostrarlas en Config las habría duplicado.

**Decisiones ratificadas por Jaime.**
- **Dónde:** una fila en "Mi hogar", debajo de Tipo, solo de lectura (DA-16). El reto como lente de Cómo vamos queda para la sesión "Asesoría por reto": mostrarlo ahí antes de que cambie algo sería un recordatorio del problema sin ayuda.
- **Nombre:** "reto" en toda la interfaz. **Mi reto / Nuestro reto** según el tipo de hogar, idea de Jaime (el asistente había propuesto "Mayor reto"), con el mismo criterio que `_tx()` del onboarding. La acción pasa a **Cambiar mi reto / Cambiar nuestro reto**.
- **Solo texto, sin el emoji de P2** (Jaime). Sin reto: *Sin elegir*, en gris.
- **"Actualizar mi hogar" pasa a "Actualizar nuestro hogar"** en pareja y familia (opción A), para que toda la sección use el mismo criterio. También el encabezado de P1.5 en ese flujo.
- Mockup aprobado: `docs/mockups/mi-hogar-reto.html`.

**Qué se hizo.** Un commit `feat`: catálogo único `RETOS` en `utils.js` con `retoOpciones(tipoHogar)` (P2) y `retoTexto(id, tipoHogar)` (Config); la fila en `renderConfigHogar`; las acciones mi/nuestro en `renderConfigHogarAcciones`, y las dos tarjetas se repintan al guardar cualquier flujo del onboarding. Se probó fuera del navegador que P2 sale idéntico a antes para los tres tipos y cuatro estados del reto, y que Config muestra "Mi reto" o "Nuestro reto" con el texto en singular o plural. Bump de `CACHE_NAME` a `organiza2-v2-27`.

**Pendientes.**
- Validar en campo en Z62SMU: la fila y las acciones; cambiar el reto con *Cambiar nuestro reto* y ver que la fila se actualiza sin recargar.
- Un hogar que cambió de tipo puede mostrar un reto de otro tipo (p. ej. *Gasto más de lo que gano* en una familia) hasta que vuelva a pasar por P2, que lo descarta (Fase 57).
- **El segundo miembro ve "Nuestro reto" elegido por una sola persona, confirmado en código; su efecto es hipótesis.** El reto vive en `meta` del hogar (DA-0), así que quien se une con el código ve el mismo texto, las mismas categorías y las acciones "nuestro", y puede cambiar reto y tipo (las reglas dejan escribir `meta` a cualquier miembro). No pasa por el onboarding: ve el banner *"[Nombre] configuró el presupuesto base. ¿Estás de acuerdo con estos números?"*, que pregunta por los números y no por el reto. Con *No nos ponemos de acuerdo*, la pareja encuentra un diagnóstico de la relación que no eligió, firmado a nombre de los dos. Va a la sesión de diseño de la entrada al hogar, porque el ingreso del segundo miembro es parte de esa entrada y ahí se juega que Organiza2 sea de los dos (sesión "Cierre del piloto v2.3", hallazgo #3). Caminos a evaluar con mockup: que el banner del segundo miembro muestre el reto y pregunte si lo comparte, o dejarlo así porque el reto destaca y no oculta y cualquiera lo puede cambiar.

---

## Fase 59 — P2 explica el reto descartado (Diciembre 2026)

**Origen:** validación de campo de la Fase 58 en Z62SMU.

**Confirmado en campo.** "Mi hogar" muestra *Tipo: Familia* (leído de `tipoHogar`, Fase 57) y *Nuestro reto*; las acciones dicen "Actualizar nuestro hogar" y "Cambiar nuestro reto". En *Cambiar nuestro reto* con `sobregasto` guardado en una familia, P2 no marca ninguna opción, "Continuar" queda deshabilitado y aparece "Cancelar" (Fase 57).

**Hallazgos.**
- **P2 descartaba el reto sin decir por qué, confirmado en campo:** Jaime preguntó por qué no aparecía marcado el reto ya escogido. Desde afuera parecía que la app había olvidado la respuesta. El reto sigue en Firebase hasta que se guarde otro; si el hogar vuelve al tipo anterior, reaparece marcado (confirmado en código).
- **"Cambiar nuestro reto" mostraba "1 de 4", confirmado en campo y en código:** `_tpl2` siempre pintaba `_prog(1)`, aunque ese flujo es una sola pantalla.

**Decisiones ratificadas por Jaime.** Opción A frente a mostrar el reto viejo como quinta opción (rompe la separación de DA-34) o dejarlo igual: cuando P2 descarta un reto, una línea lo explica — *"El reto anterior era «Gasto más de lo que gano», que es para una persona. Elijan el que les queda ahora."* (o "…para parejas y familias. Elige…" en el caso inverso). Sin mockup: es una línea de texto en una pantalla existente, con el estilo de `.onb-insight`. Sin la barra de progreso en *Cambiar mi reto*.

**Qué se hizo.** Un commit `fix` en `_tpl2` y bump de `CACHE_NAME` a `organiza2-v2-28`. Probado fuera del navegador: el aviso aparece en los dos sentidos, se mantiene al elegir otra opción, no aparece cuando el reto corresponde al tipo, y *Cambiar mi reto* no muestra la barra.

**Pendientes.**
- Validar en campo el aviso y la falta de barra; elegir un reto, guardar y ver que la fila de Config cambia sin recargar y que el siguiente ingreso lo trae marcado.
- Prueba 3: *Reconfigurar* en SNBDPA sin cambios.

---

## Fase 60 — Opciones de P1 y P2 alineadas (Diciembre 2026)

**Origen:** validación de campo de la Fase 59 en Z62SMU.

**Confirmado en campo.** *Cambiar nuestro reto* sin la barra "1 de 4"; la fila "Nuestro reto" cambia al guardar sin recargar, y el siguiente ingreso trae el reto marcado (memoria actualizada, Fase 57). El aviso del reto descartado no apareció porque el reto guardado ya correspondía al tipo de hogar: correcto. Queda por ver el aviso con un desajuste real (guardar *No nos ponemos de acuerdo*, pasar a Solo y abrir *Cambiar mi reto* sin recargar).

**Hallazgo.** **Las descripciones de las opciones de P2 arrancaban en un punto distinto en cada tarjeta, confirmado en campo y en código:** `.onb-opt` es una fila y el título (`.ol`) ocupa lo que mida su texto, así que la descripción (`.os`) empieza donde él termina. Pasaba también en P1. Anterior a v2.4.

**Decisión ratificada por Jaime.** Opción A, con mockup (`docs/mockups/opciones-onboarding.html`, aprobado): título arriba y descripción debajo, alineados a la izquierda, frente a dos columnas con ancho fijo (B), que a 360 px partía los dos textos en dos líneas.

**Qué se hizo.** Un commit `fix`: título y descripción envueltos en `.ot` (columna) en P1 y P2, y la regla en `css/presupuesto.css`. No cambia ningún texto ni comportamiento. Bump de `CACHE_NAME` a `organiza2-v2-29`.

**Pendientes.**
- Validar en campo P1 y P2 en el celular.
- Prueba 3: *Reconfigurar* en SNBDPA sin cambios.

---

## Fase 61 — Prueba 3 en SNBDPA y cierre de v2.4 en campo (Diciembre 2026)

**Origen:** última prueba de campo de las Fases 55 a 60: *Reconfigurar* en SNBDPA sin cambiar nada, con `organiza2-v2-29`.

**Confirmado en datos.**
- **El respaldo de la Fase 53 contra el estado de hoy:** la única diferencia son los 44 gastos de `daily/` que limpió esa fase (categoría e ítem). Hay 372 gastos con una suma idéntica ($38.321.428), y `meta`, `perfil`, `pl/`, `miembros` y `viaje` son iguales. Ningún cambio de v2.4 tocó SNBDPA antes de la prueba.
- **`perfil` de SNBDPA tiene los cinco flags explícitos en `true`**, así que la precarga con `=== true` (DA-35) no apaga ninguna categoría.

**Confirmado en campo.**
- *Reconfigurar* precargó lo esperado. Transporte llegó como total (1.600.000 = Combustible 400.000 + cuota 1.200.000) y Servicios como 680.000. El resumen sumó $9.480.000.
- **El export después de guardar es idéntico al de antes**, en todos los nodos. *Reconfigurar* sin cambios no escribe nada distinto (DA-32), y el total de transporte no deshizo el reparto.

**Hallazgo.** **En *Reconfigurar*, el resumen subestima el mes, confirmado en campo y en código.** `_tplResumen` suma solo los campos de P3 a P5 ($9.480.000, "50 % comprometido · 🎉 Buen margen disponible"), pero el presupuesto real de diciembre de SNBDPA es $14.188.818, cerca del 75 % de los ingresos. Deja fuera Administración, Seguros, prestaciones, Streaming, Restaurantes, etc. En un hogar nuevo no pesa porque esos ítems están en 0. Es el mismo problema que motivó DA-35, ahora en otro escenario, y ya existía antes de v2.4. *Posible camino, sin ratificar:* que en *Reconfigurar* el resumen use el total real del mes, como Config. Pasa a la sesión "Asesoría por reto".

**Estado de v2.4.** DA-35 (con transporte y mascotas como totales), DA-34, la fila "Mi reto / Nuestro reto", Cancelar en P1.5, el reto en memoria y las opciones alineadas quedan confirmados en campo. El aviso del reto descartado está confirmado en código, pero todavía no se vio con un desajuste real.

**Pendientes consolidados.**
- Sesión de diseño **"Entrada al hogar"**: abrir el onboarding completo al crear el hogar sin repetir P1, precargar P1.5, el banner "Nueva función", los textos de pareja para una persona, y el reto que ve el segundo miembro (Fases 56 y 58).
- Sesión de diseño **"Asesoría por reto"**: incluye el resumen de *Reconfigurar* y la marca esencial/ajustable del catálogo (DA-35, punto 4).
- Tickets: repartir el mercado sin redondeo; P1.5 no menciona Transporte entre lo siempre activo. (El de la cuota en 0 al apagar el vehículo, Fase 55, ya no aplica: con transporte como total, el total pasa completo a *Transporte Público*, Fase 57.)
- Telemetría de Z62SMU (hogar de prueba de jaimeand78): borrar o marcar sus eventos antes de medir.
- Retiro del código heredado (Fase 53).

---

## Fase 62 — El resumen calcula desde el presupuesto (DA-36) (Diciembre 2026)

**Origen:** hallazgo de la Fase 61. Jaime: *"Todas las cifras deben salir del presupuesto, no del onboarding, que es algo ligero y rápido pero no tiene todo el detalle."*

**Hallazgo.** **El resumen del onboarding era el único lugar que calculaba totales desde los campos del onboarding, confirmado en código.** "Se van" sumaba P3 a P5, "Ingresan" solo los dos ingresos de P3, y de ahí salían el % y el mensaje. Cómo vamos y Config ya calculaban desde `D`.

**Decisiones ratificadas por Jaime.**
- **Principio → DA-36:** toda cifra que la app muestra sale del presupuesto.
- **Opción A** frente a cambiar solo *Reconfigurar* (B, dos cálculos para la misma pantalla) o esperar a "Asesoría por reto" (C): el resumen calcula sobre una copia del presupuesto con los cambios aplicados, usando la misma función que al guardar.
- **Línea aclaratoria** cuando el total real difiere de lo escrito: *"Incluye todo su presupuesto, no solo lo de estas pantallas."* Sin mockup: las cifras no cambian de forma ni de lugar.

**Ticket resuelto en el camino.** El redondeo del mercado (Fase 56) habría hecho aparecer la línea en un hogar nuevo ($7.350.001 contra $7.350.000 escritos). Commit `fix` aparte, antes de DA-36: el residuo va al último ítem.

**Qué se hizo.**
- `fix`: mercado sin redondeo (500.000 → 166.667 + 166.667 + 166.666).
- `feat` DA-36: `_aplicarOnbDataAD(T)` escribe sobre `D` o sobre una copia; `_totalesResumen()`; `filtrarCategoriasPorPerfil` y `filtrarItemsPorPerfil` aceptan flags opcionales (`finanzas.js`, sin cambio para los demás llamadores).
- Bump de `CACHE_NAME` a `organiza2-v2-30`.

**Probado fuera del navegador con el export real de SNBDPA:** *Reconfigurar* sin cambios muestra Ingresan $19.000.000 y Se van $14.188.818 (igual que el Total mes de Config), con la línea aclaratoria, y no modifica `D`; apagando Servicio Doméstico el total baja a $6.988.818. Un hogar nuevo muestra exactamente lo escrito y sin línea. Las pruebas anteriores siguen pasando: guardar sin cambios deja `D` idéntico, transporte total y sin vehículo, reto descartado.

**Pendientes.** Validar en campo: *Reconfigurar* en SNBDPA (cancelar en el resumen, sin guardar) y onboarding nuevo en Z62SMU. Quitar de los pendientes de la Fase 61 el ticket del mercado y el hallazgo del resumen.

---

## Fase 63 — DA-36 en campo y Service Worker que guardaba código viejo (Diciembre 2026)

**Origen:** validación de campo de la Fase 62 con `organiza2-v2-30`.

**Confirmado en campo (PC, ventana de incógnito).** *Reconfigurar* en SNBDPA muestra Ingresan $19.000.000, Se van **$14.188.818** (igual al Total mes de Config), 75 % comprometido y la línea *"Incluye todo su presupuesto, no solo lo de estas pantallas"* (DA-36).

**Hallazgo.** **El iPhone de Jaime seguía con el resumen viejo después de cerrar y abrir la app dos veces.** Mostraba $9.480.000 sin la línea, que es exactamente el cálculo de `v2-29`, mientras el repo tenía `v2-30` (confirmado por SHA) y el PC mostraba lo nuevo.
- *Confirmado en código:* `sw.js` precacheaba el shell con `cache.addAll(SHELL)`, una petición normal que el navegador puede responder desde su caché HTTP.
- *Hipótesis* (comportamiento documentado de GitHub Pages, no verificado desde aquí): Pages deja los archivos ~10 minutos en la caché HTTP (`max-age=600`). La prueba con `v2-29` fue a las 13:24 y el push de `v2-30` cerca de las 13:30, así que el SW nuevo pudo instalarse dentro de esa ventana y guardar el `presupuesto.js` viejo bajo `organiza2-v2-30`. La app decía "build 30" y corría código viejo, y cerrar y abrir no lo arregla hasta el siguiente bump.
- Es la misma clase de falla que la lección de la Fase 48: un mecanismo de actualización que reporta "al día" sin estarlo. Afectaría a cualquier familia que abra la app en los minutos siguientes a un push, sin aviso.

**Decisión ratificada por Jaime.** Opción A frente a solo hacer otro bump y esperar más de 10 minutos (B, que no corrige la causa): el install pide cada archivo con `new Request(url, { cache: 'reload' })`, y bump a `organiza2-v2-31`. **Excepción explícita a la Regla de Service Worker**, que no exige bump cuando solo cambia `sw.js`: aquí hace falta un `CACHE_NAME` nuevo para que los teléfonos con `v2-30` contaminado vuelvan a descargar todo.

**Pendientes.**
- Validar en el iPhone: tras dos aperturas, *Reconfigurar* en SNBDPA debe mostrar $14.188.818 (cancelar sin guardar). Si lo hace, la hipótesis queda confirmada en campo.
- Validar en Z62SMU: mercado 500.000 → Alimentación exacta en $500.000 (Fase 62).
- Evaluar si la lección entra en `REGLAS_IA.md` ("Lecciones que han costado tiempo") reemplazando la más débil, o si basta con la de la Fase 48.

---

## Fase 64 — Cierre de la sesión v2.4 y pendientes (Diciembre 2026)

**Confirmado en campo.**
- **Mercado sin redondeo (Fase 62):** en Z62SMU, 500.000 queda en Alimentación como $500.000 exactos.
- **Service Worker (Fase 63):** con `organiza2-v2-31`, el iPhone de Jaime muestra en *Reconfigurar* de SNBDPA Se van $14.188.818, 75 % y la línea de DA-36. Con `v2-30` seguía mostrando el cálculo viejo después de dos aperturas. Que `{cache: 'reload'}` resolvió el caso queda confirmado en campo; que la causa fuera la caché HTTP de GitHub Pages sigue como *hipótesis respaldada en campo* (no se pudieron leer los encabezados).
- **DA-34, DA-35 y DA-36** pasan a "Implementado y validado en campo" en `arquitectura.md`. La fila v2.4 de `producto.md` §10 queda "En curso", con lo hecho y lo que falta.

**Estado de v2.4 (`v2-23` → `v2-31`, Fases 55 a 64).** Hecho y validado en campo: P4 "Lo esencial" con toggles apagados y transporte, educación y mascotas como totales; reto `sobregasto`; cifras del resumen desde el presupuesto; "Mi reto / Nuestro reto" y acciones mi/nuestro; tipo de hogar leído de `tipoHogar`; reto actualizado en memoria; Cancelar en P1.5 y en *Cambiar mi reto*; opciones de P1 y P2 alineadas; transporte sin vehículo; mercado sin redondeo; Service Worker que precachea desde el servidor. Confirmado solo en código: el aviso del reto descartado (falta verlo con un desajuste real).

**Pendientes consolidados** (reemplaza las listas de las Fases 55 a 63).

*Sesiones de diseño (sin código hasta ratificar, con mockup):*
1. **Entrada al hogar.** Abrir el onboarding completo al crear el hogar (idea de Jaime) sin repetir P1 (`meta/tipo` contra `meta/tipoHogar`) y precargando P1.5; qué hacer con el banner "✨ Nueva función disponible", que hoy abre solo P1.5; textos de pareja en un hogar de una persona ("Comparte este código con tu pareja" al crear, invitación en el resumen); qué ve el segundo miembro: el banner pregunta por los números y no por el reto, y "Nuestro reto" lo eligió una persona (Fase 58). *Hipótesis:* explica en parte por qué GXNSCB nunca terminó el onboarding.
2. **Asesoría por reto** (`producto.md` §10.5). Definir *justos* y *gasto más de lo que gano*; revisar antes qué hace `analisis.js` al cierre del mes; marca esencial/ajustable por categoría en el catálogo (DA-35, punto 4); responsable por categoría; % de ahorro sugerido.

*Código y tickets:*
3. **Retiro del código heredado** (Fase 53): `ITEM_RENAMES`, correcciones de codificación de `canonicalLabel`, planes viejos de `migrateCategories`, nodo `viaje` de SNBDPA y T8 (`index-v1.html`).
4. **Unificar `meta/tipo` y `meta/tipoHogar`**: hoy se lee `tipoHogar || tipo` en todas partes; decidir si se migra a un solo campo. Se trata en la sesión de Entrada al hogar.
5. P1.5 dice "Vivienda, Alimentación y Ahorro siempre activos" y no menciona Transporte.
6. Ver en campo el aviso del reto descartado: guardar *No nos ponemos de acuerdo*, pasar a Solo y abrir *Cambiar mi reto* sin recargar.

*Operación y documentación:*
7. **Telemetría de Z62SMU** (hogar de prueba de jaimeand78): borrar o marcar sus eventos antes de medir; en v3.2, sumar ese UID al grupo *propio* (DA-33).
8. **¿La lección del Service Worker entra en `REGLAS_IA.md`?** "Lecciones que han costado tiempo" tiene techo de ocho entradas; decidir si reemplaza a la más débil o si basta con la de la Fase 48, que es de la misma clase. Pendiente de ratificar por Jaime.
9. Inscripción en Apple Developer y decisión de cuenta en Google Play (sesión "Reordenamiento de la hoja de ruta").

---

## Sesión — Diseño de la entrada al hogar (Diciembre 2026)

**Origen:** pendiente 1 del consolidado de la Fase 64. Sesión de diseño, sin código. Canario: `CACHE_NAME` = `organiza2-v2-31` en el repo (por SHA `051f8da`) y en la copia local.

**Recorrido de una persona nueva, confirmado en código.** Login → *Crear mi hogar* → nombre y tipo en la misma pantalla (*Soltero / Pareja / Familia*, sin descripción; escribe `meta/tipo` y `perfil = {_init:true}`) → *"Comparte este código con tu pareja"* para cualquier tipo → Hoy, sin presupuesto. El propietario ve *✨ Nueva función disponible*, que abre solo P1.5 y, al guardar, escribe `perfilCompleto` y no vuelve: el hogar parece configurado sin tener presupuesto (que se lea así es *hipótesis*). Al onboarding completo solo se llega desde Config → *Configurar presupuesto base*: `iniciarOnboarding` arranca con `_onbData = {}`, P1 vuelve a preguntar el tipo con otras palabras y P1.5 sale apagado aunque el banner haya guardado flags. Nada se guarda antes de *Guardar y empezar*: *Cancelar* o cerrar la app a mitad pierde todo.

**Recorrido del segundo miembro, confirmado en código.** *Tengo un código* → entra directo a Hoy, sin ver a qué hogar entró. Con presupuesto, el banner pregunta *"¿Estás de acuerdo con estos números?"* sin mostrar ninguno; sin presupuesto, no ve banner y puede armarlo desde Config.

**Hallazgos.**
- **El banner del segundo miembro nombra siempre al creador, confirmado en código:** `verificarBannerMiembro2` se salta a `creadoPor` y muestra `nombreCreador`. Si el segundo miembro arma el presupuesto, lee *"Jaime configuró el presupuesto"* sobre lo que hizo él, y el creador nunca ve el banner. No visto en campo.
- **Crear hogar pregunta dos cosas a la vez, confirmado en código.** Rompe el invariante de una pregunta por pantalla. Anterior a v2.4.
- **"¡Hogar Hogar Ibarra creado!", confirmado en código:** el ejemplo del campo es *Hogar Ibarra* y el título antepone *Hogar*.
- ***Reconfigurar* pasa por P2, confirmado en código** (`onbNext`: 15 → 2), duplicando *Cambiar nuestro reto*. Detectado por Jaime.
- ***Reconfigurar* en un hogar sin onboarding pierde el tipo, confirmado en código:** `_leerDActual` lee solo `meta.tipoHogar`. El efecto en pantalla (textos en plural para Solo) es *hipótesis*.
- **`_tpl3` busca `perfil.miembros` con rol `adulto`, que ningún flujo actual escribe, confirmado en los archivos leídos:** P3 siempre dice *Ingreso principal*. Que venga de v1 es *hipótesis*.
- **La pantalla de bienvenida usa el emoji 🏠 en lugar de `logo.png`, confirmado en código.** Lo prohíbe la Regla de Branding (DA-15). Sin ratificar.
- **Export de Firebase del 15 dic (solo `meta` y `perfil`), confirmado en datos:**
  - Los tres hogares reales nombraron su hogar con los apellidos: *Ibarra Masso*, *Sinisterra Castro*, *Familia Villanueva Rodríguez*. Por eso el nombre se conserva.
  - Ningún hogar tiene presupuesto sin perfil: el caso del banner *Nueva función* no existe.
  - GXNSCB no tiene perfil, reto ni presupuesto, y eligió *pareja* con un nombre que empieza por *Familia* (la causa es *hipótesis*: el tipo al crear no tiene descripción).
  - PCW9BB tiene el reto `acuerdo`, elegido por Carolina, con dos miembros: el caso real del "Nuestro reto" elegido por una persona (Fase 58).
  - SNBDPA y PCW9BB, ambos Familia, tienen Educación activa.
  - **Corrección a la sesión "Cierre del piloto v2.3" (hallazgo #2):** SNBDPA tiene `creadoEn` del 3 jun 2026, no del 11, y no tiene `nombreCreador`.
  - En la raíz hay nodos `hist`, `historial` y `planeador` fuera de `hogares/`. No se abrieron.

**Decisiones ratificadas por Jaime.** Detalle en DA-37 y DA-38 (`arquitectura.md`).
- **Abrir el onboarding al crear el hogar** (opción A frente a pedir el tipo dentro del onboarding o dejar solo el banner), desde P1.5 con el tipo puesto y la precarga de `perfil`.
- **Crear hogar en dos pantallas**, tipo y nombre (opción C). El asistente había recomendado primero quitar el nombre (B); se retiró al ver en el export que los tres hogares usan sus apellidos. Ejemplo *Ibarra Masso* para todos los tipos (Jaime: el asistente había puesto *Apartamento de Ana* para Solo sin evidencia).
- **Pantalla *¡Tu hogar «X» está listo!*,** grande y sin otra acción que *Continuar* (Jaime; el asistente había propuesto *¡Listo! Creamos «X»* y luego un ✏️ en esa pantalla, que se retiró).
- **Nombre editable en Config con ✏️ y un modal pequeño, como los ingresos** (Jaime, frente a una fila con edición en línea o una pantalla más en *Actualizar*).
- **Retirar el banner *Nueva función*** (opción A, frente a B, que lo conservaba para hogares con presupuesto sin perfil: el export mostró que no hay ninguno) y poner el recordatorio *Aún no tienen presupuesto* para cualquier miembro.
- **Textos según el tipo de hogar** (opción C): Solo sin código ni invitación; *tu pareja*; *quien organiza el hogar contigo*.
- **Segundo miembro** (opción B, frente a dejarlo igual o un reto por persona): pantalla *Ya eres parte de «X»*, banner con cifras y autor del reto, `meta/configuradoPor`.
- **Un solo campo `tipoHogar`** (opción C, frente a mantener `tipoHogar || tipo` o escribir los dos).
- **P1.5 en una pantalla** con *✓ Incluido* arriba y los toggles debajo, sin texto intermedio. Jaime había propuesto lo esencial como toggles encendidos en una pantalla aparte; se descartó porque lo universal no lleva toggle (DA-35) y la pantalla no preguntaba nada. *Incluido* y no *Lo esencial*, porque el bloque incluye Ahorro, que P4 no pregunta.
- **Sin *¿Tienes hijos?*; Educación para los tres tipos, prendida en Familia** (Jaime; el asistente había propuesto mostrarla solo para Solo y Familia). Excepción explícita a DA-35.
- ***Reconfigurar* sin P2**: el reto se cambia solo en *Cambiar nuestro reto*.
- **Toggles para Vestuario, Salud y otras categorías universales:** no entra en esta sesión; queda como candidato en `producto.md` §10.5.

**Qué se hizo.** Solo documentación: DA-37 y DA-38 en `arquitectura.md`, con notas en DA-21, DA-26 y DA-35; `producto.md` §7, §10 y §10.5; esta entrada, y el mockup aprobado en `docs/mockups/entrada-al-hogar.html`. Sin código y sin bump de `CACHE_NAME`.

**Pendientes.**
- **Sesión de código de DA-37 y DA-38.** Orden propuesto, un commit por cambio: DA-38 (tipo) → Crear en dos pantallas y onboarding desde P1.5 → recordatorio en lugar del banner → textos por tipo → segundo miembro y `configuradoPor` → nombre en Config → *Reconfigurar* sin P2. Con esto se cierran los pendientes 1, 4 y 5 del consolidado de la Fase 64.
- **Ratificar el logo oficial en la bienvenida** en lugar del emoji 🏠 (lo muestra el mockup).
- **Qué son `hist`, `historial` y `planeador` en la raíz de Firebase** y si chocan con DA-0.
- El onboarding a medias se pierde al cancelar: fuera del alcance de esta sesión; *hipótesis* sin evidencia de que importe.

---

## Fase 65 — Entrada al hogar en código (DA-37 y DA-38) (Diciembre 2026)

**Origen:** pendiente de la sesión "Diseño de la entrada al hogar". Sesión de código, sin rediseño. Canario al arrancar: `CACHE_NAME` = `organiza2-v2-31` en el repo (por SHA `74c1e70`) y en la copia local; el commit de docs de la sesión anterior (`4d5a06e`) estaba en el repo.

**Commits** (uno por paso, en el orden ratificado):
1. `92e8c3c` — DA-38: `loadHogar` normaliza `meta.tipoHogar = meta.tipoHogar || meta.tipo`, `crearHogar` escribe solo `tipoHogar` y los cinco lectores dejan `|| meta.tipo`. Las reglas de Firebase no validan los campos de `meta` y `admin.html` no lee el tipo (confirmado en código).
2. `7156053` — *Crear hogar* en dos pantallas (tipo con las tarjetas de P1, nombre con *Ibarra Masso*), *¡Tu hogar «X» está listo!*, pantalla del código con *Armar el presupuesto →* / *Lo hago después*, y onboarding desde P1.5 con tipo y flags precargados, también desde *Configurar presupuesto base*. Catálogo único `TIPOS_HOGAR` y precarga única `_precargaHogar`.
3. `2b6f091` — P1.5 con *✓ Incluido*, sin *¿Tienes hijos?*, Educación para los tres tipos y prendida en Familia sin flag guardado.
4. `ea1e1bb` — Recordatorio *Aún no tienen presupuesto* en lugar de *✨ Nueva función disponible*.
5. `fcbb6d4` — Código e invitación según el tipo (`conQuienSeComparte`); Solo sin código ni invitación.
6. `ebf57f1` — Segundo miembro: *Ya eres parte de «X»*, banner con cifras (`_totalesPresupuesto`, como DA-36) y autor del reto, `meta/configuradoPor` y `meta/retoPor`.
7. `81f09e8` — ✏️ en la fila Nombre de Config con un modal pequeño; `escHtml` en `utils.js`.
8. `42c4c9c` — *Reconfigurar* sin P2, sin escribir `meta/reto`, barra *1 de 3*.
9. `1642eee` — bump a `organiza2-v2-32`.

**Decisiones de la sesión.**
- **`meta/retoPor` (Jaime, opción B)** frente a nombrar a `configuradoPor` (A) o mostrar el reto sin autor (C). DA-37 solo definía `configuradoPor`, pero el reto también se cambia en *Cambiar nuestro reto*, así que A podía nombrar a la persona equivocada. Retos anteriores al campo se muestran como *Reto del hogar*, sin adivinar el autor (caso PCW9BB). Registrado en DA-37.
- **Desvíos menores del mockup, tomados por el asistente:** Solo oculta también el separador de la pantalla del código; P1.5 pierde el subtítulo (*Activa solo lo que aplica…*), como en el mockup. Pendientes de ver en campo.

**Hallazgos.**
- **Enter dos veces en *Crear hogar* podía crear dos hogares, confirmado en código** (el botón se deshabilitaba, Enter no). Se corrigió con una marca de "creando". Anterior a v2.4.
- **`.ob-radio` estaba duplicado en `login.css` y `finanzas.css`, confirmado en código.** Se borró de los dos al retirar los radios.
- ***Actualizar nuestro hogar* pintaba P1.5 un instante antes de P1, confirmado en código** (paso 2). Con el paso 3 el valor por defecto de Educación se habría calculado con el tipo anterior; `abrirActualizarHogar` arma ahora su propia precarga.
- **`perfil/perfilCompleto` queda sin lector, confirmado en código:** lo leía solo el banner retirado; `guardarPresupuestoBase` lo sigue escribiendo.

**Evidencia.** Cada paso se probó en un navegador sin conexión con Firebase simulado (recorridos de crear por los tres tipos, unirse con y sin presupuesto, banner con y sin `configuradoPor`/`retoPor`, nombre con HTML, modal del nombre, *Reconfigurar*). Es evidencia de código, no de campo. El código en `main` (`1642eee`) es idéntico al probado.

**Pendientes.**
- **Validar en campo con `v2-32`:** crear un hogar de cada tipo, *Lo hago después* y recordatorio, unirse con otra cuenta (pantalla y banner), ✏️ del nombre, *Reconfigurar* sin reto.
- ~~Confirmar que SNBDPA, PCW9BB y Z62SMU tienen `meta/presupuestoBase: true`~~ **Cerrado, confirmado en datos** (consola de Firebase, 15 dic): los tres lo tienen, así que ninguno ve el recordatorio por error. En la misma revisión: SNBDPA no tiene `nombreCreador`; ninguno de los tres tiene `retoPor`, así que el banner muestra *Reto del hogar*; Z62SMU ya tiene `configuradoPor`, escrito por `v2-32` (que fuera desde *Reconfigurar* es *hipótesis*: no tiene `retoPor`).
- **`acuerdoPresupuesto` no se reinicia** cuando otro miembro vuelve a configurar el presupuesto, así que el banner no reaparece. DA-37 no lo pide; *hipótesis* sin evidencia de que importe.
- **El recordatorio del segundo miembro nombra al creador solo desde `meta/nombreCreador`**; la pantalla *Ya eres parte* y el banner usan también `miembros`. En hogares sin `nombreCreador` (SNBDPA) el recordatorio sale sin nombre. Menor.
- **Decidir si se deja de escribir `perfil/perfilCompleto`.**
- **Telemetría:** los hogares de prueba de esta validación emiten `hogar_creado`; sumarlos a la limpieza del pendiente 7 de la Fase 64.
- Siguen abiertos de la sesión anterior: logo oficial en *Bienvenido* (sigue el emoji 🏠), nodos `hist`, `historial` y `planeador` en la raíz de Firebase.
- Del consolidado de la Fase 64 quedan cerrados en código los pendientes 1 (Entrada al hogar), 4 (`meta/tipo` y `meta/tipoHogar`) y 5 (P1.5 no mencionaba Transporte).

---

## Sesión — Arreglos de `v2-33` y diseño del onboarding directo a los montos (16 dic 2026)

**Origen:** primera prueba de campo de `v2-32` (Jaime, en el teléfono, con una cuenta de prueba).

**Confirmado en campo (`v2-32`, hogar Solo):** el resumen habla en singular (*Ingresa*, *Te queda*); no aparece la invitación; el recordatorio dice *Ármalo para ver si te alcanza el mes*. Para volver a probar *Crear hogar* con la misma cuenta basta borrar `usuarios/<uid>/codigoHogar` en Realtime Database (confirmado en código: `hogar.js` decide por ese nodo); para probar el segundo miembro hace falta otra cuenta.

**Dos arreglos, `v2-33`:**
- `117dca8` — **Las cifras del resumen se cortaban** con montos de ocho dígitos (*$5.400.000* salía del modal; confirmado en campo). Causa, confirmada en código: tarjetas `flex: 1` sin `min-width: 0`, sin cambios desde junio, no de esta versión. Arreglo (Jaime, opción A frente a apilar o abreviar): tarjetas que encogen y cifra con `min(.9rem, calc(4.3cqw - 1px))`. Aplicado también al banner del segundo miembro. Efecto medido: unos 10 px en un teléfono de ~330 px, unos 12,7 px en uno de 390 px, nunca más de 14,4 px. **Diferencia con lo descrito antes de hacerlo:** la cifra se achica según el ancho de la pantalla, no solo cuando no cabe.
- `d872ca6` — **Cifras borrosas.** Confirmado en código: `index.html` carga DM Mono solo en 400 y 500 (la fuente no tiene más gruesos) y 13 lugares pedían 600 o 700 (11 reglas de CSS y 2 estilos en línea de `analisis.js`); el navegador inventaba la negrita. Arreglo (Jaime, opción A frente a `font-synthesis` o pasar a DM Sans): esos 13 lugares a 500. Que el borroso viniera de ahí es *hipótesis*.
- `907cec7` — bump a `v2-33`. **Confirmado en campo:** el aviso *Hay una versión nueva lista* apareció y, tras *Actualizar*, la etiqueta dijo `v2.3 · build 33`. Las cifras del resumen caben y se ven nítidas en una pantalla ancha; **falta verlas en el teléfono**, donde quedan más pequeñas.

**Hallazgo de campo que reabre el diseño:** P1.5 se sintió pesada y no natural (Jaime). Diagnóstico, confirmado en código: el bloque *✓ Incluido* anunciaba Vivienda, Alimentación, Transporte y Ahorro, que P4 preguntaba dos pantallas después, y los toggles se prendían tres pantallas antes de pedir su monto. Agravante del asistente: al implementar DA-37 se quitó el subtítulo de P1.5 siguiendo el mockup, y la pantalla quedó sin nada que explicara la diferencia entre fichas y toggles.

**Recorrido del diseño (tres versiones del mockup, `docs/mockups/onboarding-montos.html`):**
1. El asistente propuso B (dos frases que expliquen P1.5) como lo más barato; Jaime propuso quitar P1.5 y entrar de una a los montos, con el ahorro aparte.
2. Primer mockup: Lo esencial con montos, *¿Qué más pagan?* con toggles que abren su monto, ahorro en pantalla propia.
3. **Jaime reagrupó** por qué tan fijo es el gasto: lo esencial (vivienda, servicios, mercado) → lo que unos pagan y otros no (transporte, servicio doméstico, educación, salud, seguros, mascotas) → ahorro → lo que se puede ajustar (entretenimiento, regalos, vestuario), todo con toggles que abren el monto. El asistente lo consideró mejor que su versión.
4. **Jaime:** los campos de lo esencial con el nombre de la categoría (Vivienda, Servicios, Alimentación), iguales para los tres tipos de hogar.

**Decisiones (Jaime), registradas en DA-39:**
- Apagado = la categoría no aparece en la app, como DA-35; cinco flags nuevos.
- Vehículo se pregunta dentro de Transporte.
- **Todo lo opcional arranca apagado**, incluida Educación en Familia. El asistente recomendó Transporte prendido para no inflar el resumen; Jaime eligió todo apagado: lo esencial garantiza el ingreso y el cálculo, y lo demás se configura después con tranquilidad. *"Más intuitiva, es la palabra."*
- *Actualizar nuestro hogar* solo con toggles; *Reconfigurar* desde Ingresos, sin reto. Propuestos por el asistente como supuestos y aceptados por Jaime al cierre.
- **Flags nuevos en hogares existentes:** sin el campo = visible (propuesta del asistente, aceptada por Jaime). Distinta a la regla de DA-35 a propósito.

**Pendientes.**
- Ajustar textos del onboarding nuevo al implementarlo (Jaime: *"tendríamos que ir ajustando textos"*).
- Ver en el teléfono las cifras del resumen con `v2-33`, y el resto de la validación de la entrada al hogar (unirse con otra cuenta, banner, ✏️ del nombre, *Reconfigurar*).
- Siguen abiertos los de la Fase 65 (`perfilCompleto`, `acuerdoPresupuesto`, telemetría de hogares de prueba, logo en *Bienvenido*).

---

## Fase 66 — Onboarding directo a los montos en código (DA-39) (16 dic 2026)

**Origen:** pendiente de la sesión "Arreglos de `v2-33` y diseño del onboarding directo a los montos". Sesión de código, sin rediseño. Canario al arrancar: `CACHE_NAME` = `organiza2-v2-33` en el repo (por SHA `e3c0306`) y en la copia local.

**Commits** (uno por paso, en el orden ratificado):
1. `ab67166` — `refactor`: `categoriaVisible(nombre, flags)` en `finanzas.js`, regla única de visibilidad de categorías. La usan `filtrarCategoriasPorPerfil` (Config, Cómo vamos, Análisis) y los dos selectores de Hoy, que tenían su propia copia del filtro.
2. `ef0bca4` — Cinco flags nuevos en `getPerfilFlags`: `tieneTransporte`, `tieneSalud`, `tieneEntretenimiento`, `tieneRegalos`, `tieneVestuario`, leídos con `!== false` (sin el campo = visible).
3. `d98e788` — Montos en el presupuesto: `_flagOn` y `_flagsOnb` con los diez flags; `_aplicarOnbDataAD`, `_leerDActual` y el resumen con los totales nuevos.
4. `81482dc` — Onboarding nuevo: Reto → Ingresos → Lo esencial → ¿Qué más pagan? → El ahorro → Lo que se puede ajustar → Resumen (barra *1 de 6*); guarda los diez flags; CSS de las filas del mockup.
5. `18748ce` — *Reconfigurar* desde Ingresos por el recorrido nuevo, sin reto, barra *1 de 5*.
6. `fa38bd2` — *Actualizar nuestro hogar*: P1 → la lista de toggles sin montos.
7. `86c666b` — `fix` del paso 6 (ver Hallazgos).
8. `e0b2a0c` — `refactor`: se retiran `_tpl15`, `_tpl4`, `_tpl5`, `onbToggle`, la rama del paso 15 y `.onb-incluido`, `.onb-inc-*`, `.onb-fuera`; comentarios que nombraban P1.5 al día.
9. `e52ea70` — bump a `organiza2-v2-34`.

**Decisiones de la sesión (Jaime aceptó las recomendaciones del asistente).**
- **Un solo filtro de categorías** (1B) en lugar de sumar los flags en tres copias.
- **Precarga según por dónde se entra** (2A): el onboarding completo precarga los diez flags con `=== true` (todo apagado en un hogar nuevo); *Reconfigurar* y *Actualizar nuestro hogar* precargan con `getPerfilFlags`, como el hogar los ve hoy, para que guardar sin tocar nada no oculte categorías. Frente a precargar siempre apagado (B) o migrar datos (C).
- **El toggle de Salud se llama *Salud y belleza*** (3B): apagarlo oculta toda la categoría *Salud y Belleza*, gimnasio y peluquería incluidos (confirmado en código).
- **Reparto de los totales nuevos** (4): Salud → Droguería; Regalos → Regalos; Vestuario → Ropa; Entretenimiento → Salidas, como antes. En *Reconfigurar* se precarga la suma (Salud: Prepagada + Droguería + Cita Médica + Cita Pediátrica; Regalos: + Celebraciones; Vestuario: + Zapatos + Uniformes) y, si cambia, los demás quedan en 0, como Servicios y Educación.
- ***¿Carro o moto?* sin contestar = No, y sin Transporte no hay vehículo** (5): `tieneVehiculo` se guarda en `false`.
- ***Actualizar nuestro hogar* sin mockup propio** (6A): reusa las filas del mockup sin monto; Jaime la aprobó con capturas antes del commit.
- **Desvío del asistente frente a lo propuesto:** los cinco flags nuevos se ocultan en `categoriaVisible` solo con `=== false`, no con `!f.flag`. El resumen del onboarding pasaba un objeto con solo los cinco flags viejos y, con `!f.flag`, el paso 2 habría sacado esas categorías de sus cifras (confirmado en código).

**Hallazgos.**
- **`filtrarCategoriasPorPerfil`, `getPerfilFlags` y `defD` viven en `finanzas.js`, no en `utils.js`**, confirmado en código. `daily.js` repetía el filtro dos veces; quedó en `categoriaVisible`.
- **Desfase en la precarga del vehículo, confirmado en código y corregido en el paso 5:** `cambiarTipoHogar` precargaba con `=== true` y `_leerDActual` leía con `!== false`; en un hogar sin el campo, *Reconfigurar* movía el total de transporte de ítem sin que nadie lo tocara. Anterior a esta sesión.
- **Bug del asistente en el paso 6, confirmado en código:** `_filaToggle` recibió el parámetro `sinMonto` y las pantallas 4 y 6 la llamaban con `.map(_filaToggle)`; `map` le pasaba la posición como segundo argumento y solo la primera fila de cada pantalla abría su monto. Se detectó al volver a correr las pruebas de los pasos 4 y 5 durante el barrido; en el paso 6 solo se había probado *Actualizar*. Corregido en `86c666b`, antes del deploy. **Desde aquí, cada paso corre las pruebas de todos los flujos, no solo las del flujo que toca.**
- **`recalc()` calcula `rDisp` sobre todas las categorías, también las ocultas**, confirmado en código; anterior a esta sesión. Con los flags nuevos podría sumar presupuesto de categorías apagadas. Que esa cifra se vea en alguna pantalla es *hipótesis*.
- **Los campos de monto muestran el número sin separador de miles** (*2000000*); el mockup sí lo formatea. Anterior a esta sesión.

**Evidencia.** Cada paso se probó en Chrome sin conexión con Firebase simulado: las 243 combinaciones de los cinco flags viejos dan lo mismo que antes; onboarding completo (En pareja, Solo, Familia) con montos, flags y reto en Firebase; *Reconfigurar* sin tocar nada (presupuesto idéntico) y con cambios (vehículo No, Salud, Vestuario apagado, ahorro), con las cifras sumadas a mano; *Actualizar* sin tocar montos; *Cambiar reto*. Es evidencia de código. El código en `main` (`e52ea70`) es el probado.

**Confirmado en campo (Jaime, `v2-34`, cuenta de prueba `jaimeand78`, hogar Solo *Ibarra España*):** *Crear hogar* → *¡Tu hogar está listo!* → *Ahora, tu presupuesto del mes* → reto → las seis pantallas → resumen. Toggles apagados al arrancar, *Salud y belleza* abre su monto, textos en singular, resumen 10.000.000 / 6.000.000 / 4.000.000 (suma correcta). Para volver a crear un hogar con esa cuenta se borró `usuarios/<uid>/codigoHogar`; su hogar anterior, **Z62SMU, es de la cuenta de prueba** (Jaime) y quedó sin enlace.

**Observaciones de campo (Jaime) y dirección acordada para la próxima sesión** (recomendaciones del asistente aceptadas por Jaime; pendientes de mockup):
1. **Las ventanas cambian de ancho y alto entre pantallas.** Causa, confirmada en código: la entrada al hogar usa `.login-card` (360 px, alto según contenido) y el onboarding `#onbInner` (420 px, mínimo 440 px, crece con el contenido). Dirección: una sola medida para la entrada y el onboarding, alto fijo con el pie siempre abajo y scroll por dentro. Es un `fix` de medidas, sin cambio de textos ni pantallas, con su propio bump.
2. **Después de *Armar el presupuesto* sale el reto**, que no es lo que la pantalla prometió. Dirección: preguntar el reto al crear el hogar, después del nombre y antes de *¡está listo!*; *Armar el presupuesto* entra directo a Ingresos y el onboarding queda en 5 pantallas, el mismo recorrido de *Reconfigurar*. A favor, confirmado en código: el reto ya vive aparte del presupuesto (`meta/reto`, *Cambiar nuestro reto*, *Reconfigurar* lo salta). **Roce abierto:** los cinco retos son de plata y, en la entrada, hacen sentir a Organiza2 como app financiera (invariante); se resuelve en el diseño, con el texto de la pregunta.
3. **En ningún lado se dice para qué sirve Organiza2.** Confirmado en código: hoy el reto solo se muestra en Config, en el banner del segundo miembro y en un mensaje del resumen. Dirección: una línea en el resumen, ligada a lo que la app ya hace (registrar y ver cómo va el mes), sin prometer lo que dependa de la *Asesoría por reto* (§10.5), que no está diseñada. Una pantalla de bienvenida se descartó por carga mental.

**Pendientes.**
- **Sesión de diseño** con mockup para los puntos 2 y 3 (cambian DA-37 y DA-39); el punto 1 como `fix` en esa misma sesión o en una de código.
- Validar en campo con `v2-34`: *Reconfigurar* en un hogar real sin los flags nuevos (no debe perder categorías), *Actualizar* apagando una categoría (desaparece de Hoy, Cómo vamos y Config), unirse con otra cuenta (pantalla *Ya eres parte*, banner), ✏️ del nombre.
- Ronda de textos: separador de miles en los campos; textos de *Actualizar* escritos por el asistente (*¿Qué más pagan cada mes?* y *Lo que apaguen no aparece en la app. Los montos los cambian en Config.*); la etiqueta de Servicios dice *celular* pero el total va a Agua y Energía y *Reconfigurar* no suma Telefonía.
- `recalc()` y `rDisp` sobre categorías ocultas (*hipótesis* de impacto).
- Limpieza de hogares de prueba: Z62SMU, *Ibarra España* y los de la Fase 65.
- Siguen abiertos los de la Fase 65 (`perfilCompleto`, `acuerdoPresupuesto`, telemetría de hogares de prueba, logo en *Bienvenido*).

---

## Sesión — Diseño del reto al crear el hogar, la línea de valor y una sola ventana (16 dic 2026)

**Origen:** dirección acordada en la Fase 66 (puntos 1 a 3). Sesión de diseño, sin código. Canario al arrancar: `CACHE_NAME` = `organiza2-v2-34` en el repo (por SHA `103734a`) y en la copia local; `main` local igual a `origin/main`.

**Premisa corregida (Corolario 3):** la Fase 66 decía que en ningún lado se dice para qué sirve Organiza2. El login ya muestra tres beneficios (*Saben en qué se va el dinero · Deciden juntos, sin sorpresas · Paz mental a fin de mes*), confirmado en código (`index.html`). El hueco real: se ven una sola vez, antes de entrar, y los tres son de plata; adentro, nada lo dice.

**Contraste con el código antes de proponer (confirmado en código):**
- `crearHogar` escribe `meta` en una sola escritura al terminar la pantalla del nombre; la regla de `meta` (`firebase-rules.json`) permite escribir si el nodo no existe, así que el reto cabe en esa misma escritura.
- `iniciarOnboarding` arranca en el paso 2 (reto) y `cambiarTipoHogar` (*Reconfigurar*) en el 3; `_prog` resta uno en *Reconfigurar*. `guardarPresupuestoBase` escribe `meta/reto` solo si `_onbData.reto` existe y no es *Reconfigurar*.
- Ventanas: `.login-card` mide 360 px y su alto depende del contenido; `#onbInner` mide 420 px, máximo 92vh, con `.onb-page` de mínimo 440 px y el pie dentro del scroll. En la entrada al hogar los botones van dentro del contenido, sin pie.
- Hoy el reto se muestra en Config, en el banner del segundo miembro y en un mensaje del resumen (ahorro en cero).

**Decisiones (Jaime ratificó las cinco recomendaciones del asistente, A en todas), registradas en DA-40:**
1. **D1:** el reto va en *Crear hogar · 3 de 3*; `crearHogar` escribe hogar, reto y `retoPor` juntos (frente a una segunda escritura después del nombre).
2. **D2:** los mismos cinco retos, con la pregunta *¿Qué es lo que más les pesa hoy?* y el subtítulo *Empezamos por la plata del mes: es lo primero que Organiza2 les ayuda a ordenar.* (frente a retos no financieros o a dejar el reto en el onboarding).
3. **D3:** el onboarding siempre tiene cinco pantallas desde Ingresos; un hogar sin reto lo elige en *Cambiar nuestro reto* (frente a preguntar el reto cuando falte).
4. **D4:** línea de valor fija en el resumen del onboarding completo; el diagnóstico pierde su segunda frase (frente a una línea por reto o en *¡listo!*).
5. **D5:** una sola ventana de 420 px y alto `min(620px, 100dvh − 2rem)`, con el pie fijo; el login no cambia; va como `fix` con su propio bump.

**Mockup:** `docs/mockups/entrada-reto-valor.html`, aprobado por Jaime en su primera versión. Textos, catálogo de retos y filas de montos copiados del código de `v2-34`. Medido en Chrome sin interfaz (evidencia de mockup, no de campo): en 390 × 780 la ventana mide 620 px y caben todas las pantallas salvo *¿Qué más pagan?* con varios toggles prendidos; en 330 × 600 mide 568 px y el reto (641 px de contenido) y el resumen (646 px) hacen scroll. Las pantallas cortas (*Bienvenido*, *¡listo!*, el reto en pantallas grandes) quedan con aire debajo: es el costo del alto fijo.

**Textos de las tarjetas de tipo de hogar (DA-40, punto 6):** la tarjeta *Solo* decía *Manejo mis finanzas* (`TIPOS_HOGAR`, confirmado en código), dos pantallas antes del reto, y sumaba al mismo roce con el invariante. Jaime eligió *Yo organizo mi hogar* y pidió extender la voz a las otras dos. El asistente advirtió que el texto de abajo es lo único que separa En pareja de Familia (los hijos) y propuso *Organizamos un hogar de dos* y *Organizamos un hogar con hijos*; Jaime lo ratificó. Sobre dónde va el texto, Jaime preguntó si a la derecha o abajo; con una comparación a ancho de teléfono se quedó abajo, como hoy (a la derecha se parte en 330 px y rompe la igualdad con las tarjetas del reto).

**Pendientes.**
- Sesión de código de DA-40, en dos entregas: (a) `fix` de la ventana única, con su bump, y validarlo en campo; (b) reto en *Crear hogar*, onboarding de cinco pantallas, línea de valor y textos de las tarjetas de tipo de hogar, con su bump. Cada paso corre las pruebas de todos los flujos (Fase 66).
- Al implementar (a): ver en el teléfono el alto en pantallas pequeñas y con el teclado abierto en la pantalla del nombre (*hipótesis*: `100dvh` cambia con el teclado).
- Siguen abiertos los de la Fase 66 (validaciones de campo con `v2-34`, ronda de textos, `recalc()` y `rDisp`, limpieza de hogares de prueba) y los de la Fase 65.

---

## Fase 67 — Ventana única para la entrada al hogar y el onboarding (DA-40, entrega a) (16 dic 2026)

**Origen:** pendiente de la sesión "Diseño del reto al crear el hogar, la línea de valor y una sola ventana": entrega (a) de DA-40, punto (5). Sesión de código, `fix` de medidas sin cambio de textos ni pantallas. Canario al arrancar: `CACHE_NAME` = `organiza2-v2-34` en el repo (por SHA `808d9ed`) y en la copia local; `main` local igual a `origin/main`.

**Commits:**
1. `8e12ac2` — Onboarding: `#onbInner` con alto fijo, cabecera y pie fijos y scroll en `.onb-body`; `.onb-page` pierde el mínimo de 440 px; el pie del resumen pierde su estilo en línea; `_renderStep` conserva el scroll al repintar la misma pantalla.
2. `45701cc` — Entrada al hogar: cada pantalla de `#hogarScreen` pasa a cuerpo (`.hogar-cuerpo`) y pie (`.hogar-pie`); se retira `.hogar-btns`.
3. `f2719e7` — bump a `organiza2-v2-35`.

**Decisiones de la sesión (Jaime ratificó A en las tres, recomendación del asistente).**
- **D1 — Dónde vive la medida:** dos variables en `:root` de `base.css`, `--ventana-ancho` (420 px) y `--ventana-alto` (`min(620px, 100dvh − 2rem)`), que usan `login.css` y `presupuesto.css`. Frente a una regla con los dos selectores en `presupuesto.css` (mezcla responsabilidades) o repetir los valores en cada archivo.
- **D2 — *Unirse* y *Ya eres parte*, fuera del mockup:** llevan el mismo pie que el resto de la entrada (*Unirme* a lo ancho con *← Volver* debajo; *Entrar →* solo), porque DA-40 dice que los botones de la entrada pasan a un pie, sin excepciones.
- **D3 — `100dvh`:** con `100vh` de respaldo para navegadores sin `dvh` (`@supports`).

**Hallazgos.**
- **El scroll dentro del cuerpo se reiniciaba al prender un toggle, confirmado en código:** `_renderStep` repinta `#onbInner` entero, y con el scroll en `.onb-body` cada toque llevaba la pantalla arriba. En `v2-34` no pasaba porque el scroll era de `#onbInner`, que no se repinta; por la misma razón, al pasar de pantalla se quedaba a media altura. Ahora se conserva la posición en la misma pantalla y una pantalla nueva arranca arriba.
- **Centrado con márgenes automáticos, no con `justify-content: center`:** si el contenido no cabe, `justify-content` deja la parte de arriba fuera del alcance del scroll (*Bienvenido*, *¡listo!*, la confirmación con el código, *Ya eres parte*).
- **`mostrarPaso` (`hogar.js`) conserva una rama `'block'` que ya no se usa**, confirmado en código: todas las pantallas de la entrada son ahora `.hogar-paso`. Se dejó para no tocar `hogar.js` en esta entrega.

**Evidencia (de código, no de campo).** Chrome sin interfaz con Firebase simulado, a 390 × 780 y 330 × 600 (móvil) y 1280 × 800, en todos los flujos: crear en Solo, En pareja y Familia (completo, saltando todo y *Lo hago después*), unirse con código malo y bueno, *Reconfigurar*, *Actualizar nuestro hogar*, *Cambiar nuestro reto* y el onboarding desde Config. Todas las pantallas de las dos ventanas miden 420 × 620, 358 × 620 o 298 × 568 según el tamaño (en `v2-34` iban de 199 a 718 px de alto) y el botón principal queda siempre a la vista (en `v2-34` se salía en *¿Qué más pagan?* y en *Actualizar*). La base simulada al final de los 27 flujos es idéntica a la de `v2-34`, sin errores de JavaScript. Las pruebas corrieron sin DM Sans (no se pudo descargar): con la fuente de respaldo, *¿Qué más pagan?* hace un poco de scroll en 390 × 780 aun con todo apagado; que con DM Sans quepa, como en el mockup, es *hipótesis*.

**Pendientes.**
- Validar en campo con `v2-35`: las dos ventanas del mismo tamaño en el teléfono, el scroll con varios toggles prendidos y, en la pantalla del nombre, si el teclado tapa el pie (*hipótesis*; Enter ya crea el hogar, así que no bloquea).
- Entrega (b) de DA-40: reto en *Crear hogar*, onboarding de cinco pantallas, línea de valor y textos de las tarjetas de tipo de hogar, con su bump. Cada paso corre las pruebas de todos los flujos.
- Al tocar `hogar.js` en la entrega (b): retirar la rama `'block'` de `mostrarPaso`.
- Siguen abiertos los de la Fase 66 (validaciones de campo con `v2-34`, ronda de textos, `recalc()` y `rDisp`, limpieza de hogares de prueba) y los de la Fase 65.

---

## Fase 68 — DA-40 entrega (b): el reto al crear el hogar, el onboarding de cinco pantallas y la línea de valor (16–17 dic 2026)

**Origen:** misma sesión que la Fase 67. Jaime pidió hacer la entrega (b) sin esperar la validación de campo de `v2-35`; cada entrega lleva su bump, así que si algo falla en el teléfono se puede saber de cuál viene. Sesión de código sobre lo ratificado en DA-40 y el mockup `docs/mockups/entrada-reto-valor.html`.

**Commits:**
1. `87972c5` — Textos de las tarjetas de tipo de hogar (`TIPOS_HOGAR`, `utils.js`): *Yo organizo mi hogar*, *Organizamos un hogar de dos*, *Organizamos un hogar con hijos*.
2. `c88084d` — *Crear hogar* en tres pantallas: el nombre pasa a *Continuar →* y la nueva *3 de 3* pregunta el reto (*¿Qué es lo que más te pesa hoy?*), con *Crear hogar* a lo ancho y *← Volver* y *Prefiero no decir* debajo. `crearHogar` recibe el reto y escribe `meta/reto` y `meta/retoPor` en la misma escritura que `meta`. Cambiar el tipo descarta un reto que ya no es opción del tipo nuevo.
3. `6d4654d` — `iniciarOnboarding` arranca en Ingresos (paso 3), con la barra *1 de 5* igual que *Reconfigurar*, desde las tres entradas (*Armar el presupuesto*, el recordatorio y Config). `guardarPresupuestoBase` ya no escribe el reto en el onboarding completo; el aviso de ahorro en cero lee el reto del hogar.
4. `8192e93` — Línea de valor en el resumen del onboarding completo (`.onb-valor`) y el diagnóstico sin su segunda frase allí.
5. `b53676f` — Refactor: `_tpl2` queda solo para *Cambiar nuestro reto* (sin barra ni *Prefiero no decir*), `onbSkip` y `_siguiente` pierden la rama del reto y `mostrarPaso` pierde la rama `'block'`.
6. `644bd91` — bump a `organiza2-v2-36` (verificado en el repo por SHA).

**Decisiones de la sesión (Jaime ratificó A en las tres, recomendación del asistente).**
- **D1 — Dónde pierde el diagnóstico su segunda frase:** solo en el onboarding completo, que es donde está la línea de valor; *Reconfigurar* no la lleva y conserva el diagnóstico entero. Frente a quitarla en los dos.
- **D2 — La línea de valor sin cifras:** también va cuando saltaron los números, porque dice qué hacer desde hoy y no depende de los montos.
- **D3 — La limpieza:** en un commit `refactor` propio antes del bump, como en la Fase 66.

**Hallazgos.**
- **Consecuencias del diseño, confirmadas en código:** (1) si el onboarding completo siguiera escribiendo el reto, cada vez que alguien armara el presupuesto quedaría como quien "eligió el reto"; por eso deja de escribirlo. (2) *Reconfigurar* ya leía el reto del hogar, así que el aviso *Pusieron ahorro en cero…* se comporta igual en los dos recorridos.
- **El Firebase simulado de las pruebas avisaba a todos los oyentes con cualquier escritura** (el real solo avisa a los de la ruta tocada) y dejaba en cero los presupuestos guardados, en todas las versiones por igual. Corregido el simulador, se repitió la comparación de la Fase 67: `v2-35` sigue guardando lo mismo que `v2-34` en los 27 flujos.
- **`.gitignore` está guardado en UTF-16, confirmado en código:** es el caso de la regla de PowerShell de REGLAS_IA, así que git no aplica ninguna de sus reglas. No se tocó.

**Evidencia (de código, no de campo).** Chrome sin interfaz con Firebase simulado (ya corregido), a 390 × 780, 330 × 600 y 1280 × 800, en los 27 flujos de la Fase 67 más uno nuevo de cambio de tipo (Solo con *sobregasto*, volver y pasar a Familia: el reto queda sin elegir y *Crear hogar* deshabilitado). Presupuesto, perfil y miembros idénticos a `v2-35` en todos los flujos; en `meta` la única diferencia es la buscada (con *Lo hago después* el hogar ya queda con reto). Sin errores de JavaScript, todas las ventanas de la misma medida y ningún botón principal fuera de la vista.

**Pendientes.**
- Validar en campo con `v2-36`: la ventana única de la Fase 67 (incluido si el teclado tapa el pie en el nombre, *hipótesis*), *Crear hogar* con el reto en Solo, En pareja y Familia, *Prefiero no decir* y luego *Cambiar nuestro reto*, el onboarding desde Ingresos y la línea de valor.
- Validar en campo *Reconfigurar*, *Actualizar* y el segundo miembro (sigue abierto).
- ~~`fix` pequeño: volver a guardar `.gitignore` en ASCII~~ — hecho en la misma sesión. Además de estar en UTF-16, sus dos reglas (`indexv*.html`, `indexv.*.html`) no tenían guion y no coincidían con ningún archivo. Quedó en ASCII con `index-v*.html` (copias de respaldo futuras) y `Claude outputs/` (carpeta de entregas, que un `git add .` habría subido) — Jaime, frente a solo cambiar la codificación. `index-v1.html` sigue en seguimiento: sacarlo de git es otra decisión.
- Siguen abiertos los de las Fases 65 y 66 (ronda de textos, `recalc()` y `rDisp`, limpieza de hogares de prueba).

---

## Fase 69 — Validación de campo de `v2-36`, ← Volver centrado y el ahorro para la Asesoría por reto (17 dic 2026)

**Origen:** Jaime validó en campo DA-40 con `v2-36`, con la cuenta de prueba y con su cuenta principal: todo funcionó. Dejó dos observaciones.

**Confirmado en campo:** la ventana única (Fase 67) y la entrega (b) de DA-40 (Fase 68) funcionan en el teléfono con las dos cuentas. Con esto se cierran los pendientes de validación de las Fases 67 y 68.

**Observación 1 — *← Volver* a la izquierda, confirmado en campo y en código.** En *Crear hogar · 1 de 3*, *2 de 3* y *Unirse*, *← Volver* iba solo dentro de `.hogar-pie-fila` y quedaba a la izquierda, mientras *Lo hago después* va centrado. El mockup aprobado lo tenía así; en el teléfono se lee como descentrado frente al botón principal, que va a lo ancho. Los pies del onboarding (*Saltar* a la izquierda, la acción a la derecha) y las demás pantallas de la entrada estaban consistentes.
- **Decisión (Jaime ratificó A, recomendación del asistente):** cuando *← Volver* va solo, centrado debajo del botón principal; solo *3 de 3*, con dos acciones, conserva la fila (*← Volver* a la izquierda, *Prefiero no decir* a la derecha). Frente a apilar también las dos de *3 de 3* o dejarlo como estaba.
- **Código:** `index.html` (el botón sale de la fila en las tres pantallas) y bump a `organiza2-v2-37`, en dos commits. Probado en los 20 flujos a 390 × 780 y 330 × 600: sin errores y con la base simulada idéntica a `v2-36`.

**Observación 2 — ¿el ahorro aparte, para que se vea siempre?** Jaime preguntó si el ahorro debería ir en una categoría propia en Config y cuál sería la recomendación de planeación.
- **Confirmado en código:** la app trata el ahorro de dos maneras. *Cómo vamos* lo muestra aparte y arriba (DA-19), pero el resumen del onboarding y el *Total mes* de Config lo suman a los gastos (en la prueba, *Se van $7.950.000* incluía $600.000 de ahorro).
- **Recomendación del asistente (*hipótesis* de producto, no asesoría financiera):** "págate primero". La cuenta del mes como *Ingresan → Ahorran → Les queda para gastar → Se van*, con el ahorro como la primera decisión y no como un gasto; fondo de emergencia de 3 a 6 meses de lo esencial antes que otros objetivos; un % sugerido alcanzable según el reto, no forzado. Los datos se quedan como están (el ahorro sigue siendo categoría), cambia la presentación.
- **Antecedente:** en septiembre se descartó "ahorro como macro-categoría separada con % fijo forzado antes de todo" (§10.5), porque el Excel de la familia que lo propuso lo contradecía; nota de no reabrir sin evidencia nueva. La recomendación de hoy no fuerza un % ni cambia el modelo, pero toca el mismo tema. La evidencia nueva es la contradicción interna confirmada en código; de campo sigue siendo una sola fuente.
- **Decisión (Jaime):** entra a la sesión de diseño "Asesoría por reto", con el antecedente a la vista. Afecta DA-19, DA-36, el resumen del onboarding, Config y *Cómo vamos*.

**Confirmado en campo (después de los commits de `v2-37`):** *Reconfigurar* y *Actualizar nuestro hogar* funcionan (Jaime). Queda sin validar el segundo miembro: hace falta otra cuenta de Google.

**Hallazgo, confirmado en código: los estilos no tienen un solo dueño.** Al revisar `.btn-volver` apareció que la sección `ONBOARDING` de `finanzas.css` repite, idénticas, siete reglas de la entrada al hogar que ya están en `login.css` (`.ob-label`, `.ob-input`, `.ob-input:focus`, `.ob-codigo`, `.ob-error`, `.conf-codigo-box`, `.btn-volver`); como `finanzas.css` carga después, su copia es la que manda. El inventario: `base.css` ya tiene variables en `:root`, pero hay unos 100 colores hexadecimales escritos en los otros tres CSS (`#1D9E75` 17 veces pese a `--color-primary`; los del semáforo sin variable), 86 en el JavaScript y 136 atributos `style="…"` en plantillas JS.

**Decisión (Jaime, A):** a propuesta de Jaime ("un archivo general que controla todo, como en VaEnCamino"), un **sistema de diseño en capas**, como sesión propia antes de código: (1) `base.css` única fuente de valores, sin hexadecimales fuera de él; (2) `componentes.css` con los componentes compartidos una sola vez (ventana, botones, campos, tarjetas de opción, interruptores, pies); (3) archivos por módulo solo con lo propio; (4) los estilos del JavaScript pasan a clases. Migración en pasos con su bump y comparación píxel a píxel de todos los flujos: colores a variables → quitar duplicaciones (las siete reglas entran aquí, sin un bump suelto) → estilos del JavaScript a clases. Frente a borrar hoy solo las siete duplicadas o un solo archivo con todo (no resuelve los literales ni los estilos en JS). Será DA-41. *Por revisar:* cómo quedó en VaEnCamino (desde esta sesión solo se ve su skill, que remite a `docs/ui_implementation_guide.md`).

**Pendientes.**
- Ver en el teléfono *← Volver* centrado con `v2-37`.
- Validar en campo el segundo miembro, con otra cuenta de Google.
- Sesión **"Sistema de diseño"** (DA-41) y su migración.
- Sesión de diseño **"Asesoría por reto"** (§10.5), ahora con el ahorro en la cuenta del mes.
- Siguen abiertos los de las Fases 65 y 66 (ronda de textos; `recalc()` y `rDisp`; limpieza de hogares de prueba; logo en *Bienvenido*; `perfilCompleto`; nodos `hist`, `historial` y `planeador`).

---

## Sesión — Sistema de diseño: guía de UX/UI y DA-41 (17 dic 2026)

**Origen:** pendiente de la Fase 69: los estilos no tienen un solo dueño. Sesión de diseño, sin código. Canario al arrancar: `CACHE_NAME` = `organiza2-v2-37` en el repo (por SHA `b43bd9b`) y en la copia local; `main` local igual a `origin/main`; la bitácora del repo es idéntica a la local salvo los finales de línea. `producto.md` ponía esta sesión después de validar el segundo miembro; Jaime la adelantó y esa validación sigue abierta.

**Referencia:** la guía de VaEnCamino (`docs/ui_implementation_guide.md`, v1.63), que Jaime adjuntó a mitad de la sesión. Se leyeron completas las secciones 0 a 9.9 y 9.15 a 18; las 9.10 a 9.14 (pantallas propias de VaEnCamino) y el historial de versiones, solo por encima. Se usó como modelo de estructura, no de valores. Lecciones que se trajeron: la guía no copia valores (su v1.0 citó una paleta vieja); las escalas se sacan del uso (y el marco del mockup no cuenta: allá la "sombra estándar" era la del marco de navegador falso); los mockups son intención y jerarquía, no píxeles; el toast es solo para éxito; nada de diálogos nativos. No se trajo su desplegable propio: nació de un problema del `<select>` en Windows, y Organiza2 es de teléfono (*hipótesis*).

**Hallazgos, confirmados en código (inventario de `v2-37`):**
- **Ocho variables usadas que `base.css` no declara**, con 34 usos: `--color-text-primary`, `--color-text-secondary`, `--color-border-tertiary`, `--color-background-secondary`, `--color-border-secondary`, `--border-radius-md`, `--color-success` (esta con respaldo) y las de sus mismas familias. Vienen de mockups que sí las definían (`p4-lo-esencial.html`, `mascotas.html`). Comprobado en Chrome sin interfaz: la pista de la barra de progreso del onboarding es transparente; las filas de interruptor no tienen fondo ni borde; *n de m*, las descripciones de los interruptores y la versión del login salen en el negro del texto, no en gris. El último mockup aprobado (`entrada-reto-valor.html`) muestra las filas grises con borde y la pista visible: **la app no se ve como el mockup aprobado.**
- **Literales:** unos 100 hex en los tres CSS de módulo (`finanzas.css` 61, `presupuesto.css` 31, `login.css` 7), 88 en el JavaScript (`analisis.js` 50, `finanzas.js` 24, `utils.js` 8, `presupuesto.js` 4, `daily.js` 2) y 11 en `index.html`. `style="…"`: 136 en el JavaScript y 27 en `index.html`, que la Fase 69 no había contado.
- **42 tamaños de letra** (rem en el CSS, px en el JS); los más usados: .85rem (30), .75rem (19), 11px (17), .9rem (17), .7rem (15). **15 radios** (99px 25, 10px 20, 8px 15, 12px 9…). **5 duraciones** de transición. Tres sombras; la de las ventanas, escrita tres veces. `--radius` se usa una sola vez. Ningún `@media` y ningún `:focus-visible`; 9 reglas de hover sin `@media (hover: hover)`.
- **Dos ámbar para el mismo estado:** *Cómo vamos* (`#FAEEDA` / `#854F0B`) frente a Análisis y la insignia de mes (`#FEF3C7` / `#92400E`). Dos verdes claros casi iguales (`#E1F5EE` y `#E8F5EF`).
- **Cinco clases de botón primario** con medidas distintas: `.btn-primary`, `.onb-pri` (con su modificador `.sm`), `.btn-hogar-primary` sobre `.btn-google`, `.upd button` y `.btn-add`, esta última sin uso. En la sesión el asistente dijo "siete": fue un conteo apurado, corregido aquí. Los modales de Config usan `.onb-skip` para *Cancelar*, y *Guardar* (`.btn-primary`, con `width: 100%`) se estira a 240 de 360 px.
- **Contraste (calculado):** blanco sobre `#1D9E75`, 3,39:1; `#1D9E75` como texto, 3,39:1; el gris de pistas `#9b9b97`, 2,79:1; la insignia *✓ cumplido*, 2,98:1; `#D85A30` como texto de error, 3,87:1; el interruptor apagado `#B4B2A9` sobre la fila, 1,97:1. Pasan los textos sobre tinte (entre 5,9 y 8,3:1) y `--color-muted` (5,35:1 sobre blanco).
- **Área táctil**, medida en Chrome sin DM Sans (±2 px): pestañas 39 y 35 px, flechas de mes 36, *← Volver* 31, *Saltar* 33, *Sí/No* 26, ✏️ 16 × 13, ✕ del modal 13 × 21, × de un gasto 17 × 23. Pasan *Crear mi hogar* (44) y *+ Registrar* (45).
- **Otros:** el código del hogar usa la monoespaciada genérica, no DM Mono; *Bienvenido* muestra 🏠 en el lugar del logo; `COLORS` (`utils.js`) está definida y nadie la usa; unas 38 clases de CSS no aparecen literales en ningún HTML ni JS (*hipótesis* de código muerto: podrían armarse concatenando texto); el toast lleva errores (❌, ⚠️) y hay cinco `alert()` (`app.js`, `hogar.js`); borrar un gasto no pide confirmación ni deja deshacer; los umbrales del semáforo están escritos en tres archivos.
- **Bug, sin tocar:** la barra global de *Cómo vamos* nunca se pone roja: `pctProg` se recorta a 100 antes de compararlo con `> 100` (`finanzas.js`, `renderResumen`).

**Cómo se decidió.** El asistente propuso D1 a D4. Jaime pidió primero ver la guía de VaEnCamino y después una comparación tema por tema ("qué tenemos frente a lo que aprendiste"). Con esa comparación, el asistente rehízo las recomendaciones y sumó D5 a D8. Jaime ratificó todas las recomendaciones (A en D1 a D7, B en D8):
- **D1 — Dueño de las reglas visuales:** A, todo a `docs/ui_guide.md`, incluidas las tres reglas del skill; el skill, REGLAS_IA y `producto.md` §13 solo remiten. Frente a B (modelo VaEnCamino: identidad en el skill, implementación en la guía; dos documentos con reglas visuales) y C (identidad en REGLAS_IA, que tiene techo). El skill sigue cargando la guía, porque remite a ella cuando hay trabajo visual.
- **D2 — Valores en la guía:** A, solo nombres y uso; los valores, en `base.css`. Frente a una tabla con valores.
- **D3 — Las ocho variables:** A, manda el mockup aprobado, en un paso visible propio. Frente a conservar lo que se ve hoy o aplazar.
- **D4 — Orden de la migración:** A, primero tres pasos idénticos y después cuatro visibles, cada uno con su bump. Frente a todo junto por componente o solo los idénticos.
- **D5 — Escala de letra:** A, sacada del uso (7 pasos). Frente a un token por cada valor actual o una escala nueva. Lo mismo para espacio y radios.
- **D6 — Nombres de clase:** A, neutrales en español. Frente a conservar los actuales. Por consistencia, el asistente extendió el español a los nombres de los tokens, incluidas las siete variables actuales, que se renombran en el paso 1.
- **D7 — Errores:** A, el toast solo para éxito; los errores junto al campo o como aviso dentro de la pantalla; sin `alert()`. Como regla y deuda, fuera de los pasos de DA-41.
- **D8 — Contraste del verde:** B, dos tokens: `--color-marca` sin texto encima y `--color-accion` (`#0F6E56`, ya en uso, 6,2:1 con blanco) para el botón primario y todo texto verde. Frente a oscurecer el verde de marca o dejarlo como deuda.

**Entregables (documentación, sin código):**
- `docs/ui_guide.md`: principios de UX desde la pregunta rectora, estructura de pantalla (dos marcos, ventana, tres pies, pestañas, capas), tokens por grupo sin valores, semáforo y ahorro, componentes con sus estados, logo e iconografía, tono, lo que no se hace, accesibilidad y checklist.
- `docs/mockups/sistema-diseno.html`: los tokens propuestos para `base.css`, el prototipo de `componentes.css`, siete pantallas reales armadas solo con esos componentes (*Bienvenido*, *Crear hogar · 3 de 3*, *¿Qué más pagan?*, resumen del onboarding, Hoy, *Cómo vamos* y un modal de Config) y diez comparaciones entre hoy y la guía (A a J), cada una con su paso de DA-41. **Por aprobar.**
- DA-41 en `docs/arquitectura.md`.
- Redirecciones en el skill, REGLAS_IA (Parte II), `producto.md` (§10 y §13) y el README.

**Propuestas que no fueron preguntas y se aprueban con el mockup:** el interruptor apagado más oscuro (de 1,97 a 3,1:1); el ahorro faltante en atención en vez de alerta; el logo en *Bienvenido*; el foco visible; el velo que solo cierra una ventana si no hay nada escrito; el × de un gasto con área de 44 px.

**Evidencia (de mockup, no de campo):** renderizado en Chrome sin interfaz a 1280 y a 390 px de ancho, sin errores de JavaScript.

**Pendientes.**
- ~~Jaime: aprobar el mockup `docs/mockups/sistema-diseno.html`~~ — aprobado con la guía (Jaime, 17 dic): DA-41 queda ratificada.
- ~~Actualizar el skill `organiza2`~~ — Jaime lo actualizó desde claude.ai; el asistente comprobó que la versión de la cuenta es idéntica a la propuesta. La copia del repo (`.claude/skills/organiza2/SKILL.md`) la reemplazó Jaime a mano (las herramientas remotas no pueden escribir en `.claude`) y quedó en el commit `edf43d8`.
- ~~Jaime: pegar REGLAS_IA Parte II completa en las instrucciones de claude.ai~~ — hecho (17 dic), y la fila *Guía de UI* agregada a la tabla «Quién manda sobre qué» de la Parte I (Jaime).
- Sesiones de código: primero el `fix` de la barra global (`v2-38`, D11), después DA-41 paso por paso, en orden, cada paso con su bump y su comparación píxel a píxel.
- ~~Fuera de DA-41: migrar los errores del toast y los `alert()`; decidir cómo se protege borrar un gasto; arreglar la barra global de *Cómo vamos*~~ — resuelto en la segunda parte de la sesión (abajo).
- Siguen abiertos los de la Fase 69: ver *← Volver* centrado en el teléfono, validar el segundo miembro, y la sesión "Asesoría por reto".


**Segunda parte — lo que había quedado fuera de DA-41 (17 dic 2026).** Jaime pidió resolverlo en la misma sesión para dejar DA-41 lista para implementar.

*Confirmado en código:*
- 30 llamadas a `toast()` y `alert()` en 7 archivos: 8 de validación, 6 de error del sistema (dos de ellas `alert()` de arranque), 14 de éxito, una de estado (*N gastos pendientes*, que ya dicen la franja *Sincronizando N gastos…* y el punto de conexión) y una de instrucción (*Ajusta los valores en Config > Presupuesto*, después de llevar ya a Config). En *Crear hogar*, *Código copiado* sale como `alert()`.
- **`guardarPresupuestoBase` se traga el error de Firebase** (`catch` con `console.error`) y después cierra la ventana y muestra *✅ Guardado* igual: si la escritura falla, la app dice que guardó.
- El × de un gasto (17 × 23 px, pegado a la cifra) borra al instante el nodo en Firebase, sin confirmar ni deshacer, en una fila que se toca para editar. El × de un ingreso extra en Config hace lo mismo.

*Decisiones (Jaime ratificó las cuatro recomendaciones del asistente):*
- **D9 — Cuándo se migran los mensajes:** A, como paso 8 de DA-41, cuando ya existen el error del campo y el aviso de error. Frente a B, al tocar cada pantalla (sin fecha: la guía quedaría incumplida por meses), y C, antes de DA-41 (CSS que el paso 6 reemplaza).
- **D10 — Borrar:** A, el × sale de la fila; *Borrar gasto* (y *Borrar ingreso* en el modal de un ingreso extra) va en el modal de edición, como botón de texto en peligro, y el toast *✓ Gasto borrado* trae **Deshacer**. Sin confirmación: deshacer cuesta un toque solo cuando hubo error, y confirmar costaría un paso siempre. Frente a B, conservar el × con Deshacer (sigue a un toque de la cifra), y C, una ventana de confirmación en cada borrado. Al dibujarlo, tres botones en el pie del modal no cabían en 330 px: *Borrar…* ocupa el lugar de *Cancelar*, porque la ✕ cierra (detalle del asistente, en la guía y el mockup).
- **D11 — Barra global:** A, un `fix` propio antes del paso 1, con bump a `v2-38`, para que la función única del semáforo del paso 3 nazca correcta y su comparación siga en 0. Frente a B, meterlo en el paso 3 (deja de ser idéntico cuando el mes se pasa), y C, dejarlo así.
- **D12 — Textos:** aprobados tal cual.

*Textos aprobados (D12):*

| Hoy | Con la guía | Dónde |
|---|---|---|
| Ingresa un monto | Escribe cuánto fue el gasto. | Bajo el monto (Hoy y *Editar gasto*) |
| Selecciona una categoría | Elige en qué categoría va. | Bajo la categoría |
| ⚠️ Escribe una nota para continuar | Pasa a error del campo la pista que ya existe: *Agrega una nota para poder analizarlo después* | Bajo la nota |
| ⚠️ Escribe un nombre para este ingreso · ⚠️ Ingresa un monto | Escribe qué es este ingreso. · Escribe el monto. | Bajo cada campo del modal |
| ⚠️ Escribe un nombre para el hogar | Escribe el nombre del hogar. | Bajo el campo |
| No se pudieron cargar los gastos del día | No pudimos traer los gastos de hoy. Revisa tu conexión. + **Reintentar** | Aviso en *Gastos del día* |
| ❌ Error al guardar · ❌ No se pudo guardar el nombre · Error al eliminar | No se pudo guardar. Revisa tu conexión e intenta de nuevo. (lo escrito se queda) | Aviso dentro del modal, que no se cierra |
| ✅ Guardado (aunque haya fallado) | Si falla: el mismo aviso de error, y la ventana no se cierra. Si sale bien: ✓ Presupuesto guardado | Onboarding y *Reconfigurar* |
| `alert` Error de conexión. Recarga la página. · `alert` Error al cargar el hogar. Recarga la página. | No pudimos abrir tu hogar. Revisa tu conexión. + **Reintentar** | Aviso en la tarjeta del login |
| `alert` Código copiado | ✓ Código copiado | Toast |
| 💾 Guardado offline | ✓ Guardado. Se sube cuando haya conexión. | Toast |
| ⚠️ N gastos pendientes | (se quita: lo dice la franja) | — |
| 💬 Ajusta los valores en Config > Presupuesto | (se quita: Config abre con *Presupuesto base* desplegado) | — |
| ✅ ¡Están sincronizados! | ✓ Quedaron de acuerdo con el presupuesto. | Toast |
| 🗑️ Gasto eliminado · 🗑️ Ingreso eliminado | ✓ Gasto borrado + **Deshacer** · ✓ Ingreso borrado + **Deshacer** | Toast |
| Los demás ✅ | ✓ y el mismo texto (✓ Gasto registrado, ✓ Gasto actualizado, ✓ Ingreso actualizado, ✓ Nombre actualizado…) | Toast |

*Documentos:* la guía (estado, ventana que no se cierra si falla, pies, semáforo con la barra global, avisos, toast con Deshacer, borrar en el modal, lo que no se hace); el mockup (toast con Deshacer, aviso con Reintentar, *Hoy* sin ×, dos pantallas nuevas —*Editar gasto* y el login con error al abrir el hogar— y tres comparaciones más, K, L y M); DA-41 (paso 8, el `fix` previo y las decisiones D9 a D12); `producto.md` §10. Evidencia de mockup, no de campo: renderizado sin errores de JavaScript a 1280 y 390 px, y ningún pie, fila de cifras ni pestaña desborda en un teléfono de 330 px (ajustado el relleno de los botones de los pies, que con la escala nueva desbordaba en *Guardar y empezar →* y en el pie de *Editar gasto*).

---

## Sesión — Validación de campo del segundo miembro y entrada de "ingresos por persona" (17 dic 2026)

**Origen:** pendiente de la Fase 69. Jaime creó una tercera cuenta de Google (*Anny*) y se unió al hogar *Ibara España* (código `DTKRQH`, En pareja, reto *No nos ponemos de acuerdo*), creado por su cuenta de prueba. Versión `v2-37`.

**Confirmado en campo (capturas de Jaime):**
- *Unirse a un hogar* con el código bueno, y la pantalla *Ya eres parte de «Ibara España». Lo creó Jaime. Desde ahora ven los mismos gastos y el mismo presupuesto.*, con el logo y *Entrar →*.
- El banner del segundo miembro: *Jaime armó el presupuesto del mes.*, *Ingresan $10.000.000 · Se van $2.600.000 · Les queda $7.400.000*, *Reto que eligió Jaime: «No nos ponemos de acuerdo»*, la pregunta y los dos botones.
- *Tengo un ajuste* lleva a Config.
- Config → *Mi hogar* muestra a los dos miembros y el mismo código.

**Sin ver en campo:** *Se ve bien 👍* (con esta cuenta ya no se puede, porque el banner no vuelve después del ajuste), el código malo al unirse, y un gasto de Anny visto desde la cuenta de Jaime.

**Observaciones de Jaime:**
1. *Ya eres parte de «Ibara España»* debería decir *del hogar*. **Decisión (Jaime, A de la recomendación del asistente):** *Ya eres parte del hogar «X»*, en el paso 8 de DA-41, con los demás textos aprobados (sin bump propio).
2. Con *Tengo un ajuste*, Anny llega a Config y no tiene dónde poner su ingreso. Jaime propuso que *Tengo un ajuste* abriera el onboarding.

**Diagnóstico, confirmado en código (Corolario 3: la premisa era el destino del botón; la causa es otra):**
- **Los ingresos no tienen dueño.** Al crear el hogar, la pantalla de Ingresos nombra los campos desde `perfil.miembros`, que en un hogar nuevo está vacío, así que pide y guarda *Ingreso principal* y *Segundo ingreso*.
- **Config adivina de quién es cada ingreso por el texto.** `renderIngresosConfig` (`ui.js`) agrupa los ingresos fijos buscando el primer nombre de cada miembro dentro de la etiqueta. *Ingreso principal* no coincide con nadie y cae al bloque sin dueño; las secciones JAIME y ANNY quedan solo con *Agregar ingreso adicional*.
- **El ingreso adicional no sirve para un sueldo:** pide *¿En qué mes aplica?*, así que es puntual, no mensual.
- **Llevar a Anny al onboarding tampoco lo arregla.** En *Reconfigurar*, el campo del segundo ingreso escribe en la posición 1 de `income` (`setInc(1, …)`). Si solo había un ingreso, esa posición es *Otros ingresos*: el sueldo quedaría guardado como "otros ingresos". Y serían cinco pantallas para cambiar un número.
- **Además, en pantalla ancha** el banner del segundo miembro ocupa todo el ancho, mientras las pestañas y el contenido miden 500 px. **Decisión (Jaime, A):** el contenido de las franjas se limita a `--pagina-ancho`; regla en la guía (§6.9) y en el paso 6 de DA-41.

**Decisión de dónde tratarlo (Jaime, A de la recomendación del asistente):** como primer tema de la próxima sesión de diseño, junto con la Asesoría por reto, porque las dos tocan la cuenta del mes, Config → Ingresos y el resumen. Frente a una sesión propia "Segundo miembro" (dos diseños sobre las mismas pantallas) o solo cambiar el destino de *Tengo un ajuste* (deja el bug de *Otros ingresos*).

**Criterios de entrada de la sesión, de Jaime.** Son la base del mockup; se ratifican con el mockup y la DA, no antes (Regla de Mockup). Jaime propuso que en Config cada quien viera solo su ingreso y, al final, la suma del hogar. El asistente planteó cuatro preguntas y Jaime respondió:
1. **Visibles y editables.** Los ingresos de los dos se ven y los dos los pueden editar. No se ocultan: en un hogar de dos, el total menos lo mío da el del otro, y ocultarlos choca con la transparencia (`producto.md` §5) y con *no es mi presupuesto, es nuestro hogar* (`contexto_maestro.md`).
2. **El segundo ingreso del onboarding es de la pareja.** En En pareja y Familia, el segundo ingreso que escribe quien crea el hogar es el de la otra persona, y pasa a ser suyo cuando se une.
3. **Nombres:** *Ingresos fijos del hogar*, *Adicionales* y *Total* (no *Ingreso principal* para la suma). *Otros ingresos* desaparece: lo reemplazan los adicionales (bonos, primas, primas extralegales, ganancias ocasionales, rentas…).
4. **Los adicionales cuentan solo en el mes donde se declaran** y suman al ingreso de ese mes: el presupuesto se lleva mes a mes.

**Preguntas que quedan para la sesión:**
- Cómo se muestra de quién es cada ingreso, y si editar el del otro deja rastro de quién lo cambió.
- En Config, que es vista anual (DA-16, DA-18): de qué mes es el resumen con los adicionales y cómo se indica.
- Familia con más de dos adultos. Hoy el onboarding pregunta dos ingresos.
- Hogares que ya existen: cómo se asigna dueño a etiquetas como *Ingreso principal*, *Ingreso Jaime* (v1) y *Otros ingresos* con valor.
- A dónde lleva *Tengo un ajuste* una vez que cada ingreso tenga dueño.
- Qué ven el banner del segundo miembro y el resumen del onboarding (DA-36) con esto.

**Pendientes.**
- Próxima sesión de diseño: **ingresos por persona y Asesoría por reto**, con mockup y DA.
- En campo, cuando haya ocasión: *Se ve bien 👍*, el código malo y el gasto compartido entre las dos cuentas.
- Si el nombre *Ibara* fue un error al escribirlo, se corrige con el ✏️ de Config.

---

## Sesión — Diseño de ingresos por persona y Asesoría por reto (17 dic 2026)

**Origen:** pendiente de la sesión "Validación de campo del segundo miembro" (los ingresos no tienen dueño) y de la Fase 69 (el ahorro en la cuenta del mes). Sesión de diseño, sin código. Canario al arrancar: `CACHE_NAME` = `organiza2-v2-37` en el repo (por SHA `f43486b`) y en la copia local; bitácora, producto, arquitectura, guía y los JS de ingresos idénticos al repo.

**Hallazgos, confirmados en código (no vistos en campo):**
- Nadie escribe `perfil/miembros` desde DA-37 (`crearHogar` deja `perfil: {_init: true}`): `buildIncomeFromPerfil` siempre da *Ingreso principal* + *Otros ingresos* y DA-11 no opera.
- Config → Ingresos no es anual: muestra y guarda el mes navegado en *Cómo vamos* (`curM`).
- `loadFixed` copia todas las filas de ingreso al abrir un mes sin nodo y deja en 0 las no fijas: los adicionales del mes anterior reaparecen en $0.
- Declarar un adicional para otro mes sin nodo escribe ese mes con `defD()`: ese mes queda sin presupuesto.
- *¿Quién pagó?* lee `miembros/{uid}/ingreso`, que nadie escribe: *Esperado según ingresos* y el veredicto no salen (`producto.md` §7 lo da por hecho).
- *Cómo vamos* no usa los ingresos si hay presupuesto: la cifra grande es presupuesto − gastado, con el ahorro en los dos.
- *Hipótesis* por verificar en Firebase: por código, el banner del segundo miembro debería volver después de *Tengo un ajuste*; en campo no volvió. Revisar `meta/configuradoPor` de DTKRQH.

**Entregables:** mockup `docs/mockups/ingresos-y-reto.html` (tokens y componentes de DA-41 copiados sin cambios; G1 a G4 como cambios a la guía) y DA-42 y DA-43 en `docs/arquitectura.md`, como propuestas con la opción recomendada de cada decisión (D-I1 a D-I8, D-A1 a D-A9, D-D1 a D-D4). En la revisión del mockup, Jaime pidió el total de Config → Ingresos en filas (*Fijos del hogar · Adicionales del mes · Total mes*) y el selector de reto solo en las pestañas donde cambia algo. Evidencia de mockup, no de campo: Chrome sin interfaz, todas las combinaciones de tipo de hogar, pareja y reto, sin errores de JavaScript ni desbordes a 330 × 600.

**Contraste con modelos de planeación (a pedido de Jaime, con fuentes en la pestaña 7):** la regla 50/30/20 confirma el orden de la cuenta (*Para gastar* = ingresos − ahorro); el aporte proporcional al ingreso confirma *Lo de cada uno*; los consejos sobre la prima confirman que los adicionales cuenten solo en su mes. Huecos: el fondo de emergencia y **las deudas, que no están en ningún lado** (la app no puede calcular la carga financiera; 30 % riesgo y 40 % vulnerabilidad según el Banco de la República).

**Decisiones de Jaime en la sesión:**
- **D-A9:** incluir el fondo de emergencia. Con el reto *ahorro*, colchón para imprevistos de un mes de lo esencial y después tres; con carga de deudas de 30 % o más, solo el de un mes.
- **D-D4:** sin reto nuevo para las deudas; lo cubre *Siempre llegamos justos* (y *Gasto más de lo que gano* en Solo), cuyo bloque suma las cuotas y la carga desde 30 %.

**Texto aprobado (Jaime):** subtítulo del reto `justo` en `RETOS` (`utils.js`): *Siempre falta un poco* → **Falta plata o las cuotas no dejan respirar**.

**Pendientes.**
- Ratificar las demás decisiones de DA-42 y DA-43 (pestaña 6 del mockup), incluidas D-D1 a D-D3; al ratificar las de deudas, evaluar sacarlas a una DA propia (cambian el catálogo, DA-10).
- Antes de construir: exportar SNBDPA y los hogares de prueba y ver qué etiquetas de ingreso tienen (D-I4).
- Después de ratificar: `producto.md` (§7, §10 y §10.5) y la guía (G1 a G4).
- Orden de construcción sin cambios: `fix` `v2-38` → DA-41 pasos 1 a 8 → DA-42 y DA-43.

**Ratificación (Jaime, 17 dic, misma sesión):** todas las decisiones, con la opción A: D-I1 a D-I8 (DA-42), D-A1 a D-A9 (DA-43) y D-D1 a D-D4. Las deudas salen de DA-43 a **DA-44**, porque cambian el catálogo (DA-10). Actualizados: `producto.md` (§7 con notas *ratificado y sin construir*, §10 y §10.5), `ui_guide.md` (G1 a G4 y vocabulario) y el mockup. En `producto.md` §7 se corrigió que *¿Quién pagó?* calcula la proporción esperada: no la calcula (confirmado en código).

**Punto abierto, encontrado al escribir DA-44 (confirmado en código):** la hipoteca no tiene ítem propio; vive en *Arriendo / Hipoteca* (Vivienda, `finanzas.js` y `utils.js`), y el arriendo no es deuda. Opciones, por decidir antes de construir:
- **A (recomendada):** en *Lo esencial*, el campo de Vivienda pregunta cuál pagan (*Arriendo* / *Hipoteca*) y el hogar guarda la respuesta; la carga cuenta el ítem solo si es hipoteca. Sin migrar montos.
- **B:** partir el ítem en *Arriendo* e *Hipoteca*; hay que migrar y no se sabe de qué es cada monto existente.
- **C:** la hipoteca no cuenta en la carga; más simple, pero calla la deuda más grande de muchos hogares.

**Decisión de Jaime (17 dic):** C, y extendida al carro. La hipoteca es un gasto fijo de Vivienda y la cuota del carro uno de Transporte; ninguna es *Deudas* ni se marca en el catálogo. *Deudas* queda en tarjetas, créditos de libre inversión y libranzas, y la carga es esa categoría ÷ ingresos fijos. Aviso: *Las cuotas de tarjetas y créditos se llevan el X % de lo que les entra…* Costo aceptado: los umbrales de 30 % y 40 % del Banco de la República miden todas las deudas; aplicados solo a las de consumo son *hipótesis* y avisan más tarde. DA-44 y la pestaña 7 del mockup actualizadas. Con esto no quedan puntos abiertos de la sesión.

---

## Fase 70 — El banner del segundo miembro y la barra global de *Cómo vamos* (`v2-38`) (17 dic 2026)

**Origen:** los dos primeros puntos de `producto.md` §10 antes de DA-41. Canario al arrancar: `organiza2-v2-37` en el repo y en la copia local, con los JS implicados idénticos; la copia local tenía cuatro commits de documentación sin subir.

**1. Por qué el banner no volvió después de *Tengo un ajuste*. Sin código.**

*Confirmado en código:*
- `bannerAjuste` no escribe en Firebase: borra el banner de la memoria y lleva a Config.
- `verificarBannerMiembro2` corre solo al cargar el hogar (`onHogarReady`). Por eso el banner vuelve al recargar o al volver a entrar, no al cambiar de pestaña.
- `meta/configuradoPor` lo escribe solo `guardarPresupuestoBase` (onboarding completo o *Reconfigurar*); `acuerdoPresupuesto`, solo *Se ve bien 👍*.

*Confirmado en Firebase (exportación de DTKRQH, Jaime):* `configuradoPor` es Jaime, `presupuestoBase` es `true` y Anny no tiene `acuerdoPresupuesto`. Quedan descartadas tres hipótesis: que Anny hubiera quedado como autora al reconfigurar, que hubiera quedado registrado el acuerdo y que faltara la marca de presupuesto.

*Prueba con el código de `v2-37` y esa exportación (simulada, no de campo):* Anny entra y ve el banner; toca *Tengo un ajuste*, desaparece sin escribir nada; recarga y vuelve. Jaime no lo ve.

**Conclusión:** el código y los datos coinciden, no hay bug que corregir. **Confirmado en campo (captura de Jaime, 17 dic):** al entrar de nuevo como Anny, el banner vuelve con las mismas cifras y los dos botones. Que la primera vez no se hubiera recargado la app es la explicación que encaja con todo, pero no quedó registrado. Corrige la sesión "Validación de campo del segundo miembro": *Se ve bien 👍* sí se puede probar con esa cuenta.

***Se ve bien 👍*, confirmado en Firebase (segunda exportación de Jaime, 17 dic):** Anny quedó con `acuerdoPresupuesto: true` y `configuradoPor` sigue siendo Jaime. Al entrar de nuevo como Anny, el banner ya no sale: confirmado en campo (captura de Jaime, 17 dic).

**Gasto compartido, confirmado en campo (capturas de Jaime, 17 dic):** el gasto de $2.700.000 que registró Anny aparece en *Hoy* desde la cuenta de Jaime (*Vivienda · Anny · 07:34 p. m.*), y *Cómo vamos* le muestra las mismas cifras y la misma barra roja.

**Hallazgo aparte, confirmado en código, sin tocar:** `acuerdoPresupuesto` nunca se borra. Quien ya dijo *Se ve bien* no vuelve a ver el banner aunque la otra persona reconfigure todo el presupuesto. Por decidir si es lo que se quiere.

**2. `fix`: la barra global llega a rojo (D11, opción A).** En `renderResumen` (`finanzas.js`) el porcentaje se recortaba a 100 antes de compararlo con `> 100`. Ahora se recorta solo el ancho, no el color. Bump a `organiza2-v2-38`, en su propio commit.
- *Prueba simulada, no de campo:* `renderResumen` de `v2-37` y de `v2-38` en 11 casos. Solo cambian los que pasan del 100 % (101 %, 160 % y 130 % sin presupuesto), de ámbar a rojo; el resto de la pantalla sale idéntico.
- **Confirmado en campo (captura de Jaime, 17 dic):** en DTKRQH, *Gastado $2.700.000 de $2.600.000* (104 %), la barra sale roja y llena, igual que la de Vivienda.
- **Alcance:** el ahorro sigue dentro de la barra; sacarlo es de DA-43.
- **Límite que queda:** si se pasan por menos de 0,5 %, el redondeo da 100 y la barra sigue ámbar con la cifra grande ya en rojo. Las categorías hacen lo mismo; se revisa en el paso 3 de DA-41 (función única del semáforo).

**Pendientes.**
- Decidir si reconfigurar el presupuesto debe volver a pedir el acuerdo.
- Decidir cómo se escriben las cifras negativas: hoy salen *$-100.000*, con el signo después del peso (visto en la captura; `fmt` en `utils.js`). La guía no lo define.
- Siguiente sesión de código: DA-41, paso 1.

---

## Fase 71 — DA-41, paso 1: los colores pasan a tokens (`v2-39`) (17 dic 2026)

**Origen:** siguiente paso de `producto.md` §10. Canario al arrancar: `organiza2-v2-38` en el repo (`2a3244f`) y en la copia local; los archivos revisados (código, guía y documentos vivos), idénticos al repo salvo finales de línea.

**Qué cambió.** `refactor` en los cuatro CSS y en `analisis.js`, `daily.js`, `finanzas.js`, `presupuesto.js` y `utils.js`; bump a `organiza2-v2-39`. Nada debe verse distinto.
- Las siete variables de color llevan el nombre de la guía (`--color-primary` → `--color-marca`, `--color-bg` → `--color-fondo`, `--color-surface` → `--color-superficie`, `--color-text` → `--color-texto`, `--color-muted` → `--color-texto-suave`, `--color-border` → `--color-borde`, `--color-error` → `--color-alerta`).
- Los colores escritos a mano en los CSS de módulo y en el JavaScript pasan a `var(--…)`. `base.css` declara solo los tokens que ya tienen uso; los demás de la guía entran en el paso que los necesite.
- Se borró `COLORS` (`utils.js`): nadie la usaba (confirmado en código).
- `--color-apagado` y `--dato-persona-4-texto` tienen ya su nombre definitivo, con el valor de `v2-38`; el paso 5 les cambia el valor.

**Tokens provisionales (ratificados por Jaime, 17 dic).** 26 colores de `v2-38` no tienen token en la guía. Unificarlos rompía la diferencia 0; dejarlos sueltos incumplía *ningún hex fuera de `base.css`*. Quedaron en un bloque `--prov-*` de `base.css`, cada uno con su destino al lado. Los destinos que DA-41 no nombra son lectura del asistente de la guía: se confirman al llegar al paso.

**Lo que sigue fuera de `base.css`, a propósito:** las sombras (no son color: paso 7), los colores de Google y `theme-color` en `index.html`, porque un `<meta>` no lee variables. Este último no estaba entre las excepciones de DA-41; quedó declarado en esta sesión.

**Evidencia (simulada, no de campo):**
- *Por texto:* cambiando cada token por su valor, los nueve archivos quedan idénticos a `v2-38` (sin contar `COLORS`). Cubre también las reglas que ninguna pantalla muestra.
- *En Chrome, con Firebase simulado:* 150 capturas a 390 × 780 y 150 a 330 × 600 (login, alta en los tres tipos de hogar, onboarding, segundo miembro, recordatorio, las cuatro pestañas con el semáforo en sus estados, Reconfigurar, Actualizar, Cambiar el reto, modales de Config, *Editar gasto* y sin conexión). 0 píxeles distintos, 0 colores calculados distintos, las 13 bases simuladas iguales y ningún error de JavaScript, en dos corridas.
- *Controles:* `v2-38` contra sí misma da 0 píxeles distintos; con un solo color alterado en 1 de 255, la prueba lo detecta.
- *Límites:* DM Mono no estaba disponible en la prueba (salió la monoespaciada genérica en las dos versiones), y el Service Worker estaba apagado.
- Las primeras corridas dieron diferencias que eran de la prueba (transiciones, toast y redondeo de ±1 de Chrome). Para los pasos 2 y 3: congelar animaciones, rasterizar sin GPU y comparar primero la versión vieja contra sí misma.

**Hallazgo para el paso 4, confirmado en código:** las variables usadas sin declarar son siete, con 31 usos; DA-41 dice ocho y 34. Siguen sin declarar, para no cambiar lo que se ve.

**Decisiones (Jaime ratificó las tres recomendaciones del asistente, 17 dic).** Pasaron a DA-41 y a la guía (§4.4, §6.7 y la lista de revisión).
1. El bloque `--prov-*` se queda como puente hasta que cada color pase a su token.
2. La tarjeta *Presupuesto* de Análisis deja el azul y queda neutra en el paso 5: es un dato, no un estado.
3. `theme-color` es la segunda excepción a *ningún hex fuera de `base.css`*, junto al logo de Google.

**Pendientes.**
- Validar en el teléfono: pasa a la Fase 72 (`v2-40` trae también este paso).
- ~~Corregir el comentario de `--prov-info-*` en `base.css`~~ Corregido en la Fase 72.
- Siguiente sesión de código: DA-41, paso 2.

---

## Fase 72 — DA-41, paso 2: `componentes.css` (`v2-40`) (17 dic 2026)

**Origen:** siguiente paso de DA-41, en la misma sesión que la Fase 71 (Jaime: "continuemos"). Base: `v2-39` en `main` (`66ef765`), idéntica a la copia local.

**Qué cambió.** `refactor` en los cuatro CSS, `css/componentes.css` (nuevo, después de `base.css` y antes de los demás), `index.html`, `analisis.js`, `hogar.js`, `offline.js`, `presupuesto.js` y `ui.js`; el archivo nuevo entra a la lista del Service Worker y el bump es `organiza2-v2-40`. Nada debe verse distinto.
- **Una sola ventana:** `.ventana`, `.ventana-pagina`, `.ventana-cuerpo` y `.pie` (`.pregunta` o `.recorrido`) reemplazan las dos copias de DA-40, la de la entrada al hogar y la del onboarding.
- **Renombradas, con los nombres del mockup:** opción, interruptor, Sí/No, campo, progreso, sección, plegable, fila de acción, barra superior, pestañas y velo. Solo las clases que ya eran un único componente.
- **Movidas sin renombrar,** porque tienen variantes con medidas distintas y unificarlas cambia lo que se ve (paso 6): botones, modales de Config, avisos, insignias y la fila de gasto.
- **Borradas:** las siete reglas de la entrada al hogar repetidas en `finanzas.css` (iguales a las de `login.css`, comprobado), 60 selectores con clases sin uso, `.cfg-sec-plain` (no agregaba nada) y dos tokens provisionales que solo usaban esas clases. Ninguna clase se arma concatenando prefijos: el JavaScript solo agrega estados enteros (confirmado en código).

**Detalles del asistente, por revisar.**
- Los nombres que el mockup no traía: `.ventana-pagina`, `.campos`, `.int-datos`, `.int-monto`, `.barra-relleno`, `.seccion-cifra`, `.plegable-cab`, `.plegable-tit`, `.plegable-cuerpo`, `.chevron`, `.chevron-cerrado`, `.plegado`, `.fila-accion-txt`, `.marca-app-img`, `.conexion-txt`, `.pestana`, `.subpestanas` y `.subpestana`.
- El onboarding separa su contenido .05rem más que la entrada al hogar. Se conservó con una regla propia en `presupuesto.css`, hasta el paso 7.
- La flecha y el día de Hoy, y las tarjetas de cifras, siguen en su pantalla: DA-41 no las lista como componente compartido o las reemplaza DA-43.

**Evidencia (simulada, no de campo), `v2-39` contra `v2-40`:**
- 164 capturas a 390 × 780 y 164 a 330 × 600. Además de los flujos de la Fase 71: foco en un campo, botones y opciones con el puntero encima, y las secciones de Config plegadas. 0 píxeles distintos, 0 propiedades calculadas distintas en los elementos visibles (todas, no solo el color), bases simuladas iguales y ningún error de JavaScript.
- *Cascada:* mover reglas invirtió el orden de 5.115 pares de igual peso; ninguno compite en un mismo elemento con otro resultado.
- *Control:* con el radio de un componente alterado en 1 px, la prueba lo detecta.
- *Ruido:* una de las cuatro corridas a 390 dio una captura distinta (3 px de alto en el subrayado de una pestaña), con estilos calculados iguales y dos pruebas a la vez. No se repitió; *hipótesis*: repintado a medias por carga.
- *Equivalencia aceptada:* al fundir las ventanas, la de la entrada pasó de `text-align: left` a heredar `start`, que en español es lo mismo.
- *Límites:* los de la Fase 71 (sin DM Mono y con el Service Worker apagado).

**Después del push (466dc6d, 17 dic).**
- Jaime mandó una captura de Config en un navegador de escritorio: sin nada roto a la vista. La captura no muestra la versión, así que no cierra la validación. Se repitió la prueba simulada a 634 × 912: 164 capturas, 0 diferencias.
- **Decisión (Jaime, A), desde su pregunta «¿el ahorro deberíamos sumarlo en el presupuesto?»:** no se suma con los gastos. El pie de *Presupuesto base* tendrá *Primero ahorran* y *Gastos*, cada uno con mes y año. Pasó a DA-43, punto 7; se construye con ella, con mockup antes.

**Pendientes.**
- La doble línea bajo la última categoría de *Presupuesto base* ya existía (la fila conserva su separador y el pie trae el suyo). El asistente propuso corregirla en el paso 6; sin ratificar.
- Validar en el teléfono: pasa a la Fase 73.
- Siguiente sesión de código: DA-41, paso 3 (estilos del JavaScript y de `index.html` a clases, y la función única del semáforo).

---

## Fase 73 — La versión y el aviso de versión nueva, en Config (`v2-41`) (17 dic 2026)

**Origen:** Jaime: "¿deberíamos tener la versión de Organiza2 en el Config, no crees?". La versión y el aviso de la Fase 48 vivían solo en el login, y quien ya tiene la sesión abierta nunca lo ve (confirmado en código). Su captura de Config de la Fase 72 no permitía saber qué versión mostraba. Va antes del paso 3 de DA-41, con su propio bump, para que cada captura de los pasos siguientes diga su versión.

**Decisiones (Jaime).**
- A: versión y aviso en Config. Frente a solo la versión, o el aviso como franja en toda la app (otra franja arriba suma carga mental).
- El aviso va **arriba** de Config, y la versión al final, bajo *Cerrar sesión*. El asistente había propuesto las dos cosas al final y lo corrigió al dibujar el mockup: Config abre desplegada y el aviso quedaba fuera de la vista. Mockup aprobado: `docs/mockups/config-version.html`.

**Qué cambió.** `index.html` (el aviso, la línea y el script del Service Worker) y `presupuesto.css`; bump a `organiza2-v2-41`. Texto del aviso, el mismo del login: *Hay una versión nueva lista. Toca para aplicarla.* · **Actualizar**.

**Dos errores de la Fase 48, encontrados al probar con el Service Worker encendido (confirmados en `v2-40`, prueba simulada):**
1. *El aviso salía en la primera visita*, sin nada nuevo: con `clients.claim()` la página ya tiene controlador cuando llega `activated`, y la guarda de la Fase 48 no servía. Le pasaba a toda persona que abría la app por primera vez, en el login.
2. *A veces el aviso no salía:* si la versión nueva se instalaba antes de que la página escuchara `updatefound`, se perdía (1 de 3 corridas de `v2-40`). En esa misma corrida la etiqueta decía 41 con el código del 40.
- **Arreglo:** escuchar `controllerchange` desde el arranque, solo si ya había controlador, y leer la versión antes de registrar el Service Worker.

**Evidencia (simulada, no de campo).**
- 24 ciclos completos con el Service Worker encendido: primera visita sin aviso, versión correcta, aviso al publicar otra con el número todavía viejo, y número nuevo tras *Actualizar*. 24 de 24, 8 de ellos con el registro retrasado para forzar la carrera. Solo en Chrome: **Safari en iPhone está sin probar.**
- `v2-40` contra `v2-41` a 390 × 780: cambian 42 de 164 capturas, todas con Config a la vista o detrás de una ventana; las otras 122, idénticas.

**Para tener en cuenta.** El paso de `v2-40` a `v2-41` todavía lo maneja el código viejo: quien tiene la sesión abierta no verá el aviso esta vez. Hay que cerrar la app y abrirla dos veces.

**Pendientes.**
- **Confirmado en campo (captura de Jaime en su iPhone, 17 dic):** `v2.3 · build 41` sale al final de Config, y el final de *Presupuesto base*, *Configuración del hogar* y *Cerrar sesión* se ven bien.
- **Pasos 1 y 2 de DA-41, validados en campo (Jaime, iPhone, `v2-41`, 17 dic):** Hoy, *Cómo vamos* y Análisis "se ven como siempre", y la primera pantalla de *Actualizar nuestro hogar* (captura) se ve bien. Sin ver en campo todavía, porque pide un hogar nuevo: *Bienvenido*, *Crear hogar* y el onboarding completo.
- **El ícono de *Familia* sale gris en el iPhone y no es un error:** el código usa 👨‍👩‍👧 desde junio, y Apple pasó los emojis de familia a siluetas en iOS 17.4. **Decisión (Jaime):** se deja así. Frente a cambiarlo por 🧒 o dibujar íconos propios.
- **Hallazgo en esa captura, confirmado en código:** en *Presupuesto base*, la cifra de cada categoría suma una vez el valor completo de cada ítem, también los de una vez al año (cesantías, primas, SOAT, predial). No es el mes ni el año, así que las filas no suman ni *Total mes* ni *Total año*. Viene de mostrar la vista anual (DA-18). **Decisión (Jaime, A):** la fila muestra lo del mes, y las filas suman el total. Pasó a DA-43, punto 7; se construye con ella, en el mismo mockup del pie.
- El aviso en Config se confirma en campo con el siguiente bump (`v2-42`).
- A 330 px, el logo de la barra superior se parte en dos líneas. Ya pasaba antes (simulado); sin decidir.
- Siguiente sesión de código: DA-41, paso 3. Se compara contra `v2-41`.

---

## Fase 74 — DA-41, paso 3: estilos a clases y una sola función del semáforo (`v2-42`) (17 dic 2026)

**Origen:** siguiente paso de DA-41. Canario al arrancar: `organiza2-v2-41` en el repo (`4659688`) y en la copia local, con el código y los documentos vivos idénticos salvo finales de línea.

**Qué cambió.** `refactor` en los cinco CSS, `index.html`, `analisis.js`, `auth.js`, `daily.js`, `finanzas.js`, `hogar.js`, `presupuesto.js`, `ui.js` y `utils.js`; bump a `organiza2-v2-42`. Nada debe verse distinto.
- **Estilos a clases.** El JavaScript y `index.html` ya no escriben estilos. Queda solo el ancho de las barras (`style="width:…%"`, 11 usos), porque es un dato; el mockup aprobado lo hace igual.
- **Mostrar y ocultar** pasa a una clase, `.oculto` (`base.css`). El `display` de cada elemento vive ahora en su regla: `.velo`, `#hogarScreen`, `#presupuestoModal` y `#rTodoBien` lo tenían solo en el JavaScript.
- **Una sola función del semáforo:** `estadoSemaforo(gastado, limite)` en `utils.js` devuelve el porcentaje y el estado, y el estado es la clase que da el color. La usan *Cómo vamos* (categorías y barra global), el Semáforo de Análisis y el resumen del onboarding. Antes los umbrales estaban escritos en siete lugares de tres archivos.
- **Nombres del mockup** donde la pieza ya existía allí: `.estado`, `.estado-cab`, `.estado-nom`, `.estado-val`, `.estado-det`, `.consumo-txt`, `.todo-bien`, `.barra.gruesa` y `.barra.sobre-*`. Con las medidas de hoy; se unifican en los pasos 6 y 7.

**Detalles del asistente, por revisar.**
- Nombres que el mockup no traía: `.barra.consumo`, `.barra.mini` (en el mockup, `.mini-barra`), `.estado-lado`, `.estado-ico`, `.estado-chev`, `.estado-gasto` y los prefijos `.ahorro-*`, `.an-*`, `.ten-*`, `.hor-*`, `.who-*`, `.persona-1` a `.persona-4` y `.con-mes`.
- `toggleResCat` buscaba el chevron por su estilo en línea (`span[style*="opacity"]`). Al pasar a clases habría dejado de girar sin dar error; ahora busca `.estado-chev`.
- El umbral de 90 % del diagnóstico del resumen (*Están muy ajustados*) se quedó en `presupuesto.js`: elige una frase, no un color.

**Evidencia (simulada, no de campo), `v2-41` contra `v2-42`:**
- 26 flujos y 210 capturas en cada tamaño, 390 × 780 y 330 × 600: los de las Fases 71 y 72, más las tarjetas en verde y sin presupuesto (hoy no se muestran; se forzaron), cinco personas en *¿Quién pagó?*, y los estados *Cargando* y error de Análisis.
- A 390: 0 píxeles distintos. A 330: dos capturas con ±1 en 255 en un botón, que salen igual comparando `v2-41` consigo misma (es el redondeo de Chrome de la Fase 71).
- En los dos tamaños: 0 diferencias en estilos calculados, posición y texto de 109.884 elementos, bases simuladas iguales y ningún error de JavaScript.
- `estadoSemaforo` contra las reglas viejas: 72.024 casos, 0 distintos.
- *Control:* con una letra alterada en medio píxel, la prueba lo detecta.
- *Mejora frente a las fases anteriores:* esta vez con DM Sans y DM Mono reales. El Service Worker sigue apagado en la prueba.

**Para el paso 4:** quedan 5 variables sin declarar con 19 usos (una, `--color-success`, tiene valor de respaldo). Bajaron por juntar reglas repetidas, no por resolverlas.

**Hallazgos y decisiones.** Jaime ratificó las cinco propuestas del asistente (18 dic 2026). La 1, la 2, la 4 y la 5 pasaron a DA-41; la 2, también a la guía (§5).
1. **El redondeo del semáforo** (pendiente de la Fase 70): si se pasan por menos de 0,5 %, el porcentaje da 100 y queda en ámbar, con la cifra en rojo. Se conservó a propósito para dar diferencia 0. Ahora es un cambio en un solo lugar. El asistente propone que pasarse sea `gastado > limite`, sin redondear, en el paso 5.
2. **El ahorro en Análisis → Semáforo se mide como un gasto** (confirmado en código y visto en la prueba): ahorrar lo planeado sale en ámbar, y ahorrar de más, en rojo. *Cómo vamos* no tiene el problema, porque lo muestra aparte. Contradice la guía (§5). El asistente propone corregirlo en el paso 5.
3. En `docs/` del repo hay cuatro copias viejas (`arquitectura-1.md`, `bitacora-1.md`, `producto-1.md` y `ui_guide-1.md`). Son idénticas a los documentos del commit `fd4c3db`, así que borrarlas no pierde nada. Se borran en el commit de estas decisiones.
4. **La doble línea al final de *Presupuesto base*** (viene de la Fase 72). Causa, confirmada en código: `.cfg-cat-item:last-of-type` nunca se cumple, porque después de la última categoría viene el pie, que también es un `div`. La última fila conserva su línea y el pie trae la suya. Propuesta: verla en el paso 6.
5. **El logo de la barra superior se parte en dos líneas a 330 px** (viene de la Fase 73). Causa, confirmada en código: `.marca-app` se puede encoger y no tiene nada que impida el salto de línea; el estado de conexión, el nombre y *Salir* le quitan el espacio. Evitar el salto no basta: algo de la barra tiene que ceder a ese ancho. Propuesta: verlo en el paso 6, con mockup antes.

**Pendientes.**
- **Aviso de versión nueva, confirmado en campo (capturas de Jaime, iPhone, 18 dic):** con `build 41` todavía al final de Config salió arriba *Hay una versión nueva lista*; después de *Actualizar*, `build 42` y sin aviso. Es la primera vez que se ve en Safari de iPhone. Como el error de la Fase 73 era intermitente, una observación no lo cierra: se vuelve a mirar en los próximos bumps.
- **Config en `v2-42`, visto en esas capturas:** el final de *Presupuesto base*, *Configuración del hogar* y *Cerrar sesión*, igual que en `v2-41`.
- Sin ver en campo todavía en `v2-42`: *Cómo vamos* (abrir y cerrar una tarjeta), Semáforo, Tendencia y Hormiga de Análisis, los modales de Config y *Editar gasto*. ¿Quién pagó? se ve bien (capturas de Jaime), y ahí encontró el error de la Fase 75.
- Siguiente sesión de código, después de la Fase 75: DA-41, paso 4 (las variables sin declarar, D3). Es el primer paso visible: se compara con la sección 4 del mockup.

---

## Fase 75 — ¿Quién pagó? se quedaba pegado al cambiar de mes (`v2-43`) (18 dic 2026)

**Origen:** Jaime, validando `v2-42` en su iPhone: en Análisis → ¿Quién pagó?, al pasar a noviembre y a octubre cambiaba el título, pero las cifras seguían siendo las de diciembre (tres capturas).

**Causa, confirmada en código y reproducida en la prueba simulada:** las flechas de mes llaman a `renderAnalisis()`, que repintaba Semáforo, Tendencia y Hormiga, pero nunca ¿Quién pagó?. Esa vista solo se calculaba al tocar su botón. **No viene del paso 3 de DA-41:** `v2-41` falla igual. La prueba de la Fase 74 no lo detectó porque tocaba el botón de cada vista después de cambiar de mes, y porque comparar dos versiones no encuentra un error que está en las dos.

**Qué cambió.** Una línea en `analisis.js`: `renderAnalisis()` también llama a `renderQuienPago()`. Bump a `organiza2-v2-43`. Va antes del paso 4, para que la base de comparación nazca correcta.

**Evidencia (simulada, no de campo).**
- Las cuatro vistas, tres meses atrás y de vuelta, sin tocar su botón: en `v2-42`, ¿Quién pagó? repite diciembre en los cuatro meses; en `v2-43` cada mes muestra lo suyo, también uno sin gastos y al tocar las flechas rápido. Las otras tres vistas ya cambiaban bien.
- `v2-42` contra `v2-43` a 390 × 780: de 222 capturas cambian tres, las de ¿Quién pagó? en otro mes. Ningún error de JavaScript. El recorrido por meses quedó como flujo de la prueba.

**Hallazgo en esas capturas:** las flechas de mes y de día salen azules en el iPhone. Confirmado en código: `.mb` no declara color, y Safari usa el suyo para el texto de los botones. El mockup de DA-41 las pone en `--color-texto`. **Decisión (Jaime, 18 dic):** se corrige en el paso 6. Pasó a DA-41.

**Pendientes.**
- **¿Quién pagó? al cambiar de mes, confirmado en campo (capturas de Jaime, iPhone, 18 dic):** diciembre, noviembre y octubre muestran cada uno sus cifras y sus categorías, y en los tres la suma por categoría da el total del balance. Cierra el error.
- **Paso 3 de DA-41, validado en campo (Jaime, iPhone, 18 dic, `v2-43`):** lo que faltaba de la Fase 74 —*Cómo vamos*, Semáforo, Tendencia y Hormiga, los modales de Config y *Editar gasto*— funciona bien, según su reporte, sin capturas.
- Siguiente sesión de código: DA-41, paso 4. Se compara contra `v2-43`.

---

## Fase 76 — DA-41, paso 4: las variables sin declarar (`v2-44`) (18 dic 2026)

**Origen:** siguiente paso de DA-41, el primero visible. Canario al arrancar: `organiza2-v2-43` en el repo (`01787a5`) y en la copia local, con el código y los documentos vivos idénticos salvo finales de línea.

**Qué cambió.** `refactor` en los cinco CSS; bump a `organiza2-v2-44`. Ya no queda ninguna variable usada sin declarar en los CSS, el JavaScript ni `index.html`.
- **Lo que se ve distinto, la comparación A del mockup:** las filas de interruptor llevan fondo y borde; la pista de la barra de progreso se ve; *n de m* y las descripciones de los interruptores pasan a gris. Aparece en el onboarding, en *Reconfigurar* y en *Actualizar nuestro hogar*.
- `base.css` declara dos tokens de la guía que faltaban: `--color-superficie-suave` y `--color-linea`.
- El borde de la fila se quedó en .5 px, como en el código y en `entrada-reto-valor.html` (D3). El mockup del sistema lo dibuja de 1 px; el grosor, el radio y los pesos son de los pasos 6 y 7.

**Hallazgo, confirmado en código: cinco usos fuera de la sección 4.** Las mismas variables se usaban también donde la sección 4 no lista ningún cambio. Se resolvieron para que se vean igual que en `v2-43`; la guía ya pide otra cosa para ellos:
1. La versión del login y la flecha › de *Configuración del hogar* siguen en el color del texto.
2. Los separadores de *Mi hogar* y de *Configuración del hogar* nunca se vieron; se quitaron sus reglas.
3. Los separadores de la cabecera de Hormiga, igual.
4. La pista de las barras de Hormiga sigue transparente, ahora de forma explícita.

**Evidencia (simulada, no de campo), `v2-43` contra `v2-44`:**
- 264 capturas a 390 × 780 y 271 a 330 × 600, con DM Sans y DM Mono reales: login, alta en los tres tipos de hogar, onboarding, unirse, banner, recordatorio, las cuatro pestañas, Análisis en cuatro meses, modales, *Actualizar*, *Cambiar el reto*, *Reconfigurar* y sin conexión.
- Estilos calculados: solo cambian las filas de interruptor, sus descripciones, la pista de progreso y *n de m*. Fuera de ahí, 0 elementos distintos. Textos y bases simuladas iguales; ningún error de JavaScript.
- *Prueba cruzada:* `v2-43` con solo la comparación A encima da la misma imagen que `v2-44`, salvo el ruido que sigue.
- *Ruido:* a 390, una captura de Config sale con 54 píxeles a ±1 de 255, también comparando `v2-43` consigo misma (redondeo de Chrome, visto en las Fases 71 y 74).
- *Control:* con el color de la flecha › alterado en 1 de 255, la prueba lo detecta.
- *Límite:* el Service Worker estaba apagado.

**Pendientes.**
- **Paso 4 de DA-41, validado en campo (capturas de Jaime, iPhone, `build 44`, 18 dic):** en *Reconfigurar*, la pista de la barra se ve, *1 de 5* y *3 de 5* salen en gris, y las filas de *¿Qué más pagan cada mes?* llevan fondo, borde y descripción en gris. *Cambiar el reto*, la primera pantalla de *Actualizar* y Config, igual que antes. Sin captura: las filas dentro de *Actualizar*, que usan el mismo componente.
- **Hallazgo en esas capturas:** el *No* de *¿Tienen carro o moto?* sale azul. Confirmado en código: `.segmento button` no declara color, la misma causa de las flechas de mes (Fase 75). Revisados todos los botones, son los dos únicos casos que se ven. **Decisión (Jaime, 18 dic):** se corrige en el paso 6, junto a las flechas. Pasó a DA-41.
- *Saltar por ahora* sale negro en una captura y gris en otra. *Hipótesis:* el hover se queda pegado después de tocar, porque la regla no va dentro de `@media (hover: hover)`; el paso 6 ya lo corrige.
- **Decisión (Jaime, A):** los cinco usos de arriba pasan a lo que pide la guía en el paso 5. Frente a meterlos en el paso 4 o dejarlos como están. Pasó a DA-41 y a la sección 4 del mockup, como comparación N. Dibujo de la N aprobado (Jaime, 18 dic).
- **Aviso de versión nueva en Config, segunda vez confirmado en campo (capturas de Jaime, iPhone, 18 dic):** salió arriba de Config, y después quedó `build 44`. Se vuelve a mirar en el próximo bump.
- Siguiente sesión de código: DA-41, paso 5. Se compara contra `v2-44`.

---

## Fase 77 — DA-41, paso 5: un color por rol (`v2-45`) (18 dic 2026)

**Origen:** siguiente paso de DA-41. Canario al arrancar: `organiza2-v2-44` en el repo (`d2f4aa7`) y en la copia local, con el código y los documentos vivos idénticos salvo finales de línea.

**Qué cambió.** `refactor` en los cinco CSS; `fix` en `utils.js`, `finanzas.js` y `analisis.js`; bump a `organiza2-v2-45`.
- **C, un solo ámbar:** la insignia del Semáforo de Análisis, el banner del segundo miembro y el aviso de versión nueva (login y Config) usan la familia de atención. También la cuarta persona de *¿Quién pagó?*.
- **Un solo verde claro:** el recordatorio de presupuesto, la caja del código y el aviso de instalar en iPhone.
- **D, ahorro faltante** en atención. **I, grises:** las pistas en `--color-texto-suave` y el interruptor apagado más oscuro (3,12:1 sobre la fila; antes 1,97:1).
- **N, grises y líneas:** la versión del login y la flecha › en gris; separadores en *Mi hogar*, en *Configuración del hogar* y entre las cifras de Hormiga; la pista de sus barras, visible.
- **La tarjeta *Presupuesto* de Análisis,** neutra. **El texto de error** del login, de *Crear hogar* y de *Unirse*, en `--color-alerta-texto` (6,96:1; antes 3,87:1).
- **Pasarse es `gastado > límite`, sin redondear,** en `estadoSemaforo`: vale en *Cómo vamos* (categorías y barra global), en Análisis y en el resumen del onboarding. De paso se corrige que una categoría pasada por menos de 0,5 % dijera *quedan $-2.000*; ahora dice *$2.000 de más*.
- **El ahorro en el Semáforo de Análisis** deja de medirse como un gasto: función nueva `estadoAhorro` (`utils.js`), que también usa *Cómo vamos*.
- Se borraron 13 de los 24 tokens provisionales de la Fase 71.

**Detalles del asistente, por revisar.**
- En Análisis, la línea del ahorro decía *$200.000 disponible* o *$-150.000 disponible*. Pasó a *faltan $X* y *✓ cumplido*, los textos de la guía (§5) y de *Cómo vamos*.
- Consecuencia de la regla: a comienzo de mes, con el ahorro en cero, el Semáforo de Análisis lo muestra en ámbar, no en verde.
- El banner del segundo miembro y el aviso de versión entraron en *un solo ámbar*: la comparación C dibuja solo el Semáforo, pero DA-41 y la guía (§6.9) piden una familia para todos.
- La insignia de mes en ámbar que nombra la comparación C ya no existe: era una clase sin uso (`.mbadge`), borrada en el paso 2.
- La línea bajo el recuadro verde de Hormiga, que se quitó en la Fase 76, no volvió: la comparación N no la dibuja.

**Evidencia (simulada, no de campo), `v2-44` contra `v2-45`:**
- 218 capturas a 390 × 780 y 218 a 330 × 600: login con aviso y error, alta en los tres tipos de hogar, onboarding, unirse, banner, recordatorio, las cuatro pestañas en nueve hogares de prueba, Análisis en tres meses, modales, *Actualizar*, *Cambiar el reto*, *Reconfigurar*, sin conexión e iPhone.
- Estilos calculados de 17.820 elementos por tamaño: todas las diferencias están en lo listado arriba, las mismas en los dos tamaños. Lo demás solo se corre, por el alto de las líneas nuevas o por textos y tarjetas que cambian. Bases simuladas iguales y ningún error de JavaScript nuevo.
- `estadoSemaforo` contra la versión anterior: 26.411 casos; cambian 58, todos pasados del límite con el porcentaje redondeado a 100. La barra global y el resumen del onboarding en ese borde, vistos en pantalla.
- *Ruido:* `v2-44` contra sí misma a 390 da 0 diferencias de estilo y 3 capturas con diferencias de repintado.
- *Límites:* DM Sans real, pero sin DM Mono (salió la monoespaciada genérica en las dos versiones); Service Worker apagado.

**Hallazgo, confirmado en código: colores que DA-41 no asigna a ningún paso.** Se dejaron como en `v2-44`.
1. **Nueve tokens provisionales** cuyo destino es lectura del asistente y quedó por confirmar (Fase 71): las líneas entre filas (Hoy, Semáforo, Tendencia, Hormiga), la pista de las barras de Tendencia, los puntos grises, el fondo del toast, el velo de la entrada, dos velos verdes y dos textos verdes oscuros. Los otros dos salen con el × en el paso 8.
2. **Texto en el color base,** contra la guía (§4.1 y §4.2). En verde de marca: *Organiza2* en la barra superior, la pestaña actual, las cifras positivas del resumen y del banner, el nombre en *¡Tu hogar está listo!*, el código en Config, *editar* de una categoría, los meses y el botón secundario. En rojo base: las cifras negativas del resumen y del banner, la pista de la nota obligatoria y *Dom* y *Sáb* en Hormiga. También *✓ cumplido* sobre verde (2,98:1).
3. La guía se contradice en la pestaña actual: §3.4 pide texto en `--color-marca`; §4.1 y el mockup, en `--color-accion`.

**Decisión (Jaime, A):** un paso 5b, solo de color y con su propio bump, antes del paso 6. Frente a meterlos en el paso 6 (mezcla color con medidas) o dejarlos como deuda. Pasó a DA-41, a la guía (§3.4, la pestaña actual) y a la sección 4 del mockup, como comparación O. Dibujo de la O aprobado (Jaime, 18 dic).

**Detalles del asistente en la comparación O, aprobados con el dibujo.**
- Suma dos que no estaban en la lista: el chip de usuario y la sub-pestaña elegida de Análisis, con texto blanco sobre el verde de marca (3,39:1). La guía (§3.4 y §6.11) ya los pide en `--color-accion`.
- Saca uno: el botón secundario verde. El paso 6 lo reemplaza entero, y cambiarlo ahora serían dos cambios a la vista.
- *✓ cumplido* va sobre `--color-marca-borde`, no sobre el tinte: la tarjeta del ahorro ya es de ese tinte y la insignia no se vería.

**Pendientes.**
- **Paso 5 de DA-41, validado en campo (nueve capturas de Jaime, iPhone, hogar SNBDPA, `build 45`, 18 dic):** la tarjeta *Presupuesto* neutra; el ahorro en ámbar con *faltan $500.000*, en el Semáforo y en *Cómo vamos*; las líneas y la pista de Hormiga; las líneas de *Mi hogar* y de *Configuración del hogar*; las flechas › en gris, y el interruptor apagado más oscuro en *Reconfigurar*. DM Mono real.
- **Sin ver en campo:** *✓ cumplido*, una categoría pasada por menos de 0,5 %, el texto de error, el banner del segundo miembro y el aviso de versión nueva con los colores nuevos.
- *Saltar por ahora* volvió a salir gris en una pantalla de *Reconfigurar* y negro en otra, como en la Fase 76. Sigue siendo *hipótesis* que es el hover pegado; va en el paso 6.
- Siguiente: DA-41, paso 5b (Fase 78).

---

## Fase 78 — DA-41, paso 5b: los colores que no tenían paso (`v2-46`) (18 dic 2026)

**Origen:** hallazgo y decisión de la Fase 77, en la misma sesión. Base: `organiza2-v2-45` en `main` (`969cb41`).

**Qué cambió.** `refactor` en los cinco CSS; bump a `organiza2-v2-46`. Es la comparación O del mockup, solo color:
- **Texto verde** a `--color-accion`: *Organiza2* en la barra superior, la pestaña actual, las cifras positivas del resumen y del banner, el nombre en *¡Tu hogar está listo!*, el código en Config, *editar* de una categoría y los meses. El chip y la sub-pestaña elegida, con ese fondo.
- **Texto rojo** a `--color-alerta-texto`: las cifras negativas del resumen y del banner, la nota obligatoria, y *Dom* y *Sáb* en Hormiga.
- ***✓ cumplido*** sobre `--color-marca-borde` con `--color-marca-texto` (6,31:1; antes 2,98:1). La regla quedó en la guía (§6.11).
- **Nueve tokens provisionales** a su token definitivo. Quedan dos, los del ×, para el paso 8.

**Sigue en el verde de marca, a propósito:** el código grande al crear el hogar y los botones (paso 6).

**Evidencia (simulada, no de campo), `v2-45` contra `v2-46`:**
- Los mismos flujos de la Fase 77: 218 capturas a 390 × 780 y 218 a 330 × 600. Estilos calculados de 17.820 elementos por tamaño: solo cambian colores, todos de la lista de arriba y los mismos en los dos tamaños. Ningún elemento se movió; textos y bases simuladas iguales; ningún error de JavaScript nuevo.
- *Límites:* sin DM Mono real y con el Service Worker apagado.

**Pendientes.**
- **Paso 5b de DA-41, validado en campo (14 capturas de Jaime, iPhone, hogar SNBDPA, 18 dic):** la barra superior, el chip, la pestaña actual y la sub-pestaña elegida en verde oscuro; los puntos grises del Semáforo y las líneas entre filas; *Dom* en rojo oscuro; el código en Config; las cifras del resumen de *Reconfigurar* y la tarjeta del ahorro. Las capturas no muestran el número de build: la versión se reconoce por esos colores. Sin ver: *✓ cumplido*, la nota obligatoria, el banner, *¡Tu hogar está listo!* y el aviso de versión nueva.
- **Hallazgo en esas capturas, confirmado en código y reproducido en Chrome: en Análisis → Tendencia no salen las barras.** Quedan en 0 px de alto: `.ten-bar-wrap` lleva `flex: 1`, pensado para una fila (los días de Hormiga), y en Tendencia va dentro de una columna, donde `flex: 1` anula sus 10 px. Solo se ve una raya verde, el borde de la barra de ingresos. Viene del rediseño de junio (`b556edc`, Fase 19), no de DA-41. Las pruebas de los pasos 1 a 5b no lo vieron porque comparan dos versiones y las dos fallaban igual, como en la Fase 75. La Fase 75 registró *Tendencia* como buena por reporte, sin captura.
- **Segundo defecto, confirmado en código, tapado por el primero:** la barra de ingresos siempre saldría llena, porque el borde está en la pista y no en la parte que mide el ingreso.
- **Decisión (Jaime, 18 dic):** corregir los dos en un `fix` propio, `v2-47`, antes del paso 6, para que la base de comparación nazca correcta. Frente a meterlo en el paso 6.
- **Hallazgo en las capturas de `build 45`, confirmado en la imagen:** en Config, *Ingresos* no muestra la línea entre su título y el contenido; *Mi hogar*, *Presupuesto base* y *Configuración del hogar*, sí. Las cuatro usan la misma regla (confirmado en código) y en la prueba simulada sale. *Hipótesis:* Safari no pinta una línea de .5 px cuando cae en media posición, y las líneas nuevas de *Mi hogar* corrieron lo que sigue. **Decisión (Jaime, 18 dic):** se corrige en el paso 6, junto con la doble línea de *Presupuesto base*. Pasó a DA-41.
- **Íconos propios (Jaime, 18 dic):** quiere un set de íconos propio en lugar de los emojis, porque cada sistema los dibuja distinto y los de Apple se ven apagados. **Decisión:** una sesión de diseño después del paso 8, para todos los íconos y la revisión del logo, con mockup y DA propia. Del logo deben salir establecidas sus versiones: con texto, sin texto, con el texto a un lado o al otro, y cuándo se usa cada una. Ojo con la Regla de Branding (guía, §7): no hay archivo vectorial, así que redibujarlo en SVG y validarlo como activo oficial va primero, y la regla se ajusta en esa misma DA. Cambiaría la guía (§7: *los emojis son la iconografía de la interfaz*). Los emojis de las pestañas no tienen opacidad ni filtro en el CSS (confirmado en código). Posible punto de partida, propuesta del asistente: la casa, el calendario, la canasta y la moneda de `logo.png`.
- **Para el mockup de la barra superior (paso 6), sin decidir:** el símbolo frente a solo la palabra *Organiza2* (idea de Jaime), y el fondo de la app, gris actual (`--color-fondo`) frente a crema con tarjetas blancas. La versión se queda al final de Config (propuesta del asistente; Jaime la había pensado bajo el título).
- **El logo, confirmado en el repo:** no hay SVG, ni en la historia. Salió de ChatGPT en PNG (Jaime). `logo.png` ya tiene fondo transparente; `icono-181.png`, el de la barra, trae el crema pintado.
- **Hallazgo de Jaime en campo:** en Análisis, el texto de la sub-pestaña *¿Quién pagó?* se parte mal, con el ícono al lado y no arriba como en las otras tres. Propuesta, sin ratificar: verlo en el mockup del paso 6.
- Siguiente: el `fix` de Tendencia (Fase 79).

---

## Fase 79 — Las barras de Tendencia (`v2-47`) (18 dic 2026)

**Origen:** hallazgo en las capturas de la Fase 78. `fix` propio, antes del paso 6 de DA-41 (decisión de Jaime). Base: `organiza2-v2-46` en `main`.

**Qué cambió**, solo en `css/finanzas.css`; bump a `organiza2-v2-47`:
- **Las barras miden 10 px:** `.ten-barras .ten-bar-wrap` lleva `flex: none`. Los días de Hormiga usan la misma clase en una fila y no cambian.
- **La barra de ingresos mide el ingreso:** el borde pasó de la pista (`.ten-bar-wrap.ingresos`), siempre llena, a `.ten-ingresos`, que lleva el ancho calculado.

**Evidencia (simulada, no de campo), `v2-46` contra `v2-47`:**
- Los flujos de la Fase 77, 218 capturas por tamaño (390 × 780 y 330 × 600): los únicos estilos que cambian son los de esas barras y lo único que se mueve es la vista Tendencia. Textos y bases simuladas iguales; ningún error de JavaScript nuevo.
- Aparte, con las cifras de SNBDPA y con un mes inventado que gasta más de lo que entra: ahí la barra de ingresos sale más corta que la de gastos.
- *Límites:* Chrome, no Safari; sin DM Mono real y con el Service Worker apagado.

**Pendientes.**
- **Validado en el PC (capturas de Jaime, hogar de prueba, `build 47`, 18 dic):** las barras de Tendencia salen, y diciembre guarda la proporción (700.000 de gastos contra 10.000.000 de ingresos). De la Fase 77, el banner del segundo miembro con el ámbar nuevo.
- **Hallazgo en esas capturas, confirmado en código:** una barra en cero muestra una punta de color, porque el ancho tiene un mínimo: 1 % en Tendencia (`wExp || 1`) y 2 % en los días de Hormiga (`w || 2`), donde se ve lo mismo con $0 en las capturas del iPhone. **Decisión (Jaime, 18 dic):** cero se ve vacío; se corrige en el paso 6. Pasó a DA-41.
- **Validado en campo (capturas de Jaime, iPhone, hogar SNBDPA, 18 dic):** salen las barras de julio a noviembre, cada una con su largo, y las dos de diciembre. Solo diciembre lleva la de ingresos.
- **El aviso de versión nueva en Config, con el ámbar nuevo, validado en la misma tanda** (Fase 77). Lo pintó `v2-46`, antes de actualizar.
- **La línea de *Ingresos* (Fase 78):** con el aviso encima, que corre todo hacia abajo, la línea sí sale. Confirma en campo que depende de la posición en la pantalla y no de la sección. Que Safari la pierda por caer en media posición sigue siendo *hipótesis*. Para el paso 6: la corrección no debe depender de la posición, y la prueba se hace en el teléfono, porque Chrome no lo reproduce.
- Siguiente sesión de código: DA-41, paso 6, con el mockup de la barra superior antes (Fase 78). Se compara contra `v2-47`.

---

## Fase 80 — DA-41, paso 6: componentes unificados y barra superior (`v2-48`) (18 dic 2026)

**Origen:** siguiente paso de DA-41, con el mockup de la barra superior antes (Fase 78). Canario al arrancar: `organiza2-v2-47` en el repo y en la copia local, el mismo commit (`16b3a25`).

**Mockup de la barra superior, aprobado por Jaime (18 dic):** `docs/mockups/barra-superior.html`, hecho con las pantallas y el CSS de `v2-47`. Medido a 330 px: quitar el símbolo no bastaba (322 px con *Jaime*, 336 con *Carolina*); algo más tenía que ceder.
- **Marca:** símbolo y palabra. Frente a solo la palabra, que era la idea inicial: sin *Salir* y sin la palabra del estado, el símbolo cabe (226 px con *Jaime*, 263 con *Maximiliano*).
- **Sale *Salir*:** *Cerrar sesión* ya estaba al final de Config.
- **El estado es solo el punto,** junto al nombre. Excepción declarada a *nunca color solo* (guía, §6.13).
- **Fondo crema** en la app, la barra y las pestañas. Frente al gris, que separa un poco más las tarjetas (1,09:1 contra 1,06:1). El crema deja de ser solo para detrás del logo (guía, §4.3).
- ***¿Quién pagó?*:** ícono arriba y dos líneas, con los cuatro botones iguales.

**Qué cambió.**
- **Un solo botón, `.btn`** (primario, secundario, texto, chico), en lugar de ocho clases. El primario va en `--color-accion` y mide `--tactil`. `.btn-google` queda solo para *Entrar con Google*.
- **Modales de Config y *Editar gasto*:** usan `.ventana.modal` y el pie de la guía. El cuerpo hace scroll y el pie queda fijo: en `v2-47`, a 330 × 600, *Listo* quedaba fuera de la vista en una categoría larga.
- **Código del hogar** en DM Mono, también al escribirlo; **logo oficial** en *Bienvenido*.
- **Foco visible** en botones, campos y listas; **hover** solo con puntero.
- **Franjas** con el contenido limitado a `--pagina-ancho`.
- **Barras en cero,** vacías en Tendencia y en los días de Hormiga. Un valor mayor que cero conserva su mínimo, para que se vea.
- **Flechas** de mes y de día, y el *No* de Sí / No, en `--color-texto`.
- **Config:** sin la doble línea al final de *Presupuesto base*. La línea bajo el título de cada sección pasa de .5 px a 1 px, en `--color-linea`.

**Detalles del asistente, por confirmar en campo.**
- En los pies de recorrido y de modal, el primario lleva letra de .9rem, la que ya tenía: con 1rem, *Guardar y empezar →* se desborda a 330 px.
- *Tengo un ajuste* y *Compartir código* pasan de contorno verde a neutro; *Después* y *Lo hago después*, de contorno a texto (guía, §6.1).
- El login también va en crema.
- **No entraron:** las insignias y los avisos a una sola clase. Los comentarios del CSS los ponían en este paso, pero cambian lo que se ve y la sección 4 del mockup no los dibuja. Propuesta, sin ratificar: verlos con el paso 7.

**Evidencia (simulada, no de campo), `v2-47` contra `v2-48`:**
- 45 pantallas y estados, a 390 × 780, 330 × 600 y 1280 × 800: cambian solo los textos esperados (*Salir*, el estado, 🏠 y los saltos de línea de las sub-pestañas). Escrituras simuladas iguales, ningún error de JavaScript, ningún botón cortado y ningún pie fuera de la vista.
- *Límites:* Chrome, no Safari, y Service Worker apagado. DM Sans y DM Mono reales.

**Pendientes.**
- **Paso 6 de DA-41, validado en campo (capturas de Jaime, iPhone, hogar SNBDPA, 18 dic):** la barra nueva; el crema en *Hoy*, Análisis y Config, con las tarjetas distinguibles; *¿Quién pagó?* en dos líneas y los cuatro botones iguales; las flechas sin azul; el primario en verde oscuro; el pie fijo con *Listo* en el modal de Vivienda; y la línea bajo *Ingresos*, sin el aviso de versión encima. La franja de la hora y la batería toma el mismo crema (medido en la captura): la hipótesis contraria queda descartada. El aviso de versión nueva salió sobre `build 47`; las capturas no muestran el número 48, y la versión se reconoce por la barra.
- *Saltar por ahora* sale gris en dos pantallas seguidas de *Reconfigurar*. Es compatible con la hipótesis del hover pegado, sin confirmarla: las capturas no dicen qué botón se tocó.
- **Sin ver en campo:** *Cómo vamos*, Semáforo, Tendencia y Hormiga con las barras en cero, *Bienvenido* con el logo, el código al crear el hogar, el *No* de Sí / No, las franjas, *Guardando*, *Sin conexión* y el login.
- **Hallazgo en esas capturas, confirmado en campo (medido en los píxeles): faltan otras tres líneas de .5 px.** El borde de abajo de la tarjeta *Ingresos*, el borde de abajo de *Agregar ingreso adicional* de Anny (el de Jaime sí sale) y la línea bajo el título del modal de Vivienda. Las líneas que pasaron a 1 px en esta fase salen todas. No es de una sección: es del grosor de .5 px, que el CSS usa en bordes y separadores de Config, modales, interruptores y Análisis (confirmado en código). Por qué Safari las pierde sigue siendo *hipótesis* (caen en media posición). **Decisión (Jaime, A, 18 dic):** pasarlas todas a 1 px en un `fix` propio, `v2-49`, antes del paso 7 (Fase 81). Frente a meterlo en el paso 7, mezclado con medidas, o dejarlo así.
- El recuadro del símbolo se nota apenas sobre el crema, porque es un degradado. Va en la sesión de íconos y logo.
- Siguiente: el `fix` de las líneas finas (Fase 81).

---

## Fase 81 — Las líneas de .5 px que Safari pierde (`v2-49`) (18 dic 2026)

**Origen:** hallazgo en las capturas de la Fase 80. `fix` propio, antes del paso 7 de DA-41 (decisión de Jaime). Base: `organiza2-v2-48` en `main` (`8ec49bb`).

**Qué cambió**, solo en CSS (`componentes.css`, `finanzas.css`, `presupuesto.css`); bump a `organiza2-v2-49`: las 20 líneas de .5 px pasan a 1 px, con el mismo color. Son los bordes y separadores de Config, de los modales, de los interruptores, de *Cómo vamos* y de Análisis. La regla quedó en la guía (§4.7): ninguna línea baja de 1 px.

**Evidencia (simulada, no de campo), `v2-48` contra `v2-49`:**
- Los 45 pasos de la Fase 80 a 390 × 780 y 330 × 600, con densidad 3 real. Estilos calculados de unos 5.100 elementos por tamaño: de los comparados, solo cambia el grosor de esas líneas. No queda ninguna menor de 1 px, ningún pie se sale y no hay errores de JavaScript. El contenido se corre por el grosor: 23 px como máximo, al final de Config.
- **Sobre la prueba:** con la densidad simulada de Playwright (`device_scale_factor`), Chrome dibuja .5 px como 1 px, así que las capturas de las fases anteriores no mostraban estas líneas como el iPhone. Para verlas finas hay que abrir Chrome con `--force-device-scale-factor=3`. Ni así reproduce la pérdida: esa solo se ve en Safari.

**Pendientes.**
- **Validado en campo (capturas de Jaime, iPhone, hogar SNBDPA, 18 dic, medido en los píxeles):** salen las tres líneas que faltaban: el borde de abajo de *Ingresos*, el de *Agregar ingreso adicional* de Anny y la línea bajo el título del modal de Vivienda. También se vio la franja *Sin conexión* con el punto rojo, pendiente de la Fase 80.
- **Hallazgo en esas capturas, confirmado en campo, en código y reproducido en Chrome: al volver la conexión, el punto se queda en rojo.** Pasa cuando no hay gastos pendientes: la franja se va, pero nadie vuelve a pintar el estado (`updateOfflineUI` solo conoce *sin conexión* y *pendientes*, y `syncOfflineQueue` sale antes de tiempo con la cola vacía). Con un gasto pendiente sí vuelve a verde. Es solo visual: no pierde datos. No viene de la Fase 80, `v2-47` falla igual con la palabra *Sin conexión*; pero sin la palabra el rojo queda sin explicación, y contradice la guía (§6.13). **Decisión (Jaime, A, 18 dic):** un `fix` propio, `v2-50`, antes del paso 7 (Fase 82). Frente a dejarlo para el paso 8.
- Siguiente: el `fix` del punto (Fase 82).

---

## Fase 82 — El punto se quedaba en rojo al volver la conexión (`v2-50`) (18 dic 2026)

**Origen:** hallazgo en las capturas de la Fase 81, al probar el modo avión. `fix` propio, antes del paso 7 de DA-41 (decisión de Jaime). Base: `organiza2-v2-49` en `main` (`6dab4d3`).

**Qué cambió**, una línea en `js/offline.js`; bump a `organiza2-v2-50`: al volver la conexión sin gastos pendientes, se pinta *Sincronizado* (`setSS('ok')`). La cola y la sincronización no se tocan.

**Evidencia (simulada, no de campo), `v2-49` contra `v2-50`:**
- Cortar y devolver la red. Sin gastos pendientes: en `v2-49` el punto se queda en rojo, también al cambiar de pestaña; en `v2-50` vuelve a verde. Con un gasto pendiente: verde en las dos, y el gasto se escribe una sola vez.
- Los 45 pasos de la Fase 80 a 390 × 780 y 330 × 600: textos y escrituras iguales, ningún error de JavaScript. Las escrituras se comparan esperando 1 s después de guardar: `save` tiene un retardo de 800 ms y, sin esa espera, la prueba daba una diferencia falsa.

**Pendientes.**
- **Validado en campo (capturas de Jaime, iPhone, 18 dic):** modo avión y de vuelta, sin gastos pendientes: el punto pasa de rojo a verde y la franja se va.
- **Sin ver en campo:** lo mismo con un gasto registrado sin conexión. Ese camino no cambió y en la prueba simulada sigue bien.
- Siguiente sesión de código: DA-41, paso 7. Se compara contra `v2-50`.

---

## Fase 83 — DA-41, paso 7: escalas y área táctil (`v2-51`) (18 dic 2026)

**Origen:** siguiente paso de DA-41. Canario al arrancar: `organiza2-v2-50` en el repo y en la copia local, el mismo commit (`2bed4e8`).

**Decisiones (Jaime ratificó las recomendaciones del asistente, 18 dic):**
- **Insignias y avisos:** A. El paso 7 solo ajusta sus medidas; las insignias pasan a una sola clase en un paso 7b, con su bump, y los avisos en el paso 8, donde nace el de error. Frente a B, todo en el paso 7, y C, las insignias en el 7.
- **Config, más larga:** es el costo de las filas de 44 px.
- **El monto de *Hoy*,** a `--texto-destacado` (de 21 a 26 px). Frente a bajarlo a `--texto-titulo`.
- **Comparación P del mockup** (`sistema-diseno.html`, sección 4: pantallas completas), vista por Jaime: *me parece mucho más legible*. Incluye *Ingresos* sin la doble sangría, para que la fila de un ingreso extra quepa a 330 px.

**Qué cambió,** solo en CSS; bump a `organiza2-v2-51`:
- **Tokens nuevos en `base.css`:** letra (`--fuente`, `--fuente-numeros`, `--texto-*`, `--icono*`), espacio (`--esp-*`), radio (`--radio-*`) y sombra (`--sombra-*`). Salen `--font`, `--radius` y `--shadow`.
- **Los cuatro CSS restantes los usan.** Quedan a mano los ajustes de 1 a 3 px, los tamaños de dibujos (puntos, barras, interruptor) y el espacio al final de la página.
- **44 px** en pestañas, flechas, botones de texto y chicos, *Sí / No*, campos, listas, filas y cabeceras de Config, ✏️ y ✕. Los × de borrar no se agrandan: salen en el paso 8.
- **Letra de 16 px** en todo lo que se escribe o se elige.
- El cuerpo de la entrada al hogar y el del onboarding separan igual (pendiente de la Fase 72).

**Detalles del asistente, por confirmar en campo.**
- Las etiquetas en mayúscula (*REGISTRAR GASTO*) bajan de 12 a 11 px: la guía las pone en `--texto-mini`. El primer dibujo de la comparación P las traía en 12,5; ya está corregido.
- El logo del login y de *Bienvenido* usa `--radio-ventana`: esquinas de 22 a 16 px.
- Las claves de color pasan de cuadrito a punto en *¿Quién pagó?* y a cuadrito redondeado en Tendencia.

**Evidencia (simulada, no de campo), `v2-50` contra `v2-51`:**
- 37 pantallas y estados a 390 × 780 y 330 × 600. Colores, fuente, peso, textos y escrituras iguales en todos los elementos; ningún error de JavaScript; ningún botón ni pie cortado.
- Config pasa de 1.521 a 1.669 px de alto a 390 px (10 %); *Hoy*, de 879 a 890.
- A 330 px, *Ahorro del mes* sigue en dos líneas, como en `v2-50`.
- *Límites:* Chrome, no Safari; Service Worker apagado; datos inventados. No se volvió a probar a 1280 px.

**Pendientes.**
- **Validado en campo (capturas de Jaime, iPhone, hogar SNBDPA, 18 dic, medido en los píxeles):** 44 px en pestañas, flechas, nota, montos, botones y *Sí / No*; *Ingresos* sin la doble sangría; *Editar categoría*; las leyendas de Tendencia y *¿Quién pagó?*; ninguna línea perdida. Con la nota activa y el teclado abierto, la pantalla no hace zoom. El ✏️ y la ✕ responden al primer toque (Jaime). *Todo muy legible, mucho mejor* (Jaime).
- **Hallazgo en esas capturas, confirmado en campo: las listas no llegan a 44 px.** La de frecuencia mide 29 (27 en `v2-50`) y la de ítem en *Hoy*, 39 (40 en `v2-50`). Safari no respeta `min-height` en un `<select>`; Chrome sí, y por eso la prueba simulada no lo vio. **Decisión (Jaime, A, 18 dic):** un `fix` propio, `v2-52`, antes del paso 7b (Fase 84).
- **Hallazgo de Jaime:** en *Ingresos*, el *Total* lleva la cifra pegada a la etiqueta, a la izquierda, y no alineada a la derecha como las demás. Viene de antes. Va en el mismo `fix`.
- **Sin ver en campo:** la fila de un ingreso extra, *Editar gasto*, *Cómo vamos*, Semáforo, Hormiga, el login y la entrada al hogar.
- **Tokens que la guía nombra y ningún paso asigna,** confirmado en código: `--transicion`, `--transicion-barra`, `--capa-*` y `--opacidad-inactivo`, y la anulación con `prefers-reduced-motion`. Propuesta, sin ratificar: un paso propio sin cambios a la vista, o con el paso 8.
- Siguiente: el `fix` de las listas (Fase 84).

---

## Fase 84 — El alto de las listas en Safari y el total de *Ingresos* (`v2-52`) (18 dic 2026)

**Origen:** hallazgos en las capturas de la Fase 83. `fix` propio, antes del paso 7b de DA-41 (decisión de Jaime). Base: `organiza2-v2-51` en `main` (`4718181`).

**Qué cambió**, en `base.css`, `presupuesto.css` y `ui.js`; bump a `organiza2-v2-52`:
- **Listas:** `select { height: var(--tactil); }`, una sola vez en `base.css`. Que Safari respete `height` donde no respeta `min-height` es *hipótesis* hasta verlo en el teléfono.
- **DM Sans** en las listas y los campos de texto de los modales: usaban la letra del sistema, porque no tenían fuente declarada (confirmado en código).
- **Total de *Ingresos*:** la etiqueta a la izquierda y la cifra a la derecha, bajo las cifras que suma. Pasa de *Total:* a *Total*, como *Total mes*.

**Evidencia (simulada, no de campo), `v2-51` contra `v2-52`:** las 37 pantallas de la Fase 83 a 390 × 780 y 330 × 600. Escrituras iguales; el único texto que cambia es *Total*; ningún error de JavaScript ni corte nuevo. La cifra del total termina en el mismo píxel que las de arriba. *Límite:* Chrome no reproduce la falla de las listas, así que esta prueba no confirma su arreglo.

**Pendientes.**
- **Validado en campo (capturas de Jaime, iPhone, hogar SNBDPA, 19 dic):** las listas de *Hoy* y de *Editar categoría* miden 44 px, así que Safari sí respeta `height` (la hipótesis queda confirmada), y usan DM Sans en el modal. El total de *Ingresos* termina bajo las cifras que suma. *Sin ver:* las listas de *Editar gasto*, que usan la misma regla.
- **Cambio de año (pregunta de Jaime, 19 dic), con fecha: antes del 1 de enero de 2027.** El presupuesto se hereda: `loadFixed` busca hasta 12 meses atrás, también en el año anterior. Cuatro hallazgos, confirmados en código; a, b y d, además, en simulación con `v2-52`; ninguno visto en campo:
  - (a) *Corregido en la Fase 85.* **Config dice *No hay presupuesto configurado todavía*.** `renderConfigPresupuesto` solo mira los 12 meses de `curY`, y en enero el año nuevo está vacío. El botón que ofrece abre el onboarding en blanco: guardarlo reescribe los ingresos y apaga lo opcional que no se marque. Se corrige solo cuando algo guarda enero (por ejemplo, editar un ingreso).
  - (b) **Un presupuesto que nadie toca en más de 12 meses desaparece:** el de junio de 2026 se ve en junio de 2027 y en julio ya no.
  - (c) **Un ingreso adicional para enero, declarado en diciembre, se guarda en enero del año que termina** (`dKey(curY, mes)`). Lo resuelve DA-42, sin construir.
  - (d) El adicional del mes anterior reaparece en $0 (ya anotado en DA-42, c).
  - Sin relación con el año: el mes y el día se fijan al abrir la app; si queda abierta pasada la medianoche, sigue en el día anterior.
- Siguiente: el paso 7b de DA-41, con su comparación en el mockup antes del código. Se compara contra `v2-52`.

---

## Fase 85 — Config en el cambio de año (`v2-53`) (19 dic 2026)

**Origen:** pregunta de Jaime (19 dic) y hallazgo (a) de la Fase 84. Base: `organiza2-v2-52` en `main` (`3d38047`).

**Decisión (Jaime, A, 19 dic):** el presupuesto se hereda y la app invita a revisarlo juntos (DA-45). Su idea inicial era arrancar enero en $0, para que la familia se reuniera a hacerlo de nuevo. Primero este `fix`, antes del paso 7b; después, el diseño de la invitación.

**Qué cambió,** en `presupuesto.js` y `finanzas.js`; bump a `organiza2-v2-53`:
- **Config muestra el presupuesto heredado** cuando ningún mes del año tiene uno guardado. Solo lo muestra: no escribe en Firebase; enero se guarda cuando alguien cambia algo, como siempre.
- **Si Config se abre antes de que llegue el presupuesto, dice *Cargando...*** y se completa sola. Antes dejaba la lista vacía o, en enero, ofrecía configurarlo desde cero. La lista vacía se ve en una captura de Jaime del 18 dic (2:21, con el punto en rojo); que sea esta causa es *hipótesis*.

**Evidencia (simulada, no de campo):**
- **Cambio de año, `v2-52` contra `v2-53`:** el 1 de enero, y en diciembre pasando a enero con la flecha, Config muestra el presupuesto con *Total mes (Ene)* y *Total año*, y no escribe nada. Editar una categoría en enero crea ese mes con todo lo heredado, y febrero lo toma de ahí. Un hogar sin presupuesto sigue viendo la invitación a configurarlo.
- **Lo demás:** las 37 pantallas de la Fase 83 a 390 × 780 y 330 × 600, sin ninguna diferencia.

**Pendientes.**
- **Validar en campo:** en *Cómo vamos*, pasar a enero con la flecha y abrir Config, sin cambiar nada. Se puede hacer en diciembre.
- **Antes de que termine diciembre, sin corregir:** un ingreso adicional para enero se guarda en el enero que ya pasó (Fase 84, c). Mientras tanto, agregarlo cuando ya sea enero.
- **Sin corregir:** el presupuesto que nadie toca en más de 12 meses (Fase 84, b).
- Siguiente: el paso 7b de DA-41, con la comparación Q ya dibujada y sin aprobar, y el mockup de la revisión de año (DA-45).

---

## Fase 86 — DA-41, paso 7b: insignias a una sola clase (`v2-54`), y mockup de la revisión de año (19 dic 2026)

**Origen:** los dos pendientes de la Fase 85; Jaime pidió hacer los dos (*hagámoslos*, 19 dic). Base: `organiza2-v2-53` en `main` (`1cf3250`), sin validar en campo todavía.

### Insignias (comparación Q del mockup, con la opción A: las frases pasan a ayuda)

**Qué cambió;** bump a `organiza2-v2-54`:
- **Seis clases pasan a una,** `.insignia`, en `componentes.css`. Salen `.onb-badge`, `.cfg-freq-badge`, `.cfg-income-badge`, `.pending-badge`, `.sem-insignia` y `.ahorro-insignia`.
- **Las frases del onboarding** (*arriendo o cuota, administración*; *todo junto — lo desglosas en Config*) son ahora `.ayuda`: letra suave, sin fondo.
- *+ extra* pasa a *extra*. *2 pendientes* va sobre blanco (antes, blanco sobre `--color-alerta`: contraste de 3,87).
- **Ajuste fuera del dibujo:** en *Ahorro del mes*, el espacio entre piezas baja de `--esp-2` a `--esp-1`. Con la letra 600, el nombre pasaba a tres renglones a 330 px.

**Evidencia (simulada, no de campo), `v2-53` contra `v2-54`:** las 37 pantallas a 390 × 780 y 330 × 600, más la franja sin conexión con pendientes. Escrituras iguales; el único texto que cambia es *extra*; ningún error ni corte nuevo.

### Revisión de año (DA-45): `docs/mockups/revision-anio.html`, por aprobar

Franja en enero y cuatro pantallas: ingresos, gastos, lo de una vez al año, y ahorro con la cuenta del mes (DA-43). Decisiones D-R1 a D-R5, con recomendación, dentro del mockup. **Dato que manda en el diseño:** el registro diario no incluye los gastos fijos, así que una categoría sin registros no se compara (D-R3).

**Pendientes.**
- **Validar en campo:** `v2-53` (Config viendo enero) y `v2-54`: Config con una categoría de *Seguros e Impuestos* abierta, Semáforo, *Cómo vamos* y *Lo esencial* en *Reconfigurar*, saliendo sin guardar.
- **Aprobar** D-R1 a D-R5 antes del código. Con fecha: sirve durante enero de 2027.

---

## Fase 87 — Revisión del presupuesto al empezar el año (`v2-55`, DA-45) (19 dic 2026)

**Origen:** DA-45, punto 2. Jaime aprobó D-R1 a D-R5 con la opción A (*aprobado*, 19 dic), sobre `docs/mockups/revision-anio.html`. Base: `organiza2-v2-54` en `main` (`d379ec5`).

**Qué cambió;** bump a `organiza2-v2-55`:
- **Módulo nuevo, `js/revision.js`:** franja de enero, cuatro pantallas y guardado. Va en `index.html` y en el `SHELL` de `sw.js`.
- **`presupuestoHeredado(y, m)`** sale de `loadFixed()`, sin cambiar lo que hace, para no tener dos copias de la herencia.
- **Config → Configuración del hogar:** fila *Revisar el presupuesto de 2027*, solo en enero.
- **CSS:** `.cuenta` (DA-43) y `.aviso.alerta` en `componentes.css`; `.rev-*` en `presupuesto.css`.

**Cómo guarda:** en una sola escritura van `pl/2027/0` y `meta/revision/2027` (quién y cuándo). Antes de escribir vuelve a leer enero y aplica solo lo que cambió. Diciembre no se toca. Sin conexión no se cierra: conserva lo escrito y muestra el error.

**Textos aprobados** (ustedes / tú):
- Franja: *Empieza 2027* · *Su presupuesto sigue igual que en diciembre. ¿Lo revisan juntos?* / *Tu presupuesto sigue igual que en diciembre. ¿Lo revisas?* · *Revisarlo →* · *Después*
- 1: *¿Con cuánto cuentan en 2027?* / *¿Con cuánto cuentas en 2027?* · *Cambien solo lo que sea distinto. Lo demás queda igual.*
- 2: *¿Qué cambian este año?* / *¿Qué cambia este año?* · *Esto fue lo que más se salió de lo planeado en 2026.* · *Planeado $X al mes. Gastaron $Y. $Z más de lo planeado.* · *Es fijo: no se registra día a día.* · *Igual* / *Dejar en $0* · *Usar $Y* · *Otro* · *Lo demás sigue igual* · *Total al mes* · *Lo gastado es el promedio de los N meses en que registraron gastos.*
- 3: *Lo que llega una vez al año* · *Los valores de 2026. Cambien los que ya sepan.*
- 4: *¿Cuánto quieren ahorrar?* · *En 2026, ahorraron $X al mes de $Y.* · *Aparte, una vez al año: $X.*
- Toast: *✓ Presupuesto de 2027 guardado*

**Decidido al escribir el código, fuera del mockup (aprobado por Jaime, 19 dic):**
- **Gasto mixto:** si una categoría tiene registros y además ítems fijos sin registros, los fijos cuentan como se planearon y la línea dice *contando lo fijo*. Sin esto, parecería que se gastó menos de lo real.
- **Reparto (D-R4):** a miles, y la diferencia va al ítem mensual más grande, no al último.
- **Textos nuevos:** *Sin gastos registrados para comparar.* · *En 2026 ninguna categoría se salió de lo planeado.* · *Todo sigue igual* · *No se pudo guardar. Revisa tu conexión e intenta de nuevo.*
- **`?revision` en la dirección** abre la franja antes de enero, para validarla. Guardar ahí sí escribe enero de 2027 y deja la revisión hecha.

**Evidencia (simulada, no de campo):** las 37 pantallas a 390 × 780 y 330 × 600, `v2-54` contra `v2-55`, en diciembre: mismos textos, escrituras y medidas. En enero: recorrido completo con cambios y sin cambios (los valores quedan iguales), diciembre intacto, *Después* oculta la franja y vuelve a los ocho días, sin conexión no guarda y el reintento sí, Solo, y un hogar sin registros. La franja no sale en diciembre, en febrero, con la revisión hecha, ni en un hogar creado en enero.

**Pendientes.**
- **Validar en campo:** `v2-53`, `v2-54` y `v2-55` (con `?revision`, saliendo con *Cancelar*).
- **Paso 8 de DA-41:** los demás avisos pasan a `.aviso`.

---

### Corrección: `v2-55` salió sin `index.html` (`v2-56`, 19 dic 2026)

**Confirmado en código** (`567bdc9`): se publicó todo menos `index.html`, porque se corrió el bloque de comandos de la Fase 86, que no lo incluía. Por eso tres commits de la Fase 87 llevan los mensajes de la Fase 86 (`7b05efa`, `dc9a5e5`, `567bdc9`).

**Qué fallaba (simulado con los archivos publicados):** sin la etiqueta de `revision.js`, Config no pintaba las filas de *Configuración del hogar* y la franja no salía. Registrar gastos y guardar ingresos funcionaban igual, con las mismas escrituras.

**Arreglo:** `index.html` y bump a `organiza2-v2-56`. El bump hace falta: el teléfono que ya instaló `v2-55` guardó el `index.html` viejo, y sin versión nueva no lo vuelve a pedir.

**Validar en campo:** lo pendiente de la Fase 87, sobre `v2-56`.

---

## Fase 88 — Revisión de año validada en campo y *en promedio* en el texto (`v2-57`) (20 dic 2026)

**Origen:** capturas de Jaime de `v2-56` en iPhone, con los datos reales de SNBDPA. Base: `56a748c`.

**Confirmado en campo:**
- `v2-56` arregló Config: *Configuración del hogar* vuelve a salir con sus tres filas, y en diciembre no sale la de la revisión.
- Con `?revision` sale la franja y abren las cuatro pantallas. La cuenta cuadra con el *Total año* de Config: $162.465.816.
- *Planearon ahorrar $500.000* es correcto: el hogar no registró ahorro en 2026.

**Qué cambió;** bump a `organiza2-v2-57`. Solo texto, en la pantalla 2 (aprobado por Jaime, 20 dic):
- Con plan: *Planeado $580.000 al mes. Gastaron en promedio $926.065. $346.065 más de lo planeado.*
- Sin plan: *Gastaron en promedio $373.292 al mes. No lo habían planeado.* En Solo, *Gastaste* y *No lo habías planeado*.

**Por qué:** la línea sin plan no decía si era al mes o al año, y hay categorías sin gasto todos los meses. El cálculo no cambia: lo del año dividido entre los meses en que el hogar registró algo.

**Modo oscuro de iOS en Safari:** la app no tiene modo oscuro, pero el iPhone de Jaime oscurece la página en Safari (no la app instalada). Se lee bien. No se hace nada por ahora.

**Commits con mensaje corrido:** además de los tres anotados en la Fase 87, `f46ce1e` dice `v2-55` y es `v2-56`.

**Pendientes.**
- **En enero:** guardar la revisión de verdad, los dos juntos, y ver que la franja se quita en ambos teléfonos. Quitar después `?revision` de `js/revision.js`.
- **Validar en campo:** `v2-53` (Config viendo enero) y `v2-54` (insignias).
- **Paso 8 de DA-41.**

---

## Fase 89 — DA-41, paso 8: mensajes, borrar y avisos (`v2-58`) (20 dic 2026)

**Origen:** último paso de DA-41. Canario al arrancar: `organiza2-v2-57` en el repo y en la copia local (`6e56b1e`).

**Validado en campo (Jaime, 20 dic):**
- `v2-53`: Config viendo enero de 2027, con lo heredado.
- `v2-54`: insignias en Config, Semáforo y *Cómo vamos*. *Sin ver:* *Lo esencial*, en *Reconfigurar*.

**Hallazgos de Jaime en Config, confirmados en código:**
1. **La flecha de las categorías está al revés:** ▸ abierta, ▾ cerrada. `cfgCatToggle` gira la flecha al abrir, y la categoría empieza cerrada con la flecha sin girar. Entra en el paso 8, con una sola regla para toda la app: **▸ cerrada, ▾ abierta.**
2. **El total de cada categoría suma lo mensual con lo de una vez al año.** `renderConfigPresupuesto` suma el monto de todos los ítems, tengan mes fijo o no. **Decisión (Jaime, A, 20 dic):** *$320.000 al mes* y debajo *+ $7.800.000 una vez al año*; las categorías sin pagos anuales siguen con una sola cifra. Va después del paso 8, con mockup antes del código.

**Aprobado por Jaime (20 dic)** antes del código: lo que cambia a la vista, el antes y después de flechas y avisos (comparación R, `docs/mockups/paso8-antes-despues.png`) y los textos que D12 no cubría:

| Cuándo | Texto |
|---|---|
| *Cambiar nuestro reto* · *Actualizar nuestro hogar* | ✓ Reto guardado · ✓ Hogar actualizado |
| Falla borrar | No se pudo borrar. Revisa tu conexión e intenta de nuevo. |
| Fallan los gastos de un día que no es hoy | No pudimos traer los gastos de este día. Revisa tu conexión. |
| Falla crear el hogar · unirse | No se pudo crear el hogar. · No pudimos unirte al hogar. (+ Revisa tu conexión e intenta de nuevo.) |
| No se puede copiar el código | No se pudo copiar. El código es ABC123. |
| Falla entrar con Google | No se pudo entrar con Google. Intenta de nuevo. |

**Qué cambió;** bump a `organiza2-v2-58`:
- **Mensajes:** el toast solo confirma éxitos, con ✓. Lo que falta por llenar se dice bajo su campo; lo que falla, en un aviso encima del pie. No queda ningún `alert()`.
- **Nada se confirma sin guardarse:** presupuesto, reto, tipo de hogar, nombre y *Se ve bien 👍* esperan la respuesta de Firebase. Si falla, la ventana no se cierra y la copia en memoria no cambia.
- **Borrar:** sale la × de las filas. *Borrar gasto* y *Borrar ingreso* (solo en los adicionales) van en la ventana de edición, con *Deshacer* por 6 segundos. Cambiar de mes en *Cómo vamos* quita el *Deshacer*.
- **Avisos:** una sola clase, `.aviso`, con su familia o su tipo; las franjas son `.aviso.franja`. Salen `.offline-banner`, `.rec-pres`, `.banner-m2`, `.upd`, `.onb-valor`, `.onb-insight` y `.onb-inv`.
- **Flechas:** una sola clase, `.chevron`. El dibujo vive en el CSS; el JavaScript solo pone o quita `.cerrado`.
- *Tengo un ajuste* abre Config con *Presupuesto base* desplegado. *Ya eres parte del hogar «X»*.
- Salen los dos últimos tokens provisionales.

**Decidido al escribir el código:**
- **Sin conexión, Firebase no falla: se queda esperando.** Por eso los avisos no habrían salido nunca. `conLimite` (`utils.js`) falla de una vez si no hay conexión, o a los 15 segundos.
- **Abrir la app sin conexión** muestra *No pudimos abrir tu hogar* en la tarjeta del login. Antes quedaba la app vacía. Al volver la conexión reintenta sola.
- **Borrar sin conexión no se pone en la cola:** la fila seguiría a la vista con un mensaje de borrado. Registrar y editar sí siguen en la cola.
- **Crear hogar no tiene límite de tiempo:** reintentar una escritura que sí va a llegar crearía dos hogares.
- La pista de la nota en *Otros* queda en gris y pasa a error al intentar guardar.

**Evidencia (simulada, no de campo):**
- 132 comprobaciones a 390 × 780 y 330 × 600: cada error, cada reintento, *Deshacer*, sin conexión y la revisión de año. Ningún error de JavaScript.
- `v2-57` contra `v2-58`, en cuatro tipos de hogar: las mismas escrituras al registrar, editar, guardar ingresos, nombre, reto, tipo, *Reconfigurar* y el onboarding. En los textos de las pantallas solo cambian las × y las flechas.
- *Límites:* Chrome, no Safari; Service Worker apagado; datos inventados.

**Pendientes.**
- **Validar en campo:** borrar y deshacer un gasto y un ingreso extra; registrar sin monto; abrir la app en modo avión y volver; las flechas en Config y *Cómo vamos*; y *Lo esencial* (`v2-54`).
- **Las transiciones, las capas, la opacidad y `prefers-reduced-motion`** que la guía nombra: un paso propio, sin cambios a la vista (Jaime, 20 dic).
- **Siguiente:** el total de las categorías en Config (hallazgo 2), con mockup antes. Por definir ahí: los pagos bimestrales, trimestrales y semestrales, que la opción A no cubre.
- Después, la sesión de íconos propios y logo (Fase 78).

---

## Fase 90 — Config: cada categoría muestra lo del mes (`v2-59`) (20 dic 2026)

**Origen:** hallazgo 2 de la Fase 89. El total de cada categoría en Config sumaba el valor completo de todos sus ítems, también los de una vez al año: no cuadraba ni con el mes ni con el año (confirmado en código).

**Decisión (Jaime, 20 dic), con el mockup `docs/mockups/config-totales.html`:** se queda lo ratificado el 17 dic en DA-43, punto 7 (opción B del mockup): **cada categoría muestra lo que toca pagar en el mes que se está viendo**, y las filas suman exactamente el *Total mes*. **Reemplaza la opción A de la mañana del mismo día** (*$320.000 al mes* y debajo *+ $7.800.000 una vez al año*, Fase 89), que quedó descartada. Razón de Jaime: es más claro que cada mes muestre lo que le corresponde.

**Texto aprobado (Jaime, 20 dic):** una categoría sin nada que pagar este mes pero con pagos en otros meses dice ***Se paga en Abr y Sep***, nunca *$0* ni *Sin definir*. Con tres meses o más: *Se paga en Ene, Feb y Jun*.

**Qué cambió;** bump a `organiza2-v2-59`:
- `renderConfigPresupuesto` (`presupuesto.js`): la cifra de la categoría sale de `calcPresupuestoBase` del mes, como *Total mes*. Los pagos con frecuencia (bimestral, trimestral, semestral, anual sin mes) cuentan lo que se aparta cada mes, como en *Cómo vamos* (DA-8).
- Al abrir la categoría, cada ítem sigue con su valor completo y la insignia de su mes (DA-18).
- *Se paga en…* va en DM Sans (DM Mono solo para números). La cifra queda en una línea; a 330 px es el nombre de la categoría el que baja de renglón. De paso, *Sin definir* deja de partirse en dos líneas.
- El pie (*Total mes*, *Total año*) no cambia: el de DA-43 (*Primero ahorran*, *Gastos*) sigue esperando a DA-42.

**Evidencia (simulada, no de campo):**
- Diciembre, abril y septiembre, con y sin seguro de vida: las filas suman exactamente el *Total mes* en los seis casos. Sin seguro de vida, en diciembre: *Se paga en Abr y Sep*.
- Las 132 comprobaciones de la Fase 89 pasan con `v2-59`. Contra `v2-58`, las mismas escrituras en Firebase en cuatro tipos de hogar; en los textos de las pantallas solo cambia la cifra de *Seguros e Impuestos* en Config.
- *Límites:* Chrome, no Safari; datos inventados.

**Documentación:** el código de §7 de `arquitectura.md` (DA-8) estaba desactualizado: ponía la frecuencia antes del mes fijo, y desde la Fase 44 el mes fijo va primero (confirmado en código). Se copió el código vivo.

**Pendientes.**
- **Validado en campo (Jaime, 20 dic, `build 59`):** Config en diciembre en SNBDPA. Las siete categorías suman $14.188.818, igual al *Total mes (Dic)*. Seguros e Impuestos dice $320.000 (solo el Seguro Vehículo; SOAT, Impuestos Vehículo y Predial abiertos con su mes). El 818 sale de un ítem con frecuencia en Vivienda.
- **Validar en campo:** Config en un mes con SOAT o predial (abril, mayo o septiembre); y lo pendiente de la Fase 89.
- **Siguiente:** sesión de diseño de íconos propios y logo (Fase 78), después las transiciones, capas y opacidad de DA-41.

---

## Fase 91 — DA-42: ingresos por persona, pasos 1 a 5 (`v2-60` a `v2-63`) (20 y 21 dic 2026)

**Origen:** primer punto del orden pendiente (`producto.md` §10). Canario al arrancar: `organiza2-v2-59` en la copia local y en `d7cd8e9` (`sw.js` idéntico salvo fines de línea).

**Export de Firebase (20 dic, toda la base).** Vive en `Claude outputs/`, que `.gitignore` excluye; aquí solo etiquetas, estructura y conteos, sin montos. *Confirmado en datos:*
- SNBDPA (Familia, 2 miembros): *Ingreso principal*, *Segundo ingreso*, *Otros ingresos* en 0. PCW9BB (Familia, 2): *Ingreso principal* y *Otros* en 0; Luis sin ingreso y con 2 de los 3 gastos. GXNSCB (pareja por `meta/tipo`, 1 miembro): *Salario* en 0 y dos adicionales de junio con `extra` y `quien`. DTKRQH (prueba, pareja, 2): *Ingreso principal*, con `configuradoPor` = Anny. Los otros cinco de prueba, de una persona.
- Ningún hogar tiene *Ingreso [Nombre]*. `configuradoPor` es `{uid, nombre}`, no un uid. Ningún `miembros/{uid}/ingreso`.

**Decisiones de Jaime:**
- **Casos que D-I4 no resolvía (A, 20 dic):** (i) *Segundo ingreso* es del otro en cualquier hogar con dos miembros (SNBDPA → Anny); (ii) un adicional con `quien` es del miembro cuyo nombre coincide (GXNSCB → Xiomara); (iii) se mantiene `configuradoPor`, y *Reconfigurar* escribe el dueño de cada fijo antes de cambiarlo.
- **Pareja con un solo ingreso y dos que gastan (A, 20 dic):** con un solo ingreso fijo, *¿Quién pagó?* y *Lo de cada uno* no muestran *Esperado según ingresos* ni veredicto, solo cuánto registró cada uno: quien no tiene ingreso gasta plata del hogar y el veredicto le reprocharía gastar. Condición del paso de *¿Quién pagó?*. Abierto como *hipótesis*: parejas con dos ingresos que juntan todo.
- **Orden (A, 21 dic):** las escrituras y Config → Ingresos en un mismo paso. La pantalla vieja trabaja sobre posiciones de `D.income` y no vería los adicionales en su nodo.

**Desvío encontrado por Jaime y corregido (21 dic):** `v2-61` mostraba *JAIME · Ingreso principal* y *ANNY · Segundo ingreso*. El mockup aprobado (vocabulario, criterio 3) saca *Ingreso principal* de la app, justo para que un ingreso de la pareja no quede por encima del otro. Se tradujo al leer en `v2-62`. Lección: el mockup tenía las filas como *Ingreso fijo* y el código mostró la etiqueta guardada sin compararla.

**Qué cambió:**
- **`v2-60` (paso 2), sin cambios a la vista:** `ingresosDelMes` es la única lectura de ingresos (*Cómo vamos*, resumen, banner, Semáforo, Tendencia, Config) y escucha los adicionales del mes en `adicionales/{año}/{mes}`; desde `v2-61`, los del año.
- **Regla `adicionales`** publicada (paso 1): escriben miembros; mes 0–11; `label` de 1 a 60, `value` > 0, `por` y `en`; `duenio` opcional. Rules Playground: las seis pruebas como se esperaba; consola idéntica al archivo antes de publicar.
- **`v2-61` (pasos 3 y 4):** Config → Ingresos del mockup (D-I1, D-I2): fijos por persona, *Lo escribió Jaime · fecha* cuando lo cambió otro, *Adicionales* del año con su mes, *Fijos del hogar · Adicionales del mes · Total mes*. Modal de fijo (agregar, editar, borrar con *Deshacer*; *¿De quién?* al agregar y sin dueño) y de adicional (*¿De quién?*, *¿En qué mes llega?*). Los meses nuevos heredan solo fijos. Un adicional no crea el mes. Guardar un mes pasa sus filas no fijas al nodo en una sola escritura.
- **`v2-62`:** *Ingreso principal*, *Segundo ingreso* e *Ingreso [Nombre]* se leen y se guardan como *Ingreso fijo*. La revisión de enero dice *Tu ingreso fijo* e *Ingreso fijo de Jaime*.
- **`v2-63` (paso 5, D-I3):** onboarding *¿Con cuánto cuentan cada mes?* con *Tu ingreso fijo* y *El de Anny* / *El de tu pareja* / *El de quien organiza el hogar contigo*. *Reconfigurar* por dueño en vez de `setInc(0/1)`; varios fijos de una persona muestran la suma y no se editan ahí. En En pareja, el por asignar pasa a ser de quien se une (criterio 2); en Familia, Config pregunta *¿De quién es?*. Sale `buildIncomeFromPerfil` (DA-11).

**Textos aprobados por Jaime (21 dic), que no estaban en el mockup:** *Son varios ingresos: se cambian en Config.* (onboarding, con más de un fijo); en la revisión de enero, *Tu ingreso fijo* / *Ingreso fijo de [Nombre]*. **La ayuda de Familia del mockup** (*Cuando se una, le preguntamos si es suyo*) promete D-I8, que aún no existe.

**Evidencia (simulada, no de campo):**
- Los 9 hogares del export con sus 12 miembros, en diciembre, junio y noviembre, contra la versión anterior: *Cómo vamos* y Análisis idénticos; Config con el mismo total; las mismas escrituras al abrir; sin errores de JavaScript.
- 64 pruebas de escritura (fijos y adicionales, rastro, herencia de enero de 2027, GXNSCB al nodo nuevo sin duplicar, Solo, revisión de enero) y 34 del onboarding y *Reconfigurar*; todas las escrituras a `adicionales` cumplen la regla. 15 pruebas de la traducción.
- Pantallas miradas a 390 × 780 y 330 × 600.
- *Límites:* Chrome, no Safari; Service Worker apagado; Firebase simulado sobre el export.

**Límites conocidos:** cambiar el dueño de un fijo que ya lo tiene es borrarlo y agregarlo (DTKRQH, de prueba, quedó con Anny); guardar un adicional pide conexión; el mes de un adicional se elige dentro del año que se ve.

**Pendientes.**
- **Validar en campo:** Config → Ingresos en SNBDPA (*JAIME · Ingreso fijo*, *ANNY · Ingreso fijo*); un adicional que sume a *Total mes* y al Semáforo; *Lo escribió Jaime* en el teléfono de Anny; *Reconfigurar* con *El de Anny*; en enero, la revisión por persona.
- **Siguiente:** paso 6, *Unirse · 2 de 2* (D-I8); paso 7, *Tengo un ajuste* (D-I5). Después, *¿Quién pagó?* con los ingresos con dueño y la condición del ingreso único.

---

## Fase 92 — DA-42 completa: *Unirse · 2 de 2* y *Tengo un ajuste* (`v2-64`) (21 dic 2026)

**Origen:** los dos pasos que faltaban de DA-42 después de la Fase 91. Un solo bump para los dos.

**Paso 6, *Unirse · 2 de 2* (D-I8):**
- Si hay un ingreso por asignar (`duenio: "pareja"` en el mes más reciente con ingresos, sin `meta/pareja`), *Ya eres parte del hogar «X»* dice *Continuar →* y sigue la segunda pantalla. Si no, *Entrar →* como antes.
- **En pareja:** *¿Cuánto te entra cada mes?*, *[Nombre] escribió este valor como tu ingreso fijo. Si no es así, cámbialo.*, el valor puesto, *Bonos y primas los agregas en Config, en el mes que lleguen.*, *Así está, entrar →* y *Lo hago después*. Los dos botones lo dejan como suyo (criterio 2).
- **En Familia:** *¿Este ingreso es tuyo?*, con *Sí, es mío* / *No, es de otra persona* (*Tu ingreso lo agregas en Config*). *Entrar →* no se activa hasta contestar. *Sí* muestra su campo con *Si no es así, cámbialo.*; *No* y *Lo hago después* lo dejan por asignar.
- Reclamar escribe `meta/pareja` (`{uid, nombre}`), sin reescribir los meses. Solo si cambió el valor se escribe esa fila, con su dueño y sin *Lo escribió…*, en la misma escritura. Ya reclamado, no se vuelve a ofrecer.
- **Texto aprobado por Jaime (21 dic):** en Familia, ***[Nombre] escribió $X como el ingreso fijo de quien organiza el hogar.*** El mockup decía *…con él*: la app no sabe si quien lo escribió es hombre o mujer.

**Paso 7, *Tengo un ajuste* (D-I5):** abre Config con *Ingresos* y *Presupuesto base* abiertos, *Mi hogar* y *Configuración del hogar* plegados, y la fila del ingreso propio marcada (G3: fondo `--color-marca-suave` y acento a la izquierda). Sin toast. La marca dura hasta salir de Config.

**Evidencia (simulada, no de campo):** 36 pruebas de unirse (pareja corrigiendo el valor y con *Lo hago después*; Familia con *No* y con *Sí*; un hogar sin nada por asignar; uno ya reclamado), 7 de *Tengo un ajuste* con Anny en SNBDPA; las 34 del onboarding y las 64 de escritura de la Fase 91, de nuevo, sin fallas. Pantallas miradas a 330 × 600. *Límites:* Chrome, no Safari; Firebase simulado sobre el export.

**Pendientes.**
- **Validar en campo:** lo de la Fase 91, y *Tengo un ajuste* desde el banner de Anny. *Unirse · 2 de 2* solo se ve con un hogar nuevo y alguien que se una: se valida con un hogar de prueba.
- **Siguiente (`producto.md` §10):** conectar *¿Quién pagó?* con los ingresos con dueño, con la condición del ingreso único (Fase 91) → DA-43 → DA-44 → retiro del código heredado → íconos y logo → transiciones de DA-41.

---

## Fase 93 — *¿Quién pagó?* con los ingresos con dueño (`v2-65`) (21 dic 2026)

**Origen:** primer punto del orden pendiente (`producto.md` §10). Canario al arrancar: `organiza2-v2-64` en la copia local y en `99416b9`.

**Hallazgos:**
- *Confirmado en código:* `who` es quien tenía la sesión abierta. La vista mide quién anotó, no quién pagó.
- *Confirmado en código y en simulación:* el veredicto anterior dependía del orden. Con dos personas solo salía si quien iba por encima aparecía de segundo en el mes; conectar los ingresos sin más habría dejado junio de SNBDPA con esperado y sin veredicto.
- *Confirmado en datos (export del 20 dic):* seis de los ocho meses con gastos de SNBDPA no tienen nodo en `pl`, y solo en junio anotaron los dos.
- *Confirmado en código, sin tocar:* en un mes sin nodo, Semáforo usa los ingresos fijos del mes que se ve en *Cómo vamos* y Tendencia los cuenta en 0. *¿Quién pagó?* hereda, como *Cómo vamos*.

**Decisiones de Jaime (A en todo, 21 dic):** (1) solo los fijos del mes, sin adicionales; (2) con un ingreso por asignar o sin dueño, sin esperado; (3) los meses anteriores se traducen al leer o heredan; (4) se compara solo si quienes anotaron son los mismos que tienen ingreso fijo, y son dos o más; (5) veredicto en porcentajes, sin pesos. El razonamiento está en DA-42.

**Mockup aprobado:** `docs/mockups/quien-pago.html`, con dos ajustes más: el color fijo por persona, en el orden de Config, y el nombre como en Config (*Anny*, no *ANNY*).

**Textos aprobados (Jaime, 21 dic):**
- *Este mes van parejos con lo que le entra a cada uno.*
- *Este mes [Nombre] anotó el X% de los gastos. Según lo que le entra a cada uno, sería el Y%.*
- *Cuenta lo que cada uno anotó en Hoy.*

**Qué cambió:** `parteSegunIngresos` e `incomeDeMes` en `finanzas.js`; `renderQuienPago` agrupa por uid y no por el texto del nombre; el aviso usa `.aviso` y salen las clases `.who-veredicto`. Se mantiene el margen de 5 puntos. Si no se pueden leer los ingresos, salen las barras sin lo esperado. Si se cambia de mes mientras carga, la lectura vieja ya no pinta encima.

**Evidencia (simulada, no de campo):** 409 comprobaciones sin fallas, con la app completa.
- Los 9 hogares del export con sus 12 miembros, nueve meses hacia atrás desde diciembre, contra `v2-64`: Semáforo, Tendencia y Hormiga idénticos, y las mismas escrituras. En *¿Quién pagó?* cambia el texto de junio de SNBDPA (sale lo esperado) y el nombre en GXNSCB.
- 23 casos inventados a 390 × 780 y 330 × 600, más el color fijo, la lectura de ingresos que falla y el cambio rápido de mes.
- *Límites:* Chrome, no Safari; Service Worker apagado; Firebase simulado sobre el export.

**Abierto, como *hipótesis*:** parejas con dos ingresos que juntan todo. El texto en porcentajes lo suaviza, no lo resuelve.

**Pendientes.**
- **Validar en campo:** Análisis → *¿Quién pagó?* en SNBDPA: junio con lo esperado, y julio a diciembre solo con las barras.
- **Siguiente (`producto.md` §10):** DA-43 (cuenta del mes, Asesoría por reto y pie de Config) → DA-44 → retiro del código heredado → íconos y logo → transiciones de DA-41.

---

## Fase 94 — DA-43, paso 1: Semáforo y Tendencia heredan (`v2-66`) (21 dic 2026)

**Origen:** primer punto del orden pendiente (`producto.md` §10) y el hallazgo que la Fase 93 dejó sin tocar. Canario al arrancar: `organiza2-v2-65` en la copia local y en `6b5c8dd`.

**Hallazgos:**
- *Confirmado en código:* en un mes sin nodo, Semáforo tomaba del mes abierto en *Cómo vamos* los ingresos y también el presupuesto. Heredar solo los ingresos habría mezclado dos meses.
- *Confirmado en datos (export del 20 dic):* el reto de SNBDPA es *justo*, y su bloque, *Cierre del mes*, es el único cuya regla está por definir.
- *Confirmado en simulación:* con la fórmula de D-A3, la cifra grande de SNBDPA sube en todos los meses con presupuesto y la barra casi no cambia. Lo que no se anota se ve como disponible: es el riesgo aceptado en DA-43.
- *Confirmado en código, sin tocar:* `recalc` y `renderResumen` calculan la cifra grande por separado, y `recalc` sin el filtro del perfil. Se unifican en el paso de *Cómo vamos*.

**Decisiones de Jaime (A en todo, 21 dic):** los cuatro puntos y los siete pasos están en DA-43, *Construcción*.

**Qué cambió (`analisis.js`):** Semáforo usa `presupuestoHeredado` y Tendencia `incomeDeMes` en los meses sin nodo. Si se cambia de mes mientras carga, la lectura vieja ya no pinta encima.

**A la vista en SNBDPA:** Tendencia muestra la barra de ingresos también de julio a noviembre. Semáforo solo cambia de mayo hacia atrás, antes del primer presupuesto: ingresos en $0 y *Sin definir*, como *Cómo vamos*.

**Evidencia (simulada, no de campo):** 900 comprobaciones sin fallas: los 9 hogares, de abril de 2026 a enero de 2027, con *Cómo vamos* abierto en junio y en diciembre. Hormiga y *¿Quién pagó?* idénticos a `v2-65`; Semáforo igual en los meses con nodo, y en todos da lo mismo que con ese mes abierto en *Cómo vamos*. Ninguna escritura. Cambio rápido de mes, sin mezcla.
- *Límites:* se corrieron las funciones reales sin la app completa; Tendencia mirada en Chrome, no en Safari; Firebase simulado sobre el export.

**Límite conocido:** más lecturas en los meses sin nodo (hasta 13 por mes en Tendencia). Si Análisis se siente lento en campo, se lee el año una sola vez.

**Pendientes.**
- **Validar en campo:** Análisis → Tendencia y Semáforo en SNBDPA, y cuánto tarda en cargar.
- **Siguiente:** DA-43, paso 2: la cuenta del mes en el resumen y el banner, y el pie de Config.

---

## Fase 95 — DA-43, paso 2: la cuenta del mes y el pie de Config (`v2-67`) (21 dic 2026)

**Origen:** segundo paso de DA-43. Canario al arrancar: `organiza2-v2-66` en `06e4ed8`.

**Hallazgo (*confirmado en código*):** la revisión de año ya pintaba la misma cuenta con su propia función. Queda una sola, `filasCuenta`.

**Qué cambió:**
- **Resumen del onboarding y banner del segundo miembro:** *Ingresan · Primero ahorran · Para gastar · Se van · Les queda*, en lugar de las tres cifras y de la barra de % comprometido. *Se van* ya no incluye el ahorro; *Les queda* da lo mismo que antes. Bajo *Ingresan*, de quién es cada ingreso, si hay más de uno.
- **Config → Presupuesto base:** *Ahorro* es la primera categoría, y el pie separa *Primero ahorran* y *Gastos*, con columnas del mes y del año. *Gastos* da lo mismo que *Se van*.
- **Presupuesto sin ingresos:** el banner muestra solo *Primero ahorran* y *Se van*, sin restas ni total (DA-43, *Construcción*, ii). El resumen sigue diciendo que se saltaron los números.
- Salen las clases `.onb-res-row`, `.onb-res-card`, `.onb-rl`, `.onb-rv`, `.onb-bar-*`, `.onb-comprometido`, `.m2-row`, `.m2-card`, `.m2-k`, `.m2-v` y `.cfg-bud-footer-row`.

**Evidencia (simulada, no de campo):** 371 comprobaciones sin fallas, con la app completa: los 9 hogares con sus 12 miembros, en junio, noviembre y diciembre, contra `v2-66`. Ahorro + gastos dan el *Se van* y los totales de antes; *Cómo vamos*, Análisis, Config → Ingresos, las cifras de cada categoría y las escrituras, idénticos; la cuenta de la revisión de año, igual. Casos inventados: adicional del mes, sin ingresos, un solo ingreso con total negativo, Solo e ingreso por asignar. Pantallas miradas a 390 × 780 y 330 × 600.
- *Límites:* Chrome, no Safari; Service Worker apagado; Firebase simulado sobre el export.

**Abierto:** el diagnóstico *Los gastos planeados superan los ingresos* también sale cuando lo que hace pasarse es el ahorro, y ahora la cuenta los muestra aparte. Texto por decidir.

**Pendientes.**
- **Validar en campo:** Config → Presupuesto base y el resumen de *Reconfigurar* en SNBDPA. El banner no sale ahí: Anny ya aceptó.
- **Siguiente:** DA-43, paso 3: la cifra grande y la barra de *Cómo vamos*, con *La cuenta del mes* plegada, y las cuatro tarjetas de Semáforo.

---

## Fase 96 — Ajuste de campo de la cuenta del mes y del pie de Config (`v2-68`) (21 dic 2026)

**Origen:** Jaime miró `v2-67` (`32f8a8f`). *Confirmado en campo:* el ingreso de cada persona quedaba a la izquierda, fuera de la columna de las cifras, y el pie de Config no se entendía. El pie no había pasado por mockup: es la Regla de Mockup la que lo habría detectado antes.

**Decisiones (Jaime, 21 dic, sobre capturas de la app con las opciones A y B):**
- Cada ingreso, en su propia fila bajo *Ingresan*, chica y con sangría, con la cifra a la derecha.
- Pie de Config, opción A: *Lo que planearon para diciembre* y *Para todo 2026*, cada uno con *Ahorro* y *Gastos*. Descartada la B, la cuenta completa: repite la que tendrá *Cómo vamos*.
- Diagnóstico del resumen cuando lo que hace pasarse es el ahorro: *Con ese ahorro no les alcanza para lo que planearon.* (Solo: *no te alcanza para lo que planeaste*). Si los gastos solos ya se pasan, sigue *Los gastos planeados superan los ingresos.* Cierra lo abierto en la Fase 95.

**Evidencia (simulada, no de campo):** 371 comprobaciones sin fallas contra `v2-67`, con la app completa y los 9 hogares: las mismas cifras en otra forma, y el resto de pantallas y las escrituras, idénticos. Los dos diagnósticos, probados. Miradas a 390 y a 330 px, en Chrome.

**Pendientes.**
- **Validar en campo:** el pie de Config y el resumen de *Reconfigurar* en SNBDPA.
- **Siguiente:** DA-43, paso 3 (`v2-69`): *Cómo vamos* y las cuatro tarjetas de Semáforo, estas con mockup antes del código.

---

## Fase 97 — DA-43, paso 3: la cifra grande de Cómo vamos y Semáforo (`v2-69`) (21 dic 2026)

**Origen:** tercer paso de DA-43. Canario al arrancar: `organiza2-v2-68` en `0ed8106`.

**Decisión (Jaime, A, 21 dic, sobre capturas de la app con los datos de SNBDPA):** *Cómo vamos* con la cifra nueva, y Semáforo con cuatro tarjetas que explican su resultado: *Ingresan · Primero ahorran · Gastado · Disponible*. Descartada la cuenta completa en Semáforo: repite la de *Cómo vamos* y baja las categorías.

**Qué cambió:**
- **Cifra grande:** lo que entra − el ahorro planeado − lo gastado sin Ahorro. Sin ingresos, lo planeado sin ahorro − lo gastado.
- **Barra:** contra lo planeado sin ahorro, y lo dice (*de $X planeado*). Sin presupuesto, contra lo que entra.
- **Más del mes → La cuenta del mes,** plegada; termina en la cifra grande. En el mes en curso, *Se van hasta hoy*. No sale sin ingresos. Queda abierta mientras se registra o se cambia de mes.
- **Semáforo:** las cuatro tarjetas; lo planeado pasa al título de *Por categoría*. El detalle por categoría no cambia.
- **Una sola función,** `disponibleDelMes`, para las dos pantallas. `recalc` deja de calcular la cifra por su cuenta y sin el filtro del perfil (hallazgo de la Fase 94).

**Riesgo aceptado, a mirar en campo:** lo que falta por anotar se ve como disponible, aunque ya esté pagado. En SNBDPA, en el export del 20 dic, Vivienda no tiene gastos anotados en diciembre.

**Evidencia (simulada, no de campo):** 1.177 comprobaciones sin fallas, con la app completa: los 9 hogares con sus 12 miembros, seis meses cada uno, contra `v2-68`. La cifra de *Cómo vamos*, la última línea de la cuenta y el *Disponible* de Semáforo dan lo mismo, abierto desde ese mes o desde otro. Tarjetas de categoría, ahorro, Tendencia, Hormiga, *¿Quién pagó?*, Config, resumen y escrituras, idénticos. Casos inventados: sin ingresos, sin presupuesto, en rojo, Solo y un gasto nuevo con la cuenta abierta.
- *Límites:* Chrome, no Safari; Service Worker apagado; Firebase simulado sobre el export.

**Hallazgo sin tocar (*confirmado en simulación*):** a 330 px, las tarjetas de Semáforo se salen 2 px con ingresos de ocho cifras. Ya pasaba en `v2-68`; a 375 px no pasa.

**Pendientes.**
- **Validar en campo:** la cifra grande en SNBDPA y si *La cuenta del mes* la explica.
- **Siguiente:** DA-43, paso 4: *En qué se va*, *Lo de cada uno* y el reto que abre su bloque.

---

## Fase 98 — Config: el ahorro en su propia sección y resúmenes iguales (`v2-70`) (21 dic 2026)

**Origen:** Jaime, con dos capturas del iPhone en `v2-69` (`245f1cf`). *Confirmado en campo:* el resumen de Presupuesto base no tiene el estilo ni el color del de Ingresos.

**Hallazgos (*confirmado en código y en la guía*):**
- Los dos usan `.cuenta`. El verde es de la fila del total, y Presupuesto base no tenía total (DA-43, punto 7).
- La guía no describía ese pie, ni qué hacer cuando un resumen no tiene total, y seguía describiendo la tarjeta *Presupuesto* de Semáforo, retirada en la Fase 97.

**Cómo se llegó a la solución:** el asistente propuso un *Total mes* que sumaba *Ahorro* y *Gastos*. Jaime preguntó si el ahorro no iba aparte: la documentación le dio la razón (Fase 72: no se suma con los gastos). La sección propia en Config, preguntada en la Fase 69, no había quedado ni aprobada ni descartada.

**Decisiones (Jaime, 21 dic, sobre capturas de la app):**
- Config: *Ingresos* · *Ahorro* · *Presupuesto de gastos* (antes *Presupuesto base*). Descartado dejar el ahorro en la lista sin total.
- Las tres secciones cierran con dos cuadros, el mes y el año, con su total en verde. Ingresos gana el del año.
- La guía describe todos los resúmenes de cifras: cinco reglas y una tabla (6.7).

**Cómo se calcula el año de los ingresos:** lo fijo de hoy × 12 más los adicionales, cada uno una vez. Es la regla del año del presupuesto, y así se pueden comparar. No es la suma de lo que entró cada mes.

**Evidencia (simulada, no de campo):** 366 comprobaciones sin fallas contra `v2-69`, con la app completa y los 9 hogares: las cifras que ya salían, iguales; el total de gastos es la suma de la lista de categorías; la sección Ahorro no sale sin presupuesto; el resto de pantallas y las escrituras, idénticos. Editar el ahorro escribe en el mismo lugar que antes. Con dos primas inventadas, a 330 px, cabe. En Chrome.

**Abierto:** una barra de % para ajustar el ahorro al editarlo, pedida por Jaime. Adelanta la meta sugerida de DA-43 (D-A6); va con mockup, en `v2-71`.

**Pendientes.**
- **Validar en campo:** las tres secciones de Config en SNBDPA.
- **Siguiente:** la barra del ahorro; después, DA-43, paso 4: *En qué se va*, *Lo de cada uno* y el reto que abre su bloque.

---

## Fase 99 — La barra del ahorro y la meta sugerida (`v2-71`) (21 dic 2026)

**Origen:** Jaime pidió una barra de % al editar el ahorro. Adelanta la meta sugerida de DA-43 (punto 4). Canario al arrancar: `organiza2-v2-70` en `7afedc5`.

**Decisiones (Jaime, A, 21 dic, con mockup sobre la app):**
- Barra de 0 a 30 % de los ingresos fijos, con marcas en 10 y 20. No empieza en 10: SNBDPA está por debajo, y la app no obliga a un mínimo.
- El fondo para imprevistos, en meses y con la misma barra: *Fondo para imprevistos: con $X al mes completan un mes de lo esencial en N meses.* Descartada una segunda barra: dos porcentajes por decidir en una pantalla.
- Referencias consultadas: de 3 a 6 meses de lo esencial (Portafolio); 5 % del sueldo para empezar, sin que sea obligatorio (Bancolombia); al menos 10 % del ingreso (Valora Analitik). No es asesoría financiera.

**Qué cambió:**
- **Config → Editar ahorro y pantalla del ahorro del onboarding:** la misma barra, junto a la caja del monto. El % cuenta también lo que ya va a *Fondo Emergencia*; la barra mueve *Ahorro Programado*.
- **Sin ahorro,** abre en la meta. *Listo* o *Continuar* la guardan; ✕ y *Saltar por ahora*, no. En *Reconfigurar* no se propone.
- **La meta** es el 10 % de los fijos, sin pasar de la mitad de lo que queda después de lo esencial y lo de cada mes. Si no queda nada, no hay sugerencia.

**Error de antes, corregido (*confirmado en simulación* en `v2-70`):** Config mostraba siempre el máximo del año de cada ítem (DA-18). Bajar un monto se guardaba, pero la pantalla seguía mostrando el anterior; subirlo se veía solo al volver a entrar. Ahora manda el mes abierto. Ninguna cifra de los 9 hogares cambia.

**Evidencia (simulada, no de campo):** 456 comprobaciones contra `v2-70` con los 9 hogares, y 27 propias de la barra, sin fallas: arrastre y teclado reales, monto escrito, con fondo, trimestral, sin ingresos, sin ahorro, sin que alcance, Solo, hogar nuevo, *Saltar* y 330 px. Abrir, y *Listo* sin tocar nada, no escriben; *Reconfigurar* sin tocar escribe lo mismo que antes.
- *Límites:* Chrome, no Safari; la barra tiene estilos propios para Safari que solo se confirman en el iPhone.

**Hallazgos sin tocar:**
- *Confirmado en código:* las cajas de monto leen el punto como decimal: escribir *500.000* guarda 500. Candidato propio: una sola función para leer montos.
- *Lo esencial* (Vivienda, Alimentación) deja fuera Transporte, que Bancolombia sí cuenta. La meta del fondo queda más baja que la de esa fuente.

**Pendientes.**
- **Validar en campo:** arrastrar la barra en el iPhone, en Config; bajar un monto y ver que cambia.
- **Siguiente:** DA-43, paso 4 (`v2-72`): *En qué se va*, *Lo de cada uno* y el reto que abre su bloque.

---

## Fase 100 — Montos con punto de miles y Análisis más rápido (`v2-72`) (21 dic 2026)

**Origen:** Jaime. El error de los montos quedó anotado en la Fase 99; la demora de Análisis, *confirmada en campo* por él, en la Fase 94. Canario al arrancar: `organiza2-v2-71` en `e214683`. Dos arreglos en una versión, en archivos distintos y con un commit cada uno.

**Montos:**
- *Confirmado en código:* ocho lugares leían el punto como decimal. En Hoy, también la coma: *500,000* se guardaba como 500. La revisión de año era la única que lo hacía bien.
- **Qué cambió:** una sola función, `leerMonto`, en Hoy, editar gasto, onboarding, Config, ingresos, quien se une y revisión de año. Punto y coma separan miles; solo son decimales con una o dos cifras al final, y se redondean.
- *Confirmado en datos (export del 20 dic):* ningún monto guardado tiene decimales. SNBDPA tiene cinco gastos del 14 de mayo por menos de 1.000 pesos, y es *hipótesis* que vienen de este error. No se tocaron.

**Análisis:**
- *Confirmado en código:* las pestañas cargaban una después de otra, y los meses sin presupuesto se buscaban uno por uno. La Fase 94 sumó lecturas.
- **Qué cambió:** las cuatro pestañas cargan a la vez, con un lector que no repite lecturas y pide el presupuesto por año entero.
- **Medido en simulación, con 150 ms por lectura:** en diciembre, de 40 lecturas a 8, y la última pestaña de 1,4 s a 0,2 s; en agosto, de 69 a 9, y de 2,5 s a 0,3 s. En el iPhone el tiempo real depende de la red.

**Evidencia (simulada, no de campo):** 596 comprobaciones sin fallas contra `v2-71`: las cuatro pestañas idénticas en los 9 hogares, 16 meses cada uno; montos con punto, coma y sin nada en Hoy, Config, ingresos, onboarding y revisión de año. Cambio rápido de mes, sin mezcla. Las 27 de la barra del ahorro siguen pasando. Las reglas de Firebase ya permiten leer el año entero.

**Pendientes.**
- **Validar en campo:** registrar un gasto con punto o coma en Hoy, y cuánto tarda Análisis.
- **Revisar (Jaime):** los cinco gastos del 14 de mayo.
- **Siguiente:** DA-43, paso 4 (`v2-73`): *En qué se va*, *Lo de cada uno* y el reto que abre su bloque.

---

## Fase 101 — El ahorro, justo después de los ingresos en el onboarding (`v2-73`) (21 dic 2026)

**Origen:** Jaime: la pantalla antes del presupuesto debía ser el ahorro, y el texto dice *Primero, lo de ustedes*. Canario al arrancar: `organiza2-v2-72` en `01088c8`.

**Qué decía la documentación:** DA-39 (16 dic) ponía el ahorro antes de *Lo que se puede ajustar*, no antes de todo. Desde entonces la cuenta del mes y Config pasaron a *Ingresos · Ahorro · Gastos* (DA-43): el onboarding era lo único en otro orden.

**Decisión (Jaime, 21 dic, sobre capturas de la app):** Ingresos → Ahorro → el presupuesto (Lo esencial, ¿Qué más pagan?, Lo que se puede ajustar) → Resumen. También en *Reconfigurar*. Descartado dejar el orden y cambiar el título.

**Qué cambió:**
- El orden y la barra *n de 5*. Mientras no haya gastos escritos, la pantalla del ahorro no dice cuánto queda ni lo del fondo.
- **Resumen:** si el ahorro es lo que hace pasarse, botón *Ajustar el ahorro*: vuelve a la barra, que ya conoce los gastos, y regresa al resumen. Una sugerencia que nadie tocó se recalcula a lo que alcanza; un monto escrito no cambia.

**Evidencia (simulada, no de campo):** 46 comprobaciones sin fallas contra `v2-72`: con los mismos montos, el mismo resumen y las mismas escrituras en En pareja, Familia y Solo; *Reconfigurar* sin tocar nada escribe lo mismo en los 9 hogares; no alcanza, *Saltar*, sin ingresos y 330 px. En Chrome.

**Pendientes.**
- **Validar en campo:** el recorrido con un hogar nuevo, o *Reconfigurar* y *Cancelar* en SNBDPA.
- **Siguiente:** DA-43, paso 4 (`v2-74`): *En qué se va*, *Lo de cada uno* y el reto que abre su bloque.

---

## Fase 102 — Arreglo: Tendencia, Hormiga y ¿Quién pagó? no cargaban (`v2-74`) (21 dic 2026)

**Origen:** Jaime, *confirmado en campo* en el iPhone con cuatro capturas: Semáforo se ve bien; Tendencia sale en cero, y Hormiga y ¿Quién pagó? dicen *Sin datos disponibles*. Canario al arrancar: `organiza2-v2-73` en `cf4ecf4`.

**Causa, confirmada en código:** la Fase 100 hizo que las cuatro vistas de Análisis recibieran un lector compartido. `renderAnalisis` se lo pasa, pero `goAn` (`ui.js`), que corre al tocar una pestaña, las llama sin él. La vista fallaba y borraba lo que ya había cargado bien. Semáforo solo se salva en el mes abierto, que no lee nada; en otro mes también fallaba. Era solo lectura: no se perdió ni cambió ningún dato.

**Por qué no se vio antes:** las pruebas de la Fase 100 comparaban lo que carga al entrar a Análisis, sin tocar las pestañas. La frase *las cuatro pestañas idénticas* de esa fase solo vale para esa carga.

**Qué cambió:** cada vista crea su lector si no recibe uno. Una línea por vista en `js/analisis.js`.

**Evidencia (simulada, no de campo):** 144 comprobaciones tocando cada pestaña, en los 9 hogares, con el mes abierto y tres anteriores: idénticas a `7b23e53`, el último commit con las pestañas buenas. Con `v2-73` el error se reproduce. En Chrome.

**Pendientes.**
- **Validar en campo:** tocar las cuatro pestañas en el iPhone, en diciembre y en un mes anterior.
- **Regla para las pruebas:** recorrer las pantallas tocándolas, no llamando a la función que las pinta.
- **Siguiente:** la tarjeta del reto en *Cómo vamos* (DA-43, paso 4) pasa a `v2-75`; en diseño.

---

## Fase 103 — DA-46: el reto es la pantalla *Cómo vamos* (`v2-75`) (21 dic 2026)

**Origen:** Jaime, al ver el mockup de los bloques de DA-43: el reto debe ir primero, hay métricas repetidas, lo demás ya está en Semáforo y, sobre todo, si lo que se muestra ayuda de verdad a superar cada reto. Canario al arrancar: `organiza2-v2-74` en `6ac7aa2`.

**Validación en campo (Jaime, 21 dic):** probó cada versión en su iPhone al subirla y todo funciona y se ve bien. Con eso quedan **confirmadas en campo** las pendientes de `v2-58` a `v2-73`, y las pestañas de Análisis de `v2-74`. Siguen pendientes las que dependen de una fecha o de otra persona: guardar la revisión en enero, Config en un mes con SOAT o predial, y el recorrido de quien se une (*Unirse · 2 de 2* y el código malo).

**Decisión:** DA-46, con su razonamiento, y el color, variante C. Se descartaron los bloques *En qué se va*, *Lo de cada uno* y *Cierre del mes*, que se construyeron como borrador y nunca se subieron.

**Lo que mostraron los datos de SNBDPA (export del 20 dic):**
- Mercado y salidas alcanzó en 1 de los últimos 6 meses. Alimentación va 6 seguidos por encima: apunta a un presupuesto corto, no a un mal mes.
- En noviembre quedó anotado el 18 % de lo que entró, y cuatro categorías con presupuesto no tienen ningún gasto. *Hipótesis:* se pagaron y no se anotaron.
- Los gastos hormiga son cerca del 2 % de lo anotado.

**Qué cambió:** `js/reto.js`, nuevo; `renderResumen` queda en la línea del mes y la tarjeta. `totalesDiarios` y `categoriasDelMes` salen de Semáforo para compartirlas. Se retiraron `toggleResCat`, `--texto-cifra` y los estilos de la pantalla anterior.

**Evidencia (simulada, no de campo):**
- 667 comprobaciones de la tarjeta: los 9 hogares con cada reto y sin reto, en meses cerrados, el actual y uno futuro, a 330 px, y los botones tocándolos. 12 marcaban una escritura al abrir un mes viejo en dos hogares: es la migración de datos que ya existía, y `v2-74` escribe lo mismo.
- 108 comparaciones contra `v2-74` en los 9 hogares, tocando las pestañas: Análisis, Config y Hoy idénticos, y las mismas escrituras.
- *Límites:* Chrome, no Safari. La lectura en Firebase real de `meta/retoHablado` solo se confirma en campo.

**Notificaciones y Planeador (búsqueda del 21 dic, *hipótesis* hasta probarlo en el iPhone):** desde iOS 16.4 una app web en la pantalla de inicio recibe avisos sin cuenta de Apple Developer. Hace falta un servidor que los envíe. Si se confirma, hay que ajustar DA-30.

**Pendientes.**
- **Validar en campo:** la tarjeta con *Siempre llegamos muy justos*, que el monto de la semana baje al anotar un gasto, y *Ver Semáforo*. Con otro reto, *Ya lo separamos* y *Ya lo hablamos*.
- **Siguiente, para enero:** las deudas (DA-44); luego la revisión de año con ahorro, deudas y el reto del año.

---

## Fase 104 — Las deudas (`v2-76`) (21 dic 2026)

**Origen:** DA-44, ratificada el 17 dic. Jaime aprobó hoy el lugar en el onboarding sobre capturas de la app, y confirmó `v2-75` en campo. Canario al arrancar: `organiza2-v2-75` en `b6ac7d8`.

**Qué cambió:**
- Categoría opcional *Deudas*, como Mascotas: `defD`, `DAILY_ITEMS`, `migrateCategories` y el flag `tieneDeudas` juntos (DA-10). Va en *¿Qué más pagan cada mes?*, en *Actualizar nuestro hogar*, en Config, en Hoy y en Análisis cuando está prendida.
- El aviso de las cuotas, en el resumen, el banner del segundo miembro y la tarjeta de los retos *justo* y *sobregasto*.
- Subtítulo del reto *justo*: *Falta plata o las cuotas no dejan respirar*.

**Lo que se escribe en Firebase al abrir:** cada mes guardado que se abre gana *Deudas* en cero, igual que pasó con Mascotas (DA-31). No se ve hasta prenderla. Comprobado en 9 meses de los 9 hogares: ningún monto ni ingreso cambia.

**Evidencia (simulada, no de campo):** 120 comprobaciones contra `v2-75`. Con *Deudas* apagada, las pantallas de los 9 hogares son idénticas y, aparte de la categoría en cero, se escribe lo mismo. Prendida, con cuotas de 29, 32 y 45 %, a 330 px: aviso, guardado, Semáforo, Hoy, precarga de *Reconfigurar* y apagarla sin perder el monto.

**Corrección al entorno de pruebas:** el Firebase simulado avisaba a todos los oyentes en cada escritura, y hacía parecer que *Reconfigurar* no guardaba. Ahora avisa solo a los de la ruta que cambió, como el real. No era un error de la app.

**Pendientes.**
- **Validar en campo:** prender *Deudas* en *Actualizar nuestro hogar*, ponerle un monto en Config y ver el aviso si pasa de 30 %.
- **Siguiente (`v2-77`):** la revisión de año con el ahorro en segundo lugar, las deudas y el reto del año.

---

## Fase 105 — La revisión de 2027 y el reto del año (`v2-77`) (21 dic 2026)

**Origen:** Jaime: para enero, hacer el presupuesto del año con su ahorro y sus deudas, y tomar un reto para cumplirlo. Pantallas aprobadas sobre capturas de la app. Canario al arrancar: `organiza2-v2-76` en `ab5c91e`.

**Qué cambió:**
- **La revisión** pasa a ingresos → ahorro → gastos → una vez al año → el reto. El ahorro usa la misma barra de Config. Los gastos cierran con *Deudas*, si no estaba en la lista, y la cuenta del mes con el aviso de las cuotas.
- **El reto del año,** con la meta de cada uno y una sugerencia: *invisible*, si en los últimos seis meses cerrados se anotó menos del 70 % de lo que entró.
- **Cómo vamos** muestra los 12 meses del año cuando el hogar ya hizo la revisión.
- `_totalesPresupuesto` y la barra aceptan otro mes: la revisión mira enero, no el mes abierto. Las metas de los retos quedan en `RETOS`.

**Evidencia (simulada, no de campo):**
- 153 comprobaciones contra `v2-76`: sin tocar nada, enero se guarda idéntico en todos los hogares con invitación; el recorrido completo en SNBDPA con ahorro, cuotas y otro reto; *← Volver* conserva lo escrito y cancelar no escribe. A 330 px.
- 45 con el reloj en enero y abril de 2027: los 12 meses en los cinco retos, un mes futuro, diciembre de 2026 y un hogar que no hizo la revisión, que sigue con seis meses.

**Pendientes.**
- **Validar en campo:** el recorrido con `?revision`, sin tocar *Empezar 2027*. Guardar, en enero y juntos; después, quitar `?revision`.
- **Siguiente:** el Planeador, para el año escolar (`docs/propuestas/planeador.md`).

---

## Fase 106 — Cierre de Finanzas para enero y arranque del Planeador (21 dic 2026)

**Origen:** Jaime pidió el roadmap, separar el Planeador de la app nativa y dejar la documentación lista para una sesión nueva. Solo documentación: el código sigue en `organiza2-v2-77` (`6c76220`).

**Decisión (DA-47):** el Planeador va primero en la app web, sin cuenta de Apple. La app nativa queda aparte y después.

**Documentos que se contradecían, corregidos:** README y `contexto_maestro.md` seguían frenando el Planeador hasta cumplir el piloto, y el skill decía que el piloto lo habilita. Desde diciembre eso no manda (`producto.md` §9). `propuestas/planeador.md` abre ahora con lo que cambió desde agosto.

**Para arrancar la próxima sesión, el Planeador:**
1. Canario: `organiza2-v2-77`.
2. Leer `docs/propuestas/planeador.md`, primero el recuadro de estado y las secciones 5 y 6; luego DA-47, DA-46 y DA-14, y el mockup `docs/mockups/planeador.html`.
3. Preguntar a Jaime qué dijo Anny al ver el mockup y qué día empieza el colegio.
4. Partir de las cinco recomendaciones que Jaime acogió, al inicio de `propuestas/planeador.md`. La prueba con Anny usa `docs/mockups/planeador-anny.html`: en el mockup original *Guardar* no funciona y la lista ya trae una lonchera para mañana.
5. Proponer, sin código: los textos (5.1), dónde va en la app (5.4), lo que se repite cada semana y las reglas de Firebase (5.2).

**Pendientes que vienen de antes:**
- **Validar en campo:** las deudas (`v2-76`) y el recorrido de la revisión con `?revision`, sin tocar *Empezar 2027* (`v2-77`).
- **En enero:** guardar la revisión juntos en SNBDPA; después, quitar `?revision`.
- **Con otra persona:** unirse a un hogar (*Unirse · 2 de 2* y el código malo).
- **Jaime:** revisar los cinco gastos del 14 de mayo que quedaron por menos de 1.000 pesos (Fase 100).

---

## Fase 107 — Diseño de Pendientes (21 dic 2026)

**Origen:** sesión de diseño del Planeador, desde las cinco recomendaciones acogidas en la Fase 106. Sin código: la app sigue en `organiza2-v2-77`.

**Decisión (DA-48):** Pendientes con pestaña propia, una línea en Hoy y Config como ⚙️ en la barra superior. Lo de Config fue idea de Jaime y evitó rediseñar la barra: con cinco pestañas sobraban 78 px a 330.

**Lo que cambió al medir:** la recomendación iba a ser la lista arriba en Hoy. En el mockup dejaba *+ Registrar* a 954 px en un día normal; con pestaña propia queda a 571.

**Propuesto, por confirmar:** crear sin elegir tipo, lo que se repite cada semana, textos, modelo de datos y reglas de Firebase (`propuestas/planeador.md`, *Pendientes: diseño vigente*).

**Evidencia (simulada, no de campo):**
- Reglas: 29 comprobaciones sin fallas. La primera versión impedía deshacer el borrado de algo que hizo la otra persona; corregida.
- Mockup, en Chrome y no en Safari, a 390 y 330 px: sin desbordes, sin errores y con botones de 44 px o más.

**Pendientes.**
- **Jaime:** qué pasó en la prueba con Anny, qué día empieza el colegio y si *Me encargo* vale para todas las semanas.
- **Validar en campo:** `v2-76` (deudas) y `v2-77` (`?revision`), sin resultado todavía.
- **Siguiente (`v2-78`):** Config a la barra superior. Luego, reglas de Firebase y Pendientes.

---

## Fase 108 — Config a la barra superior (`v2-78`) (21 dic 2026)

**Origen:** DA-48, primer paso de su construcción. Mockup aprobado: `docs/mockups/planeador-pendientes.html`, opción C. Canario al arrancar: `organiza2-v2-77` en `0b1bfe8`.

**Qué cambió:**
- **El ⚙️** queda a la derecha del nombre y las pestañas pasan a tres: Hoy, Cómo vamos y Análisis. Conserva el id `tab-c`, así que `go()` no cambió: lo marca y lo desmarca como a una pestaña.
- **La pantalla** empieza con el título *Configuración*, y el ⚙️ la abre desde arriba.
- **Los textos** que mandaban a *Config* dicen *⚙️ Configuración*: 12, en el código del hogar, *Unirse · 2 de 2*, el onboarding y *Actualizar nuestro hogar*. La DA pedía cambiarlos sin fijar la palabra; se eligió la que se ve en la pantalla. **Por confirmar (Jaime).**
- La pestaña Pendientes y su línea en Hoy no entran en esta versión.

**Evidencia (simulada, no de campo):** 201 comprobaciones sin fallas contra `v2-77`, tocando la app, con hogares inventados: En pareja, Solo, Familia como segundo miembro y sin presupuesto, a 330 y 390 px. Hoy, Cómo vamos, Análisis y las secciones de Config, idénticas; las mismas escrituras; botones del reto y *Tengo un ajuste*; teclado; sin desbordes, tampoco con un nombre muy largo. *Límites:* Chrome, no Safari. *Unirse · 2 de 2* no se recorrió.

**Hallazgo, confirmado en simulación, no corregido:** los botones del reto que llevan a una sección de Config (*Poner un monto*, *Revisar el presupuesto*, *Anotar los ingresos*) dejan la cabecera de esa sección tapada por la barra y las pestañas. Ya pasaba en `v2-77`.

**Pendientes.**
- **Validar en campo:** el ⚙️ en el iPhone de Jaime: que se encuentre, que abra desde arriba y que se salga tocando una pestaña.
- **Decidir (Jaime):** si se corrige el hallazgo, en su propia versión.
- **Siguiente:** lo que falta de la Fase 107 (la prueba con Anny, textos, modelo) → reglas de Firebase → Pendientes.

---

## Fase 109 — Los botones del reto llegan a su sección de Config (`v2-79`) (21 dic 2026)

**Origen:** hallazgo de la Fase 108; Jaime pidió corregirlo. Canario al arrancar: `organiza2-v2-78` en `66cf4cf`.

**Decisión (Jaime, 21 dic):** los textos de la app dicen *⚙️ Configuración*. Queda confirmado lo que la Fase 108 dejó pendiente.

**Causa, confirmada en código. Eran dos, no una:**
- La sección subía hasta el borde de la pantalla, y la barra y las pestañas, que van fijas, le tapaban la cabecera.
- La app iba a la sección antes de que Config terminara de pintarse. La primera vez que se abría, *Ahorro* seguía oculta: *Poner un monto* dejaba a la persona arriba, lejos de la sección. La Fase 108 no lo vio porque llamó a la función con Config ya pintada, en vez de tocar el botón (la regla de la Fase 102).

**Qué cambió:** `scroll-margin-top` en `.plegable`; `retoConfig` va a la sección y repite cuando Config termina de pintar (`cfgPintada`, en `ui.js`).

**Evidencia (simulada, no de campo):** los tres destinos (Ingresos, Ahorro y Presupuesto de gastos), tocando el botón de la tarjeta, a 330 × 600 y 390 × 780, con 300 ms por lectura: la cabecera queda a la vista en los seis casos; en `v2-78` fallaban Ingresos y Ahorro. Las 201 comprobaciones de la Fase 108, repetidas contra `v2-78`, sin fallas. *Límites:* Chrome, no Safari.

**Pendientes.**
- **Validar en campo:** el ⚙️ (Fase 108) y, con un reto que lo muestre, un botón que lleve a Config.
- **Siguiente:** lo que falta de la Fase 107 (la prueba con Anny, textos, modelo) → reglas de Firebase → Pendientes.

---

## Fase 110 — Config como panel que se desliza (`v2-80`) (21 dic 2026)

**Origen:** Jaime, con una captura del iPhone: el fondo verde del ⚙️ parecía un error. No lo era, marcaba que Config estaba abierta, pero si parece un error no sirve. Propuso que Config entrara deslizándose desde la derecha. Mockup aprobado: `docs/mockups/hoy-con-modulos.html`. Canario al arrancar: `organiza2-v2-79` en `8c81962`.

**Decisión (Jaime, 21 dic):** se cierra con ✕, en el mismo punto del ⚙️. La primera versión llevaba ←; Jaime notó que apuntaba al revés del movimiento.

**Qué cambió:**
- Config es un panel encima de la pestaña y ya no pasa por `go()`: `abrirConfig` y `cerrarConfig`, en `ui.js`. `curTab` conserva la pestaña de abajo, y `vista()` dice qué se está viendo.
- Al cerrar, la pestaña de abajo se repinta solo si algo cambió (`_huellaHogar`). Si no, queda igual: el scroll, el mes de Análisis y un gasto a medio llenar.
- Se retiraron el fondo verde y `.cfg-titulo`.

**Evidencia (simulada, no de campo):** 274 comprobaciones sin fallas contra `v2-79`, tocando la app, con hogares inventados, a 330 y 390 px: Config idéntica y las mismas escrituras; abrir y cerrar desde las tres pestañas; editar en Config y ver el cambio en *Cómo vamos* y Análisis; las ventanas y el aviso de guardado, encima del panel; los tres botones del reto, con red lenta; teclado. *Límites:* Chrome, no Safari. No se recorrió guardar la revisión de año con Config abierta.

**Para saber:** el panel tapa la franja de *Sin conexión*. Antes también se perdía de vista al bajar en Config.

**Planeador:** Anny pide que Pendientes sea más sencillo y rápido, y el colegio empieza el lunes 18 de enero. Los cambios quedaron en `propuestas/planeador.md`.

**Pendientes.**
- **Validar en campo:** que el panel se deslice fluido en el iPhone, que la ✕ se entienda y que al cerrar se quede donde se estaba. También un botón del reto que lleve a Config (Fase 109).
- **Prueba con Anny** del mockup, con `#anny`: anotar la lonchera para mañana y hacer que se repita todos los martes.
- **Siguiente (`v2-81`):** con esa respuesta, reglas de Firebase → módulos en Hoy y Pendientes.

---

## Fase 111 — *Me encargo* entra en Pendientes (21 dic 2026)

**Origen:** Jaime pidió ver Pendientes con *Me encargo*, que en la Fase 110 había quedado por fuera. Sin código: la app sigue en `organiza2-v2-80` (`67b9bd7`).

**Decisión (Jaime, 21 dic):** entra en la primera versión. Mockup: `docs/mockups/hoy-con-me-encargo.html`. En lo semanal vale solo para esa fecha. El detalle y el cambio de modelo, en `propuestas/planeador.md`.

**Lo que se pesó:** evita el *yo pensé que lo hacías tú*, y crear sigue igual de rápido. A cambio, la lista se ve más llena y a 330 px los títulos largos se parten en dos líneas. La recomendación era empezar sin él, porque Anny pidió más sencillo.

**Pendientes.**
- **Prueba con Anny,** con este mockup y `#anny`: anotar la lonchera para mañana, hacer que se repita los martes y decir que de eso se encarga ella.
- **Validar en campo** la `v2-80` (Fase 110).
- **Siguiente (`v2-81`):** ajustar y probar las reglas con `encargos` → publicarlas → módulos en Hoy y Pendientes.

---

## Fase 112 — Diseño de Metas (21 dic 2026)

**Origen:** Jaime pidió diseñar Metas de una vez, junto con Pendientes. Sin código: la app sigue en `organiza2-v2-80`.

**Decisión (DA-49):** Metas es el tercer módulo de Hoy, y guardar plata en una meta es el mismo registro de ahorro de Finanzas. Mockup: `docs/mockups/metas.html`.

**Lo que cambió al conversarlo:** la recomendación era no anotar lo que se paga con la meta. Jaime preguntó por qué, y al explicarlo se vio el problema: se perdía en qué se fue la plata y había que recordar una excepción. De ahí salió *Usar plata*, dentro de la meta.

**Evidencia (simulada, no de campo):** el mockup, en Chrome y no en Safari, a 390 y 330 px: crear, editar, borrar y deshacer; guardar plata y verla en Gastos; usarla y que no aparezca en Gastos; no poder usar más de lo que queda. Sin errores ni desbordes.

**Orden:** Pendientes antes del 18 de enero; Metas después.

**Pendientes.**
- **Prueba con Anny,** primero la de Pendientes (Fase 111). Metas, otro día, para que no se mezclen.
- **Validar en campo** la `v2-80` (Fase 110).
- **Siguiente (`v2-81`):** ajustar y probar las reglas de `pendientes` con `encargos` → publicarlas → módulos en Hoy y Pendientes.
- **Antes de construir Metas:** las tres preguntas abiertas de `propuestas/planeador.md`.

---

## Fase 113 — Orden de las pruebas y reglas de Pendientes (21 dic 2026)

**Origen:** Jaime revisó la hoja de ruta. Sin código: la app sigue en `organiza2-v2-80`.

**Decisión (Jaime, 21 dic):** Finanzas, Pendientes y Metas se prueban primero entre él y Anny, y solo después con otras familias (`producto.md` §9).

**Reglas de Firebase de `pendientes`:** ajustadas con `encargos` por fecha y `hora`. Están en `propuestas/planeador.md`. **Sin publicar:** `docs/firebase-rules.json` y la consola siguen como estaban.

**La hora (Jaime, 21 dic):** los pendientes solo tenían fecha; entra, opcional. Preguntó si se puede sacar de lo que se escribe. Se puede, y lo aprobó: la app la reconoce y la muestra antes de guardar. Mockup: `docs/mockups/pendientes-con-hora.html`, con 32 frases de prueba bien leídas; en Chrome, a 390 y 330 px.

**Evidencia (simulada, no de campo):** 68 comprobaciones sin fallas en targaryen: lo que hacen los dos miembros, incluido deshacer el borrado de algo que tenía encargos y hechos; y lo que no debe pasar, como que alguien de otro hogar lea, escriba o quede encargado. Las demás reglas no cambian.

**Pendientes.**
- **Prueba con Anny** (Fase 111), con el mockup de la hora y una tarea más: anotar una reunión de padres a las 7 de la mañana. Si cambia el modelo, las reglas se vuelven a probar.
- **Validar en campo** la `v2-80` (Fase 110).
- **Siguiente (`v2-81`):** publicar las reglas en la consola → módulos en Hoy y Pendientes.

---

## Fase 114 — Pendientes y Metas, seguidas pero en dos versiones (21 dic 2026)

**Origen:** Jaime propuso construir Pendientes y Metas al tiempo. Sin código: la app sigue en `organiza2-v2-80`.

**Decisión (Jaime, 21 dic):** van seguidas, en dos versiones: Pendientes en `v2-81` y Metas en `v2-82`, sin esperar al 18 de enero. No en una sola porque, si algo falla, no se sabría cuál fue; y Metas escribe en el ahorro de Finanzas, que ya está en uso.

**Lo que faltaba de Metas, decidido (DA-49, puntos 6 y 7):** la meta para imprevistos guarda en *Fondo Emergencia* y su barra baja al usarla, porque se vuelve a llenar; las cumplidas pasan a una lista plegada. Mockup: `docs/mockups/metas-para-construir.html`.

**Evidencia (simulada, no de campo):**
- Reglas de `metas`: 54 comprobaciones sin fallas en targaryen. En `docs/propuestas/reglas-metas.json`, sin publicar.
- Mockup, en Chrome y no en Safari, a 390 y 330 px: usar y volver a llenar el colchón, cumplir sola y a mano, deshacer. Sin errores ni desbordes.

**Pendientes.**
- **Prueba con Anny** (Fase 113). Es lo único que frena la `v2-81`.
- **Validar en campo** la `v2-80` (Fase 110).
- **Siguiente (`v2-81`):** publicar las reglas de `pendientes` → módulos en Hoy y Pendientes. Luego, `v2-82`: publicar las de `metas` → Metas.

---

## Fase 115 — Pendientes, en código (`v2-81`) (22 dic 2026)

**Origen:** Jaime pidió construir la `v2-81`. Mockup: `docs/mockups/pendientes-con-hora.html`. Canario al arrancar: `organiza2-v2-80`, igual en el repo y en la copia de trabajo.

**Para saber:** se construyó sin un resultado anotado de la prueba con Anny, que la Fase 114 daba como lo único que faltaba. Con el pedido se tomó por aprobado el mockup: módulos dentro de Hoy y *Semanal* a la vista.

**Qué cambió:**
- **Hoy** tiene dos módulos, *Gastos* y *Pendientes*, con el número de lo de hoy y lo atrasado. La app sigue abriendo en Gastos, y los botones del reto llevan ahí.
- **Pendientes:** `js/pendientes.js` y `css/pendientes.css`, nuevos.
- **Sin conexión** (`offline.js`): la franja ya no habla solo de gastos, y dice *por subir* en vez de *pendientes*, que ahora es el módulo. Lo que Firebase no acepta de un pendiente sale de la cola con un aviso; antes se habría quedado reintentando para siempre. La cola de gastos no cambió.
- **El toast con Deshacer** pone el botón al lado del texto cuando este ocupa dos líneas.
- **Reglas:** `docs/firebase-rules.json` lleva el nodo `pendientes`; lo demás, idéntico.

**Decidido al construir, por confirmar (Jaime):**
1. *Ya está* muestra lo hecho en los últimos 30 días. El mockup lo mostraba todo, y con lo semanal crecería sin fin. No se borra nada.
2. Si un pendiente cambia de día, quien se encargaba sigue encargado. En el mockup se perdía.
3. Con más de dos personas en el hogar, el texto vacío dice *lo ven todos*, no *los dos*.
4. *Me encargo* tampoco aparece mientras la otra persona no se haya unido.
5. Sin conexión no se borra un pendiente, igual que un gasto.

**Evidencia (simulada, no de campo):** la app con el SDK de Firebase contra un servidor de prueba que aplica las reglas con targaryen, con dos teléfonos a la vez, a 330 y 390 px.
- 81 comprobaciones sin fallas: crear, tomar, marcar, editar, borrar y deshacer; editar mientras la otra persona marca; que un cambio ajeno no corte lo que se escribe; sin conexión, cerrar la app y reabrir; con las reglas viejas, avisa y devuelve lo escrito; el cambio de día con la app abierta; botones de 44 px y sin desbordes.
- 32 frases con hora, leídas igual que en el mockup.
- Gastos, *Cómo vamos*, Análisis y Config: mismas pantallas y mismas escrituras que `v2-80`.
- *Límites:* Chrome, no Safari, y no el Firebase real. El selector de fecha y el de hora del iPhone no se probaron.

**Pendientes.**
- **Publicar las reglas en la consola antes del push** (`arquitectura.md` §8): sin ellas, crear un pendiente falla.
- **Validar en campo,** en los dos iPhone: anotar en uno y verlo en el otro; *Otro día* y la hora con los selectores del iPhone; anotar en modo avión.
- **Prueba con Anny,** ahora sobre la app: la lonchera para mañana, que se repita los martes, encargarse de algo y la reunión de padres a las 7.
- **Validar en campo** la `v2-80` (Fase 110).
- **Siguiente (`v2-82`):** Metas, cuando Pendientes funcione unos días en los dos celulares.

---

## Fase 116 — Ajustes de campo de Pendientes (`v2-82`) (22 dic 2026)

**Origen:** Jaime probó la `v2-81` en su iPhone y pensó que no se podía cambiar ni borrar un pendiente. Sí se puede, tocando la fila, pero nada lo dice. En los gastos pasa lo mismo.

**Decisión (Jaime, 22 dic):** sin señal, en Pendientes y en Gastos: se toca la fila. Se probó un ✏️ en las dos listas, en una muestra; se descartó porque compite en espacio con *Me encargo*.

**Qué cambió:**
- La fila de Pendientes ya no lleva ›, que solo salía en algunas.
- Sin nada pendiente, la lista se ve como la de Gastos: título, 0 y *Nada para hoy ni para mañana 🎉* centrado (idea de Jaime).
- En Gastos, un día distinto a hoy decía *Sin gastos registrados hoy*. Ahora dice *este día*.

**Descartado, por ahora:** las flechas ← Hoy → en Pendientes. Muestran un día a la vez y esconden lo atrasado y lo de mañana; lo que sigue ya sale en *Más adelante*.

**Confirmado en campo** (iPhone de Jaime, `v2-81`): crear, *Otro día* con el selector del iPhone, *Me encargo*, marcar como hecho y *Deshacer* a la vista. Las reglas quedaron publicadas.

**Evidencia (simulada, no de campo):** las 81 comprobaciones de la Fase 115, sin fallas. *Límites:* Chrome, no Safari.

**Pendientes.**
- **Prueba con Anny:** mirar si encuentra sola cómo cambiar o borrar un pendiente. Si no, la señal se vuelve a decidir.
- **Validar en campo:** la ventana de edición en el iPhone, la hora, anotar en modo avión y ver en un celular lo que se anota en el otro.
- **Siguiente (`v2-83`):** Metas, cuando Pendientes funcione unos días en los dos celulares.

---

## Fase 117 — Un solo mensaje vacío en Pendientes (`v2-83`) (22 dic 2026)

**Origen:** Jaime vio en su iPhone, con la `v2-82`, que el mensaje de Pendientes no era como el de Gastos. Salía el texto de la primera vez, porque el hogar no tenía ningún pendiente guardado.

**Qué cambió:** sin nada para hoy ni mañana sale siempre *Sin pendientes para hoy ni mañana 🎉*. Se retiró el texto de la primera vez (*Lo que anoten aquí lo ven los dos, y nadie tiene que acordarse solo* y su versión para una persona).

**Evidencia (simulada, no de campo):** las mismas comprobaciones de la Fase 115, con el texto nuevo, sin fallas.

**Pendientes.** Los de la Fase 116. Metas pasa a la `v2-84`.

---

## Fase 118 — Cierre de Pendientes y arranque de Metas (23 dic 2026)

**Origen:** Jaime pidió el estado de la hoja de ruta. Solo documentación: el código sigue en `organiza2-v2-83`.

**Decisión (Jaime, 23 dic):** Metas va ahora, en `v2-84`, sin esperar a que Pendientes lleve unos días en los dos celulares. Es la meta del año: lo que los motiva a ahorrar y a soñar. **Cambia** la condición de la Fase 114 y de DA-49. Sigue en su propia versión, así que si algo falla se sabe cuál fue.

**La propuesta:** Metas lista antes de guardar la revisión de 2027. En enero, juntos y en la misma sentada, guardan el presupuesto del año y crean la primera meta.

**Para arrancar la próxima sesión, solo Metas:**
1. Canario: `organiza2-v2-83`.
2. Leer DA-49, *Metas: diseño vigente* en `docs/propuestas/planeador.md` y el mockup `docs/mockups/metas-para-construir.html`. Reglas, sin publicar: `docs/propuestas/reglas-metas.json`.
3. En el código: `js/pendientes.js`, como modelo de módulo de Hoy (`irHoy` en `ui.js`), y `js/daily.js`, donde se crean, editan y borran los gastos.
4. **Lo primero que se prueba:** editar, borrar y deshacer desde Gastos un ahorro que es aporte de una meta cambia los dos lados a la vez, también sin conexión.
5. **Lo que no puede cambiar:** en un hogar sin metas, Gastos, *Cómo vamos*, Análisis y Config dan lo mismo que en `v2-83`.
6. **Por resolver:** con tres módulos en Hoy, que quepan a 330 px; y la pregunta abierta sobre *Fondo Emergencia*.
7. Las reglas de `metas` se publican en la consola **antes** del push.

**Cómo se probó Pendientes, por si sirve:** la app con el SDK real de Firebase, en Chrome, contra un servidor local que habla su protocolo y aplica `firebase-rules.json` con targaryen. El emulador oficial no se pudo descargar en el entorno de la IA. Ese servidor no está en el repo.

**Pendientes de Jaime, mientras tanto:**
- **La revisión de 2027 en el iPhone,** con `?revision` y sin tocar *Empezar 2027* (Fase 105). Es lo que tiene la fecha más cercana.
- **Pendientes entre los dos:** Anny anota, cambia y borra algo sin ayuda; la hora; el modo avión; y ver en un celular lo que se anota en el otro.
- **Confirmar o cambiar** las cinco decisiones tomadas al construir (Fase 115). La tercera ya no aplica: ese texto se retiró en la Fase 117.
- **Conversar la meta de 2027.**
- Siguen abiertos de antes: las deudas en campo (`v2-76`), unirse a un hogar con otra persona y los cinco gastos del 14 de mayo por menos de 1.000 pesos (Fase 100).

---

## Fase 119 — Metas, en código (`v2-84`) (23 dic 2026)

**Origen:** Jaime pidió construir la `v2-84`, solo Metas. Diseño: DA-49 y `docs/mockups/metas-para-construir.html`. Canario al arrancar: `organiza2-v2-83`, igual en el repo y en la copia de trabajo.

**Qué cambió:**
- **Hoy** tiene un tercer módulo, *Metas*: `js/metas.js` y `css/metas.css`, nuevos.
- **Los dos lados de un ahorro:** una sola función, `gastoYAporte`, arma el gasto y su aporte, y van en una sola escritura. La usan *Guardar plata* y, desde Gastos, editar, borrar y deshacer.
- **En Gastos,** lo guardado en una meta se lee con el nombre de la meta. Al abrirlo dice: *Es de la meta «Paseo». Lo que cambies aquí cambia también allá.*
- **Cola sin conexión** (`offline.js`): si Firebase no acepta un cambio porque la otra persona borró la meta, lo que cambió del gasto se guarda igual. Un *Guardar plata* no: ni gasto ni aporte, y Metas avisa.
- **Reglas:** `docs/firebase-rules.json` lleva el nodo `metas`, idéntico al probado en la Fase 114; lo demás no cambia. `propuestas/reglas-metas.json` queda sin uso.

**Decidido al construir, por confirmar (Jaime):**
1. Si un ahorro de una meta se cambia a otra categoría desde Gastos, sale de la meta.
2. Al marcar *Es para imprevistos*, la ventana agrega: *Si ya tienen plata en el Fondo Emergencia, escríbanla aquí.* Es la respuesta a la pregunta abierta; no se suma sola.
3. Sin ahorro planeado, el aviso dice: *Todavía no tienen un ahorro planeado: se pone en ⚙️ Configuración.*
4. Una meta para este mes dice *Faltan $X para llegar este mes*. En el mockup decía *La fecha era…* desde el día 1.
5. Al llegar, el toast dice *✓ ¡Llegaron a la meta!*, sin 🎉, por la guía (6.10).
6. *Guardar plata* cuenta en la telemetría como un gasto registrado, porque lo es.
7. Sin conexión no se borra una meta ni un ahorro de una meta, igual que un gasto.

**Abierto, como en el mockup:** un uso o un paso solo se corrige con *Deshacer*, durante seis segundos. Después no hay cómo cambiarlo ni borrarlo.

**Evidencia (simulada, no de campo):** la app con el SDK de Firebase contra un servidor de prueba que aplica las reglas con targaryen, con dos teléfonos a la vez, a 330 y 390 px. El servidor no está en el repo.
- 64 comprobaciones sin fallas: guardar, editar, borrar y deshacer en los dos lados, con y sin conexión; cerrar la app sin conexión y reabrir; que la otra persona borre la meta mientras tanto; el colchón, usar plata, cumplidas y pasos; que un cambio ajeno no corte lo que se escribe; los tres módulos a 330 px, con *Pendientes · 12*; botones de 44 px y sin desbordes.
- 57 más. Cinco hogares sin metas contra `v2-83`: Gastos, *Cómo vamos*, Análisis, Config y Pendientes, con las mismas pantallas y las mismas escrituras. Además, textos de Solo, hogar sin presupuesto y, con las reglas viejas, avisa y no deja nada a medias.
- *Límites:* Chrome, no Safari, y no el Firebase real.

**Pendientes.**
- **Publicar las reglas en la consola antes del push** (`arquitectura.md` §8): sin ellas, crear una meta falla.
- **Validar en campo,** en los dos iPhone: crear una meta, guardar plata y verla en Gastos y en el otro celular; editar ese ahorro desde Gastos; lo mismo en modo avión.
- **Confirmar o cambiar** lo decidido al construir, y decidir cómo se corrige un uso.
- **En enero:** guardar la revisión de 2027 y crear la meta del año, en la misma sentada.
- Siguen los de la Fase 118.

---

## Fase 120 — Corregir una meta (`v2-85`) (23 dic 2026)

**Origen:** lo que quedó abierto en la Fase 119: un uso mal anotado no se podía corregir. Mockup: `docs/mockups/metas-corregir.html`, aprobado por Jaime. Canario al arrancar: `organiza2-v2-84`, igual en el repo y en la copia de trabajo.

**Decisiones (Jaime, 23 dic):**
1. **Un uso y un paso** se cambian o se borran tocando la fila, como en Gastos y Pendientes.
2. **Lo guardado** también: cambia la meta y Gastos a la vez, y no hay que devolverse día por día en Gastos.
3. **Un ahorro que deja de ser ahorro** sale de la meta, y ahora la ventana avisa al cambiar la categoría: *Al guardar, sale de la meta «Paseo», porque ya no es ahorro.*

**Se queda como estaba:** *Fondo Emergencia* no se suma solo; la persona escribe lo que ya tiene. La app sabe lo que guardaron ahí, pero no lo que gastaron de ese fondo. Es la recomendación de la IA; Jaime no la objetó. Las demás decisiones de la Fase 119 tampoco.

**Reglas de la corrección:** no deja poner más de lo que hay en la meta; borrar va sin confirmar, con *Deshacer*, y no se puede sin conexión; corregir sí. Si la otra persona ya había borrado ese ahorro, no se guarda nada a medias y Metas avisa.

**Evidencia (simulada, no de campo):** con el servidor de prueba de la Fase 119, sin fallas: 21 comprobaciones nuevas, con dos teléfonos, a 330 y 390 px; las 64 de la Fase 119; y las 57 de hogares sin metas, ahora contra `v2-84`. Una falla encontrada y corregida al probar: editar sin conexión un ahorro que la otra persona ya borró podía dejar la tarjeta sin pintar. *Límites:* Chrome, no Safari, y no el Firebase real. Las reglas no cambian.

**Pendientes.**
- **Validar en campo,** en los dos iPhone: lo de la Fase 119, y corregir un uso, un paso y algo guardado.
- **En enero:** guardar la revisión de 2027 y crear la meta del año, en la misma sentada.
- Siguen los de la Fase 118.

**Cierre de la sesión (23 dic):** la `v2-85` está en el repo y las reglas de `metas`, publicadas. Con esto, Pendientes y Metas están construidos; del Planeador faltan los avisos al otro celular (DA-47).

**Para arrancar la próxima sesión:**
1. Canario: `organiza2-v2-85`.
2. Lo primero es lo que salga de la prueba en los dos iPhone. Los hallazgos se corrigen antes de abrir algo nuevo.
3. Diseño de *Salir de una deuda*, en sesión propia y sin código (abajo).
4. Después, la prueba de avisos por la web en el iPhone de Jaime (DA-47, punto 2). Es *hipótesis* hasta probarla, y necesita activar el plan Blaze.
5. Con fecha: guardar la revisión de 2027 en enero, y el colegio, que empieza el lunes 18. Después de guardar la revisión se quita `?revision` del código.

**Deudas, lo que falta (Jaime, 23 dic):** la app ya tiene la categoría *Deudas* y el aviso de las cuotas (DA-44, Fase 104, sin prueba en campo), pero nada ayuda a salir de una deuda. Se eligió diseñar la opción B; no está ratificada.
- **B, un tipo de meta, *Salir de una deuda*:** cuánto deben hoy y para cuándo quieren terminar. Cada pago va en Gastos, en *Deudas*, y la meta avanza. No pide tasa ni calcula intereses: el saldo se corrige a mano con lo que diga el banco.
- **Descartadas:** A, dejarla como está; y C, un plan con tasas y qué deuda pagar primero, que sigue por fuera (DA-44, punto 3).
- **Por resolver en el diseño:** un pago es gasto y no ahorro, así que no puede usar *Guardar plata* tal cual; qué parte de una cuota baja la deuda; si cuenta en el aviso de cuánto hace falta al mes; qué pasa si *Deudas* está apagada; una deuda con varias tarjetas; y si cambia las reglas de `metas`.

**El servidor de prueba entra al repo (Jaime, 23 dic):** carpeta `pruebas/`, para no armarlo de cero otra vez. Cubre el protocolo de Firebase, las reglas y dos teléfonos a la vez. Trae las comprobaciones de Metas y la comparación con una versión anterior; las de Pendientes (Fase 115) no están. No es parte de la app: no lleva bump, y sus librerías se instalan fuera del repo. Cómo se corre: `pruebas/LEEME.md`.

---

## Fase 121 — Diseño de *Salir de una deuda* (23 dic 2026)

**Origen:** el cierre de la Fase 120, *Deudas, lo que falta*. Solo diseño y mockup: la app sigue en `organiza2-v2-85`, igual en el repo y en la copia de trabajo al arrancar.

**Decisión (DA-50):** salir de una deuda es un tipo de meta, y cada pago es un gasto normal de Deudas. Jaime ratificó las recomendaciones y aprobó el mockup: `docs/mockups/salir-de-una-deuda.html`.

**Los puntos por resolver, con lo elegido:**
1. **Cómo se anota un pago:** desde la meta o desde Gastos (B).
2. **Qué parte baja la deuda:** toda, y se corrige con lo que diga el banco (A).
3. **El aviso del mes:** aparte del ahorro, contra las cuotas planeadas (A).
4. **Deudas apagada:** crear la deuda la prende (A).
5. **Varias tarjetas:** una meta por deuda (A).
6. **Reglas de `metas`:** se agrega la validación de los campos nuevos (A).

**Dos que no estaban en la lista:** la tarjeta que se sigue usando contaría las compras dos veces, y se resuelve con una línea de ayuda; y la cuenta de la app llega a cero antes que la del banco, así que pide confirmar antes de cerrar la deuda.

**Lo que la cuenta no dice:** $8.000.000 a 12 meses son $667.000 al mes. Con una tasa supuesta de 2 % mensual serían unos $756.000. Por eso el texto dice *sin contar intereses*.

**Textos aprobados** (en Solo, de tú):
- *Pagando $X al mes terminan en diciembre de 2027, sin contar intereses.* · *Último dato del banco: 23 de noviembre.*
- *Para salir de sus deudas a tiempo hacen falta $X al mes, y planearon pagar $Y. Pueden mover la fecha o pagar un poco más.* · *Todavía no tienen cuotas planeadas: se ponen en ⚙️ Configuración.*
- *Es normal que sea más de lo anotado: los intereses también suman.*
- *Anoten lo que va para la deuda. Lo que compraron este mes con la tarjeta ya está en Gastos.*
- *Si el ingreso que anotaron ya viene con este descuento, no anoten los pagos: solo actualicen cuánto deben.*
- *Según lo anotado, ya no deben nada. Confírmenlo con el banco: puede quedar algo de intereses.* · *Ya quedó en cero* · *Todavía debemos algo* · *🎉 Salieron de esta deuda.*
- *Al guardar se prende 💳 Deudas en Gastos y en ⚙️ Configuración, para anotar ahí los pagos.*
- *Es de antes del último dato del banco (23 de noviembre): queda en Gastos y la deuda no cambia.*

**Evidencia (simulada, no de campo):** el mockup corre el código de la `v2-85` con los cambios encima y datos de ejemplo. En Chrome, a 390 px: crear, pagar desde los dos lados, deshacer, corregir y borrar un dato del banco, sacar un pago cambiándole la categoría, dos deudas y llegar a cero. Los cuatro casos, sin desbordes a 330 px. *Límites:* ni Safari, ni Firebase real, ni dos teléfonos, ni sin conexión.

**Sin respuesta de Jaime todavía:** cómo salió la `v2-85` en los iPhone; qué deudas quieren cerrar en 2027 y si alguna es libranza; cómo las pagan hoy (si es el mínimo, los intereses pesan más); y si Deudas ya está prendida en SNBDPA.

**Para arrancar la próxima sesión:**
1. Canario: `organiza2-v2-85`.
2. La prueba de la `v2-85` en los dos iPhone. Los hallazgos se corrigen antes de abrir algo nuevo.
3. Construir DA-50 con el mockup como referencia. Al construir, resolver:
   - `gastoYAporte` solo reconoce Ahorro (confirmado en código): debe reconocer también Deudas.
   - Que el otro celular vea Deudas prendida sin tener que recargar (*hipótesis*: hoy el perfil se lee al abrir).
   - Un celular que siga en `v2-85` mostraría la deuda como una meta de ahorro, y *Guardar plata* la anotaría en Ahorro. Actualizar los dos antes de crear la primera.
   - Publicar las reglas antes del push, y agregar la tarjeta de deuda a la guía (6.12).
4. Siguen los pendientes de la Fase 120: los avisos por la web (DA-47) y, en enero, la revisión de 2027.

---

## Fase 122 — *Salir de una deuda*, en código (`v2-86`) (23 dic 2026)

**Origen:** Jaime pidió construir DA-50, urgente, para arrancar 2027 con las deudas en orden. Mockup: `docs/mockups/salir-de-una-deuda.html`. Canario al arrancar: `organiza2-v2-85`, igual en el repo y en la copia de trabajo.

**Su caso (Jaime):** varias deudas; las más graves son tarjetas de crédito, y las pagan cada mes. Se probó con tres tarjetas a la vez.

**Sin respuesta todavía:** cómo salió la `v2-85` en los iPhone. El espacio para contarlo llegó sin llenar, así que no se corrigió nada de ella.

**Los cuatro puntos de la Fase 121:**
1. **`gastoYAporte`** reconoce Ahorro y Deudas, según el tipo de la meta. Si la meta ya no existe, según la categoría que tenía el gasto.
2. **El otro celular:** *confirmado en código*, el perfil se lee una sola vez, en `loadHogar`, al abrir. Ahora, si llega una deuda y Deudas está apagada en ese teléfono, relee solo ese dato y la prende, sin recargar y sin borrar lo que se esté escribiendo. Si la apagaron a propósito en Configuración, sigue apagada.
3. **Reglas:** `tipo`, `clase` y `saldos`, validados. Una deuda necesita las dos primeras, y solo una deuda puede tener `saldos`. Lo demás no cambia.
4. **Guía 6.12:** tarjeta de deuda.

**Corregido del código del mockup, sin cambiar el diseño:**
- **Un pago cuya deuda ya no existe se perdía entero,** también el gasto. Ahora el gasto queda en Gastos.
- **Si la otra persona borraba la deuda elegida** en *¿De cuál deuda?*, la app elegía sola la única que quedaba y el pago iba a la que no era. Ahora vuelve a preguntar.
- **Un gasto de una deuda borrada** perdía la referencia al corregirlo: si se deshacía el borrado, quedaba suelto.
- **Corregir un dato del banco** que la otra persona ya borró lo revivía. Ahora no se guarda y Metas avisa.
- **Una nota escrita antes de elegir la deuda** quedaba escondida y salía en el gasto siguiente.
- **Una deuda a medias** (editada sin conexión mientras la otra persona la borra) podía dejar Metas sin pintar.
- **Cambiar de día en Gastos** borraba la deuda elegida.
- **Los pagos no contaban** en la telemetría como gasto registrado; *Guardar plata* sí.

**Por confirmar (Jaime):** que el gasto quede si la deuda se borra mientras tanto. En *Guardar plata* pasa lo contrario (DA-49). La razón: la plata de un pago ya salió, y *Cómo vamos* tiene que contarla.

**Revisión de 2027 (DA-45):** las cuotas de Deudas salen, entran en la cuenta del mes y se guardan en enero, con cuota planeada, sin cuota y con pagos, y sin ninguno de los dos. **Límite** (*confirmado en código*): lo gastado es un promedio entre todos los meses con registros del año. Si los pagos solo se anotaron en diciembre, sale muy por debajo de la cuota real, y *Usar $X* también. Hay que escribir la cuota en *Otro*. Es así para todas las categorías; no se cambió.

**Evidencia (simulada, no de campo),** con `pruebas/`: 130 comprobaciones nuevas (`deudas.js`), sin fallas: dos teléfonos, con y sin conexión, a 330 y 390 px; pagar desde los dos lados; corregir, borrar y deshacer; cerrar sin conexión y reabrir; la otra persona borrando la deuda en cinco momentos distintos; llegar a cero; reglas; y la revisión de año. Las 21 y 64 de Metas, sin fallas y sin cambiarlas. Contra `v2-85`, 72: seis hogares sin deudas, uno con metas, con las mismas pantallas y las mismas escrituras. Lo único distinto es lo aprobado: la pregunta en *Nueva meta* y el texto de Metas vacía. *Límites:* Chrome, no Safari; ni el Firebase real, ni sus reglas publicadas.

**Pendientes.**
- **Publicar las reglas en la consola antes del push.**
- **Actualizar los dos iPhone a `v2-86` antes de crear la primera deuda:** uno en `v2-85` la mostraría como meta de ahorro, y *Guardar plata* la anotaría en Ahorro.
- **Validar en campo:** lista en el cierre de la sesión: crear una tarjeta y verla en el otro iPhone; pagar desde los dos lados; modo avión; actualizar con el banco.
- **Poner las cuotas en ⚙️ Configuración,** para que el aviso compare con algo.
- Siguen los de la Fase 120, con la prueba de la `v2-85`.

**Para arrancar la próxima sesión:** canario `organiza2-v2-86`; primero, lo que salga de los iPhone; después, los avisos por la web (DA-47) y, en enero, la revisión de 2027.

---

## Fase 123 — Deudas personales (`v2-87`) (23 dic 2026)

**Origen:** con la `v2-86` publicada (reglas y commits hechos por Jaime), preguntó cómo manejar las deudas en común y las personales. Cada uno paga las suyas con su sueldo. Canario al arrancar: `organiza2-v2-86`, igual en el repo.

**Decisión (DA-51):** la opción B, *¿De quién es?*, con sus pagos aparte en *¿Quién pagó?*. Mockup aprobado: `docs/mockups/deudas-personales.html`. Si se borra una deuda personal, sus pagos siguen siendo personales (A). También quedó aprobada la línea de metas en *Cómo vamos*, que va en su propia versión (Fase 124).

**Confirmado por Jaime,** de la Fase 122: si la otra persona borra la deuda mientras se anota un pago, el gasto queda.

**Se eligió no hacer todavía:** una quinta pestaña en Análisis para las deudas. Ver cómo baja la deuda mes a mes necesita tres o cuatro meses de datos; se revisa en marzo o abril.

**Qué cambió:** `metas.js`, la pregunta, el dueño en cada pago y al borrar; `analisis.js`, el aparte; y en las reglas, `duenio`, que solo puede ir en una deuda y ser un miembro del hogar. Las deudas ya creadas quedan como *De los dos* y se cambian en *Editar deuda*.

**Evidencia (simulada, no de campo):** 35 comprobaciones nuevas (`pruebas/deudas-personales.js`): dos teléfonos; cambiar el dueño en los dos sentidos; borrar y deshacer; pagar sin conexión mientras la otra persona borra; hogares de una y de tres personas; y las reglas. Las 215 de Deudas y Metas, sin cambiarlas, y las 72 de hogares sin deudas contra `v2-86`. Sin fallas. *Límites:* Chrome, no Safari, y no el Firebase real.

**Pendientes.**
- **Publicar las reglas antes del push.** Con las de la `v2-86`, el dueño se guarda sin validar.
- **Los dos iPhone en `v2-87`:** uno en `v2-86` mezcla los pagos personales en *¿Quién pagó?* y, si borra una deuda, no deja el dueño en los pagos anteriores.
- **Validar en campo:** ponerle dueño a cada tarjeta y mirar *¿Quién pagó?* en los dos celulares.

**En campo (Jaime, 23 dic):** publicó las reglas y la `v2-87`, la probó y todo se ve y funciona bien. No detalló qué casos, ni si fue en los dos iPhone; el modo avión sigue por confirmar.

---

## Fase 124 — Metas y deudas en *Cómo vamos* (`v2-88`) (23 dic 2026)

**Origen (Jaime):** *en Cómo vamos, ¿deberíamos tener, aparte del reto, las metas?* Aprobó la opción B, una línea debajo del reto (DA-52), con el mismo mockup de la Fase 123.

**Qué cambió:** `pintarLineaMetas` en `metas.js`, llamada desde `renderResumen` y cuando llegan metas; una línea en `index.html` y su clase. Las reglas no cambian.

**Evidencia (simulada, no de campo):** 14 comprobaciones nuevas (`pruebas/linea-metas.js`): una y varias metas y deudas, lo cumplido, otro mes, un pago del otro celular sin salir de la pantalla, hogar de una persona y 330 px. Contra `v2-87`, 73: sin metas, *Cómo vamos* no cambia; con metas, solo suma la línea. Las 250 de Deudas y Metas, sin fallas. *Límites:* Chrome, no Safari, y no el Firebase real.

**Pendientes.**
- **Validar en campo,** en los dos iPhone: la línea, y pagar una deuda en modo avión.
- **Poner las cuotas en ⚙️ Configuración.**
- **En enero:** guardar la revisión de 2027 y crear la meta del año.

**Para arrancar la próxima sesión:** canario `organiza2-v2-88`; primero, lo que salga de los iPhone; después, los avisos por la web (DA-47).

---

## Fase 125 — La meta del año, al cerrar la revisión (`v2-89`) (23 dic 2026)

**Origen (Jaime):** preguntó si la revisión de enero y el onboarding incluyen retos, metas y deudas. *Confirmado en código:* llevan el reto, el ahorro y la cuota total de las deudas; no las metas ni cada tarjeta. Canario al arrancar: `organiza2-v2-88`, igual en el repo.

**Decisión (Jaime):** la opción B, un cierre que invita a crear la meta del año, solo en la revisión. Mockup aprobado: `docs/mockups/meta-del-anio.html`. Queda en DA-45.

**Aclarado:** la invitación sale sola del 1 al 31 de enero; `?revision` es solo para verla antes. Comprobado adelantando el reloj: 31 de diciembre, no sale; 1 y 20 de enero, sí; ya hecha o en febrero, no.

**Qué cambió:** `revision.js` y una regla en `presupuesto.css`. El mensaje *✓ Presupuesto y reto guardados* se retira: lo dice la pantalla. No hay datos nuevos ni cambian las reglas.

**Textos aprobados** (en Solo, de tú):
- *Listo, ya tienen presupuesto para 2027* · *¿Y qué quieren lograr este año? Un paseo, un arreglo de la casa, un colchón para imprevistos o salir de una deuda.*
- *Crear una meta* · *Crear otra meta* · *Ahora no* · *Ya tienen Paseo.*
- *Para salir de sus deudas a tiempo hacen falta $X al mes, y pusieron $Y. Pueden mover la fecha en Metas o cambiar las cuotas en ⚙️ Configuración.*
- *Las cuotas que pusieron, $X al mes, alcanzan para salir de sus deudas a tiempo, sin contar intereses.*

**Evidencia (simulada, no de campo):** 16 comprobaciones nuevas (`pruebas/revision-cierre.js`), con el reloj en enero: guardar antes de invitar, crear la meta, *Ahora no*, tres tarjetas con cuotas que alcanzan y que no, una persona, sin conexión y desde Configuración, también a 330 px. Las demás de `pruebas/` y la comparación con `v2-88`, sin fallas; a `regresion.js` se le corrigió que no sabía comparar contra una versión que ya trae la línea de metas. *Límites:* Chrome, no Safari, y no el Firebase real.

**Pendientes.**
- **En campo, solo se puede ver al guardar la revisión,** en enero. No conviene probarla antes en SNBDPA: *Empezar 2027* escribe enero de verdad.
- Siguen los de la Fase 124: la línea en *Cómo vamos*, pagar en modo avión y la prueba con Anny.

**Para arrancar la próxima sesión:** canario `organiza2-v2-89`; primero, lo que salga de los iPhone; después, los avisos por la web (DA-47).

---

## Fase 126 — La guía de uso, en globos (`v2-90`) (23 dic 2026)

**Origen (Jaime):** *hace falta la guía de uso de Organiza2, no tenemos eso en ningún lado para explicar a quien ingrese nuevo*. *Confirmado en código:* el onboarding arma el presupuesto y ahí termina. Canario al arrancar: `organiza2-v2-89`, igual en el repo.

**Decisión (DA-53):** la guía va dentro de la app, como globos. Pidió globos y no tarjetas, reescribir los títulos para que expliquen, y sumar Tendencia, Hormiga, *¿Quién pagó?* y Configuración. Mockup aprobado: `docs/mockups/ayudas.html`.

**Textos aprobados** (en Solo, de tú y sin la otra persona):
- **Gastos · Anota aquí cada gasto:** Escribe cuánto fue, elige la categoría y toca *Registrar*. Anny también lo verá en su celular.
- **Pendientes · Apunta lo que hay que hacer:** Escribe qué es y toca para cuándo. Si tiene hora, ponla también: *cita médica 3 pm*. Quien lo vaya a hacer toca *Me encargo*.
- **Metas · Ahorrar para algo o salir de una deuda:** Toca *Nueva meta* y escribe cuánto y para cuándo. La app les dice cuánto poner cada mes.
- **Cómo vamos · Cómo va su reto:** Arriba dice qué hacer ahora para cumplirlo. Con mirarlo una vez por semana basta. (No sale si no han elegido reto.)
- **Semáforo · En qué se va la plata:** Compara lo que gastaron con lo que planearon en cada categoría. En rojo está lo que ya se pasó.
- **Tendencia · ¿Gastan más o menos que antes?:** Muestra cuánto gastaron en cada uno de los últimos seis meses. En rojo están los meses en que salió más de lo que entró.
- **Hormiga · Los gastos pequeños, sumados:** Junta los de menos de $20.000, como el café o el parqueadero. Uno solo no se nota; todos juntos, sí.
- **¿Quién pagó? · Qué parte pagó cada uno:** Sale de lo que cada uno anota en Hoy. No es para cobrarse: es para ver si van parejos con lo que le entra a cada uno.
- **Configuración · El presupuesto y los datos del hogar:** Aquí se cambia lo que entra, el ahorro y cuánto planean gastar. Lo que cambies lo ven los dos. (Si falta la otra persona: *Con el código de Mi hogar se une la otra persona.*)

**Agregado al construir:** si el formulario marca un error, el globo se queda. Con tres personas dice *Los demás también lo verán* y *lo ven todos*.

**Qué cambió:** `js/ayudas.js`, nuevo; cinco llamadas y una fila en `ui.js`; `.globo` en `componentes.css`. No se guarda nada en el hogar ni cambian las reglas.

**Evidencia (simulada, no de campo):** 63 comprobaciones nuevas (`pruebas/ayudas.js`), a 330 y 390 px: las nueve, que quepan, una sola vez, por persona, con error, al reabrir, hogares de una y tres personas, y un teléfono que no deja guardar. Las demás de `pruebas/` y la comparación con `v2-89`, sin fallas. *Límites:* Chrome, no Safari. Con la franja *Aún no tienen presupuesto*, el globo de Gastos queda al borde de abajo y hay que bajar para leerlo.

**Pendientes.**
- **Validar con alguien nuevo:** que Anny entre sin explicación y diga qué haría primero. Es *hipótesis* que los títulos basten.
- A los hogares que ya usan la app también les salen, una vez.
- Siguen los de la Fase 125.

**Cierre de la sesión (23 dic):** `v2-86` a `v2-90` están en el repo y las reglas de la `v2-87` son las últimas publicadas. Del Planeador solo faltan los avisos al otro celular (DA-47).

**Pendiente en campo, todo junto** (reemplaza las listas de las Fases 118 a 126):
- **Los dos iPhone en build 90** antes de seguir con las deudas.
- **Modo avión:** pagar una deuda y guardar en una meta sin conexión, y verlo llegar al otro celular. Nada de esto se ha visto fuera de la prueba simulada.
- **Anny, sin explicación:** anotar un gasto, un pendiente y un pago. Lo que pregunte es lo que se corrige primero.
- **La línea en *Cómo vamos*** y los globos, en Safari.
- **Antes del 1 de enero:** todas las tarjetas creadas, con su dueño, y las cuotas en ⚙️ Configuración.
- **En enero:** la revisión de 2027 y la meta del año, juntos. Después, quitar `?revision`.
- **De antes:** unirse a un hogar con otra persona, y los cinco gastos del 14 de mayo por menos de 1.000 pesos (Fase 100), el aviso de carga de las cuotas (Fase 104) y las decisiones de Pendientes sin confirmar (Fase 115).

**Para arrancar la próxima sesión:**
1. Canario: `organiza2-v2-90`.
2. Lo que salga de la prueba en los iPhone. Los hallazgos se corrigen antes de abrir algo nuevo.
3. Avisos por la web (DA-47, punto 2): sigue siendo *hipótesis*. Primero, cuánto puede costar el plan Blaze y cómo ponerle una alerta de gasto; después, una prueba mínima en el iPhone de Jaime; solo si funciona, el diseño.
4. Con fecha: la revisión, desde el 1 de enero, y el colegio, el lunes 18.

---

## Fase 127 — Revisión de competencia y oportunidades (20 a 24 dic 2026)

**Origen (Jaime):** anuncios de apps parecidas que le salieron en Instagram, uno por uno, y la pregunta de en qué se diferencia Organiza2 y qué ventajas tendría. Sesión de investigación: **no produce código.**

**Qué se hizo:** se revisaron más de quince apps a partir de sus posts, webs, fichas en App Store y Google Play y notas de prensa. Ninguna se probó por dentro. El resultado vive en `docs/producto.md` §3 (*Panorama Competitivo — Diciembre 2026*) y los candidatos en §10.5. El panorama de agosto queda marcado como histórico.

**Hallazgos** (*hipótesis*, salvo lo marcado):
- Registrar gastos sin esfuerzo (WhatsApp, voz, Apple Pay) ya es lo mínimo esperado: al menos ocho apps lo hacen por WhatsApp.
- "Todo en un solo lugar" ya no diferencia: FamilyWall, FamilyLog, FamilyApp y Habit+ Family lo dicen.
- Ninguna mostró la conexión entre plata y casa: el evento con su gasto, la deuda como plan mensual, el año colombiano.
- Ninguna publica cuántas parejas siguen activas los dos. Es la cifra que Organiza2 puede medir.
- *Confirmado en código:* ingresos por quincena no existe en Organiza2, aunque estaba en la tabla de agosto como vacío del mercado; deudas y cuotas no guardan día de pago.

**Corrección durante la sesión:** el asistente afirmó primero que las apps de la competencia tratan a la pareja solo como deudas entre dos, y después que el espacio de Organiza2 era "unir la plata con la vida de la casa". Monairo y FamilyApp contradijeron las dos cosas; quedó afinado en §3.

**Mientras tanto:** en otras sesiones del 21 y 22 se diseñaron y construyeron la hora y lo semanal de Pendientes (Fase 115, `v2-81`), dos de los huecos que marcó esta revisión. Queda la repetición mensual y anual.

**Avisos (consulta del 23):** los dos que salen de la revisión, al otro celular y antes de un cobro, usan la misma pieza: Cloud Functions con Firebase Cloud Messaging, en plan Blaze, a la PWA instalada en iOS 16.4 o posterior. Sigue lo de la Fase 126: costo de Blaze y alerta de gasto, luego prueba mínima en el iPhone de Jaime, y solo si funciona, el diseño. Riesgos anotados: Anny tiene que tener la app instalada; el permiso en iOS se pide una sola vez; en iOS el registro puede perderse solo; Cloud Functions trae Node y npm, en carpeta aparte (DA-30).

**Documentación puesta al día (24 dic)**, contrastada con el código de `v2-90`:
- `REGLAS_IA.md`: el invariante de pantallas nombraba *Tab Resumen*, que ya no existe; ahora dice Hoy, *Cómo vamos*, Análisis y el panel ⚙️. El de stack aclara que npm queda fuera de la app, no fuera del repo: las pruebas ya usan Node y las funciones de DA-30 lo usarían. **Hay que volver a pegar la Parte II entera en claude.ai.**
- `SKILL.md`: el Planeador ya no "viene después"; *Perfil del hogar* hablaba de cuatro flags en P1.5, que DA-39 reemplazó; el Semáforo ya no es lo que responde *cómo vamos* (DA-46). Vocabulario nuevo: Reto, *Cómo vamos*, Pendientes, *Me encargo*, Metas, Revisión del año. Se suma `pruebas/`. **Si el skill está subido a claude.ai, hay que subirlo de nuevo.**
- `README.md`: la estructura no tenía los archivos de Pendientes, Metas, reto, revisión y ayudas, ni `pruebas/`; `admin.html` ya no es del piloto (DA-33).
- `contexto_maestro.md`: una frase decía que el Planeador venía después.
- `producto.md`: cabecera, que seguía en junio y con el piloto activo.

**Hoja de ruta (24 dic):**
- La fila de v2.4 había crecido a más de cuarenta hitos en una celda, con la historia que ya está en la bitácora. Quedó en lo hecho por DA, lo que falta validar en campo y lo que falta construir. Pasa a *En pausa mientras va v3.0*.
- El indicador *los dos activos* sale de §10.5 y entra como fila propia, *Al terminar v3.0*, antes de TestFlight (Jaime eligió esa opción entre tres: dentro de v3.0 o dejarlo en v3.2). Antes de construirlo, resolver la doble definición de "hogar" en `admin.html`.

**Pendientes:**
- Nada nuevo antes de la prueba en los dos iPhone (Fase 126).

---

## Fase 128 — Diseño de los avisos (25 dic 2026)

**Origen (Jaime):** cerrar el diseño de los dos avisos de la Fase 127, al otro celular y antes de un cobro. Solo diseño: la app sigue en `organiza2-v2-90`, igual en el repo y en la copia de trabajo al arrancar.

**En qué punto va el orden de la Fase 126:** la prueba mínima en el iPhone **no se ha hecho**: ninguna fase la registra y el código no tiene nada de avisos (*confirmado en código*). Si Blaze está activo no se ve desde el repo. El diseño se adelantó por pedido de Jaime; no se construye nada sin la prueba.

**Hallazgo que cambia el orden:** lo incierto se puede probar sin Blaze y sin Node. La consola de Firebase manda mensajes de prueba a un celular (*según documentación*). La prueba queda en dos: **A**, si llega al iPhone, sin costo y antes de ratificar; **B**, si el servidor lo manda solo, con Blaze.

**Propuesta (DA-54), sin ratificar:** `docs/propuestas/avisos.md`, con ocho decisiones en A/B/C, los textos, los datos, las reglas y el orden de construcción. Mockup por aprobar: `docs/mockups/avisos.html`. En corto:
1. Al momento, solo un pendiente nuevo para hoy o mañana, y *Me encargo* a quien lo anotó.
2. Un resumen a las 7 p. m. con lo de mañana. Sin nada, no llega.
3. El día de pago se pone en la tarjeta de la deuda. El SOAT y los demás gastos con mes no ganan un campo: la app pregunta el día al acabar el mes anterior y queda como pendiente.
4. El permiso se pide en Pendientes, y primero pregunta la app.
5. Sin horario silencioso.
6. Textos sin montos.
7. `celulares/`, `avisados/` y `dia` en la deuda.
8. El servidor en un repo propio, publicado con GitHub Actions.

**Otros hallazgos:**
- *Confirmado en código:* *Deshacer* después de borrar crea de nuevo el pendiente con el mismo id, y avisaría dos veces; por eso `avisados/`. `mergeItem` solo conserva los campos que conoce, así que un *día* en el presupuesto se podría perder. Las reglas de hoy aceptan un `dia` cualquiera en una meta, sin validarlo.
- *Según documentación:* FCM está cambiando los tokens por el FID, que pide un SDK más nuevo que el 9.23 de la app (DA-4). La alerta de presupuesto no frena el gasto, pero Firebase ya tiene un tope que pausa Cloud Functions.
- *Reportado por otros, sin probar:* hay iPhone que dejan de recibir avisos sin que nadie los apague.
- **Choque entre documentos:** DA-30 pone las funciones en el repo del empaque nativo, que no existe, y `REGLAS_IA.md` dice *en carpeta aparte*. Lo resuelve la decisión 8.

**Evidencia (simulada, no de campo):** el mockup corre el código de la `v2-90` con los cambios encima. En Chrome, los siete casos sin errores y sin desbordes a 330 px, también en un hogar de una persona. Reglas: 29 comprobaciones sin fallas en targaryen. *Límites:* ni Safari, ni Firebase real, ni un solo aviso de verdad.

**Pendientes:**
- **Prueba A en el iPhone de Jaime.** Qué necesita y cómo se hace: `docs/propuestas/avisos.md` §1.
- Jaime: aprobar el mockup y los textos, y ratificar las ocho decisiones o cambiarlas.
- Al ratificar: pasar la DA-54 a `arquitectura.md`, ajustar DA-30 y §1, y actualizar los dos candidatos de `producto.md` §10.5. Hoy no se tocaron.
- Sigue la prueba en los dos iPhone de la Fase 126, antes de construir algo nuevo.

---

## Fase 129 — Avisos: la Prueba A en el iPhone, y los pagos cambian de lugar (26 dic 2026)

**Origen (Jaime):** hacer la prueba mínima que faltaba en la Fase 128. Sin código de la app: sigue en `organiza2-v2-90`.

**Cómo se hizo:** una página aparte, en el repo nuevo `organiza2/prueba-avisos`, con la clave pública de *Certificados push web*. Los avisos salieron de la consola de Firebase con *Send test message*. Ni Blaze ni Node.

**Resultado, *confirmado en campo*** (iPhone de Jaime, 4G, modo de bajo consumo):
- Llega usando otra app y con el celular bloqueado.
- Llega después de reiniciar, sin abrir la app.
- Al tocarlo abre la app instalada, no Safari.
- Dos envíos, dos llegadas.

**Falta:** el domingo 27 y el martes 29, sin abrir la página ni tocar los avisos. Hasta entonces la Prueba A **no está aprobada**: lo que otros reportan es que el registro se pierde con los días.

**Aprendido:** el iPhone agrega solo el nombre de la app debajo del título, así que no va en los textos. La consola acepta el token de hoy y el FID nuevo.

**Cambia la decisión 3 de la DA-54.** Jaime dudó de que avisar deudas diera paz mental. Lo que quita carga es saber que algo vence, no recordar que se debe. Los pagos pasan a ser pendientes de cada mes, para cualquier pago, y la deuda no gana ningún campo. Quedó en `docs/propuestas/avisos.md`, y el caso del día de pago salió del mockup `docs/mockups/avisos.html`.

**Cambia el orden:** los avisos van después de la semana (Fase 130).

**Pendientes:**
- Jaime: enviar los avisos del 27 y del 29, y anotar el resultado en `avisos.md` §1.
- Con la Prueba A aprobada: ratificar la DA-54.

---

## Fase 130 — Con qué abre la app: la semana de cada uno (26 dic 2026)

**Origen (Jaime):** *la portada de cada miembro del hogar sería el resumen de la semana*. Salió de la conversación de los pagos. Solo diseño.

**Se separa en dos propuestas,** por pedido de Jaime: los avisos (`docs/propuestas/avisos.md`, DA-54) y la semana (`docs/propuestas/semana.md`, DA-55). Cada una sigue en su propio chat.

**Propuesta (DA-55), sin ratificar.** Mockup: `docs/mockups/semana.html`. En corto:
1. La app abre en *Semana*: los próximos 7 días, con lo de uno y lo que nadie ha tomado. Lo del otro, en una línea plegada.
2. *+ Gasto* arriba, a un toque. Sin nada anotado, sigue abriendo en Gastos.
3. La pestaña *Hoy* pasa a *Inicio*, y *Pendientes* a *Semana*.
4. Algo se puede repetir **cada mes**, y saltarse un mes.
5. *Me encargo* pregunta si es solo esta vez o siempre.

**Lo que mostró el mockup:** *+ Gasto* flotando abajo tapaba los *Me encargo*; pasó arriba. *Te encargas tú* en cada fila sobraba; quedó *Tuyo*.

**Hallazgos, *confirmado en código*:** las reglas de hoy rechazan un pendiente de cada mes, porque exigen `fecha` o `dias`: las nuevas se publican antes que la app. Una app sin actualizar no lo muestra, pero no se daña.

**Evidencia (simulada, no de campo):** los seis casos en Chrome, sin errores ni desbordes a 330 px, vistos como Jaime, como Anny y en un hogar de una persona. Reglas: 32 comprobaciones sin fallas en targaryen. *Límites:* ni Safari, ni Firebase real.

**Pendientes:**
- Que Anny vea el mockup sin explicación, y decidir con ella qué pasa con un atraso del otro.
- Jaime: ratificar la DA-55 y los textos, o cambiarlos.
- Al ratificar: pasar la DA-55 a `arquitectura.md`, anotar el cambio en DA-48 y construir en dos entregas, antes del lunes 18 de enero (`semana.md` §6).

---

## Fase 131 — La DA-55, ratificada (26 dic 2026)

**Jaime ratificó la DA-55** con el mockup ajustado, `docs/mockups/semana.html`, y los textos de `semana.md` §4. Solo diseño: la app sigue en `organiza2-v2-90`, igual en el repo y en la copia de trabajo.

**Lo que cambió frente a la Fase 130:**
1. **El módulo se sigue llamando Pendientes** y *Tu semana* es el título adentro. Jaime dudó del nombre *Semana*: ahí también están *Más adelante* y *Ya está*. *Planeador* se descartó porque ya nombra toda la v3.0.
2. **Sin número en el módulo y sin *+ Gasto*,** por pedido de Jaime. Anotar un gasto queda a un toque más que hoy.
3. **La pantalla no se mueve sola al abrir.** El teléfono recuerda si el hogar ya anotó algo.
4. **Pasar algo a *Cada mes*, o corregirle el día, cuenta desde la próxima vez,** y lo ya hecho sigue hecho.
5. **Un atraso del otro** queda escondido en su línea. Jaime de acuerdo; falta Anny.

**Hallazgos, *confirmado en el mockup* (versión de la Fase 130):**
- Abría en Gastos y saltaba a la semana al llegar los datos: con internet lento, sacaba a la persona con el gasto a medio escribir.
- Pasar algo viejo a *cada mes, el 24*, un día 26, lo mostraba atrasado de una vez. Y correrle el día a un pago ya hecho lo volvía a pedir.

***Confirmado en código*:** `analisis.js` y el globo de *¿Quién pagó?* en `ayudas.js` también dicen *en Hoy*. No estaban en la lista de lo que se toca.

**Evidencia (simulada, no de campo):** los ocho casos del mockup en Chromium, a 330 px, sin errores ni desbordes; y escribir un gasto mientras llegan los datos. *Límites:* ni Safari, ni Firebase real. Las 32 comprobaciones de las reglas son anteriores al punto 4: que acepten mover `hechos`, `encargos` y `saltos` en una sola escritura es *hipótesis*.

**Pendientes:**
- Que Anny vea el mockup sin explicación, y si quiere enterarse de un atraso de Jaime. Si quiere, la línea lo dice y se ajusta la DA-55.
- Construir la primera entrega, la semana: sin datos ni reglas nuevas (`semana.md` §6).
- Antes de la segunda, probar las reglas con el punto 4 y publicarlas antes que la app.
- `REGLAS_IA.md` y `ui_guide.md` cambian al construir, no antes: hoy la app todavía dice *Hoy*.

---

## Fase 132 — La semana al abrir y los pagos de cada mes, en código (`v2-91`) (26 dic 2026)

**Origen (Jaime):** *deberíamos dejar lista la app con estos cambios para probar en el celular*. La DA-55 se construyó completa, en una sola versión y no en las dos entregas de `semana.md` §6. Canario al arrancar: `organiza2-v2-90`, igual en el repo y en la copia de trabajo.

**Qué cambió:** `js/pendientes.js`, `css/pendientes.css`, `index.html`, `docs/firebase-rules.json`; un globo en `js/ayudas.js`, y *Hoy* por *Inicio* en los textos de `analisis.js`, `ayudas.js` y `presupuesto.js`.

**Las reglas se publican antes que la app.** Con las de la `v2-87`, guardar algo de cada mes o *Siempre* dice *No se pudo guardar el último cambio*; lo demás funciona. Las nuevas aceptan todo lo que ya había.

**Lo que se agregó al construir, sin estar en el mockup:**
- **El globo de Pendientes** ahora empieza con *Toca + ¿Qué hay que hacer?*, porque el formulario está plegado.
- **Saltarse un mes que no es este lo nombra:** *En enero no toca*. Desde *Más adelante*, *Este mes no toca* mentía.
- **Lo recién guardado queda a la vista** también si es de otra persona: se abre su línea.
- Un texto más con *Hoy*: el de *¿Quién pagó?* vacío. Ahora dice *Los gastos anotados en Inicio aparecerán aquí*.

**Evidencia (simulada, no de campo):** `pruebas/semana.js`, nueva, 80 comprobaciones con el reloj fijo: dos teléfonos, qué ve cada uno, cada mes en febrero y en cambio de año, atrasos, cambiar el día, sin conexión, en qué abre, un hogar de una persona, reglas viejas y reglas nuevas. Mover `hechos`, `encargos` y `saltos` en una sola escritura, que era *hipótesis*, pasa las reglas en targaryen. Las demás de `pruebas/`, sin fallas, y la regresión contra la `v2-90` también. *Límites:* ni Safari, ni Firebase real.

**En las pruebas:** `regresion.js` ya no compara Pendientes, que cambió entera; `ayudas.js` fallaba en *Metas: se va y abre la ventana* también en la `v2-90`, por no esperar a que el globo se quitara, y ahora espera.

**Pendiente en campo:**
- Publicar las reglas, y después el push. Los dos iPhone en build 91.
- **La primera vez, cada celular abre en Gastos;** desde la segunda, en Pendientes.
- Anny, sin explicación: si entiende *Jaime se encarga de…* y si quiere enterarse de un atraso.
- Anotar los pagos reales de la casa y tomar cada uno los suyos con *Siempre*.
- Si molesta el toque de más para anotar un gasto.
- **Volver a pegar la Parte II** (`REGLAS_IA.md`) en claude.ai: cambió *Hoy* por *Inicio*.
- Avisos (DA-54): la Prueba A del 27 y del 29.

---

## Fase 133 — *Tu semana* se distingue de lo demás (`v2-92`) (26 dic 2026)

**Origen (Jaime, en su iPhone con la `v2-91`, *confirmado en campo*):** *siento que la semana se funde con todo lo demás*. Propuso darle color, como a los retos.

**Diagnóstico:** el color era la mitad. En la misma tarjeta estaban la semana, lo de Anny, *Más adelante* y *Ya está*, con el mismo peso.

**Decisión:** la franja del título, con ícono, como la del reto, y lo que no es la semana de uno en su propia caja, sin fondo. Mockup aprobado: `docs/mockups/semana.html`.

**Descartadas, contra la guía de UI:** la franja en `--color-accion`, porque ese verde es del botón principal y de la sub-pestaña elegida, y parecería un botón; toda la caja en verde claro, porque ese fondo dice *va como se planeó* y quedaría detrás de *Quedó pendiente*; y un borde verde, porque dice *seleccionado*. El asistente recomendó la primera antes de leer la guía y se corrigió cuando Jaime preguntó qué decía.

**Qué cambió:** `js/pendientes.js`, `css/pendientes.css` y una caja en `index.html`. No cambian los datos ni las reglas.

**Evidencia (simulada, no de campo):** `pruebas/semana.js`, 81 comprobaciones, y las demás de `pruebas/`, sin fallas. *Límite:* no se vio en Safari.

**También hoy:** las reglas de la Fase 132 están publicadas (lo dice Jaime; falta verlo guardando un pago de cada mes), y `SKILL.md` quedó al día.

**Pendiente en campo:** build 92 en los dos iPhone y lo de la Fase 132. Además, con una semana llena, si lo de Anny queda demasiado abajo.

---
