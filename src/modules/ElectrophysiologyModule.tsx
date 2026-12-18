import { useEffect, useMemo, useRef, useState } from 'react';
import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { GitCompare, Pause, Play, RotateCcw } from 'lucide-react';
import {
  DisclaimerBanner,
  ModelDocumentation,
  PageHeader,
  SliderField,
} from '@/components/ui';
import {
  estimateConductionVelocity,
  ghkPotential,
  nernstPotential,
  runFitzHughNagumo,
  runHodgkinHuxley,
  runSummation,
  type HHResult,
} from '@/simulations/electrophysiology';

type TabKey = 'hh' | 'nernst' | 'ghk' | 'fhn' | 'summation' | 'conduction';

export default function ElectrophysiologyModule() {
  const [tab, setTab] = useState<TabKey>('hh');

  // Hodgkin-Huxley
  const [stimAmp, setStimAmp] = useState(12);
  const [stimDur, setStimDur] = useState(18);
  const [pulseFreq, setPulseFreq] = useState(0);
  const [gNa, setGNa] = useState(120);
  const [gK, setGK] = useState(36);
  const [naOut, setNaOut] = useState(145);
  const [naIn, setNaIn] = useState(15);
  const [kOut, setKOut] = useState(4);
  const [kIn, setKIn] = useState(140);
  const [tempC, setTempC] = useState(6.3);
  const [playing, setPlaying] = useState(true);
  const [speed, setSpeed] = useState(1);
  const [cursorIdx, setCursorIdx] = useState(480);
  const [baselineTrace, setBaselineTrace] = useState<HHResult | null>(null);

  const eNa = useMemo(() => {
    const val = nernstPotential(1, naOut, naIn, 20);
    return Number.isFinite(val) ? Number(val.toFixed(1)) : 50;
  }, [naOut, naIn]);

  const eK = useMemo(() => {
    const val = nernstPotential(1, kOut, kIn, 20);
    return Number.isFinite(val) ? Number(val.toFixed(1)) : -77;
  }, [kOut, kIn]);

  const hh = useMemo(
    () =>
      runHodgkinHuxley({
        durationMs: 60,
        gNa,
        gK,
        gL: 0.3,
        eNa: eNa - 10, // referencia compatible con reposo ~ -65 mV
        eK: Math.max(-95, eK + 12),
        eL: -54.4,
        stimAmp,
        stimStartMs: 8,
        stimDurationMs: stimDur,
        pulseFreqHz: pulseFreq,
        tempC,
      }),
    [gNa, gK, eNa, eK, stimAmp, stimDur, pulseFreq, tempC],
  );

  // Animación de barrido progresivo
  const timerRef = useRef<number | null>(null);
  useEffect(() => {
    if (tab !== 'hh' || !playing) return;
    if (cursorIdx >= hh.points.length) {
      setCursorIdx(hh.points.length);
      return;
    }
    timerRef.current = window.setInterval(() => {
      setCursorIdx((c) => {
        if (c >= hh.points.length) return hh.points.length;
        return Math.min(hh.points.length, c + Math.round(14 * speed));
      });
    }, 35);
    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current);
    };
  }, [tab, playing, speed, hh.points.length, cursorIdx]);

  const chartData = useMemo(() => {
    const slice = hh.points.slice(0, cursorIdx);
    return slice.map((pt, idx) => ({
      ...pt,
      vBase: baselineTrace?.points[idx]?.v,
    }));
  }, [hh.points, cursorIdx, baselineTrace]);

  const resetHH = () => {
    setStimAmp(12);
    setStimDur(18);
    setPulseFreq(0);
    setGNa(120);
    setGK(36);
    setNaOut(145);
    setNaIn(15);
    setKOut(4);
    setKIn(140);
    setTempC(6.3);
    setCursorIdx(0);
    setPlaying(true);
  };

  // Nernst individual
  const [nValence, setNValence] = useState(1);
  const [nOut, setNOut] = useState(145);
  const [nIn, setNIn] = useState(12);
  const [nTemp, setNTemp] = useState(37);
  const nernstVal = nernstPotential(nValence, nOut, nIn, nTemp);

  // GHK
  const [pK, setPK] = useState(1.0);
  const [pNa, setPNa] = useState(0.04);
  const [pCl, setPCl] = useState(0.45);
  const [clOut, setClOut] = useState(120);
  const [clIn, setClIn] = useState(10);
  const ghkVal = ghkPotential({ pK, pNa, pCl, kOut, kIn, naOut, naIn, clOut, clIn, tempC: 37 });

  // FitzHugh-Nagumo
  const [fhnI, setFhnI] = useState(0.48);
  const [fhnTau, setFhnTau] = useState(12.5);
  const fhnData = useMemo(() => runFitzHughNagumo({ duration: 120, iExt: fhnI, tau: fhnTau }), [fhnI, fhnTau]);

  // Sumación espacial/temporal
  const [epspCount, setEpspCount] = useState(3);
  const [epspAmp, setEpspAmp] = useState(5);
  const [ipspCount, setIpspCount] = useState(1);
  const [ipspAmp, setIpspAmp] = useState(4);
  const [intervalMs, setIntervalMs] = useState(6);
  const [spatialInputs, setSpatialInputs] = useState(2);
  const sumRes = useMemo(
    () => runSummation({ epspCount, epspAmpMv: epspAmp, ipspCount, ipspAmpMv: ipspAmp, intervalMs, spatialInputs }),
    [epspCount, epspAmp, ipspCount, ipspAmp, intervalMs, spatialInputs],
  );

  // Conducción
  const [diam, setDiam] = useState(10);
  const [myel, setMyel] = useState(true);
  const [integrity, setIntegrity] = useState(100);
  const cond = estimateConductionVelocity(diam, myel, integrity / 100);

  return (
    <div>
      <PageHeader
        kicker="Módulo IX · Laboratorio cuantitativo"
        title="Electrofisiología avanzada"
        subtitle="Ecuaciones de Nernst y Goldman-Hodgkin-Katz, integración Runge-Kutta de Hodgkin-Huxley (1952), FitzHugh-Nagumo, sumación postsináptica y velocidad de conducción."
        moduleId="electrophysiology"
        route="/electrophysiology"
        modelCategory="C"
        evidence="modelo_educativo"
      />

      <DisclaimerBanner>
        Todas las curvas se calculan en tiempo real mediante integración numérica (no son trazados
        dibujados manualmente). Consulta la documentación desplegable de cada modelo para revisar sus
        supuestos experimentales y límites de validez.
      </DisclaimerBanner>

      <div className="nx-tabs" role="tablist" aria-label="Simuladores de electrofisiología">
        {[
          ['hh', 'Hodgkin-Huxley'],
          ['nernst', 'Ecuación de Nernst'],
          ['ghk', 'Goldman-Hodgkin-Katz'],
          ['fhn', 'FitzHugh-Nagumo'],
          ['summation', 'Sumación PEPS/PIPS'],
          ['conduction', 'Conducción saltatoria'],
        ].map(([k, lbl]) => (
          <button
            key={k}
            type="button"
            role="tab"
            aria-selected={tab === k}
            className={`nx-tab ${tab === k ? 'active' : ''}`}
            onClick={() => setTab(k as TabKey)}
          >
            {lbl}
          </button>
        ))}
      </div>

      {tab === 'hh' && (
        <div className="nx-split-main">
          <div className="nx-grid">
            <div className="nx-panel">
              <div className="nx-panel-header">
                <h2 className="nx-panel-title">Potencial de membrana V(t) [mV]</h2>
                <div className="nx-actions">
                  <button
                    type="button"
                    className="nx-btn nx-btn-sm"
                    onClick={() => {
                      if (cursorIdx >= hh.points.length) setCursorIdx(0);
                      setPlaying((p) => !p);
                    }}
                  >
                    {playing && cursorIdx < hh.points.length ? <Pause size={14} /> : <Play size={14} />}
                    {playing && cursorIdx < hh.points.length ? 'Pausar' : 'Reproducir'}
                  </button>
                  <button
                    type="button"
                    className={`nx-btn nx-btn-sm ${baselineTrace ? 'nx-btn-active' : ''}`}
                    onClick={() => setBaselineTrace((b) => (b ? null : hh))}
                  >
                    <GitCompare size={14} /> {baselineTrace ? 'Quitar referencia' : 'Fijar comparación'}
                  </button>
                  <button type="button" className="nx-btn nx-btn-sm" onClick={resetHH}>
                    <RotateCcw size={14} /> Reiniciar
                  </button>
                </div>
              </div>

              <div className="nx-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(125px, 1fr))', marginBottom: 14 }}>
                <div className="nx-panel nx-panel-tight">
                  <div className="nx-stat-value nx-mono" style={{ fontSize: '1.32rem' }}>{hh.spikeCount}</div>
                  <div className="nx-stat-label">Potenciales de acción</div>
                </div>
                <div className="nx-panel nx-panel-tight">
                  <div className="nx-stat-value nx-mono" style={{ fontSize: '1.32rem' }}>
                    {hh.restingMv}<span style={{ fontSize: '0.78rem', fontWeight: 500, color: 'var(--text-secondary)', marginLeft: 3 }}>mV</span>
                  </div>
                  <div className="nx-stat-label">Reposo estimado</div>
                </div>
                <div className="nx-panel nx-panel-tight">
                  <div className="nx-stat-value nx-mono" style={{ fontSize: '1.32rem' }}>
                    {hh.peakMv}<span style={{ fontSize: '0.78rem', fontWeight: 500, color: 'var(--text-secondary)', marginLeft: 3 }}>mV</span>
                  </div>
                  <div className="nx-stat-label">Pico máximo</div>
                </div>
                <div className="nx-panel nx-panel-tight">
                  <div className="nx-stat-value nx-mono" style={{ fontSize: '1.32rem' }}>
                    {hh.minMv}<span style={{ fontSize: '0.78rem', fontWeight: 500, color: 'var(--text-secondary)', marginLeft: 3 }}>mV</span>
                  </div>
                  <div className="nx-stat-label">Hiperpolarización</div>
                </div>
              </div>

              <div style={{ width: '100%', height: 280 }}>
                <ResponsiveContainer>
                  <LineChart data={chartData} margin={{ top: 8, right: 16, left: 0, bottom: 4 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(156,169,188,0.16)" />
                    <XAxis dataKey="t" stroke="#9CA9BC" fontSize={11} unit=" ms" />
                    <YAxis domain={[-100, 60]} stroke="#9CA9BC" fontSize={11} unit=" mV" />
                    <Tooltip
                      contentStyle={{ background: '#090F1E', border: '1px solid rgba(255,255,255,0.14)', borderRadius: 10 }}
                    />
                    <ReferenceLine y={-55} stroke="#fbbf24" strokeDasharray="4 4" label={{ value: 'Umbral ref.', fill: '#fbbf24', fontSize: 10 }} />
                    <ReferenceLine y={0} stroke="rgba(255,255,255,0.22)" />
                    {baselineTrace && (
                      <Line type="monotone" dataKey="vBase" name="Referencia (mV)" stroke="#9CA9BC" strokeDasharray="5 5" dot={false} strokeWidth={1.6} isAnimationActive={false} />
                    )}
                    <Line type="monotone" dataKey="v" name="Voltaje V (mV)" stroke="#30D5FF" dot={false} strokeWidth={2.3} isAnimationActive={false} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="nx-panel">
              <h2 className="nx-panel-title" style={{ marginBottom: 10 }}>
                Variables de compuerta (m, h, n)
              </h2>
              <div style={{ width: '100%', height: 190 }}>
                <ResponsiveContainer>
                  <LineChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(156,169,188,0.14)" />
                    <XAxis dataKey="t" stroke="#9CA9BC" fontSize={11} />
                    <YAxis domain={[0, 1]} stroke="#9CA9BC" fontSize={11} />
                    <Tooltip contentStyle={{ background: '#090F1E', border: '1px solid rgba(255,255,255,0.14)', borderRadius: 10 }} />
                    <Legend wrapperStyle={{ fontSize: 12 }} />
                    <Line type="monotone" dataKey="m" name="m (activación Na⁺)" stroke="#398BFF" dot={false} strokeWidth={1.8} isAnimationActive={false} />
                    <Line type="monotone" dataKey="h" name="h (inactivación Na⁺)" stroke="#f87171" dot={false} strokeWidth={1.8} isAnimationActive={false} />
                    <Line type="monotone" dataKey="n" name="n (activación K⁺)" stroke="#2dd4bf" dot={false} strokeWidth={1.8} isAnimationActive={false} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            <ModelDocumentation
              modelName="Hodgkin-Huxley (1952) — RK4"
              formula="Cm · dV/dt = I_ext − gNa·m³·h·(V − ENa) − gK·n⁴·(V − EK) − gL·(V − EL)"
              assumptions={[
                'Parámetros cinéticos originales derivados del axón gigante de calamar (Loligo) a 6,3 °C, desplazados a un reposo aproximado de −65 mV.',
                'Membrana isopotencial (sin geometría espacial) con tres conductancias macroscópicas independientes.',
                'Integración numérica Runge-Kutta de orden 4 con paso fijo dt = 0,025 ms y factor térmico Q10 = 3 acotado.',
              ]}
              limitations={[
                'Las neuronas corticales humanas poseen decenas de subtipos de canales (Ca²⁺, Na⁺ persistente, HCN, K⁺ tipo A/M) ausentes en este modelo clásico.',
                'Los potenciales ENa y EK se ajustan en un rango educativo seguro para mantener estabilidad numérica.',
              ]}
              refIds={['pmid-12991237', 'nbk-546639', 'openstax-12-3']}
            />
          </div>

          <div className="nx-panel">
            <h2 className="nx-panel-title" style={{ marginBottom: 14 }}>Parámetros del experimento</h2>
            <SliderField label="Intensidad de estímulo (I_ext)" value={stimAmp} min={-15} max={45} step={1} unit="µA/cm²" onChange={(v) => { setStimAmp(v); setCursorIdx(hh.points.length); }} />
            <SliderField label="Duración del pulso" value={stimDur} min={1} max={45} step={1} unit="ms" onChange={(v) => { setStimDur(v); setCursorIdx(hh.points.length); }} />
            <SliderField label="Frecuencia de tren (0 = único)" value={pulseFreq} min={0} max={120} step={5} unit="Hz" onChange={(v) => { setPulseFreq(v); setCursorIdx(hh.points.length); }} />
            <SliderField label="Conductancia ḡ_Na" value={gNa} min={0} max={200} step={5} unit="mS/cm²" onChange={(v) => { setGNa(v); setCursorIdx(hh.points.length); }} />
            <SliderField label="Conductancia ḡ_K" value={gK} min={5} max={80} step={1} unit="mS/cm²" onChange={(v) => { setGK(v); setCursorIdx(hh.points.length); }} />
            <SliderField label="Temperatura cinética (Q10)" value={tempC} min={4} max={20} step={0.5} unit="°C" onChange={(v) => { setTempC(v); setCursorIdx(hh.points.length); }} />
            <SliderField label="Velocidad de barrido" value={speed} min={0.25} max={3} step={0.25} unit="×" onChange={setSpeed} />

            <hr style={{ border: 0, borderTop: '1px solid var(--border-subtle)', margin: '14px 0' }} />
            <div style={{ fontSize: '0.8rem', fontWeight: 600, marginBottom: 8 }}>Concentraciones iónicas educativas</div>
            <SliderField label="[Na⁺] extracelular" value={naOut} min={80} max={180} unit="mM" onChange={(v) => { setNaOut(v); setCursorIdx(hh.points.length); }} />
            <SliderField label="[Na⁺] intracelular" value={naIn} min={5} max={40} unit="mM" onChange={(v) => { setNaIn(v); setCursorIdx(hh.points.length); }} />
            <SliderField label="[K⁺] extracelular" value={kOut} min={2} max={15} step={0.5} unit="mM" onChange={(v) => { setKOut(v); setCursorIdx(hh.points.length); }} />
            <SliderField label="[K⁺] intracelular" value={kIn} min={90} max={170} unit="mM" onChange={(v) => { setKIn(v); setCursorIdx(hh.points.length); }} />

            <div className="nx-notice" style={{ marginTop: 12, marginBottom: 0 }}>
              <div>
                <strong>Interpretación:</strong>{' '}
                {gNa < 35
                  ? 'Bloqueo marcado de canales de Na⁺ (analogía conceptual con tetrodotoxina/anestésicos locales): se impide el disparo regenerativo.'
                  : hh.spikeCount === 0 && stimAmp > 0
                    ? 'Estímulo subumbral: la corriente entrante de Na⁺ no supera la fuga ni la activación de K⁺.'
                    : hh.spikeCount >= 2
                      ? 'Descarga repetitiva: el estímulo sostenido o periódico vuelve a superar el umbral tras cada período refractario.'
                      : hh.spikeCount === 1
                        ? 'Potencial de acción único con despolarización rápida (Na⁺), repolarización (inactivación de h + salida de K⁺) e hiperpolarización postpotencial.'
                        : 'Estímulo hiperpolarizante o nulo: la membrana se aleja del umbral.'}
              </div>
            </div>
          </div>
        </div>
      )}

      {tab === 'nernst' && (
        <div className="nx-grid nx-grid-2">
          <div className="nx-panel">
            <h2 className="nx-panel-title" style={{ marginBottom: 12 }}>Calculadora de potencial de equilibrio (Nernst)</h2>
            <div className="nx-chip-row" style={{ marginBottom: 14 }}>
              <button type="button" className="nx-btn nx-btn-sm" onClick={() => { setNValence(1); setNOut(145); setNIn(12); }}>Na⁺ típico</button>
              <button type="button" className="nx-btn nx-btn-sm" onClick={() => { setNValence(1); setNOut(4); setNIn(140); }}>K⁺ típico</button>
              <button type="button" className="nx-btn nx-btn-sm" onClick={() => { setNValence(-1); setNOut(120); setNIn(10); }}>Cl⁻ típico</button>
              <button type="button" className="nx-btn nx-btn-sm" onClick={() => { setNValence(2); setNOut(2); setNIn(0.0001); }}>Ca²⁺ típico</button>
            </div>
            <SliderField label="Valencia iónica (z)" value={nValence} min={-2} max={2} step={1} onChange={(v) => setNValence(v === 0 ? 1 : v)} />
            <SliderField label="Concentración extracelular" value={nOut} min={0.5} max={200} step={0.5} unit="mM" onChange={setNOut} />
            <SliderField label="Concentración intracelular" value={nIn} min={0.0001} max={180} step={nIn < 1 ? 0.05 : 1} unit="mM" onChange={setNIn} />
            <SliderField label="Temperatura" value={nTemp} min={5} max={42} step={0.5} unit="°C" onChange={setNTemp} />
          </div>
          <div className="nx-panel">
            <div className="nx-stat-label">Potencial de equilibrio calculado</div>
            <div className="nx-stat-value nx-mono" style={{ fontSize: '2.8rem', color: 'var(--accent-cyan)', margin: '8px 0 14px' }}>
              {Number.isFinite(nernstVal) ? `${nernstVal.toFixed(1)} mV` : '—'}
            </div>
            <div className="nx-formula">E_ion = (R · T) / (z · F) · ln([ion]_ext / [ion]_int)</div>
            <p className="nx-secondary" style={{ marginTop: 14, fontSize: '0.88rem' }}>
              Es el voltaje eléctrico que equilibra exactamente el gradiente químico de un único ion si
              la membrana fuera selectivamente permeable solo a ese ion.
            </p>
          </div>
        </div>
      )}

      {tab === 'ghk' && (
        <div className="nx-grid nx-grid-2">
          <div className="nx-panel">
            <h2 className="nx-panel-title" style={{ marginBottom: 12 }}>Permeabilidades relativas (GHK, 37 °C)</h2>
            <SliderField label="Permeabilidad P_K" value={pK} min={0.01} max={3} step={0.02} onChange={setPK} />
            <SliderField label="Permeabilidad P_Na" value={pNa} min={0.0} max={20} step={0.02} onChange={setPNa} />
            <SliderField label="Permeabilidad P_Cl" value={pCl} min={0.0} max={3} step={0.05} onChange={setPCl} />
            <SliderField label="[Cl⁻] extracelular" value={clOut} min={60} max={150} unit="mM" onChange={setClOut} />
            <SliderField label="[Cl⁻] intracelular" value={clIn} min={4} max={40} unit="mM" onChange={setClIn} />
            <div className="nx-chip-row" style={{ marginTop: 8 }}>
              <button type="button" className="nx-btn nx-btn-sm" onClick={() => { setPK(1); setPNa(0.04); setPCl(0.45); }}>Reposo</button>
              <button type="button" className="nx-btn nx-btn-sm" onClick={() => { setPK(1); setPNa(18); setPCl(0.45); }}>Pico PA (Na⁺↑)</button>
              <button type="button" className="nx-btn nx-btn-sm" onClick={() => { setPK(2.6); setPNa(0.02); setPCl(0.45); }}>Hiperpolarización (K⁺↑)</button>
            </div>
          </div>
          <div className="nx-panel">
            <div className="nx-stat-label">Potencial de membrana en estado estacionario</div>
            <div className="nx-stat-value nx-mono" style={{ fontSize: '2.8rem', color: 'var(--accent-blue)', margin: '8px 0 14px' }}>
              {Number.isFinite(ghkVal) ? `${ghkVal.toFixed(1)} mV` : '—'}
            </div>
            <div className="nx-formula">Vm = (RT/F) · ln((PK[K]e + PNa[Na]e + PCl[Cl]i) / (PK[K]i + PNa[Na]i + PCl[Cl]e))</div>
            <p className="nx-secondary" style={{ marginTop: 14, fontSize: '0.88rem' }}>
              Observa que el potencial se acerca al equilibrio del ion con mayor permeabilidad relativa.
              Usa las concentraciones de Na⁺ y K⁺ definidas en la pestaña Hodgkin-Huxley.
            </p>
          </div>
        </div>
      )}

      {tab === 'fhn' && (
        <div className="nx-split-main">
          <div className="nx-panel">
            <h2 className="nx-panel-title" style={{ marginBottom: 10 }}>Modelo reducido FitzHugh-Nagumo</h2>
            <div style={{ width: '100%', height: 290 }}>
              <ResponsiveContainer>
                <LineChart data={fhnData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(156,169,188,0.14)" />
                  <XAxis dataKey="t" stroke="#9CA9BC" fontSize={11} />
                  <YAxis domain={[-2.5, 2.5]} stroke="#9CA9BC" fontSize={11} />
                  <Tooltip contentStyle={{ background: '#090F1E', border: '1px solid rgba(255,255,255,0.14)', borderRadius: 10 }} />
                  <Legend />
                  <Line type="monotone" dataKey="v" name="v (excitación rápida)" stroke="#30D5FF" dot={false} strokeWidth={2} isAnimationActive={false} />
                  <Line type="monotone" dataKey="w" name="w (recuperación lenta)" stroke="#905CFF" dot={false} strokeWidth={2} isAnimationActive={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
          <div className="nx-panel">
            <SliderField label="Corriente externa I (adimensional)" value={fhnI} min={0} max={1.5} step={0.02} onChange={setFhnI} />
            <SliderField label="Constante de recuperación τ" value={fhnTau} min={4} max={30} step={0.5} onChange={setFhnTau} />
            <div className="nx-formula" style={{ marginTop: 12 }}>
              dv/dt = v − v³/3 − w + I{'\n'}dw/dt = (v + 0.7 − 0.8w) / τ
            </div>
            <p className="nx-secondary" style={{ fontSize: '0.85rem', marginTop: 10 }}>
              Simplificación bidimensional de Hodgkin-Huxley útil para analizar excitabilidad, bifurcaciones
              y oscilaciones periódicas en unidades adimensionales.
            </p>
          </div>
        </div>
      )}

      {tab === 'summation' && (
        <div className="nx-split-main">
          <div className="nx-panel">
            <div className="nx-panel-header">
              <h2 className="nx-panel-title">Sumación espacial y temporal en el cono axónico</h2>
              <span className={`nx-badge ${sumRes.fired ? 'nx-badge-success' : 'nx-badge-warning'}`}>
                {sumRes.fired ? 'Umbral alcanzado (disparo)' : 'Subumbral'} · Pico {sumRes.peakMv} mV
              </span>
            </div>
            <div style={{ width: '100%', height: 280 }}>
              <ResponsiveContainer>
                <LineChart data={sumRes.points}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(156,169,188,0.14)" />
                  <XAxis dataKey="t" stroke="#9CA9BC" fontSize={11} unit=" ms" />
                  <YAxis domain={[-85, 40]} stroke="#9CA9BC" fontSize={11} unit=" mV" />
                  <Tooltip contentStyle={{ background: '#090F1E', border: '1px solid rgba(255,255,255,0.14)', borderRadius: 10 }} />
                  <ReferenceLine y={-55} stroke="#fbbf24" strokeDasharray="4 4" />
                  <Line type="monotone" dataKey="v" name="Vm (mV)" stroke="#2dd4bf" dot={false} strokeWidth={2.2} isAnimationActive={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
          <div className="nx-panel">
            <SliderField label="Sinapsis excitatorias simultáneas (espacial)" value={spatialInputs} min={1} max={5} onChange={setSpatialInputs} />
            <SliderField label="Pulsos PEPS consecutivos (temporal)" value={epspCount} min={0} max={6} onChange={setEpspCount} />
            <SliderField label="Amplitud PEPS" value={epspAmp} min={1} max={10} step={0.5} unit="mV" onChange={setEpspAmp} />
            <SliderField label="Intervalo entre pulsos" value={intervalMs} min={1.5} max={20} step={0.5} unit="ms" onChange={setIntervalMs} />
            <SliderField label="Pulsos PIPS (inhibitorios)" value={ipspCount} min={0} max={6} onChange={setIpspCount} />
            <SliderField label="Amplitud PIPS" value={ipspAmp} min={1} max={12} step={0.5} unit="mV" onChange={setIpspAmp} />
          </div>
        </div>
      )}

      {tab === 'conduction' && (
        <div className="nx-grid nx-grid-2">
          <div className="nx-panel">
            <h2 className="nx-panel-title" style={{ marginBottom: 12 }}>Estimador de velocidad de conducción</h2>
            <SliderField label="Diámetro axonal" value={diam} min={0.5} max={20} step={0.5} unit="µm" onChange={setDiam} />
            <div className="nx-field">
              <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.86rem' }}>
                <input type="checkbox" checked={myel} onChange={(e) => setMyel(e.target.checked)} />
                Axón mielinizado (conducción saltatoria)
              </label>
            </div>
            {myel && (
              <SliderField label="Integridad de la mielina" value={integrity} min={0} max={100} unit="%" onChange={setIntegrity} />
            )}
          </div>
          <div className="nx-panel">
            <div className="nx-stat-label">Velocidad estimada (modelo educativo)</div>
            <div className="nx-stat-value nx-mono" style={{ fontSize: '2.8rem', color: 'var(--accent-cyan)', margin: '8px 0' }}>
              {cond.velocityMs} m/s
            </div>
            <span className="nx-badge nx-badge-blue">{cond.mode}</span>
            <p className="nx-secondary" style={{ fontSize: '0.86rem', marginTop: 12 }}>
              En fibras mielinizadas sanas la velocidad escala aproximadamente de forma lineal con el
              diámetro (factor de Hursh ≈ 5,5 m/s por µm), mientras que en fibras amielínicas escala con
              la raíz cuadrada del diámetro. La pérdida de mielina reduce la resistencia de membrana y
              enlentece o bloquea la conducción.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
