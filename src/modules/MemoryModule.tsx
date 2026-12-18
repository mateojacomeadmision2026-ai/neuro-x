import { useMemo, useState } from 'react';
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { DisclaimerBanner, PageHeader, ReferenceList } from '@/components/ui';
import { useNeuroStore } from '@/stores/useNeuroStore';

const MEMORY_SYSTEMS = [
  { name: 'Memoria sensorial', dur: 'Milisegundos a ~2 s', net: 'Cortezas sensoriales primarias (icónica/ecoica)', desc: 'Retención ultracorta de rasgos físicos antes de la selección atencional.' },
  { name: 'Memoria de trabajo', dur: 'Segundos (~15–30 s sin repaso)', net: 'Red frontoparietal (CPFDL, corteza parietal posterior)', desc: 'Mantiene y manipula activamente información limitada para razonar y planificar.' },
  { name: 'Memoria episódica (declarativa)', dur: 'Minutos a décadas', net: 'Lóbulo temporal medial (hipocampo, entorrinal) y neocorteza', desc: 'Recuerdo consciente de eventos situados en tiempo y espacio.' },
  { name: 'Memoria semántica (declarativa)', dur: 'Años a toda la vida', net: 'Cortezas asociativas temporales anteriores y distribuidas', desc: 'Conocimiento conceptual, vocabulario y hechos generales del mundo.' },
  { name: 'Memoria procedimental (no declarativa)', dur: 'Prolongada', net: 'Ganglios basales, cerebelo y corteza motora', desc: 'Habilidades motoras y hábitos adquiridos mediante práctica repetida.' },
  { name: 'Memoria emocional', dur: 'Prolongada', net: 'Amígdala, hipocampo, ínsula y corteza prefrontal', desc: 'Modulación afectiva de la consolidación y aprendizaje de asociaciones de peligro o recompensa.' },
];

const WORD_LIST = ['Hipocampo', 'Axón', 'Tálamo', 'Mielina', 'Sinapsis', 'Cerebelo', 'Corteza', 'Dopamina', 'Ventrículo', 'Amígdala'];

export default function MemoryModule() {
  const [phase, setPhase] = useState<'idle' | 'study' | 'recall' | 'done'>('idle');
  const [wordIdx, setWordIdx] = useState(0);
  const [recalled, setRecalled] = useState('');
  const [hits, setHits] = useState<boolean[]>([]);
  const [spacingDays, setSpacingDays] = useState(3);
  const recordExperimentResult = useNeuroStore((s) => s.recordExperimentResult);

  const startSerial = () => {
    setPhase('study');
    setWordIdx(0);
    setRecalled('');
    setHits([]);
  };

  const nextWord = () => {
    if (wordIdx + 1 < WORD_LIST.length) setWordIdx(wordIdx + 1);
    else setPhase('recall');
  };

  const gradeRecall = () => {
    const norm = (s: string) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    const text = norm(recalled);
    const res = WORD_LIST.map((w) => text.includes(norm(w)));
    setHits(res);
    setPhase('done');
    const acc = Math.round((res.filter(Boolean).length / WORD_LIST.length) * 100);
    recordExperimentResult({
      experimentId: 'serial-position',
      experimentName: 'Efecto de posición serial',
      accuracy: acc,
      meanRtMs: 0,
      errors: WORD_LIST.length - res.filter(Boolean).length,
      metricLabel: 'Palabras recordadas',
      metricValue: `${res.filter(Boolean).length}/${WORD_LIST.length}`,
    });
  };

  const serialChart = useMemo(
    () =>
      WORD_LIST.map((w, i) => ({
        pos: `${i + 1}`,
        word: w,
        ok: hits[i] ? 100 : 0,
        zone: i < 3 ? 'Primacía' : i >= 7 ? 'Recencia' : 'Media',
      })),
    [hits],
  );

  const retentionData = useMemo(() => {
    const out = [];
    for (let d = 0; d <= 14; d++) {
      const noReview = Math.round(100 * Math.exp(-d / 3.2));
      const reviews = Math.floor(d / spacingDays);
      const spaced = Math.round(100 * Math.exp(-((d % spacingDays) || (d > 0 ? 0.2 : 0)) / (3.2 * (1 + reviews * 1.1))));
      out.push({ day: `D${d}`, sinRepaso: noReview, espaciado: Math.min(100, spaced) });
    }
    return out;
  }, [spacingDays]);

  return (
    <div>
      <PageHeader
        kicker="Módulo XIX · Aprendizaje y consolidación"
        title="Memoria y aprendizaje"
        subtitle="Sistemas de memoria, codificación, consolidación, reconsolidación, olvido, interferencia, experimento de posición serial y curva conceptual de repetición espaciada."
        moduleId="memory"
        route="/memory"
        modelCategory="C"
        evidence="consolidada"
      />

      <DisclaimerBanner>
        Las actividades de recuerdo son demostraciones educativas personales; no constituyen evaluaciones
        neuropsicológicas ni diagnostican deterioro cognitivo.
      </DisclaimerBanner>

      <div className="nx-grid nx-grid-2" style={{ marginBottom: 18 }}>
        <div className="nx-panel">
          <h2 className="nx-panel-title" style={{ marginBottom: 8 }}>Experimento: efecto de posición serial</h2>
          <p className="nx-secondary" style={{ fontSize: '0.84rem', marginTop: 0 }}>
            Memoriza 10 términos de neurociencia uno por uno y escríbelos después en cualquier orden para
            explorar primacía (primeros ítems) y recencia (últimos ítems).
          </p>
          {phase === 'idle' && (
            <button type="button" className="nx-btn nx-btn-primary" onClick={startSerial}>
              Iniciar ensayo de 10 palabras
            </button>
          )}
          {phase === 'study' && (
            <div style={{ textAlign: 'center', padding: '24px 0' }}>
              <div className="nx-muted" style={{ fontSize: '0.78rem' }}>Palabra {wordIdx + 1} de {WORD_LIST.length}</div>
              <div style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--accent-cyan)', margin: '12px 0' }}>
                {WORD_LIST[wordIdx]}
              </div>
              <button type="button" className="nx-btn nx-btn-primary" onClick={nextWord}>
                {wordIdx + 1 < WORD_LIST.length ? 'Siguiente palabra' : 'Pasar a recuerdo libre'}
              </button>
            </div>
          )}
          {phase === 'recall' && (
            <div>
              <textarea
                className="nx-textarea"
                placeholder="Escribe todas las palabras que recuerdes separadas por espacios o comas…"
                value={recalled}
                onChange={(e) => setRecalled(e.target.value)}
              />
              <button type="button" className="nx-btn nx-btn-primary" style={{ marginTop: 10 }} onClick={gradeRecall}>
                Corregir recuerdo
              </button>
            </div>
          )}
          {phase === 'done' && (
            <div>
              <div className="nx-badge nx-badge-success" style={{ marginBottom: 10 }}>
                Recordadas: {hits.filter(Boolean).length} / {WORD_LIST.length}
              </div>
              <div style={{ width: '100%', height: 180 }}>
                <ResponsiveContainer>
                  <BarChart data={serialChart}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(156,169,188,0.14)" />
                    <XAxis dataKey="pos" stroke="#9CA9BC" fontSize={11} />
                    <YAxis domain={[0, 100]} stroke="#9CA9BC" fontSize={10} />
                    <Tooltip contentStyle={{ background: '#090F1E', border: '1px solid rgba(255,255,255,0.14)', borderRadius: 10 }} />
                    <Bar dataKey="ok" name="Recordada (%)" fill="#30D5FF" radius={[6, 6, 0, 0]} isAnimationActive={false} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <button type="button" className="nx-btn nx-btn-sm" style={{ marginTop: 8 }} onClick={startSerial}>
                Repetir
              </button>
            </div>
          )}
        </div>

        <div className="nx-panel">
          <div className="nx-panel-header">
            <h2 className="nx-panel-title">Curva de olvido vs. repetición espaciada (conceptual)</h2>
            <select className="nx-select" style={{ width: 'auto' }} value={spacingDays} onChange={(e) => setSpacingDays(Number(e.target.value))} aria-label="Intervalo de repaso">
              <option value={2}>Repaso cada 2 días</option>
              <option value={3}>Repaso cada 3 días</option>
              <option value={5}>Repaso cada 5 días</option>
            </select>
          </div>
          <div style={{ width: '100%', height: 220 }}>
            <ResponsiveContainer>
              <BarChart data={retentionData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(156,169,188,0.14)" />
                <XAxis dataKey="day" stroke="#9CA9BC" fontSize={10} />
                <YAxis domain={[0, 100]} stroke="#9CA9BC" fontSize={10} unit="%" />
                <Tooltip contentStyle={{ background: '#090F1E', border: '1px solid rgba(255,255,255,0.14)', borderRadius: 10 }} />
                <Bar dataKey="sinRepaso" name="Sin repaso" fill="#64748b" radius={[4, 4, 0, 0]} isAnimationActive={false} />
                <Bar dataKey="espaciado" name="Con recuperación espaciada" fill="#398BFF" radius={[4, 4, 0, 0]} isAnimationActive={false} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <p className="nx-muted" style={{ fontSize: '0.78rem', marginBottom: 0 }}>
            La práctica de recuperación activa espaciada fortalece la estabilidad de la huella frente a la
            relectura pasiva concentrada.
          </p>
        </div>
      </div>

      <div className="nx-grid nx-grid-3">
        {MEMORY_SYSTEMS.map((m) => (
          <div key={m.name} className="nx-panel nx-panel-tight">
            <h3 style={{ margin: '0 0 4px', fontSize: '0.96rem' }}>{m.name}</h3>
            <div className="nx-badge nx-badge-blue" style={{ marginBottom: 8 }}>{m.dur}</div>
            <p className="nx-secondary" style={{ fontSize: '0.83rem', margin: '0 0 6px' }}>{m.desc}</p>
            <div className="nx-muted" style={{ fontSize: '0.76rem' }}><strong>Sustrato:</strong> {m.net}</div>
          </div>
        ))}
      </div>

      <div className="nx-panel" style={{ marginTop: 18 }}>
        <ReferenceList refIds={['nbk-538496', 'pmid-9852584', 'nbk-537023']} />
      </div>
    </div>
  );
}
