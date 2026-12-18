import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ClinicalSafetyNote, PageHeader, ReferenceList } from '@/components/ui';
import { useNeuroStore } from '@/stores/useNeuroStore';

interface LesionRegion {
  id: string;
  name: string;
  artery: string;
  atlasQuery: string;
  leftSyndromes: string[];
  rightSyndromes: string[];
  networks: string;
  variability: string;
  alternatives: string;
}

const REGIONS: LesionRegion[] = [
  {
    id: 'broca',
    name: 'Giro frontal inferior (área de Broca, AB 44/45)',
    artery: 'ACM (división superior)',
    atlasQuery: 'Inferior frontal',
    leftSyndromes: ['Afasia no fluente (expresiva) con esfuerzo y agramatismo', 'Comprensión relativamente mejor conservada que la fluidez', 'Posible hemiparesia faciobraquial derecha si se extiende'],
    rightSyndromes: ['Alteraciones de prosodia expresiva emocional (aprosodia)', 'Afasia solo en personas con dominancia lingüística derecha'],
    networks: 'Red perisilviana dorsal del lenguaje y fascículo arqueado.',
    variability: 'Las lesiones estrictamente limitadas a AB 44 suelen producir déficits más transitorios que las que afectan sustancia blanca subyacente e ínsula.',
    alternatives: 'Una lesión en el fascículo arqueado produce afasia de conducción (repetición alterada con fluidez preservada).',
  },
  {
    id: 'wernicke',
    name: 'Giro temporal superior posterior (Wernicke, AB 22)',
    artery: 'ACM (división inferior)',
    atlasQuery: 'Superior temporal',
    leftSyndromes: ['Afasia fluente con alteración marcada de la comprensión', 'Parafasias fonémicas o semánticas', 'Cuadrantanopsia superior derecha posible si alcanza asa de Meyer'],
    rightSyndromes: ['Alteración de comprensión prosódica y procesamiento auditivo complejo'],
    networks: 'Red ventral y dorsal del lenguaje; conexiones con giro angular y supramarginal.',
    variability: 'La recuperación depende de la extensión a la sustancia blanca temporal y la reorganización de redes residuales.',
    alternatives: 'Afasia transcortical sensorial conserva la repetición.',
  },
  {
    id: 'm1',
    name: 'Corteza motora primaria (giro precentral, AB 4)',
    artery: 'ACM (cara/brazo) · ACA (pierna)',
    atlasQuery: 'Precentral',
    leftSyndromes: ['Hemiparesia espástica contralateral (derecha) según territorio', 'Signos de NMS (hiperreflexia, Babinski) tras fase aguda'],
    rightSyndromes: ['Hemiparesia espástica contralateral (izquierda)'],
    networks: 'Tracto corticoespinal, corticobulbar y circuitos premotores.',
    variability: 'Las lesiones corticales pequeñas suelen producir monoparesia focal; la cápsula interna produce hemiparesia densa y proporcionada.',
    alternatives: 'Lesión de cápsula interna posterior o base pontina.',
  },
  {
    id: 'parietal',
    name: 'Corteza parietal posterior',
    artery: 'ACM / ACP',
    atlasQuery: 'Parietal',
    leftSyndromes: ['Apraxia ideomotora', 'Síndrome de Gerstmann posible (giro angular)', 'Astereognosia derecha'],
    rightSyndromes: ['Negligencia hemiespacial izquierda (frecuente pero no universal)', 'Apraxia constructiva', 'Anosognosia posible'],
    networks: 'Redes atencionales dorsal y ventral frontoparietales.',
    variability: 'La negligencia también puede aparecer en lesiones frontales derechas, talámicas o de sustancia blanca.',
    alternatives: 'Hemianopsia homónima izquierda (el paciente sí es consciente del déficit visual y compensa girando la cabeza).',
  },
  {
    id: 'occipital',
    name: 'Corteza visual primaria (V1, AB 17)',
    artery: 'Arteria cerebral posterior (ACP)',
    atlasQuery: 'Occipital',
    leftSyndromes: ['Hemianopsia homónima derecha (frecuentemente con respeto macular)'],
    rightSyndromes: ['Hemianopsia homónima izquierda'],
    networks: 'Vía retino-genículo-estriada y corrientes dorsal/ventral.',
    variability: 'La doble irrigación anastomótica del polo occipital puede explicar el respeto macular en algunos pacientes.',
    alternatives: 'Lesión del tracto óptico o radiaciones ópticas.',
  },
  {
    id: 'cerebellum',
    name: 'Hemisferio cerebeloso',
    artery: 'ACS / AICA / PICA',
    atlasQuery: 'Cerebellum',
    leftSyndromes: ['Ataxia apendicular ipsilateral (izquierda)', 'Dismetría, disdiadococinesia y temblor intencional'],
    rightSyndromes: ['Ataxia apendicular ipsilateral (derecha)', 'Disartria escandida posible'],
    networks: 'Circuitos cortico-ponto-cerebelosos y dento-tálamo-corticales.',
    variability: 'Las lesiones del vermis producen ataxia troncal y de la marcha; el déficit hemisférico es ipsilateral por doble decusación.',
    alternatives: 'Ataxia sensitiva por afectación de columnas dorsales o vestíbulopatía periférica.',
  },
  {
    id: 'hippocampus',
    name: 'Hipocampo / lóbulo temporal medial',
    artery: 'ACP / arteria coroidea anterior',
    atlasQuery: 'Hippocampus',
    leftSyndromes: ['Mayor vulnerabilidad en memoria episódica verbal (en daño unilateral)'],
    rightSyndromes: ['Mayor vulnerabilidad en memoria visuoespacial'],
    networks: 'Circuito de Papez y red por defecto (DMN).',
    variability: 'La amnesia anterógrada grave y permanente suele requerir compromiso bilateral; la memoria procedimental y de trabajo suelen preservarse.',
    alternatives: 'Lesiones diencefálicas (cuerpos mamilares/tálamo en encefalopatía de Wernicke-Korsakoff).',
  },
];

const REVERSE_CASES = [
  { clue: 'Paciente diestro con habla no fluente y esforzada, comprensión relativamente conservada y debilidad en brazo y cara derechos.', answer: 'broca' },
  { clue: 'Dismetría en mano derecha, temblor intencional al acercarse al objetivo e inestabilidad ipsilateral.', answer: 'cerebellum' },
  { clue: 'Omite comer la mitad izquierda del plato y no dibuja los números izquierdos de un reloj.', answer: 'parietal' },
  { clue: 'Hemianopsia homónima izquierda de inicio súbito con preservación de la visión macular central.', answer: 'occipital' },
];

export default function LesionLabModule() {
  const [mode, setMode] = useState<'A' | 'B'>('A');
  const [regionId, setRegionId] = useState('broca');
  const [side, setSide] = useState<'left' | 'right'>('left');
  const [extent, setExtent] = useState<'focal' | 'moderada' | 'extensa'>('moderada');
  const [revIdx, setRevIdx] = useState(0);
  const [revPick, setRevPick] = useState<string | null>(null);
  const setAtlasFocusQuery = useNeuroStore((s) => s.setAtlasFocusQuery);

  const reg = REGIONS.find((r) => r.id === regionId) ?? REGIONS[0];
  const syndromes = side === 'left' ? reg.leftSyndromes : reg.rightSyndromes;
  const rev = REVERSE_CASES[revIdx];

  return (
    <div>
      <PageHeader
        kicker="Módulo XXIV · Localización anatomoclínica"
        title="Brain Lesion Lab"
        subtitle="Simulador conceptual de lesiones neurológicas: explora asociaciones probables por región y lateralidad (Modo A) o localiza la lesión a partir de signos (Modo B)."
        moduleId="lesion-lab"
        route="/lesion-lab"
        modelCategory="C"
        evidence="consolidada"
      />

      <ClinicalSafetyNote />

      <div className="nx-tabs" role="tablist">
        <button type="button" role="tab" aria-selected={mode === 'A'} className={`nx-tab ${mode === 'A' ? 'active' : ''}`} onClick={() => setMode('A')}>
          Modo A · Seleccionar lesión → asociaciones
        </button>
        <button type="button" role="tab" aria-selected={mode === 'B'} className={`nx-tab ${mode === 'B' ? 'active' : ''}`} onClick={() => setMode('B')}>
          Modo B · Signos clínicos → localizar lesión
        </button>
      </div>

      {mode === 'A' ? (
        <div className="nx-split-side">
          <div className="nx-panel">
            <h2 className="nx-panel-title" style={{ marginBottom: 10 }}>Región y parámetros</h2>
            <div className="nx-actions" style={{ marginBottom: 12 }}>
              <button type="button" className={`nx-btn nx-btn-sm ${side === 'left' ? 'nx-btn-active' : ''}`} onClick={() => setSide('left')}>Hemisferio izq.</button>
              <button type="button" className={`nx-btn nx-btn-sm ${side === 'right' ? 'nx-btn-active' : ''}`} onClick={() => setSide('right')}>Hemisferio der.</button>
            </div>
            <div className="nx-field">
              <label className="nx-label" htmlFor="les-ext">Extensión conceptual</label>
              <select id="les-ext" className="nx-select" value={extent} onChange={(e) => setExtent(e.target.value as typeof extent)}>
                <option value="focal">Focal (síndrome parcial posible)</option>
                <option value="moderada">Moderada</option>
                <option value="extensa">Extensa (afecta redes vecinas / sustancia blanca)</option>
              </select>
            </div>
            <div className="nx-list">
              {REGIONS.map((r) => (
                <button key={r.id} type="button" className={`nx-list-btn ${r.id === regionId ? 'active' : ''}`} onClick={() => setRegionId(r.id)}>
                  <span style={{ fontSize: '0.84rem' }}>{r.name}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="nx-panel nx-prose">
            <div className="nx-panel-header">
              <div>
                <div className="nx-badge nx-badge-blue" style={{ marginBottom: 6 }}>Territorio: {reg.artery}</div>
                <h2 className="nx-panel-title" style={{ fontSize: '1.25rem' }}>{reg.name} ({side === 'left' ? 'izquierda' : 'derecha'})</h2>
              </div>
              <Link to="/atlas" className="nx-btn nx-btn-sm nx-btn-primary" onClick={() => setAtlasFocusQuery(reg.atlasQuery)}>
                Ver en Atlas 3D
              </Link>
            </div>
            <h3>Alteraciones que podrían asociarse ({extent})</h3>
            <ul>
              {syndromes.map((s) => <li key={s}>{s}</li>)}
              {extent === 'extensa' && <li>Mayor probabilidad de afectación de fascículos de sustancia blanca adyacentes y déficits combinados.</li>}
            </ul>
            <h3>Redes cerebrales implicadas</h3>
            <p>{reg.networks}</p>
            <h3>Variabilidad clínica (sin determinismo rígido)</h3>
            <p>{reg.variability}</p>
            <h3>Localizaciones alternativas / diferenciales</h3>
            <p>{reg.alternatives}</p>
            <ReferenceList refIds={['nbk-537247', 'nbk-556132', 'nbk-499997']} />
          </div>
        </div>
      ) : (
        <div className="nx-panel">
          <div className="nx-panel-header">
            <h2 className="nx-panel-title">Desafío de localización ({revIdx + 1}/{REVERSE_CASES.length})</h2>
            <button type="button" className="nx-btn nx-btn-sm" onClick={() => { setRevIdx((i) => (i + 1) % REVERSE_CASES.length); setRevPick(null); }}>
              Otro caso
            </button>
          </div>
          <p style={{ fontSize: '1.02rem', marginTop: 0 }}>{rev.clue}</p>
          <div className="nx-grid nx-grid-2">
            {REGIONS.map((r) => (
              <button
                key={r.id}
                type="button"
                className={`nx-list-btn ${revPick === r.id ? (r.id === rev.answer ? 'nx-btn-active' : 'nx-btn-danger') : ''}`}
                onClick={() => setRevPick(r.id)}
              >
                {r.name}
              </button>
            ))}
          </div>
          {revPick && (
            <div className={`nx-notice ${revPick === rev.answer ? 'nx-notice-info' : 'nx-notice-warning'}`} style={{ marginTop: 14, marginBottom: 0 }}>
              <div>
                <strong>{revPick === rev.answer ? 'Localización compatible:' : 'Revisa la anatomía:'}</strong>{' '}
                {REGIONS.find((r) => r.id === rev.answer)?.variability}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
