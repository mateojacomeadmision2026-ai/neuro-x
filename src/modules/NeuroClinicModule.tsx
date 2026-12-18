import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import { CLINICAL_CASES } from '@/data/clinicalCases';
import { ClinicalSafetyNote, PageHeader, ReferenceList } from '@/components/ui';
import { useNeuroStore } from '@/stores/useNeuroStore';

const STEPS = [
  '1. Recepción',
  '2. Anamnesis',
  '3. Exploración',
  '4. Hipótesis',
  '5. Estudios',
  '6. Interpretación',
  '7. Localización',
  '8. Decisiones',
  '9. Evolución',
  '10. Retroalimentación',
];

export default function NeuroClinicModule() {
  const [diff, setDiff] = useState('todas');
  const [caseId, setCaseId] = useState<string>(CLINICAL_CASES[0]?.id ?? '');
  const [step, setStep] = useState(0);
  const [orderedStudies, setOrderedStudies] = useState<string[]>([]);
  const [hypId, setHypId] = useState<string | null>(null);
  const [locId, setLocId] = useState<string | null>(null);
  const [mgmtId, setMgmtId] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);

  const { recordCaseAttempt, caseAttempts, setAtlasFocusQuery } = useNeuroStore();

  const filtered = CLINICAL_CASES.filter((c) => diff === 'todas' || c.difficulty === diff);
  const cur = CLINICAL_CASES.find((c) => c.id === caseId) ?? CLINICAL_CASES[0];

  const selectCase = (id: string) => {
    setCaseId(id);
    setStep(0);
    setOrderedStudies([]);
    setHypId(null);
    setLocId(null);
    setMgmtId(null);
    setSaved(false);
  };

  const hyp = cur?.hypotheses.find((o) => o.id === hypId);
  const loc = cur?.localizationOptions.find((o) => o.id === locId);
  const mgmt = cur?.managementOptions.find((o) => o.id === mgmtId);
  const totalScore = (hyp?.points ?? 0) + (loc?.points ?? 0) + (mgmt?.points ?? 0);
  const maxScore = cur
    ? Math.max(0, ...cur.hypotheses.map((o) => o.points)) +
      Math.max(0, ...cur.localizationOptions.map((o) => o.points)) +
      Math.max(0, ...cur.managementOptions.map((o) => o.points))
    : 90;

  const finalize = () => {
    setStep(9);
    if (cur && !saved) {
      recordCaseAttempt({ caseId: cur.id, caseTitle: cur.title, score: totalScore, maxScore });
      setSaved(true);
    }
  };

  return (
    <div>
      <PageHeader
        kicker="Módulo XXVII · Hospital Virtual"
        title="NEURO CLINIC — Casos clínicos"
        subtitle={`${CLINICAL_CASES.length} escenarios ficticios con flujo estructurado en 10 pasos, 5 niveles de dificultad y múltiples decisiones clínicamente aceptables.`}
        moduleId="neuro-clinic"
        route="/neuro-clinic"
      />

      <ClinicalSafetyNote />

      <div className="nx-split-side">
        <div className="nx-panel">
          <select className="nx-select" style={{ marginBottom: 10 }} value={diff} onChange={(e) => setDiff(e.target.value)} aria-label="Filtrar dificultad">
            <option value="todas">Todas las dificultades ({CLINICAL_CASES.length})</option>
            <option value="principiante">Principiante</option>
            <option value="intermedia">Intermedia</option>
            <option value="universitaria">Universitaria</option>
            <option value="avanzada">Avanzada</option>
            <option value="integracion">Integración clínica</option>
          </select>
          <div className="nx-list nx-scroll-box" style={{ maxHeight: 540 }}>
            {filtered.map((c) => {
              const done = caseAttempts.some((a) => a.caseId === c.id);
              return (
                <button key={c.id} type="button" className={`nx-list-btn ${c.id === cur?.id ? 'active' : ''}`} onClick={() => selectCase(c.id)}>
                  <div>
                    <div style={{ fontSize: '0.83rem', fontWeight: 600 }}>{c.title}</div>
                    <div className="nx-muted" style={{ fontSize: '0.72rem' }}>{c.difficulty} · {c.specialty}</div>
                  </div>
                  {done && <CheckCircle2 size={15} color="#2dd4bf" />}
                </button>
              );
            })}
          </div>
        </div>

        {cur && (
          <div className="nx-panel">
            <div className="nx-chip-row" style={{ marginBottom: 12 }}>
              {STEPS.map((s, i) => (
                <button
                  key={s}
                  type="button"
                  className={`nx-btn nx-btn-sm ${i === step ? 'nx-btn-active' : ''}`}
                  onClick={() => (i === 9 ? finalize() : setStep(i))}
                >
                  {s}
                </button>
              ))}
            </div>

            <div className="nx-prose">
              <div className="nx-badge nx-badge-violet" style={{ marginBottom: 6 }}>Simulación ficticia · {cur.difficulty}</div>
              <h2 className="nx-panel-title" style={{ fontSize: '1.3rem' }}>{cur.title}</h2>

              {step === 0 && (
                <>
                  <h3>Paciente</h3>
                  <p>{cur.patient.name}, {cur.patient.age} años, {cur.patient.sex} ({cur.patient.occupation}).</p>
                  <h3>Motivo de consulta</h3>
                  <p style={{ color: 'var(--text-primary)' }}>«{cur.chiefComplaint}»</p>
                  <h3>Objetivos educativos</h3>
                  <ul>{cur.objectives.map((o) => <li key={o}>{o}</li>)}</ul>
                </>
              )}

              {step === 1 && (
                <>
                  <h3>Enfermedad actual</h3><p>{cur.history}</p>
                  <h3>Antecedentes</h3><ul>{cur.antecedents.map((a) => <li key={a}>{a}</li>)}</ul>
                  <h3>Síntomas referidos</h3><ul>{cur.symptoms.map((s) => <li key={s}>{s}</li>)}</ul>
                </>
              )}

              {step === 2 && (
                <div className="nx-table-wrap">
                  <table className="nx-table">
                    <thead><tr><th>Área</th><th>Hallazgo simulado</th><th>Estado</th></tr></thead>
                    <tbody>
                      {cur.examFindings.map((f) => (
                        <tr key={f.area}>
                          <td><strong>{f.area}</strong></td>
                          <td>{f.finding}</td>
                          <td><span className={`nx-badge ${f.abnormal ? 'nx-badge-warning' : 'nx-badge-success'}`}>{f.abnormal ? 'Alterado' : 'Normal'}</span></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {step === 3 && (
                <>
                  <h3>Formula tu hipótesis diagnóstica inicial</h3>
                  <div className="nx-list">
                    {cur.hypotheses.map((o) => (
                      <button key={o.id} type="button" className={`nx-list-btn ${hypId === o.id ? 'active' : ''}`} onClick={() => setHypId(o.id)}>
                        {o.label}
                      </button>
                    ))}
                  </div>
                  {hyp && <div className="nx-notice nx-notice-info" style={{ marginTop: 10 }}><strong>{hyp.quality}:</strong> {hyp.feedback}</div>}
                </>
              )}

              {step === 4 && (
                <>
                  <h3>Selecciona los estudios a solicitar</h3>
                  <div className="nx-list">
                    {cur.studies.map((st) => {
                      const on = orderedStudies.includes(st.id);
                      return (
                        <button
                          key={st.id}
                          type="button"
                          className={`nx-list-btn ${on ? 'active' : ''}`}
                          onClick={() => setOrderedStudies((prev) => (on ? prev.filter((x) => x !== st.id) : [...prev, st.id]))}
                        >
                          <span>{st.name}</span>
                          <span className="nx-muted" style={{ fontSize: '0.76rem' }}>{st.costTime}</span>
                        </button>
                      );
                    })}
                  </div>
                </>
              )}

              {step === 5 && (
                <>
                  <h3>Resultados solicitados ({orderedStudies.length})</h3>
                  {orderedStudies.length === 0 ? (
                    <p>No has solicitado estudios en el paso anterior. Puedes volver a «5. Estudios».</p>
                  ) : (
                    cur.studies.filter((s) => orderedStudies.includes(s.id)).map((s) => (
                      <div key={s.id} className="nx-panel nx-panel-tight" style={{ marginBottom: 8 }}>
                        <strong>{s.name}</strong> {s.essential && <span className="nx-badge nx-badge-blue">Clave</span>}
                        <p style={{ margin: '4px 0 0' }}>{s.result}</p>
                      </div>
                    ))
                  )}
                </>
              )}

              {step === 6 && (
                <>
                  <h3>Localiza la lesión principal</h3>
                  <div className="nx-list">
                    {cur.localizationOptions.map((o) => (
                      <button key={o.id} type="button" className={`nx-list-btn ${locId === o.id ? 'active' : ''}`} onClick={() => setLocId(o.id)}>
                        {o.label}
                      </button>
                    ))}
                  </div>
                  {loc && <div className="nx-notice nx-notice-info" style={{ marginTop: 10 }}><strong>{loc.quality}:</strong> {loc.feedback}</div>}
                </>
              )}

              {step === 7 && (
                <>
                  <h3>Decisiones iniciales dentro del escenario</h3>
                  <p className="nx-muted" style={{ fontSize: '0.8rem' }}>Nota: Pueden existir varias conductas clínicamente aceptables; el puntaje reconoce tanto opciones óptimas como aceptables.</p>
                  <div className="nx-list">
                    {cur.managementOptions.map((o) => (
                      <button key={o.id} type="button" className={`nx-list-btn ${mgmtId === o.id ? 'active' : ''}`} onClick={() => setMgmtId(o.id)}>
                        {o.label}
                      </button>
                    ))}
                  </div>
                  {mgmt && <div className="nx-notice nx-notice-info" style={{ marginTop: 10 }}><strong>{mgmt.quality}:</strong> {mgmt.feedback}</div>}
                </>
              )}

              {step === 8 && (
                <>
                  <h3>Evolución simulada</h3>
                  <p>{cur.evolution}</p>
                  <h3>Diagnósticos diferenciales clave</h3>
                  <p>{cur.differentials.join(' · ')}</p>
                </>
              )}

              {step === 9 && (
                <>
                  <div className="nx-badge nx-badge-success nx-mono" style={{ fontSize: '0.95rem', padding: '6px 12px', marginBottom: 10 }}>
                    Puntuación educativa: {totalScore} / {maxScore}
                  </div>
                  <h3>Explicación documentada final</h3>
                  <p>{cur.finalExplanation}</p>
                  {cur.atlasQuery && (
                    <Link to="/atlas" className="nx-btn nx-btn-sm nx-btn-primary" onClick={() => setAtlasFocusQuery(cur.atlasQuery!)}>
                      Explorar región en Atlas 3D
                    </Link>
                  )}
                  <ReferenceList refIds={cur.refIds} />
                </>
              )}
            </div>

            <div className="nx-actions" style={{ marginTop: 18, justifyContent: 'space-between' }}>
              <button type="button" className="nx-btn nx-btn-sm" disabled={step === 0} onClick={() => setStep((s) => s - 1)}>Anterior</button>
              {step < 9 ? (
                <button type="button" className="nx-btn nx-btn-sm nx-btn-primary" onClick={() => (step === 8 ? finalize() : setStep((s) => s + 1))}>
                  {step === 8 ? 'Finalizar y guardar caso' : 'Siguiente paso'}
                </button>
              ) : (
                <button type="button" className="nx-btn nx-btn-sm" onClick={() => selectCase(cur.id)}>Reiniciar caso</button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
