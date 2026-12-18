import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { GLOSSARY_TERMS } from '@/data/glossary';
import { PHYSIOLOGICAL_MECHANISMS } from '@/data/mechanisms';
import { MODULE_MAP } from '@/data/moduleRegistry';
import { EvidenceBadge, PageHeader } from '@/components/ui';

export default function GlossaryModule() {
  const [tab, setTab] = useState<'glosario' | 'mecanismos'>('glosario');
  const [q, setQ] = useState('');
  const [cat, setCat] = useState('Todas');
  const [mechId, setMechId] = useState(PHYSIOLOGICAL_MECHANISMS[0]?.id ?? '');

  const categories = useMemo(() => Array.from(new Set(GLOSSARY_TERMS.map((g) => g.category))).sort(), []);
  const filteredTerms = useMemo(() => {
    const nq = q.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    return GLOSSARY_TERMS.filter((g) => {
      if (cat !== 'Todas' && g.category !== cat) return false;
      if (!nq) return true;
      const hay = `${g.term} ${g.definition}`.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
      return hay.includes(nq);
    });
  }, [q, cat]);

  const mech = PHYSIOLOGICAL_MECHANISMS.find((m) => m.id === mechId) ?? PHYSIOLOGICAL_MECHANISMS[0];

  return (
    <div>
      <PageHeader
        kicker="Biblioteca de referencia"
        title="Glosario y mecanismos fisiológicos"
        subtitle={`${GLOSSARY_TERMS.length} términos académicos diferenciados y ${PHYSIOLOGICAL_MECHANISMS.length} mecanismos fisiológicos paso a paso.`}
        moduleId="glossary"
        route="/glossary"
      />

      <div className="nx-tabs" role="tablist">
        <button type="button" role="tab" aria-selected={tab === 'glosario'} className={`nx-tab ${tab === 'glosario' ? 'active' : ''}`} onClick={() => setTab('glosario')}>
          Glosario ({GLOSSARY_TERMS.length})
        </button>
        <button type="button" role="tab" aria-selected={tab === 'mecanismos'} className={`nx-tab ${tab === 'mecanismos' ? 'active' : ''}`} onClick={() => setTab('mecanismos')}>
          Mecanismos fisiológicos ({PHYSIOLOGICAL_MECHANISMS.length})
        </button>
      </div>

      {tab === 'glosario' ? (
        <div className="nx-panel">
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginBottom: 14 }}>
            <input className="nx-input" style={{ flex: 1, minWidth: 220 }} placeholder="Buscar término o definición…" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Buscar en glosario" />
            <select className="nx-select" style={{ width: 'auto' }} value={cat} onChange={(e) => setCat(e.target.value)} aria-label="Filtrar categoría">
              <option value="Todas">Todas ({GLOSSARY_TERMS.length})</option>
              {categories.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
            <span className="nx-badge nx-mono" style={{ alignSelf: 'center' }}>{filteredTerms.length} resultados</span>
          </div>
          <div className="nx-grid nx-grid-2">
            {filteredTerms.slice(0, 120).map((g) => {
              const mod = g.moduleId ? MODULE_MAP.get(g.moduleId) : undefined;
              return (
                <div key={g.id} className="nx-panel nx-panel-tight">
                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, alignItems: 'baseline' }}>
                    <strong style={{ fontSize: '0.92rem' }}>{g.term}</strong>
                    <span className="nx-badge">{g.category}</span>
                  </div>
                  <p className="nx-secondary" style={{ fontSize: '0.83rem', margin: '6px 0 4px' }}>{g.definition}</p>
                  {mod && <Link to={mod.route} style={{ fontSize: '0.76rem' }}>Ir a {mod.shortTitle} →</Link>}
                </div>
              );
            })}
          </div>
          {filteredTerms.length > 120 && (
            <p className="nx-muted" style={{ marginTop: 12, fontSize: '0.8rem' }}>
              Mostrando los primeros 120 de {filteredTerms.length} términos. Usa el buscador para filtrar.
            </p>
          )}
        </div>
      ) : (
        <div className="nx-split-side">
          <div className="nx-panel">
            <div className="nx-list nx-scroll-box" style={{ maxHeight: 580 }}>
              {PHYSIOLOGICAL_MECHANISMS.map((m) => (
                <button key={m.id} type="button" className={`nx-list-btn ${m.id === mechId ? 'active' : ''}`} onClick={() => setMechId(m.id)}>
                  <span style={{ fontSize: '0.82rem' }}>{m.title}</span>
                </button>
              ))}
            </div>
          </div>
          {mech && (
            <div className="nx-panel nx-prose">
              <div className="nx-chip-row" style={{ marginBottom: 8 }}>
                <span className="nx-badge nx-badge-blue">{mech.domain}</span>
                <EvidenceBadge level={mech.evidence} />
              </div>
              <h2 className="nx-panel-title" style={{ fontSize: '1.3rem' }}>{mech.title}</h2>
              <p>{mech.summary}</p>
              <h3>Secuencia paso a paso</h3>
              <ol>
                {mech.steps.map((s) => (
                  <li key={s.step}><strong>{s.title}:</strong> {s.detail}</li>
                ))}
              </ol>
              <h3>Relación clínica</h3>
              <p>{mech.clinicalLink}</p>
              {MODULE_MAP.get(mech.moduleLink) && (
                <Link to={MODULE_MAP.get(mech.moduleLink)!.route} className="nx-btn nx-btn-sm nx-btn-primary">
                  Explorar en {MODULE_MAP.get(mech.moduleLink)!.shortTitle}
                </Link>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
