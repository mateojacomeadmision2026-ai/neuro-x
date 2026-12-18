# TEST_REPORT.md — Informe de pruebas, rendimiento y auditoría visual

- **Fecha de ejecución:** 2026-12-18 (UTC)
- **Versión evaluada:** `1.0.0-partial`
- **Entorno:** Linux (Ubuntu 24.04), Node.js 22, Google Chrome headless (`/usr/bin/google-chrome`) con WebGL por software **SwiftShader** (`--use-gl=angle --use-angle=swiftshader --enable-unsafe-swiftshader`).
- **Motores no probados:** Firefox y WebKit **no** están instalados en esta máquina virtual. **No** se han realizado pruebas físicas en iPad 11" (chip A16), iPhone 16 ni Safari de iPadOS/iOS; la emulación de Chrome headless no sustituye esas pruebas.

---

## 1. Resumen de comandos ejecutados

| Comando | Herramienta | Resultado | Detalles exactos |
|---|---|---|---|
| `npm run inventory` | `scripts/build-inventory.mjs` (Vite SSR loader) | **OK (exit 0)** | Genera `CONTENT_INVENTORY.json` directamente desde los exports TypeScript reales (30 módulos, 437 estructuras, 100 patologías, 500 glosario, 25 lecciones, 15 casos, 96 preguntas, 120 flashcards, 34 simuladores). |
| `npm run lint` | `oxlint src` | **OK (exit 0)** | **0 errores**, **20 advertencias** en 86 archivos (116 reglas, 301 ms). Advertencias de React Compiler sobre mutaciones imperativas Three.js en `BrainCanvas.tsx`, `only-export-components` y `no-control-regex` en `sanitizeText`. |
| `npm run typecheck` | `tsc -b` (TypeScript ~7.0.2 estricto) | **OK (exit 0)** | **0 errores** (`verbatimModuleSyntax: true`, `erasableSyntaxOnly: true`). |
| `npm test` | Vitest 5.1.2 (`jsdom` + `fake-indexeddb`) | **OK (exit 0)** | **2/2 archivos**, **19/19 pruebas pasadas** (`simulations.test.ts`: 13; `contentAndPersistence.test.ts`: 6). |
| `npm run build` | `tsc -b && vite build` (Vite 8.4.3) | **OK (exit 0)** | Compilado en **1,90 s** (última corrida tras ajustar `vendor-react`). PWA v2.0.0: **99 entradas precacheadas (4.614,65 KiB)** en `dist/sw.js`. |
| `npm run test:e2e` | Playwright 1.66.1 (Chrome headless) | **OK (exit 0)** | **3/3 pruebas pasadas** en **57,0 s** (sin reintentos). |
| `npm audit --omit=dev` | npm | **OK (exit 0)** | **0 vulnerabilidades** en dependencias de producción. |
| `npm audit` | npm | **4 moderadas** | Exclusivamente en la cadena transitiva de compilación `vite-plugin-pwa → workbox-build → glob → minimatch` (`--force` degradaría `vite-plugin-pwa` a `1.1.0`, rompiendo Vite 8). |

---

## 2. Cobertura de pruebas

### Unitarias e integración (Vitest — 19 pruebas)
- **`src/tests/simulations.test.ts` (13 pruebas):** Nernst, Goldman-Hodgkin-Katz, Hodgkin-Huxley (RK4, disparo de potenciales de acción y bloqueo de `ḡ_Na`), FitzHugh-Nagumo, velocidad de conducción (mielinizada vs. amielínica), sumación PEPS/PIPS, red LIF + STDP, modelo de dos procesos de Borbély, curvas dosis-respuesta de Hill/Schild, curva volumen-presión de Monro-Kellie, retroalimentación endocrina, generador EEG sintético, escalas GCS/GCS-P y NIHSS, y planificador FSRS.
- **`src/tests/contentAndPersistence.test.ts` (6 pruebas):** Conteos exactos de datasets (`30` módulos, `437` estructuras, `12` pares craneales, `31` espinales, `18` neuroquímicos, `30` vías, `50` mecanismos, `100` patologías, `12` clases farmacológicas, `31` Mind X, `20` experimentos, `35` cortes RM/TC, `15` histología); unicidad de preguntas, IDs, opciones, calificación y cobertura de los **12 formatos**; unicidad de patologías, flashcards y glosario; validación de que todos los `refIds` existen en `src/data/references.ts` y de que las profundidades `sencilla` y `avanzada` difieren; búsqueda léxica/difusa con tildes, errores tipográficos y sinónimos; exportación, validación Zod (rechazo de esquema inválido) e importación en IndexedDB (Dexie).

### End-to-End, responsive y offline (Playwright — 3 pruebas)
1. **Flujo integral, 3D real, búsqueda, persistencia, simulador, examen, caso y recarga (`44,8 s`):**
   - Carga inicial del dashboard (`#/`), desaparición del splash.
   - Apertura del buscador universal (`GlobalSearch` diferido) y consulta `hipocampo`.
   - Navegación al Atlas 3D (`/#/atlas`), verificación HTTP 200 de `models/brain.glb` (`brainLoadedHttp=true`) y `draco/draco_decoder.wasm` (`dracoWasmHttp=true`), y espera hasta finalizar la decodificación Draco y el renderizado.
   - Navegación y capturas en Electrofisiología, Neurorradiología (RM real), Neuron Lab 3D, EEG Master, Mind X, Neuropatología y Neurociencia cognitiva.
   - Completado de lección N1.1 en Academia, recarga de página (`page.reload()`) sin repetición del splash y verificación estricta del botón `Completada` y contador `1 / 25`.
   - Creación de nota (`Nota E2E`) en Progreso, recarga y verificación de persistencia en IndexedDB.
   - Inicio de examen corto de 5 preguntas en Evaluaciones (`Pregunta 1 / 5`).
   - Avance de paso en Hospital Virtual (`NEURO CLINIC`).
   - Inspección de tabla de inventario real en Fuentes (`/#/sources`).
   - Cambio a tema claro y captura visual.
   - **Peticiones HTTP ≥ 400:** `0` (excluyendo `favicon.ico`).
   - **Errores críticos de consola / `pageerror`:** `0`.
2. **Auditoría de 10 tamaños de pantalla sin desbordamiento horizontal (`5,7 s`, tolerancia `≤ 2 px`):**
   - `375 × 667` (iPhone SE) — **OK**
   - `390 × 844` (iPhone 14) — **OK**
   - `393 × 852` (iPhone 16) — **OK**
   - `768 × 1024` (iPad mini) — **OK**
   - `820 × 1180` (iPad A16 vertical) — **OK**
   - `1180 × 820` (iPad A16 horizontal) — **OK**
   - `1024 × 1366` (iPad Pro) — **OK**
   - `1366 × 768` (Laptop HD) — **OK**
   - `1440 × 900` (Laptop 1440) — **OK**
   - `1920 × 1080` (Desktop FHD) — **OK**
3. **Funcionamiento offline real con Service Worker y caché (`3,9 s`):**
   - Activación de `navigator.serviceWorker.ready` en `/#/downloads`.
   - Recarga para control de la pestaña por el SW, activación de `context.setOffline(true)`, navegación a `/#/glossary` y verificación de carga de `500 resultados` sin conexión.

---

## 3. Tamaño de producción y mediciones de rendimiento

### Tamaño total (`dist/`)
- **Total:** `12.290.543 bytes` (**~11,72 MiB** / `13M` en bloques de disco).
- Desglose: `dist/assets` (`5,7 MB`), `dist/models` (`4,5 MB`), `dist/draco` (`756 KB`), `dist/imaging` (`456 KB`), `dist/images` (`436 KB`), `dist/icons` (`324 KB`).
- **Precaché PWA (`dist/sw.js`):** `99` entradas, **4.614,65 KiB** (`models/*.glb`, `draco/*` y `assets/draco_*` excluidos del precaché; se cachean bajo demanda o desde el Centro de descargas).

### JavaScript inicial precargado en `dist/index.html`
- `index-FBToYAmg.js`: `66,68 KiB` (`20,66 KiB gzip`)
- `rolldown-runtime-BLXQ4ufn.js`: `0,76 KiB` (`0,44 KiB gzip`)
- `vendor-react-Ctji66mi.js`: `201,42 KiB` (`62,42 KiB gzip`)
- `vendor-router-D-_-ZKo4.js`: `37,62 KiB` (`13,33 KiB gzip`)
- `vendor-icons-CoF7FG4P.js`: `23,72 KiB` (`8,14 KiB gzip`)
- `vendor-state-BbtHrjYW.js`: `179,00 KiB` (`53,12 KiB gzip`)
- `vendor-charts-BG9IJD7j.js`: `472,07 KiB` (`129,84 KiB gzip`) *(aún precargado por símbolo compartido)*
- **Total JS inicial en `index.html`:** `981,27 KiB` sin comprimir / **`287,94 KiB gzip`** (por debajo del objetivo de 500 KB).
- **Chunks diferidos pesados (no precargados al inicio):** `vendor-three` (`990,48 kB` / `263,04 kB gzip`), `anatomyCatalog` (`404,73 kB` / `73,17 kB gzip`), `pathologies` (`318,37 kB` / `101,76 kB gzip`), `lessons` (`184,62 kB` / `65,07 kB gzip`), `GlobalSearch` (`3,24 kB` / `1,56 kB gzip`), `brain.glb` (`4,5 MB`).

### Tiempos medidos (Chrome headless local contra `vite preview`, SwiftShader)
- **Render inicial (`NEURO X` visible):** **738 ms** (objetivo `< 3.000 ms`).
- **Carga y decodificación de `brain.glb` (437 nodos / 563 primitivas Draco) bajo SwiftShader CPU:** **3.460 ms** (osciló entre 2.504 y 3.460 ms en 3 corridas).
- **FPS en GPU real (iPad A16 / Safari):** **no medidos** (requiere dispositivo físico; no se afirman 30/60 FPS sin medición real).

---

## 4. Auditoría visual (capturas inspeccionadas)

Se inspeccionaron visualmente 15 capturas generadas en `e2e-shots/` (directorio excluido de Git):
`01-dashboard-desktop.png`, `02-atlas-3d.png`, `03-electrophysiology.png`, `04-neuroradiology.png`, `05-academy.png`, `06-sources.png`, `07-neuron-lab.png`, `08-eeg-master.png`, `09-mind-x.png`, `10-light-theme.png`, `11-neuropathology.png`, `12-cognition.png`, `vp-ipad-a16-portrait.png`, `vp-ipad-a16-landscape.png`, `vp-iphone-16.png`.

### Defectos detectados y corregidos durante la auditoría
1. Encuadre 3D del encéfalo reducido ~3,3× por extensiones cervicales/durales en el `Box3` global → normalizado a `cortex`, `cerebellum`, `brainstem` y `diencephalon`.
2. Etiqueta `<Html distanceFactor={6}>` sobredimensionada → eliminado `distanceFactor`, añadido `width: max-content` y `zIndexRange={[10, 0]}`.
3. Subtítulo del Atlas mostraba `563` primitivas en lugar de `437` estructuras únicas → reportado `new Set(ids).size` y corregido fallback `userData` para 126 mallas multiprimitiva.
4. Solapamiento del botón *Activar 3D* sobre el pie del esquema 2D en el Dashboard → separado en barra inferior flex con texto legible en modo claro (`#C5D0E0`).
5. Transparencia excesiva en `.nx-bottombar` y `.nx-topbar` → incrementada opacidad (`color-mix` 92–94 %) y contraste de enlaces inactivos.
6. Prefijo duplicado `Nivel 1: Nivel 1 ·` y recorte a 3 niveles en `AcademyModule` → mostrados los 5 niveles sin duplicación.
7. Salto de línea de la unidad `mV` en los KPI de Hodgkin-Huxley → ajustado tamaño y `white-space: nowrap`.
8. Repetición del `SplashScreen` tras `page.reload()` → limitado a una vez por sesión (`sessionStorage`).
9. Desbordamiento transitorio de `179 px` al redimensionar a `375 × 667` por `transition: margin-left` y `1fr` → desactivada transición en `<= 1024 px` y usado `minmax(0, 1fr)`.
10. Desalineación de nombres de caché entre Workbox y `DownloadsModule` → unificados (`neurox-models-v1`, `neurox-imaging-v1`, `neurox-histology-v1`).
11. `vendor-three` precargado en `index.html` → separado `vendor-react` para excluir Three.js del arranque inicial.

---

## 5. Verificación en vivo sobre GitHub Pages

- **URL:** `https://mateojacomeadmision2026-ai.github.io/neuro-x/` (HTTPS forzado, `build_type: workflow`, workflow run `50322903571`: `build` 33 s, `deploy` 10 s).
- **Respuestas HTTP (`curl`):** `HTTP 200` en `/`, `/index.html`, `/manifest.webmanifest` (619 B), `/sw.js` (7.493 B), `/models/brain.glb` (4.650.816 B), `/draco/draco_decoder.wasm` (192.420 B), `/imaging/t1-axial-1.webp` (6.564 B), `/images/histology/purkinje-cajal.webp` (67.692 B) y `/404.html` (777 B).
- **Smoke test Chrome headless contra producción:**
  - Render inicial (`NEURO X` visible): **1.061 ms**.
  - Atlas 3D (`/#/atlas`): `models/brain.glb` `HTTP 200`, `draco_decoder.wasm` `HTTP 200`, decodificación completada.
  - Neurorradiología (`/#/neuroradiology`): corte RM real `HTTP 200` y recarga de ruta hash exitosa.
  - Persistencia IndexedDB tras `page.reload()` en `/#/academy`: **OK**.
  - Service Worker activo (`swReady: true`) y navegación offline a `/#/glossary` (`500 resultados`): **OK**.
  - Redirección `404.html` (`/neuro-x/atlas` → `/neuro-x/#/atlas`) en sesión nueva sin SW: **OK**. *(Con SW activo, Workbox `navigateFallback: 'index.html'` intercepta rutas planas sin hash.)*
  - Peticiones HTTP fallidas (`>= 400`, excluyendo `favicon.ico`): **0**.
  - Errores de consola / `pageerror`: **0**.
