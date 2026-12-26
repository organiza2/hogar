# Avisos: diseño propuesto (25 dic 2026, revisado el 26)

> **Estado: propuesta, sin ratificar y sin código.** Este documento es dueño del diseño de los avisos mientras se decide. Al ratificar, la DA-54 de la sección 3 pasa a `docs/arquitectura.md` y manda sobre este texto. Mockup: `docs/mockups/avisos.html`.
>
> **Va después de la semana.** La pantalla de entrada y los pagos de cada mes se separaron el 26 dic: su dueño es `docs/propuestas/semana.md` (DA-55). Se construyen primero, porque no necesitan servidor y son lo que los avisos van a avisar. Donde este documento dice *Pendientes*, será *Semana* si se ratifica la DA-55.
>
> **Condición:** nada de esto se construye si la prueba mínima en el iPhone falla (sección 1). Si falla, por DA-47 los avisos esperan a la app nativa, y sirven igual las decisiones 1 a 6.

---

## 1. En qué punto vamos

| Paso (Fase 126) | Estado |
|---|---|
| Costo de Blaze y alerta de gasto | Consultado en esta sesión (abajo). Si Blaze ya está activo en `organiza2-a09ef` no se puede ver desde el repo: lo confirma Jaime |
| Prueba mínima en el iPhone de Jaime | **A medias:** pasó los cuatro casos del 26 dic; faltan los de los días siguientes (tabla abajo) |
| Diseño | Este documento. Cambió la decisión 3 el 26 dic |

### La prueba se parte en dos, y la primera no necesita Blaze

Lo incierto es el iPhone, no el servidor. FCM no tiene costo y la consola de Firebase manda mensajes de prueba a un celular (*según documentación*). Así se prueba lo incierto sin tarjeta, sin Node y sin tocar la app.

**Prueba A · ¿Llega al iPhone?** Conviene hacerla **antes de ratificar la DA**.

Qué necesita Jaime:
1. Un iPhone con iOS 16.4 o posterior (Ajustes → General → Información).
2. En la consola de Firebase: Configuración del proyecto → Cloud Messaging → *Certificados push web* → generar el par de claves. La clave que se copia es la pública. En Google Cloud, confirmar que *FCM Registration API* esté habilitada.
3. Un repo público aparte, `prueba-avisos`, con GitHub Pages: una página con un botón, su `manifest.json` y su `sw.js`. Aparte, para no gastar en la app real la única pregunta de permiso (*hipótesis*: el iPhone guarda el permiso por cada app instalada).

Cómo se hace: abrir la página en Safari → agregar a pantalla de inicio → abrirla desde el ícono → tocar el botón → *Permitir* → copiar el código que muestra → pegarlo en la consola: Messaging → nueva campaña → *Enviar mensaje de prueba*.

La página está en el repo `organiza2/prueba-avisos` y usa el token. La consola acepta un token o un FID (*confirmado en campo*); el FID (decisión 7) falta probarlo.

**Resultados en el iPhone de Jaime** (red 4G y modo de bajo consumo prendido). Una sola vez no cierra nada:

| Caso | Resultado |
|---|---|
| Usando otra app | ✅ 26 dic, 10:09 (*confirmado en campo*) |
| Celular bloqueado | ✅ 26 dic, 10:10 (*confirmado en campo*) |
| Tocar el aviso | ✅ Abre la app instalada, no Safari (*confirmado en campo*) |
| Después de reiniciar, sin abrir la app | ✅ 26 dic, hacia las 10:20 (*confirmado en campo*) |
| Al día siguiente, sin abrir la app | 🔲 Domingo 27 dic |
| A los 3 días, sin abrir la app | 🔲 Martes 29 dic. Es el que más importa: lo que otros reportan es que el registro se pierde con los días |

Dos envíos seguidos dieron dos llegadas: ni perdidos ni repetidos. El iPhone agrega solo la línea *from Prueba avisos*, debajo del título: el nombre de la app no va en los textos, y conviene que sean cortos. **Hasta el martes, la página de prueba no se abre ni se tocan sus avisos:** abrirla renueva el registro.

**Prueba B · ¿Llega solo?** Después de ratificar: activar Blaze con sus dos topes, publicar una función mínima y ver que al escribir en la base llegue el aviso. Aquí se prueba también publicar desde GitHub Actions.

### Cuánto cuesta (*hipótesis* hasta ver la primera factura)

- Cloud Functions, por mes sin costo: 2 millones de llamadas, 400.000 GB-segundo y 200.000 CPU-segundo. Un aviso al momento espera un minuto; con 1 CPU son 60 CPU-segundo, así que caben unos 3.300 al mes.
- Cloud Scheduler: 3 tareas sin costo **por cuenta de facturación, no por proyecto**; después, US$0,10 al mes cada una. Este diseño usa una. Si la cuenta es la misma de otros proyectos, revisar cuántas usan.
- Artifact Registry: 500 MB sin costo; después, centavos.
- **Dos topes, no uno.** La alerta de presupuesto solo manda un correo. Firebase tiene además un tope de gasto que **pausa** Cloud Functions hasta el mes siguiente. No es exacto (tarda unos minutos) y no cubre Realtime Database ni Scheduler. Propuesta: alerta en US$1 y tope en US$5.
- Al pasar a Blaze, lo que Realtime Database use por encima de lo gratuito se cobra en vez de cortarse. Por eso la alerta va para todo el proyecto.

### Publicar sin instalar Node

| Opción | A favor | En contra |
|---|---|---|
| **A. GitHub Actions** (recomendada) | No instala nada. Queda historial de qué se publicó. Con *Workload Identity Federation* no hay claves guardadas | La primera configuración es la parte más delicada |
| **B. Cloud Shell**, en el navegador | Trae Node y Firebase CLI, ya con la sesión de Google | Publica quien se acuerde; no queda rastro en el repo |
| **C. Node en el equipo** | Lo usual | Equipo administrado: depende de un permiso |

**A para el día a día y B para configurar A una vez,** y como respaldo. *Hipótesis:* que la red del equipo deje abrir Cloud Shell.

---

## 2. Decisiones

Cada una pasa por la pregunta rectora: ¿reduce la carga mental o agrega complejidad?

### 1. Qué dispara el aviso al momento

| | Qué avisa |
|---|---|
| **A (recomendada)** | Un pendiente nuevo **para hoy o mañana**, a los demás. *Me encargo* en algo de hoy o mañana, **solo a quien lo anotó** |
| B | Todo pendiente nuevo, *Me encargo* y terminar |
| C | Lo anterior, más metas y gastos |

**Por qué A:** el aviso interrumpe, así que solo se justifica si alguien tiene que saberlo ya. Una cita del mes entrante no pide nada hoy, y sale en el resumen de la noche anterior. *Me encargo* sí quita carga: quien lo anotó ya lo puede soltar. *Terminar*, metas y gastos no le piden nada a nadie; avisarlos sería ruido, y en gastos se sentiría como vigilancia.

**Contra el ruido:** el servidor espera **un minuto** antes de avisar. *Deshacer* dura 6 segundos y borra el pendiente (*confirmado en código*), así que lo deshecho nunca avisa, y varias cosas seguidas llegan en un solo aviso.

**Costo aceptado:** si se cambia la hora después del aviso, el aviso viejo queda con la hora anterior. Al tocarlo se ve la correcta.

### 2. Al momento, resumen o los dos

| | |
|---|---|
| A | Solo al momento |
| B | Solo el resumen |
| **C (recomendada)** | Los dos, con trabajos distintos: el primero es para **enterarse**; el segundo, para **no tener que acordarse** |

**Hora: 7 p. m., con lo de mañana.** Frente a las 7 a. m. con lo de hoy: en la noche todavía se puede lavar el uniforme o comprar la cartulina. Una sola hora, sin opción para cambiarla.

**A cada uno, lo suyo:** lo que tomó y lo que nadie ha tomado. Lo que tomó el otro no le sale. **Si no hay nada, no llega nada.**

### 3. Pagos (cambió el 26 dic)

**Antes:** el día de pago se ponía en la tarjeta de cada deuda. **Ahora:** todo pago que se repite es un **pendiente de cada mes**, y la deuda no gana ningún campo.

**Por qué (Jaime):** ¿avisar deudas da paz mental? Recordar que se debe no la da; recordar que algo vence, sí. Y la administración, los servicios o la ruta escolar se olvidan igual. La cuota de la tarjeta queda como un pago más.

| | |
|---|---|
| **A (elegida por Jaime)** | Pendientes de cada mes, con *Me encargo siempre*. Los define `semana.md` |
| B | El día en la tarjeta de la deuda. Solo sirve para deudas |
| C | Sin avisos de pagos |

**Cuándo avisa:** dentro del resumen, **3 días antes**, a quien lo tomó o a todos si nadie lo tomó. Si la noche anterior sigue sin marcar, sale otra vez, con lo de mañana. Lo marcado como hecho no avisa.

**Gastos con mes (SOAT, predial, primas):** sigue como estaba. Sin campo nuevo: el último día del mes anterior la app pregunta *¿Qué día vence?*, y queda como un pendiente con su fecha. Un *día* en el presupuesto se podría perder, porque `mergeItem` solo conserva los campos que conoce (*confirmado en código*). La pregunta sale en Pendientes aunque nadie tenga avisos.

**Límites:** la app no sabe si se pagó, solo si se marcó; y el gasto se registra aparte.

### 4. El permiso

| | |
|---|---|
| A | Al abrir la app |
| **B (recomendada)** | En Pendientes, cuando ya hay algo anotado. Primero pregunta la app; solo con *Sí, avísame* sale el cuadro del iPhone |
| C | Solo desde ⚙️ Configuración |

*Ahora no* no gasta la única pregunta del iPhone.

| Caso | Qué pasa |
|---|---|
| *Ahora no* | No se vuelve a preguntar en ese celular. Queda en ⚙️ → Avisos |
| *No permitir* | La app no insiste. En ⚙️ → Avisos dice cómo prenderlos en Ajustes |
| Sin instalar en la pantalla de inicio | No pregunta. En ⚙️ → Avisos dice cómo instalarla |
| El iPhone perdió el registro | Un aviso en Pendientes, con *Volver a prenderlos* |

Hay reportes de iPhone que dejan de recibir sin que nadie apague nada. Por eso la app revisa el registro cada vez que se abre, y **nunca dice *ya le avisamos a Anny***: no lo puede saber. ⚙️ → Avisos sí dice si la otra persona los tiene prendidos.

### 5. Horario silencioso

| | |
|---|---|
| **A (recomendada)** | No hacerlo. El iPhone ya lo tiene (No molestar, Sueño) |
| B | De 9 p. m. a 6 a. m. se guardan y llegan a las 6 |
| C | Configurable por persona |

Con la decisión 1 son pocos y solo de hoy o mañana. B guardaría *llevar cartulina mañana*, escrito a las 10 p. m., hasta cuando ya es tarde. Se reabre si en campo un aviso despierta a alguien.

### 6. Textos (por aprobar)

En los avisos, el nombre de la app lo pone el iPhone. **Ninguno lleva montos:** la pantalla bloqueada la ve cualquiera.

| Cuándo | Título | Texto |
|---|---|---|
| Uno nuevo | Jaime anotó para hoy | Recoger a la niña, 3:00 p. m. |
| Varios seguidos | Jaime anotó 3 cosas | Hoy: … · Mañana: … (una por línea) |
| *Me encargo* | Anny se encarga | Recoger a la niña, hoy, 3:00 p. m. |
| Resumen, una cosa | Mañana | Llevar la lonchera |
| Resumen, varias | Mañana: 2 cosas | Reunión de padres, 7:00 a. m. · Recoger el uniforme (te encargas tú) |
| Pago de cada mes, 3 días antes | (el del resumen, o *En 3 días* si va solo) | El viernes 15: Pagar administración (te encargas tú) |
| Pago del año | (el del resumen, o *Un pago del año* si va solo) | En enero toca pagar SOAT. ¿Qué día vence? |

En la app:
- **¿Te avisamos en este celular?** Cuando Anny anote algo para hoy o mañana, y a las 7 p. m. lo del día siguiente. · *Sí, avísame* · *Ahora no*
- En Solo: Cada día a las 7 p. m., solo si tienes algo al día siguiente.
- ✓ Avisos prendidos en este celular · ✓ Avisos apagados en este celular
- Este iPhone tiene apagados los avisos de Organiza2. Se prenden en **Ajustes → Notificaciones → Organiza2**.
- En el iPhone, los avisos solo llegan si Organiza2 está en la pantalla de inicio. En Safari: botón compartir ⬆️ → **Agregar a pantalla de inicio**.
- Los avisos dejaron de llegar a este celular. Pasa a veces en el iPhone. · *Volver a prenderlos*
- Anny los tiene prendidos en su celular. · Anny todavía no los ha prendido en su celular.
- **En enero toca pagar SOAT.** ¿Qué día vence? · *Anotarlo* · *Ahora no*

### 7. Dónde se guarda

| | |
|---|---|
| **A (recomendada)** | `hogares/{codigoHogar}/celulares/{uid}/{idCelular}` |
| B | Dentro de `miembros/{uid}` |
| C | En `usuarios/{uid}`, fuera del hogar |

A cumple DA-0, permite varios celulares por persona y no toca `miembros`, que hoy usa toda la app. C deja el registro escondido de los demás, pero contradice DA-0.

```
hogares/{codigoHogar}/
  celulares/{uid}/{idCelular}/   idCelular lo inventa el teléfono y lo recuerda
    registro                       lo que identifica al celular ante FCM
    en, visto                      ms: cuándo se prendió y la última vez que se abrió
    zona: "America/Bogota"         para cuando haya hogares en otro país
  avisados/{clave}: ms             qué ya se avisó. Solo lo escribe el servidor
```

- **`registro` y no `token`:** FCM está dejando los tokens por el identificador de instalación (FID), sin fecha de retiro. El FID pide el SDK 12.14 o posterior, y la app usa el 9.23 (DA-4). Propuesta: cargar solo el módulo de mensajes, en versión nueva y al prender los avisos, sin tocar lo demás (*hipótesis*: se prueba en la Prueba A).
- **`avisados` hace falta:** *Deshacer* después de borrar vuelve a crear el pendiente con el mismo id (*confirmado en código*) y dispararía otro aviso. También cubre que una función corra dos veces.
- **Se borra** al apagar los avisos, al cerrar sesión (si no, seguirían llegando a un celular prestado) y cuando FCM responde que ya no existe.
- **Límite:** los demás miembros pueden leer el registro, porque el permiso de lectura es de todo el hogar. Sin la credencial del servidor no sirve para enviar. Y quien se una con el código, desde ahí también recibe avisos: pesa más la limitación de `arquitectura.md` §10.

**Reglas.** 19 comprobaciones sin fallas en targaryen, no en Firebase real. `avisados` no lleva regla: sin ella nadie escribe, y el servidor no pasa por las reglas. `docs/firebase-rules.json` no se toca hasta publicarlas.

Dentro de `$codigoHogar`:

```json
"celulares": {
  "$uid": {
    ".write": "auth != null && auth.uid === $uid && root.child('hogares').child($codigoHogar).child('miembros').child(auth.uid).exists()",
    "$id": {
      ".validate": "$id.matches(/^[A-Za-z0-9_-]{8,40}$/) && newData.hasChildren(['registro','en','visto','zona'])",
      "registro": {
        ".validate": "newData.isString() && newData.val().length > 0 && newData.val().length <= 4096"
      },
      "en": {
        ".validate": "newData.isNumber()"
      },
      "visto": {
        ".validate": "newData.isNumber()"
      },
      "zona": {
        ".validate": "newData.isString() && newData.val().length > 0 && newData.val().length <= 40"
      },
      "$otro": {
        ".validate": false
      }
    }
  }
}
```

### 8. Dónde vive el servidor (no estaba en la lista)

Hay un choque: DA-30 y `arquitectura.md` §1 mandan las funciones al repo del empaque nativo, que no existe. `REGLAS_IA.md` dice *en carpeta aparte*. Gana la DA, pero hay que ajustarla.

| | |
|---|---|
| **A (recomendada)** | Repo propio, `organiza2/servidor`, con su GitHub Actions |
| B | Carpeta en `hogar` |
| C | Esperar al repo del empaque |

A respeta lo que DA-30 cuidaba (npm fuera de `hogar`) sin esperar a la app nativa. B publicaría el código del servidor en GitHub Pages.

---

## 3. DA-54, redactada para ratificar

> Al ratificar, se pega como fila en `arquitectura.md` §9, con la fecha, y se ajustan DA-30 y §1 en lo del repo.

| DA-54 | **Los avisos dicen lo que alguien necesita saber ya, y una vez al día lo de mañana.** 🔲 **Propuesta (25 dic 2026), por ratificar**, con el mockup `docs/mockups/avisos.html`. Construye el punto 2 de DA-47. **Condición:** la prueba en el iPhone de Jaime. **(1) Al momento:** un pendiente nuevo para hoy o mañana avisa a los demás; *Me encargo*, solo a quien lo anotó. Terminar, metas y gastos no avisan. El servidor espera un minuto: lo deshecho no avisa y lo seguido llega junto. **(2) Resumen, a las 7 p. m.:** lo de mañana que cada uno tomó o que nadie ha tomado. Sin nada, no llega. **(3) Pagos de cada mes** (DA-55): avisan 3 días antes dentro del resumen, a quien los tomó o a todos si nadie los tomó. La deuda no gana ningún campo. **(4) Pagos del año:** sin campo nuevo. El último día del mes anterior la app pregunta qué día vence, y queda como pendiente. Sale en Pendientes aunque no haya avisos. **(5) Permiso:** se pide en Pendientes cuando ya hay algo anotado; primero pregunta la app y después el iPhone. *Ahora no* no insiste. **(6) Sin horario silencioso:** el celular ya lo tiene. **(7) Sin montos** en ningún aviso, y la app nunca dice que el aviso llegó, porque no lo sabe. **(8) Datos:** `celulares/[uid]/[idCelular]` y `avisados/`, que solo escribe el servidor. **(9) Servidor:** repo propio, `organiza2/servidor`, publicado con GitHub Actions; Blaze con alerta y con tope de gasto. **Ajusta DA-30** (el servidor no va en el repo del empaque). **Descartadas:** avisar todo lo que se anota, porque se vuelve ruido; avisar las deudas aparte, porque recordar que se debe no quita carga y lo que se olvida es el vencimiento; preguntar el día en Configuración, porque se pide meses antes de necesitarlo; pedir el permiso al abrir, porque gasta la única pregunta antes de que se entienda para qué sirve. **Costo aceptado:** los avisos por la web en iPhone pueden dejar de llegar solos; Pendientes sigue siendo donde está todo. | 🔲 Propuesta, por ratificar |

---

## 4. Orden de construcción, si se ratifica

**Antes que todo esto:** la semana y los pagos de cada mes (`semana.md`), usados dos semanas en casa. Avisar sobre una lista medio vacía no ayuda a nadie.

Una variable a la vez, cada paso con su versión y su prueba en los dos iPhone:

1. Prueba B: Blaze con sus dos topes, `organiza2/servidor` y una función mínima.
2. Reglas nuevas en la consola, **antes** del push.
3. El permiso, ⚙️ → Avisos y el aviso al momento. `sw.js` aprende a mostrar un aviso y a abrir la app al tocarlo.
4. El resumen de las 7, con lo de mañana y los pagos de cada mes a 3 días.
5. Los pagos del año. La pregunta en Pendientes no necesita servidor: puede ir antes.

**Al construir:**
- Todo aviso que llegue tiene que mostrarse: el iPhone retira el registro si recibe avisos sin mostrarlos (*reportado*, no probado).
- El permiso se pide dentro del toque, sin esperar nada antes.
- La hora y las fechas del servidor, en `America/Bogota`. Nunca `toISOString` (Fase 115).
- Mirar si el pendiente sigue siendo para hoy o mañana **al enviar**: lo escrito sin conexión puede subir días después.
- Si se agrega el Service Worker de FCM, que no reemplace a `sw.js`: son del mismo alcance.

## 5. Sin resolver

- El mockup de avisos todavía muestra Pendientes como hoy: se rehace sobre la semana cuando esté construida.
- Si 3 días alcanzan con un fin de semana o un festivo de por medio.
- Un aviso de prueba al prenderlos, para confirmar que llegan: se decide con lo que muestre la Prueba A.

## Fuentes (consultadas el 25 dic 2026)

- [WebKit: avisos en apps de la pantalla de inicio](https://webkit.org/blog/13878/web-push-for-web-apps-on-ios-and-ipados/)
- [FCM en la web](https://firebase.google.com/docs/cloud-messaging/web/get-started) · [de tokens a FID](https://firebase.google.com/docs/cloud-messaging/migrate/tokens-to-fids) · [registros viejos](https://firebase.google.com/docs/cloud-messaging/manage-tokens)
- [Precios de Firebase](https://firebase.google.com/pricing) · [alertas](https://firebase.google.com/docs/projects/billing/budget-alerts) · [topes de gasto](https://firebase.google.com/docs/projects/billing/spend-caps) · [Cloud Scheduler](https://cloud.google.com/scheduler/pricing)
- [Cloud Shell desde Firebase](https://firebase.google.com/docs/cloud-shell) · [autenticación de GitHub Actions](https://github.com/google-github-actions/auth)
- Reportes de registros que se pierden: [WebKit 273063](https://bugs.webkit.org/show_bug.cgi?id=273063) · [Firebase 8010](https://github.com/firebase/firebase-js-sdk/issues/8010)
