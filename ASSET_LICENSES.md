# ASSET_LICENSES.md — Licencias y procedencia de activos

## Código fuente
- **NEURO X**: Apache License 2.0 (`LICENSE`).

## Modelos tridimensionales
- `public/models/brain.glb` (4,5 MB, 437 nodos humanos segmentados) y `src/data/brainManifestRaw.json`:
  - **Licencia**: CC BY-SA 4.0.
  - **Origen**: `https://github.com/itayinbarr/brainproject` (© Z-Anatomy contributors y BodyParts3D / DBCLS).
  - **Sub-atlas MNI registrados (~7 mm aproximado, educativo)**:
    - CIT168 subcortical (Pauli, Nili & Tyszka 2018, CC BY 4.0) — https://osf.io/jkzwp/
    - CIT168 amígdala (Tyszka & Pauli 2016, CC BY-SA 4.0) — https://osf.io/hksa6/
    - Tálamo probabilístico (Najdenovska et al. 2018, CC BY-SA 4.0) — https://doi.org/10.5281/zenodo.1405484
    - Hipotálamo (Neudorfer et al. 2020, CC BY 4.0) — https://doi.org/10.5281/zenodo.3942115
    - HCP1065 white-matter tract templates (Human Connectome Project).
- `public/draco/*`: Decodificador Google Draco incluido en `three` (Apache License 2.0).
- Neurona 3D, Sinapsis 3D y Médula 3D: geometrías procedurales educativas propias (Apache 2.0), etiquetadas explícitamente como Categoría B o C.

## Neurorradiología (`public/imaging/`, 35 cortes WebP)
Ver metadatos completos por archivo en `public/imaging/credits.json`.
- **RM cerebral** (`t1-axial`, `t2-axial`, `flair-axial`, `dwi-axial`, `t1-sag`, `t2-cor`, 30 cortes): Autor `511KeV` (Wikimedia Commons). **Licencia**: CC BY-SA 4.0.
- **TC cerebral** (`ct-axial`, 5 cortes): Autor `Mikael Häggström, M.D.` (Wikimedia Commons, consentimiento informado escrito documentado). **Licencia**: CC0 1.0.

## Neurohistología (`public/images/histology/`, 5 imágenes WebP)
Ver metadatos completos en `public/images/histology/credits.json`.
- `purkinje-cajal.webp`, `hippocampus-cajal.webp`, `cortex-cajal.webp`: Santiago Ramón y Cajal vía Wikimedia Commons — **Dominio público**.
- `neuron-multipolar.webp`: `File:Blausen 0657 MultipolarNeuron.png`, BruceBlaus — **CC BY 3.0**.
- `astrocyte-fluor.webp`: `File:Neuronal differentiation of human astrocytes through induced NGN2 expression (in vitro).png`, KercikuL — **CC BY-SA 4.0**.

## Iconografía y tipografía
- Iconos PWA (`public/icons/*`): diseño original propio de NEURO X (Apache 2.0).
- `lucide-react`: ISC License.
- `Inter Variable` y `JetBrains Mono Variable` (`@fontsource-variable/*`): SIL OFL 1.1.
