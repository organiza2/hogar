# Planeador Organiza2 v3.0 — Diseño de sesión (agosto 2026)

**Ubicación sugerida:** `docs/propuestas/planeador.md` — carpeta nueva para diseños ya mockeados y ratificados que aún no pasaron a DA formales ni a código. Sin número de versión en el nombre: si el diseño cambia, este archivo se actualiza en vez de crear una copia nueva.

**Este documento es autónomo.** No requiere pegarse dentro de otro archivo ni fragmentarse — se agrega tal cual al repo.

> **Estado al 23 dic 2026: en construcción.** Pendientes (`v2-83`), Metas (`v2-85`) y *Salir de una deuda* (`v2-86`) ya están en la app; faltan los avisos (DA-47). Jaime lo quiere listo para el año escolar. Lo que cambió desde agosto, y manda sobre el texto de abajo:
>
> - **La Regla de Validación ya no lo frena** (`producto.md` §9): construir y validar son decisiones distintas. La sección 0 queda como histórico.
> - **Va en la app web, sin cuenta de Apple** (DA-47). Los avisos sí entran, como último paso, si la prueba en el iPhone funciona: reemplaza la fila *¿Notificaciones push?* de la sección 3.
> - ***Cómo vamos* ya no es la pantalla de agosto** (DA-46): es la tarjeta del reto. El mockup le agrega *Pendientes* y *Metas*; Pendientes ya está decidido (DA-48) y Metas también (DA-49).
> - **El diseño visual del mockup es anterior a la guía** (`docs/ui_guide.md`, DA-41): al construir mandan los componentes de la guía.
> - **Las metas de ahorro y el colchón para imprevistos** (DA-43) hablan de la misma plata. Decidirlos sin que la app muestre dos cuentas distintas del ahorro.

---

## Pendientes: diseño vigente (21 dic 2026)

**Manda sobre todo lo que las secciones 1 a 6 digan de Recordatorio, Compromiso y `items/`.** Lo de Metas lo reemplaza *Metas: diseño vigente*. Mockup: `docs/mockups/planeador-pendientes.html`, hecho con el CSS de `v2-77`.

| Parte | Estado |
|---|---|
| Dónde va (DA-48) | ✅ Ratificado por Jaime. Config ya está en la barra superior (Fase 110, `v2-80`). Pendientes va como módulo dentro de Hoy (Fase 115) |
| Textos, modelo de datos y reglas | ✅ En la app (Fases 115 a 117, `v2-83`), validados en parte. Con la lista vacía sale siempre *Sin pendientes para hoy ni mañana 🎉*, no el texto propuesto abajo |
| Prueba con Anny | 🟡 Le gustó la idea, pero pide que sea más sencillo y rápido de usar. Falta que pruebe la app |
| Fecha en que empieza el colegio | ✅ Lunes 18 de enero de 2027 |

**Cambios del 21 dic, después de oír a Anny. Mandan sobre lo que sigue en esta sección.** Mockup: `docs/mockups/pendientes-con-hora.html` (reemplaza a `hoy-con-me-encargo.html`, `planeador-pendientes.html`, `planeador-sencillo.html` y, en Pendientes, a `hoy-con-modulos.html`).

- **Crear sin ventana (ratificado por Jaime, opción A):** el campo siempre a la vista; tocar *Hoy* o *Mañana* ya guarda. *Otro día* pide la fecha.
- ***Me encargo* entra en la primera versión** (Jaime, 21 dic, al verlo en el mockup; ese mismo día se había decidido que no). Un toque en la lista. En lo semanal vale **solo para esa fecha**, con lo que queda resuelta la pregunta abierta 1. Se suelta con *Deshacer* o, al abrir el pendiente, con *Ya no me encargo*. No aparece en un hogar de una persona.
- **Modelo:** `encargado: uid` pasa a `encargos/{AAAA-MM-DD}: uid`, por fecha, como `hechos`. El modelo y las reglas de abajo ya lo tienen.
- **Por confirmar con el mockup:** *Semanal* a la vista, como cuarto botón, y los módulos dentro de Hoy, con el número de pendientes: *Pendientes · 3*.
- **La hora entra** (Jaime, 21 dic): se había dejado por fuera, escrita en el título. Es opcional, vale también para lo semanal y sirve para ordenar el día y, después, para los avisos. Se guarda como `hora: "HH:MM"`, de 24 horas. **Se reconoce al escribir** (ratificado por Jaime): *reunión de padres 7 am* muestra *7:00 a. m.* debajo del campo, con ✕ para quitarla, y sale del título al guardar. También se pone o se cambia al editar. **Nunca se guarda una hora que la persona no haya visto.** Reglas:
  - Cuenta con *am* o *pm*, con dos puntos, con *de la mañana, tarde o noche*, *al mediodía*, o con *a las 3* si ahí termina la idea. *Recoger a las 2 niñas* y *3 cuadernos* no son horas.
  - Sin *am* ni *pm*, de 7 a 11 es de la mañana y de 12 a 6, de la tarde (*hipótesis*); al lado sale *Es a. m.* o *Es p. m.* para corregir con un toque.
  - En la lista, lo que tiene hora va primero y en orden.
- **Metas:** en la app (DA-49, Fases 119 y 120, `v2-85`). Ver *Metas: diseño vigente*.
- **Salir de una deuda:** en la app, como un tipo de meta (Fase 122, `v2-86`). Decisión y razones: DA-50. Mockup: `docs/mockups/salir-de-una-deuda.html`. Las personales: DA-51.

**Dónde va.** Pestaña propia, después de Hoy. Config pasa a la barra superior como ⚙️, a la derecha del nombre. Hoy gana una línea, *3 pendientes para hoy · Ver ›*. *Cómo vamos* no se toca (DA-46).

**Sin tipos.** No se elige entre Recordatorio y Compromiso: se escribe qué hay que hacer y para cuándo. Lo que tiene fecha queda hasta marcarlo. Lo semanal no se acumula: si pasó el martes, vuelve el martes siguiente.

**Textos propuestos**

| Lugar | Recomendado | Alternativa |
|---|---|---|
| Nombre | Pendientes | Por hacer |
| Crear | ＋ Agregar pendiente | ＋ Anotar algo |
| Preguntas | ¿Qué hay que hacer? · ¿Para cuándo? | ¿Qué no se les puede olvidar? |
| Cuándo | Hoy · Mañana · Otro día · Cada semana | — |
| Atrasado | Les quedó pendiente (Solo: Te quedó pendiente) | Sin hacer |
| Tomarlo | Me encargo → *Se encarga Anny* | Yo lo hago |
| Hecho | Ya está | Hecho |
| Lista vacía | Lo que anoten aquí lo ven los dos, y nadie tiene que acordarse solo. (Solo: Lo que anotes aquí deja de estar solo en tu cabeza.) | Nada pendiente |

**Modelo de datos propuesto**

```
hogares/{codigoHogar}/pendientes/{id}/
  titulo                      hasta 80 letras
  fecha: "2027-01-12"         una de las dos, nunca ambas
  dias:  "ma,ju"              se repite cada semana
  hora: "19:30"               opcional
  por: uid, en: ms            quién lo anotó y cuándo
  encargos/{AAAA-MM-DD}: uid  opcional, quién se encarga ese día
  hechos/{AAAA-MM-DD}/ { por: uid, en: ms }
```

- Las fechas son texto del calendario del teléfono, no un instante: `toISOString` salta de día a las 7 p. m. en Colombia.
- `pendientes/` y no `items/`: *ítem* ya es del presupuesto. Al diseñar Metas, revisar también `metas/`, a una letra de `meta/`.
- **Por fuera de esta versión:** gasto asociado y pendientes sin fecha.
- **Al construir:** los avisos de `offline.js` solo hablan de *gastos*.

**Reglas de Firebase propuestas.** Van dentro de `$codigoHogar`, como nodo `pendientes`. Con `encargos` por fecha y `hora`, 68 comprobaciones sin fallas en un simulador (targaryen), no en Firebase real (Fase 113). Se publican en la consola **antes** que el código: con las de hoy, crear un pendiente falla. `docs/firebase-rules.json` se actualiza ese día.

```json
"pendientes": {
  "$id": {
    ".write": "auth != null && root.child('hogares').child($codigoHogar).child('miembros').child(auth.uid).exists()",
    ".validate": "newData.hasChildren(['titulo','por','en']) && ((newData.hasChild('fecha') && !newData.hasChild('dias')) || (!newData.hasChild('fecha') && newData.hasChild('dias')))",
    "titulo": { ".validate": "newData.isString() && newData.val().length > 0 && newData.val().length <= 80" },
    "fecha": { ".validate": "newData.isString() && newData.val().matches(/^20[0-9][0-9]-(0[1-9]|1[0-2])-(0[1-9]|[12][0-9]|3[01])$/)" },
    "dias": { ".validate": "newData.isString() && newData.val().matches(/^(lu|ma|mi|ju|vi|sa|do)(,(lu|ma|mi|ju|vi|sa|do))*$/)" },
    "hora": { ".validate": "newData.isString() && newData.val().matches(/^([01][0-9]|2[0-3]):[0-5][0-9]$/)" },
    "por": { ".validate": "newData.isString() && root.child('hogares').child($codigoHogar).child('miembros').child(newData.val()).exists()" },
    "en": { ".validate": "newData.isNumber()" },
    "encargos": {
      "$fecha": {
        ".validate": "$fecha.matches(/^20[0-9][0-9]-(0[1-9]|1[0-2])-(0[1-9]|[12][0-9]|3[01])$/) && newData.isString() && root.child('hogares').child($codigoHogar).child('miembros').child(newData.val()).exists() && newData.parent().parent().child('titulo').exists()"
      }
    },
    "hechos": {
      "$fecha": {
        ".validate": "$fecha.matches(/^20[0-9][0-9]-(0[1-9]|1[0-2])-(0[1-9]|[12][0-9]|3[01])$/) && newData.hasChildren(['por','en']) && root.child('hogares').child($codigoHogar).child('miembros').child(newData.child('por').val()).exists() && newData.child('en').isNumber() && newData.parent().parent().child('titulo').exists()"
      }
    }
  }
}
```

**Preguntas abiertas**

1. *Me encargo* en algo semanal: el mockup lo aplica a todas las semanas. Si los dos se turnan, hay que guardarlo por fecha.
2. **Prueba con Anny:** el mockup nuevo con `#anny` al final de la dirección. Se le pide, sin explicar nada: *«anota que mañana hay que llevar la lonchera»*. Mirar dónde se detiene, si encuentra la pestaña desde Hoy y si encuentra lo que guardó. Reemplaza a `planeador-anny.html`, que todavía pide elegir tipo.

**Orden de construcción:** ~~Config a la barra superior, en una versión propia~~ (Fase 108) → reglas de Firebase → Pendientes.

---

## Metas: diseño vigente (21 dic 2026)

**Manda sobre lo que las secciones 1 a 6 digan de Metas.** Decisión y razones: DA-49. Mockup: `docs/mockups/metas-para-construir.html` (reemplaza a `metas.html`).

**Construida en `v2-84`** (bitácora, Fase 119) y ajustada en `v2-85` (Fase 120; mockup `docs/mockups/metas-corregir.html`), por validar en campo.

**Modelo de datos** (confirmado al construir)

```
hogares/{codigoHogar}/metas/{id}/
  nombre                      hasta 40 letras
  monto, ya                   lo que necesitan y lo que ya tenían
  para: "2027-06"             mes y año
  imprevistos: true           solo si es el colchón
  cumplida: ms                solo si la pasaron a mano
  por: uid, en: ms
  aportes/{idGasto}/ { monto, fecha, por }
  usos/{id}/         { monto, que, fecha, por, en }
  pasos/{id}/        { titulo, hecho }
```

- *Guardar plata* escribe en una sola operación el gasto de Ahorro en `daily`, con `meta: id`, y su copia en `aportes`, con el mismo id. La copia evita leer todos los gastos de todos los años para sumar una meta.
- **Riesgo de esa copia:** editar o borrar ese ahorro desde Hoy tiene que cambiar los dos lados a la vez. Lo resuelve `gastoYAporte` (Fase 119).
- Borrar una meta no borra lo guardado: sigue siendo ahorro de esos meses.
- `metas/` queda a una letra de `meta/`. Cuidado al escribir rutas y reglas.

**Abierto**

1. Una meta para imprevistos en un hogar que ya tenía plata en *Fondo Emergencia*: la persona la escribe en *¿Ya tienen algo guardado?*, y desde la Fase 119 la ventana lo dice al marcar *Es para imprevistos*. Ver en campo si basta.

**Resuelto el 21 dic:** el colchón y las metas cumplidas (DA-49, puntos 6 y 7).

**Reglas de Firebase:** en `docs/firebase-rules.json`, nodo `metas`. 54 comprobaciones sin fallas en targaryen, no en Firebase real, incluido guardar plata en los dos lados a la vez: si la meta ya no existe, tampoco queda el gasto.

---

**Compañero de este documento:** el mockup interactivo `docs/mockups/planeador.html` construido en la misma sesión. Este documento explica el razonamiento y la lógica; el mockup es la referencia visual y de comportamiento real — ninguno de los dos reemplaza al otro.

---

## 0. Ratificación: ruptura consciente de la Regla de Validación

La Regla de Validación (`docs/producto.md` §9) establece que Planeador y Alimentación no se construyen hasta cumplir los criterios de salida del piloto de Finanzas v2.3. A la fecha de esta sesión, **ese criterio no se ha cumplido** — ningún hogar del piloto ha tenido dos miembros simultáneamente activos.

Jaime decidió romper la regla conscientemente, como product owner, con el motivo nombrado explícitamente: presión competitiva observada (FamilyWall invirtiendo en publicidad en español dirigida al mismo mercado). Esa presión fue evaluada en la sesión y **no se consideró, por sí sola, motivo suficiente** — Organiza2 mantiene diferenciales estructurales que FamilyWall no resuelve (frecuencia latina, servicio doméstico, modelo de pareja no-Todoist), respaldados con evidencia de reseñas reales de usuarios de FamilyWall pidiendo justamente lo que este diseño ya resuelve.

La decisión de avanzar de todos modos es legítima y quedó tomada. El riesgo se nombra explícito, no se esconde: **se diseñó una especificación funcional casi completa sin que ninguna familia real haya usado un solo día el Planeador.** Esto no exime de la Regla de Mockup — antes de escribir código de producción, este diseño debe mostrarse a Anny sin el contexto acumulado de la sesión, y su reacción cruda debe pesar más que cualquier razonamiento adicional entre Jaime y Claude.

---

## 1. Modelo de datos completo

> **Histórico en lo de `items/`:** lo reemplaza *Pendientes: diseño vigente*. Sigue vigente lo de `metas/`.

```
hogares/{codigoHogar}/
  items/
    {itemId}/
      tipo: "recordatorio" | "compromiso"
      titulo: string
      fecha: timestamp
      metaId: string | null

      gastoAsociado: { categoria: string, monto: number } | null   // solo Compromiso

      creadoPor: uid
      creadoEn: timestamp

      tomadoPor: uid | null        // reversible — "Me hago cargo"
      tomadoEn: timestamp | null

      resueltoPor: uid | null      // cierra el ciclo — "Ya está hecho"
      resueltoEn: timestamp | null

  metas/
    {metaId}/
      nombre: string
      ahorroObjetivo: number
      fechaObjetivo: string
      creadoPor: uid
      creadoEn: timestamp

      subpasos/
        {subpasoId}/
          titulo: string
          monto: number | null
          tomadoPor: uid | null
          resueltoPor: uid | null
          resueltoEn: timestamp | null
```

**Decisiones de modelo ratificadas en esta sesión:**

- Un ítem pertenece a una sola meta o a ninguna — `metaId` es singular, no arreglo. Ninguna familia real necesitó dos metas simultáneas sobre un mismo ítem; se generaliza solo si el piloto real lo pide.
- El progreso de una Meta es la suma automática de `subpaso.monto` donde `resueltoPor != null`. No existe un campo de "ahorro acumulado" editable a mano — evita que alguien tenga que actualizar un número aparte.
- El monto de cada sub-paso es libre — no se fuerza a cuadrar con `ahorroObjetivo`. Es un desglose informativo, no un presupuesto rígido.
- Los sub-pasos no están limitados a llevar gasto asociado — pueden ser recordatorios puros ("revisar fechas de vuelo").
- "Recordatorio" y "Compromiso" son los únicos dos tipos de `items/`. Meta es una entidad separada, con su propia colección — no un tercer valor de `tipo`.

---

## 2. Integración con Finanzas

**Principio:** Planeador lee de Finanzas, nunca escribe. Cero cambios al catálogo de categorías — DA-10 (regla de las tres piezas: `defD()`, `DAILY_ITEMS`, `migrateCategories()`) queda intacto.

```js
// Lee el aporte mensual ya configurado en Finanzas — no crea nada nuevo
function getAporteMensualAhorro(D, mesActual) {
  const catAhorro = D.categories.find(c => c.name === 'Ahorro');
  const item = catAhorro?.items.find(i => i.label === 'Ahorro Programado');
  return item ? calcPresupuestoBase(item, mesActual) : 0;
}

// Proyección informativa — no es un reparto financiero preciso
function proyeccionMeta(meta, aporteMensual) {
  const acumulado = sumSubpasosResueltos(meta);
  const falta = meta.ahorroObjetivo - acumulado;
  if (falta <= 0) return { completada: true };
  if (aporteMensual <= 0) return { proyeccion: null };
  const meses = Math.ceil(falta / aporteMensual);
  return { meses, texto: `Si todo el ahorro del mes fuera a esta meta: ${meses} meses` };
}
```

**Límite declarado, no resuelto:** con ≥2 metas activas compitiendo por el mismo `Ahorro Programado`, la proyección de arriba es una simplificación ("si todo fuera a esta meta"), no un reparto real entre metas. Repartir con precisión es una función que no se construye hasta que una familia real la pida — queda etiquetada como hipótesis, no como requisito de v3.0.

---

## 3. Decisiones sobre las preguntas abiertas de esta sesión

| Pregunta | Decisión | Razonamiento |
|---|---|---|
| ¿Metas en Análisis? | No. | Análisis es 100% histórico de Finanzas (Semáforo/Tendencia/Hormiga). Metas es forward-looking, ya tiene hogar en Cómo vamos → Metas. Duplicarlo repite el error ya documentado de la tabla de DA vieja en el contexto maestro. |
| ¿Notificaciones push? | No en v3.0. Badge pasivo al abrir la app (ya construido: conteo de Vencidos). | Cero infraestructura de notificaciones existe hoy — confirmado en código, sin Cloud Functions ni FCM. Requiere expandir el stack cerrado. iOS Safari PWA ya es frágil con Auth básico (Bug #45); push ahí sería más frágil todavía. Se revisita como decisión de arquitectura propia si el piloto real lo pide. |
| ¿Plan financiero según respuestas de Config? | Fuera de alcance del Planeador. | Pertenece al backlog ya existente de "Onboarding dinámico — post-piloto", dominio de Finanzas/Config. Mezclarlo aquí es scope creep. |
| Meta ↔ Presupuesto | Lectura, no escritura. Ver sección 2. | Evita categorías dinámicas — capacidad que no existe hoy — y respeta DA-10. |

---

## 4. Flujo de interfaz validado en mockup interactivo

> **Histórico en lo de Pendientes:** lo reemplaza *Pendientes: diseño vigente*. Dónde va Metas se decide de nuevo.

- **Principio transversal: Hoy actúa, Cómo vamos observa** — extiende DA-14 (hoy limitada a Finanzas) a Pendientes y Metas por igual.
- **Hoy → Pendientes:** formulario de creación (Recordatorio / Compromiso — Meta ya no es una opción aquí) con el test de decisión visible en cada botón ("Se cumple, y ya" / "Queda ahí hasta que lo cierren"), más la lista accionable de Vencidos/Próximos con "Me hago cargo" / "Ya está hecho" / "deshacer".
- **Hoy → Metas:** botón "+ Nueva meta" — colapsado si ya hay metas creadas, mostrado directo como formulario si el hogar no tiene ninguna todavía (estado vacío). Cards con sub-pasos, "+ Agregar paso", ciclo completo de resolución con recálculo de progreso y "faltan $X" en vivo.
- **Cómo vamos → Pendientes / Metas:** mismo contenido exacto, sin ningún botón — solo estado ("Sin tomar", "✓ Lo tomó Anny"), con una etiqueta visible de "Solo lectura — para actuar, ir a Hoy".
- Ítems etiquetados con una meta aparecen en ambos lugares: en la lista general de Pendientes (con una etiqueta visual de a qué meta pertenecen) y dentro del detalle de esa Meta — nada se oculta.

---

## 5. Huecos reales que este documento NO resuelve — nombrados a propósito

> **21 dic 2026:** para Pendientes, 5.1 y 5.2 tienen propuesta y 5.4 está decidido (DA-48). Los tres siguen abiertos para Metas.

Estos tres puntos no están completos. Etiquetarlos aquí es mejor que descubrirlos a mitad de una sesión de código:

**5.1 — Copy final de Recordatorio / Compromiso / Meta.** Durante la sesión se acordó explícitamente dejarlo pendiente (*"los mensajes... los dejamos pendientes, luego sacamos una lista de varias opciones"*) y nunca se cerró con una lista formal — solo se ajustaron algunas frases sobre la marcha (los subtítulos de test, algunos títulos de sección). Falta la ronda de opciones prometida antes de dar el copy por definitivo.

**5.2 — Reglas de seguridad de Firebase para `items/` y `metas/`.** Verificado en `firebase-rules.json`: **no existen hoy.** Ningún nodo de Planeador tiene `.read`/`.write` definidos. Hay que diseñarlas siguiendo el mismo patrón que ya usa el resto del árbol (`auth != null && miembro del hogar`), pero no se diseñaron en esta sesión — es trabajo de implementación, no de mockup.

**5.3 — El mockup es la referencia visual real, este documento no la reemplaza.** Cualquier detalle de espaciado, color exacto, o comportamiento de animación vive en `docs/mockups/planeador.html`, no en prosa aquí. Antes de implementar, hay que volver a ese archivo, no reconstruir desde la memoria de esta conversación.

**5.4 — Dónde van Pendientes y Metas en la app (21 dic 2026).** El mockup los pone como sub-pestañas en Hoy (se actúa) y en *Cómo vamos* (solo se mira). Con DA-46, repetirlos en *Cómo vamos* choca con *una pregunta por pantalla*. Se decide con opciones A/B/C y captura, después de oír a Anny.

---

## 6. Antes de escribir código de producción

> Para Pendientes manda la tabla de estado de *Pendientes: diseño vigente*. Esta lista queda para Metas.

0. **Preguntar a Jaime qué día empieza el colegio:** con esa fecha se cuadra el orden de las entregas.
1. Mostrar el mockup a Anny sin el contexto acumulado de la sesión — su reacción cruda pesa más que seguir puliendo entre Jaime y Claude.
2. Cerrar 5.1 (copy) con la ronda de opciones ya prometida.
3. Diseñar 5.2 (reglas de Firebase) como su propia tarea, no de pasada.
4. Decidir si el reparto de proyección entre múltiples metas activas hace falta — hoy es hipótesis, no confirmado.
5. Decidir 5.4: dónde van en la app.
6. Agregar a `docs/arquitectura.md` la extensión de DA-14 a Pendientes/Metas como una DA nueva y numerada, no como nota suelta en un documento de sesión.
