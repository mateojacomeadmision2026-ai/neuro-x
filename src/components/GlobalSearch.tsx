import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, X } from 'lucide-react';
import { getSearchIndex } from '@/services/searchCatalog';
import { useNeuroStore } from '@/stores/useNeuroStore';
import type { SearchDoc } from '@/utils/search';

const CATS: ('Todas' | SearchDoc['category'])[] = [
  'Todas', 'Módulo', 'Estructura', 'Patología', 'Neuroquímico', 'Fármaco', 'Vía', 'Lección', 'Caso clínico', 'Glosario', 'Par craneal', 'Mente y emoción',
];

export function GlobalSearch() {
  const { searchOpen, setSearchOpen, setAtlasFocusQuery } = useNeuroStore();
  const [query, setQuery] = useState('');
  const [cat, setCat] = useState<'Todas' | SearchDoc['category']>('Todas');
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const navigate = useNavigate();

  const index = useMemo(() => (searchOpen ? getSearchIndex() : null), [searchOpen]);
  const hits = useMemo(() => {
    if (!index || !query.trim()) return [];
    return index.search(query, 24, cat === 'Todas' ? undefined : cat);
  }, [index, query, cat]);

  useEffect(() => {
    if (searchOpen) {
      setActive(0);
      window.setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [searchOpen]);

  if (!searchOpen) return null;

  const openHit = (doc: SearchDoc) => {
    if (doc.atlasQuery && doc.route === '/atlas') {
      setAtlasFocusQuery(doc.atlasQuery);
    }
    setSearchOpen(false);
    setQuery('');
    navigate(doc.route);
  };

  return (
    <div
      className="nx-modal-overlay"
      role="dialog"
      aria-modal="true"
      aria-label="Buscador universal de NEURO X"
      onClick={() => setSearchOpen(false)}
    >
      <div className="nx-modal" onClick={(e) => e.stopPropagation()}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '12px 16px', borderBottom: '1px solid var(--border-subtle)' }}>
          <Search size={18} color="#9CA9BC" />
          <input
            ref={inputRef}
            style={{ flex: 1, background: 'transparent', border: 0, outline: 'none', fontSize: '0.98rem' }}
            placeholder="Buscar estructuras, enfermedades, ACV, GABA, vías, lecciones…"
            value={query}
            onChange={(e) => { setQuery(e.target.value); setActive(0); }}
            onKeyDown={(e) => {
              if (e.key === 'Escape') setSearchOpen(false);
              if (e.key === 'ArrowDown') { e.preventDefault(); setActive((a) => Math.min(hits.length - 1, a + 1)); }
              if (e.key === 'ArrowUp') { e.preventDefault(); setActive((a) => Math.max(0, a - 1)); }
              if (e.key === 'Enter' && hits[active]) { e.preventDefault(); openHit(hits[active].doc); }
            }}
          />
          <button type="button" className="nx-icon-btn" onClick={() => setSearchOpen(false)} aria-label="Cerrar buscador">
            <X size={17} />
          </button>
        </div>

        <div className="nx-chip-row" style={{ padding: '8px 14px', borderBottom: '1px solid var(--border-subtle)', overflowX: 'auto', flexWrap: 'nowrap' }}>
          {CATS.map((c) => (
            <button key={c} type="button" className={`nx-btn nx-btn-sm ${cat === c ? 'nx-btn-active' : ''}`} onClick={() => setCat(c)}>
              {c}
            </button>
          ))}
        </div>

        <div style={{ overflowY: 'auto', padding: 10, flex: 1 }}>
          {!query.trim() ? (
            <div className="nx-muted" style={{ padding: 18, fontSize: '0.86rem', textAlign: 'center' }}>
              Índice local con {index?.size ?? 0} elementos. Admite abreviaturas (ACV, EM, ELA, LCR, EEG, STDP) y búsqueda sin tildes.
            </div>
          ) : hits.length === 0 ? (
            <div className="nx-muted" style={{ padding: 18, fontSize: '0.86rem', textAlign: 'center' }}>
              Sin resultados para «{query}».
            </div>
          ) : (
            <div className="nx-list">
              {hits.map((h, i) => (
                <button
                  key={h.doc.id}
                  type="button"
                  className={`nx-list-btn ${i === active ? 'active' : ''}`}
                  onClick={() => openHit(h.doc)}
                >
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontWeight: 600, fontSize: '0.88rem' }}>{h.doc.title}</div>
                    <div className="nx-muted" style={{ fontSize: '0.76rem', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {h.doc.subtitle}
                    </div>
                  </div>
                  <span className="nx-badge">{h.doc.category}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
