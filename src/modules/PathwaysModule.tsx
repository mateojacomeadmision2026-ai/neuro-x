import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Pause, Play } from 'lucide-react';
import { NEURAL_PATHWAYS } from '@/data/pathways';
import { PageHeader, ReferenceList } from '@/components/ui';
import { useNeuroStore } from '@/stores/useNeuroStore';

export default function PathwaysModule() {
  const [group, setGroup] = useState('Todas');
  const [selectedId, setSelectedId] = useState(NEURAL_PATHWAYS[0]?.id ?? '');
  const [stepIdx, setStepIdx] = useState(0);
  const [playing, setPlaying] = useState(false);
  const setAtlasFocusQuery = useNeuroStore((s) => s.setAtlasFocusQuery);

  const filtered = NEURAL_PATHWAYS.filter((p) => group === 'Todas' || p.group === group);
  const pathway = NEURAL_PATHWAYS.find((p) => p.id === selectedId) ?? NEURAL_PATHWAYS[0];

  useEffect(() => {
    setStepIdx(0);
    setPlaying(false);
  }, [selectedId]);

  useEffect(() => {
    if (!playing || !pathway) return;
    const t = window.setInterval(() => {
      setStepIdx((s) => (s + 1) % pathway.steps.length);
    }, 1200);
    return () => window.clearInterval(t);
  }, [playing, pathway]);

  return (
    <div>
      <PageHeader
        kicker="Módulo XIII · Tractografía conceptual"
        title="Vías neurológicas y circuitos (30)"
        subtitle="Treinta tractos y circuitos documentados con trazado direccional paso a paso, relevos sinápticos, decusaciones y correlación de lesiones."
        moduleId="pathways"
        route="/pathways"
        modelCategory="B"
        evidence="consolidada"
      />

      <div className="nx-split-side">
        <div className="nx-panel">
          <select className="nx-select" style={{ marginBottom: 10 }} value={group} onChange={(e) => setGroup(e.target.value)} aria-label="Filtrar grupo de vía">
            <option value="Todas">Todas ({NEURAL_PATHWAYS.length})</option>
            <option value="Motora">Motoras</option>
            <option value="Sensitiva">Sensitivas</option>
            <option value="Sensorial especial">Sensoriales especiales</option>
            <option value="Circuito integrador">Circuitos integradores</option>
          </select>
          <div className="nx-list nx-scroll-box" style={{ maxHeight: 540 }}>
            {filtered.map((p) => (
              <button key={p.id} type="button" className={`nx-list-btn ${p.id === selectedId ? 'active' : ''}`} onClick={() => setSelectedId(p.id)}>
                <span style={{ fontSize: '0.82rem' }}>{p.name}</span>
              </button>
            ))}
          </div>
        </div>

        {pathway && (
          <div className="nx-grid nx-grid-2">
            <div className="nx-panel">
              <div className="nx-panel-header">
                <h2 className="nx-panel-title">Trazado direccional ({pathway.direction})</h2>
                <button type="button" className="nx-btn nx-btn-sm nx-btn-primary" onClick={() => setPlaying((v) => !v)}>
                  {playing ? <Pause size={14} /> : <Play size={14} />}
                  {playing ? 'Pausar' : 'Seguir señal'}
                </button>
              </div>
              <svg viewBox="0 0 400 460" style={{ width: '100%', background: 'var(--bg-deep)', borderRadius: 12 }} role="img" aria-label={`Esquema de ${pathway.name}`}>
                {/* Bandas anatómicas horizontales */}
                <rect x="20" y="16" width="360" height="100" rx="14" fill="rgba(57,139,255,0.08)" stroke="rgba(57,139,255,0.22)" />
                <text x="32" y="34" fill="#74839A" fontSize="10">Corteza / Telencéfalo</text>
                <rect x="70" y="130" width="260" height="68" rx="12" fill="rgba(144,92,255,0.08)" stroke="rgba(144,92,255,0.22)" />
                <text x="82" y="148" fill="#74839A" fontSize="10">Diencéfalo / Tálamo</text>
                <rect x="115" y="212" width="170" height="105" rx="12" fill="rgba(48,213,255,0.08)" stroke="rgba(48,213,255,0.22)" />
                <text x="126" y="230" fill="#74839A" fontSize="10">Tronco encefálico</text>
                <rect x="135" y="330" width="130" height="114" rx="12" fill="rgba(45,212,191,0.08)" stroke="rgba(45,212,191,0.22)" />
                <text x="146" y="348" fill="#74839A" fontSize="10">Médula / Periferia</text>
                {/* Línea media */}
                <line x1="200" y1="16" x2="200" y2="444" stroke="rgba(156,169,188,0.25)" strokeDasharray="4 4" />

                {pathway.steps.map((st, i) => {
                  const next = pathway.steps[i + 1];
                  const active = i <= stepIdx;
                  return (
                    <g key={st.label + i}>
                      {next && (
                        <line
                          x1={st.x}
                          y1={st.y}
                          x2={next.x}
                          y2={next.y}
                          stroke={active ? '#30D5FF' : '#475569'}
                          strokeWidth={active ? 3 : 1.6}
                        />
                      )}
                      <circle
                        cx={st.x}
                        cy={st.y}
                        r={i === stepIdx ? 9 : 6}
                        fill={i === stepIdx ? '#fbbf24' : active ? '#30D5FF' : '#64748b'}
                        style={{ cursor: 'pointer' }}
                        onClick={() => setStepIdx(i)}
                      />
                      <text x={st.x + (st.x > 200 ? -12 : 12)} y={st.y + 4} textAnchor={st.x > 200 ? 'end' : 'start'} fill="#F5F7FA" fontSize="9.5">
                        {i + 1}. {st.label.slice(0, 22)}
                      </text>
                    </g>
                  );
                })}
              </svg>
              {pathway.steps[stepIdx] && (
                <div className="nx-notice nx-notice-info" style={{ marginTop: 12, marginBottom: 0 }}>
                  <div>
                    <strong>Paso {stepIdx + 1}: {pathway.steps[stepIdx].label}</strong> ({pathway.steps[stepIdx].level}) — {pathway.steps[stepIdx].detail}
                  </div>
                </div>
              )}
            </div>

            <div className="nx-panel nx-prose">
              <div className="nx-panel-header">
                <div>
                  <span className="nx-badge nx-badge-blue" style={{ marginBottom: 6 }}>{pathway.group} · {pathway.direction}</span>
                  <h2 className="nx-panel-title" style={{ fontSize: '1.22rem' }}>{pathway.name}</h2>
                </div>
                {pathway.atlasQuery && (
                  <Link to="/atlas" className="nx-btn nx-btn-sm" onClick={() => setAtlasFocusQuery(pathway.atlasQuery!)}>
                    Atlas 3D
                  </Link>
                )}
              </div>
              <h3>Origen</h3><p>{pathway.origin}</p>
              <h3>Recorrido</h3><p>{pathway.course}</p>
              <h3>Sinapsis principales</h3><p>{pathway.synapses.join(' → ')}</p>
              <h3>Decusación</h3><p>{pathway.decussation}</p>
              <h3>Destino</h3><p>{pathway.destination}</p>
              <h3>Función</h3><p>{pathway.functionSummary}</p>
              <h3>Consecuencias posibles de lesión</h3><p>{pathway.lesionEffects}</p>
              <ReferenceList refIds={pathway.refIds} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
