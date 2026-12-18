import { useState } from 'react';
import { SpinalCord3DCanvas, type SpinalRegionKey } from '@/anatomy/SpinalCord3DCanvas';
import { DisclaimerBanner, PageHeader, ReferenceList } from '@/components/ui';

const LEVEL_INFO: Record<SpinalRegionKey, { title: string; ratio: string; grayShape: string; keyTracts: string; note: string; scaleW: number; hasLateralHorn: boolean }> = {
  cervical: { title: 'Nivel cervical (C1–C8)', ratio: 'Máxima proporción de sustancia blanca', grayShape: 'Asta anterior ancha (intumescencia cervical para miembros superiores).', keyTracts: 'Presentes fascículos grácil y cuneiforme.', note: 'C3–C5 originan el nervio frénico (diafragma); lesiones en C4 o superiores pueden comprometer la ventilación.', scaleW: 1.12, hasLateralHorn: false },
  toracica: { title: 'Nivel torácico (T1–T12)', ratio: 'Alta sustancia blanca, asta gris estrecha', grayShape: 'Presencia característica de asta lateral (neuronas simpáticas preganglionares T1–L2).', keyTracts: 'Columna de Clarke prominente; grácil (y cuneiforme sobre T6).', note: 'Inerva musculatura intercostal, abdominal y eferencias simpáticas viscerales.', scaleW: 0.92, hasLateralHorn: true },
  lumbar: { title: 'Nivel lumbar (L1–L5)', ratio: 'Sustancia gris abundante', grayShape: 'Astas anteriores y posteriores amplias (intumescencia lumbosacra).', keyTracts: 'Solo fascículo grácil en columnas dorsales.', note: 'Control motor de miembros inferiores; el cono medular suele terminar alrededor de L1–L2 en adultos.', scaleW: 1.04, hasLateralHorn: false },
  sacra: { title: 'Nivel sacro (S1–S5)', ratio: 'Predominio relativo de sustancia gris', grayShape: 'Astas muy gruesas respecto al cordón de sustancia blanca.', keyTracts: 'Fibras ascendentes iniciales; núcleos parasimpáticos sacros (S2–S4).', note: 'Regulación vesical, intestinal y función sexual.', scaleW: 0.84, hasLateralHorn: true },
  coccigea: { title: 'Segmento coccígeo (Co1) y cola de caballo', ratio: 'Raíces nerviosas en el saco dural', grayShape: 'Debajo del cono medular descienden las raíces lumbosacras (cauda equina) alrededor del filum terminale.', keyTracts: 'Fibras de neurona motora inferior y sensitivas radiculares.', note: 'Las punciones lumbares se realizan por debajo del cono medular (p. ej. L3–L4 o L4–L5).', scaleW: 0.65, hasLateralHorn: false },
};

type LesionKey = 'none' | 'complete' | 'brown' | 'anterior' | 'central' | 'posterior';
const LESIONS: Record<LesionKey, { name: string; affected: string; motor: string; painTemp: string; vibProp: string }> = {
  none: { name: 'Sin lesión', affected: 'Todas las vías íntegras.', motor: 'Conservada', painTemp: 'Conservada', vibProp: 'Conservada' },
  complete: { name: 'Sección medular completa', affected: 'Sustancia gris y blanca bilateral por debajo del nivel.', motor: 'Parálisis bilateral bajo la lesión', painTemp: 'Pérdida bilateral bajo la lesión', vibProp: 'Pérdida bilateral bajo la lesión' },
  brown: { name: 'Hemisección (Brown-Séquard)', affected: 'Mitad izquierda de la médula.', motor: 'Debilidad ipsilateral (NMS bajo nivel)', painTemp: 'Pérdida contralateral (1–2 niveles abajo)', vibProp: 'Pérdida ipsilateral bajo el nivel' },
  anterior: { name: 'Síndrome cordonal anterior', affected: 'Dos tercios anteriores (arteria espinal anterior).', motor: 'Parálisis bilateral bajo la lesión', painTemp: 'Pérdida bilateral bajo la lesión', vibProp: 'Relativamente preservadas' },
  central: { name: 'Síndrome medular central', affected: 'Centro medular (comisura blanca anterior y fibras cervicales mediales).', motor: 'Debilidad mayor en brazos que en piernas', painTemp: 'Pérdida en capa (típica cervical)', vibProp: 'Usualmente preservadas' },
  posterior: { name: 'Síndrome cordonal posterior', affected: 'Columnas dorsales (grácil/cuneiforme).', motor: 'Conservada', painTemp: 'Conservada', vibProp: 'Pérdida bilateral (ataxia sensitiva, Romberg +)' },
};

export default function SpinalCordModule() {
  const [region, setRegion] = useState<SpinalRegionKey>('cervical');
  const [showMeninges, setShowMeninges] = useState(true);
  const [lesion, setLesion] = useState<LesionKey>('none');
  const [force2D, setForce2D] = useState(false);

  const info = LEVEL_INFO[region];
  const les = LESIONS[lesion];

  return (
    <div>
      <PageHeader
        kicker="Módulo III · Médula espinal"
        title="Médula espinal interactiva"
        subtitle="Segmentos cervicales, torácicos, lumbares, sacros y coccígeo, cono medular, cola de caballo, cortes transversales y simulador conceptual de síndromes medulares."
        moduleId="spinal-cord"
        route="/spinal-cord"
        modelCategory="B"
        evidence="consolidada"
      />

      <DisclaimerBanner>
        Representación 3D y transversal simplificada (Categoría B). Los patrones de lesión ilustran
        correlaciones anatomoclínicas clásicas; los casos reales pueden presentar variabilidad parcial.
      </DisclaimerBanner>

      <div className="nx-split-main">
        <div className="nx-grid">
          <div className="nx-actions">
            {(Object.keys(LEVEL_INFO) as SpinalRegionKey[]).map((k) => (
              <button key={k} type="button" className={`nx-btn nx-btn-sm ${region === k ? 'nx-btn-active' : ''}`} onClick={() => setRegion(k)}>
                {LEVEL_INFO[k].title.split(' ')[1]}
              </button>
            ))}
            <button type="button" className="nx-btn nx-btn-sm" onClick={() => setShowMeninges((v) => !v)}>
              Meninges: {showMeninges ? 'Sí' : 'No'}
            </button>
            <button type="button" className="nx-btn nx-btn-sm" style={{ marginLeft: 'auto' }} onClick={() => setForce2D((v) => !v)}>
              {force2D ? '3D' : '2D'}
            </button>
          </div>
          <SpinalCord3DCanvas active={region} onSelect={setRegion} showMeninges={showMeninges} force2D={force2D} />

          <div className="nx-panel">
            <h2 className="nx-panel-title" style={{ marginBottom: 8 }}>Corte transversal y simulador de lesión</h2>
            <div className="nx-chip-row" style={{ marginBottom: 12 }}>
              {(Object.keys(LESIONS) as LesionKey[]).map((k) => (
                <button key={k} type="button" className={`nx-btn nx-btn-sm ${lesion === k ? 'nx-btn-active' : ''}`} onClick={() => setLesion(k)}>
                  {LESIONS[k].name}
                </button>
              ))}
            </div>
            <div className="nx-grid nx-grid-2" style={{ alignItems: 'center' }}>
              <svg viewBox="0 0 280 200" style={{ width: '100%', maxWidth: 300, margin: '0 auto', display: 'block' }} role="img" aria-label={`Corte transversal ${info.title}`}>
                {/* Meninges */}
                {showMeninges && <ellipse cx="140" cy="100" rx={116 * info.scaleW} ry="82" fill="none" stroke="#9CA9BC" strokeDasharray="4 3" opacity="0.45" />}
                {/* Sustancia blanca */}
                <ellipse cx="140" cy="100" rx={102 * info.scaleW} ry="70" fill="#dbe5f4" fillOpacity="0.16" stroke="#9CA9BC" strokeWidth="1.6" />
                {/* Sustancia gris (mariposa) */}
                <path
                  d={
                    info.hasLateralHorn
                      ? 'M 110 56 C 95 62, 102 88, 86 98 C 102 108, 92 136, 112 142 C 126 144, 128 112, 140 112 C 152 112, 154 144, 168 142 C 188 136, 178 108, 194 98 C 178 88, 185 62, 170 56 C 156 54, 152 88, 140 88 C 128 88, 124 54, 110 56 Z'
                      : 'M 106 54 C 88 64, 96 132, 112 144 C 128 148, 128 112, 140 112 C 152 112, 152 148, 168 144 C 184 132, 192 64, 174 54 C 158 50, 152 88, 140 88 C 128 88, 122 50, 106 54 Z'
                  }
                  fill="#64748b"
                  fillOpacity="0.58"
                  stroke="#cbd5e1"
                  strokeWidth="1.2"
                />
                {/* Conducto central */}
                <circle cx="140" cy="100" r="3" fill="#30D5FF" />

                {/* Tractos clave */}
                <ellipse cx="128" cy="50" rx="10" ry="12" fill="#30D5FF" fillOpacity="0.45" />
                <ellipse cx="152" cy="50" rx="10" ry="12" fill="#30D5FF" fillOpacity="0.45" />
                <ellipse cx="82" cy="84" rx="13" ry="16" fill="#398BFF" fillOpacity="0.45" />
                <ellipse cx="198" cy="84" rx="13" ry="16" fill="#398BFF" fillOpacity="0.45" />
                <ellipse cx="88" cy="126" rx="14" ry="11" fill="#fbbf24" fillOpacity="0.45" />
                <ellipse cx="192" cy="126" rx="14" ry="11" fill="#fbbf24" fillOpacity="0.45" />

                {/* Overlay lesión */}
                {lesion === 'complete' && <ellipse cx="140" cy="100" rx={102 * info.scaleW} ry="70" fill="#f87171" fillOpacity="0.45" />}
                {lesion === 'brown' && <rect x="25" y="25" width="115" height="150" fill="#f87171" fillOpacity="0.45" />}
                {lesion === 'anterior' && <rect x="25" y="92" width="230" height="84" fill="#f87171" fillOpacity="0.45" />}
                {lesion === 'central' && <ellipse cx="140" cy="100" rx="46" ry="30" fill="#f87171" fillOpacity="0.52" />}
                {lesion === 'posterior' && <rect x="106" y="28" width="68" height="44" rx="10" fill="#f87171" fillOpacity="0.55" />}

                <text x="140" y="18" textAnchor="middle" fill="#9CA9BC" fontSize="9.5">Posterior (dorsal)</text>
                <text x="140" y="190" textAnchor="middle" fill="#9CA9BC" fontSize="9.5">Anterior (ventral)</text>
              </svg>

              <div className="nx-prose">
                <h3>{les.name}</h3>
                <p><strong>Afectación:</strong> {les.affected}</p>
                <p><strong>Motor (corticoespinal):</strong> {les.motor}</p>
                <p><strong>Dolor y temperatura (espinotalámico):</strong> {les.painTemp}</p>
                <p><strong>Vibración y propiocepción (dorsal):</strong> {les.vibProp}</p>
                <div className="nx-chip-row" style={{ marginTop: 8 }}>
                  <span className="nx-badge nx-badge-blue">Azul: corticoespinal</span>
                  <span className="nx-badge" style={{ color: '#30D5FF' }}>Cian: col. dorsales</span>
                  <span className="nx-badge nx-badge-warning">Ámbar: espinotalámico</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="nx-panel nx-prose">
          <div className="nx-page-kicker">Nivel seleccionado</div>
          <h2 className="nx-panel-title" style={{ fontSize: '1.2rem' }}>{info.title}</h2>
          <h3>Relación sustancia blanca / gris</h3>
          <p>{info.ratio}</p>
          <h3>Morfología de las astas</h3>
          <p>{info.grayShape}</p>
          <h3>Tractos destacados</h3>
          <p>{info.keyTracts}</p>
          <h3>Correlación clínica</h3>
          <p>{info.note}</p>
          <h3>Meninges espinales</h3>
          <ul>
            <li><strong>Duramadre:</strong> saco fibroso externo; rodea la médula hasta S2.</li>
            <li><strong>Aracnoides:</strong> delimita el espacio subaracnoideo con LCR.</li>
            <li><strong>Piamadre:</strong> adherida a la superficie medular; forma ligamentos dentados y filum terminale.</li>
          </ul>
          <ReferenceList refIds={['nbk-544267', 'nbk-560721', 'openstax-13-2']} />
        </div>
      </div>
    </div>
  );
}
