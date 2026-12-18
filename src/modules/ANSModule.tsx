import { useState } from 'react';
import { DisclaimerBanner, PageHeader, ReferenceList, SliderField } from '@/components/ui';

interface OrganEffect {
  organ: string;
  symp: string;
  para: string;
  recSymp: string;
  recPara: string;
  metric: (balance: number) => string; // -100 para .. +100 symp
}

const ORGANS: OrganEffect[] = [
  { organ: 'Corazón (nodo SA/AV)', symp: '↑ Frecuencia y contractilidad', para: '↓ Frecuencia cardíaca', recSymp: 'β1', recPara: 'M2', metric: (b) => `~${Math.round(72 + b * 0.42)} lpm` },
  { organ: 'Pupilas', symp: 'Midriasis (dilatación)', para: 'Miosis (constricción)', recSymp: 'α1 (radial)', recPara: 'M3 (esfínter)', metric: (b) => `${(4 + b * 0.025).toFixed(1)} mm` },
  { organ: 'Pulmones (bronquiolos)', symp: 'Broncodilatación', para: 'Broncoconstricción y secreción', recSymp: 'β2', recPara: 'M3', metric: (b) => (b > 25 ? 'Dilatados' : b < -25 ? 'Constreñidos' : 'Calibre basal') },
  { organ: 'Vasos sanguíneos', symp: 'Vasoconstricción cutánea/esplácnica; vasodilatación muscular', para: 'Efecto sistémico limitado (local endotelial)', recSymp: 'α1 / β2', recPara: 'M3 (NO)', metric: (b) => (b > 25 ? '↑ RVP' : b < -25 ? '↓ RVP' : 'Tono basal') },
  { organ: 'Estómago e intestino', symp: '↓ Motilidad y secreción; cierre esfínteres', para: '↑ Peristalsis y secreciones; relajación esfínteres', recSymp: 'α2 / β2', recPara: 'M3', metric: (b) => (b > 25 ? 'Motilidad reducida' : b < -25 ? 'Digestión activa' : 'Actividad basal') },
  { organ: 'Vejiga urinaria', symp: 'Relaja detrusor, contrae esfínter interno', para: 'Contrae detrusor, relaja esfínter interno', recSymp: 'β3 / α1', recPara: 'M3', metric: (b) => (b > 25 ? 'Retención' : b < -25 ? 'Micción facilitada' : 'Equilibrio') },
  { organ: 'Glándulas salivales y sudoríparas', symp: 'Saliva escasa viscosa; ↑ sudoración', para: 'Saliva abundante acuosa', recSymp: 'α1 / M3 (sudor)', recPara: 'M3', metric: (b) => (b > 25 ? 'Sudoración ↑' : b < -25 ? 'Salivación ↑' : 'Basal') },
  { organ: 'Termorregulación', symp: 'Sudoración colinérgica y vasomoción cutánea', para: 'Participación mínima directa', recSymp: 'M3 / α1', recPara: '—', metric: (b) => (b > 40 ? 'Disipación/alerta' : 'Homeostasis') },
];

export default function ANSModule() {
  const [balance, setBalance] = useState(0); // -100 parasimpático .. +100 simpático
  const stateLabel = balance > 30 ? 'Predominio simpático (respuesta de alerta)' : balance < -30 ? 'Predominio parasimpático (reposo y digestión)' : 'Balance autonómico basal';

  return (
    <div>
      <PageHeader
        kicker="Módulo VI · Regulación visceral"
        title="Sistema nervioso autónomo"
        subtitle="Divisiones simpática, parasimpática y entérica, receptores adrenérgicos y colinérgicos, y simulador conceptual de balance sobre ocho órganos diana."
        moduleId="ans"
        route="/ans"
        modelCategory="C"
        evidence="modelo_educativo"
      />

      <DisclaimerBanner>
        <strong>Simplificación del modelo:</strong> En la fisiología real, las ramas simpática y
        parasimpática no actúan siempre como un único control lineal opuesto; coactivan de forma
        selectiva según el órgano, el reflejo (p. ej. barorreflejo) y el contexto.
      </DisclaimerBanner>

      <div className="nx-panel" style={{ marginBottom: 18 }}>
        <div className="nx-panel-header">
          <div>
            <h2 className="nx-panel-title">{stateLabel}</h2>
            <div className="nx-muted" style={{ fontSize: '0.8rem' }}>Valores estimativos estrictamente educativos (sin validez clínica individual).</div>
          </div>
          <div className="nx-actions">
            <button type="button" className="nx-btn nx-btn-sm" onClick={() => setBalance(-75)}>Reposo y digestión</button>
            <button type="button" className="nx-btn nx-btn-sm" onClick={() => setBalance(0)}>Basal</button>
            <button type="button" className="nx-btn nx-btn-sm" onClick={() => setBalance(80)}>Estrés / alerta</button>
          </div>
        </div>
        <SliderField label="Balance parasimpático (−) ↔ simpático (+)" value={balance} min={-100} max={100} step={5} onChange={setBalance} />
      </div>

      <div className="nx-grid nx-grid-4" style={{ marginBottom: 18 }}>
        {ORGANS.map((o) => (
          <div key={o.organ} className="nx-panel nx-panel-tight">
            <div style={{ fontWeight: 650, fontSize: '0.9rem' }}>{o.organ}</div>
            <div className="nx-mono" style={{ fontSize: '1.15rem', fontWeight: 700, color: balance > 25 ? '#fbbf24' : balance < -25 ? '#30D5FF' : 'var(--text-primary)', margin: '6px 0' }}>
              {o.metric(balance)}
            </div>
            <div style={{ fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
              <strong>S ({o.recSymp}):</strong> {o.symp}
            </div>
            <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)', marginTop: 3 }}>
              <strong>P ({o.recPara}):</strong> {o.para}
            </div>
          </div>
        ))}
      </div>

      <div className="nx-grid nx-grid-3">
        <div className="nx-panel nx-prose">
          <h2 className="nx-panel-title">División simpática (toracolumbar)</h2>
          <p>Origen preganglionar en asta lateral <strong>T1–L2</strong>. Axones preganglionares cortos (ACh) hacia ganglios paravertebrales o prevertebrales; posganglionares largos (noradrenalina, salvo glándulas sudoríparas que usan ACh).</p>
        </div>
        <div className="nx-panel nx-prose">
          <h2 className="nx-panel-title">División parasimpática (craneosacra)</h2>
          <p>Origen en núcleos de pares craneales <strong>III, VII, IX y X</strong> y segmentos sacros <strong>S2–S4</strong>. Axones preganglionares largos (ACh) hasta ganglios cercanos al órgano diana; posganglionares cortos (ACh sobre receptores muscarínicos).</p>
        </div>
        <div className="nx-panel nx-prose">
          <h2 className="nx-panel-title">Sistema nervioso entérico</h2>
          <p>Red neuronal intrínseca del tubo digestivo organizada en el <strong>plexo mientérico (Auerbach)</strong> (motilidad) y el <strong>plexo submucoso (Meissner)</strong> (secreción y flujo). Opera reflejos locales modulados por el SNA y el eje intestino-cerebro.</p>
        </div>
      </div>
      <div className="nx-panel" style={{ marginTop: 18 }}>
        <ReferenceList refIds={['openstax-15-1', 'nbk-539894']} />
      </div>
    </div>
  );
}
