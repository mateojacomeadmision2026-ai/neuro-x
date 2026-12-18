import { useMemo, useState } from 'react';
import {
  Area,
  AreaChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  DisclaimerBanner,
  ModelDocumentation,
  PageHeader,
  SliderField,
} from '@/components/ui';
import { runBorbelyTwoProcess, type SleepStage } from '@/simulations/physiology';

const STAGE_DETAILS: Record<SleepStage, { name: string; eeg: string; phys: string; memory: string }> = {
  W: { name: 'Vigilia (W)', eeg: 'Alfa posterior (8–12 Hz) con ojos cerrados; beta (13–30 Hz) con atención.', phys: 'Tono muscular conservado; orexina, noradrenalina, histamina y acetilcolina activas.', memory: 'Codificación sensorial activa y memoria de trabajo.' },
  N1: { name: 'NREM N1 (~5%)', eeg: 'Transición alfa → theta (4–7 Hz) de baja amplitud.', phys: 'Umbral de despertar bajo; movimientos oculares lentos.', memory: 'Fase breve de transición.' },
  N2: { name: 'NREM N2 (~45%)', eeg: 'Fondo theta con husos de sueño (12–14 Hz) y complejos K.', phys: 'Descienden frecuencia cardíaca y temperatura corporal.', memory: 'Los husos tálamo-corticales se asocian con consolidación motora y declarativa.' },
  N3: { name: 'NREM N3 / Ondas lentas (~25%)', eeg: 'Ondas delta (< 4 Hz) de alta amplitud.', phys: 'Máximo umbral de despertar; predominio parasimpático; actividad glinfática en estudio.', memory: 'Consolidación de memoria declarativa (hipocampo-neocorteza).' },
  REM: { name: 'Sueño REM (~25%)', eeg: 'Frecuencia mixta similar a vigilia; ondas en dientes de sierra (2–6 Hz).', phys: 'Atonía muscular esquelética (salvo ojos/diafragma), alta actividad colinérgica y sueños vívidos.', memory: 'Integración emocional y consolidación complementaria.' },
};

const DISORDERS = [
  { name: 'Insomnio', desc: 'Dificultad persistente para iniciar o mantener el sueño con repercusión diurna pese a oportunidad adecuada.' },
  { name: 'Narcolepsia tipo 1', desc: 'Somnolencia diurna excesiva y cataplejía asociadas a pérdida de neuronas orexinérgicas del hipotálamo lateral.' },
  { name: 'Apnea obstructiva del sueño', desc: 'Episodios repetidos de colapso de la vía aérea superior durante el sueño que fragmentan la arquitectura.' },
  { name: 'Parálisis del sueño', desc: 'Persistencia transitoria de la atonía muscular propia del REM al conciliar el sueño o despertar.' },
  { name: 'Parasomnias', desc: 'Conductas o experiencias indeseables asociadas a NREM (sonambulismo) o REM (trastorno de conducta del REM).' },
];

export default function SleepLabModule() {
  const [bedtime, setBedtime] = useState(23);
  const [duration, setDuration] = useState(8);
  const [caffeine, setCaffeine] = useState(0);
  const [cafHour, setCafHour] = useState(16);
  const [shift, setShift] = useState(0);
  const [deprivation, setDeprivation] = useState(0);
  const [selectedStage, setSelectedStage] = useState<SleepStage>('N3');

  const sim = useMemo(
    () =>
      runBorbelyTwoProcess({
        bedtimeHour: bedtime,
        sleepDurationHours: duration,
        caffeineMg: caffeine,
        caffeineHour: cafHour,
        circadianShiftHours: shift,
        priorDeprivationHours: deprivation,
      }),
    [bedtime, duration, caffeine, cafHour, shift, deprivation],
  );

  const stageInfo = STAGE_DETAILS[selectedStage];

  return (
    <div>
      <PageHeader
        kicker="Módulo XXI · Cronobiología y sueño"
        title="Sleep Lab"
        subtitle="Modelo conceptual de dos procesos de Borbély (1982), núcleo supraquiasmático, adenosina, melatonina, hipnograma interactivo y trastornos del sueño."
        moduleId="sleep-lab"
        route="/sleep-lab"
        modelCategory="C"
        evidence="modelo_educativo"
      />

      <DisclaimerBanner tone="warning">
        Simulación conceptual de 48 horas basada en el modelo de Borbély (1982). No estima ni diagnostica
        tu calidad real de sueño ni sustituye polisomnografía o consejo médico individual.
      </DisclaimerBanner>

      <div className="nx-split-main">
        <div className="nx-grid">
          <div className="nx-panel">
            <h2 className="nx-panel-title" style={{ marginBottom: 10 }}>
              Procesos S (homeostático), C (circadiano) y melatonina (48 h)
            </h2>
            <div style={{ width: '100%', height: 260 }}>
              <ResponsiveContainer>
                <LineChart data={sim.timeline}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(156,169,188,0.14)" />
                  <XAxis dataKey="hour" stroke="#9CA9BC" fontSize={11} unit=" h" />
                  <YAxis domain={[0, 1]} stroke="#9CA9BC" fontSize={11} />
                  <Tooltip contentStyle={{ background: '#090F1E', border: '1px solid rgba(255,255,255,0.14)', borderRadius: 10 }} />
                  <Legend wrapperStyle={{ fontSize: 12 }} />
                  <Line type="monotone" dataKey="processS" name="Proceso S (presión efectiva)" stroke="#30D5FF" dot={false} strokeWidth={2.2} isAnimationActive={false} />
                  <Line type="monotone" dataKey="processC" name="Proceso C (alerta NSQ)" stroke="#fbbf24" dot={false} strokeWidth={2} isAnimationActive={false} />
                  <Line type="monotone" dataKey="melatonin" name="Melatonina (rel.)" stroke="#905CFF" dot={false} strokeWidth={1.8} isAnimationActive={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="nx-panel">
            <h2 className="nx-panel-title" style={{ marginBottom: 10 }}>Hipnograma conceptual ({duration} h)</h2>
            <div style={{ width: '100%', height: 200 }}>
              <ResponsiveContainer>
                <AreaChart data={sim.hypnogram}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(156,169,188,0.14)" />
                  <XAxis dataKey="hourLabel" stroke="#9CA9BC" fontSize={10} interval={5} />
                  <YAxis
                    domain={[0, 4]}
                    ticks={[0, 1, 2, 3, 4]}
                    tickFormatter={(v) => ['N3', 'N2', 'N1', 'REM', 'W'][v] ?? ''}
                    stroke="#9CA9BC"
                    fontSize={11}
                  />
                  <Tooltip contentStyle={{ background: '#090F1E', border: '1px solid rgba(255,255,255,0.14)', borderRadius: 10 }} />
                  <Area type="stepAfter" dataKey="level" name="Fase" stroke="#398BFF" fill="rgba(57,139,255,0.22)" strokeWidth={2} isAnimationActive={false} />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            <div className="nx-chip-row" style={{ marginTop: 12 }}>
              {(['W', 'N1', 'N2', 'N3', 'REM'] as SleepStage[]).map((st) => (
                <button
                  key={st}
                  type="button"
                  className={`nx-btn nx-btn-sm ${selectedStage === st ? 'nx-btn-active' : ''}`}
                  onClick={() => setSelectedStage(st)}
                >
                  {st}
                </button>
              ))}
            </div>
            <div className="nx-prose" style={{ marginTop: 12 }}>
              <h3>{stageInfo.name}</h3>
              <p><strong>EEG característico:</strong> {stageInfo.eeg}</p>
              <p><strong>Fisiología:</strong> {stageInfo.phys}</p>
              <p><strong>Memoria y plasticidad:</strong> {stageInfo.memory}</p>
            </div>
          </div>

          <ModelDocumentation
            modelName="Modelo de dos procesos (Borbély, 1982)"
            formula="Vigilia: S(t+Δt) = 1 − (1−S)·e^(−Δt/18.2h) · Sueño: S(t+Δt) = S·e^(−Δt/4.2h)"
            assumptions={[
              'El Proceso S refleja acumulación exponencial de presión homeostática (adenosina) durante la vigilia y disipación exponencial en sueño.',
              'El Proceso C oscila con período de ~24 h sincronizado por el núcleo supraquiasmático (NSQ) y la luz.',
              'La cafeína antagoniza conceptualmente los receptores de adenosina con decaimiento exponencial (~5 h) sin reducir la deuda real.',
            ]}
            limitations={[
              'No modela variabilidad genética (cronotipos reales), edad, arquitectura patológica ni fármacos sedantes.',
            ]}
            refIds={['pmid-7185792', 'nbk-526132', 'nbk-551680', 'ninds-sleep']}
          />
        </div>

        <div className="nx-grid">
          <div className="nx-panel">
            <h2 className="nx-panel-title" style={{ marginBottom: 12 }}>Horarios y moduladores</h2>
            <SliderField label="Hora de acostarse" value={bedtime} min={19} max={27} step={0.5} unit="h" onChange={setBedtime} />
            <SliderField label="Duración del sueño" value={duration} min={4} max={10} step={0.5} unit="h" onChange={setDuration} />
            <SliderField label="Privación previa" value={deprivation} min={0} max={20} step={1} unit="h" onChange={setDeprivation} />
            <SliderField label="Desfase circadiano (jet lag)" value={shift} min={-6} max={6} step={1} unit="h" onChange={setShift} />
            <SliderField label="Cafeína (antagonismo adenosina)" value={caffeine} min={0} max={400} step={25} unit="mg" onChange={setCaffeine} />
            {caffeine > 0 && (
              <SliderField label="Hora de ingesta de cafeína" value={cafHour} min={7} max={22} step={1} unit="h" onChange={setCafHour} />
            )}
          </div>

          <div className="nx-panel">
            <h2 className="nx-panel-title" style={{ marginBottom: 10 }}>Alteraciones estudiadas</h2>
            <div className="nx-prose">
              {DISORDERS.map((d) => (
                <div key={d.name} style={{ marginBottom: 10 }}>
                  <strong style={{ fontSize: '0.86rem' }}>{d.name}</strong>
                  <p style={{ margin: '2px 0 0', fontSize: '0.82rem' }}>{d.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
