# DEPLOYMENT.md — Despliegue en GitHub Pages

## Configuración
- `vite.config.ts` usa `base: './'`, compatible con subdirectorios como `/neuro-x/` y con `vite preview`.
- `HashRouter` en `src/App.tsx` evita errores 404 al recargar rutas en alojamiento estático.
- `public/404.html` redirige rutas planas hacia la ruta hash equivalente.
- `vite-plugin-pwa` genera `manifest.webmanifest` (`start_url: './'`, `scope: './'`) y el Service Worker `sw.js` con caché `CacheFirst` para `neurox-models-v1` (`models/*.glb`, `draco/*`), `neurox-imaging-v1` (`imaging/*`) y `neurox-histology-v1` (`images/*`).

## Flujo automático (`.github/workflows/deploy.yml`)
1. `npm ci`
2. `npm run lint && npm run typecheck`
3. `npm test`
4. `npm run build`
5. `actions/upload-pages-artifact@v3` → `actions/deploy-pages@v4`

## URL publicada
- **Sitio verificado:** https://mateojacomeadmision2026-ai.github.io/neuro-x/ (`build_type: workflow`, HTTPS forzado).
- Nota: una vez instalado el Service Worker, las rutas planas sin `#` (p. ej. `/neuro-x/atlas`) son servidas por `navigateFallback: 'index.html'` de Workbox (mostrando el panel principal si no hay hash); en sesiones sin SW, `public/404.html` redirige a `/neuro-x/#/atlas`.

## Verificación local
```bash
npm run build
npm run preview
npm run test:e2e
```
