import { useState } from 'react';
import { Columns2 } from 'lucide-react';
import { HISTOLOGY_SLIDES } from '@/data/histologySlides';
import { DisclaimerBanner, PageHeader, ReferenceList, SliderField } from '@/components/ui';
import { assetUrl } from '@/utils/webgl';

function SlideViewer({
  slideId,
  zoom,
  focusBlur,
  showLabels,
  examMode,
}: {
  slideId: string;
  zoom: number;
  focusBlur: number;
  showLabels: boolean;
  examMode: boolean;
}) {
  const slide = HISTOLOGY_SLIDES.find((s) => s.id === slideId) ?? HISTOLOGY_SLIDES[0];
  if (!slide) return null;
  return (
    <div style={{ position: 'relative', overflow: 'hidden', borderRadius: 14, background: '#070b14', border: '1px solid var(--border-default)', height: 310, display: 'grid', placeItems: 'center' }}>
      <div style={{ transform: `scale(${zoom})`, filter: `blur(${focusBlur}px)`, transition: 'transform 0.15s ease', width: '100%', height: '100%', display: 'grid', placeItems: 'center' }}>
        {slide.imageFile ? (
          <img src={assetUrl(slide.imageFile)} alt={examMode ? 'Preparación histológica oculta' : slide.name} style={{ maxWidth: '100%', maxHeight: 300, objectFit: 'contain' }} />
        ) : (
          <svg viewBox="0 0 320 220" style={{ width: '90%', height: '90%' }} role="img" aria-label={slide.name}>
            <rect width="320" height="220" fill="#0d1526" />
            <circle cx="160" cy="110" r="34" fill="#398BFF" fillOpacity="0.32" stroke="#30D5FF" strokeWidth="2" />
            <circle cx="160" cy="110" r="13" fill="#905CFF" />
            {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
              <line
                key={deg}
                x1={160 + Math.cos((deg * Math.PI) / 180) * 34}
                y1={110 + Math.sin((deg * Math.PI) / 180) * 34}
                x2={160 + Math.cos((deg * Math.PI) / 180) * (deg === 0 ? 115 : 74)}
                y2={110 + Math.sin((deg * Math.PI) / 180) * 74}
                stroke="#2dd4bf"
                strokeWidth={deg === 0 ? 3.5 : 1.8}
              />
            ))}
            <text x="160" y="204" textAnchor="middle" fill="#9CA9BC" fontSize="10">
              Ilustración esquemática educativa · sin escala certificada
            </text>
          </svg>
        )}
      </div>
      {showLabels && !examMode && (
        <div style={{ position: 'absolute', left: 10, top: 10, display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          <span className={`nx-badge ${slide.sourceKind === 'documented' ? 'nx-badge-success' : 'nx-badge-violet'}`}>
            {slide.sourceKind === 'documented' ? 'Imagen / lámina documentada' : 'Esquema educativo'}
          </span>
          {slide.classicStains[0] && <span className="nx-badge">{slide.classicStains[0]}</span>}
        </div>
      )}
    </div>
  );
}

export default function HistologyModule() {
  const [selectedId, setSelectedId] = useState(HISTOLOGY_SLIDES[0]?.id ?? '');
  const [compareId, setCompareId] = useState<string | null>(null);
  const [zoom, setZoom] = useState(1);
  const [focusBlur, setFocusBlur] = useState(0);
  const [showLabels, setShowLabels] = useState(true);
  const [examMode, setExamMode] = useState(false);

  const slide = HISTOLOGY_SLIDES.find((s) => s.id === selectedId) ?? HISTOLOGY_SLIDES[0];

  return (
    <div>
      <PageHeader
        kicker="Módulo VII · Microscopio virtual"
        title="Neurohistología"
        subtitle="Neuronas, células gliales y arquitectura tisular con láminas históricas documentadas (Ramón y Cajal, dominio público), microscopía abierta y esquemas educativos."
        moduleId="histology"
        route="/histology"
        modelCategory="A"
        evidence="consolidada"
      />

      <DisclaimerBanner>
        Cada preparación indica si corresponde a una <strong>imagen/lámina documentada</strong> con licencia
        abierta o a una <strong>ilustración esquemática educativa</strong>. No se muestran barras de escala
        inventadas cuando la fuente original no certifica calibración micrométrica.
      </DisclaimerBanner>

      <div className="nx-split-side">
        <div className="nx-panel">
          <h2 className="nx-panel-title" style={{ marginBottom: 8 }}>Preparaciones ({HISTOLOGY_SLIDES.length})</h2>
          <div className="nx-list nx-scroll-box">
            {HISTOLOGY_SLIDES.map((s) => (
              <button key={s.id} type="button" className={`nx-list-btn ${s.id === selectedId ? 'active' : ''}`} onClick={() => setSelectedId(s.id)}>
                <span style={{ fontSize: '0.82rem' }}>{s.name}</span>
                <span className="nx-badge">{s.sourceKind === 'documented' ? 'Doc' : 'Esq'}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="nx-grid">
          <div className="nx-panel">
            <div className="nx-actions" style={{ marginBottom: 12 }}>
              <button type="button" className={`nx-btn nx-btn-sm ${showLabels ? 'nx-btn-active' : ''}`} onClick={() => setShowLabels((v) => !v)}>Etiquetas</button>
              <button type="button" className={`nx-btn nx-btn-sm ${examMode ? 'nx-btn-active' : ''}`} onClick={() => setExamMode((v) => !v)}>Modo examen</button>
              <button
                type="button"
                className={`nx-btn nx-btn-sm ${compareId ? 'nx-btn-active' : ''}`}
                onClick={() => setCompareId((c) => (c ? null : HISTOLOGY_SLIDES[1]?.id ?? null))}
              >
                <Columns2 size={14} /> {compareId ? 'Vista única' : 'Comparar tejidos'}
              </button>
              {compareId && (
                <select className="nx-select" style={{ width: 'auto' }} value={compareId} onChange={(e) => setCompareId(e.target.value)} aria-label="Segunda preparación">
                  {HISTOLOGY_SLIDES.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
                </select>
              )}
            </div>

            <div className={`nx-grid ${compareId ? 'nx-grid-2' : ''}`}>
              <SlideViewer slideId={selectedId} zoom={zoom} focusBlur={focusBlur} showLabels={showLabels} examMode={examMode} />
              {compareId && <SlideViewer slideId={compareId} zoom={zoom} focusBlur={focusBlur} showLabels={showLabels} examMode={examMode} />}
            </div>

            <div className="nx-grid nx-grid-2" style={{ marginTop: 14 }}>
              <SliderField label="Aumento simulado (zoom)" value={zoom} min={1} max={2.8} step={0.1} unit="×" onChange={setZoom} />
              <SliderField label="Enfoque micrométrico (desenfoque)" value={focusBlur} min={0} max={6} step={0.5} unit="px" onChange={setFocusBlur} />
            </div>
          </div>

          {slide && !examMode && (
            <div className="nx-panel nx-prose">
              <h2 className="nx-panel-title">{slide.name}</h2>
              <p><strong>Localización:</strong> {slide.location} · <strong>Escala:</strong> {slide.scaleNote}</p>
              <p>{slide.morphology}</p>
              <p><strong>Funciones:</strong> {slide.functions.join(' · ')}</p>
              <p><strong>Rasgos clave:</strong> {slide.keyFeatures.join(' · ')}</p>
              <p><strong>Correlatos clínicos:</strong> {slide.clinicalCorrelates.join(' · ')}</p>
              {slide.license && (
                <p className="nx-muted" style={{ fontSize: '0.78rem' }}>
                  Crédito: {slide.author || 'Dominio público'} · Licencia: {slide.license}
                  {slide.sourceUrl && (
                    <> · <a href={slide.sourceUrl} target="_blank" rel="noopener noreferrer">Fuente Wikimedia</a></>
                  )}
                </p>
              )}
              <ReferenceList refIds={slide.refIds} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
