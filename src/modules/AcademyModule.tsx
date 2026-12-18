import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Circle } from 'lucide-react';
import { ACADEMY_LEVELS, LESSONS } from '@/data/lessons';
import { MODULE_MAP } from '@/data/moduleRegistry';
import { EvidenceBadge, PageHeader, ReferenceList } from '@/components/ui';
import { useNeuroStore } from '@/stores/useNeuroStore';
import type { DepthLevel } from '@/types/domain';

const DEPTH_LABELS: Record<DepthLevel, string> = {
  sencilla: 'Explicación sencilla',
  universitaria: 'Nivel universitario',
  avanzada: 'Profundización avanzada',
};

export default function AcademyModule() {
  const [level, setLevel] = useState<number>(0); // 0 = todos
  const [lessonId, setLessonId] = useState(LESSONS[0]?.id ?? '');
  const [revealedQ, setRevealedQ] = useState<Record<number, boolean>>({});
  const { completedLessonIds, toggleLessonComplete, settings, setPreferredDepth } = useNeuroStore();

  const filtered = LESSONS.filter((l) => level === 0 || l.level === level);
  const lesson = LESSONS.find((l) => l.id === lessonId) ?? filtered[0];
  const depth = settings.preferredDepth;
  const content = lesson?.depths[depth];
  const done = lesson ? completedLessonIds.includes(lesson.id) : false;

  return (
    <div>
      <PageHeader
        kicker="Neuro Academy · 5 niveles progresivos"
        title="Academia de neurociencia"
        subtitle={`${LESSONS.length} lecciones originales con objetivos, requisitos previos, tres modos reales de profundidad, terminología, errores frecuentes y preguntas de recuperación.`}
        moduleId="academy"
        route="/academy"
      />

      <div
        className="nx-grid"
        style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(165px, 1fr))', marginBottom: 18 }}
      >
        <div className="nx-panel nx-panel-tight">
          <div className="nx-stat-value nx-mono">{completedLessonIds.length} / {LESSONS.length}</div>
          <div className="nx-stat-label">Total completadas</div>
        </div>
        {ACADEMY_LEVELS.map((lv) => {
          const inLv = LESSONS.filter((l) => l.level === lv.level);
          const comp = inLv.filter((l) => completedLessonIds.includes(l.id)).length;
          return (
            <div key={lv.level} className="nx-panel nx-panel-tight">
              <div className="nx-stat-value nx-mono" style={{ fontSize: '1.25rem' }}>{comp} / {inLv.length}</div>
              <div className="nx-stat-label">{lv.title}</div>
            </div>
          );
        })}
      </div>

      <div className="nx-chip-row" style={{ marginBottom: 14 }}>
        <button type="button" className={`nx-btn nx-btn-sm ${level === 0 ? 'nx-btn-active' : ''}`} onClick={() => setLevel(0)}>Todos ({LESSONS.length})</button>
        {ACADEMY_LEVELS.map((lv) => (
          <button key={lv.level} type="button" className={`nx-btn nx-btn-sm ${level === lv.level ? 'nx-btn-active' : ''}`} onClick={() => setLevel(lv.level)}>
            {lv.title}
          </button>
        ))}
      </div>

      <div className="nx-split-side">
        <div className="nx-panel">
          <div className="nx-list nx-scroll-box" style={{ maxHeight: 620 }}>
            {filtered.map((l) => {
              const isDone = completedLessonIds.includes(l.id);
              return (
                <button
                  key={l.id}
                  type="button"
                  className={`nx-list-btn ${l.id === lesson?.id ? 'active' : ''}`}
                  onClick={() => { setLessonId(l.id); setRevealedQ({}); }}
                >
                  <div>
                    <div style={{ fontSize: '0.82rem', fontWeight: 600 }}>N{l.level}.{l.order} · {l.title}</div>
                    <div className="nx-muted" style={{ fontSize: '0.72rem' }}>~{l.durationMin} min</div>
                  </div>
                  {isDone ? <CheckCircle2 size={16} color="#2dd4bf" /> : <Circle size={15} color="#74839A" />}
                </button>
              );
            })}
          </div>
        </div>

        {lesson && content && (
          <article className="nx-panel nx-prose">
            <div className="nx-panel-header" style={{ alignItems: 'flex-start' }}>
              <div>
                <div className="nx-chip-row" style={{ marginBottom: 6 }}>
                  <span className="nx-badge nx-badge-blue">Nivel {lesson.level}</span>
                  <span className="nx-badge">{lesson.durationMin} min</span>
                  <EvidenceBadge level={lesson.evidence} />
                </div>
                <h2 className="nx-panel-title" style={{ fontSize: '1.45rem' }}>{lesson.title}</h2>
              </div>
              <button
                type="button"
                className={`nx-btn nx-btn-sm ${done ? 'nx-btn-active' : 'nx-btn-primary'}`}
                onClick={() => toggleLessonComplete(lesson.id)}
              >
                <CheckCircle2 size={15} /> {done ? 'Completada' : 'Marcar completada'}
              </button>
            </div>

            <div className="nx-tabs" role="tablist" aria-label="Nivel de profundidad de la lección">
              {(['sencilla', 'universitaria', 'avanzada'] as DepthLevel[]).map((d) => (
                <button key={d} type="button" role="tab" aria-selected={depth === d} className={`nx-tab ${depth === d ? 'active' : ''}`} onClick={() => setPreferredDepth(d)}>
                  {DEPTH_LABELS[d]}
                </button>
              ))}
            </div>

            <h3>Objetivos de aprendizaje</h3>
            <ul>{lesson.objectives.map((o) => <li key={o}>{o}</li>)}</ul>
            {lesson.prerequisites.length > 0 && (
              <>
                <h3>Conocimientos previos</h3>
                <p>{lesson.prerequisites.join(' · ')}</p>
              </>
            )}

            <h3>Introducción</h3>
            <p style={{ color: 'var(--text-primary)' }}>{content.intro}</p>

            <h3>Explicación progresiva ({DEPTH_LABELS[depth]})</h3>
            {content.explanation.map((para, i) => <p key={i}>{para}</p>)}

            <div className="nx-panel nx-panel-tight" style={{ margin: '14px 0', background: 'var(--bg-deep)' }}>
              <div className="nx-muted" style={{ fontSize: '0.74rem', marginBottom: 4 }}>Esquema conceptual ({lesson.visualType})</div>
              <div style={{ fontSize: '0.84rem', color: 'var(--text-primary)' }}>{lesson.visualCaption}</div>
            </div>

            <div className="nx-grid nx-grid-2">
              <div className="nx-panel nx-panel-tight">
                <strong style={{ fontSize: '0.86rem' }}>Ejemplo</strong>
                <p style={{ margin: '6px 0 0', fontSize: '0.84rem' }}>{content.example}</p>
              </div>
              <div className="nx-panel nx-panel-tight">
                <strong style={{ fontSize: '0.86rem' }}>Aplicación práctica</strong>
                <p style={{ margin: '6px 0 0', fontSize: '0.84rem' }}>{content.application}</p>
              </div>
            </div>

            <h3>Terminología clave</h3>
            <ul>
              {lesson.terminology.map((t) => (
                <li key={t.term}><strong>{t.term}:</strong> {t.meaning}</li>
              ))}
            </ul>

            <h3>Errores frecuentes</h3>
            <ul>{lesson.commonMistakes.map((m) => <li key={m}>{m}</li>)}</ul>

            <h3>Resumen</h3>
            <ul>{lesson.summary.map((s) => <li key={s}>{s}</li>)}</ul>

            <h3>Preguntas de recuperación activa</h3>
            <div className="nx-list">
              {lesson.retrievalQuestions.map((rq, i) => (
                <div key={rq.prompt} className="nx-panel nx-panel-tight">
                  <div style={{ fontWeight: 600, fontSize: '0.86rem' }}>{i + 1}. {rq.prompt}</div>
                  {revealedQ[i] ? (
                    <p style={{ margin: '6px 0 0', fontSize: '0.84rem', color: 'var(--accent-cyan)' }}>{rq.answer}</p>
                  ) : (
                    <button type="button" className="nx-btn nx-btn-sm" style={{ marginTop: 6 }} onClick={() => setRevealedQ({ ...revealedQ, [i]: true })}>
                      Mostrar respuesta
                    </button>
                  )}
                </div>
              ))}
            </div>

            {lesson.relatedModules.length > 0 && (
              <>
                <h3>Conexiones con módulos</h3>
                <div className="nx-chip-row">
                  {lesson.relatedModules.map((mid) => {
                    const m = MODULE_MAP.get(mid);
                    return m ? (
                      <Link key={mid} to={m.route} className="nx-btn nx-btn-sm">{m.shortTitle}</Link>
                    ) : null;
                  })}
                </div>
              </>
            )}

            <ReferenceList refIds={lesson.refIds} />
          </article>
        )}
      </div>
    </div>
  );
}
