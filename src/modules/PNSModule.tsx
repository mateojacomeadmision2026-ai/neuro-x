import { useState } from 'react';
import { PLEXUSES, SPINAL_NERVES } from '@/data/spinalNerves';
import { DisclaimerBanner, PageHeader, ReferenceList } from '@/components/ui';

const DERMATOME_ZONES = [
  { code: 'C2', label: 'C2 · Occipital', y: 24, h: 18, color: '#398BFF' },
  { code: 'C4', label: 'C4 · Hombros', y: 58, h: 16, color: '#30D5FF' },
  { code: 'C6', label: 'C6 · Pulgar', y: 80, h: 18, color: '#30D5FF' },
  { code: 'T4', label: 'T4 · Pezones', y: 102, h: 18, color: '#905CFF' },
  { code: 'T10', label: 'T10 · Ombligo', y: 128, h: 18, color: '#905CFF' },
  { code: 'L1', label: 'L1 · Inguinal', y: 152, h: 16, color: '#2dd4bf' },
  { code: 'L4', label: 'L4 · Rodilla/maléolo med.', y: 178, h: 22, color: '#2dd4bf' },
  { code: 'L5', label: 'L5 · Dorso pie / 1.er dedo', y: 204, h: 22, color: '#fbbf24' },
  { code: 'S1', label: 'S1 · Borde lat. pie / talón', y: 230, h: 22, color: '#f472b6' },
];

export default function PNSModule() {
  const [region, setRegion] = useState<string>('Todas');
  const [selectedCode, setSelectedCode] = useState('C6');
  const [tab, setTab] = useState<'nervios' | 'plexos' | 'dermatomas'>('dermatomas');

  const filtered = SPINAL_NERVES.filter((n) => region === 'Todas' || n.region === region);
  const selected = SPINAL_NERVES.find((n) => n.code === selectedCode) ?? SPINAL_NERVES[0];

  return (
    <div>
      <PageHeader
        kicker="Módulo V · Sistema nervioso periférico"
        title="Sistema nervioso periférico"
        subtitle="31 pares de nervios espinales (C1–Co1), plexos cervical, braquial, lumbar y sacro, mapa interactivo de dermatomas con superposición y miotomas clave."
        moduleId="pns"
        route="/pns"
        modelCategory="B"
        evidence="consolidada"
      />

      <DisclaimerBanner>
        Los dermatomas presentan <strong>superposición significativa</strong> entre raíces adyacentes: la
        lesión de una sola raíz suele causar hipoestesia parcial más que anestesia absoluta.
      </DisclaimerBanner>

      <div className="nx-tabs" role="tablist">
        <button type="button" role="tab" aria-selected={tab === 'dermatomas'} className={`nx-tab ${tab === 'dermatomas' ? 'active' : ''}`} onClick={() => setTab('dermatomas')}>Mapa de dermatomas</button>
        <button type="button" role="tab" aria-selected={tab === 'nervios'} className={`nx-tab ${tab === 'nervios' ? 'active' : ''}`} onClick={() => setTab('nervios')}>31 pares espinales</button>
        <button type="button" role="tab" aria-selected={tab === 'plexos'} className={`nx-tab ${tab === 'plexos' ? 'active' : ''}`} onClick={() => setTab('plexos')}>Plexos nerviosos (4)</button>
      </div>

      {tab === 'dermatomas' && (
        <div className="nx-grid nx-grid-2">
          <div className="nx-panel">
            <h2 className="nx-panel-title" style={{ marginBottom: 10 }}>Selecciona una franja cutánea</h2>
            <svg viewBox="0 0 260 270" style={{ width: '100%', maxWidth: 280, display: 'block', margin: '0 auto' }} role="img" aria-label="Mapa esquemático de dermatomas">
              <circle cx="100" cy="34" r="20" fill="rgba(156,169,188,0.12)" stroke="#9CA9BC" />
              <rect x="70" y="56" width="60" height="106" rx="14" fill="rgba(156,169,188,0.12)" stroke="#9CA9BC" />
              <rect x="74" y="164" width="22" height="90" rx="8" fill="rgba(156,169,188,0.12)" stroke="#9CA9BC" />
              <rect x="104" y="164" width="22" height="90" rx="8" fill="rgba(156,169,188,0.12)" stroke="#9CA9BC" />
              {DERMATOME_ZONES.map((z) => {
                const act = selectedCode === z.code;
                return (
                  <g key={z.code} style={{ cursor: 'pointer' }} onClick={() => setSelectedCode(z.code)}>
                    <rect x="66" y={z.y} width="68" height={z.h} rx="5" fill={z.color} fillOpacity={act ? 0.72 : 0.25} stroke={z.color} strokeWidth={act ? 2 : 0.8} />
                    <text x="142" y={z.y + z.h * 0.72} fill={act ? '#30D5FF' : '#9CA9BC'} fontSize="9.5" fontWeight={act ? '700' : '500'}>{z.label}</text>
                  </g>
                );
              })}
            </svg>
          </div>
          {selected && (
            <div className="nx-panel nx-prose">
              <div className="nx-badge nx-badge-blue" style={{ marginBottom: 6 }}>Par espinal {selected.code} · {selected.region}</div>
              <h2 className="nx-panel-title" style={{ fontSize: '1.25rem' }}>Raíz {selected.code}</h2>
              <h3>Dermatoma</h3>
              <p>{selected.dermatome}</p>
              <h3>Miotoma</h3>
              <p>{selected.myotome}</p>
              {selected.reflex && (
                <>
                  <h3>Reflejo asociado</h3>
                  <p>{selected.reflex}</p>
                </>
              )}
              <h3>Plexo y ramas</h3>
              <p>{selected.plexus} · {selected.keyBranches}</p>
              <h3>Nota clínica</h3>
              <p>{selected.clinicalNote}</p>
              <ReferenceList refIds={['openstax-13-4', 'nbk-542220']} />
            </div>
          )}
        </div>
      )}

      {tab === 'nervios' && (
        <div className="nx-panel">
          <div className="nx-chip-row" style={{ marginBottom: 12 }}>
            {['Todas', 'Cervical', 'Torácico', 'Lumbar', 'Sacro', 'Coccígeo'].map((r) => (
              <button key={r} type="button" className={`nx-btn nx-btn-sm ${region === r ? 'nx-btn-active' : ''}`} onClick={() => setRegion(r)}>{r}</button>
            ))}
          </div>
          <div className="nx-table-wrap">
            <table className="nx-table">
              <thead><tr><th>Par</th><th>Región</th><th>Plexo</th><th>Dermatoma</th><th>Miotoma</th><th>Reflejo</th></tr></thead>
              <tbody>
                {filtered.map((n) => (
                  <tr key={n.code}>
                    <td className="nx-mono"><strong>{n.code}</strong></td>
                    <td>{n.region}</td>
                    <td>{n.plexus}</td>
                    <td>{n.dermatome}</td>
                    <td>{n.myotome}</td>
                    <td>{n.reflex ?? '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {tab === 'plexos' && (
        <div className="nx-grid nx-grid-2">
          {PLEXUSES.map((px) => (
            <div key={px.id} className="nx-panel nx-prose">
              <div className="nx-badge nx-badge-blue" style={{ marginBottom: 6 }}>{px.roots}</div>
              <h2 className="nx-panel-title">{px.name}</h2>
              <p>{px.summary}</p>
              <p><strong>Nervios principales:</strong> {px.majorNerves}</p>
              <p style={{ marginBottom: 0 }}><strong>Lesión clásica:</strong> {px.clinicalLesion}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
