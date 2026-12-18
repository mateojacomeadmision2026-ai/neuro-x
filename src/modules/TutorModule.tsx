import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Send } from 'lucide-react';
import { DisclaimerBanner, PageHeader, ReferenceList } from '@/components/ui';
import { getSearchIndex } from '@/services/searchCatalog';
import { useNeuroStore } from '@/stores/useNeuroStore';
import { normalizeText, type SearchHit } from '@/utils/search';
import { LESSONS } from '@/data/lessons';

const SAMPLES = [
  '¿Qué función tiene el hipocampo?',
  'Explícame la despolarización',
  '¿En qué se diferencia el GABA del glutamato?',
  'Muéstrame la vía corticoespinal',
  '¿Qué es la enfermedad de Parkinson?',
  'Quiero repasar mis errores',
];

interface TutorReply {
  query: string;
  summary: string;
  hits: SearchHit[];
  refIds: string[];
  action?: { label: string; route: string };
}

export default function TutorModule() {
  const [input, setInput] = useState('');
  const [replies, setReplies] = useState<TutorReply[]>([]);
  const { examAttempts, completedLessonIds, setAtlasFocusQuery } = useNeuroStore();
  const index = useMemo(() => getSearchIndex(), []);

  const missedCount = useMemo(() => new Set(examAttempts.flatMap((a) => a.missedIds)).size, [examAttempts]);
  const nextLesson = useMemo(() => LESSONS.find((l) => !completedLessonIds.includes(l.id)), [completedLessonIds]);

  const ask = (qText: string) => {
    const clean = qText.trim();
    if (!clean) return;
    const norm = normalizeText(clean);

    if (norm.includes('error') || norm.includes('evaluame') || norm.includes('repasar')) {
      setReplies((prev) => [
        {
          query: clean,
          summary:
            missedCount > 0
              ? `Tienes ${missedCount} pregunta(s) fallada(s) registradas localmente. Puedes abrir Neuro Exam con el filtro «Solo repasar errores anteriores» o practicar tarjetas FSRS.`
              : 'No hay errores registrados aún en tu historial local. Te sugiero iniciar un examen corto de 5 o 10 preguntas en Neuro Exam.',
          hits: index.search(clean, 4),
          refIds: [],
          action: { label: 'Abrir Neuro Exam', route: '/assessments' },
        },
        ...prev,
      ]);
      setInput('');
      return;
    }

    const hits = index.search(clean, 6);
    if (hits.length === 0) {
      setReplies((prev) => [
        {
          query: clean,
          summary:
            'No encontré información verificada para esa consulta dentro de la base local de NEURO X. Intenta usar términos anatómicos, patológicos o fisiológicos más específicos (sin inventar datos externos).',
          hits: [],
          refIds: [],
        },
        ...prev,
      ]);
    } else {
      const top = hits[0].doc;
      const refs = Array.from(new Set(hits.flatMap((h) => h.doc.refIds ?? []))).slice(0, 4);
      setReplies((prev) => [
        {
          query: clean,
          summary: `Coincidencia principal (${top.category}): ${top.title}. ${top.subtitle}`,
          hits,
          refIds: refs,
          action: { label: `Abrir ${top.category.toLowerCase()}`, route: top.route },
        },
        ...prev,
      ]);
    }
    setInput('');
  };

  return (
    <div>
      <PageHeader
        kicker="NEURO AI · Motor local determinista"
        title="Tutor educativo local"
        subtitle={`Recupera fragmentos verificables desde ${index.size} documentos locales con sinónimos médicos y tolerancia ortográfica, sin conexión ni APIs externas.`}
        moduleId="tutor"
        route="/tutor"
      />

      <DisclaimerBanner>
        <strong>Transparencia:</strong> Este tutor <strong>no es un modelo de lenguaje generativo (LLM)</strong>.
        Ejecuta búsqueda léxica aproximada y un motor de recomendaciones local sobre la base de
        conocimiento de NEURO X. Si un tema no existe en la base, lo indica explícitamente.
      </DisclaimerBanner>

      <div className="nx-split-main">
        <div className="nx-grid">
          <div className="nx-panel">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                ask(input);
              }}
              style={{ display: 'flex', gap: 8, marginBottom: 12 }}
            >
              <input
                className="nx-input"
                placeholder="Escribe una consulta de neurociencia…"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                aria-label="Consulta al tutor local"
              />
              <button type="submit" className="nx-btn nx-btn-primary">
                <Send size={15} /> Consultar
              </button>
            </form>
            <div className="nx-chip-row">
              {SAMPLES.map((s) => (
                <button key={s} type="button" className="nx-btn nx-btn-sm" onClick={() => ask(s)}>
                  {s}
                </button>
              ))}
            </div>
          </div>

          {replies.map((r, i) => (
            <div key={i} className="nx-panel nx-prose">
              <div className="nx-page-kicker">Consulta</div>
              <div style={{ fontWeight: 650, marginBottom: 8 }}>{r.query}</div>
              <p style={{ color: 'var(--text-primary)' }}>{r.summary}</p>
              {r.action && (
                <Link to={r.action.route} className="nx-btn nx-btn-sm nx-btn-primary" style={{ marginBottom: 12 }}>
                  {r.action.label}
                </Link>
              )}
              {r.hits.length > 0 && (
                <div className="nx-list">
                  {r.hits.map((h) => (
                    <Link
                      key={h.doc.id}
                      to={h.doc.route}
                      className="nx-list-btn"
                      onClick={() => {
                        if (h.doc.atlasQuery) setAtlasFocusQuery(h.doc.atlasQuery);
                      }}
                    >
                      <div>
                        <div style={{ fontWeight: 600, fontSize: '0.86rem' }}>{h.doc.title}</div>
                        <div className="nx-muted" style={{ fontSize: '0.77rem' }}>{h.doc.subtitle}</div>
                      </div>
                      <span className="nx-badge">{h.doc.category}</span>
                    </Link>
                  ))}
                </div>
              )}
              <ReferenceList refIds={r.refIds} />
            </div>
          ))}
        </div>

        <div className="nx-panel nx-prose">
          <h2 className="nx-panel-title">Recomendaciones locales</h2>
          <p>Calculadas a partir de tu historial real guardado en IndexedDB:</p>
          <ul>
            <li>
              <strong>Siguiente lección pendiente:</strong>{' '}
              {nextLesson ? (
                <Link to="/academy">N{nextLesson.level} · {nextLesson.title}</Link>
              ) : (
                'Has completado todas las lecciones disponibles.'
              )}
            </li>
            <li>
              <strong>Repaso de errores:</strong>{' '}
              {missedCount > 0 ? `${missedCount} preguntas pendientes de revisar.` : 'Sin errores acumulados.'}
            </li>
            <li>
              <strong>Práctica activa:</strong> Alterna sesiones de <Link to="/flashcards">Flashcards FSRS</Link> con el <Link to="/atlas">Atlas 3D</Link>.
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
