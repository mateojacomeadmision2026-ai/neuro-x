import { useEffect, useState } from 'react';
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { Download, Play, Plus, Pause, Trash2, Upload } from 'lucide-react';
import { PageHeader } from '@/components/ui';
import { useNeuroStore } from '@/stores/useNeuroStore';
import { exportAllData, importAllData } from '@/services/db';
import { LESSONS } from '@/data/lessons';

export default function ProgressModule() {
  const {
    settings,
    notes,
    bookmarks,
    completedLessonIds,
    examAttempts,
    caseAttempts,
    studyLogs,
    saveNote,
    deleteNote,
    updateSettings,
    hydrate,
  } = useNeuroStore();

  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [importMsg, setImportMsg] = useState<string | null>(null);
  const [timerMin, setTimerMin] = useState(15);
  const [timerSecLeft, setTimerSecLeft] = useState(15 * 60);
  const [timerOn, setTimerOn] = useState(false);

  useEffect(() => {
    if (!timerOn) return;
    const t = window.setInterval(() => {
      if (document.hidden) return;
      setTimerSecLeft((s) => {
        if (s <= 1) {
          setTimerOn(false);
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => window.clearInterval(t);
  }, [timerOn]);

  const totalMin = Math.round(studyLogs.reduce((a, b) => a + b.seconds, 0) / 60);
  const avgScore = examAttempts.length
    ? Math.round(examAttempts.reduce((a, b) => a + b.score100, 0) / examAttempts.length)
    : 0;

  const handleExport = async () => {
    const payload = await exportAllData();
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `neuro-x-respaldo-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImport = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const text = await file.text();
    const res = await importAllData(text);
    if (res.ok) {
      await hydrate();
      setImportMsg(`Importación completada: ${res.summary}`);
    } else {
      setImportMsg(`Error al importar: ${res.error}`);
    }
    e.target.value = '';
  };

  const chartData = studyLogs
    .slice(-10)
    .map((l) => ({ date: l.dateKey.slice(5), min: Math.round(l.seconds / 60) }));

  return (
    <div>
      <PageHeader
        kicker="Sistema de estudio personal"
        title="Progreso, notas y respaldo"
        subtitle="Estadísticas reales acumuladas en IndexedDB, temporizador de sesiones, notas personales y exportación/importación JSON validada."
        moduleId="progress"
        route="/progress"
        actions={
          <>
            <button type="button" className="nx-btn nx-btn-sm" onClick={() => void handleExport()}>
              <Download size={14} /> Exportar JSON
            </button>
            <label className="nx-btn nx-btn-sm" style={{ cursor: 'pointer' }}>
              <Upload size={14} /> Importar JSON
              <input type="file" accept="application/json" onChange={(e) => void handleImport(e)} style={{ display: 'none' }} />
            </label>
          </>
        }
      />

      {importMsg && <div className="nx-notice nx-notice-info" role="status">{importMsg}</div>}

      <div className="nx-grid nx-grid-4" style={{ marginBottom: 18 }}>
        <div className="nx-panel nx-panel-tight">
          <div className="nx-stat-value nx-mono">{totalMin} min</div>
          <div className="nx-stat-label">Tiempo activo registrado</div>
        </div>
        <div className="nx-panel nx-panel-tight">
          <div className="nx-stat-value nx-mono">{completedLessonIds.length}/{LESSONS.length}</div>
          <div className="nx-stat-label">Lecciones completadas</div>
        </div>
        <div className="nx-panel nx-panel-tight">
          <div className="nx-stat-value nx-mono">{examAttempts.length ? `${avgScore}%` : '—'}</div>
          <div className="nx-stat-label">Promedio exámenes ({examAttempts.length})</div>
        </div>
        <div className="nx-panel nx-panel-tight">
          <div className="nx-stat-value nx-mono">{caseAttempts.length}</div>
          <div className="nx-stat-label">Casos clínicos resueltos</div>
        </div>
      </div>

      <div className="nx-grid nx-grid-2" style={{ marginBottom: 18 }}>
        <div className="nx-panel">
          <h2 className="nx-panel-title" style={{ marginBottom: 10 }}>Perfil local y temporizador de sesión</h2>
          <div className="nx-grid nx-grid-2">
            <div className="nx-field">
              <label className="nx-label" htmlFor="prof-name">Nombre local</label>
              <input id="prof-name" className="nx-input" value={settings.displayName} onChange={(e) => updateSettings({ displayName: e.target.value })} />
            </div>
            <div className="nx-field">
              <label className="nx-label" htmlFor="prof-goal">Objetivo semanal (min)</label>
              <input id="prof-goal" type="number" className="nx-input" min={15} max={2000} value={settings.weeklyGoalMin} onChange={(e) => updateSettings({ weeklyGoalMin: Number(e.target.value) || 60 })} />
            </div>
          </div>
          <div className="nx-progress-bar" style={{ marginBottom: 14 }}>
            <div className="nx-progress-fill" style={{ width: `${Math.min(100, (totalMin / Math.max(1, settings.weeklyGoalMin)) * 100)}%` }} />
          </div>

          <div className="nx-chip-row" style={{ marginBottom: 10 }}>
            {[5, 10, 15, 30, 60].map((m) => (
              <button key={m} type="button" className={`nx-btn nx-btn-sm ${timerMin === m ? 'nx-btn-active' : ''}`} onClick={() => { setTimerMin(m); setTimerSecLeft(m * 60); setTimerOn(false); }}>
                {m} min
              </button>
            ))}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <span className="nx-mono" style={{ fontSize: '1.8rem', fontWeight: 700, color: 'var(--accent-cyan)' }}>
              {String(Math.floor(timerSecLeft / 60)).padStart(2, '0')}:{String(timerSecLeft % 60).padStart(2, '0')}
            </span>
            <button type="button" className="nx-btn nx-btn-primary nx-btn-sm" onClick={() => setTimerOn((v) => !v)}>
              {timerOn ? <Pause size={14} /> : <Play size={14} />}
              {timerOn ? 'Pausar' : 'Iniciar'}
            </button>
          </div>
        </div>

        <div className="nx-panel">
          <h2 className="nx-panel-title" style={{ marginBottom: 10 }}>Minutos activos por día</h2>
          {chartData.length === 0 ? (
            <p className="nx-muted" style={{ fontSize: '0.84rem' }}>Se registra automáticamente cada 30 s mientras la pestaña está activa.</p>
          ) : (
            <div style={{ width: '100%', height: 190 }}>
              <ResponsiveContainer>
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(156,169,188,0.14)" />
                  <XAxis dataKey="date" stroke="#9CA9BC" fontSize={11} />
                  <YAxis stroke="#9CA9BC" fontSize={11} unit=" m" />
                  <Tooltip contentStyle={{ background: '#090F1E', border: '1px solid rgba(255,255,255,0.14)', borderRadius: 10 }} />
                  <Bar dataKey="min" name="Minutos" fill="#398BFF" radius={[6, 6, 0, 0]} isAnimationActive={false} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>
      </div>

      <div className="nx-grid nx-grid-2">
        <div className="nx-panel">
          <h2 className="nx-panel-title" style={{ marginBottom: 10 }}>Notas personales ({notes.length})</h2>
          <div className="nx-field">
            <input className="nx-input" placeholder="Título de la nota…" value={title} onChange={(e) => setTitle(e.target.value)} aria-label="Título de la nota" />
          </div>
          <div className="nx-field">
            <textarea className="nx-textarea" placeholder="Escribe tus apuntes…" value={body} onChange={(e) => setBody(e.target.value)} aria-label="Contenido de la nota" />
          </div>
          <button
            type="button"
            className="nx-btn nx-btn-primary nx-btn-sm"
            disabled={!body.trim() && !title.trim()}
            onClick={() => {
              saveNote({ title, body, moduleId: 'progress' });
              setTitle('');
              setBody('');
            }}
          >
            <Plus size={14} /> Guardar nota
          </button>

          <div className="nx-list" style={{ marginTop: 14 }}>
            {notes.map((n) => (
              <div key={n.id} className="nx-panel nx-panel-tight">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <strong>{n.title}</strong>
                  <button type="button" className="nx-icon-btn" onClick={() => deleteNote(n.id)} aria-label={`Eliminar nota ${n.title}`}>
                    <Trash2 size={14} />
                  </button>
                </div>
                <p className="nx-secondary" style={{ fontSize: '0.84rem', margin: '4px 0 0', whiteSpace: 'pre-wrap' }}>{n.body}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="nx-panel">
          <h2 className="nx-panel-title" style={{ marginBottom: 10 }}>Favoritos guardados ({bookmarks.length})</h2>
          {bookmarks.length === 0 ? (
            <p className="nx-muted" style={{ fontSize: '0.84rem' }}>Marca módulos, estructuras o patologías como favoritos para verlos aquí.</p>
          ) : (
            <div className="nx-list">
              {bookmarks.map((b) => (
                <div key={b.id} className="nx-list-btn">
                  <span>{b.title}</span>
                  <span className="nx-badge">{b.kind}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
