import { useState } from 'react';
import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { BrainCanvas } from '@/anatomy/BrainCanvas';
import { findStructureByQuery } from '@/data/anatomyCatalog';
import { DisclaimerBanner, PageHeader, ReferenceList } from '@/components/ui';
import type { BrainCategoryKey } from '@/types/domain';

const VESSELS = [
  { name: 'Arteria carótida interna', query: 'Internal carotid', system: 'Anterior', territory: 'Origina ACA y ACM; aporta la mayor parte de la irrigación hemisférica anterior.', deficit: 'Isquemia extensa anterior o amaurosis fugaz (arteria oftálmica).' },
  { name: 'Arteria cerebral anterior (ACA)', query: 'Anterior cerebral artery', system: 'Anterior', territory: 'Cara medial de lóbulos frontal y parietal (corteza de pierna y pie).', deficit: 'Hemiparesia e hipoestesia contralateral de predominio crural (pierna) y abulia.' },
  { name: 'Arteria cerebral media (ACM)', query: 'middle cerebral artery', system: 'Anterior', territory: 'Convexidad lateral (cara, brazo, áreas del lenguaje, ínsula y ganglios basales vía lenticuloestriadas).', deficit: 'Hemiparesia faciobraquial contralateral, afasia (hemisferio dominante) o negligencia (no dominante).' },
  { name: 'Arteria cerebral posterior (ACP)', query: 'Posterior cerebral artery', system: 'Posterior', territory: 'Lóbulo occipital, cara inferior temporal y porción posterior del tálamo.', deficit: 'Hemianopsia homónima contralateral (a menudo con respeto macular).' },
  { name: 'Arteria basilar', query: 'Basilar artery', system: 'Posterior', territory: 'Puente, cerebelo y mesencéfalo (formada por unión de ambas vertebrales).', deficit: 'Afectación de pares craneales cruzados, vértigo, ataxia o alteración grave de conciencia.' },
  { name: 'Arterias vertebrales', query: 'Vertebral artery', system: 'Posterior', territory: 'Bulbo raquídeo y cerebelo inferior (PICA).', deficit: 'Síndrome bulbar lateral (Wallenberg) entre otros cuadros.' },
  { name: 'Seno sagital superior', query: 'Superior sagittal sinus', system: 'Venoso', territory: 'Drena sangre venosa cortical superior y recibe LCR de las granulaciones aracnoideas.', deficit: 'La trombosis puede producir cefalea intensa, crisis e infartos venosos.' },
];

const AUTOREG = Array.from({ length: 16 }, (_, i) => {
  const map = 30 + i * 12;
  const cbf = map < 60 ? 50 * (map / 60) : map <= 150 ? 50 : 50 + (map - 150) * 0.6;
  return { map, cbf: Number(cbf.toFixed(1)) };
});

const VIS: Record<BrainCategoryKey, boolean> = {
  arteries: true, veins_sinuses: true, cortex: true,
  brainstem: false, cerebellum: false, diencephalon: false, deep_grey: false,
  white_matter: false, tracts: false, ventricles: false, cranial_nerves: false, meninges_dura: false,
};

export default function VascularModule() {
  const [idx, setIdx] = useState(2);
  const [showVeins, setShowVeins] = useState(true);
  const [showCortex, setShowCortex] = useState(true);
  const v = VESSELS[idx];
  const hit = findStructureByQuery(v.query);

  return (
    <div>
      <PageHeader
        kicker="Módulo XVI · Irrigación y drenaje"
        title="Vascularización cerebral 3D"
        subtitle="Circulación anterior y posterior, Polígono de Willis, senos venosos durales, territorios arteriales y fundamentos de autorregulación cerebral."
        moduleId="vascular"
        route="/vascular"
        modelCategory="A"
        evidence="consolidada"
      />

      <DisclaimerBanner>
        Mallas vasculares educativas de Z-Anatomy / BodyParts3D (CC BY-SA 4.0). Un porcentaje alto de la
        población presenta variantes anatómicas en el Polígono de Willis; esta vista no predice perfusión individual.
      </DisclaimerBanner>

      <div className="nx-split-main">
        <div className="nx-grid">
          <div className="nx-actions">
            <button type="button" className={`nx-btn nx-btn-sm ${showVeins ? 'nx-btn-active' : ''}`} onClick={() => setShowVeins((x) => !x)}>Senos venosos</button>
            <button type="button" className={`nx-btn nx-btn-sm ${showCortex ? 'nx-btn-active' : ''}`} onClick={() => setShowCortex((x) => !x)}>Corteza translúcida</button>
          </div>
          <BrainCanvas visibleCategories={{ ...VIS, veins_sinuses: showVeins, cortex: showCortex }} cortexOpacity={0.14} selectedId={hit?.id ?? null} showLabels />

          <div className="nx-panel">
            <h2 className="nx-panel-title" style={{ marginBottom: 8 }}>Curva clásica de autorregulación cerebral (conceptual)</h2>
            <div style={{ width: '100%', height: 185 }}>
              <ResponsiveContainer>
                <LineChart data={AUTOREG}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(156,169,188,0.14)" />
                  <XAxis dataKey="map" stroke="#9CA9BC" fontSize={11} unit=" mmHg" />
                  <YAxis stroke="#9CA9BC" fontSize={11} domain={[0, 90]} />
                  <Tooltip contentStyle={{ background: '#090F1E', border: '1px solid rgba(255,255,255,0.14)', borderRadius: 10 }} />
                  <Line type="monotone" dataKey="cbf" name="FSC (mL/100g/min)" stroke="#30D5FF" strokeWidth={2.2} dot={false} isAnimationActive={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
            <p className="nx-muted" style={{ fontSize: '0.78rem', marginBottom: 0 }}>
              Ilustración clásica: en adultos sanos normotensos el flujo sanguíneo cerebral (FSC) se mantiene
              relativamente estable en un rango intermedio de presión arterial media (~60–150 mmHg, desplazable en hipertensión crónica).
            </p>
          </div>
        </div>

        <div className="nx-panel">
          <h2 className="nx-panel-title" style={{ marginBottom: 10 }}>Arterias y senos principales</h2>
          <div className="nx-list">
            {VESSELS.map((item, i) => (
              <button key={item.name} type="button" className={`nx-list-btn ${i === idx ? 'active' : ''}`} onClick={() => setIdx(i)}>
                <span style={{ fontSize: '0.84rem' }}>{item.name}</span>
                <span className="nx-badge">{item.system}</span>
              </button>
            ))}
          </div>
          <div className="nx-prose" style={{ marginTop: 14 }}>
            <h3>{v.name}</h3>
            <p><strong>Territorio:</strong> {v.territory}</p>
            <p><strong>Asociación clásica de oclusión:</strong> {v.deficit}</p>
          </div>
          <ReferenceList refIds={['nbk-534861', 'openstax-13-3', 'nbk-499997']} />
        </div>
      </div>
    </div>
  );
}
