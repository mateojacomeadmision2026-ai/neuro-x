# NEURO X — Explora la mente. Comprende el cerebro.

Plataforma educativa universitaria de neurociencia, neuroanatomía tridimensional, electrofisiología cuantitativa, neurofarmacología, neurociencia cognitiva y neurología clínica. Totalmente en español, **offline-first (PWA)**, sin registro, sin publicidad, sin suscripciones ni APIs externas de pago, y diseñada para **GitHub Pages**.

> **Estado de la versión (`1.0.0-partial`):** Versión funcional parcial respecto a las metas editoriales máximas de la Directiva v2.0. Los **30/30 módulos principales** (más **10 hubs transversales**), los motores 3D reales, los simuladores matemáticos, las 35 imágenes reales de RM/TC, las 100 patologías y los 500 términos de glosario están implementados y verificados; cuatro corpus editoriales extensos permanecen en su entrega base sin relleno ni duplicados (`25/250` lecciones, `15/60` casos clínicos, `96/1.500` preguntas y `120/1.000` flashcards). Ver [CONTENT_INVENTORY.json](./CONTENT_INVENTORY.json) y [KNOWN_ISSUES.md](./KNOWN_ISSUES.md).

> **Aviso educativo:** NEURO X es estrictamente una herramienta académica. **No** constituye diagnóstico médico, evaluación psicológica, planificación quirúrgica ni prescripción farmacológica. El contenido sintetiza fuentes académicas abiertas verificadas y **no** ha sido revisado por pares por un comité médico humano.

---

## Características principales

- **30 módulos educativos principales (I–XXX)** y **10 hubs transversales** (40 rutas con carga diferida `React.lazy`):
  - **Neuroanatomía (I–VI):** Atlas Cerebral 3D (437 estructuras segmentadas TA2, cortes axial/coronal/sagital, vista explotada, aislamiento, comparación bilateral, modo examen, 16 áreas de Brodmann, homúnculos, 8 redes), Anatomía profunda (circuito de Papez), Médula espinal 3D (Cat. B, C1–Co1), Pares craneales (I–XII + simuladores ocular y facial), SNP (31 pares espinales, 4 plexos, dermatomas/miotomas), SNA (simulador visceral).
  - **Celular y Fisiología (VII–XII):** Microscopio virtual de neurohistología (5 láminas documentadas + 10 esquemas), Neuron Lab 3D (Cat. B), Electrofisiología avanzada (Nernst, GHK, Hodgkin-Huxley RK4, FitzHugh-Nagumo RK4, sumación PEPS/PIPS, conducción saltatoria), Sinapsis 3D (Cat. C, química paso a paso y eléctrica), Neuroquímica (18 mensajeros + 4 mapas de vías), Redes neuronales (editor visual LIF + STDP).
  - **Sistemas y Redes (XIII–XVIII):** 30 vías y circuitos animados, Sistemas sensoriales, Control motor, Vascularización cerebral 3D (polígono de Willis), LCR y doctrina de Monro-Kellie, Neuroendocrinología (ejes HPA/HPT/HPG).
  - **Mente, Sueño y EEG (XIX–XXII):** Memoria y aprendizaje, Mind X (31 unidades de neurociencia afectiva con 10 secciones y mito-check), Sleep Lab (modelo de dos procesos de Borbély + hipnograma), EEG Master (montaje 10-20 multicanal sintético con filtros y calibrador).
  - **Clínica y Cognición (XXIII–XXX):** Neurorradiología (35 cortes reales RM T1/T2/FLAIR/DWI y TC sin contraste), Brain Lesion Lab (localización directa e inversa), Neuropatología (100 patologías en 15 categorías, 16 campos cada una, incluye ILAE 2025), Neurofarmacología (12 clases + curvas de Hill/Schild), Hospital Virtual NEURO CLINIC (15 casos ficticios ramificados en 10 pasos), Exploración neurológica (pupilometría, MRC, reflejos, GCS/GCS-P, NIHSS), Neurodesarrollo, Neurociencia cognitiva (20 experimentos cronometrados: Stroop, N-back, Go/No-Go, Flanker, Simon, Corsi, etc.).
  - **Transversales:** Panel personalizable, Neuro Academy (5 niveles, 25 lecciones × 3 profundidades realmente reescritas), Neuro Exam (12 formatos de pregunta, 96 preguntas), Flashcards FSRS (120 tarjetas + creación personal), Tutor local determinista (sin IA remota), Glosario (500 términos) y 50 mecanismos fisiológicos, Progreso y notas (IndexedDB + exportar/importar JSON validado con Zod), Centro de descargas offline (Cache API + Service Worker), Fuentes y licencias, Privacidad y accesibilidad.
- **Diseño visual y accesibilidad:** Temas **oscuro** (`#05070D`/`#090F1E`), **claro** y **alto contraste**; movimiento reducido; escala de fuente ajustable; alternativa 2D interactiva a las escenas WebGL; navegación adaptable (barra lateral plegable en escritorio, dock inferior en tablet/móvil).
- **Optimización para iPad / dispositivos táctiles:** Perfiles gráficos `AUTO`, `ECO`, `EQUILIBRADO` y `ULTRA`, decodificador Draco WASM local, fuentes tipográficas empaquetadas localmente (`@fontsource-variable/*`, cero CDN) y arranque ligero sin precargar `brain.glb` ni Three.js (`287,94 KiB gzip` de JS inicial en `index.html`, por debajo del objetivo de 500 KB).
- **Transparencia científica:** Categorías explícitas de modelo (`A` documentado, `B` educativo simplificado, `C` conceptual) y niveles de evidencia en cada módulo.

---

## Inventario real vs. metas v2.0

Generado automáticamente con `npm run inventory` desde los módulos TypeScript reales ([CONTENT_INVENTORY.json](./CONTENT_INVENTORY.json)):

| Elemento | Implementado | Meta v2.0 | Estado |
|---|---:|---:|---|
| Módulos educativos principales | **30** | 30 | Meta alcanzada |
| Hubs transversales | **10** | — | Incluido |
| Estructuras anatómicas 3D | **437** | 300 | Meta alcanzada |
| Patologías neurológicas diferenciadas | **100** | 100 | Meta alcanzada |
| Simuladores / visores interactivos | **34** | 25 | Meta alcanzada |
| Experimentos cognitivos | **20** | 20 | Meta alcanzada |
| Vías / circuitos explorables | **30** | 30 | Meta alcanzada |
| Mecanismos fisiológicos | **50** | 50 | Meta alcanzada |
| Unidades Mind X | **31** | 31 | Meta alcanzada |
| Neuroquímicos | **18** | 18 | Meta alcanzada |
| Clases farmacológicas | **12** | 12 | Meta alcanzada |
| Pares craneales | **12** | 12 | Meta alcanzada |
| Pares de nervios espinales | **31** | 31 | Meta alcanzada |
| Niveles académicos | **5** | 5 | Meta alcanzada |
| Términos de glosario | **500** | 500 | Meta alcanzada |
| Cortes reales RM / TC (WebP) | **35** | — | Incluido |
| Láminas histológicas documentadas | **5** (15 totales) | — | Incluido |
| Referencias bibliográficas verificadas | **43** | — | Incluido |
| Lecciones originales (×3 profundidades) | **25** | 250 | Faltan 225 |
| Casos clínicos originales | **15** | 60 | Faltan 45 |
| Preguntas de evaluación (12 formatos) | **96** | 1.500 | Faltan 1.404 |
| Flashcards FSRS | **120** | 1.000 | Faltan 880 |

---

## Stack tecnológico

- **Frontend:** React 19, TypeScript 7 estricto (`verbatimModuleSyntax`, `erasableSyntaxOnly`), Vite 8, React Router 7 (`HashRouter`), Vanilla CSS (`tokens.css` + `global.css`).
- **3D y gráficos:** Three.js 0.187, React Three Fiber 9, Drei 10 (Draco WASM local), Recharts 3, Lucide React.
- **Estado y persistencia:** Zustand 5, Dexie 4 (IndexedDB), Zod 4.
- **PWA y offline:** `vite-plugin-pwa` 2 (Workbox `generateSW`, cachés versionadas).
- **Calidad y pruebas:** `oxlint`, Prettier, Vitest 5, Playwright 1.66.

---

## Desarrollo local y scripts

Requisitos: Node.js 22+ y npm.

```bash
npm ci
npm run dev          # Servidor de desarrollo local
npm run lint         # Análisis estático (oxlint)
npm run typecheck    # Verificación estricta de TypeScript (tsc -b)
npm test             # Pruebas unitarias e integración (Vitest)
npm run inventory    # Regenerar CONTENT_INVENTORY.json desde src/data/*
npm run build        # Compilación de producción (dist/) + Service Worker
npm run preview      # Vista previa local de dist/ en el puerto 4173
npm run test:e2e     # Pruebas E2E, 10 viewports y modo offline (Playwright)
```

---

## Despliegue en GitHub Pages

El flujo [.github/workflows/deploy.yml](./.github/workflows/deploy.yml) ejecuta `npm ci`, `npm run lint && npm run typecheck`, `npm test`, `npm run build` y publica `./dist` mediante `actions/upload-pages-artifact` y `actions/deploy-pages` en cada push a `main`.

- **URL pública verificada:** https://mateojacomeadmision2026-ai.github.io/neuro-x/ (desplegada desde `main` con HTTPS forzado; ver [DEPLOYMENT.md](./DEPLOYMENT.md)).

---

## Documentación del repositorio

- [AGENTS.md](./AGENTS.md) — Convenciones operativas y reglas científicas.
- [PROJECT_STATE.md](./PROJECT_STATE.md) — Estado actual, última acción y siguientes pasos.
- [PROGRESS.md](./PROGRESS.md) — Registro cronológico de hitos.
- [ROADMAP.md](./ROADMAP.md) — Plan por fases (0–25).
- [TASKS.md](./TASKS.md) — Lista de expansión futura.
- [ARCHITECTURE.md](./ARCHITECTURE.md) — Arquitectura y estrategia de rendimiento.
- [SCIENTIFIC_SOURCES.md](./SCIENTIFIC_SOURCES.md) — 43 fuentes bibliográficas verificadas.
- [ASSET_LICENSES.md](./ASSET_LICENSES.md) — Procedencia y licencias de activos 3D e imágenes.
- [TEST_REPORT.md](./TEST_REPORT.md) — Resultados de pruebas, tamaños y emulación.
- [KNOWN_ISSUES.md](./KNOWN_ISSUES.md) — Limitaciones conocidas y transparentes.
- [CHANGELOG.md](./CHANGELOG.md) — Historial de versiones.
- [DEPLOYMENT.md](./DEPLOYMENT.md) — Configuración de GitHub Pages.

---

## Licencias (esquema dual)

- **Código fuente:** [Apache License 2.0](./LICENSE).
- **Activos 3D (`public/models/brain.glb`):** **CC BY-SA 4.0** (© Z-Anatomy contributors y BodyParts3D / DBCLS, empaquetado originalmente en `itayinbarr/brainproject`, con sub-atlas MNI registrados con precisión aproximada ~7 mm). Ver [public/models/ATTRIBUTION.md](./public/models/ATTRIBUTION.md).
- **Resonancia magnética (30 cortes WebP):** **CC BY-SA 4.0** (`511KeV`, Wikimedia Commons).
- **Tomografía computarizada (5 cortes WebP):** **CC0 1.0** (`Mikael Häggström, M.D.`, Wikimedia Commons).
- **Histología (5 láminas WebP):** Santiago Ramón y Cajal (dominio público), Blausen 0657 (CC BY 3.0), KercikuL (CC BY-SA 4.0).
- Detalles completos en [ASSET_LICENSES.md](./ASSET_LICENSES.md).
