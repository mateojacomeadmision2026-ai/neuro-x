import type { ReactNode } from 'react';
import { AlertTriangle, Bookmark, BookmarkCheck, Info, ShieldAlert } from 'lucide-react';
import { useNeuroStore } from '@/stores/useNeuroStore';
import { REFERENCE_MAP } from '@/data/references';
import type { EvidenceLevel, ModelCategory, ModuleId } from '@/types/domain';

const MODEL_CAT_INFO: Record<ModelCategory, { label: string; desc: string; cls: string }> = {
  A: {
    label: 'Cat. A · Documentado',
    desc: 'Reconstrucción o imagen anatómica documentada con licencia abierta (uso educativo).',
    cls: 'nx-badge nx-badge-success',
  },
  B: {
    label: 'Cat. B · Educativo simplificado',
    desc: 'Modelo anatómico tridimensional o esquemático simplificado con fines docentes.',
    cls: 'nx-badge nx-badge-blue',
  },
  C: {
    label: 'Cat. C · Conceptual',
    desc: 'Representación conceptual o simulación matemática educativa; no es una reconstrucción clínica.',
    cls: 'nx-badge nx-badge-violet',
  },
};

const EVIDENCE_INFO: Record<EvidenceLevel, { label: string; cls: string }> = {
  consolidada: { label: 'Evidencia consolidada', cls: 'nx-badge nx-badge-success' },
  modelo_educativo: { label: 'Modelo educativo', cls: 'nx-badge nx-badge-blue' },
  observacional: { label: 'Asociación observacional', cls: 'nx-badge nx-badge-warning' },
  hipotesis: { label: 'Hipótesis en estudio', cls: 'nx-badge nx-badge-violet' },
  limitada: { label: 'Evidencia limitada', cls: 'nx-badge nx-badge-warning' },
  debate: { label: 'Debate científico', cls: 'nx-badge nx-badge-danger' },
};

export function ModelCategoryBadge({ category }: { category: ModelCategory }) {
  const info = MODEL_CAT_INFO[category];
  return (
    <span className={info.cls} title={info.desc}>
      {info.label}
    </span>
  );
}

export function EvidenceBadge({ level }: { level: EvidenceLevel }) {
  const info = EVIDENCE_INFO[level];
  return <span className={info.cls}>{info.label}</span>;
}

export function DisclaimerBanner({
  tone = 'info',
  children,
}: {
  tone?: 'info' | 'warning';
  children: ReactNode;
}) {
  return (
    <div
      className={`nx-notice ${tone === 'warning' ? 'nx-notice-warning' : 'nx-notice-info'}`}
      role="note"
    >
      {tone === 'warning' ? (
        <AlertTriangle size={17} style={{ flexShrink: 0, marginTop: 2 }} aria-hidden="true" />
      ) : (
        <Info size={17} style={{ flexShrink: 0, marginTop: 2 }} aria-hidden="true" />
      )}
      <div>{children}</div>
    </div>
  );
}

export function ClinicalSafetyNote() {
  return (
    <div className="nx-notice nx-notice-warning" role="note">
      <ShieldAlert size={17} style={{ flexShrink: 0, marginTop: 2 }} aria-hidden="true" />
      <div>
        <strong>Aviso académico:</strong> Contenido estrictamente educativo. No constituye diagnóstico
        médico, evaluación psicológica, prescripción ni recomendación terapéutica personalizada.
      </div>
    </div>
  );
}

export function PageHeader({
  kicker,
  title,
  subtitle,
  moduleId,
  route,
  modelCategory,
  evidence,
  actions,
}: {
  kicker?: string;
  title: string;
  subtitle?: string;
  moduleId?: ModuleId;
  route?: string;
  modelCategory?: ModelCategory;
  evidence?: EvidenceLevel;
  actions?: ReactNode;
}) {
  const bookmarks = useNeuroStore((s) => s.bookmarks);
  const toggleBookmark = useNeuroStore((s) => s.toggleBookmark);
  const bookmarkId = moduleId ? `mod-${moduleId}` : null;
  const isSaved = bookmarkId ? bookmarks.some((b) => b.id === bookmarkId) : false;

  return (
    <header className="nx-page-header">
      <div>
        {kicker && <div className="nx-page-kicker">{kicker}</div>}
        <h1 className="nx-page-title">{title}</h1>
        {subtitle && <p className="nx-page-subtitle">{subtitle}</p>}
        {(modelCategory || evidence) && (
          <div className="nx-chip-row" style={{ marginTop: 10 }}>
            {modelCategory && <ModelCategoryBadge category={modelCategory} />}
            {evidence && <EvidenceBadge level={evidence} />}
          </div>
        )}
      </div>
      <div className="nx-actions">
        {actions}
        {bookmarkId && route && (
          <button
            type="button"
            className={`nx-btn nx-btn-sm ${isSaved ? 'nx-btn-active' : ''}`}
            onClick={() =>
              toggleBookmark({ id: bookmarkId, title, route, kind: 'modulo' })
            }
            aria-pressed={isSaved}
          >
            {isSaved ? <BookmarkCheck size={15} /> : <Bookmark size={15} />}
            {isSaved ? 'Guardado' : 'Favorito'}
          </button>
        )}
      </div>
    </header>
  );
}

export function SliderField({
  label,
  value,
  min,
  max,
  step = 1,
  unit = '',
  onChange,
  id,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  unit?: string;
  onChange: (v: number) => void;
  id?: string;
}) {
  return (
    <div className="nx-field">
      <label className="nx-label" htmlFor={id}>
        <span>{label}</span>
        <span className="nx-mono" style={{ color: 'var(--text-primary)' }}>
          {value}
          {unit ? ` ${unit}` : ''}
        </span>
      </label>
      <input
        id={id}
        type="range"
        className="nx-slider"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
      />
    </div>
  );
}

export function ReferenceList({ refIds }: { refIds: string[] }) {
  const unique = Array.from(new Set(refIds))
    .map((id) => REFERENCE_MAP.get(id))
    .filter((r): r is NonNullable<typeof r> => Boolean(r));
  if (unique.length === 0) return null;
  return (
    <div style={{ marginTop: 14 }}>
      <div className="nx-label" style={{ marginBottom: 6 }}>
        <span>Referencias verificadas</span>
      </div>
      <ul style={{ margin: 0, paddingLeft: 18, fontSize: '0.79rem', color: 'var(--text-secondary)' }}>
        {unique.map((r) => (
          <li key={r.id} style={{ marginBottom: 4 }}>
            <a href={r.url} target="_blank" rel="noopener noreferrer">
              {r.title}
            </a>{' '}
            — {r.source} ({r.year}){r.identifier ? ` · ${r.identifier}` : ''}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function ModuleLoading({ label = 'Cargando módulo…' }: { label?: string }) {
  return (
    <div
      className="nx-panel"
      style={{ display: 'grid', placeItems: 'center', minHeight: 280, color: 'var(--text-secondary)' }}
      role="status"
      aria-live="polite"
    >
      <div style={{ textAlign: 'center' }}>
        <div style={{ fontWeight: 600, marginBottom: 4 }}>{label}</div>
        <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
          Carga diferida optimizada para rendimiento y uso sin conexión.
        </div>
      </div>
    </div>
  );
}

export function ModelDocumentation({
  modelName,
  formula,
  assumptions,
  limitations,
  refIds = [],
}: {
  modelName: string;
  formula: string;
  assumptions: string[];
  limitations: string[];
  refIds?: string[];
}) {
  return (
    <details className="nx-panel nx-panel-tight" style={{ marginTop: 14 }}>
      <summary style={{ cursor: 'pointer', fontWeight: 600, fontSize: '0.86rem' }}>
        Documentación del modelo: {modelName}
      </summary>
      <div className="nx-prose" style={{ marginTop: 12 }}>
        <div className="nx-formula">{formula}</div>
        <h3>Supuestos principales</h3>
        <ul>
          {assumptions.map((a) => (
            <li key={a}>{a}</li>
          ))}
        </ul>
        <h3>Limitaciones</h3>
        <ul>
          {limitations.map((l) => (
            <li key={l}>{l}</li>
          ))}
        </ul>
        <ReferenceList refIds={refIds} />
      </div>
    </details>
  );
}
