import { useState } from 'react';
import { Volume2 } from 'lucide-react';
import { PageHeader, ReferenceList, SliderField } from '@/components/ui';

type SenseTab = 'vision' | 'audicion' | 'equilibrio' | 'somato' | 'quimicos';

const VF_LESIONS = [
  { id: 'normal', label: 'Vía visual íntegra', left: [false, false], right: [false, false], note: 'Ambos hemicampos (nasal y temporal) conservados.' },
  { id: 'nerve', label: 'Nervio óptico izquierdo', left: [true, true], right: [false, false], note: 'Ceguera monocular ipsilateral (ojo izquierdo).' },
  { id: 'chiasm', label: 'Quiasma óptico', left: [true, false], right: [false, true], note: 'Hemianopsia bitemporal heterónima (típica de compresión por adenoma hipofisario).' },
  { id: 'tract', label: 'Tracto óptico / radiaciones izq.', left: [false, true], right: [false, true], note: 'Hemianopsia homónima derecha (contralateral).' },
];

export default function SensoryModule() {
  const [tab, setTab] = useState<SenseTab>('vision');
  const [vf, setVf] = useState(0);
  const [freqHz, setFreqHz] = useState(1000);
  const [headYaw, setHeadYaw] = useState(0); // -40..+40 deg

  const playSafeTone = () => {
    try {
      const ctx = new AudioContext();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = freqHz;
      gain.gain.setValueAtTime(0.001, ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.06, ctx.currentTime + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.45);
      osc.connect(gain).connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.46);
      window.setTimeout(() => void ctx.close(), 600);
    } catch {
      // Web Audio no disponible
    }
  };

  // Mapeo logarítmico conceptual de base (alta freq) a ápex (baja freq) coclear
  const cochleaPos = 1 - Math.log2(freqHz / 200) / Math.log2(8000 / 200);
  const curVf = VF_LESIONS[vf];

  return (
    <div>
      <PageHeader
        kicker="Módulo XIV · Sistemas sensoriales"
        title="Sistemas sensoriales"
        subtitle="Transducción y procesamiento en visión, audición (tonotopía coclear), equilibrio (reflejo vestibuloocular), somatosensación, olfato y gusto."
        moduleId="sensory"
        route="/sensory"
        modelCategory="C"
        evidence="consolidada"
      />

      <div className="nx-tabs" role="tablist">
        {[
          ['vision', 'Visión'],
          ['audicion', 'Audición'],
          ['equilibrio', 'Equilibrio (RVO)'],
          ['somato', 'Somatosensación'],
          ['quimicos', 'Olfato y gusto'],
        ].map(([k, l]) => (
          <button key={k} type="button" role="tab" aria-selected={tab === k} className={`nx-tab ${tab === k ? 'active' : ''}`} onClick={() => setTab(k as SenseTab)}>
            {l}
          </button>
        ))}
      </div>

      {tab === 'vision' && (
        <div className="nx-grid nx-grid-2">
          <div className="nx-panel">
            <h2 className="nx-panel-title" style={{ marginBottom: 10 }}>Simulador conceptual de campos visuales</h2>
            <div className="nx-chip-row" style={{ marginBottom: 14 }}>
              {VF_LESIONS.map((l, i) => (
                <button key={l.id} type="button" className={`nx-btn nx-btn-sm ${vf === i ? 'nx-btn-active' : ''}`} onClick={() => setVf(i)}>
                  {l.label}
                </button>
              ))}
            </div>
            <div style={{ display: 'flex', justifyContent: 'center', gap: 36, padding: '14px 0' }}>
              {[
                { name: 'Ojo izquierdo', halves: curVf.left },
                { name: 'Ojo derecho', halves: curVf.right },
              ].map((eye) => (
                <div key={eye.name} style={{ textAlign: 'center' }}>
                  <svg width="110" height="110" viewBox="0 0 100 100" role="img" aria-label={eye.name}>
                    <path d="M50,6 A44,44 0 0,0 50,94 Z" fill={eye.halves[0] ? '#05070D' : '#30D5FF'} fillOpacity={eye.halves[0] ? 0.95 : 0.25} stroke="#9CA9BC" />
                    <path d="M50,6 A44,44 0 0,1 50,94 Z" fill={eye.halves[1] ? '#05070D' : '#30D5FF'} fillOpacity={eye.halves[1] ? 0.95 : 0.25} stroke="#9CA9BC" />
                  </svg>
                  <div className="nx-muted" style={{ fontSize: '0.78rem' }}>{eye.name}</div>
                </div>
              ))}
            </div>
            <p className="nx-secondary" style={{ fontSize: '0.88rem', marginBottom: 0 }}>{curVf.note}</p>
          </div>
          <div className="nx-panel nx-prose">
            <h2 className="nx-panel-title">Fototransducción y vía visual</h2>
            <p>Los <strong>bastones</strong> (alta sensibilidad, visión escotópica) y <strong>conos</strong> (color S/M/L, alta agudeza en fóvea) se hiperpolarizan en presencia de luz al disminuir el GMPc y cerrarse canales de Na⁺/Ca²⁺.</p>
            <p>Las fibras nasales de cada retina se decusan en el <strong>quiasma óptico</strong>; el tracto óptico proyecta al <strong>núcleo geniculado lateral</strong> del tálamo y desde allí por las radiaciones ópticas a la corteza visual primaria (V1, área 17).</p>
          </div>
        </div>
      )}

      {tab === 'audicion' && (
        <div className="nx-grid nx-grid-2">
          <div className="nx-panel">
            <div className="nx-panel-header">
              <h2 className="nx-panel-title">Tonotopía de la membrana basilar</h2>
              <button type="button" className="nx-btn nx-btn-sm nx-btn-primary" onClick={playSafeTone}>
                <Volume2 size={14} /> Escuchar tono suave
              </button>
            </div>
            <SliderField label="Frecuencia" value={freqHz} min={200} max={8000} step={50} unit="Hz" onChange={setFreqHz} />
            <svg viewBox="0 0 420 110" style={{ width: '100%', marginTop: 10 }}>
              <polygon points="30,44 390,26 390,84 30,66" fill="rgba(57,139,255,0.18)" stroke="#398BFF" />
              <circle cx={36 + Math.max(0, Math.min(1, cochleaPos)) * 344} cy="55" r="14" fill="#30D5FF" fillOpacity="0.65" />
              <text x="34" y="102" fill="#9CA9BC" fontSize="10">Base (rígida · agudos)</text>
              <text x="315" y="102" fill="#9CA9BC" fontSize="10">Ápex (flexible · graves)</text>
            </svg>
          </div>
          <div className="nx-panel nx-prose">
            <h2 className="nx-panel-title">Órgano de Corti</h2>
            <p>Las vibraciones desplazan los estereocilios de las <strong>células ciliadas internas</strong>, abriendo canales mecanosensibles de K⁺ (endolinfa rica en K⁺). La señal viaja por el nervio coclear (VIII) hacia núcleos cocleares, oliva superior, colículo inferior, cuerpo geniculado medial y corteza auditiva primaria (A1, giro de Heschl).</p>
          </div>
        </div>
      )}

      {tab === 'equilibrio' && (
        <div className="nx-grid nx-grid-2">
          <div className="nx-panel">
            <h2 className="nx-panel-title" style={{ marginBottom: 10 }}>Reflejo vestibuloocular (RVO)</h2>
            <SliderField label="Giro horizontal de la cabeza" value={headYaw} min={-40} max={40} unit="°" onChange={setHeadYaw} />
            <div style={{ display: 'flex', justifyContent: 'center', padding: 18 }}>
              <svg width="200" height="140" viewBox="0 0 200 140">
                <g transform={`rotate(${headYaw} 100 75)`}>
                  <ellipse cx="100" cy="75" rx="56" ry="48" fill="rgba(57,139,255,0.16)" stroke="#9CA9BC" />
                  <polygon points="94,26 100,14 106,26" fill="#9CA9BC" />
                  {[78, 122].map((cx) => (
                    <g key={cx}>
                      <circle cx={cx} cy="64" r="12" fill="#F5F7FA" />
                      <circle cx={cx - headYaw * 0.16} cy="60" r="5" fill="#05070D" />
                    </g>
                  ))}
                </g>
                <circle cx="100" cy="6" r="4" fill="#30D5FF" />
              </svg>
            </div>
            <p className="nx-secondary" style={{ fontSize: '0.84rem', margin: 0 }}>
              Al girar la cabeza {headYaw}° el RVO genera un movimiento ocular compensatorio de {-headYaw}°
              para estabilizar la imagen en la retina (punto cian).
            </p>
          </div>
          <div className="nx-panel nx-prose">
            <h2 className="nx-panel-title">Aparato vestibular</h2>
            <p>Los <strong>conductos semicirculares</strong> detectan aceleración angular; el <strong>utrículo</strong> y el <strong>sáculo</strong> (órganos otolíticos) detectan aceleración lineal y gravedad.</p>
          </div>
        </div>
      )}

      {tab === 'somato' && (
        <div className="nx-panel nx-table-wrap">
          <table className="nx-table">
            <thead>
              <tr><th>Modalidad</th><th>Receptor principal</th><th>Fibra</th><th>Vía ascendente</th></tr>
            </thead>
            <tbody>
              <tr><td>Tacto discriminativo</td><td>Meissner, Merkel</td><td>Aβ (mielinizada rápida)</td><td>Columna dorsal–lemnisco medial</td></tr>
              <tr><td>Vibración y presión</td><td>Pacini, Ruffini</td><td>Aβ</td><td>Columna dorsal–lemnisco medial</td></tr>
              <tr><td>Propiocepción</td><td>Huso muscular, Golgi</td><td>Ia, Ib, II</td><td>Columna dorsal / espinocerebelosas</td></tr>
              <tr><td>Dolor rápido y frío</td><td>Terminaciones libres</td><td>Aδ</td><td>Tracto espinotalámico lateral</td></tr>
              <tr><td>Dolor lento y calor</td><td>Terminaciones libres</td><td>C (amielínica)</td><td>Tracto espinotalámico lateral</td></tr>
            </tbody>
          </table>
        </div>
      )}

      {tab === 'quimicos' && (
        <div className="nx-grid nx-grid-2">
          <div className="nx-panel nx-prose">
            <h2 className="nx-panel-title">Olfato (par I)</h2>
            <p>Las neuronas receptoras olfatorias del epitelio nasal proyectan al bulbo olfatorio y de allí a la corteza piriforme, amígdala y corteza entorrinal; es la única modalidad sensorial clásica que alcanza la corteza sin relevo talámico obligatorio previo.</p>
          </div>
          <div className="nx-panel nx-prose">
            <h2 className="nx-panel-title">Gusto (pares VII, IX y X)</h2>
            <p>Los botones gustativos detectan dulce, umami y amargo (receptores acoplados a proteína G) y salado/ácido (canales iónicos). Proyectan al núcleo del tracto solitario, tálamo (VPM) y corteza gustativa insular.</p>
          </div>
        </div>
      )}

      <div className="nx-panel" style={{ marginTop: 18 }}>
        <ReferenceList refIds={['nbk-538496', 'openstax-13-2', 'nbk-470353']} />
      </div>
    </div>
  );
}
