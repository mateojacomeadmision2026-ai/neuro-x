import { useMemo, useState } from 'react';
import {
  Area,
  AreaChart,
  CartesianGrid,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { DisclaimerBanner, ModelDocumentation, PageHeader, SliderField } from '@/components/ui';
import { runMonroKellie } from '@/simulations/physiology';

const CSF_STATIONS = [
  '1. Plexos coroideos (producción principal, ~400–500 mL/día)',
  '2. Ventrículos laterales (derecho e izquierdo)',
  '3. Agujeros interventriculares (de Monro)',
  '4. Tercer ventrículo (diencéfalo)',
  '5. Acueducto cerebral (de Silvio, mesencéfalo)',
  '6. Cuarto ventrículo (entre puente/bulbo y cerebelo)',
  '7. Agujeros de Luschka (laterales) y Magendie (mediano)',
  '8. Espacio subaracnoideo y cisternas basales',
  '9. Granulaciones aracnoideas → senos venosos durales (y drenaje linfático meníngeo en estudio)',
];

export default function CSFModule() {
  const [parenchyma, setParenchyma] = useState(1400);
  const [blood, setBlood] = useState(150);
  const [csf, setCsf] = useState(150);
  const [mass, setMass] = useState(0);
  const [station, setStation] = useState(0);

  const mk = useMemo(
    () => runMonroKellie({ parenchymaMl: parenchyma, bloodMl: blood, csfMl: csf, massMl: mass }),
    [parenchyma, blood, csf, mass],
  );

  return (
    <div>
      <PageHeader
        kicker="Módulo XVII · Compartimentos craneales"
        title="Líquido cefalorraquídeo y Monro-Kellie"
        subtitle="Circulación ventricular, meninges, barrera hematoencefálica, hidrocefalia y curva conceptual volumen-presión intracraneal."
        moduleId="csf"
        route="/csf"
        modelCategory="C"
        evidence="modelo_educativo"
      />

      <DisclaimerBanner tone="warning">
        La curva volumen-presión es una aproximación exponencial didáctica (doctrina de Monro-Kellie /
        Langfitt). No debe utilizarse para estimar la presión intracraneal de un paciente real.
      </DisclaimerBanner>

      <div className="nx-split-main">
        <div className="nx-grid">
          <div className="nx-panel">
            <div className="nx-panel-header">
              <h2 className="nx-panel-title">Relación volumen–presión (PIC conceptual)</h2>
              <span className={`nx-badge ${mk.icpMmHg < 15 ? 'nx-badge-success' : mk.icpMmHg < 22 ? 'nx-badge-warning' : 'nx-badge-danger'}`}>
                {mk.icpMmHg} mmHg · {mk.zone}
              </span>
            </div>
            <div style={{ width: '100%', height: 240 }}>
              <ResponsiveContainer>
                <AreaChart data={mk.curve}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(156,169,188,0.14)" />
                  <XAxis dataKey="addedMl" stroke="#9CA9BC" fontSize={11} unit=" mL" />
                  <YAxis stroke="#9CA9BC" fontSize={11} unit=" mmHg" />
                  <Tooltip contentStyle={{ background: '#090F1E', border: '1px solid rgba(255,255,255,0.14)', borderRadius: 10 }} />
                  <ReferenceLine y={20} stroke="#f87171" strokeDasharray="4 4" label={{ value: 'Umbral ref. 20 mmHg', fill: '#f87171', fontSize: 10 }} />
                  <ReferenceLine x={Math.max(0, mk.totalMl - 1700)} stroke="#30D5FF" strokeWidth={2} />
                  <Area type="monotone" dataKey="icp" name="PIC estimada" stroke="#398BFF" fill="rgba(57,139,255,0.22)" isAnimationActive={false} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
            <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginTop: 8 }}>
              Volumen intracraneal total simulado: <strong className="nx-mono">{mk.totalMl} mL</strong> (referencia rígida basal ≈ 1700 mL).
            </div>
          </div>

          <div className="nx-panel">
            <div className="nx-panel-header">
              <h2 className="nx-panel-title">Recorrido clásico del LCR</h2>
              <button type="button" className="nx-btn nx-btn-sm nx-btn-primary" onClick={() => setStation((s) => (s + 1) % CSF_STATIONS.length)}>
                Avanzar gota
              </button>
            </div>
            <div className="nx-list">
              {CSF_STATIONS.map((st, i) => (
                <button key={st} type="button" className={`nx-list-btn ${station === i ? 'active' : ''}`} onClick={() => setStation(i)}>
                  <span style={{ fontSize: '0.84rem' }}>{st}</span>
                </button>
              ))}
            </div>
          </div>

          <ModelDocumentation
            modelName="Doctrina de Monro-Kellie (curva exponencial)"
            formula="V_parénquima + V_sangre + V_LCR + V_masa = constante · PIC ≈ PIC_0 · e^(ΔV / k)"
            assumptions={[
              'Cráneo adulto rígido e inexpandible con volumen basal aproximado de 1700 mL (~80% parénquima, ~10% sangre, ~10% LCR).',
              'Un aumento en un compartimento debe compensarse reduciendo otro (LCR o sangre venosa) antes de que la PIC ascienda bruscamente.',
            ]}
            limitations={[
              'No aplica de igual modo a lactantes con fontanelas abiertas ni contempla la velocidad de instauración (lesiones lentas vs agudas).',
            ]}
            refIds={['openstax-13-3', 'nbk-560875']}
          />
        </div>

        <div className="nx-panel">
          <h2 className="nx-panel-title" style={{ marginBottom: 12 }}>Compartimentos intracraneales</h2>
          <SliderField label="Parénquima (edema ↑)" value={parenchyma} min={1300} max={1550} step={10} unit="mL" onChange={setParenchyma} />
          <SliderField label="Sangre cerebral" value={blood} min={80} max={240} step={5} unit="mL" onChange={setBlood} />
          <SliderField label="LCR (hidrocefalia ↑)" value={csf} min={60} max={280} step={5} unit="mL" onChange={setCsf} />
          <SliderField label="Lesión ocupante de espacio" value={mass} min={0} max={160} step={5} unit="mL" onChange={setMass} />
          <button type="button" className="nx-btn nx-btn-sm" onClick={() => { setParenchyma(1400); setBlood(150); setCsf(150); setMass(0); }}>
            Restablecer valores basales
          </button>

          <div className="nx-prose" style={{ marginTop: 16 }}>
            <h3>Barrera hematoencefálica (BHE)</h3>
            <p>Formada por células endoteliales capilares con uniones estrechas, membrana basal, pericitos y pies terminales de astrocitos. Protege al SNC restringiendo el paso libre de solutos hidrofílicos y macromoléculas.</p>
            <h3>Hidrocefalia</h3>
            <ul>
              <li><strong>No comunicante (obstructiva):</strong> bloqueo del flujo ventricular (p. ej. estenosis del acueducto de Silvio).</li>
              <li><strong>Comunicante:</strong> alteración en la reabsorción de LCR (p. ej. tras meningitis o hemorragia subaracnoidea).</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
