# PROGRESS.md — Registro cronológico de hitos

## Sesión inicial — 2026-12-18 (v1.0.0-partial)

### 1. Arquitectura y base del proyecto (Fases 0–3)
- Inspección del repositorio `mateojacomeadmision2026-ai/neuro-x` (público, vacío, rama `main`).
- Inicialización con React 19.3.1, TypeScript ~7.0.2 estricto (`verbatimModuleSyntax`, `erasableSyntaxOnly`), Vite 8.4.3, Vanilla CSS (`tokens.css` + `global.css`), Dexie 4, Zod 4, Zustand 5, React Router 7 (`HashRouter`), Three.js 0.187, React Three Fiber 9, Drei 10, Recharts 3, Framer Motion 15, Lucide React, `vite-plugin-pwa` 2, Vitest 5, Playwright 1.66 y `oxlint`.
- Sistema de diseño propio NEURO X (oscuro `#05070D`/`#090F1E`, claro y alto contraste), fuentes locales `@fontsource-variable/inter` y `@fontsource-variable/jetbrains-mono` (cero CDN), dock inferior responsive (<=1024 px) y barra lateral plegable.
- Dashboard personalizable con vista 2D ligera inicial y carga bajo demanda del modelo 3D.
- Buscador universal léxico/difuso con carga diferida (`React.lazy`), expansión de sinónimos y tolerancia tipográfica (Levenshtein).

### 2. Activos abiertos y motores 3D (Fase 4)
- Adquisición y empaquetado local (~6,4 MB en `public/`) de:
  - `public/models/brain.glb` (4,5 MB, 437 nodos TA2 / 563 primitivas, Draco, Z-Anatomy / BodyParts3D + sub-atlas MNI, **CC BY-SA 4.0**).
  - Decodificador Google Draco WASM local (`public/draco/`, 756 KB).
  - 35 cortes reales de neurorradiología WebP (`public/imaging/`, 456 KB: 30 RM `511KeV` CC BY-SA 4.0 + 5 TC Mikael Häggström CC0 1.0).
  - 5 láminas documentadas de histología WebP (`public/images/histology/`, 436 KB: 3 Cajal dominio público, 1 Blausen CC BY 3.0, 1 KercikuL CC BY-SA 4.0).
  - Iconos PWA originales de NEURO X (`public/icons/`, 324 KB).
- Motores 3D con respaldo 2D interactivo y liberación de recursos WebGL: `BrainCanvas`, `Neuron3DCanvas` (Cat. B), `Synapse3DCanvas` (Cat. C), `SpinalCord3DCanvas` (Cat. B).

### 3. Módulos y datasets en español (Fases 5–20)
- Implementación de los **30 módulos educativos principales (I–XXX)** y **10 hubs transversales** (40 rutas totales, carga diferida con `React.lazy`).
- Motores matemáticos en `src/simulations/` (Nernst, GHK, Hodgkin-Huxley RK4, FitzHugh-Nagumo RK4, conducción saltatoria, sumación PEPS/PIPS, LIF+STDP, Borbély + hipnograma, Hill/Clark–Ariëns/Schild, Monro-Kellie, ejes HPA/HPT/HPG, EEG sintético 10-20, GCS/GCS-P, NIHSS) + Web Worker (`src/workers/simulationWorker.ts`).
- Datasets verificados (`src/data/`, 2,0 MB, 0 duplicados, 43 referencias verificadas):
  - 437 estructuras anatómicas 3D (237/237 etiquetas traducidas, 16 áreas de Brodmann, 8 redes funcionales).
  - 12 pares craneales, 31 pares espinales + 4 plexos.
  - 18 neuroquímicos + 4 mapas de vías.
  - 30 vías/circuitos, 50 mecanismos fisiológicos, 31 temas Mind X, 20 experimentos cognitivos.
  - 100 patologías neurológicas (15 categorías, 16 campos cada una, incluye clasificación ILAE 2025).
  - 12 clases farmacológicas (sin dosificación personalizada).
  - 500 términos de glosario, 15 preparaciones histológicas, 35 cortes reales RM/TC.
  - Corpus editorial inicial (ampliable): **25/250** lecciones (×3 profundidades reales), **15/60** casos clínicos ramificados, **96/1.500** preguntas (12 formatos), **120/1.000** flashcards FSRS.

### 4. Auditoría, correcciones integrales y verificación (Fases 21–24)
- Carga diferida de `GlobalSearch` reduciendo el chunk inicial de entrada de 1.480 kB (414 kB gzip) a ~68 kB (~21 kB gzip).
- Reescritura de `scripts/build-inventory.mjs` usando Vite SSR loader para contar exactamente los módulos TypeScript reales (corrigió el conteo por regex de `lessons` de 30 → 25 y sincronizó `interactiveSimulators` de 30 → 34 para coincidir con `SourcesModule.tsx`).
- Alineación de cachés Workbox (`neurox-models-v1`, `neurox-imaging-v1`, `neurox-histology-v1`) con `DownloadsModule.tsx` y exclusión de copias duplicadas `assets/draco_*` del precaché (5.429 KiB → 4.614 KiB).
- Correcciones detectadas en la auditoría visual de Playwright:
  - Normalización del `Box3` de `BrainCanvas` sobre categorías encefálicas (`cortex`, `cerebellum`, `brainstem`, `diencephalon`) para evitar que extensiones cervicales/durales encojan el cerebro 3,3×.
  - Eliminación de `distanceFactor={6}` en etiquetas `<Html>` 3D (evita etiquetas gigantes) y límite `zIndexRange={[10, 0]}`.
  - Conteo de estructuras únicas (437) en lugar de primitivas GLTF (563), respaldo seguro de `userData` para 126 mallas multiprimitiva y eliminación de `setDecoderConfig` deprecado.
  - Selección inicial en `AtlasModule` ajustada a *Giro precentral (corteza motora primaria)* y atenuación cortical diferenciada según selección cortical o profunda.
  - Eliminación de solapamiento entre el botón 3D y el pie del esquema 2D en `DashboardModule`, y `minmax(0, 1fr)` en `.nx-hero` para eliminar desbordamiento en 375 px.
  - Mayor opacidad y contraste en `.nx-bottombar` y `.nx-topbar`.
  - `SplashScreen` limitado a una vez por sesión (`sessionStorage`) para no interrumpir recargas de ruta.
  - `AcademyModule` actualizado para mostrar los 5 niveles completos sin prefijo duplicado `Nivel X:`.
  - KPI de Hodgkin-Huxley ajustados para evitar saltos de línea de la unidad `mV`.
  - Sustitución de `.catch(() => {})` silenciosos en `useNeuroStore.ts` por registro explícito de errores IndexedDB.

### 5. Publicación y verificación en vivo (Fase 25)
- Optimización de `manualChunks` (`vendor-react`), excluyendo `vendor-three` y `brain.glb` del `modulepreload` inicial (`287,94 KiB gzip` totales de JS inicial).
- Commit inicial y push a `main` (`176` archivos); eliminación de `src/assets/hero.png` y `src/assets/vite.svg`.
- Activación de GitHub Pages (`build_type: workflow`, HTTPS forzado) y ejecución exitosa del workflow `Compilar y desplegar NEURO X en GitHub Pages` (run `50322903571`: `build` 33 s, `deploy` 10 s).
- Verificación en vivo de `https://mateojacomeadmision2026-ai.github.io/neuro-x/`: HTTP 200 en todos los recursos clave (`brain.glb`, `draco_decoder.wasm`, `sw.js`, `manifest.webmanifest`, cortes RM/TC e histología), render inicial `1.061 ms`, recarga de rutas hash, persistencia IndexedDB, navegación offline con Service Worker (`/glossary` → `500 resultados`), redirección `404.html` sin SW y `0` errores HTTP/consola.
