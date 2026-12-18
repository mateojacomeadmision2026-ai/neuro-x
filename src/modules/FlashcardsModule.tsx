import { useMemo, useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { FLASHCARDS } from '@/data/flashcards';
import { PageHeader } from '@/components/ui';
import { useNeuroStore } from '@/stores/useNeuroStore';
import { computeRetrievability, formatIntervalLabel, reviewCardFSRS } from '@/utils/fsrs';
import type { FSRSRating } from '@/types/domain';

export default function FlashcardsModule() {
  const { cardStates, customCards, reviewCard, addCustomCard, deleteCustomCard } = useNeuroStore();
  const [deck, setDeck] = useState('Todos');
  const [flipped, setFlipped] = useState(false);
  const [showCreate, setShowCreate] = useState(false);
  const [front, setFront] = useState('');
  const [back, setBack] = useState('');
  const [newDeck, setNewDeck] = useState('Personal');

  const allCards = useMemo(() => [...customCards, ...FLASHCARDS], [customCards]);
  const decks = useMemo(() => Array.from(new Set(allCards.map((c) => c.deck))).sort(), [allCards]);
  const now = Date.now();

  const dueCards = useMemo(
    () =>
      allCards.filter((c) => {
        if (deck !== 'Todos' && c.deck !== deck) return false;
        const st = cardStates[c.id];
        return !st || st.dueAt <= now;
      }),
    [allCards, deck, cardStates, now],
  );

  const current = dueCards[0];
  const curState = current ? cardStates[current.id] : undefined;

  const reviewedCount = Object.keys(cardStates).length;
  const meanR = useMemo(() => {
    const vals = Object.values(cardStates);
    if (vals.length === 0) return 0;
    const sum = vals.reduce((acc, s) => {
      const days = Math.max(0, (now - s.lastReviewAt) / 86_400_000);
      return acc + computeRetrievability(days, s.stability);
    }, 0);
    return Math.round((sum / vals.length) * 100);
  }, [cardStates, now]);

  const handleRate = (rating: FSRSRating) => {
    if (!current) return;
    reviewCard(current.id, rating);
    setFlipped(false);
  };

  return (
    <div>
      <PageHeader
        kicker="Repetición espaciada · Algoritmo FSRS"
        title={`Flashcards (${allCards.length})`}
        subtitle="Programación local inspirada en FSRS (estabilidad S, dificultad D y recuperabilidad R) con creación de tarjetas personales."
        moduleId="flashcards"
        route="/flashcards"
        actions={
          <button type="button" className="nx-btn nx-btn-primary nx-btn-sm" onClick={() => setShowCreate((v) => !v)}>
            <Plus size={14} /> Nueva tarjeta
          </button>
        }
      />

      <div className="nx-grid nx-grid-3" style={{ marginBottom: 18 }}>
        <div className="nx-panel nx-panel-tight">
          <div className="nx-stat-value nx-mono">{dueCards.length}</div>
          <div className="nx-stat-label">Pendientes en mazo actual</div>
        </div>
        <div className="nx-panel nx-panel-tight">
          <div className="nx-stat-value nx-mono">{reviewedCount}</div>
          <div className="nx-stat-label">Tarjetas iniciadas</div>
        </div>
        <div className="nx-panel nx-panel-tight">
          <div className="nx-stat-value nx-mono">{reviewedCount ? `${meanR}%` : '—'}</div>
          <div className="nx-stat-label">Retención estimada (R media)</div>
        </div>
      </div>

      {showCreate && (
        <div className="nx-panel" style={{ marginBottom: 18 }}>
          <h2 className="nx-panel-title" style={{ marginBottom: 10 }}>Crear tarjeta personal</h2>
          <div className="nx-grid nx-grid-2">
            <div className="nx-field">
              <label className="nx-label" htmlFor="fc-f">Anverso (pregunta)</label>
              <textarea id="fc-f" className="nx-textarea" style={{ minHeight: 74 }} value={front} onChange={(e) => setFront(e.target.value)} />
            </div>
            <div className="nx-field">
              <label className="nx-label" htmlFor="fc-b">Reverso (respuesta)</label>
              <textarea id="fc-b" className="nx-textarea" style={{ minHeight: 74 }} value={back} onChange={(e) => setBack(e.target.value)} />
            </div>
          </div>
          <div className="nx-actions">
            <input className="nx-input" style={{ maxWidth: 200 }} value={newDeck} onChange={(e) => setNewDeck(e.target.value)} placeholder="Mazo" />
            <button
              type="button"
              className="nx-btn nx-btn-primary nx-btn-sm"
              disabled={!front.trim() || !back.trim()}
              onClick={() => {
                addCustomCard({ deck: newDeck || 'Personal', type: 'texto', front, back, tags: ['personal'] });
                setFront('');
                setBack('');
                setShowCreate(false);
              }}
            >
              Guardar tarjeta
            </button>
          </div>
        </div>
      )}

      <div className="nx-chip-row" style={{ marginBottom: 16 }}>
        <button type="button" className={`nx-btn nx-btn-sm ${deck === 'Todos' ? 'nx-btn-active' : ''}`} onClick={() => { setDeck('Todos'); setFlipped(false); }}>Todos</button>
        {decks.map((d) => (
          <button key={d} type="button" className={`nx-btn nx-btn-sm ${deck === d ? 'nx-btn-active' : ''}`} onClick={() => { setDeck(d); setFlipped(false); }}>{d}</button>
        ))}
      </div>

      {current ? (
        <div className="nx-panel" style={{ maxWidth: 720, margin: '0 auto', textAlign: 'center', padding: '32px 24px' }}>
          <div className="nx-chip-row" style={{ justifyContent: 'center', marginBottom: 14 }}>
            <span className="nx-badge nx-badge-blue">{current.deck}</span>
            <span className="nx-badge">{current.type}</span>
            {curState && <span className="nx-badge nx-mono">S={curState.stability}d · D={curState.difficulty}</span>}
          </div>
          <div style={{ fontSize: '1.25rem', fontWeight: 650, lineHeight: 1.4, minHeight: 80, display: 'grid', placeItems: 'center' }}>
            {current.front}
          </div>
          {flipped ? (
            <>
              <hr style={{ border: 0, borderTop: '1px solid var(--border-subtle)', margin: '18px 0' }} />
              <div style={{ fontSize: '1rem', color: 'var(--accent-cyan)', marginBottom: 22 }}>{current.back}</div>
              <div className="nx-actions" style={{ justifyContent: 'center' }}>
                {(
                  [
                    ['again', 'Otra vez', 'nx-btn-danger'],
                    ['hard', 'Difícil', ''],
                    ['good', 'Bien', 'nx-btn-primary'],
                    ['easy', 'Fácil', ''],
                  ] as [FSRSRating, string, string][]
                ).map(([rating, lbl, cls]) => {
                  const preview = formatIntervalLabel(reviewCardFSRS(curState, current.id, rating, now), now);
                  return (
                    <button key={rating} type="button" className={`nx-btn ${cls}`} onClick={() => handleRate(rating)}>
                      {lbl} <span className="nx-mono" style={{ fontSize: '0.72rem', opacity: 0.85 }}>({preview})</span>
                    </button>
                  );
                })}
              </div>
            </>
          ) : (
            <button type="button" className="nx-btn nx-btn-primary" style={{ marginTop: 18 }} onClick={() => setFlipped(true)}>
              Mostrar respuesta
            </button>
          )}
        </div>
      ) : (
        <div className="nx-panel" style={{ textAlign: 'center', padding: 36 }}>
          <h2 className="nx-panel-title">No hay tarjetas vencidas en este mazo</h2>
          <p className="nx-secondary">Cambia de mazo o crea una nueva tarjeta personal.</p>
        </div>
      )}

      {customCards.length > 0 && (
        <div className="nx-panel" style={{ marginTop: 18 }}>
          <h3 className="nx-panel-title" style={{ marginBottom: 8 }}>Tus tarjetas personales ({customCards.length})</h3>
          <div className="nx-list">
            {customCards.map((c) => (
              <div key={c.id} className="nx-list-btn">
                <span><strong>{c.front}</strong> — {c.back}</span>
                <button type="button" className="nx-icon-btn" onClick={() => deleteCustomCard(c.id)} aria-label="Eliminar tarjeta">
                  <Trash2 size={14} />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
