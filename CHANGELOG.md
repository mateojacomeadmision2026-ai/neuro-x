# CHANGELOG.md

## [1.0.0-partial] — 2026-12-18
- Inicialización completa de **NEURO X — Explora la mente. Comprende el cerebro.**
- Implementación de los **30 módulos educativos principales (I–XXX)** y **10 módulos transversales** con carga diferida (`React.lazy`) y enrutamiento `HashRouter`.
- Integración de `public/models/brain.glb` (437 estructuras TA2, Z-Anatomy/BodyParts3D + atlas MNI, CC BY-SA 4.0) con decodificador Draco WASM local y respaldo 2D interactivo.
- Motores 3D adicionales (Neurona 3D, Sinapsis 3D, Médula espinal 3D) etiquetados como Categorías B y C.
- Simuladores matemáticos en tiempo real: Nernst, GHK, Hodgkin-Huxley RK4, FitzHugh-Nagumo, velocidad de conducción, sumación PEPS/PIPS, LIF+STDP, Borbély, Hill/Schild, Monro-Kellie, ejes endocrinos, EEG sintético 10-20, GCS/GCS-P y NIHSS.
- Datasets verificados en español: 437 estructuras (237/237 etiquetas traducidas), 12 pares craneales, 31 pares espinales, 18 neuroquímicos, 30 vías, 50 mecanismos, 100 patologías, 12 clases farmacológicas, 31 unidades Mind X, 20 experimentos cognitivos, 35 cortes reales RM/TC, 15 preparaciones histológicas, 25 lecciones (×3 profundidades), 96 preguntas (12 formatos), 120 flashcards FSRS, 500 términos de glosario, 15 casos clínicos y 43 referencias verificadas.
- Persistencia local en IndexedDB (Dexie) con exportación/importación JSON validada con Zod.
- PWA offline-first (`vite-plugin-pwa`), iconos originales, centro de descargas y workflow de despliegue en GitHub Pages.
