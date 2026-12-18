# AGENTS.md — Continuidad y reglas operativas de NEURO X

## Identidad
**NEURO X — Explora la mente. Comprende el cerebro.**
Plataforma educativa universitaria de neurociencia, neuroanatomía 3D, electrofisiología, neurofarmacología y neurología clínica, completamente en español, offline-first (PWA) y alojable en GitHub Pages sin backend ni APIs de pago.

## Convenciones técnicas
- **Stack**: React 19, TypeScript 7 estricto (`verbatimModuleSyntax: true`, `erasableSyntaxOnly: true`, sin `enum`, usar `import type`), Vite 8, Vanilla CSS (`tokens.css` + `global.css`), Three.js + React Three Fiber + Drei (Draco local en `public/draco/`), Zustand + Dexie (IndexedDB) + Zod, Recharts, Vitest, Playwright, `vite-plugin-pwa`.
- **Enrutamiento**: `HashRouter` + `base: './'` + `public/404.html` para compatibilidad con GitHub Pages y Service Worker offline.
- **Carga diferida**: Todos los módulos de `src/modules/` se cargan con `React.lazy`. El inicio (`DashboardModule`) no descarga `brain.glb` automáticamente; ofrece vista previa 3D bajo demanda para mantener el arranque ligero.
- **Licencia dual**: Código fuente bajo Apache License 2.0 (`LICENSE`). Activos 3D (`public/models/brain.glb`) y RM (`public/imaging/`) bajo CC BY-SA 4.0; TC bajo CC0; láminas de Cajal en dominio público. Ver `ASSET_LICENSES.md`.

## Reglas científicas
1. No inventar URLs, DOIs, PMIDs, autores ni escalas microscópicas. Usar exclusivamente `refIds` registrados en `src/data/references.ts`.
2. Indicar siempre la categoría del modelo (`A` documentado, `B` educativo simplificado, `C` conceptual) y el nivel de evidencia.
3. Mantener avisos visibles de uso estrictamente educativo (sin diagnóstico ni prescripción).
4. Al reanudar una sesión, consultar `PROJECT_STATE.md`, `PROGRESS.md`, `TASKS.md` y `CONTENT_INVENTORY.json` antes de editar. No reconstruir módulos ya verificados.
