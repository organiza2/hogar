# La semana: con qué abre la app (26 dic 2026)

> **Estado: propuesta, sin ratificar y sin código.** Este documento es dueño de la pantalla de entrada y de los pagos de cada mes mientras se decide. Al ratificar, la DA-55 de la sección 5 pasa a `docs/arquitectura.md` y manda sobre este texto. Mockup: `docs/mockups/semana.html`.
>
> **Ajustada el mismo 26 dic con Jaime, sobre el mockup:** el módulo se sigue llamando *Pendientes*, sin número y sin botón *+ Gasto*; la pantalla no se mueve sola al abrir; y cambiar algo a *Cada mes* no lo deja atrasado. Falta Anny.
>
> Los avisos al celular son otra propuesta: `docs/propuestas/avisos.md` (DA-54). Van después.

---

## 1. Qué cambia y por qué

Hoy la app abre en Gastos (DA-48). Eso la presenta como app de finanzas. **Propuesta: que abra diciendo qué viene en la semana y quién lo tiene.**

**Origen (Jaime, 26 dic):** la portada de cada miembro del hogar sería el resumen de su semana. Salió de pensar los pagos que se repiten: administración, servicios, ruta escolar.

**La pregunta rectora:** hoy hay que entrar a Pendientes y leer una lista que mezcla lo de los dos. Con esto, al abrir se ve lo de uno y se sabe que lo demás está cubierto.

**No es una pantalla nueva:** es Pendientes puesto de primero y con vista de semana. Así no hay dos listas parecidas.

---

## 2. Decisiones

### 1. Qué muestra
- **Los próximos 7 días,** contando hoy, por día. No de lunes a domingo: el domingo saldría vacía justo cuando planean.
- **Lo de uno (*Tuyo*) y lo que nadie ha tomado (*Me encargo*).** Lo que tomó otra persona queda plegado en una línea: *Anny se encarga de 3 cosas*.
- Arriba, *Quedó pendiente*. Abajo, plegado: *Más adelante* y *Ya está*.
- **El módulo va sin número** (Jaime). La app abre ahí, así que lo de hoy ya se ve. *Costo:* desde Gastos o Metas no se sabe si hay algo para hoy.

**Regla, para que no se vuelva un tablero:** a la semana solo entra lo que alguien tiene que hacer, con fecha. Ni saldos, ni presupuesto, ni barras, ni metas.

### 2. Registrar un gasto
Se toca **Gastos** y luego el monto: un toque más que hoy, cuando la app abre ahí. Se mira en las dos semanas de uso. Si molesta, al tocar *Gastos* el cursor puede quedar de una vez en el monto, sin otro botón.

*Descartado en el mockup (Jaime):* un botón *+ Gasto* en esta pantalla. Flotando abajo tapaba los *Me encargo*; arriba, Jaime lo quitó al verlo: la pantalla hacía dos cosas a la vez.

### 3. En qué abre
En Pendientes, con *Tu semana*. **Mientras el hogar no haya anotado nada, en Gastos,** como hoy: abrir en una lista vacía no le sirve a quien solo registra gastos.

**Al abrir, la pantalla no se mueve sola.** El teléfono recuerda si el hogar ya anotó algo y abre de una vez donde es, con *Cargando...* mientras llegan los datos. Si no lo sabe, abre en Gastos y se queda ahí. La primera versión del mockup abría en Gastos y saltaba al llegar los datos: con internet lento, sacaba a la persona con el gasto a medio escribir (*confirmado en el mockup*).

*Efecto:* la primera vez con la versión nueva, cada celular abre en Gastos.

### 4. Nombres
- La pestaña *Hoy* pasa a **Inicio**. Es el centro del hogar; adentro van los módulos: Pendientes · Gastos · Metas, en ese orden.
- **El módulo se sigue llamando Pendientes,** y *Tu semana* es el título adentro: uno dice qué es, el otro qué se está viendo.
- *Semanal*, al anotar, pasa a **Se repite**: *Cada semana* o *Cada mes*.

*Descartados para el módulo:* *Semana*, porque ahí también están *Más adelante* y *Ya está*; *Planeador*, porque ya es el nombre de toda la v3.0; *Agenda*, porque hace pensar en citas con hora.

### 5. Pagos y cosas de cada mes
- Se elige el día, del 1 al 31. Si el mes no lo tiene, vale el último.
- Al marcarlo, vuelve el mes siguiente.
- **Si no se marca, sale una sola vez en *Quedó pendiente***, la última. No se acumula mes tras mes. Lo semanal sigue como hoy: si pasó, pasó.
- **Este mes no toca**, al editar: se salta ese mes. Es para la ruta en vacaciones.
- **Pasar algo a *Cada mes*, o corregirle el día, cuenta desde la próxima vez:** no aparece atrasado por un día que ya pasó. Lo que ya estaba atrasado sigue atrasado. Lo hecho, lo saltado y quién lo tomó ese mes pasan al día nuevo: un pago ya hecho no se vuelve a pedir.
- La cuota de una deuda es un pago más. La deuda no gana ningún campo.

### 6. Me encargo siempre
En algo que se repite, *Me encargo* pregunta **¿Solo esta vez o siempre?** Con *Siempre* sale de la semana de los demás. Se suelta al editar: *Ya no me encargo siempre*. Suelta todas las fechas, no una sola; si ese día no puede, el otro igual lo marca como hecho.

Respeta lo descartado en `producto.md` (*Asignar tareas*): cada uno se ofrece; nadie le pone nada a otro.

---

## 3. Modelo de datos

En `hogares/{codigoHogar}/pendientes/{id}`, además de lo que ya hay:

```
mes: 10                  cada mes, ese día. Nunca junto con fecha ni con dias
siempre: uid             quién se encarga siempre. Solo si se repite
saltos/{fecha}: true     ese mes no toca. Solo con mes
```

En qué abre se guarda en el teléfono, no en Firebase: `localStorage`, `semana_{codigoHogar}`.

Al cambiar el día de algo de cada mes, `hechos`, `encargos` y `saltos` de ese mes se mueven a la fecha nueva. Si el día nuevo ya pasó y no se debía, se guarda en `saltos`. No hace falta otro campo.

`encargos/{fecha}` y `hechos/{fecha}` no cambian: cada vez tiene su fecha. Si hay un encargo para esa fecha, gana sobre `siempre`.

**Las reglas se publican antes que la app** (*confirmado en código*): las de hoy exigen `fecha` o `dias`, así que Firebase rechazaría un pendiente de cada mes. La vista de semana sola no necesita reglas nuevas. *Hipótesis:* que las reglas de abajo acepten mover `hechos`, `encargos` y `saltos` en una sola escritura; esas 32 comprobaciones son anteriores a ese cambio.

**Una app sin actualizar** no muestra lo de cada mes, pero no se daña: la lista se salta lo que no tiene `fecha` ni `dias` (*confirmado en código*).

**Reglas propuestas,** dentro de `pendientes/$id`. `.validate` reemplaza al de hoy; lo demás se agrega. 32 comprobaciones sin fallas en targaryen, no en Firebase real:

```json
{
  ".validate": "newData.hasChildren(['titulo','por','en']) && !(newData.hasChild('fecha') && newData.hasChild('siempre')) && ((newData.hasChild('fecha') && !newData.hasChild('dias') && !newData.hasChild('mes')) || (!newData.hasChild('fecha') && newData.hasChild('dias') && !newData.hasChild('mes')) || (!newData.hasChild('fecha') && !newData.hasChild('dias') && newData.hasChild('mes')))",
  "mes": {
    ".validate": "newData.isNumber() && newData.val() >= 1 && newData.val() <= 31 && newData.val() % 1 === 0"
  },
  "siempre": {
    ".validate": "newData.isString() && root.child('hogares').child($codigoHogar).child('miembros').child(newData.val()).exists() && !newData.parent().child('fecha').exists() && newData.parent().child('titulo').exists()"
  },
  "saltos": {
    "$fecha": {
      ".validate": "$fecha.matches(/^20[0-9][0-9]-(0[1-9]|1[0-2])-(0[1-9]|[12][0-9]|3[01])$/) && newData.val() === true && newData.parent().parent().child('mes').exists()"
    }
  }
}
```

---

## 4. Textos (por aprobar)

- **Inicio** · **Pendientes** · **Tu semana** · Hoy · Mañana · Lunes 28 · Quedó pendiente (en Solo: *Te quedó pendiente*)
- *Tuyo* · *Me encargo* · Anny se encarga de 3 cosas
- **Semana tranquila.** No hay nada para ti en los próximos 7 días. (En Solo: *No tienes nada para los próximos 7 días.*)
- Sin nada anotado: **Aquí ves lo que viene en la semana.** Anoten lo que hay que hacer y los pagos de cada mes.
- + ¿Qué hay que hacer? · Se repite · Cada semana · Cada mes
- Elige qué día del mes. · Queda cada mes, el 31. Si el mes no lo tiene, el último día.
- **¿Solo esta vez o siempre?** · *Siempre* · *Solo esta vez* · ✓ Te encargas tú siempre
- Este mes no toca · ✓ Este mes no. Vuelve el próximo · Ya no me encargo siempre

---

## 5. DA-55, redactada para ratificar

> Al ratificar, se pega como fila en `arquitectura.md` §9, con la fecha, y se anota en DA-48 lo que cambia.

| DA-55 | **La app abre en la semana de cada uno, y un pago que se repite es un pendiente de cada mes.** 🔲 **Propuesta (26 dic 2026), por ratificar**, con el mockup `docs/mockups/semana.html`. **Origen (Jaime):** que la portada de cada miembro sea el resumen de su semana. **(1) Portada:** Pendientes pasa a ser el primer módulo y muestra *Tu semana*: los próximos 7 días, por día, con lo de uno y lo que nadie ha tomado. Lo que tomó otra persona queda en una línea plegada; si algo suyo se atrasa, no se avisa (**por confirmar con Anny**). **(2) Solo entra lo que alguien tiene que hacer, con fecha:** ni saldos, ni presupuesto, ni metas, ni un botón para anotar gastos. **(3) En qué abre:** el teléfono recuerda si el hogar ya anotó algo; si no, abre en Gastos. La pantalla no se mueve sola cuando llegan los datos. **(4) Nombres:** la pestaña *Hoy* pasa a *Inicio*; el módulo sigue siendo *Pendientes*, sin número. **(5) Cada mes:** `mes`, del 1 al 31; si el mes no tiene ese día, vale el último. Sin marcar, sale una sola vez como pendiente; no se acumula. *Este mes no toca* guarda `saltos/[fecha]`. Al pasar algo a cada mes o corregirle el día, cuenta desde la próxima vez, y lo ya hecho sigue hecho. **(6) Me encargo siempre:** `siempre`, solo en lo que se repite; cada uno se ofrece, no se asigna. **Ajusta DA-48:** el nombre de la pestaña, el orden de los módulos, que abre en Gastos y el número en el módulo, que se retira. **Descartadas:** una pantalla de inicio aparte, porque serían dos listas parecidas; la semana de lunes a domingo, porque el domingo saldría vacía; mostrar siempre lo del otro, porque se vuelve supervisión; llamar al módulo *Semana* o *Planeador*, porque el primero se queda corto y el segundo ya nombra toda la v3.0; *+ Gasto* en esta pantalla, porque la pone a hacer dos cosas; el día de pago dentro de la deuda, porque solo sirve para deudas; crear los pagos solos desde el presupuesto, porque llenaría la lista de lo que quizá va por débito automático. **Costo aceptado:** hay que marcar el pago y registrar el gasto aparte, y anotar un gasto pide un toque más. | 🔲 Propuesta, por ratificar |

---

## 6. Orden de construcción, si se ratifica

Meta: antes de que empiece el colegio, el lunes 18 de enero. Dos entregas, cada una con su versión y su prueba en los dos iPhone:

1. **La semana:** la lista por días, lo del otro plegado, *Tuyo*, los nombres y en qué abre. Sin datos ni reglas nuevas.
2. **Cada mes y *Me encargo siempre*:** primero las reglas en la consola, después el push.

Luego, dos semanas de uso con los pagos reales de la casa. Después, los avisos.

**Qué toca** (*confirmado en código*, salvo lo que se descubra al construir):
- `js/pendientes.js`, `js/ui.js` (`irHoy`), `index.html`, `css/pendientes.css` y `docs/firebase-rules.json`.
- `js/ayudas.js` (DA-53): los globos apuntan a Gastos como primera pantalla y a `#pnForm`, que ahora empieza plegado.
- `js/presupuesto.js` (dos textos), `js/analisis.js` y el globo de *¿Quién pagó?* en `js/ayudas.js`: dicen que se anota *en Hoy*.
- `pruebas/`: las que cuentan con que la app abre en Gastos o con el número en *Pendientes*.
- `REGLAS_IA.md`: el invariante *Hoy es donde se registra* cambia de nombre. Después hay que **volver a pegar la Parte II completa** en claude.ai.
- `docs/ui_guide.md`: pestañas, módulos y el componente *Tuyo*.

## 7. Sin resolver

- **Anny no lo ha visto.** Mostrárselo sin explicarle y mirar qué toca primero. La prueba: si entiende sola *Jaime se encarga de 4 cosas*.
- **Un atraso del otro queda escondido** en su línea plegada. Jaime está de acuerdo en dejarlo así, para no vigilar; falta confirmarlo con ella. Si prefiere enterarse, la línea lo dice: *Jaime se encarga de 3 cosas · 1 atrasada*.
- **Los textos de la sección 4,** por aprobar.
- **Si solo uno anota,** la semana se vuelve la lista que uno le pone al otro. No lo resuelve el diseño: se mira en el uso.
- Si el toque de más para anotar un gasto molesta: se mira en el uso.
- Unir *marcar el pago* con *registrar el gasto*: mejora para después.
