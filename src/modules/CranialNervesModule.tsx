import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CRANIAL_NERVES } from '@/data/cranialNerves';
import { PageHeader, ReferenceList } from '@/components/ui';
import { useNeuroStore } from '@/stores/useNeuroStore';

type EyePalsy = 'none' | 'cn3' | 'cn4' | 'cn6';
type FacialMode = 'normal' | 'central' | 'periferica';

export default function CranialNervesModule() {
  const [idx, setIdx] = useState(0);
  const [tab, setTab] = useState<'atlas' | 'ocular' | 'facial'>('atlas');
  const [palsy, setPalsy] = useState<EyePalsy>('none');
  const [gaze, setGaze] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [facial, setFacial] = useState<FacialMode>('normal');
  const setAtlasFocusQuery = useNeuroStore((s) => s.setAtlasFocusQuery);

  const nerve = CRANIAL_NERVES[idx] ?? CRANIAL_NERVES[0];

  // Ojo izquierdo afectado en la simulación
  const leftEyeOffset = () => {
    let dx = gaze.x * 10;
    let dy = gaze.y * 7;
    if (palsy === 'cn3') {
      dx = Math.max(0, dx) - 8; // hacia afuera (recto lateral conservado)
      dy = Math.max(0, dy) + 5; // hacia abajo
    } else if (palsy === 'cn6') {
      dx = Math.max(0, dx) + 5; // no abduce (queda medial)
    } else if (palsy === 'cn4') {
      dy = Math.min(0, dy) - 3; // dificultad para mirar abajo-adentro
    }
    return { dx, dy };
  };
  const lo = leftEyeOffset();

  return (
    <div>
      <PageHeader
        kicker="Módulo IV · Pares craneales I–XII"
        title="Nervios craneales"
        subtitle="Estudio completo de los doce pares craneales, núcleos, forámenes, trayectos y simuladores conceptuales de motilidad ocular (III, IV, VI) y parálisis facial (VII)."
        moduleId="cranial-nerves"
        route="/cranial-nerves"
        modelCategory="A"
        evidence="consolidada"
      />

      <div className="nx-tabs" role="tablist">
        <button type="button" role="tab" aria-selected={tab === 'atlas'} className={`nx-tab ${tab === 'atlas' ? 'active' : ''}`} onClick={() => setTab('atlas')}>Catálogo I–XII</button>
        <button type="button" role="tab" aria-selected={tab === 'ocular'} className={`nx-tab ${tab === 'ocular' ? 'active' : ''}`} onClick={() => setTab('ocular')}>Simulador ocular (III/IV/VI)</button>
        <button type="button" role="tab" aria-selected={tab === 'facial'} className={`nx-tab ${tab === 'facial' ? 'active' : ''}`} onClick={() => setTab('facial')}>Simulador facial (VII)</button>
      </div>

      {tab === 'atlas' && nerve && (
        <div className="nx-split-side">
          <div className="nx-panel">
            <div className="nx-list">
              {CRANIAL_NERVES.map((cn, i) => (
                <button key={cn.number} type="button" className={`nx-list-btn ${i === idx ? 'active' : ''}`} onClick={() => setIdx(i)}>
                  <span style={{ fontSize: '0.84rem' }}><strong>{cn.number}.</strong> {cn.name}</span>
                  <span className="nx-badge">{cn.modality}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="nx-panel nx-prose">
            <div className="nx-panel-header">
              <div>
                <div className="nx-badge nx-badge-blue" style={{ marginBottom: 6 }}>Par {nerve.number} · {nerve.modality}</div>
                <h2 className="nx-panel-title" style={{ fontSize: '1.35rem' }}>{nerve.name}</h2>
                <div className="nx-muted" style={{ fontSize: '0.8rem' }}>{nerve.latin}</div>
              </div>
              <Link to="/atlas" className="nx-btn nx-btn-sm nx-btn-primary" onClick={() => setAtlasFocusQuery(nerve.atlasQuery)}>
                Ver en Atlas 3D
              </Link>
            </div>
            <h3>Componentes funcionales</h3>
            <p>{nerve.components.join(' · ')}</p>
            <h3>Origen y núcleos</h3>
            <p><strong>Origen aparente:</strong> {nerve.origin}. <strong>Núcleos:</strong> {nerve.nuclei.join(', ')}.</p>
            <h3>Trayecto y forámenes</h3>
            <p>{nerve.course} · <strong>Salida craneal:</strong> {nerve.foramina}.</p>
            <h3>Ramas y territorio de inervación</h3>
            <p><strong>Ramas:</strong> {nerve.branches.join(', ')}. {nerve.territory}</p>
            <h3>Exploración clínica</h3>
            <p>{nerve.exam}</p>
            <h3>Manifestaciones de lesión</h3>
            <p>{nerve.lesions}</p>
            <ReferenceList refIds={nerve.refIds} />
          </div>
        </div>
      )}

      {tab === 'ocular' && (
        <div className="nx-grid nx-grid-2">
          <div className="nx-panel">
            <h2 className="nx-panel-title" style={{ marginBottom: 10 }}>Prueba en H (lesión simulada en ojo izquierdo)</h2>
            <div className="nx-chip-row" style={{ marginBottom: 12 }}>
              {[
                ['none', 'Normal'],
                ['cn3', 'Parálisis par III izq.'],
                ['cn4', 'Parálisis par IV izq.'],
                ['cn6', 'Parálisis par VI izq.'],
              ].map(([k, l]) => (
                <button key={k} type="button" className={`nx-btn nx-btn-sm ${palsy === k ? 'nx-btn-active' : ''}`} onClick={() => setPalsy(k as EyePalsy)}>{l}</button>
              ))}
            </div>
            <div style={{ display: 'flex', justifyContent: 'center', gap: 36, padding: 24, background: 'var(--bg-deep)', borderRadius: 14 }}>
              <svg width="110" height="72" viewBox="0 0 110 72" role="img" aria-label="Ojo izquierdo">
                <ellipse cx="55" cy="36" rx="44" ry="26" fill="#F5F7FA" />
                <circle cx={55 + lo.dx} cy={36 + lo.dy} r="13" fill="#398BFF" />
                <circle cx={55 + lo.dx} cy={36 + lo.dy} r={palsy === 'cn3' ? 8 : 5} fill="#05070D" />
                {palsy === 'cn3' && <rect x="8" y="8" width="94" height="22" fill="#1e293b" opacity="0.9" />}
              </svg>
              <svg width="110" height="72" viewBox="0 0 110 72" role="img" aria-label="Ojo derecho">
                <ellipse cx="55" cy="36" rx="44" ry="26" fill="#F5F7FA" />
                <circle cx={55 + gaze.x * 10} cy={36 + gaze.y * 7} r="13" fill="#398BFF" />
                <circle cx={55 + gaze.x * 10} cy={36 + gaze.y * 7} r="5" fill="#05070D" />
              </svg>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 6, maxWidth: 260, margin: '14px auto 0' }}>
              {[
                ['↖', -1, -1], ['↑', 0, -1], ['↗', 1, -1],
                ['←', -1, 0], ['•', 0, 0], ['→', 1, 0],
                ['↙', -1, 1], ['↓', 0, 1], ['↘', 1, 1],
              ].map(([sym, x, y]) => (
                <button key={String(sym)} type="button" className="nx-btn nx-btn-sm" onClick={() => setGaze({ x: Number(x), y: Number(y) })}>{sym}</button>
              ))}
            </div>
          </div>
          <div className="nx-panel nx-prose">
            <h2 className="nx-panel-title">Interpretación clínica</h2>
            <p><strong>Regla nemotécnica clásica:</strong> LR6 (recto lateral: VI), SO4 (oblicuo superior: IV), resto III (además elevador del párpado y esfínter pupilar).</p>
            <p>
              {palsy === 'none' && 'Motilidad conjugada simétrica.'}
              {palsy === 'cn3' && 'Par III: ojo desviado «abajo y afuera», ptosis palpebral y midriasis posible si hay compromiso parasimpático.'}
              {palsy === 'cn4' && 'Par IV: dificultad para deprimir el ojo en aducción (diplopía vertical al bajar escaleras).'}
              {palsy === 'cn6' && 'Par VI: incapacidad para abducir el ojo afectado (estrabismo convergente / diplopía horizontal).'}
            </p>
          </div>
        </div>
      )}

      {tab === 'facial' && (
        <div className="nx-grid nx-grid-2">
          <div className="nx-panel">
            <h2 className="nx-panel-title" style={{ marginBottom: 10 }}>Parálisis facial central vs. periférica (hemisferio/nervio)</h2>
            <div className="nx-chip-row" style={{ marginBottom: 14 }}>
              <button type="button" className={`nx-btn nx-btn-sm ${facial === 'normal' ? 'nx-btn-active' : ''}`} onClick={() => setFacial('normal')}>Normal</button>
              <button type="button" className={`nx-btn nx-btn-sm ${facial === 'central' ? 'nx-btn-active' : ''}`} onClick={() => setFacial('central')}>Central (NMS · derecha)</button>
              <button type="button" className={`nx-btn nx-btn-sm ${facial === 'periferica' ? 'nx-btn-active' : ''}`} onClick={() => setFacial('periferica')}>Periférica (Bell · derecha)</button>
            </div>
            <svg viewBox="0 0 220 220" style={{ width: '100%', maxWidth: 210, display: 'block', margin: '0 auto' }} role="img" aria-label="Esquema facial educativo">
              <ellipse cx="110" cy="110" rx="76" ry="92" fill="rgba(57,139,255,0.14)" stroke="#9CA9BC" />
              {/* Arrugas frente izquierda y derecha */}
              <path d="M56 58 Q78 52 100 58" stroke="#30D5FF" strokeWidth="2.5" fill="none" />
              {facial !== 'periferica' && <path d="M120 58 Q142 52 164 58" stroke="#30D5FF" strokeWidth="2.5" fill="none" />}
              {/* Cejas */}
              <line x1="60" y1="78" x2="96" y2="78" stroke="#F5F7FA" strokeWidth="3" />
              <line x1="124" y1={facial === 'periferica' ? 86 : 78} x2="160" y2={facial === 'periferica' ? 88 : 78} stroke="#F5F7FA" strokeWidth="3" />
              {/* Ojos */}
              <circle cx="78" cy="100" r="8" fill="#F5F7FA" />
              <circle cx="142" cy="100" r={facial === 'periferica' ? 11 : 8} fill="#F5F7FA" />
              {/* Sonrisa */}
              <path
                d={facial === 'normal' ? 'M76 154 Q110 178 144 154' : 'M76 146 Q110 166 144 166'}
                stroke="#30D5FF"
                strokeWidth="3.5"
                fill="none"
                strokeLinecap="round"
              />
            </svg>
          </div>
          <div className="nx-panel nx-prose">
            <h2 className="nx-panel-title">Por qué la frente diferencia ambas lesiones</h2>
            <p>La porción superior del núcleo motor facial recibe inervación corticobulbar <strong>bilateral</strong>; la porción inferior recibe inervación predominantemente <strong>contralateral</strong>.</p>
            <ul>
              <li><strong>Lesión central (NMS):</strong> debilidad del cuadrante facial inferior contralateral con <em>preservación relativa de la frente</em>.</li>
              <li><strong>Lesión periférica (NMI, p. ej. parálisis de Bell):</strong> debilidad ipsilateral de <em>toda</em> la hemicara (no arruga la frente, lagoftalmos y caída de comisura labial).</li>
            </ul>
            <ReferenceList refIds={['nbk-470353', 'nbk-585066']} />
          </div>
        </div>
      )}
    </div>
  );
}
