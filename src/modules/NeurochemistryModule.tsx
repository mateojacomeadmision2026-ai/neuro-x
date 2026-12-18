import { useState } from 'react';
import { NEUROCHEMICALS, PATHWAY_MAPS } from '@/data/neurochemicals';
import { DisclaimerBanner, EvidenceBadge, PageHeader, ReferenceList } from '@/components/ui';
import type { Neurochemical } from '@/types/domain';

function MoleculeSketch({ item }: { item: Neurochemical }) {
  return (
    <svg viewBox="0 0 260 110" style={{ width: '100%', maxWidth: 260, background: 'var(--bg-deep)', borderRadius: 10, border: '1px solid var(--border-subtle)' }} role="img" aria-label={`Esquema molecular conceptual de ${item.name}`}>
      {item.structureType === 'small-molecule' && (
        <g stroke="#30D5FF" strokeWidth="2" fill="none">
          {item.name.match(/Dopamina|Noradrenalina|Adrenalina/) ? (
            <>
              <polygon points="56,34 80,20 104,34 104,62 80,76 56,62" />
              <line x1="104" y1="48" x2="136" y2="48" />
              <line x1="136" y1="48" x2="164" y2="34" />
              <line x1="164" y1="34" x2="192" y2="48" />
              <text x="200" y="52" fill="#F5F7FA" stroke="none" fontSize="12">{item.name === 'Adrenalina' ? 'NH-CH₃' : 'NH₂'}</text>
              <text x="26" y="38" fill="#2dd4bf" stroke="none" fontSize="11">HO</text>
              <text x="26" y="68" fill="#2dd4bf" stroke="none" fontSize="11">HO</text>
              {item.name !== 'Dopamina' && <text x="128" y="68" fill="#2dd4bf" stroke="none" fontSize="11">OH</text>}
            </>
          ) : item.name === 'Serotonina' ? (
            <>
              <polygon points="52,36 74,24 96,36 96,62 74,74 52,62" />
              <polygon points="96,36 122,28 138,49 122,70 96,62" />
              <line x1="138" y1="49" x2="168" y2="38" />
              <line x1="168" y1="38" x2="194" y2="50" />
              <text x="200" y="54" fill="#F5F7FA" stroke="none" fontSize="12">NH₂</text>
              <text x="22" y="40" fill="#2dd4bf" stroke="none" fontSize="11">HO</text>
              <text x="112" y="84" fill="#905CFF" stroke="none" fontSize="11">NH</text>
            </>
          ) : (
            <>
              <polyline points="42,56 76,36 112,56 148,36 184,56 218,36" />
              <text x="130" y="82" textAnchor="middle" fill="#9CA9BC" stroke="none" fontSize="11">
                {item.formula ?? 'Molécula pequeña (esquema)'}
              </text>
            </>
          )}
        </g>
      )}
      {item.structureType === 'peptide' && (
        <g>
          {[42, 82, 122, 162, 202].map((x, i) => (
            <g key={x}>
              <circle cx={x} cy="48" r="14" fill="rgba(144,92,255,0.28)" stroke="#905CFF" />
              {i < 4 && <line x1={x + 14} y1="48" x2={x + 26} y2="48" stroke="#9CA9BC" />}
            </g>
          ))}
          <text x="130" y="88" textAnchor="middle" fill="#9CA9BC" fontSize="10.5">Neuropéptido (cadena de aminoácidos)</text>
        </g>
      )}
      {item.structureType === 'gas' && (
        <g>
          <circle cx="96" cy="48" r="18" fill="rgba(57,139,255,0.35)" stroke="#398BFF" />
          <circle cx="164" cy="48" r="18" fill="rgba(248,113,113,0.35)" stroke="#f87171" />
          <line x1="114" y1="43" x2="146" y2="43" stroke="#F5F7FA" strokeWidth="2.5" />
          <line x1="114" y1="53" x2="146" y2="53" stroke="#F5F7FA" strokeWidth="2.5" />
          <text x="96" y="52" textAnchor="middle" fill="#F5F7FA" fontSize="12" fontWeight="700">N</text>
          <text x="164" y="52" textAnchor="middle" fill="#F5F7FA" fontSize="12" fontWeight="700">O</text>
          <text x="130" y="88" textAnchor="middle" fill="#9CA9BC" fontSize="10.5">Gasotransmisor difusible retrógrado</text>
        </g>
      )}
      {item.structureType === 'lipid' && (
        <g>
          <path d="M36 52 Q66 26 96 52 T156 52 T216 52" fill="none" stroke="#fbbf24" strokeWidth="3" />
          <text x="130" y="88" textAnchor="middle" fill="#9CA9BC" fontSize="10.5">Derivado lipídico (señalización retrógrada)</text>
        </g>
      )}
      <text x="130" y="103" textAnchor="middle" fill="#74839A" fontSize="9">
        {item.formula ?? 'Representación esquemática educativa'}
      </text>
    </svg>
  );
}

export default function NeurochemistryModule() {
  const [selectedId, setSelectedId] = useState(NEUROCHEMICALS[0]?.id ?? '');
  const [mapKey, setMapKey] = useState<'dopamina' | 'serotonina' | 'acetilcolina' | 'noradrenalina'>('dopamina');
  const item = NEUROCHEMICALS.find((n) => n.id === selectedId) ?? NEUROCHEMICALS[0];
  const map = PATHWAY_MAPS[mapKey];

  return (
    <div>
      <PageHeader
        kicker="Módulo XI · Mensajeros químicos"
        title="Neuroquímica (18 neurotransmisores)"
        subtitle="Clasificación, síntesis, receptores, localización, degradación, relación farmacológica y mapas conceptuales de las principales vías moduladoras."
        moduleId="neurochemistry"
        route="/neurochemistry"
        modelCategory="C"
        evidence="consolidada"
      />

      <DisclaimerBanner tone="warning">
        <strong>Sin reduccionismo:</strong> Ninguna emoción, rasgo o trastorno mental se explica por un
        «desequilibrio químico» simple de un único neurotransmisor (p. ej. la dopamina no es «la molécula
        del placer» ni la serotonina «la de la felicidad»). Actúan dentro de circuitos, receptores y contextos.
      </DisclaimerBanner>

      <div className="nx-split-side">
        <div className="nx-panel">
          <h2 className="nx-panel-title" style={{ marginBottom: 8 }}>Catálogo ({NEUROCHEMICALS.length})</h2>
          <div className="nx-list nx-scroll-box" style={{ maxHeight: 580 }}>
            {NEUROCHEMICALS.map((n) => (
              <button
                key={n.id}
                type="button"
                className={`nx-list-btn ${n.id === selectedId ? 'active' : ''}`}
                onClick={() => {
                  setSelectedId(n.id);
                  if (n.pathwayKey) setMapKey(n.pathwayKey);
                }}
              >
                <span style={{ fontSize: '0.84rem' }}>{n.name}</span>
                <span className="nx-muted" style={{ fontSize: '0.7rem' }}>{n.classification.split(' ')[0]}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="nx-grid">
          {item && (
            <div className="nx-panel nx-prose">
              <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 16, alignItems: 'flex-start' }}>
                <div>
                  <div className="nx-chip-row" style={{ marginBottom: 6 }}>
                    <span className="nx-badge nx-badge-blue">{item.classification}</span>
                    <EvidenceBadge level={item.evidence} />
                  </div>
                  <h2 className="nx-panel-title" style={{ fontSize: '1.35rem' }}>{item.name}</h2>
                  {item.formula && <div className="nx-mono nx-muted" style={{ fontSize: '0.82rem' }}>{item.formula}</div>}
                </div>
                <MoleculeSketch item={item} />
              </div>

              <h3>Síntesis y degradación / recaptación</h3>
              <p><strong>Síntesis:</strong> {item.synthesis}</p>
              <p><strong>Terminación:</strong> {item.degradation}</p>
              <h3>Receptores principales</h3>
              <div className="nx-table-wrap">
                <table className="nx-table">
                  <thead><tr><th>Receptor</th><th>Tipo</th><th>Efecto principal</th></tr></thead>
                  <tbody>
                    {item.receptors.map((r) => (
                      <tr key={r.name}><td><strong>{r.name}</strong></td><td>{r.type}</td><td>{r.effect}</td></tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <h3>Localización y vías</h3>
              <p>{item.localization}. <strong>Vías:</strong> {item.pathways.join(' · ')}.</p>
              <h3>Funciones fisiológicas</h3>
              <p>{item.functions}</p>
              <h3>Regulación e implicaciones clínicas</h3>
              <p>{item.regulation} {item.clinicalImplications}</p>
              <h3>Relación con fármacos (educativo)</h3>
              <p>{item.drugs.join(' · ')}</p>
              <ReferenceList refIds={item.refIds} />
            </div>
          )}

          <div className="nx-panel">
            <div className="nx-panel-header">
              <h2 className="nx-panel-title">Mapa sagital de vías moduladoras (esquemático)</h2>
              <div className="nx-chip-row">
                {(['dopamina', 'serotonina', 'acetilcolina', 'noradrenalina'] as const).map((k) => (
                  <button key={k} type="button" className={`nx-btn nx-btn-sm ${mapKey === k ? 'nx-btn-active' : ''}`} onClick={() => setMapKey(k)}>
                    {k[0].toUpperCase() + k.slice(1)}
                  </button>
                ))}
              </div>
            </div>
            {map && (
              <>
                <div className="nx-muted" style={{ fontSize: '0.8rem', marginBottom: 8 }}>
                  <strong>{map.title}:</strong> {map.subtitle}
                </div>
                <svg viewBox={map.viewBox} style={{ width: '100%', background: 'var(--bg-deep)', borderRadius: 12 }} role="img" aria-label={`Mapa de vías de ${mapKey}`}>
                  <path d="M84 166 C72 90, 146 34, 240 36 C322 38, 366 94, 352 162 C338 206, 272 214, 232 200 L226 258 L194 258 L196 196 C142 204, 96 196, 84 166 Z" fill="rgba(156,169,188,0.09)" stroke="#475569" />
                  {map.edges.map((edge, i) => {
                    const a = map.nodes.find((n) => n.id === edge.from);
                    const b = map.nodes.find((n) => n.id === edge.to);
                    if (!a || !b) return null;
                    const cx = edge.controlX ?? (a.x + b.x) / 2;
                    const cy = edge.controlY ?? Math.min(a.y, b.y) - 24;
                    return (
                      <g key={i}>
                        <path
                          d={`M ${a.x} ${a.y} Q ${cx} ${cy} ${b.x} ${b.y}`}
                          fill="none"
                          stroke={map.color}
                          strokeWidth="2.4"
                          strokeDasharray="6 4"
                        />
                        <text x={cx} y={cy - 4} fill="#9CA9BC" fontSize="8" textAnchor="middle">
                          {edge.label}
                        </text>
                      </g>
                    );
                  })}
                  {map.nodes.map((node) => (
                    <g key={node.id}>
                      <circle
                        cx={node.x}
                        cy={node.y}
                        r={node.role === 'origin' ? 5.5 : 4.2}
                        fill={node.role === 'origin' ? '#fbbf24' : map.color}
                      />
                      <text x={node.x} y={node.y - 8} fill="#F5F7FA" fontSize="8.5" textAnchor="middle">
                        {node.shortLabel}
                      </text>
                    </g>
                  ))}
                </svg>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
