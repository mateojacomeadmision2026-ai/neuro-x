import { lazy, Suspense, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Brain, SlidersHorizontal, Search } from 'lucide-react';
import { useNeuroStore } from '@/stores/useNeuroStore';
import { CORE_MODULES } from '@/data/moduleRegistry';
import { IconGlyph } from '@/components/IconGlyph';
import { BrainFallback2D } from '@/anatomy/BrainFallback2D';
import type { BrainCategoryKey } from '@/types/domain';

const BrainCanvas = lazy(() =>
  import('@/anatomy/BrainCanvas').then((m) => ({ default: m.BrainCanvas })),
);

const HERO_VISIBLE: Record<BrainCategoryKey, boolean> = {
  cortex: true,
  cerebellum: true,
  brainstem: true,
  arteries: false,
  veins_sinuses: false,
  cranial_nerves: true,
  diencephalon: true,
  deep_grey: true,
  white_matter: true,
  tracts: false,
  ventricles: true,
  meninges_dura: false,
};

const QUICK_LINKS = [
  { title: 'Atlas Cerebral 3D', desc: '437 estructuras segmentadas y cortes', route: '/atlas', icon: 'Brain' },
  { title: 'Electrofisiología', desc: 'Hodgkin-Huxley RK4, Nernst y GHK', route: '/electrophysiology', icon: 'Activity' },
  { title: 'Neuro Academy', desc: '5 niveles y 3 profundidades reales', route: '/academy', icon: 'GraduationCap' },
  { title: 'Hospital Virtual', desc: 'Casos clínicos en 10 pasos', route: '/neuro-clinic', icon: 'Hospital' },
  { title: 'Neuropatología', desc: '100 patologías en 15 categorías', route: '/neuropathology', icon: 'Stethoscope' },
  { title: 'Evaluaciones', desc: '12 formatos y examen cronometrado', route: '/assessments', icon: 'FileCheck2' },
  { title: 'Neurorradiología', desc: '35 cortes reales RM y TC', route: '/neuroradiology', icon: 'Scan' },
  { title: 'Tutor local', desc: 'Búsqueda citada sin IA externa', route: '/tutor', icon: 'MessageSquareText' },
];

export default function DashboardModule() {
  const {
    settings,
    completedLessonIds,
    examAttempts,
    caseAttempts,
    cardStates,
    bookmarks,
    activityHistory,
    studyLogs,
    setSearchOpen,
    setDashboardWidgets,
  } = useNeuroStore();
  const [customize, setCustomize] = useState(false);
  const [load3D, setLoad3D] = useState(false);

  const totalMin = Math.round(studyLogs.reduce((a, b) => a + b.seconds, 0) / 60);
  const now = Date.now();
  const dueReviews = Object.values(cardStates).filter((c) => c.dueAt <= now).length;
  const lastVisit = activityHistory[0];

  const isVisible = (id: string) => settings.dashboardWidgets.find((w) => w.id === id)?.visible ?? true;

  const toggleWidget = (id: string) => {
    setDashboardWidgets(
      settings.dashboardWidgets.map((w) => (w.id === id ? { ...w, visible: !w.visible } : w)),
    );
  };

  const moveWidget = (index: number, dir: -1 | 1) => {
    const arr = [...settings.dashboardWidgets];
    const target = index + dir;
    if (target < 0 || target >= arr.length) return;
    [arr[index], arr[target]] = [arr[target], arr[index]];
    setDashboardWidgets(arr);
  };

  const renderWidget = (id: string) => {
    if (id === 'metrics') {
      return (
        <section key={id} className="nx-grid nx-grid-4" aria-label="Resumen académico" style={{ marginBottom: 20 }}>
          <div className="nx-panel nx-panel-tight">
            <div className="nx-stat-value nx-mono">{CORE_MODULES.length}</div>
            <div className="nx-stat-label">Módulos principales activos</div>
          </div>
          <div className="nx-panel nx-panel-tight">
            <div className="nx-stat-value nx-mono">{completedLessonIds.length} / 25</div>
            <div className="nx-stat-label">Lecciones completadas</div>
          </div>
          <div className="nx-panel nx-panel-tight">
            <div className="nx-stat-value nx-mono">{examAttempts.length} · {caseAttempts.length}</div>
            <div className="nx-stat-label">Exámenes · Casos resueltos</div>
          </div>
          <div className="nx-panel nx-panel-tight">
            <div className="nx-stat-value nx-mono">{totalMin} min</div>
            <div className="nx-stat-label">Tiempo activo registrado</div>
          </div>
        </section>
      );
    }

    if (id === 'continue') {
      return (
        <section key={id} className="nx-panel" style={{ marginBottom: 20 }}>
          <div className="nx-panel-header" style={{ marginBottom: 6 }}>
            <h2 className="nx-panel-title">Continuar estudiando</h2>
            <Link to={lastVisit?.route ?? '/academy'} className="nx-btn nx-btn-primary nx-btn-sm">
              {lastVisit ? `Volver a ${lastVisit.label}` : 'Comenzar Nivel 1'} <ArrowRight size={14} />
            </Link>
          </div>
          <p className="nx-secondary" style={{ margin: 0, fontSize: '0.86rem' }}>
            {lastVisit
              ? `Última sección visitada: ${lastVisit.label}. Tu progreso se guarda automáticamente en IndexedDB.`
              : 'Hola, ' + settings.displayName + '. Empieza por el Nivel 1 de la Academia o explora el Atlas Cerebral 3D.'}
          </p>
        </section>
      );
    }

    if (id === 'quick-access') {
      return (
        <section key={id} style={{ marginBottom: 22 }}>
          <div className="nx-panel-header">
            <h2 className="nx-panel-title">Accesos principales</h2>
            <Link to="/sources" style={{ fontSize: '0.82rem' }}>Ver inventario y fuentes →</Link>
          </div>
          <div className="nx-grid nx-grid-4">
            {QUICK_LINKS.map((q) => (
              <Link key={q.route} to={q.route} className="nx-card-link">
                <IconGlyph name={q.icon} size={19} />
                <div style={{ fontWeight: 650, fontSize: '0.92rem', marginTop: 4 }}>{q.title}</div>
                <div className="nx-muted" style={{ fontSize: '0.78rem' }}>{q.desc}</div>
              </Link>
            ))}
          </div>
        </section>
      );
    }

    if (id === 'reviews') {
      return (
        <section key={id} className="nx-panel" style={{ marginBottom: 20 }}>
          <div className="nx-panel-header" style={{ marginBottom: 6 }}>
            <h2 className="nx-panel-title">Repasos pendientes (FSRS)</h2>
            <Link to="/flashcards" className="nx-btn nx-btn-sm">Abrir Flashcards</Link>
          </div>
          <p className="nx-secondary" style={{ margin: 0, fontSize: '0.86rem' }}>
            {dueReviews > 0
              ? `Tienes ${dueReviews} tarjeta(s) vencida(s) listas para repasar según estabilidad FSRS.`
              : 'Aún no tienes tarjetas vencidas. Inicia tu primera sesión con las 120 tarjetas base.'}
          </p>
        </section>
      );
    }

    if (id === 'favorites') {
      return (
        <section key={id} className="nx-panel" style={{ marginBottom: 20 }}>
          <h2 className="nx-panel-title" style={{ marginBottom: 8 }}>Favoritos ({bookmarks.length})</h2>
          {bookmarks.length === 0 ? (
            <p className="nx-muted" style={{ margin: 0, fontSize: '0.84rem' }}>Marca módulos, estructuras o patologías como favoritos para fijarlos aquí.</p>
          ) : (
            <div className="nx-chip-row">
              {bookmarks.slice(0, 10).map((b) => (
                <Link key={b.id} to={b.route} className="nx-btn nx-btn-sm">{b.title}</Link>
              ))}
            </div>
          )}
        </section>
      );
    }

    if (id === 'history') {
      return (
        <section key={id} className="nx-panel" style={{ marginBottom: 20 }}>
          <h2 className="nx-panel-title" style={{ marginBottom: 8 }}>Historial reciente</h2>
          {activityHistory.length === 0 ? (
            <p className="nx-muted" style={{ margin: 0, fontSize: '0.84rem' }}>Sin visitas registradas aún.</p>
          ) : (
            <div className="nx-chip-row">
              {activityHistory.slice(0, 8).map((a) => (
                <Link key={a.id} to={a.route} className="nx-btn nx-btn-sm">{a.label}</Link>
              ))}
            </div>
          )}
        </section>
      );
    }

    if (id === 'recommendations') {
      return (
        <section key={id} className="nx-panel" style={{ marginBottom: 20 }}>
          <h2 className="nx-panel-title" style={{ marginBottom: 8 }}>Recomendaciones locales</h2>
          <ul style={{ margin: 0, paddingLeft: 18, color: 'var(--text-secondary)', fontSize: '0.86rem' }}>
            <li>Explora el <Link to="/atlas">Atlas Cerebral 3D</Link> y prueba activar el corte sagital para visualizar el cuerpo calloso y el sistema ventricular.</li>
            <li>Simula un potencial de acción en <Link to="/electrophysiology">Electrofisiología</Link> reduciendo <code>ḡ_Na</code> para observar el bloqueo de disparo.</li>
            <li>Revisa el <Link to="/downloads">Centro de descargas offline</Link> si estudiarás sin conexión en iPad.</li>
          </ul>
        </section>
      );
    }

    return null;
  };

  return (
    <div>
      {/* Hero sin sobrecargar el inicio con tarjetas ni bloquear el arranque con 4.5 MB de GLB */}
      <section className="nx-hero">
        <div>
          <div className="nx-page-kicker">Plataforma universitaria · Offline-first</div>
          <h1 className="nx-page-title" style={{ fontSize: 'clamp(2.1rem, 4.4vw, 3.35rem)' }}>
            NEURO X
          </h1>
          <p className="nx-page-subtitle" style={{ fontSize: '1.08rem', color: 'var(--text-primary)', marginTop: 8 }}>
            Explora la mente. Comprende el cerebro.
          </p>
          <p className="nx-page-subtitle" style={{ marginTop: 8 }}>
            Treinta módulos interactivos de neuroanatomía tridimensional, electrofisiología cuantitativa,
            neuroquímica, cognición experimental, neurorradiología real y neurología clínica. Sin registro,
            sin publicidad y sin APIs de pago.
          </p>
          <div className="nx-actions" style={{ marginTop: 20 }}>
            <Link to="/atlas" className="nx-btn nx-btn-primary">
              <Brain size={17} /> Abrir Atlas Cerebral 3D
            </Link>
            <button type="button" className="nx-btn" onClick={() => setSearchOpen(true)}>
              <Search size={16} /> Buscar conceptos
            </button>
            <button type="button" className="nx-btn nx-btn-sm" onClick={() => setCustomize((v) => !v)}>
              <SlidersHorizontal size={14} /> Personalizar panel
            </button>
          </div>
        </div>

        <div style={{ position: 'relative', minWidth: 0 }}>
          {load3D ? (
            <Suspense fallback={<div className="nx-viewport nx-viewport-compact" style={{ display: 'grid', placeItems: 'center' }}>Cargando motor 3D…</div>}>
              <BrainCanvas visibleCategories={HERO_VISIBLE} cortexOpacity={0.86} autoRotate heightClass="nx-viewport-compact" />
            </Suspense>
          ) : (
            <div className="nx-viewport nx-viewport-compact" style={{ display: 'flex', flexDirection: 'column', touchAction: 'manipulation', minWidth: 0 }}>
              <div style={{ flex: 1, minHeight: 0, minWidth: 0 }}>
                <BrainFallback2D
                  hideFooter
                  onSelectQuery={(q) => {
                    useNeuroStore.getState().setAtlasFocusQuery(q);
                    window.location.hash = '#/atlas';
                  }}
                />
              </div>
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 8,
                  padding: '10px 14px',
                  borderTop: '1px solid var(--border-subtle)',
                  background: 'rgba(5, 7, 13, 0.78)',
                }}
              >
                <span style={{ fontSize: '0.73rem', color: '#C5D0E0', lineHeight: 1.35, minWidth: 0, flex: '1 1 150px' }}>
                  Esquema 2D (Cat. C) · Arranque ligero
                </span>
                <button
                  type="button"
                  className="nx-btn nx-btn-primary nx-btn-sm"
                  onClick={() => setLoad3D(true)}
                >
                  Activar 3D (4,5 MB)
                </button>
              </div>
            </div>
          )}
        </div>
      </section>

      {customize && (
        <div className="nx-panel" style={{ marginBottom: 20 }}>
          <h2 className="nx-panel-title" style={{ marginBottom: 10 }}>Personalizar disposición del panel</h2>
          <div className="nx-list">
            {settings.dashboardWidgets.map((w, i) => (
              <div key={w.id} className="nx-list-btn">
                <label style={{ display: 'flex', gap: 8, alignItems: 'center', flex: 1 }}>
                  <input type="checkbox" checked={w.visible} onChange={() => toggleWidget(w.id)} />
                  <span>{w.label}</span>
                </label>
                <div className="nx-actions">
                  <button type="button" className="nx-btn nx-btn-sm" onClick={() => moveWidget(i, -1)}>↑</button>
                  <button type="button" className="nx-btn nx-btn-sm" onClick={() => moveWidget(i, 1)}>↓</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {settings.dashboardWidgets.filter((w) => isVisible(w.id)).map((w) => renderWidget(w.id))}
    </div>
  );
}
