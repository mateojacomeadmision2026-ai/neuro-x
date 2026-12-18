import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Pause, Play } from 'lucide-react';
import {
  NEURON_PARTS,
  Neuron3DCanvas,
  type NeuronCameraView,
} from '@/anatomy/Neuron3DCanvas';
import { DisclaimerBanner, PageHeader, ReferenceList, SliderField } from '@/components/ui';

export default function NeuronLabModule() {
  const [selectedId, setSelectedId] = useState('soma');
  const [exploded, setExploded] = useState(0);
  const [myelinated, setMyelinated] = useState(true);
  const [playing, setPlaying] = useState(true);
  const [transportMode, setTransportMode] = useState<'anterogrado' | 'retrogrado'>('anterogrado');
  const [cameraView, setCameraView] = useState<NeuronCameraView>('completa');
  const [force2D, setForce2D] = useState(false);

  const part = NEURON_PARTS.find((p) => p.id === selectedId) ?? NEURON_PARTS[0];

  return (
    <div>
      <PageHeader
        kicker="Módulo VIII · Laboratorio celular 3D"
        title="Neuron Lab"
        subtitle="Neurona multipolar tridimensional desmontable con viaje de cámara desde red neuronal hasta la membrana terminal, conducción saltatoria y transporte axonal."
        moduleId="neuron-lab"
        route="/neuron-lab"
        modelCategory="B"
        evidence="consolidada"
        actions={
          <Link to="/electrophysiology" className="nx-btn nx-btn-primary nx-btn-sm">
            Simular potencial de acción <ArrowRight size={14} />
          </Link>
        }
      />

      <DisclaimerBanner>
        Geometría 3D educativa simplificada (Categoría B) para explorar compartimentos neuronales;
        no es una reconstrucción a escala real de microscopía electrónica.
      </DisclaimerBanner>

      <div className="nx-split-main">
        <div className="nx-grid">
          <div className="nx-chip-row">
            {(
              [
                ['red', '1. Escala red'],
                ['completa', '2. Neurona completa'],
                ['soma', '3. Soma y núcleo'],
                ['nodulo', '4. Nódulo de Ranvier'],
                ['terminal', '5. Membrana terminal'],
              ] as [NeuronCameraView, string][]
            ).map(([k, lbl]) => (
              <button
                key={k}
                type="button"
                className={`nx-btn nx-btn-sm ${cameraView === k ? 'nx-btn-active' : ''}`}
                onClick={() => setCameraView(k)}
              >
                {lbl}
              </button>
            ))}
            <button
              type="button"
              className="nx-btn nx-btn-sm"
              style={{ marginLeft: 'auto' }}
              onClick={() => setForce2D((v) => !v)}
            >
              {force2D ? 'Cambiar a 3D' : 'Vista 2D'}
            </button>
          </div>

          <Neuron3DCanvas
            selectedId={selectedId}
            onSelect={setSelectedId}
            exploded={exploded}
            myelinated={myelinated}
            playing={playing}
            transportMode={transportMode}
            cameraView={cameraView}
            force2D={force2D}
          />

          <div className="nx-panel">
            <div className="nx-grid nx-grid-2">
              <div>
                <SliderField label="Vista desmontada (explosión)" value={Math.round(exploded * 100)} min={0} max={100} unit="%" onChange={(v) => setExploded(v / 100)} />
                <div className="nx-actions">
                  <button type="button" className="nx-btn nx-btn-sm" onClick={() => setPlaying((p) => !p)}>
                    {playing ? <Pause size={14} /> : <Play size={14} />}
                    {playing ? 'Pausar señal' : 'Animar señal'}
                  </button>
                  <button
                    type="button"
                    className={`nx-btn nx-btn-sm ${myelinated ? 'nx-btn-active' : ''}`}
                    onClick={() => setMyelinated((m) => !m)}
                  >
                    Mielina: {myelinated ? 'Presente (saltatoria)' : 'Ausente (continua)'}
                  </button>
                </div>
              </div>
              <div>
                <div className="nx-label" style={{ marginBottom: 6 }}>Transporte axonal (microtúbulos)</div>
                <div className="nx-actions">
                  <button
                    type="button"
                    className={`nx-btn nx-btn-sm ${transportMode === 'anterogrado' ? 'nx-btn-active' : ''}`}
                    onClick={() => setTransportMode('anterogrado')}
                  >
                    Anterógrado (cinesina)
                  </button>
                  <button
                    type="button"
                    className={`nx-btn nx-btn-sm ${transportMode === 'retrogrado' ? 'nx-btn-active' : ''}`}
                    onClick={() => setTransportMode('retrogrado')}
                  >
                    Retrógrado (dineína)
                  </button>
                </div>
                <p className="nx-muted" style={{ fontSize: '0.78rem', marginTop: 8 }}>
                  {transportMode === 'anterogrado'
                    ? 'Lleva vesículas, proteínas y mitocondrias desde el soma hacia la terminal presináptica.'
                    : 'Devuelve señales tróficas y organelos degradados hacia el soma.'}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="nx-panel">
          <div className="nx-page-kicker">Estructura seleccionada</div>
          <h2 className="nx-panel-title" style={{ fontSize: '1.2rem' }}>{part.name}</h2>
          <div className="nx-badge nx-badge-blue" style={{ margin: '8px 0 12px' }}>{part.role}</div>
          <p className="nx-secondary" style={{ fontSize: '0.9rem' }}>{part.detail}</p>

          <hr style={{ border: 0, borderTop: '1px solid var(--border-subtle)', margin: '16px 0' }} />
          <div className="nx-label" style={{ marginBottom: 8 }}>Compartimentos (12)</div>
          <div className="nx-list nx-scroll-box" style={{ maxHeight: 300 }}>
            {NEURON_PARTS.map((p) => (
              <button
                key={p.id}
                type="button"
                className={`nx-list-btn ${p.id === selectedId ? 'active' : ''}`}
                onClick={() => setSelectedId(p.id)}
              >
                <span>{p.name}</span>
                <span className="nx-muted" style={{ fontSize: '0.74rem' }}>{p.role.split(' ')[0]}</span>
              </button>
            ))}
          </div>
          <ReferenceList refIds={['openstax-12-2', 'nbk-546639']} />
        </div>
      </div>
    </div>
  );
}
