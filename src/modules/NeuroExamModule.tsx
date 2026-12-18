import { useState } from 'react';
import { Flashlight } from 'lucide-react';
import { ClinicalSafetyNote, PageHeader, ReferenceList } from '@/components/ui';
import { computeGCS, computeNIHSSSeverity } from '@/simulations/physiology';

type PupilCase = 'normal' | 'cn3_left' | 'rapd_left' | 'horner_left';
const PUPIL_CASES: Record<PupilCase, { label: string; desc: string; sizes: (light: 'none' | 'left' | 'right') => [number, number] }> = {
  normal: { label: 'Normal (isocorias reactivas)', desc: 'Ambas pupilas se contraen por igual (reflejo directo y consensual).', sizes: (l) => (l === 'none' ? [4.5, 4.5] : [2.4, 2.4]) },
  cn3_left: { label: 'Lesión par III izquierdo', desc: 'Midriasis izquierda arreactiva (eferente alterado); la derecha conserva reflejo directo y consensual.', sizes: (l) => (l === 'none' ? [6.5, 4.2] : [6.4, 2.4]) },
  rapd_left: { label: 'DPAR izquierdo (Marcus Gunn)', desc: 'Aferente óptico izquierdo alterado: al iluminar ojo izquierdo ambas pupilas se contraen menos que al iluminar el derecho.', sizes: (l) => (l === 'none' ? [4.5, 4.5] : l === 'left' ? [4.0, 4.0] : [2.3, 2.3]) },
  horner_left: { label: 'Síndrome de Horner izquierdo', desc: 'Miosis izquierda por pérdida simpática (mayor anisocoria en oscuridad), junto con ptosis leve.', sizes: (l) => (l === 'none' ? [2.8, 4.8] : [2.1, 2.4]) },
};

const NIHSS_ITEMS = [
  { id: '1a', label: '1a. Nivel de conciencia', max: 3 },
  { id: '1b', label: '1b. Preguntas LOC (mes/edad)', max: 2 },
  { id: '1c', label: '1c. Órdenes LOC', max: 2 },
  { id: '2', label: '2. Mirada conjugada', max: 2 },
  { id: '3', label: '3. Campos visuales', max: 3 },
  { id: '4', label: '4. Parálisis facial', max: 3 },
  { id: '5a', label: '5a. Motor brazo izquierdo', max: 4 },
  { id: '5b', label: '5b. Motor brazo derecho', max: 4 },
  { id: '6a', label: '6a. Motor pierna izquierda', max: 4 },
  { id: '6b', label: '6b. Motor pierna derecha', max: 4 },
  { id: '7', label: '7. Ataxia de miembros', max: 2 },
  { id: '8', label: '8. Sensibilidad', max: 2 },
  { id: '9', label: '9. Mejor lenguaje', max: 3 },
  { id: '10', label: '10. Disartria', max: 2 },
  { id: '11', label: '11. Extinción / negligencia', max: 2 },
];

const GAITS = [
  { name: 'Atáxica cerebelosa', desc: 'Base de sustentación amplia, inestabilidad e irregularidad de paso; empeora poco al cerrar los ojos.' },
  { name: 'Atáxica sensitiva (taloneante)', desc: 'El paciente mira sus pies y golpea fuerte el talón; empeora notablemente en oscuridad (Romberg positivo).' },
  { name: 'Parkinsoniana (festinante)', desc: 'Pasos cortos, postura flexionada, bradicinesia, braceo reducido y dificultad al girar.' },
  { name: 'Hemipléjica (en segador)', desc: 'Miembro inferior espástico extendido con circunducción y brazo en flexión (lesión NMS).' },
  { name: 'En estepaje', desc: 'Elevación exagerada de rodilla para compensar pie caído (debilidad de dorsiflexión, nervio peroneo/L5).' },
  { name: 'Miogénica (anserina)', desc: 'Oscilación pélvica por debilidad proximal de glúteos (Trendelenburg bilateral).' },
];

export default function NeuroExamModule() {
  const [tab, setTab] = useState<'pupilas' | 'glasgow' | 'nihss' | 'escalas'>('pupilas');
  const [pCase, setPCase] = useState<PupilCase>('normal');
  const [light, setLight] = useState<'none' | 'left' | 'right'>('none');

  const [eye, setEye] = useState(4);
  const [verbal, setVerbal] = useState(5);
  const [motor, setMotor] = useState(6);
  const [unreact, setUnreact] = useState(0);

  const [nihss, setNihss] = useState<Record<string, number>>(() => Object.fromEntries(NIHSS_ITEMS.map((i) => [i.id, 0])));

  const gcs = computeGCS(eye, verbal, motor, unreact);
  const nihssTotal = Object.values(nihss).reduce((a, b) => a + b, 0);
  const [leftMm, rightMm] = PUPIL_CASES[pCase].sizes(light);

  return (
    <div>
      <PageHeader
        kicker="Módulo XXVIII · Semiología neurológica"
        title="Exploración neurológica"
        subtitle="Simulador de reflejo fotomotor pupilar, escalas educativas de coma de Glasgow (GCS y GCS-P), fundamentos de NIHSS, fuerza MRC, reflejos, signos meníngeos y marchas."
        moduleId="neuro-exam"
        route="/neuro-exam"
        evidence="consolidada"
      />

      <ClinicalSafetyNote />

      <div className="nx-tabs" role="tablist">
        {[
          ['pupilas', 'Reflejo pupilar'],
          ['glasgow', 'Escala de Glasgow'],
          ['nihss', 'Fundamentos NIHSS'],
          ['escalas', 'MRC, ROT, marcha y signos'],
        ].map(([k, l]) => (
          <button key={k} type="button" role="tab" aria-selected={tab === k} className={`nx-tab ${tab === k ? 'active' : ''}`} onClick={() => setTab(k as typeof tab)}>
            {l}
          </button>
        ))}
      </div>

      {tab === 'pupilas' && (
        <div className="nx-grid nx-grid-2">
          <div className="nx-panel">
            <h2 className="nx-panel-title" style={{ marginBottom: 10 }}>Prueba de la linterna oscilante</h2>
            <div className="nx-chip-row" style={{ marginBottom: 14 }}>
              {(Object.keys(PUPIL_CASES) as PupilCase[]).map((k) => (
                <button key={k} type="button" className={`nx-btn nx-btn-sm ${pCase === k ? 'nx-btn-active' : ''}`} onClick={() => setPCase(k)}>
                  {PUPIL_CASES[k].label}
                </button>
              ))}
            </div>
            <div style={{ display: 'flex', justifyContent: 'center', gap: 40, padding: '20px 0', background: 'var(--bg-deep)', borderRadius: 14 }}>
              {[
                { label: 'Ojo izquierdo', mm: leftMm, lit: light === 'left', ptosis: pCase === 'cn3_left' ? 12 : pCase === 'horner_left' ? 5 : 0 },
                { label: 'Ojo derecho', mm: rightMm, lit: light === 'right', ptosis: 0 },
              ].map((e) => (
                <div key={e.label} style={{ textAlign: 'center' }}>
                  <svg width="120" height="86" viewBox="0 0 120 86" role="img" aria-label={`${e.label}: ${e.mm} mm`}>
                    {e.lit && <ellipse cx="60" cy="43" rx="54" ry="38" fill="rgba(253,224,71,0.22)" />}
                    <ellipse cx="60" cy="43" rx="44" ry="26" fill="#F5F7FA" stroke="#9CA9BC" />
                    <circle cx="60" cy="43" r="19" fill="#3b5b8c" />
                    <circle cx="60" cy="43" r={e.mm * 2.1} fill="#05070D" style={{ transition: 'r 0.25s ease' }} />
                    {e.ptosis > 0 && <rect x="14" y="14" width="92" height={e.ptosis + 10} fill="#1e293b" opacity="0.88" />}
                  </svg>
                  <div style={{ fontSize: '0.8rem', fontWeight: 600 }}>{e.label}</div>
                  <div className="nx-mono nx-muted" style={{ fontSize: '0.76rem' }}>{e.mm.toFixed(1)} mm</div>
                </div>
              ))}
            </div>
            <div className="nx-actions" style={{ marginTop: 14, justifyContent: 'center' }}>
              <button type="button" className={`nx-btn nx-btn-sm ${light === 'none' ? 'nx-btn-active' : ''}`} onClick={() => setLight('none')}>Penumbra</button>
              <button type="button" className={`nx-btn nx-btn-sm ${light === 'left' ? 'nx-btn-primary' : ''}`} onClick={() => setLight('left')}>
                <Flashlight size={14} /> Iluminar izquierdo
              </button>
              <button type="button" className={`nx-btn nx-btn-sm ${light === 'right' ? 'nx-btn-primary' : ''}`} onClick={() => setLight('right')}>
                <Flashlight size={14} /> Iluminar derecho
              </button>
            </div>
          </div>
          <div className="nx-panel nx-prose">
            <h2 className="nx-panel-title">Interpretación fisiológica</h2>
            <p>{PUPIL_CASES[pCase].desc}</p>
            <h3>Vía del reflejo fotomotor</h3>
            <p><strong>Aferente:</strong> nervio óptico (II) → núcleo pretectal (bilateral) → núcleos de Edinger-Westphal.</p>
            <p><strong>Eferente:</strong> fibras parasimpáticas del par III → ganglio ciliar → esfínter pupilar (miosis bilateral).</p>
            <ReferenceList refIds={['nbk-470353', 'nbk-585066']} />
          </div>
        </div>
      )}

      {tab === 'glasgow' && (
        <div className="nx-grid nx-grid-2">
          <div className="nx-panel">
            <h2 className="nx-panel-title" style={{ marginBottom: 12 }}>Componentes de la Escala de Coma de Glasgow</h2>
            <div className="nx-field">
              <label className="nx-label" htmlFor="gcs-e">Apertura ocular (E: 1–4)</label>
              <select id="gcs-e" className="nx-select" value={eye} onChange={(e) => setEye(Number(e.target.value))}>
                <option value={4}>4 — Espontánea</option>
                <option value={3}>3 — Al estímulo verbal</option>
                <option value={2}>2 — A la presión / estímulo doloroso</option>
                <option value={1}>1 — Ninguna</option>
              </select>
            </div>
            <div className="nx-field">
              <label className="nx-label" htmlFor="gcs-v">Respuesta verbal (V: 1–5)</label>
              <select id="gcs-v" className="nx-select" value={verbal} onChange={(e) => setVerbal(Number(e.target.value))}>
                <option value={5}>5 — Orientada</option>
                <option value={4}>4 — Confusa</option>
                <option value={3}>3 — Palabras inapropiadas</option>
                <option value={2}>2 — Sonidos incomprensibles</option>
                <option value={1}>1 — Ninguna</option>
              </select>
            </div>
            <div className="nx-field">
              <label className="nx-label" htmlFor="gcs-m">Respuesta motora (M: 1–6)</label>
              <select id="gcs-m" className="nx-select" value={motor} onChange={(e) => setMotor(Number(e.target.value))}>
                <option value={6}>6 — Obedece órdenes</option>
                <option value={5}>5 — Localiza el estímulo</option>
                <option value={4}>4 — Retirada normal (flexión)</option>
                <option value={3}>3 — Flexión anormal (decorticación)</option>
                <option value={2}>2 — Extensión anormal (descerebración)</option>
                <option value={1}>1 — Ninguna</option>
              </select>
            </div>
            <div className="nx-field">
              <label className="nx-label" htmlFor="gcs-p">Reactividad pupilar (GCS-P)</label>
              <select id="gcs-p" className="nx-select" value={unreact} onChange={(e) => setUnreact(Number(e.target.value))}>
                <option value={0}>0 — Ambas pupilas reactivas</option>
                <option value={1}>−1 — Una pupila arreactiva</option>
                <option value={2}>−2 — Ninguna pupila reactiva</option>
              </select>
            </div>
          </div>
          <div className="nx-panel">
            <div className="nx-grid nx-grid-2" style={{ marginBottom: 14 }}>
              <div className="nx-panel nx-panel-tight">
                <div className="nx-stat-value nx-mono" style={{ color: 'var(--accent-cyan)' }}>{gcs.total} / 15</div>
                <div className="nx-stat-label">GCS (E{eye} V{verbal} M{motor})</div>
              </div>
              <div className="nx-panel nx-panel-tight">
                <div className="nx-stat-value nx-mono" style={{ color: 'var(--accent-violet)' }}>{gcs.gcsP} / 15</div>
                <div className="nx-stat-label">GCS-P (con pupilas)</div>
              </div>
            </div>
            <span className={`nx-badge ${gcs.total >= 13 ? 'nx-badge-success' : gcs.total >= 9 ? 'nx-badge-warning' : 'nx-badge-danger'}`}>
              Categoría clásica en TCE: {gcs.category}
            </span>
            <p className="nx-secondary" style={{ fontSize: '0.86rem', marginTop: 12 }}>
              En práctica clínica real deben reportarse siempre las tres subpuntuaciones por separado
              (E, V, M) y no sustituir la exploración completa del tronco encefálico.
            </p>
            <ReferenceList refIds={['nbk-513298']} />
          </div>
        </div>
      )}

      {tab === 'nihss' && (
        <div className="nx-panel">
          <div className="nx-panel-header">
            <div>
              <h2 className="nx-panel-title">Calculadora educativa NIHSS (0–42)</h2>
              <div className="nx-muted" style={{ fontSize: '0.8rem' }}>{computeNIHSSSeverity(nihssTotal)}</div>
            </div>
            <div className="nx-actions">
              <span className="nx-badge nx-badge-blue nx-mono" style={{ fontSize: '1rem', padding: '6px 14px' }}>
                {nihssTotal} / 42
              </span>
              <button type="button" className="nx-btn nx-btn-sm" onClick={() => setNihss(Object.fromEntries(NIHSS_ITEMS.map((i) => [i.id, 0])))}>
                Reiniciar
              </button>
            </div>
          </div>
          <div className="nx-grid nx-grid-3">
            {NIHSS_ITEMS.map((item) => (
              <div key={item.id} className="nx-field">
                <label className="nx-label" htmlFor={`nih-${item.id}`}>
                  <span>{item.label}</span>
                  <span className="nx-mono">{nihss[item.id]} / {item.max}</span>
                </label>
                <input
                  id={`nih-${item.id}`}
                  type="range"
                  className="nx-slider"
                  min={0}
                  max={item.max}
                  value={nihss[item.id]}
                  onChange={(e) => setNihss({ ...nihss, [item.id]: Number(e.target.value) })}
                />
              </div>
            ))}
          </div>
          <ReferenceList refIds={['nbk-556132']} />
        </div>
      )}

      {tab === 'escalas' && (
        <div className="nx-grid nx-grid-2">
          <div className="nx-panel nx-prose">
            <h2 className="nx-panel-title">Fuerza muscular (MRC 0–5) y reflejos (ROT)</h2>
            <ul>
              <li><strong>5/5:</strong> fuerza normal contra resistencia completa.</li>
              <li><strong>4/5:</strong> vence gravedad y cierta resistencia.</li>
              <li><strong>3/5:</strong> vence gravedad, no resistencia.</li>
              <li><strong>2/5:</strong> movimiento eliminando gravedad.</li>
              <li><strong>1/5:</strong> contracción visible sin desplazamiento.</li>
              <li><strong>0/5:</strong> ausencia de contracción (plejía).</li>
            </ul>
            <h3>Gradación de reflejos osteotendinosos</h3>
            <p><strong>0:</strong> ausente · <strong>1+:</strong> disminuido · <strong>2+:</strong> normal · <strong>3+:</strong> vivo · <strong>4+:</strong> exaltado con clonus.</p>
            <h3>Signos meníngeos</h3>
            <p>Rigidez de nuca, signo de <strong>Kernig</strong> y signo de <strong>Brudzinski</strong> sugieren irritación meníngea (su ausencia no descarta meningitis).</p>
          </div>
          <div className="nx-panel">
            <h2 className="nx-panel-title" style={{ marginBottom: 10 }}>Patrones clásicos de marcha</h2>
            <div className="nx-prose">
              {GAITS.map((g) => (
                <div key={g.name} style={{ marginBottom: 10 }}>
                  <strong style={{ fontSize: '0.88rem' }}>{g.name}</strong>
                  <p style={{ margin: '2px 0 0', fontSize: '0.82rem' }}>{g.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
