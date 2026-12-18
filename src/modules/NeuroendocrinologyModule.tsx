import { useMemo, useState } from 'react';
import { CartesianGrid, Legend, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { DisclaimerBanner, PageHeader, ReferenceList, SliderField } from '@/components/ui';
import { runEndocrineAxis } from '@/simulations/physiology';

const AXES = {
  hpa: { name: 'Eje HPA (adrenal)', h: 'CRH', p: 'ACTH', e: 'Cortisol', desc: 'Regula la respuesta al estrés, el metabolismo energético y el tono inmunitario.' },
  hpt: { name: 'Eje HPT (tiroideo)', h: 'TRH', p: 'TSH', e: 'T3 / T4', desc: 'Controla la tasa metabólica basal, la termogénesis y la maduración del SNC.' },
  hpg: { name: 'Eje HPG (gonadal)', h: 'GnRH', p: 'LH / FSH', e: 'Esteroides gonadales', desc: 'Coordina la función reproductiva y los caracteres sexuales secundarios.' },
};

export default function NeuroendocrinologyModule() {
  const [axis, setAxis] = useState<'hpa' | 'hpt' | 'hpg'>('hpa');
  const [drive, setDrive] = useState(1.0);
  const [feedback, setFeedback] = useState(1.0);
  const [exog, setExog] = useState(0);
  const [gland, setGland] = useState(1.0);

  const data = useMemo(
    () => runEndocrineAxis({ drive, feedbackGain: feedback, exogenousHormone: exog, glandSensitivity: gland }),
    [drive, feedback, exog, gland],
  );
  const cur = AXES[axis];

  return (
    <div>
      <PageHeader
        kicker="Módulo XVIII · Integración neuroendocrina"
        title="Neuroendocrinología"
        subtitle="Ejes hipotálamo-hipofisarios (HPA, HPT, HPG), hormonas adeno y neurohipofisarias, y simulador abstracto de retroalimentación negativa."
        moduleId="neuroendocrinology"
        route="/neuroendocrinology"
        modelCategory="C"
        evidence="modelo_educativo"
      />

      <DisclaimerBanner tone="warning">
        Simulación en unidades adimensionales relativas para comprender la lógica de retroalimentación
        negativa. No representa valores de laboratorio ni recomendaciones hormonales personalizadas.
      </DisclaimerBanner>

      <div className="nx-split-main">
        <div className="nx-panel">
          <div className="nx-chip-row" style={{ marginBottom: 14 }}>
            {(Object.keys(AXES) as ('hpa' | 'hpt' | 'hpg')[]).map((k) => (
              <button key={k} type="button" className={`nx-btn nx-btn-sm ${axis === k ? 'nx-btn-active' : ''}`} onClick={() => setAxis(k)}>
                {AXES[k].name}
              </button>
            ))}
          </div>
          <p className="nx-secondary" style={{ fontSize: '0.86rem', marginTop: 0 }}>{cur.desc}</p>
          <div style={{ width: '100%', height: 270 }}>
            <ResponsiveContainer>
              <LineChart data={data}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(156,169,188,0.14)" />
                <XAxis dataKey="step" stroke="#9CA9BC" fontSize={11} />
                <YAxis stroke="#9CA9BC" fontSize={11} />
                <Tooltip contentStyle={{ background: '#090F1E', border: '1px solid rgba(255,255,255,0.14)', borderRadius: 10 }} />
                <Legend />
                <Line type="monotone" dataKey="hypothalamic" name={`${cur.h} (hipotálamo)`} stroke="#30D5FF" dot={false} strokeWidth={2} isAnimationActive={false} />
                <Line type="monotone" dataKey="pituitary" name={`${cur.p} (hipófisis)`} stroke="#905CFF" dot={false} strokeWidth={2} isAnimationActive={false} />
                <Line type="monotone" dataKey="peripheral" name={`${cur.e} (periférica total)`} stroke="#fbbf24" dot={false} strokeWidth={2.2} isAnimationActive={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="nx-panel">
          <h2 className="nx-panel-title" style={{ marginBottom: 12 }}>Parámetros abstractos</h2>
          <SliderField label={`Impulso hipotalámico (${cur.h})`} value={drive} min={0.3} max={2.4} step={0.1} onChange={setDrive} />
          <SliderField label="Sensibilidad retroalimentación negativa" value={feedback} min={0.2} max={2.4} step={0.1} onChange={setFeedback} />
          <SliderField label="Respuesta de glándula periférica" value={gland} min={0.1} max={2.0} step={0.1} onChange={setGland} />
          <SliderField label="Hormona periférica exógena" value={exog} min={0} max={2.0} step={0.1} onChange={setExog} />
          <div className="nx-chip-row" style={{ marginTop: 8 }}>
            <button type="button" className="nx-btn nx-btn-sm" onClick={() => { setDrive(1); setFeedback(1); setGland(1); setExog(0); }}>Basal</button>
            <button type="button" className="nx-btn nx-btn-sm" onClick={() => { setDrive(1); setFeedback(1); setGland(1); setExog(1.5); }}>Supresión exógena</button>
            <button type="button" className="nx-btn nx-btn-sm" onClick={() => { setDrive(1); setFeedback(1); setGland(0.2); setExog(0); }}>Fallo periférico</button>
          </div>
        </div>
      </div>

      <div className="nx-grid nx-grid-3" style={{ marginTop: 18 }}>
        <div className="nx-panel nx-prose">
          <h3 style={{ marginTop: 0 }}>Otras hormonas hipofisarias</h3>
          <p><strong>GH (somatotropina):</strong> crecimiento tisular y metabolismo (vía IGF-1). <strong>Prolactina:</strong> lactancia, bajo inhibición tónica por dopamina tuberoinfundibular.</p>
        </div>
        <div className="nx-panel nx-prose">
          <h3 style={{ marginTop: 0 }}>Neurohipófisis</h3>
          <p>Libera <strong>oxitocina</strong> y <strong>vasopresina (ADH)</strong>, sintetizadas en los núcleos paraventricular y supraóptico del hipotálamo y transportadas por vía axonal.</p>
        </div>
        <div className="nx-panel nx-prose">
          <h3 style={{ marginTop: 0 }}>Homeostasis y melatonina</h3>
          <p>El hipotálamo integra termorregulación, sed (osmorreceptores) y balance energético; la glándula pineal secreta <strong>melatonina</strong> en oscuridad modulada por el NSQ.</p>
        </div>
      </div>
      <div className="nx-panel" style={{ marginTop: 18 }}>
        <ReferenceList refIds={['openstax-13-2', 'nbk-551680']} />
      </div>
    </div>
  );
}
