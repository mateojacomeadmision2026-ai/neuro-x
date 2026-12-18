import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';
import path from 'node:path';

export default defineConfig({
  base: './',
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, 'src'),
    },
  },
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['icons/icon.svg', 'icons/apple-touch-icon.png', 'models/ATTRIBUTION.md'],
      manifest: {
        name: 'NEURO X — Plataforma de Neurociencia',
        short_name: 'NEURO X',
        description: 'Explora la mente. Comprende el cerebro. Plataforma educativa universitaria de neurociencia, neuroanatomía 3D, electrofisiología y neurología clínica.',
        lang: 'es',
        theme_color: '#05070D',
        background_color: '#05070D',
        display: 'standalone',
        orientation: 'any',
        start_url: './',
        scope: './',
        icons: [
          {
            src: 'icons/icon-192.png',
            sizes: '192x192',
            type: 'image/png',
          },
          {
            src: 'icons/icon-512.png',
            sizes: '512x512',
            type: 'image/png',
          },
          {
            src: 'icons/icon-maskable-512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'maskable',
          },
        ],
      },
      workbox: {
        maximumFileSizeToCacheInBytes: 8 * 1024 * 1024,
        globPatterns: ['**/*.{js,css,html,svg,png,woff2,json}'],
        globIgnores: ['**/models/*.glb', '**/draco/**', '**/assets/draco_*'],
        runtimeCaching: [
          {
            urlPattern: /\/(models\/.*\.glb|draco\/.*)$/i,
            handler: 'CacheFirst',
            options: {
              cacheName: 'neurox-models-v1',
              expiration: { maxEntries: 12, maxAgeSeconds: 60 * 60 * 24 * 90 },
              cacheableResponse: { statuses: [0, 200] },
            },
          },
          {
            urlPattern: /\/imaging\/.*\.(webp|json)$/i,
            handler: 'CacheFirst',
            options: {
              cacheName: 'neurox-imaging-v1',
              expiration: { maxEntries: 80, maxAgeSeconds: 60 * 60 * 24 * 90 },
              cacheableResponse: { statuses: [0, 200] },
            },
          },
          {
            urlPattern: /\/images\/.*\.(webp|json)$/i,
            handler: 'CacheFirst',
            options: {
              cacheName: 'neurox-histology-v1',
              expiration: { maxEntries: 40, maxAgeSeconds: 60 * 60 * 24 * 90 },
              cacheableResponse: { statuses: [0, 200] },
            },
          },
        ],
      },
    }),
  ],
  build: {
    target: 'es2022',
    chunkSizeWarningLimit: 900,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes('node_modules')) return undefined;
          if (/\/node_modules\/(react|react-dom|react-is|scheduler)\//.test(id)) return 'vendor-react';
          if (/\/node_modules\/(three|@react-three|three-stdlib|three-mesh-bvh|camera-controls|troika-|maath|meshline|suspend-react|its-fine|react-reconciler)\//.test(id)) return 'vendor-three';
          if (/\/node_modules\/(recharts|recharts-scale|d3-|victory-vendor|internmap|decimal\.js-light|eventemitter3|react-smooth|es-toolkit)\//.test(id)) return 'vendor-charts';
          if (/\/node_modules\/(framer-motion|motion-dom|motion-utils)\//.test(id)) return 'vendor-motion';
          if (/\/node_modules\/(dexie|zustand|zod)\//.test(id)) return 'vendor-state';
          if (/\/node_modules\/lucide-react\//.test(id)) return 'vendor-icons';
          if (/\/node_modules\/react-router/.test(id)) return 'vendor-router';
          if (/\/node_modules\/@fontsource/.test(id)) return 'vendor-fonts';
          return undefined;
        },
      },
    },
  },
});
