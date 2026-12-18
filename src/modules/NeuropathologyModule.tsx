import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Bookmark, BookmarkCheck } from 'lucide-react';
import { PATHOLOGIES, PATHOLOGY_CATEGORIES } from '@/data/pathologies';
import { ClinicalSafetyNote, EvidenceBadge, PageHeader, ReferenceList } from '@/components/ui';
import { useNeuroStore } from '@/stores/useNeuroStore';

export default function NeuropathologyModule() {
  const [category, setCategory] = useState('Todas');
  const [query, setQuery] = useState('');
  const [selectedId, setSelectedId] = useState(PATHOLOGIES[0]?.id ?? '');
  const { setAtlasFocusQuery, bookmarks, toggleBookmark } = useNeuroStore();

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    return PATHOLOGIES.filter((p) => {
      if (category !== 'Todas' && p.category !== category) return false;
      if (!q) return true;
      const hay = `${p.name} ${p.category} ${p.definition} ${p.affectedAnatomy.join(' ')}`
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '');
      return hay.includes(q);
    });
  }, [category, query]);

  const item = PATHOLOGIES.find((p) => p.id === selectedId) ?? filtered[0];
  const saved = item ? bookmarks.some((b) => b.id === `pat-${item.id}`) : false;

  return (
    <div>
      <PageHeader
        kicker="Módulo XXV · Atlas de enfermedades"
        title={`Neuropatología (${PATHOLOGIES.length} patologías)`}
        subtitle="Biblioteca académica diferenciada en 15 categorías con 16 campos estructurados, vínculo directo al Atlas 3D y referencias verificadas."
        moduleId="neuropathology"
        route="/neuropathology"
      />

      <ClinicalSafetyNote />

      <div className="nx-split-side">
        <div className="nx-panel">
          <input className="nx-input" style={{ marginBottom: 8 }} placeholder="Buscar patología…" value={query} onChange={(e) => setQuery(e.target.value)} aria-label="Buscar patología" />
          <select className="nx-select" style={{ marginBottom: 10 }} value={category} onChange={(e) => setCategory(e.target.value)} aria-label="Filtrar categoría">
            <option value="Todas">Todas ({PATHOLOGIES.length})</option>
            {PATHOLOGY_CATEGORIES.map((c) => (
              <option key={c} value={c}>{c} ({PATHOLOGIES.filter((p) => p.category === c).length})</option>
            ))}
          </select>
          <div className="nx-list nx-scroll-box" style={{ maxHeight: 580 }}>
            {filtered.map((p) => (
              <button key={p.id} type="button" className={`nx-list-btn ${p.id === item?.id ? 'active' : ''}`} onClick={() => setSelectedId(p.id)}>
                <span style={{ fontSize: '0.82rem' }}>{p.name}</span>
              </button>
            ))}
          </div>
        </div>

        {item && (
          <article className="nx-panel nx-prose">
            <div className="nx-panel-header" style={{ alignItems: 'flex-start' }}>
              <div>
                <div className="nx-chip-row" style={{ marginBottom: 6 }}>
                  <span className="nx-badge nx-badge-blue">{item.category}</span>
                  <EvidenceBadge level={item.evidence} />
                  <span className="nx-badge">Revisión: {item.reviewedAt}</span>
                </div>
                <h2 className="nx-panel-title" style={{ fontSize: '1.45rem' }}>{item.name}</h2>
              </div>
              <div className="nx-actions">
                {item.atlasQuery && (
                  <Link to="/atlas" className="nx-btn nx-btn-sm nx-btn-primary" onClick={() => setAtlasFocusQuery(item.atlasQuery!)}>
                    Ver en Atlas 3D
                  </Link>
                )}
                <button
                  type="button"
                  className={`nx-icon-btn ${saved ? 'nx-btn-active' : ''}`}
                  onClick={() => toggleBookmark({ id: `pat-${item.id}`, title: item.name, route: '/neuropathology', kind: 'patologia' })}
                  aria-label="Guardar patología"
                >
                  {saved ? <BookmarkCheck size={16} /> : <Bookmark size={16} />}
                </button>
              </div>
            </div>

            <h3>Definición</h3><p>{item.definition}</p>
            <h3>Clasificación</h3><p>{item.classification}</p>
            <h3>Epidemiología contextualizada</h3><p>{item.epidemiology}</p>
            <h3>Etiología</h3><p>{item.etiology}</p>
            <h3>Factores de riesgo</h3><ul>{item.riskFactors.map((r) => <li key={r}>{r}</li>)}</ul>
            <h3>Fisiopatología</h3><p>{item.pathophysiology}</p>
            <h3>Anatomía afectada</h3><p>{item.affectedAnatomy.join(' · ')}</p>
            <h3>Manifestaciones clínicas</h3><ul>{item.manifestations.map((m) => <li key={m}>{m}</li>)}</ul>
            <h3>Fundamentos diagnósticos</h3><p>{item.diagnostics}</p>
            <h3>Diagnósticos diferenciales educativos</h3><p>{item.differentials.join(' · ')}</p>
            <h3>Principios generales de manejo</h3><p>{item.managementPrinciples}</p>
            <h3>Complicaciones</h3><ul>{item.complications.map((c) => <li key={c}>{c}</li>)}</ul>
            <h3>Pronóstico contextualizado</h3><p>{item.prognosis}</p>
            <div className="nx-notice nx-notice-info" style={{ marginTop: 12 }}>
              <div><strong>Caso académico ilustrativo (ficticio):</strong> {item.academicCase}</div>
            </div>
            <ReferenceList refIds={item.refIds} />
          </article>
        )}
      </div>
    </div>
  );
}
