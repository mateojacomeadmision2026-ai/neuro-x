import { useState } from 'react';
import { Columns2 } from 'lucide-react';
import {
  IMAGING_MODALITIES_GUIDE,
  RADIOLOGY_QUIZ_CASES,
  RADIOLOGY_SERIES,
} from '@/data/radiologySeries';
import { ClinicalSafetyNote, PageHeader, ReferenceList, SliderField } from '@/components/ui';
import { assetUrl } from '@/utils/webgl';

export default function NeuroradiologyModule() {
  const [seriesId, setSeriesId] = useState(RADIOLOGY_SERIES[0]?.id ?? '');
  const [compareId, setCompareId] = useState<string | null>(null);
  const [sliceIdx, setSliceIdx] = useState(2);
  const [zoom, setZoom] = useState(1);
  const [brightness, setBrightness] = useState(100);
  const [contrast, setContrast] = useState(105);
  const [showHotspots, setShowHotspots] = useState(true);
  const [activeLandmark, setActiveLandmark] = useState<string | null>(null);
  const [quizIdx, setQuizIdx] = useState(0);
  const [quizPick, setQuizPick] = useState<number | null>(null);

  const series = RADIOLOGY_SERIES.find((s) => s.id === seriesId) ?? RADIOLOGY_SERIES[0];
  const compare = compareId ? RADIOLOGY_SERIES.find((s) => s.id === compareId) ?? null : null;
  const slice = series?.slices[Math.min(sliceIdx, (series?.slices.length ?? 1) - 1)];
  const cmpSlice = compare?.slices[Math.min(sliceIdx, (compare?.slices.length ?? 1) - 1)];
  const quiz = RADIOLOGY_QUIZ_CASES[quizIdx];

  const renderPane = (s: typeof series, sl: typeof slice) =>
    s && sl ? (
      <div style={{ position: 'relative', background: '#000', borderRadius: 12, overflow: 'hidden', border: '1px solid var(--border-default)', aspectRatio: '1 / 1' }}>
        <img
          src={assetUrl(sl.file)}
          alt={`${s.name} — ${sl.levelLabel}`}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'contain',
            transform: `scale(${zoom})`,
            filter: `brightness(${brightness}%) contrast(${contrast}%)`,
            transition: 'transform 0.12s ease',
          }}
        />
        {showHotspots &&
          sl.landmarks.map((lm) => (
            <button
              key={lm.label}
              type="button"
              onClick={() => setActiveLandmark(`${lm.label}: ${lm.note}`)}
              title={lm.label}
              style={{
                position: 'absolute',
                left: `${lm.x}%`,
                top: `${lm.y}%`,
                transform: 'translate(-50%, -50%)',
                width: 16,
                height: 16,
                borderRadius: 99,
                background: 'rgba(48, 213, 255, 0.85)',
                border: '2px solid #05070D',
                padding: 0,
              }}
              aria-label={`Ver marca: ${lm.label}`}
            />
          ))}
        <div style={{ position: 'absolute', left: 8, top: 8, display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          <span className="nx-badge nx-badge-success">Imagen real anonimizada · {s.license}</span>
          <span className="nx-badge">{s.name}</span>
        </div>
        <div style={{ position: 'absolute', left: 8, bottom: 8, fontSize: '0.72rem', color: '#e2e8f0', background: 'rgba(0,0,0,0.68)', padding: '2px 7px', borderRadius: 6 }}>
          {sl.levelLabel} · {s.plane}
        </div>
        <div style={{ position: 'absolute', right: 8, top: '50%', fontSize: '0.72rem', color: '#9CA9BC' }}>I</div>
        <div style={{ position: 'absolute', left: 8, top: '50%', fontSize: '0.72rem', color: '#9CA9BC' }}>D</div>
      </div>
    ) : null;

  return (
    <div>
      <PageHeader
        kicker="Módulo XXIII · Neuroimagen real"
        title="Neurorradiología"
        subtitle="35 cortes reales anonimizados de RM (T1, T2, FLAIR, DWI) y TC con licencia abierta, navegación de cortes, ajuste de ventana, comparación y guía de modalidades."
        moduleId="neuroradiology"
        route="/neuroradiology"
        modelCategory="A"
        evidence="consolidada"
      />

      <ClinicalSafetyNote />

      <div className="nx-split-main">
        <div className="nx-grid">
          <div className="nx-panel">
            <div className="nx-chip-row" style={{ marginBottom: 12 }}>
              {RADIOLOGY_SERIES.map((s) => (
                <button key={s.id} type="button" className={`nx-btn nx-btn-sm ${s.id === seriesId ? 'nx-btn-active' : ''}`} onClick={() => setSeriesId(s.id)}>
                  {s.name}
                </button>
              ))}
              <button
                type="button"
                className={`nx-btn nx-btn-sm ${compareId ? 'nx-btn-active' : ''}`}
                style={{ marginLeft: 'auto' }}
                onClick={() => setCompareId((c) => (c ? null : RADIOLOGY_SERIES[1]?.id ?? null))}
              >
                <Columns2 size={14} /> Comparar
              </button>
            </div>
            {compareId && (
              <div className="nx-field">
                <label className="nx-label" htmlFor="cmp-series">Serie de comparación</label>
                <select id="cmp-series" className="nx-select" value={compareId} onChange={(e) => setCompareId(e.target.value)}>
                  {RADIOLOGY_SERIES.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
                </select>
              </div>
            )}

            <div className={`nx-grid ${compare ? 'nx-grid-2' : ''}`}>
              {renderPane(series, slice)}
              {compare && cmpSlice && renderPane(compare, cmpSlice)}
            </div>

            {activeLandmark && (
              <div className="nx-notice nx-notice-info" style={{ marginTop: 12, marginBottom: 0 }}>
                {activeLandmark}
              </div>
            )}

            <div className="nx-grid nx-grid-4" style={{ marginTop: 14 }}>
              <SliderField label="Corte" value={sliceIdx + 1} min={1} max={series?.slices.length ?? 5} onChange={(v) => setSliceIdx(v - 1)} />
              <SliderField label="Zoom" value={zoom} min={1} max={2.5} step={0.1} unit="×" onChange={setZoom} />
              <SliderField label="Nivel (brillo)" value={brightness} min={50} max={180} unit="%" onChange={setBrightness} />
              <SliderField label="Ventana (contraste)" value={contrast} min={50} max={200} unit="%" onChange={setContrast} />
            </div>
            <label style={{ display: 'flex', gap: 8, fontSize: '0.84rem' }}>
              <input type="checkbox" checked={showHotspots} onChange={(e) => setShowHotspots(e.target.checked)} />
              Mostrar marcadores orientativos (convención radiológica: izquierda de la pantalla = lado derecho del paciente)
            </label>
          </div>

          {quiz && (
            <div className="nx-panel">
              <div className="nx-panel-header">
                <h2 className="nx-panel-title">Ejercicio de identificación ({quizIdx + 1}/{RADIOLOGY_QUIZ_CASES.length})</h2>
                <button type="button" className="nx-btn nx-btn-sm" onClick={() => { setQuizIdx((i) => (i + 1) % RADIOLOGY_QUIZ_CASES.length); setQuizPick(null); }}>Siguiente</button>
              </div>
              <p style={{ marginTop: 0 }}>{quiz.prompt}</p>
              <div className="nx-list">
                {quiz.options.map((o, i) => (
                  <button key={o} type="button" className={`nx-list-btn ${quizPick === i ? (i === quiz.correctIndex ? 'nx-btn-active' : 'nx-btn-danger') : ''}`} onClick={() => setQuizPick(i)}>
                    {o}
                  </button>
                ))}
              </div>
              {quizPick !== null && <p className="nx-secondary" style={{ fontSize: '0.84rem', marginTop: 10 }}>{quiz.explanation}</p>}
            </div>
          )}
        </div>

        <div className="nx-grid">
          {series && (
            <div className="nx-panel nx-prose">
              <h2 className="nx-panel-title">{series.name}</h2>
              <p>{series.description}</p>
              <ul>
                <li><strong>LCR:</strong> {series.csfAppearance}</li>
                <li><strong>Sustancia gris:</strong> {series.gmAppearance}</li>
                <li><strong>Sustancia blanca:</strong> {series.wmAppearance}</li>
              </ul>
              <p className="nx-muted" style={{ fontSize: '0.76rem' }}>
                Autor: {series.author} · Licencia: {series.license} ·{' '}
                <a href={series.sourceUrl} target="_blank" rel="noopener noreferrer">Wikimedia Commons</a>.
                Nota: Los cortes son WebP precargados; la carga directa de volúmenes DICOM/NIfTI queda documentada como ampliación futura (nunca se suben estudios personales a servidores).
              </p>
            </div>
          )}

          <div className="nx-panel nx-prose">
            <h2 className="nx-panel-title">Otras modalidades (guía conceptual)</h2>
            {IMAGING_MODALITIES_GUIDE.map((m) => (
              <div key={m.id} style={{ marginBottom: 10 }}>
                <strong style={{ fontSize: '0.86rem' }}>{m.name} ({m.abbreviation})</strong>{' '}
                <span className="nx-badge">{m.badge}</span>
                <p style={{ margin: '3px 0 0', fontSize: '0.8rem' }}>{m.whatItShows}</p>
                <p className="nx-muted" style={{ margin: '2px 0 0', fontSize: '0.75rem' }}>{m.limitations}</p>
              </div>
            ))}
            <ReferenceList refIds={['nbk-499997', 'nbk-557861', 'nbk-499849']} />
          </div>
        </div>
      </div>
    </div>
  );
}
