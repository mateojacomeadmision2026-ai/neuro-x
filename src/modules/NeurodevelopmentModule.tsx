import { useState } from 'react';
import { DisclaimerBanner, PageHeader, ReferenceList } from '@/components/ui';

const STAGES = [
  { id: 'neurulacion', label: 'Neurulación', window: 'Semana 3–4 gestacional', summary: 'El ectodermo dorsal se engrosa formando la placa neural, que se pliega y cierra en el tubo neural; la cresta neural origina gran parte del SNP.', detail: 'Los defectos de cierre del tubo neural pueden causar anencefalia o espina bífida. La suplementación periconcepcional con folato reduce el riesgo.' },
  { id: 'vesiculas', label: 'Vesículas encefálicas', window: 'Semana 4–5 gestacional', summary: 'El extremo rostral forma prosencéfalo, mesencéfalo y rombencéfalo, que se subdividen en telencéfalo, diencéfalo, mesencéfalo, metencéfalo y mielencéfalo.', detail: 'Las cavidades internas de estas vesículas originan el sistema ventricular adulto y el conducto central medular.' },
  { id: 'proliferacion', label: 'Proliferación y diferenciación', window: 'Primer–segundo trimestre', summary: 'Las células progenitoras de la zona ventricular se dividen y se diferencian en neuronas y posteriormente en glía (astrocitos y oligodendrocitos).', detail: 'Gradientes de morfógenos (como SHH y BMP) establecen la identidad dorsal-ventral y regional.' },
  { id: 'migracion', label: 'Migración celular', window: 'Semanas 8–24 aprox.', summary: 'Las neuronas corticales migran radialmente guiadas por glía radial siguiendo un patrón de adentro hacia afuera (capas profundas primero).', detail: 'Alteraciones de la migración se asocian con malformaciones del desarrollo cortical como la lisencefalia o las heterotopias.' },
  { id: 'sinaptogenesis', label: 'Sinaptogénesis', window: 'Tercer trimestre a primera infancia', summary: 'Expansión intensa de contactos sinápticos impulsada inicialmente por programas genéticos y luego refinada por la experiencia sensorial.', detail: 'El calendario varía según la región: la corteza sensorial alcanza picos más tempranos que las cortezas asociativas prefrontales.' },
  { id: 'poda', label: 'Poda sináptica', window: 'Infancia y adolescencia', summary: 'Eliminación selectiva de sinapsis menos utilizadas con participación activa de la microglía, fortaleciendo circuitos más eficientes.', detail: 'Refleja especialización y refinamiento de redes; no equivale a "pérdida de inteligencia".' },
  { id: 'mielinizacion', label: 'Mielinización', window: 'Prenatal hasta adultez', summary: 'Oligodendrocitos envuelven axones aumentando la velocidad y eficiencia de conducción en tractos de sustancia blanca.', detail: 'Progresa de regiones caudales y sensorimotoras hacia tractos asociativos frontales; la mielina mantiene capacidad de remodelación adaptativa en la adultez.' },
  { id: 'infancia', label: 'Desarrollo infantil', window: 'Primeros años', summary: 'Rápida adquisición motora, lingüística y socioemocional sostenida por alta plasticidad dependiente de experiencia y entorno cuidador.', detail: 'La nutrición, el sueño y los vínculos seguros influyen de manera relevante en las trayectorias de desarrollo.' },
  { id: 'adolescencia', label: 'Adolescencia', window: 'Segunda década (rango variable)', summary: 'Reorganización de redes socioemocionales, de recompensa y de control cognitivo prefrontal.', detail: 'La variabilidad interindividual es amplia; no existe una fecha biológica única ni un umbral exacto (como "los 25 años exactos") en el que el cerebro "termine" de cambiar.' },
  { id: 'maduracion', label: 'Maduración y adultez', window: 'Adultez', summary: 'Estabilización relativa de redes a gran escala acompañada de neuroplasticidad sináptica y aprendizaje continuo a lo largo de la vida.', detail: 'El cerebro adulto conserva capacidad de adquirir habilidades, reorganizar mapas corticales y consolidar nuevas memorias.' },
  { id: 'envejecimiento', label: 'Envejecimiento saludable', window: 'Adultez tardía', summary: 'Cambios graduales variables en velocidad de procesamiento y volumen regional, a menudo con preservación del vocabulario y conocimiento semántico.', detail: 'El envejecimiento fisiológico difiere de las enfermedades neurodegenerativas. Factores vasculares, actividad física, sueño, audición y participación social se asocian con reserva cognitiva.' },
];

export default function NeurodevelopmentModule() {
  const [idx, setIdx] = useState(0);
  const st = STAGES[idx];

  return (
    <div>
      <PageHeader
        kicker="Módulo XXIX · Ciclo vital"
        title="Neurodesarrollo"
        subtitle="Línea temporal interactiva desde la neurulación embrionaria hasta el envejecimiento saludable, respetando la variabilidad individual."
        moduleId="neurodevelopment"
        route="/neurodevelopment"
        modelCategory="C"
        evidence="consolidada"
      />

      <DisclaimerBanner>
        Las ventanas temporales son <strong>rangos aproximados y variables entre personas</strong>. No
        existen edades universales exactas que definan un límite rígido de maduración cerebral.
      </DisclaimerBanner>

      <div className="nx-panel" style={{ marginBottom: 18 }}>
        <div className="nx-chip-row" style={{ marginBottom: 14 }}>
          {STAGES.map((s, i) => (
            <button key={s.id} type="button" className={`nx-btn nx-btn-sm ${i === idx ? 'nx-btn-active' : ''}`} onClick={() => setIdx(i)}>
              {i + 1}. {s.label}
            </button>
          ))}
        </div>
        <div className="nx-progress-bar">
          <div className="nx-progress-fill" style={{ width: `${((idx + 1) / STAGES.length) * 100}%` }} />
        </div>
      </div>

      <div className="nx-grid nx-grid-2">
        <div className="nx-panel nx-prose">
          <div className="nx-badge nx-badge-blue" style={{ marginBottom: 8 }}>{st.window}</div>
          <h2 className="nx-panel-title" style={{ fontSize: '1.35rem' }}>{st.label}</h2>
          <p style={{ fontSize: '0.95rem', color: 'var(--text-primary)', marginTop: 10 }}>{st.summary}</p>
          <p>{st.detail}</p>
          <div className="nx-actions" style={{ marginTop: 16 }}>
            <button type="button" className="nx-btn nx-btn-sm" disabled={idx === 0} onClick={() => setIdx((i) => i - 1)}>Etapa anterior</button>
            <button type="button" className="nx-btn nx-btn-sm nx-btn-primary" disabled={idx === STAGES.length - 1} onClick={() => setIdx((i) => i + 1)}>Siguiente etapa</button>
          </div>
          <ReferenceList refIds={['openstax-13-2', 'ninds-brain']} />
        </div>

        <div className="nx-panel" style={{ display: 'grid', placeItems: 'center', minHeight: 280 }}>
          <svg viewBox="0 0 360 220" style={{ width: '100%', maxWidth: 340 }} role="img" aria-label={`Esquema conceptual: ${st.label}`}>
            {idx === 0 && (
              <>
                <path d="M80 150 Q180 60 280 150" fill="none" stroke="#30D5FF" strokeWidth="10" strokeLinecap="round" />
                <circle cx="180" cy="92" r="24" fill="rgba(57,139,255,0.3)" stroke="#398BFF" strokeWidth="3" />
                <text x="180" y="188" textAnchor="middle" fill="#9CA9BC" fontSize="12">Cierre del tubo neural (esquema)</text>
              </>
            )}
            {idx === 1 && (
              <>
                <ellipse cx="105" cy="110" rx="46" ry="38" fill="rgba(57,139,255,0.32)" stroke="#398BFF" />
                <ellipse cx="185" cy="110" rx="30" ry="26" fill="rgba(144,92,255,0.32)" stroke="#905CFF" />
                <ellipse cx="265" cy="110" rx="42" ry="30" fill="rgba(48,213,255,0.28)" stroke="#30D5FF" />
                <text x="105" y="114" textAnchor="middle" fill="#F5F7FA" fontSize="10">Prosencéfalo</text>
                <text x="185" y="114" textAnchor="middle" fill="#F5F7FA" fontSize="9.5">Mesencéf.</text>
                <text x="265" y="114" textAnchor="middle" fill="#F5F7FA" fontSize="10">Rombencéfalo</text>
              </>
            )}
            {idx >= 2 && (
              <>
                {/* Densidad de nodos y conexiones conceptual según etapa */}
                {Array.from({ length: 12 }).map((_, i) => {
                  const angle = (i / 12) * Math.PI * 2;
                  const r = 56 + (i % 2) * 18;
                  const cx = 180 + Math.cos(angle) * r;
                  const cy = 105 + Math.sin(angle) * r * 0.72;
                  const nextA = ((i + (idx >= 5 ? 3 : 2)) / 12) * Math.PI * 2;
                  const nx = 180 + Math.cos(nextA) * (56 + ((i + 1) % 2) * 18);
                  const ny = 105 + Math.sin(nextA) * (56 + ((i + 1) % 2) * 18) * 0.72;
                  return (
                    <g key={i}>
                      <line
                        x1={cx}
                        y1={cy}
                        x2={nx}
                        y2={ny}
                        stroke={idx >= 6 ? '#30D5FF' : '#398BFF'}
                        strokeWidth={idx >= 6 ? 2.6 : idx === 4 ? 1.8 : 1.1}
                        strokeOpacity={idx === 4 ? 0.85 : idx >= 10 ? 0.55 : 0.68}
                      />
                      <circle cx={cx} cy={cy} r={idx >= 6 ? 6.5 : 5} fill="#F5F7FA" />
                    </g>
                  );
                })}
                <text x="180" y="198" textAnchor="middle" fill="#9CA9BC" fontSize="11">
                  Esquema conceptual · Cat. C (no a escala anatómica)
                </text>
              </>
            )}
          </svg>
        </div>
      </div>
    </div>
  );
}
