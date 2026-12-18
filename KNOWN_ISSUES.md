# KNOWN_ISSUES.md — Limitaciones conocidas y transparentes

1. **Cobertura editorial parcial frente a las metas máximas v2.0**:
   - Lecciones: **25 / 250** (cada una con 3 profundidades realmente reescritas; faltan 225).
   - Casos clínicos: **15 / 60** (faltan 45).
   - Preguntas de evaluación: **96 / 1.500** (faltan 1.404).
   - Flashcards FSRS: **120 / 1.000** (faltan 880).
   - No se inflaron estas cifras con duplicados ni plantillas vacías (ver `CONTENT_INVENTORY.json`).
2. **Revisión médica humana**: El contenido fue redactado a partir de fuentes verificadas (OpenStax, NCBI StatPearls, PubMed, NINDS, ILAE), pero no ha pasado revisión por pares humana.
3. **Fidelidad anatómica 3D**:
   - Los núcleos subcorticales finos y tractos en `brain.glb` proceden de atlas MNI registrados con precisión aproximada (~7 mm), solo uso educativo.
   - El par craneal IX (glosofaríngeo) no tiene malla independiente en `brain.glb` y apunta al bulbo raquídeo como referencia de emergencia; la médula cervical en el Atlas es una extensión esquemática opcional (el módulo III ofrece la médula 3D completa Categoría B).
   - Neurona 3D, Sinapsis 3D y Médula 3D son modelos educativos procedurales (Categorías B y C), no reconstrucciones a escala real.
4. **Neurorradiología**: Incluye 35 cortes reales WebP anonimizados con licencia abierta. No incorpora todavía cargador interactivo de volúmenes crudos DICOM/NIfTI (documentado como ampliación futura).
5. **Neurohistología**: 5 preparaciones son láminas/microfotografías documentadas; las otras 10 son esquemas SVG educativos sin escala micrométrica certificada.
6. **Pruebas en dispositivos físicos y otros motores**: Las verificaciones automatizadas se ejecutan en Google Chrome headless (`/usr/bin/google-chrome`) con emulación de viewport y WebGL SwiftShader en Linux (Firefox y WebKit no están instalados en el entorno de CI/VM). **No** se ha probado físicamente en un iPad 11" con chip A16 ni en Safari de iPadOS/iOS.
7. **Avisos de React Compiler en `oxlint` y `npm audit`**: `oxlint src` finaliza con **0 errores** y **20 advertencias** (principalmente reglas de React Compiler para mutaciones Three.js en `BrainCanvas` y `only-export-components`). En producción (`npm audit --omit=dev`) hay **0 vulnerabilidades**; las 4 moderadas de `npm audit` completo residen en la cadena transitiva de compilación `vite-plugin-pwa → workbox-build → glob → minimatch` (resolverlas con `--force` degradaría `vite-plugin-pwa` a `1.1.0`, rompiendo Vite 8).
8. **Tamaño del chunk diferido `vendor-three`**: `vendor-three` pesa ~990 kB sin comprimir (~263 kB gzip) y se carga únicamente al abrir módulos 3D o pulsar *Activar 3D* (fuera del `modulepreload` inicial de `index.html`).
