import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { SYNAPSE_STEPS, Synapse3DCanvas } from '@/anatomy/Synapse3DCanvas';
import { PageHeader, ReferenceList } from '@/components/ui';

export default function SynapseModule() {
  const [step, setStep] = useState(0);
  const [mode, setMode] = useState<'quimica' | 'electrica'>('quimica');
  const [playing, setPlaying] = useState(false);
  const [force2D, setForce2D] = useState(false);

  useEffect(() => {
    if (!playing || mode === 'electrica') return;
    const t = window.setInterval(() => {
      setStep((s) => (s + 1) % SYNAPSE_STEPS.length);
    }, 1900);
    return () => window.clearInterval(t);
  }, [playing, mode]);

  return (
    <div>
      <PageHeader
        kicker="Módulo X · Comunicación intercelular"
        title="Sinapsis y neurotransmisión"
        subtitle="Simulación tridimensional paso a paso de la liberación vesicular dependiente de calcio, receptores ionotrópicos y metabotrópicos, y comparación con sinapsis eléctricas."
        moduleId="synapse"
        route="/synapse"
        modelCategory="C"
        evidence="consolidada"
      />

      <div className="nx-split-main">
        <div className="nx-grid">
          <div className="nx-actions">
            <button
              type="button"
              className={`nx-btn nx-btn-sm ${mode === 'quimica' ? 'nx-btn-active' : ''}`}
              onClick={() => setMode('quimica')}
            >
              Sinapsis química
            </button>
            <button
              type="button"
              className={`nx-btn nx-btn-sm ${mode === 'electrica' ? 'nx-btn-active' : ''}`}
              onClick={() => { setMode('electrica'); setPlaying(false); }}
            >
              Sinapsis eléctrica (uniones gap)
            </button>
            <button
              type="button"
              className="nx-btn nx-btn-sm"
              style={{ marginLeft: 'auto' }}
              onClick={() => setForce2D((v) => !v)}
            >
              {force2D ? 'Vista 3D' : 'Vista 2D'}
            </button>
          </div>

          <Synapse3DCanvas step={step} mode={mode} force2D={force2D} />

          {mode === 'quimica' && (
            <div className="nx-panel">
              <div className="nx-panel-header">
                <h2 className="nx-panel-title">{SYNAPSE_STEPS[step].title}</h2>
                <div className="nx-actions">
                  <button type="button" className="nx-btn nx-btn-sm" onClick={() => setStep((s) => Math.max(0, s - 1))} disabled={step === 0}>
                    <ChevronLeft size={15} /> Anterior
                  </button>
                  <button type="button" className="nx-btn nx-btn-sm nx-btn-primary" onClick={() => setPlaying((p) => !p)}>
                    {playing ? <Pause size={14} /> : <Play size={14} />}
                    {playing ? 'Pausar' : 'Auto'}
                  </button>
                  <button type="button" className="nx-btn nx-btn-sm" onClick={() => setStep((s) => Math.min(SYNAPSE_STEPS.length - 1, s + 1))} disabled={step === SYNAPSE_STEPS.length - 1}>
                    Siguiente <ChevronRight size={15} />
                  </button>
                </div>
              </div>
              <p className="nx-secondary" style={{ margin: 0 }}>{SYNAPSE_STEPS[step].detail}</p>
            </div>
          )}
        </div>

        <div className="nx-panel">
          <h2 className="nx-panel-title" style={{ marginBottom: 12 }}>Comparación: química vs eléctrica</h2>
          <div className="nx-table-wrap">
            <table className="nx-table">
              <thead>
                <tr>
                  <th>Propiedad</th>
                  <th>Química</th>
                  <th>Eléctrica</th>
                </tr>
              </thead>
              <tbody>
                <tr><td>Mecanismo</td><td>Neurotransmisor</td><td>Paso directo de iones (conexinas)</td></tr>
                <tr><td>Hendidura</td><td>~20–40 nm</td><td>~3,5 nm</td></tr>
                <tr><td>Retardo sináptico</td><td>~0,3–5 ms</td><td>Prácticamente instantáneo</td></tr>
                <tr><td>Dirección</td><td>Habitualmente unidireccional</td><td>A menudo bidireccional</td></tr>
                <tr><td>Plasticidad</td><td>Alta (modulación, LTP/LTD)</td><td>Sincronización rápida de redes</td></tr>
              </tbody>
            </table>
          </div>

          <div className="nx-prose" style={{ marginTop: 14 }}>
            <h3>Etapas de la transmisión química</h3>
            <div className="nx-list">
              {SYNAPSE_STEPS.map((st, idx) => (
                <button
                  key={st.title}
                  type="button"
                  className={`nx-list-btn ${step === idx && mode === 'quimica' ? 'active' : ''}`}
                  onClick={() => { setMode('quimica'); setStep(idx); }}
                >
                  <span style={{ fontSize: '0.82rem' }}>{st.title}</span>
                </button>
              ))}
            </div>
          </div>
          <ReferenceList refIds={['openstax-12-3', 'nbk-539894']} />
        </div>
      </div>
    </div>
  );
}
