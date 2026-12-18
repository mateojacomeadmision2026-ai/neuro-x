# ARCHITECTURE.md — Arquitectura técnica de NEURO X

## Separación de capas

- `src/types/domain.ts`: contratos TypeScript estrictos compartidos (sin `enum` por `erasableSyntaxOnly`).
- `src/styles/`: tokens de diseño (`tokens.css` — oscuro, claro y alto contraste) y sistema visual base/componentes (`global.css`).
- `src/simulations/`: motores matemáticos puros y comprobables (`electrophysiology.ts`: Nernst, GHK, Hodgkin-Huxley RK4, FitzHugh-Nagumo, velocidad de conducción, sumación, LIF+STDP; `physiology.ts`: Borbély, Hill/Schild, Monro-Kellie, ejes endocrinos, EEG sintético, GCS/GCS-P, NIHSS).
- `src/workers/simulationWorker.ts`: Web Worker dedicado para integración de EDO fuera del hilo principal.
- `src/services/`:
  - `db.ts`: base IndexedDB con Dexie (`NeuroXDatabase`) y validación/sanitización Zod para importación y exportación JSON.
  - `searchCatalog.ts`: índice léxico unificado construido de forma diferida al abrir la búsqueda o el tutor.
- `src/stores/useNeuroStore.ts`: estado global Zustand sincronizado con Dexie, seguimiento de tiempo efectivo (pausado cuando la pestaña está oculta o inactiva > 2 min).
- `src/anatomy/`: motores WebGL reutilizables con respaldo 2D interactivo (`BrainCanvas.tsx`, `BrainFallback2D.tsx`, `Neuron3DCanvas.tsx`, `Synapse3DCanvas.tsx`, `SpinalCord3DCanvas.tsx`).
- `src/data/`: datasets académicos en español (~2 MB de fuentes tipadas).
- `src/modules/`: 30 módulos principales (I–XXX) + 10 módulos transversales, todos cargados con `React.lazy`.
- `public/`: `models/brain.glb`, `draco/` (WASM local), `imaging/` (35 cortes WebP), `images/histology/` (5 WebP), `icons/`, `404.html`.

## Estrategia de rendimiento (iPad A16 / Safari)
- División manual de paquetes en `vite.config.ts` (`vendor-react`, `vendor-three`, `vendor-charts`, `vendor-motion`, `vendor-state`, `vendor-icons`, `vendor-router`, `vendor-fonts`), manteniendo `vendor-three` y `brain.glb` fuera del `modulepreload` inicial (nota: `vendor-charts` sigue enlazado por un símbolo compartido de `react-is`, manteniendo el JS inicial total en **287,94 KiB gzip**, por debajo del presupuesto de 500 KB).
- Tres perfiles gráficos manuales (`ECO`, `EQUILIBRADO`, `ULTRA`) más `AUTO` (ajusta DPR `[1,1]` / `[1,1.5]` / `[1,2]` y antialiasing).
- Liberación explícita de geometrías y materiales Three.js al desmontar, escucha de `webglcontextlost` y respaldo 2D permanente.
- Fuentes variables `@fontsource-variable/inter` y `@fontsource-variable/jetbrains-mono` servidas localmente (cero CDN).
