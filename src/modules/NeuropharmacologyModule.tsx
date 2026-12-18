import { useMemo, useState } from 'react';
import { CartesianGrid, Legend, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { DRUG_CLASSES } from '@/data/pharmacology';
import { ClinicalSafetyNote, ModelDocumentation, PageHeader, ReferenceList, SliderField } from '@/components/ui';
import { runHillDoseResponse } from '@/simulations/physiology';

export default function NeuropharmacologyModule() {
  const [selectedId, setSelectedId] = useState(DRUG_CLASSES[0]?.id ?? '');
  const [ec50Log, setEc50Log] = useState(0);
  const [eMax, setEMax] = useState(100);
  const [hill, setHill] = useState(1);
  const [antType, setAntType] = useState<'none' | 'competitive' | 'noncompetitive' | 'inverse'>('none');
  const [antConc, setAntConc] = useState(4);

  const curve = useMemo(
    () => runHillDoseResponse({ ec50Log, eMax, hillSlope: hill, antagonistType: antType, antagonistConc: antConc }),
    [ec50Log, eMax, hill, antType, antConc],
  );
  const cls = DRUG_CLASSES.find((d) => d.id === selectedId) ?? DRUG_CLASSES[0];

  return (
    <div>
      <PageHeader
        kicker="Módulo XXVI · Farmacodinamia y farmacocinética"
        title="Neurofarmacología"
        subtitle="Doce clases terapéuticas neurológicas y psiquiátricas junto con un simulador conceptual de receptores, afinidad, eficacia y curvas concentración-respuesta (Hill / Schild)."
        moduleId="neuropharmacology"
        route="/neuropharmacology"
        modelCategory="C"
        evidence="modelo_educativo"
      />

      <ClinicalSafetyNote />

      <div className="nx-split-main" style={{ marginBottom: 20 }}>
        <div className="nx-panel">
          <h2 className="nx-panel-title" style={{ marginBottom: 10 }}>Curva concentración–respuesta (parámetros educativos)</h2>
          <div style={{ width: '100%', height: 260 }}>
            <ResponsiveContainer>
              <LineChart data={curve}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(156,169,188,0.14)" />
                <XAxis dataKey="logC" stroke="#9CA9BC" fontSize={11} label={{ value: 'log₁₀[C]', position: 'insideBottomRight', fill: '#9CA9BC', fontSize: 10 }} />
                <YAxis domain={[-50, 110]} stroke="#9CA9BC" fontSize={11} unit="%" />
                <Tooltip contentStyle={{ background: '#090F1E', border: '1px solid rgba(255,255,255,0.14)', borderRadius: 10 }} />
                <Legend />
                <Line type="monotone" dataKey="baseEffect" name="Agonista basal" stroke="#398BFF" dot={false} strokeWidth={2} isAnimationActive={false} />
                <Line type="monotone" dataKey="modifiedEffect" name="Efecto con modulador" stroke="#30D5FF" dot={false} strokeWidth={2.4} isAnimationActive={false} />
                <Line type="monotone" dataKey="occupancy" name="Ocupación de receptor (%)" stroke="#905CFF" strokeDasharray="4 4" dot={false} strokeWidth={1.6} isAnimationActive={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <ModelDocumentation
            modelName="Ecuación de Hill / Clark–Ariëns"
            formula="E = E_max · [C]^n / ([C]^n + EC50^n) · Competitivo: EC50_app = EC50 · (1 + [B]/Ki)"
            assumptions={['Equilibrio reversible ligando-receptor sin receptores de reserva ni desensibilización.']}
            limitations={['Las respuestas clínicas reales dependen de BHE, metabolismo, afinidades múltiples y adaptación sináptica.']}
            refIds={['nbk-539894']}
          />
        </div>

        <div className="nx-panel">
          <h2 className="nx-panel-title" style={{ marginBottom: 10 }}>Parámetros del receptor</h2>
          <SliderField label="Potencia (log₁₀ EC50; menor = más potente)" value={ec50Log} min={-2} max={2} step={0.2} onChange={setEc50Log} />
          <SliderField label="Eficacia máxima (E_max; 50% = parcial)" value={eMax} min={20} max={100} step={5} unit="%" onChange={setEMax} />
          <SliderField label="Pendiente de Hill (n)" value={hill} min={0.5} max={2.5} step={0.1} onChange={setHill} />
          <div className="nx-field">
            <label className="nx-label" htmlFor="ant-type">Modulador / antagonista</label>
            <select id="ant-type" className="nx-select" value={antType} onChange={(e) => setAntType(e.target.value as typeof antType)}>
              <option value="none">Ninguno</option>
              <option value="competitive">Antagonista competitivo (desplaza EC50 →)</option>
              <option value="noncompetitive">Antagonista no competitivo (reduce E_max ↓)</option>
              <option value="inverse">Agonista inverso (actividad negativa conceptual)</option>
            </select>
          </div>
          {antType !== 'none' && (
            <SliderField label="Razón [B]/Ki del antagonista" value={antConc} min={0} max={10} step={0.5} onChange={setAntConc} />
          )}
        </div>
      </div>

      <div className="nx-split-side">
        <div className="nx-panel">
          <h2 className="nx-panel-title" style={{ marginBottom: 8 }}>Clases terapéuticas ({DRUG_CLASSES.length})</h2>
          <div className="nx-list">
            {DRUG_CLASSES.map((d) => (
              <button key={d.id} type="button" className={`nx-list-btn ${d.id === selectedId ? 'active' : ''}`} onClick={() => setSelectedId(d.id)}>
                <span style={{ fontSize: '0.84rem' }}>{d.name}</span>
              </button>
            ))}
          </div>
        </div>
        {cls && (
          <div className="nx-panel nx-prose">
            <h2 className="nx-panel-title" style={{ fontSize: '1.3rem' }}>{cls.name}</h2>
            <p><strong>Ejemplos representativos (sin dosis):</strong> {cls.examples.join(', ')}</p>
            <h3>Mecanismo de acción</h3><p>{cls.mechanism}</p>
            <h3>Dianas (receptores / transportadores / canales)</h3><p>{cls.targets.join(' · ')}</p>
            <h3>Efectos sobre la señalización</h3><p>{cls.signalingEffects}</p>
            <h3>Farmacocinética vs. farmacodinamia</h3>
            <p><strong>FC:</strong> {cls.pharmacokinetics}</p>
            <p><strong>FD:</strong> {cls.pharmacodynamics}</p>
            <h3>Reacciones adversas frecuentes</h3><ul>{cls.adverseReactions.map((a) => <li key={a}>{a}</li>)}</ul>
            <h3>Interacciones relevantes</h3><p>{cls.interactions.join(' · ')}</p>
            <h3>Principios de seguridad</h3><p>{cls.safetyPrinciples}</p>
            <ReferenceList refIds={cls.refIds} />
          </div>
        )}
      </div>
    </div>
  );
}
