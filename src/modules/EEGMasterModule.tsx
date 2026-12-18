import { useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { DisclaimerBanner, PageHeader, ReferenceList, SliderField } from '@/components/ui';
import {
  generateEEGSample,
  getEEGPreset,
  type EEGConfig,
  type EEGPreset,
} from '@/simulations/physiology';

interface ChannelDef {
  id: string;
  bipolar: string;
  ref: string;
  region: 'frontal' | 'temporal' | 'central' | 'occipital';
}

const CHANNELS: ChannelDef[] = [
  { id: 'c1', bipolar: 'Fp1–F7', ref: 'Fp1–A1', region: 'frontal' },
  { id: 'c2', bipolar: 'F7–T3', ref: 'F7–A1', region: 'temporal' },
  { id: 'c3', bipolar: 'T3–T5', ref: 'T3–A1', region: 'temporal' },
  { id: 'c4', bipolar: 'T5–O1', ref: 'O1–A1', region: 'occipital' },
  { id: 'c5', bipolar: 'Fp2–F8', ref: 'Fp2–A2', region: 'frontal' },
  { id: 'c6', bipolar: 'F8–T4', ref: 'F8–A2', region: 'temporal' },
  { id: 'c7', bipolar: 'F3–C3', ref: 'C3–A1', region: 'central' },
  { id: 'c8', bipolar: 'T6–O2', ref: 'O2–A2', region: 'occipital' },
];

const ELECTRODES_1020 = [
  { id: 'Fp1', x: 74, y: 42 }, { id: 'Fp2', x: 126, y: 42 },
  { id: 'F7', x: 40, y: 74 }, { id: 'F3', x: 76, y: 78 }, { id: 'Fz', x: 100, y: 76 }, { id: 'F4', x: 124, y: 78 }, { id: 'F8', x: 160, y: 74 },
  { id: 'T3', x: 32, y: 112 }, { id: 'C3', x: 72, y: 112 }, { id: 'Cz', x: 100, y: 112 }, { id: 'C4', x: 128, y: 112 }, { id: 'T4', x: 168, y: 112 },
  { id: 'T5', x: 44, y: 148 }, { id: 'P3', x: 76, y: 146 }, { id: 'Pz', x: 100, y: 148 }, { id: 'P4', x: 124, y: 146 }, { id: 'T6', x: 156, y: 148 },
  { id: 'O1', x: 76, y: 176 }, { id: 'O2', x: 124, y: 176 },
];

const PRESET_LIST: { id: EEGPreset; label: string; desc: string }[] = [
  { id: 'alpha_closed', label: 'Alfa (ojos cerrados)', desc: 'Ritmo dominante posterior (~8–12 Hz) en vigilia relajada.' },
  { id: 'beta_open', label: 'Beta (ojos abiertos)', desc: 'Actividad rápida de baja amplitud (13–30 Hz), atenuación del alfa.' },
  { id: 'sleep_n1', label: 'Sueño N1 (theta)', desc: 'Sustitución del alfa por actividad theta (4–7 Hz) de bajo voltaje.' },
  { id: 'sleep_n2', label: 'Sueño N2 (husos/K)', desc: 'Husos de sueño (12–14 Hz) y complejos K sobre fondo theta.' },
  { id: 'sleep_n3', label: 'Sueño N3 (delta)', desc: 'Ondas delta (< 4 Hz) lentas y de gran amplitud.' },
  { id: 'rem', label: 'Sueño REM', desc: 'Actividad mixta desincronizada parecida a la vigilia.' },
  { id: 'blink_artifact', label: 'Artefacto ocular', desc: 'Deflexiones lentas prominentes en derivaciones frontales (Fp1/Fp2).' },
  { id: 'emg_artifact', label: 'Artefacto muscular', desc: 'Actividad rápida de alta frecuencia sobre regiones temporales/frontales.' },
  { id: 'line_60hz', label: 'Interferencia 60 Hz', desc: 'Ruido eléctrico de red; prueba activar el filtro notch.' },
  { id: 'spike_wave_3hz', label: 'Punta-onda 3 Hz', desc: 'Patrón sintético educativo clásico de descargas generalizadas (ausencias).' },
];

const EXERCISES = [
  { preset: 'alpha_closed' as EEGPreset, q: 'Predomina un ritmo sinusoidal de ~10 Hz en derivaciones occipitales (O1/O2). ¿Qué patrón representa?', options: ['Ritmo alfa en vigilia con ojos cerrados', 'Sueño N3 delta', 'Artefacto muscular'], ans: 0 },
  { preset: 'sleep_n2' as EEGPreset, q: 'Observas breves trenes fusiformes de ~13 Hz y deflexiones bifásicas en canales centrales/frontales. ¿Qué fase de sueño es?', options: ['N1', 'N2 (husos de sueño y complejos K)', 'REM'], ans: 1 },
  { preset: 'blink_artifact' as EEGPreset, q: 'Grandes ondas lentas limitadas a Fp1 y Fp2 sin correlato occipital. ¿Qué es más probable?', options: ['Artefacto de parpadeo ocular', 'Ritmo alfa normal', 'Interferencia de 60 Hz'], ans: 0 },
  { preset: 'spike_wave_3hz' as EEGPreset, q: 'Complejos punta-onda generalizados rítmicos a ~3 Hz en un ejercicio educativo. ¿Con qué se asocian clásicamente?', options: ['Crisis de ausencia típica', 'Vigilia normal con ojos abiertos', 'Sueño N1'], ans: 0 },
];

export default function EEGMasterModule() {
  const [preset, setPreset] = useState<EEGPreset>('alpha_closed');
  const [cfg, setCfg] = useState<EEGConfig>(() => getEEGPreset('alpha_closed'));
  const [montage, setMontage] = useState<'bipolar' | 'ref'>('bipolar');
  const [speedSec, setSpeedSec] = useState(4); // segundos visibles en pantalla
  const [paused, setPaused] = useState(false);
  const [enabled, setEnabled] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(CHANNELS.map((c) => [c.id, true])),
  );
  const [caliper, setCaliper] = useState<[number, number] | null>(null);
  const [exIdx, setExIdx] = useState(0);
  const [exPick, setExPick] = useState<number | null>(null);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const timeRef = useRef(0);

  const activeChannels = CHANNELS.filter((c) => enabled[c.id]);

  useEffect(() => {
    let raf = 0;
    let last = performance.now();
    const draw = (now: number) => {
      const dt = (now - last) / 1000;
      last = now;
      if (!paused && !document.hidden) {
        timeRef.current += Math.min(dt, 0.05);
      }
      const canvas = canvasRef.current;
      if (canvas) {
        const ctx = canvas.getContext('2d');
        if (ctx) {
          const w = canvas.width;
          const h = canvas.height;
          ctx.fillStyle = '#060A14';
          ctx.fillRect(0, 0, w, h);

          // Rejilla de 0.5 s
          const pxPerSec = (w - 68) / speedSec;
          ctx.strokeStyle = 'rgba(156,169,188,0.12)';
          ctx.lineWidth = 1;
          for (let s = 0; s <= speedSec * 2; s++) {
            const x = 68 + s * 0.5 * pxPerSec;
            ctx.beginPath();
            ctx.moveTo(x, 0);
            ctx.lineTo(x, h);
            ctx.stroke();
          }

          const rows = Math.max(1, activeChannels.length);
          const rowH = h / rows;
          activeChannels.forEach((ch, idx) => {
            const midY = rowH * idx + rowH / 2;
            ctx.fillStyle = '#9CA9BC';
            ctx.font = '11px monospace';
            ctx.fillText(montage === 'bipolar' ? ch.bipolar : ch.ref, 8, midY + 4);

            ctx.strokeStyle = idx % 2 === 0 ? '#30D5FF' : '#398BFF';
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            for (let px = 68; px < w; px += 2) {
              const t = timeRef.current - ((w - px) / (w - 68)) * speedSec;
              const val = generateEEGSample(t, idx, ch.region, cfg);
              const y = midY - Math.max(-rowH * 0.44, Math.min(rowH * 0.44, val * 0.48));
              if (px === 68) ctx.moveTo(px, y);
              else ctx.lineTo(px, y);
            }
            ctx.stroke();
          });

          if (caliper) {
            ctx.fillStyle = 'rgba(251,191,36,0.14)';
            const x1 = Math.min(caliper[0], caliper[1]);
            const x2 = Math.max(caliper[0], caliper[1]);
            ctx.fillRect(x1, 0, Math.max(2, x2 - x1), h);
          }
        }
      }
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, [activeChannels, cfg, montage, paused, speedSec, caliper]);

  const applyPreset = (id: EEGPreset) => {
    setPreset(id);
    setCfg(getEEGPreset(id));
  };

  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * e.currentTarget.width;
    if (x < 68) return;
    setCaliper((prev) => (!prev || prev[0] !== prev[1] ? [x, x] : [prev[0], x]));
  };

  const measuredMs =
    caliper && caliper[0] !== caliper[1]
      ? Math.round((Math.abs(caliper[1] - caliper[0]) / (760 - 68)) * speedSec * 1000)
      : null;

  const ex = EXERCISES[exIdx];
  const presetInfo = PRESET_LIST.find((p) => p.id === preset);

  return (
    <div>
      <PageHeader
        kicker="Módulo XXII · Electroencefalografía"
        title="EEG Master"
        subtitle="Simulador multicanal con sistema internacional 10-20, montajes bipolar y referencial, bandas de frecuencia, artefactos, filtro notch, calibrador y ejercicios."
        moduleId="eeg-master"
        route="/eeg-master"
        modelCategory="C"
        evidence="modelo_educativo"
      />

      <DisclaimerBanner tone="warning">
        <strong>Trazado 100% sintético educativo:</strong> Las señales se generan mediante superposición
        sinusoidal documentada y envolventes paramétricas; no provienen de registros clínicos de pacientes.
      </DisclaimerBanner>

      <div className="nx-chip-row" style={{ marginBottom: 14 }}>
        {PRESET_LIST.map((p) => (
          <button
            key={p.id}
            type="button"
            className={`nx-btn nx-btn-sm ${preset === p.id ? 'nx-btn-active' : ''}`}
            onClick={() => applyPreset(p.id)}
          >
            {p.label}
          </button>
        ))}
      </div>

      <div className="nx-split-main">
        <div className="nx-grid">
          <div className="nx-panel">
            <div className="nx-panel-header">
              <div>
                <h2 className="nx-panel-title">Registro sintético ({montage === 'bipolar' ? 'Bipolar longitudinal' : 'Referencial auricular'})</h2>
                <div className="nx-muted" style={{ fontSize: '0.78rem' }}>{presetInfo?.desc}</div>
              </div>
              <div className="nx-actions">
                <button type="button" className="nx-btn nx-btn-sm" onClick={() => setMontage((m) => (m === 'bipolar' ? 'ref' : 'bipolar'))}>
                  Cambiar montaje
                </button>
                <button type="button" className="nx-btn nx-btn-sm nx-btn-primary" onClick={() => setPaused((p) => !p)}>
                  {paused ? <Play size={14} /> : <Pause size={14} />}
                  {paused ? 'Reanudar' : 'Congelar'}
                </button>
              </div>
            </div>

            <canvas
              ref={canvasRef}
              width={760}
              height={340}
              onClick={handleCanvasClick}
              style={{ width: '100%', height: 'auto', borderRadius: 10, border: '1px solid var(--border-default)', cursor: 'crosshair' }}
              aria-label="Trazado electroencefalográfico sintético multicanal"
            />
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 8, fontSize: '0.76rem', color: 'var(--text-muted)' }}>
              <span>Haz dos clics sobre el trazado congelado para medir intervalos temporales.</span>
              {measuredMs !== null && (
                <span className="nx-mono" style={{ color: 'var(--status-warning)' }}>
                  Δt = {measuredMs} ms ({(1000 / Math.max(1, measuredMs)).toFixed(1)} Hz)
                </span>
              )}
            </div>
          </div>

          <div className="nx-panel">
            <div className="nx-panel-header">
              <h2 className="nx-panel-title">Ejercicio de interpretación ({exIdx + 1}/{EXERCISES.length})</h2>
              <button
                type="button"
                className="nx-btn nx-btn-sm"
                onClick={() => {
                  const next = (exIdx + 1) % EXERCISES.length;
                  setExIdx(next);
                  setExPick(null);
                  applyPreset(EXERCISES[next].preset);
                }}
              >
                Siguiente patrón
              </button>
            </div>
            <p style={{ marginTop: 0, fontSize: '0.9rem' }}>{ex.q}</p>
            <div className="nx-list">
              {ex.options.map((opt, i) => (
                <button
                  key={opt}
                  type="button"
                  className={`nx-list-btn ${exPick === i ? (i === ex.ans ? 'nx-btn-active' : 'nx-btn-danger') : ''}`}
                  onClick={() => setExPick(i)}
                >
                  {opt}
                </button>
              ))}
            </div>
            {exPick !== null && (
              <div className={`nx-badge ${exPick === ex.ans ? 'nx-badge-success' : 'nx-badge-danger'}`} style={{ marginTop: 10 }}>
                {exPick === ex.ans ? 'Correcto' : `Incorrecto · Respuesta: ${ex.options[ex.ans]}`}
              </div>
            )}
          </div>
        </div>

        <div className="nx-grid">
          <div className="nx-panel">
            <h2 className="nx-panel-title" style={{ marginBottom: 10 }}>Controles de señal y bandas</h2>
            <SliderField label="Sensibilidad / amplitud" value={cfg.amplitudeGain} min={0.3} max={2.5} step={0.1} unit="×" onChange={(v) => setCfg({ ...cfg, amplitudeGain: v })} />
            <SliderField label="Ventana temporal" value={speedSec} min={2} max={10} step={1} unit="s" onChange={setSpeedSec} />
            <SliderField label="Delta (0,5–4 Hz)" value={cfg.delta} min={0} max={1.5} step={0.05} onChange={(v) => setCfg({ ...cfg, delta: v })} />
            <SliderField label="Theta (4–8 Hz)" value={cfg.theta} min={0} max={1.5} step={0.05} onChange={(v) => setCfg({ ...cfg, theta: v })} />
            <SliderField label="Alfa (8–12 Hz)" value={cfg.alpha} min={0} max={1.5} step={0.05} onChange={(v) => setCfg({ ...cfg, alpha: v })} />
            <SliderField label="Beta (13–30 Hz)" value={cfg.beta} min={0} max={1.5} step={0.05} onChange={(v) => setCfg({ ...cfg, beta: v })} />
            <SliderField label="Gamma (>30 Hz)" value={cfg.gamma} min={0} max={1.2} step={0.05} onChange={(v) => setCfg({ ...cfg, gamma: v })} />
            <label style={{ display: 'flex', gap: 8, fontSize: '0.84rem', marginTop: 6 }}>
              <input type="checkbox" checked={cfg.notchFilter} onChange={(e) => setCfg({ ...cfg, notchFilter: e.target.checked })} />
              Filtro notch (60 Hz)
            </label>
          </div>

          <div className="nx-panel">
            <h2 className="nx-panel-title" style={{ marginBottom: 8 }}>Sistema internacional 10-20</h2>
            <svg viewBox="0 0 200 208" style={{ width: '100%', maxWidth: 210, display: 'block', margin: '0 auto 10px' }} role="img" aria-label="Mapa de electrodos 10-20">
              <polygon points="92,16 100,4 108,16" fill="#9CA9BC" opacity="0.5" />
              <circle cx="100" cy="110" r="82" fill="var(--bg-deep)" stroke="#398BFF" strokeOpacity="0.45" />
              {ELECTRODES_1020.map((el) => (
                <g key={el.id}>
                  <circle cx={el.x} cy={el.y} r="9" fill="#0d1424" stroke="#30D5FF" strokeWidth="1.2" />
                  <text x={el.x} y={el.y + 3} textAnchor="middle" fill="#F5F7FA" fontSize="7" fontWeight="600">{el.id}</text>
                </g>
              ))}
            </svg>
            <div className="nx-chip-row">
              {CHANNELS.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  className={`nx-btn nx-btn-sm ${enabled[c.id] ? 'nx-btn-active' : ''}`}
                  onClick={() => setEnabled({ ...enabled, [c.id]: !enabled[c.id] })}
                >
                  {montage === 'bipolar' ? c.bipolar : c.ref}
                </button>
              ))}
            </div>
            <ReferenceList refIds={['nbk-563295', 'nbk-537023']} />
          </div>
        </div>
      </div>
    </div>
  );
}
