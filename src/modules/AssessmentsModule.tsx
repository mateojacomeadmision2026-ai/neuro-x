import { useEffect, useMemo, useState } from 'react';
import { Clock, Play, RotateCcw } from 'lucide-react';
import { QUESTIONS } from '@/data/questions';
import { PageHeader, ReferenceList } from '@/components/ui';
import { useNeuroStore } from '@/stores/useNeuroStore';
import { assetUrl } from '@/utils/webgl';
import type { QuestionFormat, QuestionRecord } from '@/types/domain';

const FORMAT_LABELS: Record<QuestionFormat, string> = {
  multiple_choice: 'Selección múltiple',
  true_false: 'Verdadero / Falso',
  multi_select: 'Múltiple respuesta',
  anatomy_3d: 'Identificación anatómica',
  fill_blank: 'Completar concepto',
  ordering: 'Ordenamiento',
  matching: 'Relación de columnas',
  graph: 'Interpretación gráfica',
  clinical: 'Razonamiento clínico',
  lesion: 'Localización de lesión',
  image: 'Interpretación de imagen',
  calculation: 'Cálculo fisiológico',
};

function normStr(s: string): string {
  return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();
}

export function gradeQuestion(q: QuestionRecord, ans: unknown): boolean {
  if (q.format === 'multi_select') {
    const picked = Array.isArray(ans) ? [...(ans as number[])].sort() : [];
    const expected = [...(q.correctIndices ?? [])].sort();
    return picked.length === expected.length && picked.every((v, i) => v === expected[i]);
  }
  if (q.format === 'fill_blank') {
    const txt = normStr(String(ans ?? ''));
    return (q.correctText ?? []).some((ok) => normStr(ok) === txt);
  }
  if (q.format === 'calculation' && q.numericAnswer) {
    const num = Number(String(ans ?? '').replace(',', '.'));
    return Number.isFinite(num) && Math.abs(num - q.numericAnswer.value) <= q.numericAnswer.tolerance;
  }
  if (q.format === 'ordering') {
    const arr = Array.isArray(ans) ? (ans as string[]) : [];
    const exp = q.correctOrder ?? [];
    return arr.length === exp.length && arr.every((v, i) => v === exp[i]);
  }
  if (q.format === 'matching' && q.pairs) {
    const map = (ans && typeof ans === 'object' ? (ans as Record<string, string>) : {});
    return q.pairs.every((p) => map[p.left] === p.right);
  }
  return ans === q.correctIndex;
}

export default function AssessmentsModule() {
  const [topic, setTopic] = useState('Todos');
  const [difficulty, setDifficulty] = useState('todas');
  const [format, setFormat] = useState('todos');
  const [onlyMissed, setOnlyMissed] = useState(false);
  const [count, setCount] = useState(10);
  const [timedMin, setTimedMin] = useState(0);

  const [session, setSession] = useState<QuestionRecord[]>([]);
  const [idx, setIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, unknown>>({});
  const [finished, setFinished] = useState(false);
  const [remainingSec, setRemainingSec] = useState(0);
  const [startedAt, setStartedAt] = useState(0);

  const { examAttempts, recordExamAttempt } = useNeuroStore();
  const topics = useMemo(() => Array.from(new Set(QUESTIONS.map((q) => q.topic))).sort(), []);
  const missedSet = useMemo(() => new Set(examAttempts.flatMap((a) => a.missedIds)), [examAttempts]);

  const pool = useMemo(
    () =>
      QUESTIONS.filter((q) => {
        if (topic !== 'Todos' && q.topic !== topic) return false;
        if (difficulty !== 'todas' && q.difficulty !== difficulty) return false;
        if (format !== 'todos' && q.format !== format) return false;
        if (onlyMissed && !missedSet.has(q.id)) return false;
        return true;
      }),
    [topic, difficulty, format, onlyMissed, missedSet],
  );

  const submitExam = (list: QuestionRecord[], ansMap: Record<string, unknown>) => {
    if (finished || list.length === 0) return;
    let correct = 0;
    const missedIds: string[] = [];
    for (const q of list) {
      if (gradeQuestion(q, ansMap[q.id])) correct++;
      else missedIds.push(q.id);
    }
    const score100 = Math.round((correct / list.length) * 100);
    const score10 = Number(((correct / list.length) * 10).toFixed(1));
    recordExamAttempt({
      topic: onlyMissed ? 'Repaso de errores' : topic,
      total: list.length,
      correct,
      score10,
      score100,
      durationSec: Math.max(1, Math.round((Date.now() - startedAt) / 1000)),
      missedIds,
    });
    setFinished(true);
  };

  useEffect(() => {
    if (session.length === 0 || finished || timedMin <= 0) return;
    const t = window.setInterval(() => {
      setRemainingSec((s) => {
        if (s <= 1) {
          submitExam(session, answers);
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => window.clearInterval(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [session.length, finished, timedMin]);

  const startExam = () => {
    const shuffled = [...pool].sort(() => Math.random() - 0.5).slice(0, Math.min(count, pool.length));
    const initAnswers: Record<string, unknown> = {};
    for (const q of shuffled) {
      if (q.format === 'ordering' && q.correctOrder) {
        initAnswers[q.id] = [...q.correctOrder].sort(() => Math.random() - 0.5);
      } else if (q.format === 'multi_select') {
        initAnswers[q.id] = [];
      } else if (q.format === 'matching') {
        initAnswers[q.id] = {};
      }
    }
    setSession(shuffled);
    setAnswers(initAnswers);
    setIdx(0);
    setFinished(false);
    setRemainingSec(timedMin * 60);
    setStartedAt(Date.now());
  };

  const cur = session[idx];

  const moveOrder = (qId: string, from: number, to: number) => {
    const arr = [...((answers[qId] as string[]) ?? [])];
    if (to < 0 || to >= arr.length) return;
    const [moved] = arr.splice(from, 1);
    arr.splice(to, 0, moved);
    setAnswers({ ...answers, [qId]: arr });
  };

  return (
    <div>
      <PageHeader
        kicker="Neuro Exam · Motor de evaluación"
        title={`Evaluaciones (${QUESTIONS.length} preguntas)`}
        subtitle="Doce formatos de evaluación, examen cronometrado, calificación sobre 10 y sobre 100, explicación de distractores y repaso de errores."
        moduleId="assessments"
        route="/assessments"
      />

      {session.length === 0 && (
        <div className="nx-grid nx-grid-2">
          <div className="nx-panel">
            <h2 className="nx-panel-title" style={{ marginBottom: 12 }}>Configurar examen</h2>
            <div className="nx-field">
              <label className="nx-label" htmlFor="ex-topic">Tema</label>
              <select id="ex-topic" className="nx-select" value={topic} onChange={(e) => setTopic(e.target.value)}>
                <option value="Todos">Todos los temas</option>
                {topics.map((t) => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
            <div className="nx-grid nx-grid-2">
              <div className="nx-field">
                <label className="nx-label" htmlFor="ex-diff">Dificultad</label>
                <select id="ex-diff" className="nx-select" value={difficulty} onChange={(e) => setDifficulty(e.target.value)}>
                  <option value="todas">Todas</option>
                  <option value="basica">Básica</option>
                  <option value="intermedia">Intermedia</option>
                  <option value="avanzada">Avanzada</option>
                </select>
              </div>
              <div className="nx-field">
                <label className="nx-label" htmlFor="ex-fmt">Formato</label>
                <select id="ex-fmt" className="nx-select" value={format} onChange={(e) => setFormat(e.target.value)}>
                  <option value="todos">Todos (12 formatos)</option>
                  {(Object.keys(FORMAT_LABELS) as QuestionFormat[]).map((f) => (
                    <option key={f} value={f}>{FORMAT_LABELS[f]}</option>
                  ))}
                </select>
              </div>
            </div>
            <div className="nx-grid nx-grid-2">
              <div className="nx-field">
                <label className="nx-label" htmlFor="ex-cnt">Número de preguntas</label>
                <select id="ex-cnt" className="nx-select" value={count} onChange={(e) => setCount(Number(e.target.value))}>
                  {[5, 10, 20, 30, 50].map((n) => <option key={n} value={n}>{n}</option>)}
                </select>
              </div>
              <div className="nx-field">
                <label className="nx-label" htmlFor="ex-time">Cronómetro (0 = libre)</label>
                <select id="ex-time" className="nx-select" value={timedMin} onChange={(e) => setTimedMin(Number(e.target.value))}>
                  {[0, 5, 10, 20, 30].map((n) => <option key={n} value={n}>{n === 0 ? 'Sin límite' : `${n} min`}</option>)}
                </select>
              </div>
            </div>
            <label style={{ display: 'flex', gap: 8, fontSize: '0.86rem', marginBottom: 14 }}>
              <input type="checkbox" checked={onlyMissed} onChange={(e) => setOnlyMissed(e.target.checked)} />
              Solo repasar errores anteriores ({missedSet.size} disponibles)
            </label>
            <button type="button" className="nx-btn nx-btn-primary" disabled={pool.length === 0} onClick={startExam}>
              <Play size={15} /> Iniciar ({Math.min(count, pool.length)} de {pool.length} disponibles)
            </button>
          </div>

          <div className="nx-panel">
            <h2 className="nx-panel-title" style={{ marginBottom: 10 }}>Historial de exámenes</h2>
            {examAttempts.length === 0 ? (
              <p className="nx-muted" style={{ fontSize: '0.86rem' }}>Aún no has completado ningún examen.</p>
            ) : (
              <div className="nx-table-wrap">
                <table className="nx-table">
                  <thead><tr><th>Tema</th><th>Aciertos</th><th>/10</th><th>/100</th></tr></thead>
                  <tbody>
                    {examAttempts.slice(0, 10).map((a) => (
                      <tr key={a.id}>
                        <td>{a.topic}</td>
                        <td className="nx-mono">{a.correct}/{a.total}</td>
                        <td className="nx-mono">{a.score10}</td>
                        <td className="nx-mono">{a.score100}%</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      )}

      {session.length > 0 && !finished && cur && (
        <div className="nx-panel">
          <div className="nx-panel-header">
            <div className="nx-chip-row">
              <span className="nx-badge nx-badge-blue">Pregunta {idx + 1} / {session.length}</span>
              <span className="nx-badge">{FORMAT_LABELS[cur.format]}</span>
              <span className="nx-badge">{cur.topic}</span>
              <span className="nx-badge">{cur.difficulty}</span>
            </div>
            {timedMin > 0 && (
              <span className="nx-badge nx-badge-warning nx-mono">
                <Clock size={13} /> {Math.floor(remainingSec / 60)}:{String(remainingSec % 60).padStart(2, '0')}
              </span>
            )}
          </div>

          <div className="nx-progress-bar" style={{ marginBottom: 16 }}>
            <div className="nx-progress-fill" style={{ width: `${((idx + 1) / session.length) * 100}%` }} />
          </div>

          <h2 style={{ fontSize: '1.12rem', marginTop: 0 }}>{cur.prompt}</h2>

          {cur.imageRef && (
            <img src={assetUrl(cur.imageRef)} alt="Imagen de la pregunta" style={{ maxWidth: 260, borderRadius: 10, border: '1px solid var(--border-default)', marginBottom: 14, display: 'block' }} />
          )}

          {cur.graphType && (
            <svg viewBox="0 0 320 90" style={{ width: '100%', maxWidth: 340, background: 'var(--bg-deep)', borderRadius: 10, marginBottom: 14 }}>
              {cur.graphType === 'action_potential' && <polyline points="10,70 70,70 95,62 118,14 146,80 185,70 300,70" fill="none" stroke="#30D5FF" strokeWidth="2.5" />}
              {cur.graphType === 'eeg_alpha' && <polyline points={Array.from({ length: 80 }, (_, i) => `${i * 4},${45 + Math.sin(i * 0.9) * 20}`).join(' ')} fill="none" stroke="#30D5FF" strokeWidth="2" />}
              {cur.graphType === 'eeg_delta' && <polyline points={Array.from({ length: 80 }, (_, i) => `${i * 4},${45 + Math.sin(i * 0.22) * 32}`).join(' ')} fill="none" stroke="#905CFF" strokeWidth="2.2" />}
              {cur.graphType === 'dose_response' && <path d="M20,76 C120,76 140,18 290,18" fill="none" stroke="#2dd4bf" strokeWidth="2.5" />}
            </svg>
          )}

          {cur.format === 'fill_blank' || cur.format === 'calculation' ? (
            <div style={{ maxWidth: 320 }}>
              <input
                className="nx-input"
                type={cur.format === 'calculation' ? 'text' : 'text'}
                placeholder={cur.numericAnswer ? `Valor en ${cur.numericAnswer.unit}` : 'Escribe tu respuesta…'}
                value={String(answers[cur.id] ?? '')}
                onChange={(e) => setAnswers({ ...answers, [cur.id]: e.target.value })}
              />
            </div>
          ) : cur.format === 'ordering' ? (
            <div className="nx-list">
              {((answers[cur.id] as string[]) ?? []).map((item, i) => (
                <div key={item} className="nx-list-btn">
                  <span>{i + 1}. {item}</span>
                  <div className="nx-actions">
                    <button type="button" className="nx-btn nx-btn-sm" onClick={() => moveOrder(cur.id, i, i - 1)}>↑</button>
                    <button type="button" className="nx-btn nx-btn-sm" onClick={() => moveOrder(cur.id, i, i + 1)}>↓</button>
                  </div>
                </div>
              ))}
            </div>
          ) : cur.format === 'matching' && cur.pairs ? (
            <div className="nx-list">
              {cur.pairs.map((p) => {
                const map = (answers[cur.id] as Record<string, string>) ?? {};
                return (
                  <div key={p.left} className="nx-list-btn" style={{ gap: 16 }}>
                    <strong style={{ flex: 1 }}>{p.left}</strong>
                    <select
                      className="nx-select"
                      style={{ flex: 1 }}
                      value={map[p.left] ?? ''}
                      onChange={(e) => setAnswers({ ...answers, [cur.id]: { ...map, [p.left]: e.target.value } })}
                    >
                      <option value="">Selecciona…</option>
                      {cur.pairs!.map((opt) => <option key={opt.right} value={opt.right}>{opt.right}</option>)}
                    </select>
                  </div>
                );
              })}
            </div>
          ) : cur.format === 'multi_select' && cur.options ? (
            <div className="nx-list">
              {cur.options.map((opt, i) => {
                const arr = (answers[cur.id] as number[]) ?? [];
                const on = arr.includes(i);
                return (
                  <button
                    key={opt}
                    type="button"
                    className={`nx-list-btn ${on ? 'active' : ''}`}
                    onClick={() => setAnswers({ ...answers, [cur.id]: on ? arr.filter((x) => x !== i) : [...arr, i] })}
                  >
                    <span>{on ? '☑ ' : '☐ '}{opt}</span>
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="nx-list">
              {(cur.options ?? []).map((opt, i) => (
                <button
                  key={opt}
                  type="button"
                  className={`nx-list-btn ${answers[cur.id] === i ? 'active' : ''}`}
                  onClick={() => setAnswers({ ...answers, [cur.id]: i })}
                >
                  <span>{opt}</span>
                </button>
              ))}
            </div>
          )}

          <div className="nx-actions" style={{ marginTop: 18, justifyContent: 'space-between' }}>
            <button type="button" className="nx-btn nx-btn-sm" disabled={idx === 0} onClick={() => setIdx((i) => i - 1)}>Anterior</button>
            {idx + 1 < session.length ? (
              <button type="button" className="nx-btn nx-btn-sm nx-btn-primary" onClick={() => setIdx((i) => i + 1)}>Siguiente</button>
            ) : (
              <button type="button" className="nx-btn nx-btn-sm nx-btn-primary" onClick={() => submitExam(session, answers)}>Entregar y calificar</button>
            )}
          </div>
        </div>
      )}

      {finished && (
        <div className="nx-grid">
          <div className="nx-panel">
            <div className="nx-panel-header">
              <div>
                <h2 className="nx-panel-title" style={{ fontSize: '1.35rem' }}>Informe de resultados</h2>
                <div className="nx-mono" style={{ fontSize: '1.6rem', fontWeight: 700, color: 'var(--accent-cyan)', marginTop: 6 }}>
                  {session.filter((q) => gradeQuestion(q, answers[q.id])).length} / {session.length} ·{' '}
                  {((session.filter((q) => gradeQuestion(q, answers[q.id])).length / session.length) * 10).toFixed(1)}/10 ·{' '}
                  {Math.round((session.filter((q) => gradeQuestion(q, answers[q.id])).length / session.length) * 100)}/100
                </div>
              </div>
              <button type="button" className="nx-btn nx-btn-primary" onClick={() => setSession([])}>
                <RotateCcw size={15} /> Nuevo examen
              </button>
            </div>
          </div>

          {session.map((q, i) => {
            const ok = gradeQuestion(q, answers[q.id]);
            return (
              <div key={q.id} className="nx-panel nx-prose">
                <span className={`nx-badge ${ok ? 'nx-badge-success' : 'nx-badge-danger'}`} style={{ marginBottom: 6 }}>
                  {i + 1}. {ok ? 'Correcta' : 'Incorrecta'} · {q.topic}
                </span>
                <p style={{ color: 'var(--text-primary)', fontWeight: 600 }}>{q.prompt}</p>
                <p><strong>Justificación:</strong> {q.justification}</p>
                <p className="nx-muted" style={{ fontSize: '0.82rem' }}><strong>Distractores:</strong> {q.distractorNotes}</p>
                <ReferenceList refIds={[q.refId]} />
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
