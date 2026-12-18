import { useMemo, useState } from 'react';
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { Plus, Save, Trash2 } from 'lucide-react';
import { DisclaimerBanner, ModelDocumentation, PageHeader, SliderField } from '@/components/ui';
import { runLIFNetwork } from '@/simulations/electrophysiology';
import { useNeuroStore } from '@/stores/useNeuroStore';

interface EditorNeuron {
  id: string;
  label: string;
  x: number;
  y: number;
  type: 'E' | 'I';
  drive: number;
}
interface EditorSynapse {
  from: string;
  to: string;
  weight: number;
}

const PRESETS: Record<string, { name: string; desc: string; neurons: EditorNeuron[]; synapses: EditorSynapse[] }> = {
  stdp: {
    name: 'Plasticidad STDP (LTP)',
    desc: 'La neurona presináptica N1 dispara justo antes que N2, reforzando el peso sináptico según Bi y Poo (1998).',
    neurons: [
      { id: 'n1', label: 'N1 (Pre)', x: 110, y: 120, type: 'E', drive: 2.2 },
      { id: 'n2', label: 'N2 (Post)', x: 310, y: 120, type: 'E', drive: 1.5 },
      { id: 'n3', label: 'N3 (Salida)', x: 490, y: 120, type: 'E', drive: 0.9 },
    ],
    synapses: [
      { from: 'n1', to: 'n2', weight: 1.2 },
      { from: 'n2', to: 'n3', weight: 1.1 },
    ],
  },
  lateral: {
    name: 'Inhibición lateral',
    desc: 'Una interneurona inhibitoria atenúa las vías vecinas para aumentar el contraste de la señal central.',
    neurons: [
      { id: 'n1', label: 'Centro (E)', x: 120, y: 65, type: 'E', drive: 2.4 },
      { id: 'n2', label: 'Vecina (E)', x: 120, y: 185, type: 'E', drive: 1.8 },
      { id: 'i1', label: 'Interneurona (I)', x: 300, y: 125, type: 'I', drive: 0.4 },
      { id: 'o1', label: 'Salida C', x: 480, y: 65, type: 'E', drive: 0.5 },
      { id: 'o2', label: 'Salida V', x: 480, y: 185, type: 'E', drive: 0.6 },
    ],
    synapses: [
      { from: 'n1', to: 'o1', weight: 1.8 },
      { from: 'n1', to: 'i1', weight: 2.2 },
      { from: 'i1', to: 'o2', weight: 2.0 },
      { from: 'n2', to: 'o2', weight: 1.4 },
    ],
  },
  recurrent: {
    name: 'Inhibición recurrente (Renshaw)',
    desc: 'Retroalimentación negativa que frena la descarga excesiva de la propia neurona excitatoria.',
    neurons: [
      { id: 'n1', label: 'Motoneurona', x: 180, y: 120, type: 'E', drive: 2.6 },
      { id: 'i1', label: 'Renshaw (I)', x: 400, y: 120, type: 'I', drive: 0.2 },
    ],
    synapses: [
      { from: 'n1', to: 'i1', weight: 2.1 },
      { from: 'i1', to: 'n1', weight: 1.9 },
    ],
  },
  divergence: {
    name: 'Divergencia y convergencia',
    desc: 'Una entrada se distribuye a múltiples neuronas y converge nuevamente sobre un integrador común.',
    neurons: [
      { id: 'n1', label: 'Entrada', x: 90, y: 125, type: 'E', drive: 2.5 },
      { id: 'n2', label: 'Rama A', x: 280, y: 60, type: 'E', drive: 0.7 },
      { id: 'n3', label: 'Rama B', x: 280, y: 190, type: 'E', drive: 0.7 },
      { id: 'n4', label: 'Integrador', x: 480, y: 125, type: 'E', drive: 0.6 },
    ],
    synapses: [
      { from: 'n1', to: 'n2', weight: 1.4 },
      { from: 'n1', to: 'n3', weight: 1.4 },
      { from: 'n2', to: 'n4', weight: 1.3 },
      { from: 'n3', to: 'n4', weight: 1.3 },
    ],
  },
};

export default function NeuralNetworksModule() {
  const [neurons, setNeurons] = useState<EditorNeuron[]>(PRESETS.stdp.neurons);
  const [synapses, setSynapses] = useState<EditorSynapse[]>(PRESETS.stdp.synapses);
  const [selectedId, setSelectedId] = useState<string | null>('n1');
  const [connectFrom, setConnectFrom] = useState<string | null>(null);
  const [enableSTDP, setEnableSTDP] = useState(true);
  const [learningRate, setLearningRate] = useState(0.12);
  const [circuitName, setCircuitName] = useState('');
  const [activeDesc, setActiveDesc] = useState(PRESETS.stdp.desc);

  const savedCircuits = useNeuroStore((s) => s.savedCircuits);
  const saveCircuit = useNeuroStore((s) => s.saveCircuit);
  const deleteCircuit = useNeuroStore((s) => s.deleteCircuit);

  const sim = useMemo(
    () =>
      runLIFNetwork(
        neurons.map((n) => ({ id: n.id, type: n.type, externalCurrent: n.drive })),
        synapses,
        240,
        enableSTDP,
        learningRate,
      ),
    [neurons, synapses, enableSTDP, learningRate],
  );

  const selected = neurons.find((n) => n.id === selectedId) ?? null;

  const addNeuron = (type: 'E' | 'I') => {
    const idx = neurons.length + 1;
    const n: EditorNeuron = {
      id: `u${Date.now().toString(36)}`,
      label: `${type === 'E' ? 'Exc' : 'Inh'} ${idx}`,
      x: 110 + ((idx * 95) % 400),
      y: 65 + ((idx * 65) % 140),
      type,
      drive: type === 'E' ? 1.6 : 0.4,
    };
    setNeurons([...neurons, n]);
    setSelectedId(n.id);
  };

  const removeSelected = () => {
    if (!selectedId) return;
    setNeurons(neurons.filter((n) => n.id !== selectedId));
    setSynapses(synapses.filter((s) => s.from !== selectedId && s.to !== selectedId));
    setSelectedId(null);
  };

  const handleNodeClick = (id: string) => {
    if (connectFrom && connectFrom !== id) {
      if (!synapses.some((s) => s.from === connectFrom && s.to === id)) {
        setSynapses([...synapses, { from: connectFrom, to: id, weight: 1.2 }]);
      }
      setConnectFrom(null);
      return;
    }
    setSelectedId(id);
  };

  return (
    <div>
      <PageHeader
        kicker="Módulo XII · Circuitos y plasticidad"
        title="Redes neuronales biológicas"
        subtitle="Editor visual de circuitos Leaky Integrate-and-Fire (LIF) con plasticidad dependiente del tiempo de disparo (STDP: LTP/LTD), guardado local y motivos clásicos."
        moduleId="neural-networks"
        route="/neural-networks"
        modelCategory="C"
        evidence="modelo_educativo"
      />

      <DisclaimerBanner>
        <strong>Biológicas vs. artificiales:</strong> Este simulador usa disparos discretos en el tiempo
        (<em>spikes</em>) y plasticidad local STDP inspirada en neuronas biológicas. No representa
        retropropagación del error ni redes neuronales artificiales comerciales.
      </DisclaimerBanner>

      <div className="nx-chip-row" style={{ marginBottom: 14 }}>
        {Object.entries(PRESETS).map(([key, pr]) => (
          <button
            key={key}
            type="button"
            className="nx-btn nx-btn-sm"
            onClick={() => {
              setNeurons(pr.neurons);
              setSynapses(pr.synapses);
              setSelectedId(pr.neurons[0]?.id ?? null);
              setActiveDesc(pr.desc);
              setConnectFrom(null);
            }}
          >
            {pr.name}
          </button>
        ))}
      </div>

      <div className="nx-split-main">
        <div className="nx-grid">
          <div className="nx-panel">
            <div className="nx-panel-header">
              <h2 className="nx-panel-title">Lienzo del circuito ({neurons.length} neuronas · {synapses.length} sinapsis)</h2>
              <div className="nx-actions">
                <button type="button" className="nx-btn nx-btn-sm" onClick={() => addNeuron('E')}>
                  <Plus size={14} /> Excitatoria
                </button>
                <button type="button" className="nx-btn nx-btn-sm" onClick={() => addNeuron('I')}>
                  <Plus size={14} /> Inhibitoria
                </button>
                {selected && (
                  <>
                    <button
                      type="button"
                      className={`nx-btn nx-btn-sm ${connectFrom ? 'nx-btn-active' : ''}`}
                      onClick={() => setConnectFrom(connectFrom ? null : selected.id)}
                    >
                      {connectFrom ? 'Clic en destino…' : 'Conectar desde aquí'}
                    </button>
                    <button type="button" className="nx-btn nx-btn-sm nx-btn-danger" onClick={removeSelected} aria-label="Eliminar neurona">
                      <Trash2 size={14} />
                    </button>
                  </>
                )}
              </div>
            </div>
            <p className="nx-secondary" style={{ fontSize: '0.82rem', marginTop: 0 }}>{activeDesc}</p>

            <svg
              viewBox="0 0 580 250"
              style={{ width: '100%', background: 'var(--bg-deep)', borderRadius: 12, border: '1px solid var(--border-subtle)' }}
              role="img"
              aria-label="Diagrama interactivo de circuito neuronal"
            >
              <defs>
                <marker id="arrow-e" markerWidth="8" markerHeight="8" refX="7" refY="3.5" orient="auto">
                  <path d="M0,0 L8,3.5 L0,7 Z" fill="#30D5FF" />
                </marker>
                <marker id="arrow-i" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto">
                  <circle cx="4" cy="4" r="3" fill="#f87171" />
                </marker>
              </defs>
              {synapses.map((s) => {
                const a = neurons.find((n) => n.id === s.from);
                const b = neurons.find((n) => n.id === s.to);
                if (!a || !b) return null;
                const fw = sim.finalWeights.find((w) => w.key === `${s.from}->${s.to}`)?.weight ?? s.weight;
                const dx = b.x - a.x;
                const dy = b.y - a.y;
                const len = Math.hypot(dx, dy) || 1;
                const sx = a.x + (dx / len) * 26;
                const sy = a.y + (dy / len) * 26;
                const ex = b.x - (dx / len) * 28;
                const ey = b.y - (dy / len) * 28;
                return (
                  <g key={`${s.from}-${s.to}`}>
                    <line
                      x1={sx}
                      y1={sy}
                      x2={ex}
                      y2={ey}
                      stroke={a.type === 'E' ? '#30D5FF' : '#f87171'}
                      strokeWidth={Math.max(1.5, Math.min(5, fw * 1.4))}
                      strokeOpacity={0.82}
                      markerEnd={a.type === 'E' ? 'url(#arrow-e)' : 'url(#arrow-i)'}
                    />
                    <text x={(sx + ex) / 2} y={(sy + ey) / 2 - 6} fill="#9CA9BC" fontSize="10" textAnchor="middle">
                      w={fw.toFixed(2)}
                    </text>
                  </g>
                );
              })}

              {neurons.map((n) => {
                const count = sim.spikes.filter((sp) => sp.neuronId === n.id).length;
                const isSel = n.id === selectedId;
                return (
                  <g
                    key={n.id}
                    transform={`translate(${n.x}, ${n.y})`}
                    style={{ cursor: 'pointer' }}
                    onClick={() => handleNodeClick(n.id)}
                  >
                    <circle
                      r={24}
                      fill={n.type === 'E' ? 'rgba(57,139,255,0.28)' : 'rgba(248,113,113,0.25)'}
                      stroke={isSel ? '#30D5FF' : n.type === 'E' ? '#398BFF' : '#f87171'}
                      strokeWidth={isSel ? 3 : 1.6}
                    />
                    <text y="3" textAnchor="middle" fill="#F5F7FA" fontSize="10" fontWeight="600">
                      {n.type} ({count})
                    </text>
                    <text y="38" textAnchor="middle" fill="#9CA9BC" fontSize="10">
                      {n.label}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          <div className="nx-grid nx-grid-2">
            <div className="nx-panel">
              <h3 className="nx-panel-title" style={{ marginBottom: 8 }}>Raster de disparos (240 ms)</h3>
              <svg viewBox={`0 0 360 ${Math.max(90, neurons.length * 28 + 20)}`} style={{ width: '100%' }}>
                {neurons.map((n, row) => {
                  const y = 20 + row * 28;
                  const sps = sim.spikes.filter((sp) => sp.neuronId === n.id);
                  return (
                    <g key={n.id}>
                      <text x="2" y={y + 4} fill="#9CA9BC" fontSize="9.5">{n.label.slice(0, 10)}</text>
                      <line x1="72" y1={y} x2="350" y2={y} stroke="rgba(156,169,188,0.18)" />
                      {sps.map((sp, i) => (
                        <line
                          key={i}
                          x1={72 + (sp.t / 240) * 278}
                          y1={y - 7}
                          x2={72 + (sp.t / 240) * 278}
                          y2={y + 7}
                          stroke={n.type === 'E' ? '#30D5FF' : '#f87171'}
                          strokeWidth="2"
                        />
                      ))}
                    </g>
                  );
                })}
              </svg>
            </div>
            <div className="nx-panel">
              <h3 className="nx-panel-title" style={{ marginBottom: 8 }}>Peso sináptico medio (LTP/LTD)</h3>
              <div style={{ width: '100%', height: 150 }}>
                <ResponsiveContainer>
                  <LineChart data={sim.weightHistory}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(156,169,188,0.14)" />
                    <XAxis dataKey="t" stroke="#9CA9BC" fontSize={10} unit=" ms" />
                    <YAxis stroke="#9CA9BC" fontSize={10} domain={['auto', 'auto']} />
                    <Tooltip contentStyle={{ background: '#090F1E', border: '1px solid rgba(255,255,255,0.14)', borderRadius: 10 }} />
                    <Line type="monotone" dataKey="meanWeight" name="Peso medio" stroke="#2dd4bf" dot={false} strokeWidth={2} isAnimationActive={false} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          <ModelDocumentation
            modelName="LIF + STDP asimétrica"
            formula="τm·dV/dt = −(V − Vrest) + I_ext + I_syn · Δw = +η·e^(−Δt/τ+) si t_post > t_pre"
            assumptions={[
              'Integración con fuga (τm = 20 ms, umbral −50 mV, período refractario 4 ms).',
              'Ventana temporal asimétrica inspirada en Bi & Poo (1998): disparos pre→post inducen LTP; post→pre inducen LTD.',
            ]}
            limitations={[
              'No modela conductancias dendríticas no lineales, receptores NMDA ni neuromodulación dopaminérgica.',
            ]}
            refIds={['pmid-9852584', 'nbk-546639']}
          />
        </div>

        <div className="nx-grid">
          <div className="nx-panel">
            <h2 className="nx-panel-title" style={{ marginBottom: 12 }}>Control de neurona y plasticidad</h2>
            {selected ? (
              <>
                <div className="nx-badge nx-badge-blue" style={{ marginBottom: 10 }}>{selected.label}</div>
                <SliderField
                  label="Estímulo externo (I_ext)"
                  value={selected.drive}
                  min={0}
                  max={4}
                  step={0.1}
                  onChange={(v) => setNeurons(neurons.map((n) => (n.id === selected.id ? { ...n, drive: v } : n)))}
                />
                <button
                  type="button"
                  className="nx-btn nx-btn-sm"
                  onClick={() =>
                    setNeurons(neurons.map((n) => (n.id === selected.id ? { ...n, type: n.type === 'E' ? 'I' : 'E' } : n)))
                  }
                >
                  Cambiar polaridad ({selected.type === 'E' ? 'Excitatoria' : 'Inhibitoria'})
                </button>
              </>
            ) : (
              <p className="nx-muted" style={{ fontSize: '0.84rem' }}>Selecciona una neurona en el lienzo.</p>
            )}

            <hr style={{ border: 0, borderTop: '1px solid var(--border-subtle)', margin: '14px 0' }} />
            <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.85rem', marginBottom: 10 }}>
              <input type="checkbox" checked={enableSTDP} onChange={(e) => setEnableSTDP(e.target.checked)} />
              Activar plasticidad STDP (LTP / LTD)
            </label>
            <SliderField label="Tasa de plasticidad (η)" value={learningRate} min={0} max={0.35} step={0.01} onChange={setLearningRate} />
          </div>

          <div className="nx-panel">
            <h2 className="nx-panel-title" style={{ marginBottom: 10 }}>Guardar experimento local</h2>
            <div style={{ display: 'flex', gap: 8, marginBottom: 10 }}>
              <input
                className="nx-input"
                placeholder="Nombre del circuito…"
                value={circuitName}
                onChange={(e) => setCircuitName(e.target.value)}
              />
              <button
                type="button"
                className="nx-btn nx-btn-primary nx-btn-sm"
                onClick={() => {
                  saveCircuit({
                    name: circuitName || `Circuito ${savedCircuits.length + 1}`,
                    neurons: neurons.map(({ id, label, x, y, type }) => ({ id, label, x, y, type })),
                    synapses,
                  });
                  setCircuitName('');
                }}
              >
                <Save size={14} />
              </button>
            </div>
            <div className="nx-list">
              {savedCircuits.length === 0 ? (
                <div className="nx-muted" style={{ fontSize: '0.8rem' }}>Aún no hay circuitos guardados.</div>
              ) : (
                savedCircuits.map((c) => (
                  <div key={c.id} className="nx-list-btn">
                    <button
                      type="button"
                      style={{ background: 'none', border: 0, textAlign: 'left', flex: 1 }}
                      onClick={() => {
                        setNeurons(c.neurons.map((n) => ({ ...n, drive: n.type === 'E' ? 1.8 : 0.4 })));
                        setSynapses(c.synapses);
                      }}
                    >
                      {c.name} <span className="nx-muted" style={{ fontSize: '0.75rem' }}>({c.neurons.length}n)</span>
                    </button>
                    <button type="button" className="nx-icon-btn" onClick={() => deleteCircuit(c.id)} aria-label="Borrar circuito">
                      <Trash2 size={14} />
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
