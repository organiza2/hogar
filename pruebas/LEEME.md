# Pruebas

Un Firebase de mentira para probar la app con las reglas de `docs/firebase-rules.json` y dos teléfonos a la vez. **No es parte de la app:** no está en `sw.js`, nadie lo descarga y cambiarlo no lleva bump. No toca el Firebase real.

| Archivo | Qué hace |
|---|---|
| `servidor.js` | El Firebase de mentira |
| `telefono.js` | Abre la app en un teléfono simulado, con datos de ejemplo |
| `metas.js` · `metas-corregir.js` | Comprobaciones de Metas |
| `deudas.js` | *Salir de una deuda*, con tres tarjetas: dos teléfonos, reglas y revisión de año |
| `deudas-personales.js` | *¿De quién es?* y su aparte en *¿Quién pagó?* |
| `linea-metas.js` | La línea de metas y deudas en *Cómo vamos* |
| `revision-cierre.js` | El cierre de la revisión de año, con el reloj en enero |
| `semana.js` | La semana al abrir, los pagos de cada mes, *Me encargo siempre* y sus reglas, con el reloj fijo |
| `ayudas.js` | Los globos de la primera vez. Las demás pruebas los dan por vistos |
| `regresion.js` | Compara con una versión anterior: mismas pantallas y mismas escrituras |

## Cómo se corre

Necesita Node. Las librerías se instalan **fuera del repo**, porque Organiza2 no usa npm (`REGLAS_IA.md`):

```
mkdir ../pruebas-librerias
cd ../pruebas-librerias
npm init -y
npm install ws@7 targaryen@3 firebase@9.23.0 playwright
npx playwright install chromium
```

`firebase` va en la misma versión que carga `index.html`. Después, desde la carpeta del repo, en PowerShell:

```
$env:NODE_PATH = "$PWD/../pruebas-librerias/node_modules"
node pruebas/metas.js
node pruebas/metas-corregir.js
node pruebas/deudas.js
node pruebas/deudas-personales.js
node pruebas/linea-metas.js
node pruebas/revision-cierre.js
node pruebas/semana.js
node pruebas/ayudas.js
node pruebas/regresion.js <carpeta con la version anterior>
```

En Linux, la primera línea es `export NODE_PATH="$PWD/../pruebas-librerias/node_modules"`. Cada una termina con *N bien 0 mal*; lo que falla sale con ✗.

## Para probar otro módulo

Copiar `metas-corregir.js`, que es la más corta: `datos()` arma el hogar, `srv()` levanta el servidor y `tel()` abre cada teléfono. Cada prueba usa sus propios puertos.

## Límites

- Es Chrome, no Safari: la prueba en los iPhone sigue haciendo falta.
- La sesión de Google es simulada.
- Las reglas las aplica targaryen, no Firebase.
