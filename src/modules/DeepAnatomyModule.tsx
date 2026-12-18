import { useState } from 'react';
import { BrainCanvas } from '@/anatomy/BrainCanvas';
import { findStructureByQuery } from '@/data/anatomyCatalog';
import { PageHeader, ReferenceList, SliderField } from '@/components/ui';
import type { BrainCategoryKey } from '@/types/domain';

const DEEP_TARGETS = [
  { label: 'Hipocampo', query: 'Hippocampus', note: 'Consolidación de memoria episódica y navegación espacial.' },
  { label: 'Amígdala (basolateral)', query: 'Basolateral complex', note: 'Procesamiento de relevancia afectiva, condicionamiento del miedo y modulación emocional.' },
  { label: 'Fórnix', query: 'Fornix', note: 'Haz eferente principal del hipocampo hacia los cuerpos mamilares.' },
  { label: 'Núcleo caudado', query: 'Caudate nucleus', note: 'Parte del estriado dorsal; planificación motora, cognitiva y hábitos.' },
  { label: 'Putamen', query: 'Putamen', note: 'Estriado dorsal; regulación motora junto al globo pálido.' },
  { label: 'Globo pálido interno', query: 'Globus pallidus internal', note: 'Principal núcleo de salida inhibitoria (GABA) de los ganglios basales hacia el tálamo.' },
  { label: 'Núcleo accumbens', query: 'Nucleus accumbens', note: 'Estriado ventral; motivación, aprendizaje por recompensa y saliencia.' },
  { label: 'Sustancia negra', query: 'Substantia nigra', note: 'Mesencéfalo; la pars compacta origina la vía dopaminérgica nigroestriatal.' },
  { label: 'Cuerpo calloso', query: 'Corpus callosum', note: 'Mayor comisura interhemisférica de sustancia blanca.' },
  { label: 'Comisura anterior', query: 'Anterior commissure', note: 'Comisura que conecta regiones temporales anteriores y olfatorias.' },
  { label: 'Tálamo', query: 'thalamus', note: 'Estación integradora y de relevo sensorial, motor y límbico hacia la corteza.' },
  { label: 'Ventrículos laterales', query: 'Lateral ventricle', note: 'Cavidades telencefálicas con LCR y plexos coroideos.' },
  { label: 'Acueducto cerebral', query: 'Aqueduct of midbrain', note: 'Conecta tercer y cuarto ventrículo a través del mesencéfalo.' },
];

const PAPEZ = [
  { step: '1. Hipocampo / subículo', desc: 'Inicia la señal mnésica e integra información cortical vía corteza entorrinal.' },
  { step: '2. Fórnix', desc: 'Conduce las fibras en arco bajo el cuerpo calloso hacia el diencéfalo.' },
  { step: '3. Cuerpos mamilares', desc: 'Relevo hipotalámico (vulnerable en deficiencia grave de tiamina / Wernicke-Korsakoff).' },
  { step: '4. Tracto mamilotalámico → Núcleo anterior del tálamo', desc: 'Proyecta hacia la corteza límbica medial.' },
  { step: '5. Giro cingulado y cíngulo', desc: 'Integración límbica y retorno hacia la región parahipocampal.' },
  { step: '6. Corteza entorrinal → Hipocampo', desc: 'Cierra el bucle de memoria episódica.' },
];

const VISIBLE: Record<BrainCategoryKey, boolean> = {
  cortex: true,
  deep_grey: true,
  diencephalon: true,
  white_matter: true,
  ventricles: true,
  tracts: false,
  brainstem: true,
  cerebellum: false,
  arteries: false,
  veins_sinuses: false,
  cranial_nerves: false,
  meninges_dura: false,
};

export default function DeepAnatomyModule() {
  const [cortexOpacity, setCortexOpacity] = useState(0.18);
  const [showTracts, setShowTracts] = useState(false);
  const [activeIdx, setActiveIdx] = useState(0);
  const [papezStep, setPapezStep] = useState(0);

  const target = DEEP_TARGETS[activeIdx];
  const hit = findStructureByQuery(target.query);

  return (
    <div>
      <PageHeader
        kicker="Módulo II · Estructuras subcorticales"
        title="Anatomía profunda"
        subtitle="Retira progresivamente la corteza para explorar el sistema límbico, ganglios basales, sustancia blanca comisural, sistema ventricular y el circuito de Papez."
        moduleId="deep-anatomy"
        route="/deep-anatomy"
        modelCategory="A"
        evidence="consolidada"
      />

      <div className="nx-split-main">
        <div className="nx-grid">
          <div className="nx-panel nx-panel-tight">
            <div className="nx-grid nx-grid-2" style={{ alignItems: 'center' }}>
              <SliderField label="Retirar corteza (opacidad)" value={Math.round(cortexOpacity * 100)} min={5} max={100} unit="%" onChange={(v) => setCortexOpacity(v / 100)} />
              <label style={{ display: 'flex', gap: 8, fontSize: '0.84rem' }}>
                <input type="checkbox" checked={showTracts} onChange={(e) => setShowTracts(e.target.checked)} />
                Mostrar tractos de sustancia blanca (HCP1065)
              </label>
            </div>
          </div>

          <BrainCanvas
            visibleCategories={{ ...VISIBLE, tracts: showTracts }}
            cortexOpacity={cortexOpacity}
            selectedId={hit?.id ?? null}
            showLabels
          />
        </div>

        <div className="nx-grid">
          <div className="nx-panel">
            <h2 className="nx-panel-title" style={{ marginBottom: 8 }}>Estructuras profundas clave</h2>
            <div className="nx-list nx-scroll-box" style={{ maxHeight: 280 }}>
              {DEEP_TARGETS.map((t, i) => (
                <button key={t.label} type="button" className={`nx-list-btn ${i === activeIdx ? 'active' : ''}`} onClick={() => setActiveIdx(i)}>
                  <span style={{ fontSize: '0.84rem' }}>{t.label}</span>
                </button>
              ))}
            </div>
            <div className="nx-notice nx-notice-info" style={{ marginTop: 12, marginBottom: 0 }}>
              <div><strong>{target.label}:</strong> {target.note}</div>
            </div>
          </div>

          <div className="nx-panel">
            <div className="nx-panel-header">
              <h2 className="nx-panel-title">Circuito de Papez (paso a paso)</h2>
              <button type="button" className="nx-btn nx-btn-sm nx-btn-primary" onClick={() => setPapezStep((s) => (s + 1) % PAPEZ.length)}>
                Siguiente
              </button>
            </div>
            <div className="nx-list">
              {PAPEZ.map((p, i) => (
                <button key={p.step} type="button" className={`nx-list-btn ${i === papezStep ? 'active' : ''}`} onClick={() => setPapezStep(i)}>
                  <span style={{ fontSize: '0.8rem' }}>{p.step}</span>
                </button>
              ))}
            </div>
            <p className="nx-secondary" style={{ fontSize: '0.82rem', marginTop: 8, marginBottom: 0 }}>{PAPEZ[papezStep].desc}</p>
            <ReferenceList refIds={['openstax-13-2', 'nbk-537247']} />
          </div>
        </div>
      </div>
    </div>
  );
}
