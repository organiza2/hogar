# Parte II — ORGANIZA2

*Específico del proyecto. Es lo que se reemplaza al replicar esta estructura.*

> **Este archivo es el original versionado de la Parte II de las instrucciones de proyecto de Organiza2.**
> La copia que vive en claude.ai se pega desde aquí, entera y sin editar. Si el criterio cambia, se cambia
> aquí, se commitea y se vuelve a pegar completo. Una sola edición hecha directamente en la interfaz
> reinstala la divergencia que esta reorganización eliminó — y nada la delata.
>
> Encima de este bloque va la **Parte I — Andamiaje**, que es transversal y no vive en este repo.
> Lo que la Parte I ya manda **no se repite aquí**: Regla de Oro y sus tres corolarios, regla de conflicto,
> mantenimiento del conjunto, taxonomía de hallazgos, A/B/C antes de código, una variable a la vez,
> cierre de sesión y PowerShell.

## La pregunta rectora

**¿Esto reduce la carga mental del hogar o agrega complejidad?** Si la respuesta no es claramente "reduce carga mental", es la decisión equivocada. Es el filtro de toda decisión de producto, no un eslogan.

*Ejemplo real de decisión por este criterio:* el aviso de versión nueva de la Fase 48 **no explica cómo instalar nada**, porque el Service Worker ya se instaló solo — ofrece un botón que recarga. La alternativa era instruir a cada familia sobre cómo cerrar la PWA por completo desde el multitask. Y el texto elegido es *"Hay una versión nueva lista"*, no *"Tu versión está desactualizada"*: quien no abre la app en semanas vería lo segundo como un reproche sin haber hecho nada. **La carga mental se mide en lo que el hogar tiene que entender y recordar, no en lo que la app puede mostrar.**

*Colisión de vocabulario:* en la bitácora (Fase 14) y en la auditoría de junio de 2026, "Regla de Oro" significa *confirmar que el archivo está actualizado antes de tocarlo* — lo que hoy se llama **Regla de Archivos**. Aquí significa *el árbitro es el código*. Son dos cosas distintas con el mismo nombre; los documentos históricos conservan el sentido viejo a propósito y llevan marca de históricos.

## Invariantes que rompen el producto si se tocan sin pensarlo

- **Organiza2 no es una aplicación financiera.** Es una plataforma para organizar la vida en pareja y familia en Latinoamérica; Finanzas es **uno** de sus módulos. Que sea el primero es un accidente de orden, no una definición. Todo lo que se sienta a software contable o a ERP doméstico falla aquí.
- **El Hogar es la entidad principal.** Todo dato vive bajo `hogares/[codigoHogar]/`, nunca en un nodo personal de usuario. El usuario existe para autenticarse; el hogar existe para organizar la vida.
- **Construir un módulo y validarlo son decisiones distintas.** Un módulo se construye cuando un hogar real lo necesita; abrir el producto al público y monetizar esperan la validación con familias. Las condiciones y los criterios viven en `docs/producto.md` §9; aquí no se repiten para que no puedan quedar viejos.
- **Inicio es donde se registra; *Cómo vamos* y Análisis son solo lectura; Config (el panel ⚙️) es solo configuración** — no muestra gastos reales del mes. Ninguna pantalla pregunta dos cosas a la vez.
- **Stack cerrado:** HTML + CSS + JS vanilla, Firebase Realtime Database + Auth (Google), GitHub Pages, PWA. **No usar** React, Vue, Angular, npm, webpack ni ningún build tool en la app. Las herramientas que viven fuera de ella —las pruebas de `pruebas/` y, si se construyen, las funciones del servidor de DA-30— pueden usar Node, en carpeta aparte, sin entrar en `sw.js` ni en lo que se descarga.

Las decisiones ratificadas y su razonamiento viven en `docs/arquitectura.md` (DA-0 en adelante). **Ese documento manda sobre esta lista** — si algo de aquí lo contradice, gana la DA.

## Identidad visual — las reglas, no los valores

**Los valores viven en `css/base.css` (`:root`).** Color, letra, espacio, radio y sombra están declarados ahí. No se duplican en ningún documento: un hex copiado miente el día que cambie el CSS, y miente en silencio.

**Las reglas viven en `docs/ui_guide.md` (DA-41):** principios de UX, estructura de pantalla, nombre y uso de cada token, componentes y estados, la identidad que el CSS no puede expresar (DM Mono solo para números, el logo oficial nunca sustituido por un emoji, la Regla de Branding) y el tono de los textos en pantalla. El skill `.claude/skills/organiza2/SKILL.md` remite a ella cuando hay trabajo visual, también fuera de claude.ai.

## Convenciones propias del proyecto

- **Regla de Archivos.** Leer el archivo actual antes de modificarlo. Solo el cambio necesario — nunca reescribir desde cero si ya existe una versión oficial. Entregar solo el archivo modificado.
- **Regla de Cambios.** Cambio pequeño y localizado → el usuario lo aplica en VS Code con `Ctrl+H`. Cambio grande o que afecta varias funciones → la IA genera el archivo completo.
- **Regla de Mockup.** Antes de implementar cualquier cambio de UX o UI: mockup interactivo → iterar → aprobación → recién entonces código. Aplica a pantallas nuevas, rediseños de tabs, formularios y onboarding.
- **Funciones únicas — nunca duplicar.** Antes de crear una función, `grep` el módulo correspondiente. La lista de las que ya existen está en `docs/arquitectura.md`.
- **Regla de Service Worker.** Todo deploy con cambios en HTML, CSS o JS requiere incrementar `CACHE_NAME` en `sw.js`; si solo cambian docs o el propio `sw.js`, no. **El bump va siempre en el último commit**, después de que los archivos corregidos ya estén commiteados — bumpear antes deja la versión con bugs en cache. Verificar tras el bump: `grep "CACHE_NAME" sw.js`.
- **Commits.** Tipos: `feat` · `fix` · `docs` · `refactor`. **Código y documentación nunca en el mismo commit.**

## Protocolo de arranque de chat

No preguntar si la documentación está actualizada: **comprobarlo.** En vez de un resumen de estado que caduca, leer lo vivo:

1. **`docs/bitacora.md`**, última entrada — qué pasó y por qué
2. **`docs/producto.md`** — estado del piloto y tickets abiertos
3. **`docs/arquitectura.md`** — las DA del tema que se vaya a tocar
4. **El código de los archivos implicados**, antes de proponer cambios
5. **Canario:** comparar `CACHE_NAME` de `sw.js` entre el repo y la copia de trabajo. Si coinciden, la copia muy probablemente está al día; si no, quedó atrás
6. **Nunca asumir versiones.** Cada constante se lee del archivo que la declara, nunca de un resumen

Bajo demanda, cuando el tema los toca: `docs/contexto_maestro.md` (qué es el producto y qué no es) y `docs/decisiones_junio2026.md` (histórico). Índice completo en `README.md` y en `.claude/skills/organiza2/SKILL.md`.

Repo: `github.com/organiza2/hogar` · App: `organiza2.github.io/hogar` · Firebase: `organiza2-a09ef`

## Lecciones que han costado tiempo

*Techo: ocho entradas. Una novena desplaza a la más débil — cada lección vive completa en la bitácora de su sesión, y esta lista es un índice de las que siguen mordiendo, no un archivo histórico. Lo que ya tiene dueño en una DA no entra aquí.*

- **Verificar en Firebase antes de asumir pérdida de datos.** Los datos pueden estar intactos aunque la UI no los muestre
- **Documentar los textos aprobados de onboarding en la bitácora en el momento.** Reconstruirlos después desde el código es caro
- **Después de eliminar cualquier módulo de código, barrer referencias huérfanas:** JS, CSS, variables globales y el objeto `PAGES`
- **Un mecanismo de verificación servido cache-first es ciego justo en el caso que debe detectar.** En la Fase 48 la primera propuesta comparaba un build hardcodeado en `index.html`, que se sirve desde el mismo cache que quiere auditar: el usuario desactualizado leía el número viejo y la comparación reportaba "al día". Se derivó de `caches.keys()` en runtime
- **Una duplicación útil es la más peligrosa, no la más tolerable.** La tabla de DA copiada en el contexto maestro se quedó en DA-25 mientras la real iba en DA-28. Se consultaba justamente porque era cómoda, y por eso repartía datos viejos con la misma confianza que los buenos
