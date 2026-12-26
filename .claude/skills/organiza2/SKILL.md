---
name: "organiza2"
description: "Contexto del proyecto Organiza2: PWA para organizar la vida en pareja y familia en Latinoamerica (NO es una app financiera). Usalo cuando se trabaje en diseno, codigo, arquitectura o producto de Organiza2 - identidad visual, interfaz, onboarding, piloto de familias, bugs, decisiones de arquitectura (DA)."
---

# Organiza2 - Contexto del proyecto

> Este Skill es dueno de tres cosas: **identidad breve**, **vocabulario** y **donde ir a mirar**.
> No lleva criterio de trabajo (vive en `REGLAS_IA.md`), ni decisiones (`docs/arquitectura.md`),
> ni estado (`docs/producto.md`), ni reglas visuales (`docs/ui_guide.md`), ni valores de diseno (los define el CSS).

## Que es

PWA en espanol para organizar la vida en pareja y familia en Latinoamerica. El hogar (no el individuo) es la entidad responsable: el usuario existe para autenticarse, el hogar existe para organizar la vida.

**NO es una aplicacion financiera.** Finanzas es solo uno de los modulos del ecosistema; el Planeador es el segundo y Alimentacion viene despues.

```
Hogar (entidad principal)
   -> Finanzas . Planeador . Alimentacion
```

Todo dato vive bajo `hogares/{codigoHogar}/`.

Slogan: *"Organizamos tu vida en pareja."*

Stack: HTML/CSS/JS vanilla, sin frameworks, sin npm, sin build step. Firebase Realtime Database + Auth (Google). GitHub Pages. PWA con Service Worker.

El desarrollo completo -- que es, que NO es, ADN -- vive en `docs/contexto_maestro.md`.

## Vocabulario

| Termino | Significado |
|---|---|
| **Hogar** | La entidad principal. Codigo de 6 caracteres alfanumericos en mayusculas |
| **Perfil del hogar** | Los flags `tiene...` del hogar (DA-35, DA-39): deciden que categorias ve cada hogar. La lista viva esta en `js/presupuesto.js` |
| **Presupuesto Base** | La configuracion anual del hogar. No es la vista del mes |
| **Reto** | Lo que el hogar quiere lograr; se elige al crearlo (DA-40) |
| **Como vamos** | La pantalla del reto: una meta, un paso para hoy y los meses logrados (DA-46). Solo lectura |
| **Semaforo** | En Analisis: lo gastado contra lo planeado por categoria, en color. Ahi vive el detalle del mes (DA-46) |
| **Pendientes** | Lo que hay que hacer, para un dia (con hora si la tiene), cada semana o cada mes. Primer modulo de Inicio: abre con la semana de cada uno (DA-55) |
| **Me encargo** | Un miembro se ofrece a hacer un pendiente. Se ofrece, no se asigna |
| **Metas** | Ahorrar para algo o salir de una deuda (DA-49, DA-50). Modulo dentro de Inicio |
| **Revision del ano** | En enero el presupuesto se hereda y el hogar lo revisa junto (DA-45); al cerrar, invita a crear la meta del ano |
| **Piloto** | La validacion con familias reales. Decide si el producto se abre al publico, no si se construye un modulo |
| **DA-###** | Decision de arquitectura ratificada. Viven en `docs/arquitectura.md` |
| **Fase ##** | Una sesion de trabajo cerrada. Viven en `docs/bitacora.md` |

Deuda tecnica y bugs conocidos: `docs/bitacora.md`.

## Sistema de diseno

**Dueno de las reglas visuales: `docs/ui_guide.md` (DA-41).** Principios de UX, estructura de pantalla, tokens (nombre y uso), componentes y sus estados, logo e iconografia (incluida la Regla de Branding), tono de los textos en pantalla y lo que no se hace. Este Skill no copia ninguna de esas reglas.

- Valores (color, letra, espacio, radio, sombra): `:root` en `css/base.css`
- `admin.html` es standalone y define su propio `:root`

## Donde ir a mirar

No asumir el estado del proyecto. Estos documentos cambian cada sesion; este Skill no los duplica.

| Buscas | Archivo |
|---|---|
| Criterio de trabajo, invariantes, protocolo de arranque | `REGLAS_IA.md` (raiz) |
| Que es el producto y que NO es | `docs/contexto_maestro.md` |
| Decisiones de arquitectura (DA) y funciones unicas | `docs/arquitectura.md` |
| Vision, roadmap, estado del piloto, modelo de negocio | `docs/producto.md` |
| Historial de sesiones, aprendizajes, deuda tecnica | `docs/bitacora.md` |
| Reglas de interfaz: UX, componentes, tokens, tono en pantalla | `docs/ui_guide.md` |
| Decisiones de diseno de junio 2026 (historico) | `docs/decisiones_junio2026.md` |
| Puerta de entrada e indice | `README.md` |
| Firebase simulado para probar con dos telefonos | `pruebas/LEEME.md` |
| Lo que la app hace de verdad | El codigo |

Repo: `github.com/organiza2/hogar` . App: `organiza2.github.io/hogar` . Firebase: `organiza2-a09ef`

## Al trabajar visualmente

Antes de disenar o tocar la interfaz, leer `docs/ui_guide.md` completa y el mockup aprobado de la pantalla en `docs/mockups/`. Los valores se leen del CSS, no se improvisan.
