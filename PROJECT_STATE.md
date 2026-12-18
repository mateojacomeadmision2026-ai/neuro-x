# PROJECT_STATE.md — Estado actual y continuidad de NEURO X

- **Última actualización:** 2026-12-18 (UTC)
- **Versión:** `1.0.0-partial`
- **Clasificación:** Versión funcional parcial respecto a las metas editoriales máximas de la Directiva v2.0 (30/30 módulos principales y 10 hubs transversales implementados; 4 corpus editoriales en entrega base sin relleno).
- **Repositorio:** `https://github.com/mateojacomeadmision2026-ai/neuro-x` (rama `main`)
- **Última fase completada:** Fase 25 — Publicación y verificación en GitHub Pages (run `50322903571`).
- **Fase actual:** Mantenimiento / expansión editorial futura (`1.0.0-partial` publicada y verificada).
- **Última tarea ejecutada:** Push inicial a `main`, activación de GitHub Pages (`build_type: workflow`), despliegue exitoso y verificación en vivo de la URL pública (HTTP 200, 3D/Draco, RM, persistencia IndexedDB, Service Worker offline y redirección 404).
- **Siguiente acción concreta:** Expandir los cuatro corpus editoriales pendientes (`TASKS.md`) y ejecutar pruebas físicas en iPad 11" (A16) con Safari iPadOS.

## Estado de compilación y pruebas
- **Lint (`npm run lint`):** 0 errores, 20 advertencias (`oxlint src`).
- **Tipos (`npm run typecheck`):** 0 errores (`tsc -b`, TypeScript ~7.0.2 estricto).
- **Pruebas unitarias e integración (`npm test`):** 2/2 archivos, 19/19 pasadas (Vitest).
- **Compilación (`npm run build`):** OK en `1,90 s`. `dist/` = `12.290.543 bytes` (`13M` en disco). Precaché PWA = `99` entradas (`4.614,65 KiB`). JS inicial en `index.html` = `287,94 KiB gzip` (objetivo `< 500 KB`).
- **E2E / responsive / offline (`npm run test:e2e`):** 3/3 pasadas (`57,0 s`, Chrome headless + SwiftShader). Render inicial local: `738 ms`; carga/decodificación `brain.glb`: `3.460 ms`; `0` HTTP `>= 400`; `0` errores críticos de consola; `10/10` viewports sin desbordamiento horizontal; modo offline con Service Worker verificado en `/#/glossary`.
- **Verificación en vivo (GitHub Pages):** Render inicial `1.061 ms`; `models/brain.glb`, `draco_decoder.wasm` y cortes RM `HTTP 200`; recarga de ruta hash y persistencia IndexedDB OK; Service Worker activo y navegación offline a `/#/glossary` (`500 resultados`) OK; redirección `404.html` (`/neuro-x/atlas` → `/neuro-x/#/atlas`) OK en sesión sin SW; `0` errores HTTP `>= 400` y `0` errores de consola.
- **Auditoría de dependencias:** `0` vulnerabilidades en producción (`npm audit --omit=dev`); `4` moderadas en cadena transitiva de compilación `vite-plugin-pwa → workbox-build → glob → minimatch`.

## Dependencias principales instaladas
- **Producción:** `react@19.3.1`, `react-dom@19.3.1`, `react-router-dom@7.18.8`, `three@0.187.0`, `@react-three/fiber@9.8.2`, `@react-three/drei@10.7.9`, `framer-motion@15.0.3`, `zustand@5.1.0`, `dexie@4.4.7`, `idb@8.0.4`, `zod@4.6.7`, `recharts@3.11.3`, `lucide-react@1.94.0`, `@fontsource-variable/inter@5.3.2`, `@fontsource-variable/jetbrains-mono@5.3.1`.
- **Desarrollo:** `vite@8.4.3`, `typescript@~7.0.2`, `vite-plugin-pwa@2.0.0`, `vitest@5.1.2`, `@playwright/test@1.66.1`, `oxlint@1.97.0`, `prettier@3.10.3`, `jsdom@31.3.0`, `fake-indexeddb@6.2.9`, `@testing-library/react@16.3.3`, `@testing-library/jest-dom@8.0.0`.

## Estado de publicación
- **Publicada y verificada en vivo:** `https://mateojacomeadmision2026-ai.github.io/neuro-x/` (GitHub Pages `build_type: workflow`, HTTPS forzado, workflow run `50322903571`).

## Archivos clave creados/modificados
- Configuración: `package.json`, `package-lock.json`, `vite.config.ts`, `vitest.config.ts`, `playwright.config.ts`, `tsconfig.app.json`, `index.html`, `public/404.html`, `.github/workflows/deploy.yml`, `.gitignore`, `.prettierrc`, `.oxlintrc.json`.
- Código fuente: `src/App.tsx`, `src/main.tsx`, `src/types/domain.ts`, `src/styles/{tokens,global}.css`, `src/services/{db,searchCatalog}.ts`, `src/stores/useNeuroStore.ts`, `src/utils/{fsrs,search,webgl}.ts`, `src/simulations/{electrophysiology,physiology}.ts`, `src/workers/simulationWorker.ts`, `src/anatomy/*`, `src/components/*`, `src/data/*` (2,0 MB), `src/modules/*` (40 módulos diferidos), `src/tests/*`.
- Activos locales: `public/models/brain.glb` + `ATTRIBUTION.md`, `public/draco/*`, `public/imaging/*` (35 WebP + `credits.json`), `public/images/histology/*` (5 WebP + `credits.json`), `public/icons/*`.
- Automatización y E2E: `scripts/build-inventory.mjs`, `e2e/neurox.spec.ts`.
- Documentación: `AGENTS.md`, `PROJECT_STATE.md`, `ROADMAP.md`, `PROGRESS.md`, `TASKS.md`, `ARCHITECTURE.md`, `SCIENTIFIC_SOURCES.md`, `ASSET_LICENSES.md`, `TEST_REPORT.md`, `KNOWN_ISSUES.md`, `CHANGELOG.md`, `DEPLOYMENT.md`, `CONTENT_INVENTORY.json`, `README.md`, `LICENSE`, `docs/*/README.md`.

## Problemas pendientes y limitaciones conocidas
Ver detalle completo en `KNOWN_ISSUES.md` y `TASKS.md`. Resumen:
1. Corpus editoriales parciales: lecciones `25/250`, casos clínicos `15/60`, preguntas `96/1.500`, flashcards `120/1.000`.
2. Sin revisión por pares médica humana independiente.
3. Sin pruebas físicas en iPad 11" (A16) / Safari iPadOS ni en Firefox/WebKit; FPS reales en GPU móvil no medidos.
4. Sin visor local de volúmenes crudos DICOM/NIfTI (solo 35 cortes reales WebP).
5. `vendor-charts` (~130 KiB gzip) permanece en `modulepreload` inicial por un símbolo compartido de `react-is` (JS inicial total `287,94 KiB gzip`).
