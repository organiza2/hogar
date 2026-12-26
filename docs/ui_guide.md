# 🎨 Organiza2 — Guía de UX/UI

> **Dueño de:** cómo se ve y cómo se comporta la interfaz de Organiza2. Principios de UX, estructura de pantalla, nombres y uso de los tokens, componentes y sus estados, iconografía y logo, tono de los textos en pantalla y lo que no se hace. Desde DA-41 también es dueño de las reglas de identidad que vivían en `.claude/skills/organiza2/SKILL.md` (DM Mono solo para números, el logo oficial, la Regla de Branding).
>
> **No es dueño de:**
> - los **valores**: viven en `:root` de `css/base.css`. Esta guía nombra cada token y dice para qué sirve; nunca copia un hex, un tamaño ni un radio. Un valor copiado aquí mentiría en silencio el día que cambie el CSS (lección de DA-25 frente a DA-28).
> - lo que es y no es el producto (`docs/contexto_maestro.md`), el criterio de trabajo y la pregunta rectora (`REGLAS_IA.md`), las decisiones con su razonamiento (`docs/arquitectura.md`), el estado y los tickets (`docs/producto.md`), lo que pasó (`docs/bitacora.md`).
> - la estructura de una pantalla concreta ya aprobada: es de su mockup en `docs/mockups/`.
>
> **Cambia** cuando cambia un componente o una regla de interfaz. Lo propone una sesión de diseño, lo aprueba un mockup.
>
> **Estado:** aprobada con su mockup (`docs/mockups/sistema-diseno.html`) en la sesión "Sistema de diseño" (17 dic 2026, DA-41, decisiones D1 a D12). Cambios G1 a G4 aprobados con `docs/mockups/ingresos-y-reto.html` (DA-42 y DA-43, 17 dic). El código la cumple desde la Fase 89, salvo las deudas anotadas aquí y los tokens de transición, capas y opacidad (DA-41).

---

## 0. Cómo leer esta guía

**Jerarquía ante un conflicto** (la regla de conflicto de REGLAS_IA aplicada a la interfaz): el código gana sobre todo, una DA gana sobre esta guía, y un mockup aprobado gana sobre esta guía **en la estructura y la jerarquía de su pantalla**, no en los valores. Los mockups son intención visual y jerarquía, no especificación de píxeles: el espaciado, el radio y el tamaño exactos son de los tokens.

Un conflicto no se resuelve inventando una variante: se señala y se ratifica antes de construir.

**Taxonomía.** Igual que en el resto de la documentación, una afirmación sobre lo que la app hace hoy es *confirmada en código*, *confirmada en campo* o *hipótesis*. Las reglas de esta guía no llevan etiqueta: son decisiones, y su origen se cita (DA, Fase, mockup).

---

## 1. Antes de diseñar una pantalla

Una pantalla nueva no es un diseño desde cero. La primera pregunta es **¿qué componente o patrón de esta guía ya resuelve esto?**

| Pregunta | Qué resuelve |
|---|---|
| **Carga mental** | ¿Qué tiene que entender o recordar el hogar para usar esta pantalla? ¿Se puede quitar algo de eso? (la pregunta rectora, `REGLAS_IA.md`) |
| **Pregunta** | ¿Qué única pregunta contesta o hace la pantalla? |
| **Acción** | ¿Cuál es la única acción principal? |
| **Patrón** | ¿Qué pantalla o componente existente se reutiliza? |
| **Marco** | ¿Página de la app o ventana? (§3) |
| **Estados** | Cargando · vacío · error · sin conexión · pendiente de sincronizar · hecho. Cada uno dibujado, no supuesto |
| **Tipo de hogar** | ¿Cambia el texto en Solo, En pareja y Familia? (§8) |
| **Teléfono** | ¿Cabe en 330 × 600 con el botón principal a la vista? |

Después viene la Regla de Mockup (`REGLAS_IA.md`): mockup → iterar → aprobación → código. **Un patrón que combina dos o más componentes de una forma nueva se ratifica dibujado con datos reales, no leído en prosa.**

---

## 2. Principios de UX

Todos salen de la pregunta rectora: **la carga mental se mide en lo que el hogar tiene que entender y recordar, no en lo que la app puede mostrar.**

1. **Lo que va bien se calla.** La pantalla muestra lo que pide atención y resume el resto en una línea tranquila. *Cómo vamos* enseña el reto y su paso de hoy; el detalle por categoría se abre en Semáforo (DA-46). Excepción: cuando la persona acaba de poner una cifra, sí se le dice que alcanza (las cuotas de las deudas, en el cierre de la revisión).
2. **Color antes que cifra, y nunca color solo.** *Una mamá mira colores, no números* (`contexto_maestro.md`). El color responde *¿cómo vamos?* de un vistazo, y siempre va con una palabra que dice lo mismo (*de más*, *quedan*, *✓ cumplido*). Ningún estado depende solo del color.
3. **Una pregunta y una acción principal por pantalla.** Es el invariante de `REGLAS_IA.md` llevado a la interfaz: a la vista hay un solo botón primario. Si aparecen dos, falta jerarquía.
4. **El botón principal siempre se ve.** En una ventana, el pie queda fijo y lo que hace scroll es el cuerpo (DA-40). Nada obliga a buscar cómo seguir.
5. **Nunca preguntar lo que la app ya sabe.** Se precarga lo que ya se contestó: el tipo de hogar, las categorías, el reto (DA-37). Se pregunta una vez y se reutiliza siempre.
6. **Siempre hay una salida sin culpa.** *Saltar por ahora*, *Lo hago después*, *Prefiero no decir*. Dejar algo para después no se castiga ni se recuerda con reproche.
7. **La app le habla al hogar, no a un usuario.** El texto cambia según el tipo de hogar y nombra a las personas (§8).
8. **Calma, no urgencia.** El verde es el color de la casa. El rojo dice que algo se pasó; no es decoración ni alarma. El aviso de versión dice *Hay una versión nueva lista*, no *Tu versión está desactualizada* (Fase 48).
9. **Registrar en segundos.** Lo diario (Inicio) se hace en menos de 10 segundos y con el mínimo de campos (`producto.md` §5). Lo que se configura una vez puede pedir más, pero va por partes.

---

## 3. Estructura de pantalla

### 3.1 Tres marcos, y solo tres

| Marco | Cuándo | Anatomía |
|---|---|---|
| **Página de la app** | Las tres pestañas (Inicio, Cómo vamos, Análisis) | Barra superior fija → avisos de franja (recordatorio, segundo miembro, sin conexión) → pestañas fijas → cuerpo de una sola columna con ancho máximo `--pagina-ancho`, que hace scroll con la página |
| **Panel** (`.panel`) | Configuración | Pantalla completa, encima de la pestaña: cabecera fija con el título y la ✕ → cuerpo de una columna con su propio scroll. Entra desde la derecha y se va hacia la derecha (§6.13) |
| **Ventana** | Entrada al hogar, onboarding, Reconfigurar, Actualizar, Cambiar el reto y los modales de Config | Velo sobre la app → ventana centrada de `--ventana-ancho` → **cabecera fija · cuerpo con scroll · pie fijo** (DA-40) |

El **login** es la única excepción: es página completa con una tarjeta (logo arriba, sobre `--color-crema`; beneficios; *Entrar con Google*), no una ventana sobre la app (DA-40, punto 5).

**No hay cortes por ancho (`@media`)** a propósito: Organiza2 es una app de teléfono, de una columna. En una pantalla grande, la columna y la ventana se centran con su ancho máximo. Si algún día hace falta un corte, es una decisión nueva.

### 3.2 La ventana

- **Medida:** una sola para todas las ventanas de recorrido: `--ventana-ancho` × `--ventana-alto`, que descuenta las barras del navegador del teléfono (DA-40). Los modales de Config usan el mismo ancho y **alto según el contenido**, con tope en `--ventana-alto`.
- **Cabecera** (fija; puede faltar): la barra de progreso con *n de m* en un recorrido; el rótulo *Crear hogar · 2 de 3* en la entrada; o el título del modal con ✕ en Config.
- **Cuerpo** (con scroll): ícono o logo → título → subtítulo → contenido. Si el cuerpo es corto y va centrado, se centra con márgenes automáticos, no con `justify-content: center`: así, si no cabe, el scroll todavía llega arriba (Fase 67).
- **Cierre que invita** (Fase 125, al guardar la revisión de año): sale cuando lo importante ya quedó guardado, y ofrece un solo paso siguiente. Cuerpo centrado, 🎉, qué quedó listo y la pregunta; los avisos, alineados a la izquierda. Pie apilado: el primario hace el paso y *Ahora no* cierra. Reemplaza al toast, no se le suma, y sale una vez.
- **Pie** (fijo, con una línea encima): ver §3.3.
- **Al repintar** la misma pantalla se conserva el scroll; una pantalla nueva arranca arriba (Fase 67).
- **Cerrar:** la ✕ y *Cancelar* cierran. Tocar el velo cierra solo si no hay nada escrito.
- **Si guardar falla,** la ventana no se cierra, conserva lo escrito y muestra el aviso de error encima del pie. Nunca se confirma un guardado que no ocurrió (D9).

### 3.3 Pies

Tres variantes, cada una con su lugar. No se inventa una cuarta.

| Pie | Dónde | Regla |
|---|---|---|
| **De pregunta** | Entrada al hogar | Botón primario a lo ancho. Debajo, centrada, la acción secundaria o *← Volver*. Si hay dos acciones secundarias, van en una fila: *← Volver* a la izquierda y la otra a la derecha (*Crear hogar · 3 de 3*; Fase 69) |
| **De recorrido** | Onboarding, Reconfigurar, Actualizar, Cambiar el reto | Acción de texto a la izquierda (*Saltar por ahora* o *Cancelar*) y primario a la derecha, de ancho natural |
| **De modal** | Modales de Config y *Editar gasto* | Igual que el de recorrido: *Cancelar* a la izquierda y *Guardar* a la derecha, de ancho natural (en `v2-37` *Guardar* se estira a todo el ancho que queda). Si el registro se puede borrar, *Borrar…* va como botón de texto en peligro a la izquierda, en el lugar de *Cancelar*, que se omite porque la ✕ cierra; tres botones no caben en 330 px (D10) |

Un pie cabe en una sola línea a 330 px, sin partir el texto de un botón. Por eso los botones del pie de recorrido y del de modal llevan menos relleno lateral que un botón suelto.

### 3.4 Pestañas

- **Pestañas de la app:** tres (Inicio, Cómo vamos, Análisis), fijas bajo la barra superior, con ícono y palabra. Son para lo de todos los días: Config no es una pestaña, se abre desde la barra superior (§6.13, DA-48). La actual lleva el texto en `--color-accion` y la raya inferior en `--color-marca`. Son navegación; no esconden algo a medio escribir.
- **Sub-pestañas de Análisis:** botones de igual ancho, con el ícono en su propia línea; *¿Quién pagó?* va siempre en dos líneas. La elegida se rellena con `--color-accion`. Se usan solo para vistas hermanas de la misma pregunta.
- **Módulos de Inicio** (DA-48, DA-55): las mismas sub-pestañas, para *Pendientes*, *Gastos* y *Metas*, solo con la palabra, sin número. La app abre en Pendientes; en Gastos, mientras el hogar no haya anotado nada. **Al abrir, la pantalla no se mueve sola** cuando llegan los datos: alguien puede estar escribiendo.

### 3.5 Capas

Cada capa es un token `--capa-*`, nunca un número suelto. De abajo hacia arriba: globo de ayuda · pestañas · barra superior · panel de Configuración · entrada al hogar · onboarding · modales de Config · toast. El toast queda siempre encima de todo.

---

## 4. Tokens

Todo valor de color, tamaño, espacio, radio, sombra, tiempo o capa se escribe como `var(--…)`. **Ningún hex fuera de `base.css`**: ni en otro CSS, ni en el JavaScript, ni en `style="…"`. Los nombres van en español, como las clases (D6).

**El JavaScript no escribe estilos: pone y quita clases** (DA-41, paso 3). Mostrar u ocultar es `.oculto` (`base.css`); lo que se abre y se cierra, `.plegado`. La única excepción es el **ancho de una barra** (`style="width:…%"`), porque es un dato y no un valor de diseño.

Las escalas se sacaron de lo que la app ya usa, agrupando por frecuencia; no se inventaron (inventario en la bitácora, sesión "Sistema de diseño"). **Si un caso real no cabe en la escala, se señala antes de romperla.**

### 4.1 Color — marca y acción

| Token | Rol | Uso |
|---|---|---|
| `--color-marca` | El verde de Organiza2 | Barras, semáforo en verde, interruptor prendido, borde de lo seleccionado, pestaña actual, foco. **Nunca para texto ni para el fondo de un botón con texto:** con blanco no llega al contraste mínimo (D8) |
| `--color-accion` | Verde oscuro de acción | Fondo del botón primario; todo texto verde (la cifra disponible positiva, *Les queda*, los enlaces, el código del hogar) y los meses logrados del reto |
| `--color-accion-presionado` | Primario presionado | Solo el estado presionado del botón primario |
| `--color-sobre-accion` | Texto sobre la acción | Texto e íconos sobre `--color-accion` y sobre el toast |
| `--color-marca-tinte` | Fondo verde claro | Ahorro, el aviso de presupuesto pendiente, las notas de Análisis y la franja de *Tu semana* |
| `--color-marca-suave` | Velo verde muy claro | Fondo de una opción seleccionada, de la línea de valor y de la tarjeta del ahorro en el onboarding |
| `--color-marca-texto` | Texto sobre el tinte verde | Siempre que el fondo sea `--color-marca-tinte` o `--color-marca-suave` |
| `--color-marca-borde` | Borde sobre el tinte verde | Pista de la barra del ahorro y borde de su tarjeta |

### 4.2 Color — semáforo

Tres familias con los mismos cuatro tokens. **Se nombran por rol, no por color**, para que un cambio de color no obligue a renombrar.

| Familia | Rol | `-` (base) | `-tinte` | `-texto` | `-borde` |
|---|---|---|---|---|---|
| **bien** | Va como se planeó | `--color-marca` | `--color-marca-tinte` | `--color-marca-texto` | `--color-marca-borde` |
| **atención** | Cerca del límite, o falta algo que todavía se puede hacer | `--color-atencion` | `--color-atencion-tinte` | `--color-atencion-texto` | `--color-atencion-borde` |
| **alerta** | Se pasó, o falló | `--color-alerta` | `--color-alerta-tinte` | `--color-alerta-texto` | `--color-alerta-borde` |

- **Base:** barras, puntos e íconos. **Tinte:** fondo de la tarjeta o del aviso. **Texto:** todo texto sobre el tinte o sobre blanco. **Borde:** pista de una barra sobre el tinte, y bordes.
- El texto **nunca** usa la base (`--color-alerta` como texto no llega a 4,5:1; D8). Los errores de campo van en `--color-alerta-texto`.
- **Un solo ámbar**, el de `atención` (D4): *Cómo vamos*, Análisis, el banner del segundo miembro y el aviso de versión nueva.

### 4.3 Color — neutros

| Token | Uso |
|---|---|
| `--color-fondo` | Fondo de los campos de monto y de las cajas de datos dentro de una tarjeta. Ya no es el fondo de la página (Fase 80) |
| `--color-superficie` | Tarjetas, secciones, ventanas |
| `--color-superficie-suave` | Filas de interruptor y avisos neutros (el resumen del onboarding) |
| `--color-crema` | Fondo de la app: la página, la barra superior, las pestañas y el login. También va detrás del logo oficial (login, *Ya eres parte*, *Bienvenido*). Lo blanco son las tarjetas y los botones (Fase 80) |
| `--color-texto` | Texto principal |
| `--color-texto-suave` | Texto secundario: subtítulos, etiquetas, descripciones, pistas. **Es el único gris de texto** (el gris de pistas de hoy no llega al contraste; D8) |
| `--color-borde` | Bordes de campos, de opciones y de tarjetas |
| `--color-linea` | Separadores entre filas y pistas de barras |
| `--color-apagado` | Interruptor apagado y controles inactivos (más oscuro que el de `v2-37`, para llegar a 3:1) |
| `--color-velo` | Velo detrás de una ventana |

### 4.4 Color — datos

Solo en Análisis, para distinguir series y personas, nunca para estados.

| Token | Uso |
|---|---|
| `--dato-gastos` | Serie de gastos en Tendencia |
| `--dato-persona-1` … `--dato-persona-4` (cada uno con `-tinte` y `-texto`) | ¿Quién pagó?: un color por persona, en el orden de Config (primero quien creó el hogar), para que cada una conserve el suyo de un mes a otro. Las personas 3 y 4 reusan los colores de bien y atención; eso está aceptado porque en esa vista no significan estado |
| `--dato-fijo`, `--dato-extra` (con `-tinte` y `-texto`) | Insignias de ingreso fijo o extra en Config |

### 4.5 Color — retos

Solo en la tarjeta del reto (6.8). Identifican el reto; no dicen si algo va bien o mal. **Sin ámbar ni rojo,** que son del semáforo: un reto en rojo parecería un reproche (principio 8).

| Token | Reto |
|---|---|
| `--reto-justo` | Llegamos justos: morado |
| `--reto-invisible` | No sé en qué se va: azul |
| `--reto-ahorro` | Queremos ahorrar: la familia de marca |
| `--reto-acuerdo` | No nos ponemos de acuerdo: rosa |
| `--reto-sobregasto` | Gasto más de lo que gano: turquesa |

Cada uno con `-tinte` (la franja del título) y `-texto` (el título). La base pinta las barras. El botón y los meses logrados van siempre en `--color-accion`.

**Excepciones declaradas, solo dos:** los cuatro colores del logo de Google en *Entrar con Google*, que son de la marca de Google y se quedan literales dentro de su SVG; y el `theme-color` de `index.html`, porque un `<meta>` no lee variables. Este último repite el valor de `--color-marca`: si cambia uno, se cambia el otro.

### 4.5 Tipografía

| Token | Uso |
|---|---|
| `--fuente` | DM Sans: todo el texto |
| `--fuente-numeros` | DM Mono: **solo** montos, cifras, porcentajes y el código del hogar. Nunca texto corrido. |

| Escala | Uso |
|---|---|
| `--texto-mini` | Etiquetas en mayúscula de sección, *n de m*, insignias, el número de versión |
| `--texto-chico` | Texto secundario: descripción de una opción, detalle de una tarjeta, notas, toasts |
| `--texto-cuerpo` | Texto corriente: filas, subtítulos, botones de texto, avisos |
| `--texto-campo` | Lo que se escribe en un campo y el botón primario. No baja de este tamaño: en el iPhone, un campo más chico hace zoom al tocarlo (con este tamaño no lo hace, confirmado en campo, Fase 83) |
| `--texto-titulo` | Título de pantalla o de ventana |
| `--texto-destacado` | *¡Tu hogar está listo!*, el código del hogar y el monto al registrar un gasto en Inicio |

**Pesos:** 400 texto, 500 cifras, 600 botones, etiquetas y nombres, 700 títulos.

**Mayúsculas:** solo en etiquetas de sección cortas (*REGISTRAR GASTO*), siempre con peso 600 y `--texto-mini`. Los títulos y los botones van en oración normal (*Presupuesto base*, no *Presupuesto Base*).

**Íconos y emojis:** `--icono` (fila, tarjeta) e `--icono-grande` (cabeza de pantalla; reducido al 70 % en una tarjeta de opción). Son glifos, no texto, y no entran en la escala de letra.

### 4.6 Espacio

`--esp-1` a `--esp-6`, de menor a mayor. Por debajo de `--esp-1` solo hay ajustes ópticos de 1 a 3 px, escritos a mano (el relleno vertical de una insignia, el aire entre una cifra y su etiqueta). `--esp-1` es solo para separar un ícono de su texto o una insignia de su etiqueta. Entre bloques, nunca menos de `--esp-2`. El relleno de una ventana y de una sección es `--esp-5`.

### 4.7 Forma, sombra, movimiento y medidas

| Token | Uso |
|---|---|
| `--radio-mini` | Barras finas y claves de color de una leyenda. |
| `--radio-control` | Botones y campos |
| `--radio-tarjeta` | Tarjetas, secciones, opciones, filas de interruptor, avisos |
| `--radio-ventana` | Ventanas |
| `--radio-pildora` | Píldoras: insignias redondas, chip de usuario, toast, Sí/No, interruptor |
| `--sombra-tarjeta` | La tarjeta del login. Las secciones de la app van sin sombra, sobre `--color-crema` |
| `--sombra-ventana` | Toda ventana |
| `--transicion` | Cambios de color, borde y fondo |
| `--transicion-barra` | Barras que se llenan |
| `--tactil` | Alto mínimo de todo lo que se toca (§10) |
| `--opacidad-inactivo` | Botón deshabilitado o trabajando |
| `--foco` | Anillo de foco de botones, campos, opciones e interruptores |
| `--pagina-ancho`, `--ventana-ancho`, `--ventana-alto` | Las medidas de la página y de la ventana (§3) |

**Ninguna línea baja de 1 px.** Safari pierde las de .5 px según dónde caigan en la pantalla (Fase 81).

`prefers-reduced-motion` anula las transiciones.

---

## 5. Semáforo y ahorro

**El semáforo es el lenguaje de estado de todo Organiza2.** No se diseña un segundo sistema para el mismo ciclo.

| Estado | Familia | En Semáforo |
|---|---|---|
| Va bien | bien | *$X disponible* y el porcentaje |
| Cerca del límite | atención | *$X disponible* y el porcentaje |
| Se pasó | alerta | El porcentaje, por encima de 100 |
| Sin presupuesto | neutro | *Sin presupuesto*, sin porcentaje |

- **Los umbrales viven en el código**, no aquí: en una sola función, `estadoSemaforo` (`utils.js`), que devuelve el estado. Ese estado es la clase CSS (`.bien`, `.atencion`, `.alerta`, `.neutro`) que da el color. La guía fija el significado; el código, los números.
- **La cifra disponible** va en `--color-accion` si es positiva y en `--color-alerta-texto` si es negativa.
- **El ahorro va aparte** (DA-19): *✓ cumplido* en bien y *faltan $X* en **atención**, no en alerta. Que falte ahorrar no es pasarse; un rojo ahí sería un reproche (principio 8). Ahorrar lo planeado, o más, va en bien. Lo decide `estadoAhorro` (`utils.js`).

---

## 6. Componentes

**Flecha de lo que se abre y se cierra** (`.chevron`): ▾ abierta, ▸ cerrada, en toda la app (Jaime, 20 dic). El dibujo vive en el CSS; el JavaScript solo pone o quita `.cerrado`.

Cada componente vive **una sola vez** en `css/componentes.css` (DA-41). Una pantalla nueva no crea variantes: si necesita otro tamaño, usa un modificador, no una copia.

### 6.1 Botón — `.btn`

| Variante | Clase | Aspecto | Cuándo |
|---|---|---|---|
| Primario | `.btn-primario` | Fondo `--color-accion`, texto `--color-sobre-accion`, 600 | La acción principal. **Uno por pantalla** |
| Secundario | `.btn-secundario` | Contorno `--color-borde`, fondo superficie, texto | Segunda acción con peso propio (*Tengo un código*, *Compartir código*) |
| Texto | `.btn-texto` | Sin fondo ni borde, `--color-texto-suave` | *← Volver*, *Saltar por ahora*, *Cancelar*, *Lo hago después*, *Prefiero no decir* |
| Peligro | `.btn-texto.peligro` | Como texto, en `--color-alerta-texto` | Acciones que borran o reinician (*Reconfigurar presupuesto*). **Nunca** un primario rojo |
| Google | `.btn-google` | El de Google | **Solo** *Entrar con Google* |

- **Tamaños:** normal (alto `--tactil`) y `.chico`, solo dentro de un aviso, de franja o en el cuerpo (*Armarlo*, *Después*, *Usar $1.000.000*; G4, DA-43). El chico también conserva el área táctil (§10).
- **Ancho:** `.ancho` en el pie de pregunta; ancho natural en el pie de recorrido y en el de modal, donde el primario lleva además la letra un poco más chica: con `--texto-campo`, *Guardar y empezar →* no cabe junto a *Cancelar* en 330 px.
- **Estados:** normal · hover (solo con `@media (hover: hover)`) · presionado · foco (`:focus-visible`, anillo `--foco`) · deshabilitado (opacidad reducida, sin cursor de mano) · **trabajando** (deshabilitado y con el verbo en gerundio: *Creando…*, *Verificando…*, *Guardando…*).
- **Texto:** un verbo que dice qué pasa. Avanzar lleva → (*Continuar →*, *Armar el presupuesto →*); volver lleva ← (*← Volver*). Nunca *Aceptar*, *Sí* ni *Confirmar*.

### 6.2 Campo — `.campo`

- **Etiqueta siempre encima**, en oración normal, `--texto-cuerpo` 600. Nunca solo el placeholder. *Deuda:* el modal del nombre del hogar hoy no tiene etiqueta (confirmado en código).
- **Opcional:** insignia `opcional` junto a la etiqueta. Lo que no la lleva es obligatorio.
- **Ayuda:** una línea en `--texto-chico`, `--color-texto-suave`, dentro de la etiqueta o debajo (*arriendo o cuota, administración*).
- **Tipos:**
  - Monto: prefijo `$` y número en `--fuente-numeros`, `inputmode="decimal"`, fondo `--color-fondo`.
  - Texto.
  - Código del hogar: mayúsculas, `--fuente-numeros`, espaciado ancho, centrado.
  - Lista: `<select>` nativo, que en el teléfono abre el selector del sistema (*hipótesis*: es más cómodo que uno propio; el problema que obligó a VaEnCamino a hacer uno propio era de Windows).
- **Estados:** normal · foco (borde `--color-marca` y anillo `--foco`) · error (borde `--color-alerta`, mensaje debajo en `--color-alerta-texto`, que dice qué hacer: *Escribe el nombre del hogar*) · deshabilitado.
- El error se quita al escribir en el campo.

### 6.3 Tarjeta de opción — `.opcion`

Para elegir **una** entre pocas (tipo de hogar, reto). Ícono (`--icono-grande` reducido) · título (600) · descripción debajo (`--texto-chico`, suave), alineados en todas las tarjetas.

- **Estados:** normal (borde `--color-borde`) · hover · seleccionada (borde `--color-marca` y fondo `--color-marca-suave`) · foco.
- La descripción va **debajo** del título, nunca a la derecha: a la derecha se parte en 330 px (DA-40, punto 6).
- Es un botón: elegir no avanza de pantalla. Avanza el primario del pie, que está deshabilitado hasta que se elige.

### 6.4 Interruptor — `.interruptor`

Una fila en `--color-superficie-suave` con borde `--color-linea`: ícono · nombre (600) · descripción (suave) · interruptor a la derecha. **La cabeza de la fila entera es el toque.**

- **Estados:** apagado (`--color-apagado`) · prendido (`--color-marca`) · foco.
- **Con monto** (DA-39): al prenderse, abre su campo dentro de la misma fila; al apagarse lo cierra y conserva lo escrito.
- Lleva `role="switch"` y `aria-checked`. *Deuda:* hoy es un `div` sin rol (confirmado en código).
- Solo para un sí/no real que muestra u oculta algo.

### 6.5 Selector Sí / No — `.segmento`

Dos píldoras para una pregunta cerrada dentro de una fila (*¿Tienen carro o moto?*). La elegida, con borde `--color-marca`, fondo `--color-marca-suave` y texto `--color-accion`. Sin contestar cuenta como No (DA-39). Área táctil completa.

En la revisión de año (DA-45) lleva hasta tres píldoras (*Igual · Usar $590.000 · Otro*), siempre con una elegida. Si no caben, pasan al renglón siguiente.

### 6.6 Barras — `.barra`

- **De progreso de un recorrido:** fina, pista `--color-linea`, relleno `--color-marca`, *n de m* a la derecha en `--texto-mini`.
- **De consumo:** pista según la familia (`-borde` sobre tinte, `--color-linea` sobre blanco), relleno de la base de la familia, `--transicion-barra`. Nunca pasa del 100 % del ancho; el exceso lo dice el texto.

- **De porcentaje** (`.barra-pct`, `_pintarBarraAhorro`; Editar ahorro en Config y pantalla del ahorro del onboarding): se arrastra. Va debajo de la caja del monto y las dos se mueven juntas. Arriba, *De lo que les entra* y el % en `--fuente-numeros` y `--color-accion`; pista de 7 px, relleno `--color-marca`, control de 28 px en `--color-superficie` con borde `--color-marca`, y área táctil completa. Marcas: *0 %*, *10 % para empezar*, *20 % referencia*, *30 %*. Debajo, en `--texto-chico`: la sugerencia (aviso en bien, con *Usar $X*) solo si se está por debajo; cuánto les queda, o cuánto les falta en `--color-atencion-texto`; y en cuánto tiempo completan un mes de lo esencial. **No obliga a un mínimo ni cambia sola lo que el hogar ya escribió.** El fondo para imprevistos se dice en meses, no con otro porcentaje.

### 6.7 Tarjetas

| Tarjeta | Anatomía |
|---|---|
| **Sección** (`.seccion`) | Superficie, `--radio-tarjeta`, relleno `--esp-4`. Encabezado opcional: etiqueta en mayúscula a la izquierda y cifra a la derecha |
| **Sección plegable** (`.plegable`; Config) | Cabecera tocable con ícono, título y chevron (▾ / ▸). Abierta o cerrada; recuerda el estado mientras dure la sesión. Si se llega desde un botón, la cabecera queda a la vista, sin pegarse al borde (`scroll-margin-top`). |
| **La cuenta del mes** (`.cuenta`; resumen del onboarding, banner del segundo miembro, revisión de año) | Filas etiqueta · cifra en `--fuente-numeros`, sobre `--color-fondo`. Las restas en `--color-texto-suave` con «−»; un subtotal con separador `--color-linea` (*Para gastar*); el total al final con separador `--color-borde`, en `--color-accion` o `--color-alerta-texto`. De quién es cada ingreso va en filas chicas con sangría bajo *Ingresan* (`.parte`), con la cifra en la misma columna que las demás. No achica la letra: en filas, $12.000.000 cabe a 330 px. **Reemplaza a *Tres cifras*** (G1, DA-43) |
| **Cuadro resumen** (`.cfg-resumen`, con `cuadroResumen`; al final de Ingresos, Ahorro y Presupuesto de gastos, en Config) | Usa `.cuenta`. Título en etiqueta de sección, filas en `--color-texto` y su suma al final, como todo total. Con una sola parte, solo la fila del total. Siempre van dos, separados de la lista por una línea `--color-borde`: el mes que se está viendo y el año |

**Todo resumen de cifras sigue estas reglas** (Jaime, 21 dic):

1. **Las cifras, en una sola columna a la derecha,** también las de cada persona.
2. **Un título que diga qué es y de cuándo,** si la pantalla no lo dice ya.
3. **Cierra con su resultado:** la última fila es la suma o lo que queda, con separador `--color-borde`, en 600 y en `--color-accion`, o en `--color-alerta-texto` si es negativa. Solo esa fila lleva color. Excepción: la cuenta del mes sin ingresos, que no tiene resultado (DA-43).
4. **Dos resúmenes de la misma pantalla tienen la misma forma:** mismos títulos, mismo orden y mismo cierre.
5. **El ahorro nunca se suma con los gastos** (DA-43): ni en una fila ni en un total. Por eso tiene su propia sección en Config.

| Resumen | Título | Filas | Cierre |
|---|---|---|---|
| Resumen del onboarding, banner, revisión de año (al final de los gastos) | El de la pantalla | *Ingresan* (y de quién) · *Primero ahorran* · *Para gastar* · *Se van* | *Les queda* |
| Config → Ingresos, mes | *Lo que ingresa en diciembre* | *Fijos del hogar* · *Adicionales del mes* | *Total mes* |
| Config → Ingresos, año | *Para todo 2026* | *Fijos del hogar* (× 12) · *Adicionales del año* | *Total año* |
| Config → Ahorro, mes y año | *Lo que planearon ahorrar en diciembre* · *Para todo 2026* | — | *Total mes* · *Total año* |
| Config → Presupuesto de gastos, mes y año | *Lo que planearon gastar en diciembre* · *Para todo 2026* | — | *Total mes*, igual a *Se van* en la cuenta planeada · *Total año* |

En Solo: *Ingresa*, *Primero ahorras*, *Te queda*, *Fijos*, *Lo que planeaste*.

**Las cuatro cifras de Semáforo** (`.card`) son tarjetas sobre `--color-superficie`, en rejilla de dos: *Ingresan* en `--color-accion`; *Primero ahorran* neutra, en `--color-texto`, porque es un dato y no un estado; *Gastado* en `--color-alerta-texto`; *Disponible* como la cifra disponible (§5). Las tres primeras explican la última.

### 6.8 Tarjeta del reto — `.reto` (*Cómo vamos*, DA-46)

Es la pieza central del producto. Anatomía, en orden:

1. **Franja del título:** ícono y *Su reto: …* sobre el tinte del reto (4.5). Va en la etiqueta de sección.
2. **La meta** (`.reto-meta`, `--texto-titulo`, 600): qué quieren lograr, en una frase.
3. **El dato de hoy** (`.reto-dato`), con **una sola cifra** (`.reto-cifra`, `--fuente-numeros`), y una línea de apoyo (`.reto-sub`).
4. **Un solo botón,** el paso de hoy. Primario y verde en todos los retos.
   Debajo del botón cabe un aviso (`.aviso`) solo si cambia la decisión: hoy, el de las cuotas (DA-44), en atención o en alerta.
5. **La historia,** bajo una línea: un círculo por mes, con ✓ si se logró, o una barra por mes si el reto se mide con un número. Un mes no logrado queda vacío: ni rojo ni ✕. En el reto del año son 12 columnas con la inicial del mes, y los meses sin cerrar van punteados (`.pend`).

Debajo, la **línea del mes** (`.mes-linea`): *gastado $X de $Y planeado* y *Ver Semáforo ›*. Toda la línea es el toque. **Enlace** (`.enlace`): texto en `--color-accion`, 600, terminado en ›; lleva a otra pantalla.

### 6.9 Avisos — `.aviso`

Una sola clase, con su familia (`.bien`, `.atencion`, `.alerta`) o su tipo (`.nota`, `.valor`, `.invitacion`). `.franja` la lleva de lado a lado y `.fila` pone el botón a la derecha.

Las **franjas** (bajo la barra superior) llevan su fondo de lado a lado, y su contenido se limita a `--pagina-ancho`, centrado, como el cuerpo de la página. Sin ese límite, en una pantalla ancha las cifras del banner del segundo miembro se estiraban de lado a lado (confirmado en campo, 17 dic).

| Aviso | Familia | Dónde | Anatomía |
|---|---|---|---|
| **Nota** | neutro | Dentro de un cuerpo (diagnóstico del resumen) | Fondo `--color-superficie-suave`, texto suave, `--radio-tarjeta` |
| **Lo esperado** | neutro; bien si van parejos | *¿Quién pagó?*, dentro de *Balance del mes* (*Lo del hogar*, si hay pagos de deudas personales) | Una frase en porcentajes y una línea chica con lo que cuenta. Nunca en atención: no hay nada que corregir (Fase 93) |
| **Deudas: lo que piden al mes** | atención si las cuotas no alcanzan; bien, solo en el cierre de la revisión | Arriba de Metas y en el cierre de la revisión | Cuánto hace falta, cuánto planearon y qué se puede mover. Aparte del aviso del ahorro, y siempre *a tiempo*, sin regaño (DA-50) |
| **Línea de valor** | bien | Resumen del onboarding completo (DA-40) | Acento lateral `--color-marca`, fondo `--color-marca-suave`, ícono y texto |
| **Recordatorio** | bien | Franja bajo la barra superior (*Aún no tienen presupuesto*, DA-37) | Tinte verde, raya inferior de marca, título, frase y dos botones chicos |
| **Año nuevo** | bien | Franja, solo en enero (*Empieza 2027*, DA-45) | Igual al recordatorio. *Después* la guarda una semana en ese teléfono; al guardar la revisión se quita para todo el hogar |
| **Segundo miembro** | atención | Franja (DA-37) | Tinte ámbar, raya inferior, texto, la cuenta del mes (G1), pregunta y botones |
| **Versión nueva** | atención | Login (Fase 48) y arriba de Config (Fase 73) | Tinte ámbar, texto y un botón. La versión (`v2.3 · build 41`) va al final de Config, en `--color-texto-suave` |
| **Sin conexión** | alerta | Franja | Tinte de alerta, texto centrado (*lo que anoten se guarda en este teléfono*) y cuántos cambios quedan *por subir*. No se dice *pendientes*: es el nombre del módulo |
| **Invitación** | neutro | Resumen del onboarding | Borde punteado, pregunta, *Compartir código* y *Lo hago después* |
| **Error del sistema** | alerta | Dentro de la pantalla o la ventana, encima del pie o en la sección que falló | Tinte de alerta, qué pasó y qué hacer, y **Reintentar** cuando reintentar es la salida. Reemplaza al toast de error y al `alert()` (D7) |
| **Error al abrir el hogar** | alerta | En la tarjeta del login | *No pudimos abrir tu hogar. Revisa tu conexión.* y **Reintentar**. Reemplaza los dos `alert()` de arranque (D12) |

### 6.10 Toast — `#toast`

- **Solo para éxito** (D7): confirma algo que se guardó cuando la pantalla sigue en su lugar (*✓ Gasto registrado*, *✓ Código copiado*). Tampoco repite un estado que ya muestra otra pieza (los gastos pendientes los dice la franja de conexión) ni da instrucciones (si hay que ir a un lugar, la app lleva ahí).
- **Nunca** para un error que la persona tiene que resolver: ese va junto al campo (§6.2) o como aviso de error (§6.9).
- Píldora oscura (`--color-texto` de fondo, texto `--color-sobre-accion`, `--texto-chico`) centrada abajo, en la capa más alta. Se va sola, sin botón de cerrar. `role="status"`.
- **Con Deshacer** (D10): después de borrar, el toast lleva el botón **Deshacer** a la derecha y dura más (*✓ Gasto borrado · Deshacer*). Deshacer vuelve a escribir lo borrado tal como estaba. Es el único botón que puede llevar un toast.
- **Texto:** ✓ y qué se guardó, sin otros emojis delante.
- Los textos aprobados están en la bitácora (sesión "Sistema de diseño" y Fase 89).

**Globo de ayuda** (`.globo`, DA-53): la única caja oscura además del toast. Sale una vez por pantalla, debajo de lo que explica, con la flecha hacia su botón; flota y no mueve nada. Título en `--texto-campo` que dice **para qué sirve** la pantalla, texto que dice **qué tocar**, con el nombre del botón en negrita, y *Entendido*. Lo que hace la persona va de tú (*escribe*, *toca*) y lo del hogar, de ustedes (*gastaron*); en Solo, todo de tú. No se usa para avisar errores ni novedades: para eso están los avisos (§6.9). Textos aprobados: bitácora, Fase 126. *Deuda:* su `:hover` está fuera de `@media (hover: hover)` (§9; confirmado en código). No se nota, porque al tocar *Entendido* el globo se va; se corrige con la próxima versión que toque CSS.

### 6.11 Insignias y chips

- **Insignia** (`.insignia`): `--texto-mini`, `--radio-pildora`, tinte y texto de su familia (*opcional*, *Jun*, *fijo*, *extra*, el porcentaje en Análisis). Sin familia es neutra, sobre `--color-superficie-suave`. Encima de un fondo de su mismo tinte lleva `.sobre`: en bien, el fondo es el `-borde` de la familia (*✓ cumplido* en el ahorro); en alerta, blanco (*2 pendientes*), porque sobre el `-borde` el texto no llega al contraste mínimo. Nunca sustituye a una frase: si hace falta explicar, es ayuda (§6.2), `.ayuda`.
- **Chip de usuario:** píldora en `--color-accion` con el nombre, en la barra superior y en *¿Quién?* de Gastos.

### 6.12 Filas

- **Fila de dato** (gasto del día, ítem de Config): ícono · texto con ellipsis · cifra en `--fuente-numeros` a la derecha. Separador `--color-linea`; la última fila sin separador. Puede llevar una segunda línea en `--texto-chico`, suave (de quién es, *Lo escribió Jaime · 16 dic*). Estado **marcada**: fondo `--color-marca-suave` y acento lateral de marca, cuando se llega a la fila desde una acción (*Tengo un ajuste*), en lugar de un toast (G3, DA-42).
- **Fila de acción** (Config → *Configuración del hogar*): texto y › a la derecha; toda la fila es el toque. Las que reinician algo van en peligro.
- **Tu semana** (`.pend-semana` y `.pend-aparte`, DA-55, Fase 133): dos cajas. Arriba, la sección blanca con la franja del título, *🗓️ Tu semana*, como la del reto (§6.8) pero en `--color-marca-tinte` y `--texto-titulo`: solo lo de estos 7 días, lo de uno y lo que nadie ha tomado. Debajo, sin fondo y con borde `--color-borde`, lo que tomó cada persona, *Más adelante* y *Ya está*; vacía, no sale. La semana resalta porque lo demás baja el tono: la lista no lleva fondo de color, que competiría con *Quedó pendiente* y *Me encargo*.
- **Fila de pendiente** (`.pend-fila`, Fase 115): círculo para marcar (el dibujo mide 24 px y el área, `--tactil`) · título y segunda línea, que abren la edición · *Me encargo*, como botón de texto en `--color-accion`, si nadie lo ha tomado; si es de uno, *Tuyo*, en `--color-texto-suave`. Lo que tomó otra persona va plegado en una línea: *Anny se encarga de 3 cosas* (DA-55). Sin ✏️ ni ›: se toca la fila para cambiar o borrar, igual que un gasto (Fase 116). Lo atrasado lleva su título de grupo en `--color-atencion-texto`, no en rojo: todavía se puede hacer.
- **Tarjeta de meta** (`.meta`, Fase 119): nombre y ▾ / ▸ · barra de consumo de 8 px, siempre verde · lo que llevan y de cuánto · cuánto guardar al mes · un botón secundario. Abierta: los pasos, en qué la han usado, lo que han guardado y *Editar meta*; cada fila se toca para cambiarla o borrarla, sin señal, como en Gastos (Fase 120). Las cajas de monto de Metas ponen el punto de miles al escribir.
- **Tarjeta de deuda** (DA-50, Fase 122): la de meta, con 💳 antes del nombre. La barra es lo ya pagado, verde: avanzar es bueno, y deber no va en rojo. Debajo: cuánto deben y en cuánto empezaron · cuánto pagar al mes, siempre con *sin contar intereses* · de quién es (*De Jaime*, *De los dos*; nada en un hogar de una persona) y *Último dato del banco*, en `.meta-banco` · *Anotar pago*, secundario. En cero no se felicita todavía: pide confirmar con el banco y ofrece *Ya quedó en cero* y *Todavía debemos algo*. Abierta: *Actualizar cuánto debemos*, los pasos, lo que han pagado, lo que dijo el banco y *Editar deuda*; cada fila se toca, menos *Al empezar*, que se corrige en *Editar deuda*. En *Nueva meta*, *¿Qué quieren hacer?*, *¿Qué es?* y *¿De quién es?* son segmentos (`.segmento.meta-tipo`) que pasan a otra línea si no caben. En Gastos, *¿De cuál deuda?* toma el lugar del ítem y la nota.
- **Deudas personales** en *¿Quién pagó?* (DA-51, Fase 123): su propia tarjeta, entre el balance y *Por categoría*. Avatar y color de cada persona, lo que pagó de las suyas y, debajo, cuáles (`.who-deudas`). Sin barra ni porcentaje: no se comparan. Con ella, *Balance del mes* pasa a llamarse *Lo del hogar*; sin pagos personales, la pantalla no cambia.
- **Línea de enlace** (`.mes-linea`): resumen corto a la izquierda y *Ver … ›* a la derecha; toda la fila es el toque. En *Cómo vamos* hay dos, debajo del reto: la de metas y deudas (DA-52), con una parte por renglón (`.meta-parte`), y la del mes, que abre Semáforo. Ninguna lleva barra ni color: el reto es lo único que resalta ahí.
- **Borrar no está en la fila** (D10). Se borra desde la ventana de edición del registro (*Borrar gasto*, *Borrar ingreso*), con un botón de texto en peligro a la izquierda del pie, y se puede deshacer desde el toast. Sin ventana de confirmación: deshacer cuesta un toque solo cuando hubo error; confirmar cuesta un paso siempre.

### 6.13 Barra superior y estado de conexión

Barra fija, sobre `--color-crema` con línea inferior: ícono oficial y *Organiza2* a la izquierda, en una sola línea; a la derecha, el punto de conexión y el chip con el nombre, que se corta con puntos suspensivos si no cabe, y el ⚙️ de Config. *Cerrar sesión* vive solo al final de Config.

**El ⚙️** (`.barra-cfg`, DA-48) abre Config en un panel (`.panel`, Fase 110). El dibujo es de `--icono` y el área que se toca mide `--tactil`. No cambia de color: solo se atenúa mientras se toca. **Se cierra con la ✕, que queda en el mismo punto del ⚙️**; no con una flecha, porque ← contradice el movimiento y → se lee como *siguiente*. Al cerrar, la persona queda donde estaba, con el mismo scroll. Con *reducir movimiento* activado en el teléfono, aparece sin deslizarse.

**En los textos de la app se escribe *⚙️ Configuración*,** nunca *Config*: esa palabra ya no aparece en ninguna pantalla. El ícono y la palabra van unidos con `&nbsp;` para que no se partan en dos líneas. En estos documentos, *Config* sigue siendo el nombre corto.

**El punto va sin palabra** (Fase 80). Es la excepción declarada a *nunca color solo* (§2): gris conectando, verde al día, ámbar con pulso guardando, ámbar quieto con pendientes, rojo sin conexión. Los dos estados que importan, pendientes y sin conexión, los dice con palabras la franja (§6.9), y el lector de pantalla lee el estado en todos.

---

## 7. Logo e iconografía

- **El logo oficial** (`logo.png`, estilo 3D suave, tono crema) comunica la identidad en el login, *Bienvenido* y *Ya eres parte*, siempre sobre `--color-crema`. El ícono de la barra superior es `icono-181.png`. **Nunca se reemplazan por un emoji.**
- **Regla de Branding.** Si existe un activo oficial (logo, SVG, PSD, mockup, manual de marca, landing, UI oficial), se revisa primero el archivo fuente. Nunca se rediseña desde una captura, nunca se reconstruye un logo desde una imagen y nunca se crean variantes sin validar el activo oficial.
- **Los emojis son la iconografía de la interfaz.** No se mezclan con una librería de íconos.
  - Uno por categoría, de un solo catálogo (`ICONS`, `utils.js`); uno por tipo de hogar (`TIPOS_HOGAR`) y uno por reto (`RETOS`). Una pantalla no elige su propio emoji para una categoría.
  - Uno, grande, en la cabeza de cada pantalla de un recorrido.
  - Nunca son el único portador del significado: siempre van con texto.
  - En los toasts, solo ✓.
- **Flechas de navegación:** ← y → como texto dentro del botón; › al final de una fila de acción; ▾ / ▸ en lo plegable.

---

## 8. Tono de los textos en pantalla

1. **Tú o ustedes según el tipo de hogar.** Solo habla de tú (*¿Con cuánto cuentas?*); En pareja y Familia, de ustedes (*¿Con cuánto cuentan?*). Nunca *usted*. **Lo que hace quien tiene el teléfono en la mano va siempre de tú** (*escribe*, *toca*, *elige*), porque lo hace una sola persona; lo del hogar, de ustedes (*gastaron*, *planean*). Todo texto que cambia se escribe en las dos formas (`_tx`, `_txNuevo`).
2. **Se nombra a las personas y al hogar.** *Reto que eligió Ana*, *Ya eres parte de «Ibarra Masso»*. Con quién se comparte el código: *tu pareja* (En pareja) o *quien organiza el hogar contigo* (Familia); en Solo, ni código ni invitación (DA-37).
3. **Palabras de la casa, no de contador.** *Ingresan*, *Primero ahorran*, *Para gastar*, *Se van*, *Les queda*, *disponible*, *la plata del mes*; en Config, *Ingresos fijos del hogar*, *Adicionales del mes*, *Adicionales del año*, *Total mes*, *Total año*. No *egresos*, *saldo*, *rubro*, *partida*, *Otros ingresos*, *Ingreso principal* (DA-42, DA-43).
4. **Sin reproche y sin urgencia.** Se dice lo que hay y qué se puede hacer (*Pusieron ahorro en cero — configúrenlo aunque sea con poco para crear el hábito*). No *Error*, *Atención*, *Debe*, *Obligatorio*.
5. **Una idea por frase.** Títulos en pregunta cuando se pide algo (*¿Qué más pagan cada mes?*); subtítulo de una línea que dice qué hacer.
6. **Los botones dicen qué pasa** (§6.1), y **las salidas no culpan**: *Saltar por ahora*, *Lo hago después*, *Prefiero no decir*.
7. **Errores:** qué pasó y qué hacer, sin códigos técnicos (*No se pudo guardar. Revisa tu conexión e intenta de nuevo.*).
8. **Montos** con `$` y punto de miles (`fmt`). Lo que se escribe en una caja se acepta con punto, con coma o sin nada: *500.000*, *500,000* y *500000* son lo mismo (`leerMonto`). Los porcentajes, solo donde ayudan (*Ana anotó el 80%*).
9. **Los textos aprobados se anotan en la bitácora en el momento** (lección de `REGLAS_IA.md`).

---

## 9. Lo que no se hace

- Colores, tamaños, espacios, radios o sombras escritos a mano fuera de `base.css`, incluidos el JavaScript y los `style="…"`.
- Usar una variable que `base.css` no declara (D3).
- Una variante de un componente para una sola pantalla, o una clase con nombre de otro contexto (`.onb-*` en Config, `.btn-google` como botón genérico).
- Dos botones primarios a la vista, o un primario rojo.
- Un segundo lenguaje de estado, o un estado que dependa solo del color.
- Rojo para algo que todavía se puede hacer (eso es atención).
- Toast de error, `alert()`, `confirm()` o `prompt()`.
- Decir que algo se guardó cuando no se guardó.
- Un botón de borrar al alcance del dedo en una lista (al lado de una cifra o de lo que se toca para editar).
- DM Mono en texto corrido; una fuente nueva; una librería de íconos.
- Un emoji en el lugar del logo.
- Tablas densas, jerga contable, gráficos que necesitan explicación: Organiza2 no es una app financiera ni un ERP doméstico (`contexto_maestro.md`).
- Degradados, sombras exageradas, efectos de vidrio, animaciones decorativas.
- Hover que se queda pegado al tocar (todo hover va dentro de `@media (hover: hover)`).
- Mostrar lo que va bien con el mismo peso que lo que pide atención.

---

## 10. Accesibilidad

- **Área táctil:** todo lo que se toca mide al menos `--tactil` de alto real, con relleno incluido. En una lista (`<select>`) el alto va con `height`: Safari no respeta `min-height` (Fase 84). Si el dibujo es más chico (✕, ✏️), se envuelve en un área invisible de esa medida. Esa área sale del flujo con márgenes negativos, para no separar lo que la rodea (✏️, ✕).
- **Contraste:** 4,5:1 para texto y 3:1 para bordes y controles. Por eso existe `--color-accion` (D8).
- **Foco visible** con `:focus-visible` en todo lo interactivo. Lo tienen los botones, los campos y las listas. *Deuda:* lo que se toca y no es un botón (interruptores, filas de acción, cabeceras plegables, filas de gasto) no recibe foco con el teclado (confirmado en código).
- **El color nunca es el único aviso** (§2, principio 2).
- **Campos** con etiqueta asociada y error asociado al campo (`aria-describedby`, `aria-invalid`).
- **Roles:** las ventanas llevan `role="dialog"`, el interruptor `role="switch"` y el toast `role="status"`.

---

## 11. Checklist antes de dar por terminada una pantalla

- **Carga mental:** ¿hay algo que el hogar tenga que entender o recordar y que se pueda quitar?
- **Una pregunta y un primario:** ¿se ve un solo botón primario, siempre a la vista?
- **Tokens:** ¿cero hex, cero tamaños sueltos, cero variables que no existan? `grep -n "#[0-9A-Fa-f]\{3,6\}" css/*.css js/*.js index.html` solo debe encontrar `base.css`, el logo de Google y `theme-color` (los `&#…;` que salgan son caracteres, no colores). `grep -n "style=\|\.style" js/*.js index.html` solo debe encontrar anchos de barra.
- **Componentes:** ¿se reutilizó lo de §6? ¿Alguna clase nueva duplica una existente?
- **Estados:** ¿están dibujados el vacío, el error, sin conexión y *trabajando*?
- **Texto:** ¿tú/ustedes en los tres tipos de hogar? ¿Las salidas sin culpa? ¿Los textos aprobados quedaron en la bitácora?
- **Ayuda:** si es una pantalla nueva, ¿tiene su globo en `AYUDAS` (`ayudas.js`), con un título que diga para qué sirve?
- **Teléfono:** ¿se vio en 330 × 600 y en 390 × 780? ¿Todo lo tocable mide `--tactil`?
- **Prueba final:** ¿esta pantalla podría ser de una app de bancos? Si sí, revisar el tono y la jerarquía.
