import { useState } from 'react';
import { PageHeader, ReferenceList, SliderField } from '@/components/ui';

const MOTOR_STEPS = [
  { name: 'Corteza premotora y AMS', role: 'Planificación, secuenciación y preparación del movimiento.' },
  { name: 'Ganglios basales', role: 'Selección de programas motores y supresión de movimientos no deseados (vías directa/indirecta).' },
  { name: 'Cerebelo', role: 'Coordinación temporal, precisión y corrección de errores en tiempo real.' },
  { name: 'Corteza motora primaria (M1)', role: 'Ejecución voluntaria somatotópica (neurona motora superior).' },
  { name: 'Médula espinal (asta anterior)', role: 'Integración de reflejos y vía final común (motoneurona α).' },
  { name: 'Unión neuromuscular', role: 'Liberación de acetilcolina sobre receptores nicotínicos del músculo esquelético.' },
];

export default function MotorModule() {
  const [stretch, setStretch] = useState(30);
  const [golgi, setGolgi] = useState(20);
  const [activeStep, setActiveStep] = useState(0);

  const agonistDrive = Math.max(0, Math.min(100, Math.round(stretch * 0.95 - golgi * 0.45)));
  const antagonistDrive = Math.max(0, Math.min(100, Math.round(25 - stretch * 0.35 + golgi * 0.4)));
  const elbowAngle = 155 - agonistDrive * 0.9;

  return (
    <div>
      <PageHeader
        kicker="Módulo XV · Control motor"
        title="Movimiento y control motor"
        subtitle="Jerarquía motora desde planificación cortical hasta la unión neuromuscular, huso muscular, órgano tendinoso de Golgi, reflejo miotático y comparación NMS vs NMI."
        moduleId="motor"
        route="/motor"
        modelCategory="C"
        evidence="consolidada"
      />

      <div className="nx-split-main">
        <div className="nx-grid">
          <div className="nx-panel">
            <h2 className="nx-panel-title" style={{ marginBottom: 10 }}>Simulador conceptual: reflejo miotático e inhibición autogénica</h2>
            <div className="nx-grid nx-grid-2" style={{ alignItems: 'center' }}>
              <div>
                <SliderField label="Estiramiento del huso muscular (Ia)" value={stretch} min={0} max={100} unit="%" onChange={setStretch} />
                <SliderField label="Tensión en órgano de Golgi (Ib)" value={golgi} min={0} max={100} unit="%" onChange={setGolgi} />
                <div className="nx-grid nx-grid-2" style={{ marginTop: 10 }}>
                  <div className="nx-panel nx-panel-tight">
                    <div className="nx-stat-value nx-mono" style={{ fontSize: '1.3rem', color: '#30D5FF' }}>{agonistDrive}%</div>
                    <div className="nx-stat-label">Agonista (flexor)</div>
                  </div>
                  <div className="nx-panel nx-panel-tight">
                    <div className="nx-stat-value nx-mono" style={{ fontSize: '1.3rem', color: '#905CFF' }}>{antagonistDrive}%</div>
                    <div className="nx-stat-label">Antagonista (extensor)</div>
                  </div>
                </div>
              </div>
              <svg viewBox="0 0 240 160" style={{ width: '100%' }} role="img" aria-label="Modelo conceptual de flexión del brazo">
                <line x1="60" y1="30" x2="110" y2="105" stroke="#9CA9BC" strokeWidth="14" strokeLinecap="round" />
                <line
                  x1="110"
                  y1="105"
                  x2={110 + Math.cos(((180 - elbowAngle) * Math.PI) / 180) * 85}
                  y2={105 - Math.sin(((180 - elbowAngle) * Math.PI) / 180) * 85}
                  stroke="#398BFF"
                  strokeWidth="12"
                  strokeLinecap="round"
                />
                <circle cx="110" cy="105" r="7" fill="#30D5FF" />
                <text x="12" y="148" fill="#9CA9BC" fontSize="10">Ángulo conceptual: {Math.round(elbowAngle)}°</text>
              </svg>
            </div>
          </div>

          <div className="nx-panel">
            <h2 className="nx-panel-title" style={{ marginBottom: 10 }}>Neurona motora superior (NMS) vs. inferior (NMI)</h2>
            <div className="nx-table-wrap">
              <table className="nx-table">
                <thead>
                  <tr><th>Hallazgo</th><th>Lesión NMS (corteza / tracto)</th><th>Lesión NMI (asta anterior / nervio)</th></tr>
                </thead>
                <tbody>
                  <tr><td>Tono muscular</td><td>Aumentado (espasticidad)</td><td>Disminuido (flacidez)</td></tr>
                  <tr><td>Reflejos (ROT)</td><td>Hiperreflexia / clonus</td><td>Hiporreflexia o arreflexia</td></tr>
                  <tr><td>Atrofia</td><td>Leve (por desuso)</td><td>Marcada y precoz</td></tr>
                  <tr><td>Fasciculaciones</td><td>Ausentes</td><td>Pueden estar presentes</td></tr>
                  <tr><td>Reflejo plantar</td><td>Extensor (signo de Babinski)</td><td>Flexor o ausente</td></tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="nx-panel">
          <h2 className="nx-panel-title" style={{ marginBottom: 10 }}>Cadena del control motor</h2>
          <div className="nx-list">
            {MOTOR_STEPS.map((st, i) => (
              <button key={st.name} type="button" className={`nx-list-btn ${activeStep === i ? 'active' : ''}`} onClick={() => setActiveStep(i)}>
                <span>{i + 1}. {st.name}</span>
              </button>
            ))}
          </div>
          <div className="nx-notice nx-notice-info" style={{ marginTop: 14, marginBottom: 0 }}>
            <div>
              <strong>{MOTOR_STEPS[activeStep].name}:</strong> {MOTOR_STEPS[activeStep].role}
            </div>
          </div>
          <ReferenceList refIds={['nbk-538496', 'nbk-544267', 'nbk-556151']} />
        </div>
      </div>
    </div>
  );
}
