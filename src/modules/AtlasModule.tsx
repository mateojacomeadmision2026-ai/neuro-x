import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Bookmark,
  BookmarkCheck,
  Camera,
  Eye,
  EyeOff,
  Focus,
  RotateCcw,
  Tag,
} from 'lucide-react';
import { BrainCanvas } from '@/anatomy/BrainCanvas';
import {
  ANATOMY_STRUCTURES,
  BRAIN_CATEGORY_META,
  BRODMANN_AREAS,
  findStructureByQuery,
  FUNCTIONAL_NETWORKS,
} from '@/data/anatomyCatalog';
import {
  DisclaimerBanner,
  EvidenceBadge,
  ModelCategoryBadge,
  PageHeader,
  ReferenceList,
  SliderField,
} from '@/components/ui';
import { useNeuroStore } from '@/stores/useNeuroStore';
import type { BrainCategoryKey } from '@/types/domain';

const DEFAULT_VISIBLE = Object.fromEntries(
  (Object.keys(BRAIN_CATEGORY_META) as BrainCategoryKey[]).map((k) => [
    k,
    BRAIN_CATEGORY_META[k].defaultVisible,
  ]),
) as Record<BrainCategoryKey, boolean>;

const STRUCTURE_MAP = new Map(ANATOMY_STRUCTURES.map((s) => [s.id, s]));

export default function AtlasModule() {
  const [tab, setTab] = useState<'atlas' | 'brodmann' | 'homunculo' | 'redes'>('atlas');
  const [visibleCats, setVisibleCats] = useState<Record<BrainCategoryKey, boolean>>(DEFAULT_VISIBLE);
  const [selectedId, setSelectedId] = useState<number | null>(
    () => findStructureByQuery('Precentral gyrus')?.id ?? ANATOMY_STRUCTURES[0]?.id ?? null,
  );
  const [isolatedId, setIsolatedId] = useState<number | null>(null);
  const [hiddenIds, setHiddenIds] = useState<Set<number>>(() => new Set());
  const [cortexOpacity, setCortexOpacity] = useState(1);
  const [globalOpacity, setGlobalOpacity] = useState(1);
  const [explode, setExplode] = useState(0);
  const [clipAxial, setClipAxial] = useState(1);
  const [clipCoronal, setClipCoronal] = useState(1);
  const [clipSagittal, setClipSagittal] = useState(1);
  const [showLabels, setShowLabels] = useState(true);
  const [examMode, setExamMode] = useState(false);
  const [bilateral, setBilateral] = useState(false);
  const [showSpinal, setShowSpinal] = useState(false);
  const [force2D, setForce2D] = useState(false);
  const [resetSignal, setResetSignal] = useState(0);
  const [query, setQuery] = useState('');
  const [catFilter, setCatFilter] = useState<string>('all');
  const [selectionHistory, setSelectionHistory] = useState<number[]>([]);
  const [quizPick, setQuizPick] = useState<number | null>(null);
  const [meshCount, setMeshCount] = useState<number>(ANATOMY_STRUCTURES.length);
  const [brodIdx, setBrodIdx] = useState(0);
  const [homType, setHomType] = useState<'motor' | 'sensitivo'>('motor');
  const captureRef = useRef<(() => string | null) | null>(null);

  const { atlasFocusQuery, setAtlasFocusQuery, bookmarks, toggleBookmark } = useNeuroStore();

  useEffect(() => {
    if (!atlasFocusQuery) return;
    const hit = findStructureByQuery(atlasFocusQuery);
    if (hit) {
      setSelectedId(hit.id);
      setVisibleCats((prev) => ({ ...prev, [hit.category]: true }));
      if (hit.category !== 'cortex') setCortexOpacity(0.24);
      setTab('atlas');
    }
    setAtlasFocusQuery(null);
  }, [atlasFocusQuery, setAtlasFocusQuery]);

  const handleSelect = (id: number | null) => {
    setSelectedId(id);
    setQuizPick(null);
    if (id != null) {
      setSelectionHistory((h) => [id, ...h.filter((x) => x !== id)].slice(0, 8));
    }
  };

  const selected = selectedId != null ? STRUCTURE_MAP.get(selectedId) ?? null : null;

  const filteredList = useMemo(() => {
    const q = query.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    return ANATOMY_STRUCTURES.filter((s) => {
      if (catFilter !== 'all' && s.category !== catFilter) return false;
      if (!q) return true;
      const hay = `${s.spanishLabel} ${s.label} ${s.region}`.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
      return hay.includes(q);
    }).slice(0, 80);
  }, [query, catFilter]);

  const restoreAll = () => {
    setVisibleCats(DEFAULT_VISIBLE);
    setIsolatedId(null);
    setHiddenIds(new Set());
    setCortexOpacity(1);
    setGlobalOpacity(1);
    setExplode(0);
    setClipAxial(1);
    setClipCoronal(1);
    setClipSagittal(1);
    setBilateral(false);
    setResetSignal((n) => n + 1);
  };

  const takeSnapshot = () => {
    const url = captureRef.current?.();
    if (!url) return;
    const a = document.createElement('a');
    a.href = url;
    a.download = `neuro-x-atlas-${selected?.id ?? 'vista'}.png`;
    a.click();
  };

  const isSaved = selected ? bookmarks.some((b) => b.id === `str-${selected.id}`) : false;
  const activeBrod = BRODMANN_AREAS[brodIdx] ?? BRODMANN_AREAS[0];

  return (
    <div>
      <PageHeader
        kicker="Módulo I · Motor anatómico 3D"
        title="Neuroanatomía macroscópica"
        subtitle={`${meshCount} estructuras humanas segmentadas (TA2) con selección individual, aislamiento, cortes anatómicos, vista explotada, modo examen, áreas de Brodmann y redes funcionales.`}
        moduleId="atlas"
        route="/atlas"
        modelCategory="A"
        evidence="consolidada"
      />

      <DisclaimerBanner>
        <strong>Fidelidad y atribución:</strong> Mallas derivadas de Z-Anatomy / BodyParts3D (DBCLS) bajo
        licencia <strong>CC BY-SA 4.0</strong>. Los núcleos subcorticales finos y tractos de sustancia
        blanca provienen de atlas MNI abiertos (CIT168, Najdenovska 2018, Neudorfer 2020, HCP1065) con
        registro educativo aproximado (~7 mm). No apto para planificación clínica ni quirúrgica.
      </DisclaimerBanner>

      <div className="nx-tabs" role="tablist">
        <button type="button" role="tab" aria-selected={tab === 'atlas'} className={`nx-tab ${tab === 'atlas' ? 'active' : ''}`} onClick={() => setTab('atlas')}>Atlas 3D ({ANATOMY_STRUCTURES.length})</button>
        <button type="button" role="tab" aria-selected={tab === 'brodmann'} className={`nx-tab ${tab === 'brodmann' ? 'active' : ''}`} onClick={() => setTab('brodmann')}>Áreas de Brodmann</button>
        <button type="button" role="tab" aria-selected={tab === 'homunculo'} className={`nx-tab ${tab === 'homunculo' ? 'active' : ''}`} onClick={() => setTab('homunculo')}>Homúnculos</button>
        <button type="button" role="tab" aria-selected={tab === 'redes'} className={`nx-tab ${tab === 'redes' ? 'active' : ''}`} onClick={() => setTab('redes')}>Redes y lateralización</button>
      </div>

      {tab === 'atlas' && (
        <div className="nx-split-main">
          <div className="nx-grid">
            <div className="nx-actions">
              <button type="button" className={`nx-btn nx-btn-sm ${showLabels ? 'nx-btn-active' : ''}`} onClick={() => setShowLabels((v) => !v)}>
                <Tag size={14} /> Etiquetas
              </button>
              <button type="button" className={`nx-btn nx-btn-sm ${examMode ? 'nx-btn-active' : ''}`} onClick={() => setExamMode((v) => !v)}>
                Modo examen {examMode ? 'ON' : 'OFF'}
              </button>
              <button type="button" className={`nx-btn nx-btn-sm ${bilateral ? 'nx-btn-active' : ''}`} onClick={() => setBilateral((v) => !v)}>
                Comparar hemisferios
              </button>
              <button type="button" className={`nx-btn nx-btn-sm ${showSpinal ? 'nx-btn-active' : ''}`} onClick={() => setShowSpinal((v) => !v)}>
                Médula cervical (esq.)
              </button>
              <button type="button" className="nx-btn nx-btn-sm" onClick={takeSnapshot}>
                <Camera size={14} /> Captura PNG
              </button>
              <button type="button" className="nx-btn nx-btn-sm" onClick={restoreAll}>
                <RotateCcw size={14} /> Restaurar
              </button>
              <button type="button" className="nx-btn nx-btn-sm" style={{ marginLeft: 'auto' }} onClick={() => setForce2D((v) => !v)}>
                {force2D ? 'Ver en 3D' : 'Alternativa 2D'}
              </button>
            </div>

            <BrainCanvas
              visibleCategories={visibleCats}
              selectedId={selectedId}
              isolatedId={isolatedId}
              hiddenIds={hiddenIds}
              onSelect={handleSelect}
              onSelectQuery={(q) => {
                const hit = findStructureByQuery(q);
                if (hit) handleSelect(hit.id);
              }}
              cortexOpacity={cortexOpacity}
              globalOpacity={globalOpacity}
              explodeFactor={explode}
              clipAxial={clipAxial}
              clipCoronal={clipCoronal}
              clipSagittal={clipSagittal}
              showLabels={showLabels}
              examMode={examMode}
              bilateralCompare={bilateral}
              resetSignal={resetSignal}
              showSchematicSpinal={showSpinal}
              force2D={force2D}
              labelLookup={(id, fb) => STRUCTURE_MAP.get(id)?.spanishLabel ?? fb}
              onCaptureRef={(fn) => { captureRef.current = fn; }}
              onMeshCount={setMeshCount}
            />

            <div className="nx-grid nx-grid-2">
              <div className="nx-panel">
                <h2 className="nx-panel-title" style={{ marginBottom: 10 }}>Transparencia, explosión y cortes</h2>
                <SliderField label="Opacidad corteza" value={Math.round(cortexOpacity * 100)} min={5} max={100} unit="%" onChange={(v) => setCortexOpacity(v / 100)} />
                <SliderField label="Opacidad global" value={Math.round(globalOpacity * 100)} min={15} max={100} unit="%" onChange={(v) => setGlobalOpacity(v / 100)} />
                <SliderField label="Vista explotada" value={Math.round(explode * 100)} min={0} max={100} unit="%" onChange={(v) => setExplode(v / 100)} />
                <SliderField label="Corte axial (S→I)" value={Math.round(clipAxial * 100)} min={-100} max={100} unit="%" onChange={(v) => setClipAxial(v / 100)} />
                <SliderField label="Corte coronal (A→P)" value={Math.round(clipCoronal * 100)} min={-100} max={100} unit="%" onChange={(v) => setClipCoronal(v / 100)} />
                <SliderField label="Corte sagital (I→D)" value={Math.round(clipSagittal * 100)} min={-100} max={100} unit="%" onChange={(v) => setClipSagittal(v / 100)} />
              </div>

              <div className="nx-panel">
                <h2 className="nx-panel-title" style={{ marginBottom: 10 }}>Capas anatómicas (12)</h2>
                <div className="nx-list nx-scroll-box" style={{ maxHeight: 290 }}>
                  {(Object.keys(BRAIN_CATEGORY_META) as BrainCategoryKey[]).map((key) => {
                    const meta = BRAIN_CATEGORY_META[key];
                    const on = visibleCats[key];
                    return (
                      <button
                        key={key}
                        type="button"
                        className={`nx-list-btn ${on ? 'active' : ''}`}
                        onClick={() => setVisibleCats((prev) => ({ ...prev, [key]: !prev[key] }))}
                        aria-pressed={on}
                      >
                        <span style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.82rem' }}>
                          <span style={{ width: 10, height: 10, borderRadius: 99, background: meta.color, opacity: on ? 1 : 0.25 }} />
                          {meta.label}
                        </span>
                        {on ? <Eye size={14} /> : <EyeOff size={14} />}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          <div className="nx-grid">
            <div className="nx-panel nx-prose">
              {selected ? (
                <>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8 }}>
                    <div>
                      <div className="nx-page-kicker">
                        {examMode ? 'Modo examen activo' : `${BRAIN_CATEGORY_META[selected.category]?.label} · ${selected.side === 'left' ? 'Izq.' : selected.side === 'right' ? 'Der.' : 'Mediano'}`}
                      </div>
                      <h2 className="nx-panel-title" style={{ fontSize: '1.22rem' }}>
                        {examMode ? '¿Qué estructura está resaltada?' : selected.spanishLabel}
                      </h2>
                      {!examMode && (
                        <div className="nx-muted" style={{ fontSize: '0.78rem' }}>TA2 / inglés: {selected.label}</div>
                      )}
                    </div>
                    {!examMode && (
                      <button
                        type="button"
                        className={`nx-icon-btn ${isSaved ? 'nx-btn-active' : ''}`}
                        onClick={() =>
                          toggleBookmark({
                            id: `str-${selected.id}`,
                            title: selected.spanishLabel,
                            route: '/atlas',
                            kind: 'estructura',
                          })
                        }
                        aria-label="Guardar estructura"
                      >
                        {isSaved ? <BookmarkCheck size={16} /> : <Bookmark size={16} />}
                      </button>
                    )}
                  </div>

                  <div className="nx-actions" style={{ margin: '10px 0' }}>
                    <button
                      type="button"
                      className={`nx-btn nx-btn-sm ${isolatedId === selected.id ? 'nx-btn-active' : ''}`}
                      onClick={() => setIsolatedId((cur) => (cur === selected.id ? null : selected.id))}
                    >
                      <Focus size={14} /> {isolatedId === selected.id ? 'Quitar aislamiento' : 'Aislar'}
                    </button>
                    <button
                      type="button"
                      className="nx-btn nx-btn-sm"
                      onClick={() => {
                        const next = new Set(hiddenIds);
                        next.add(selected.id);
                        setHiddenIds(next);
                        setSelectedId(null);
                      }}
                    >
                      <EyeOff size={14} /> Ocultar
                    </button>
                  </div>

                  {!examMode && (
                    <>
                      <div className="nx-chip-row" style={{ marginBottom: 10 }}>
                        <ModelCategoryBadge category={selected.modelCategory} />
                        <EvidenceBadge level={selected.evidence} />
                      </div>
                      <h3>Localización</h3>
                      <p>{selected.location}</p>
                      <h3>Función</h3>
                      <p>{selected.functionSummary}</p>
                      <h3>Relaciones anatómicas</h3>
                      <p>{selected.relations}</p>
                      <h3>Conexiones</h3>
                      <p>{selected.connections}</p>
                      <h3>Irrigación</h3>
                      <p>{selected.bloodSupply}</p>
                      <h3>Relevancia clínica</h3>
                      <p>{selected.clinicalRelevance}</p>
                      {selected.selfCheck && (
                        <div className="nx-panel nx-panel-tight" style={{ marginTop: 12 }}>
                          <strong style={{ fontSize: '0.84rem' }}>Autoevaluación rápida</strong>
                          <p style={{ fontSize: '0.82rem', marginTop: 4 }}>{selected.selfCheck.question}</p>
                          <div className="nx-list">
                            {selected.selfCheck.options.map((o, i) => (
                              <button
                                key={o}
                                type="button"
                                className={`nx-list-btn ${quizPick === i ? (i === selected.selfCheck!.correctIndex ? 'nx-btn-active' : 'nx-btn-danger') : ''}`}
                                onClick={() => setQuizPick(i)}
                              >
                                <span style={{ fontSize: '0.8rem' }}>{o}</span>
                              </button>
                            ))}
                          </div>
                          {quizPick !== null && (
                            <p style={{ fontSize: '0.78rem', marginTop: 6, marginBottom: 0 }}>{selected.selfCheck.explanation}</p>
                          )}
                        </div>
                      )}
                      <div className="nx-muted" style={{ fontSize: '0.74rem', marginTop: 10 }}>
                        Fuente de malla: {selected.source}
                      </div>
                      <ReferenceList refIds={selected.refIds} />
                    </>
                  )}
                  {examMode && (
                    <p>Desactiva «Modo examen» para revelar el nombre, la jerarquía TA2 y la ficha funcional.</p>
                  )}
                </>
              ) : (
                <p>Selecciona cualquier estructura en el visor o en el buscador inferior.</p>
              )}
            </div>

            <div className="nx-panel">
              <h2 className="nx-panel-title" style={{ marginBottom: 8 }}>Buscador de estructuras ({ANATOMY_STRUCTURES.length})</h2>
              <div style={{ display: 'flex', gap: 8, marginBottom: 8 }}>
                <input className="nx-input" placeholder="Buscar ej. hipocampo, tálamo…" value={query} onChange={(e) => setQuery(e.target.value)} aria-label="Buscar estructura anatómica" />
                <select className="nx-select" style={{ width: 135 }} value={catFilter} onChange={(e) => setCatFilter(e.target.value)} aria-label="Filtrar por capa">
                  <option value="all">Todas</option>
                  {(Object.keys(BRAIN_CATEGORY_META) as BrainCategoryKey[]).map((k) => (
                    <option key={k} value={k}>{BRAIN_CATEGORY_META[k].label.split(' ')[0]}</option>
                  ))}
                </select>
              </div>
              <div className="nx-list nx-scroll-box" style={{ maxHeight: 240 }}>
                {filteredList.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    className={`nx-list-btn ${selectedId === s.id ? 'active' : ''}`}
                    onClick={() => {
                      setVisibleCats((prev) => ({ ...prev, [s.category]: true }));
                      if (s.category !== 'cortex' && cortexOpacity > 0.35) setCortexOpacity(0.26);
                      handleSelect(s.id);
                    }}
                  >
                    <span style={{ fontSize: '0.8rem' }}>{s.spanishLabel}</span>
                    <span className="nx-muted" style={{ fontSize: '0.7rem' }}>
                      {s.side === 'left' ? 'I' : s.side === 'right' ? 'D' : 'M'}
                    </span>
                  </button>
                ))}
              </div>
              {selectionHistory.length > 1 && (
                <div style={{ marginTop: 10 }}>
                  <div className="nx-muted" style={{ fontSize: '0.72rem', marginBottom: 4 }}>Historial de selección</div>
                  <div className="nx-chip-row">
                    {selectionHistory.slice(0, 5).map((id) => {
                      const st = STRUCTURE_MAP.get(id);
                      return st ? (
                        <button key={id} type="button" className="nx-btn nx-btn-sm" onClick={() => handleSelect(id)}>
                          {st.spanishLabel.slice(0, 20)}
                        </button>
                      ) : null;
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {tab === 'brodmann' && (
        <div className="nx-split-side">
          <div className="nx-panel">
            <h2 className="nx-panel-title" style={{ marginBottom: 8 }}>Áreas citoarquitectónicas clave</h2>
            <div className="nx-list nx-scroll-box">
              {BRODMANN_AREAS.map((b, i) => (
                <button key={b.code} type="button" className={`nx-list-btn ${i === brodIdx ? 'active' : ''}`} onClick={() => setBrodIdx(i)}>
                  <span style={{ fontSize: '0.82rem' }}><strong>AB {b.code}</strong> · {b.name}</span>
                </button>
              ))}
            </div>
          </div>
          {activeBrod && (
            <div className="nx-panel nx-prose">
              <div className="nx-badge nx-badge-blue" style={{ marginBottom: 8 }}>{activeBrod.lobe}</div>
              <h2 className="nx-panel-title" style={{ fontSize: '1.3rem' }}>Área de Brodmann {activeBrod.code}: {activeBrod.name}</h2>
              <h3>Función principal</h3>
              <p>{activeBrod.function}</p>
              <h3>Correlación de lesión</h3>
              <p>{activeBrod.lesion}</p>
              <svg viewBox="0 0 420 260" style={{ width: '100%', maxWidth: 420, marginTop: 12, background: 'var(--bg-deep)', borderRadius: 12 }}>
                <path d="M90 170 C76 96, 150 42, 238 42 C320 42, 368 92, 356 164 C346 212, 272 224, 210 202 C156 214, 102 204, 90 170 Z" fill="rgba(57,139,255,0.16)" stroke="#398BFF" />
                {BRODMANN_AREAS.map((b, i) => {
                  const sx = 86 + (b.x / 100) * 268;
                  const sy = 44 + (b.y / 100) * 164;
                  return (
                    <g key={b.code} style={{ cursor: 'pointer' }} onClick={() => setBrodIdx(i)}>
                      <circle cx={sx} cy={sy} r={i === brodIdx ? 11 : 7} fill={i === brodIdx ? '#30D5FF' : '#905CFF'} fillOpacity={i === brodIdx ? 0.9 : 0.45} />
                      <text x={sx} y={sy + 3} textAnchor="middle" fill="#05070D" fontSize="6.5" fontWeight="700">{b.code.split(/[-–,]/)[0]}</text>
                    </g>
                  );
                })}
              </svg>
            </div>
          )}
        </div>
      )}

      {tab === 'homunculo' && (
        <div className="nx-panel">
          <div className="nx-panel-header">
            <h2 className="nx-panel-title">Representación somatotópica cortical (esquema conceptual)</h2>
            <div className="nx-actions">
              <button type="button" className={`nx-btn nx-btn-sm ${homType === 'motor' ? 'nx-btn-active' : ''}`} onClick={() => setHomType('motor')}>Motor (M1 · AB 4)</button>
              <button type="button" className={`nx-btn nx-btn-sm ${homType === 'sensitivo' ? 'nx-btn-active' : ''}`} onClick={() => setHomType('sensitivo')}>Sensitivo (S1 · AB 3,1,2)</button>
            </div>
          </div>
          <p className="nx-secondary" style={{ fontSize: '0.88rem' }}>
            La extensión cortical asignada a cada parte del cuerpo refleja su <strong>densidad de inervación y precisión</strong> (manos, labios, lengua), no su tamaño físico. De medial a lateral:
          </p>
          <div className="nx-grid nx-grid-4">
            {[
              { seg: 'Cara medial (ACA)', body: 'Pie, dedos del pie, pierna', size: '20%' },
              { seg: 'Borde superior (ACA/ACM)', body: 'Cadera, tronco, hombro', size: '12%' },
              { seg: 'Convexidad media (ACM)', body: 'Brazo, mano y dedos (especialmente pulgar)', size: '38%' },
              { seg: 'Convexidad inferior (ACM)', body: 'Cara, labios, lengua y laringe', size: '30%' },
            ].map((item) => (
              <div key={item.seg} className="nx-panel nx-panel-tight">
                <div className="nx-badge nx-badge-blue" style={{ marginBottom: 6 }}>{item.seg}</div>
                <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>{item.body}</div>
                <div className="nx-progress-bar" style={{ marginTop: 10 }}>
                  <div className="nx-progress-fill" style={{ width: item.size, background: homType === 'motor' ? '#398BFF' : '#30D5FF' }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'redes' && (
        <div>
          <DisclaimerBanner tone="warning">
            <strong>Mito desacreditado:</strong> Es falso que el hemisferio izquierdo sea exclusivamente
            «lógico» y el derecho exclusivamente «creativo». Aunque existe <em>lateralización relativa</em>
            (p. ej., lenguaje sintáctico en hemisferio izquierdo en la mayoría de personas), las funciones
            complejas —incluida la creatividad y las matemáticas— emergen de <strong>redes distribuidas bilaterales</strong>.
          </DisclaimerBanner>
          <div className="nx-grid nx-grid-2">
            {FUNCTIONAL_NETWORKS.map((net) => (
              <div key={net.id} className="nx-panel nx-panel-tight nx-prose">
                <h3 style={{ marginTop: 0 }}>{net.name} ({net.acronym})</h3>
                <p><strong>Nodos clave:</strong> {net.coreNodes.join(' · ')}</p>
                <p>{net.functionSummary}</p>
                <p style={{ marginBottom: 0, fontSize: '0.82rem' }}>{net.distributedNote}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
