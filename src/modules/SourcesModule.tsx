import { REFERENCES } from '@/data/references';
import { CORE_MODULES } from '@/data/moduleRegistry';
import { ANATOMY_STRUCTURES } from '@/data/anatomyCatalog';
import { PATHOLOGIES } from '@/data/pathologies';
import { LESSONS } from '@/data/lessons';
import { QUESTIONS } from '@/data/questions';
import { FLASHCARDS } from '@/data/flashcards';
import { GLOSSARY_TERMS } from '@/data/glossary';
import { CLINICAL_CASES } from '@/data/clinicalCases';
import { NEURAL_PATHWAYS } from '@/data/pathways';
import { PHYSIOLOGICAL_MECHANISMS } from '@/data/mechanisms';
import { CRANIAL_NERVES } from '@/data/cranialNerves';
import { SPINAL_NERVES } from '@/data/spinalNerves';
import { COGNITIVE_EXPERIMENTS } from '@/modules/CognitionModule';
import { DisclaimerBanner, PageHeader } from '@/components/ui';

export default function SourcesModule() {
  const simCount = CORE_MODULES.reduce((a, m) => a + (m.simulatorCount ?? 0), 0);
  const inventory = [
    { label: 'Módulos educativos principales', actual: CORE_MODULES.length, target: 30 },
    { label: 'Estructuras anatómicas 3D identificables', actual: ANATOMY_STRUCTURES.length, target: 300 },
    { label: 'Patologías neurológicas diferenciadas', actual: PATHOLOGIES.length, target: 100 },
    { label: 'Simuladores interactivos', actual: simCount, target: 25 },
    { label: 'Experimentos cognitivos', actual: COGNITIVE_EXPERIMENTS.length, target: 20 },
    { label: 'Circuitos o vías nerviosas explorables', actual: NEURAL_PATHWAYS.length, target: 30 },
    { label: 'Mecanismos fisiológicos paso a paso', actual: PHYSIOLOGICAL_MECHANISMS.length, target: 50 },
    { label: 'Pares craneales', actual: CRANIAL_NERVES.length, target: 12 },
    { label: 'Pares de nervios espinales', actual: SPINAL_NERVES.length, target: 31 },
    { label: 'Niveles académicos progresivos', actual: 5, target: 5 },
    { label: 'Términos de glosario', actual: GLOSSARY_TERMS.length, target: 500 },
    { label: 'Lecciones originales (3 profundidades)', actual: LESSONS.length, target: 250 },
    { label: 'Casos clínicos originales', actual: CLINICAL_CASES.length, target: 60 },
    { label: 'Preguntas de evaluación (12 formatos)', actual: QUESTIONS.length, target: 1500 },
    { label: 'Tarjetas de memorización (FSRS)', actual: FLASHCARDS.length, target: 1000 },
  ];

  return (
    <div>
      <PageHeader
        kicker="Rigor científico y transparencia"
        title="Fuentes, licencias e inventario real"
        subtitle="Bibliografía verificada, atribuciones de modelos 3D e imágenes médicas, y conteo automático del contenido implementado frente a las metas de la versión completa."
        moduleId="sources"
        route="/sources"
      />

      <DisclaimerBanner tone="warning">
        El contenido de esta versión ha sido sintetizado a partir de fuentes académicas abiertas
        verificadas y <strong>no</strong> cuenta con revisión por pares de un comité médico humano. Las
        cifras del inventario reflejan únicamente elementos reales y diferenciados presentes en el código.
      </DisclaimerBanner>

      <div className="nx-panel" style={{ marginBottom: 18 }}>
        <h2 className="nx-panel-title" style={{ marginBottom: 10 }}>Inventario real vs. meta de versión completa</h2>
        <div className="nx-table-wrap">
          <table className="nx-table">
            <thead><tr><th>Elemento</th><th>Implementado</th><th>Meta v2.0</th><th>Estado</th></tr></thead>
            <tbody>
              {inventory.map((row) => (
                <tr key={row.label}>
                  <td>{row.label}</td>
                  <td className="nx-mono"><strong>{row.actual}</strong></td>
                  <td className="nx-mono">{row.target}</td>
                  <td>
                    <span className={`nx-badge ${row.actual >= row.target ? 'nx-badge-success' : 'nx-badge-warning'}`}>
                      {row.actual >= row.target ? 'Meta alcanzada' : `Faltan ${row.target - row.actual}`}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="nx-panel nx-prose" style={{ marginBottom: 18 }}>
        <h2 className="nx-panel-title">Atribuciones y licencias de activos</h2>
        <ul>
          <li><strong>Código fuente NEURO X:</strong> Apache License 2.0 (ver <code>LICENSE</code>).</li>
          <li><strong>Modelo 3D cerebral (<code>public/models/brain.glb</code>, 437 nodos):</strong> Licencia <strong>CC BY-SA 4.0</strong>. © Z-Anatomy contributors y BodyParts3D / The Database Center for Life Science (DBCLS), empaquetado originalmente en <code>itayinbarr/brainproject</code>.</li>
          <li><strong>Atlas registrados en MNI (~7 mm aproximado, uso educativo):</strong> CIT168 subcortical (Pauli, Nili &amp; Tyszka 2018, CC BY 4.0), CIT168 amígdala (Tyszka &amp; Pauli 2016, CC BY-SA 4.0), Najdenovska et al. 2018 tálamo (CC BY-SA 4.0), Neudorfer et al. 2020 hipotálamo (CC BY 4.0) y plantillas HCP1065 (Human Connectome Project).</li>
          <li><strong>Resonancia magnética cerebral (30 cortes WebP):</strong> Autor <code>511KeV</code> vía Wikimedia Commons, licencia <strong>CC BY-SA 4.0</strong>.</li>
          <li><strong>Tomografía computarizada cerebral (5 cortes WebP):</strong> Autor Mikael Häggström, M.D. vía Wikimedia Commons, licencia <strong>CC0 1.0</strong> (con consentimiento informado escrito documentado en origen).</li>
          <li><strong>Láminas de neurohistología (5 imágenes WebP):</strong> Dibujos de Santiago Ramón y Cajal (dominio público), Blausen 0657 MultipolarNeuron por BruceBlaus (CC BY 3.0) y diferenciación de astrocitos por KercikuL (CC BY-SA 4.0), vía Wikimedia Commons.</li>
        </ul>
      </div>

      <div className="nx-panel">
        <h2 className="nx-panel-title" style={{ marginBottom: 10 }}>Bibliografía verificada ({REFERENCES.length} fuentes)</h2>
        <div className="nx-table-wrap">
          <table className="nx-table">
            <thead><tr><th>ID</th><th>Título y enlace</th><th>Fuente</th><th>Año</th><th>Módulos</th></tr></thead>
            <tbody>
              {REFERENCES.map((r) => (
                <tr key={r.id}>
                  <td className="nx-mono" style={{ fontSize: '0.76rem' }}>{r.id}</td>
                  <td>
                    <a href={r.url} target="_blank" rel="noopener noreferrer">{r.title}</a>
                    {r.identifier && <div className="nx-muted" style={{ fontSize: '0.72rem' }}>{r.identifier}</div>}
                  </td>
                  <td>{r.source}</td>
                  <td className="nx-mono">{r.year}</td>
                  <td style={{ fontSize: '0.78rem' }}>{r.modules.join(', ')}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
