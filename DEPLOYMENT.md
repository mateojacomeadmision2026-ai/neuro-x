# DEPLOYMENT.md — Despliegue en GitHub Pages

## Configuración
- `vite.config.ts` usa `base: './'`, compatible con subdirectorios como `/neuro-x/` y con `vite preview`.
- `HashRouter` en `src/App.tsx` evita errores 404 al recargar rutas en alojamiento estático.
- `public/404.html` redirige rutas planas hacia la ruta hash equivalente.
- `vite-plugin-pwa` genera `manifest.webmanifest` (`start_url: './'`, `scope: './'`) y el Service Worker `sw.js` con caché `CacheFirst` para `models/*.glb`, `draco/*` y `imaging|images/*.webp`.

## Flujo automático (`.github/workflows/deploy.yml`)
1. `npm ci`
2. `npm run lint && npm run typecheck`
3. `npm test`
4. `npm run build`
5. `actions/upload-pages-artifact@v3` → `actions/deploy-pages@v4`

## Verificación local
```bash
npm run build
npm run preview
npm run test:e2e
```
