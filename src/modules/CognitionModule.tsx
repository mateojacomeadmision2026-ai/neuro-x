import { useCallback, useEffect, useRef, useState } from 'react';
import { Play, RotateCcw } from 'lucide-react';
import { DisclaimerBanner, PageHeader, ReferenceList } from '@/components/ui';
import { useNeuroStore } from '@/stores/useNeuroStore';

type ExpId =
  | 'stroop' | 'nback' | 'gonogo' | 'flanker' | 'srt' | 'crt'
  | 'digit-span' | 'spatial-span' | 'mental-rot' | 'cpt'
  | 'visual-search' | 'simon' | 'priming' | 'interference'
  | 'recognition' | 'prob-learn' | 'stop-signal' | 'rule-switch'
  | 'time-perc' | 'assoc-mem';

interface ExpMeta {
  id: ExpId;
  name: string;
  domain: string;
  instruction: string;
}

export const COGNITIVE_EXPERIMENTS: ExpMeta[] = [
  { id: 'stroop', name: '1. Test de Stroop', domain: 'Control inhibitorio', instruction: 'Pulsa el COLOR DE LA TINTA con la que está escrita la palabra, ignorando lo que dice el texto.' },
  { id: 'nback', name: '2. Tarea N-back (1-back)', domain: 'Memoria de trabajo', instruction: 'Pulsa «Coincide» si la letra actual es igual a la letra inmediatamente anterior; si no, pulsa «Distinta».' },
  { id: 'gonogo', name: '3. Go / No-Go', domain: 'Inhibición motora', instruction: 'Pulsa el botón solo cuando veas un círculo AZUL (Go). No pulses si ves un cuadrado ÁMBAR (No-Go).' },
  { id: 'flanker', name: '4. Tarea de Flanker', domain: 'Atención selectiva', instruction: 'Indica la dirección de la flecha CENTRAL ignorando las flechas laterales.' },
  { id: 'srt', name: '5. Tiempo de reacción simple', domain: 'Velocidad de respuesta', instruction: 'Pulsa «Responder» tan pronto como el círculo cambie a color cian.' },
  { id: 'crt', name: '6. Tiempo de reacción de elección', domain: 'Selección de respuesta', instruction: 'Pulsa el lado que coincida con la posición del círculo iluminado (Izquierda o Derecha).' },
  { id: 'digit-span', name: '7. Memoria de dígitos', domain: 'Memoria a corto plazo', instruction: 'Observa la secuencia de números y escríbela exactamente en el mismo orden.' },
  { id: 'spatial-span', name: '8. Memoria espacial (Corsi)', domain: 'Memoria visuoespacial', instruction: 'Memoriza el orden en que se iluminan las casillas y reprodúcelo haciendo clic.' },
  { id: 'mental-rot', name: '9. Rotación mental', domain: 'Procesamiento espacial', instruction: 'Indica si la letra «R» rotada está en orientación normal o en espejo.' },
  { id: 'cpt', name: '10. Atención sostenida (CPT)', domain: 'Vigilancia', instruction: 'Pulsa «Objetivo» solo cuando aparezca la letra «X» entre distractores.' },
  { id: 'visual-search', name: '11. Búsqueda visual', domain: 'Atención visual', instruction: 'Indica si existe una «T» azul entre las «L» y «T» grises de la cuadrícula.' },
  { id: 'simon', name: '12. Efecto Simon', domain: 'Conflicto espacial', instruction: 'Ignora el lado de la pantalla: si es «A» pulsa Izquierda; si es «B» pulsa Derecha.' },
  { id: 'priming', name: '13. Priming semántico', domain: 'Acceso léxico', instruction: 'Tras una palabra breve, decide si la palabra objetivo es un órgano/estructura real o una pseudopalabra.' },
  { id: 'interference', name: '14. Interferencia retroactiva', domain: 'Consolidación / olvido', instruction: 'Recuerda el trigrama de 3 letras tras responder una operación aritmética breve.' },
  { id: 'recognition', name: '15. Reconocimiento (antiguo/nuevo)', domain: 'Memoria episódica', instruction: 'Tras revisar 4 palabras, decide si cada palabra de prueba era «Vista» o «Nueva».' },
  { id: 'prob-learn', name: '16. Aprendizaje probabilístico', domain: 'Recompensa', instruction: 'Elige entre dos opciones (A o B); una entrega puntos con mayor probabilidad (75% vs 25%).' },
  { id: 'stop-signal', name: '17. Inhibición (Stop-Signal)', domain: 'Control ejecutivo', instruction: 'Pulsa la dirección de la flecha salvo que aparezca la etiqueta «DETENER».' },
  { id: 'rule-switch', name: '18. Cambio de reglas', domain: 'Flexibilidad cognitiva', instruction: 'Responde según la regla activa indicada arriba: «Par/Impar» o «Mayor/Menor que 5».' },
  { id: 'time-perc', name: '19. Percepción temporal', domain: 'Estimación temporal', instruction: 'Pulsa «Iniciar» y pulsa «Detener» cuando estimes que han pasado exactamente 3,0 segundos.' },
  { id: 'assoc-mem', name: '20. Memoria asociativa', domain: 'Aprendizaje relacional', instruction: 'Memoriza 3 pares (estructura–ciudad ficticia) y selecciona la pareja correcta en la prueba.' },
];

const STROOP_COLORS = [
  { name: 'Azul', hex: '#398BFF' },
  { name: 'Verde', hex: '#2dd4bf' },
  { name: 'Ámbar', hex: '#fbbf24' },
  { name: 'Coral', hex: '#f87171' },
];

interface TrialData {
  prompt: string;
  color?: string;
  side?: 'left' | 'right';
  rotate?: number;
  mirror?: boolean;
  stop?: boolean;
  rule?: string;
  grid?: { ch: string; target: boolean }[];
  options: string[];
  correct: string;
  isNoGo?: boolean;
  waitMs?: number;
  answerText?: string;
}

function makeTrials(id: ExpId, practice: boolean): TrialData[] {
  const n = practice ? 2 : 6;
  const arr: TrialData[] = [];
  const letters = ['A', 'K', 'M', 'R', 'S', 'T'];

  if (id === 'stroop') {
    for (let i = 0; i < n; i++) {
      const word = STROOP_COLORS[Math.floor(Math.random() * 4)];
      const ink = STROOP_COLORS[Math.floor(Math.random() * 4)];
      arr.push({ prompt: word.name.toUpperCase(), color: ink.hex, options: STROOP_COLORS.map((c) => c.name), correct: ink.name });
    }
  } else if (id === 'nback') {
    let prev = 'K';
    for (let i = 0; i < n; i++) {
      const match = Math.random() < 0.5;
      const cur = match ? prev : letters.filter((l) => l !== prev)[Math.floor(Math.random() * 5)];
      arr.push({ prompt: `${prev}  →  ${cur}`, options: ['Coincide', 'Distinta'], correct: match ? 'Coincide' : 'Distinta' });
      prev = cur;
    }
  } else if (id === 'gonogo' || id === 'cpt') {
    for (let i = 0; i < n; i++) {
      const go = Math.random() < 0.65;
      arr.push({
        prompt: id === 'gonogo' ? (go ? '●' : '■') : go ? 'X' : letters[i % letters.length],
        color: go ? '#398BFF' : '#fbbf24',
        options: [id === 'gonogo' ? 'Pulsar (Go)' : 'Objetivo (X)', 'Omitir'],
        correct: go ? (id === 'gonogo' ? 'Pulsar (Go)' : 'Objetivo (X)') : 'Omitir',
        isNoGo: !go,
      });
    }
  } else if (id === 'flanker') {
    for (let i = 0; i < n; i++) {
      const right = Math.random() < 0.5;
      const cong = Math.random() < 0.5;
      const c = right ? '→' : '←';
      const f = cong ? c : right ? '←' : '→';
      arr.push({ prompt: `${f} ${f} ${c} ${f} ${f}`, options: ['Izquierda', 'Derecha'], correct: right ? 'Derecha' : 'Izquierda' });
    }
  } else if (id === 'srt') {
    for (let i = 0; i < n; i++) {
      arr.push({ prompt: '●', color: '#30D5FF', options: ['Responder'], correct: 'Responder', waitMs: 500 + Math.floor(Math.random() * 900) });
    }
  } else if (id === 'crt') {
    for (let i = 0; i < n; i++) {
      const s: 'left' | 'right' = Math.random() < 0.5 ? 'left' : 'right';
      arr.push({ prompt: '●', color: '#30D5FF', side: s, options: ['Izquierda', 'Derecha'], correct: s === 'left' ? 'Izquierda' : 'Derecha' });
    }
  } else if (id === 'mental-rot') {
    for (let i = 0; i < n; i++) {
      const mirror = Math.random() < 0.5;
      arr.push({ prompt: 'R', rotate: [45, 90, 135, 180, 270][i % 5], mirror, options: ['Normal', 'Espejo'], correct: mirror ? 'Espejo' : 'Normal' });
    }
  } else if (id === 'visual-search') {
    for (let i = 0; i < n; i++) {
      const present = Math.random() < 0.55;
      const tPos = Math.floor(Math.random() * 12);
      const grid = Array.from({ length: 12 }, (_, idx) =>
        present && idx === tPos ? { ch: 'T', target: true } : { ch: idx % 2 === 0 ? 'L' : 'T', target: false },
      );
      arr.push({ prompt: '¿Hay una T azul?', grid, options: ['Presente', 'Ausente'], correct: present ? 'Presente' : 'Ausente' });
    }
  } else if (id === 'simon') {
    for (let i = 0; i < n; i++) {
      const ch = Math.random() < 0.5 ? 'A' : 'B';
      const side: 'left' | 'right' = Math.random() < 0.5 ? 'left' : 'right';
      arr.push({ prompt: ch, side, options: ['Izquierda (A)', 'Derecha (B)'], correct: ch === 'A' ? 'Izquierda (A)' : 'Derecha (B)' });
    }
  } else if (id === 'priming') {
    const bank = [
      ['Médico → CEREBELO', true], ['Zapato → TALEMO', false], ['Nervio → SINAPSIS', true],
      ['Mesa → PLONIRA', false], ['Pulso → CORTEZA', true], ['Silla → DENDROPA', false],
    ] as const;
    for (let i = 0; i < n; i++) {
      const [p, ok] = bank[i % bank.length];
      arr.push({ prompt: p, options: ['Real', 'Pseudopalabra'], correct: ok ? 'Real' : 'Pseudopalabra' });
    }
  } else if (id === 'interference') {
    const items = [
      ['Memoriza: K R M · ¿Cuánto es 7 + 5?', '12 (siguiente: escribe KRM)', 'KRM'],
      ['Memoriza: T B P · ¿Cuánto es 9 + 4?', '13', 'TBP'],
      ['Memoriza: D L S · ¿Cuánto es 8 + 6?', '14', 'DLS'],
    ];
    for (let i = 0; i < Math.min(n, 3); i++) {
      arr.push({ prompt: `${items[i][0]} — Elige el trigrama correcto:`, options: [items[i][2], 'X N Q', 'P R V'], correct: items[i][2] });
    }
  } else if (id === 'recognition') {
    const seen = new Set(['TÁLAMO', 'AXÓN', 'MIELINA', 'ÍNSULA']);
    const pool = ['TÁLAMO', 'PÉNDULO', 'AXÓN', 'CÁPSULA', 'MIELINA', 'ÍNSULA'];
    for (let i = 0; i < n; i++) {
      const w = pool[i % pool.length];
      arr.push({ prompt: `Estudiadas: Tálamo, Axón, Mielina, Ínsula · Prueba: ${w}`, options: ['Vista', 'Nueva'], correct: seen.has(w) ? 'Vista' : 'Nueva' });
    }
  } else if (id === 'prob-learn') {
    for (let i = 0; i < n; i++) {
      const winA = Math.random() < 0.75;
      arr.push({ prompt: `Ensayo ${i + 1}: elige una carta`, options: ['Opción A', 'Opción B'], correct: winA ? 'Opción A' : 'Opción B' });
    }
  } else if (id === 'stop-signal') {
    for (let i = 0; i < n; i++) {
      const stop = Math.random() < 0.35;
      const right = Math.random() < 0.5;
      arr.push({ prompt: right ? '→' : '←', stop, options: ['Izquierda', 'Detener', 'Derecha'], correct: stop ? 'Detener' : right ? 'Derecha' : 'Izquierda' });
    }
  } else if (id === 'rule-switch') {
    for (let i = 0; i < n; i++) {
      const num = [2, 3, 4, 6, 7, 8][i % 6];
      const byParity = i % 2 === 0;
      arr.push({
        rule: byParity ? 'Regla: PAR / IMPAR' : 'Regla: MAYOR / MENOR QUE 5',
        prompt: String(num),
        options: byParity ? ['Par', 'Impar'] : ['Menor', 'Mayor'],
        correct: byParity ? (num % 2 === 0 ? 'Par' : 'Impar') : num > 5 ? 'Mayor' : 'Menor',
      });
    }
  } else if (id === 'assoc-mem') {
    const pairs = [
      ['Hipocampo ↔ Norbia', 'Hipocampo', 'Norbia'],
      ['Cerebelo ↔ Keltan', 'Cerebelo', 'Keltan'],
      ['Tálamo ↔ Verdis', 'Tálamo', 'Verdis'],
    ];
    for (let i = 0; i < Math.min(n, 3); i++) {
      arr.push({ prompt: `Recuerda (${pairs.map((p) => p[0]).join(' · ')}) — ¿Pareja de ${pairs[i][1]}?`, options: ['Norbia', 'Keltan', 'Verdis'], correct: pairs[i][2] });
    }
  }
  return arr;
}

export default function CognitionModule() {
  const [selected, setSelected] = useState<ExpMeta>(COGNITIVE_EXPERIMENTS[0]);
  const [status, setStatus] = useState<'idle' | 'wait' | 'run' | 'done'>('idle');
  const [practice, setPractice] = useState(false);
  const [trials, setTrials] = useState<TrialData[]>([]);
  const [idx, setIdx] = useState(0);
  const [rts, setRts] = useState<number[]>([]);
  const [hits, setHits] = useState(0);
  const [errors, setErrors] = useState(0);
  const [lastSummary, setLastSummary] = useState<string>('');
  const startTs = useRef(0);

  // Estados dedicados para dígitos, Corsi y tiempo
  const [digitSeq, setDigitSeq] = useState('');
  const [digitShow, setDigitShow] = useState(false);
  const [digitInput, setDigitInput] = useState('');
  const [corsiSeq, setCorsiSeq] = useState<number[]>([]);
  const [corsiShow, setCorsiShow] = useState(false);
  const [corsiPick, setCorsiPick] = useState<number[]>([]);
  const [timeStart, setTimeStart] = useState<number | null>(null);

  const recordExperimentResult = useNeuroStore((s) => s.recordExperimentResult);
  const history = useNeuroStore((s) => s.experimentResults);

  const finish = useCallback(
    (acc: number, meanRt: number, err: number, label?: string, val?: string) => {
      setStatus('done');
      const sd =
        rts.length > 1
          ? Math.round(Math.sqrt(rts.reduce((a, b) => a + (b - meanRt) ** 2, 0) / rts.length))
          : 0;
      setLastSummary(`Precisión: ${acc}% · TR medio: ${meanRt} ms · DE: ${sd} ms · Errores: ${err}${val ? ` · ${label}: ${val}` : ''}`);
      if (!practice) {
        recordExperimentResult({
          experimentId: selected.id,
          experimentName: selected.name,
          accuracy: acc,
          meanRtMs: meanRt,
          rtStdMs: sd,
          errors: err,
          metricLabel: label,
          metricValue: val,
        });
      }
    },
    [practice, recordExperimentResult, rts, selected.id, selected.name],
  );

  const start = (isPractice: boolean) => {
    setPractice(isPractice);
    setRts([]);
    setHits(0);
    setErrors(0);
    setIdx(0);
    setLastSummary('');

    if (selected.id === 'digit-span') {
      const seq = Array.from({ length: isPractice ? 3 : 5 }, () => Math.floor(Math.random() * 10)).join('');
      setDigitSeq(seq);
      setDigitInput('');
      setDigitShow(true);
      setStatus('run');
      window.setTimeout(() => setDigitShow(false), 2000);
      return;
    }
    if (selected.id === 'spatial-span') {
      const seq: number[] = [];
      while (seq.length < (isPractice ? 3 : 4)) {
        const c = Math.floor(Math.random() * 9);
        if (!seq.includes(c)) seq.push(c);
      }
      setCorsiSeq(seq);
      setCorsiPick([]);
      setCorsiShow(true);
      setStatus('run');
      window.setTimeout(() => setCorsiShow(false), 1800);
      return;
    }
    if (selected.id === 'time-perc') {
      setTimeStart(null);
      setStatus('run');
      return;
    }

    const list = makeTrials(selected.id, isPractice);
    setTrials(list);
    if (list[0]?.waitMs) {
      setStatus('wait');
      window.setTimeout(() => {
        startTs.current = performance.now();
        setStatus('run');
      }, list[0].waitMs);
    } else {
      startTs.current = performance.now();
      setStatus('run');
    }
  };

  useEffect(() => {
    setStatus('idle');
    setLastSummary('');
  }, [selected.id]);

  const answer = (opt: string) => {
    const tr = trials[idx];
    if (!tr) return;
    const rt = Math.round(performance.now() - startTs.current);
    const ok = opt === tr.correct;
    const nextRts = [...rts, rt];
    const nextHits = hits + (ok ? 1 : 0);
    const nextErr = errors + (ok ? 0 : 1);
    setRts(nextRts);
    setHits(nextHits);
    setErrors(nextErr);

    if (idx + 1 >= trials.length) {
      const mean = Math.round(nextRts.reduce((a, b) => a + b, 0) / nextRts.length);
      finish(Math.round((nextHits / trials.length) * 100), mean, nextErr);
    } else {
      const next = trials[idx + 1];
      setIdx(idx + 1);
      if (next.waitMs) {
        setStatus('wait');
        window.setTimeout(() => {
          startTs.current = performance.now();
          setStatus('run');
        }, next.waitMs);
      } else {
        startTs.current = performance.now();
      }
    }
  };

  const cur = trials[idx];

  return (
    <div>
      <PageHeader
        kicker="Módulo XXX · Laboratorio experimental"
        title="Neurociencia cognitiva (20 experimentos)"
        subtitle="Batería interactiva de 20 paradigmas clásicos con medición de tiempos de reacción, práctica previa, aleatorización y registro local."
        moduleId="cognition"
        route="/cognition"
        evidence="modelo_educativo"
      />

      <DisclaimerBanner tone="warning">
        Los tiempos de reacción dependen del hardware, pantalla, navegador y latencia táctil/teclado.
        Estos ejercicios son estrictamente educativos: <strong>no calculan coeficiente intelectual ni diagnostican TDAH, demencia u otros trastornos</strong>. Sin estímulos estroboscópicos.
      </DisclaimerBanner>

      <div className="nx-split-side">
        <div className="nx-panel">
          <h2 className="nx-panel-title" style={{ marginBottom: 10 }}>Paradigmas (20)</h2>
          <div className="nx-list nx-scroll-box">
            {COGNITIVE_EXPERIMENTS.map((e) => (
              <button key={e.id} type="button" className={`nx-list-btn ${selected.id === e.id ? 'active' : ''}`} onClick={() => setSelected(e)}>
                <span style={{ fontSize: '0.82rem' }}>{e.name}</span>
                <span className="nx-muted" style={{ fontSize: '0.7rem' }}>{e.domain.split(' ')[0]}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="nx-grid">
          <div className="nx-panel" style={{ minHeight: 320, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div>
              <div className="nx-badge nx-badge-blue" style={{ marginBottom: 6 }}>{selected.domain}</div>
              <h2 className="nx-panel-title" style={{ fontSize: '1.25rem' }}>{selected.name}</h2>
              <p className="nx-secondary" style={{ fontSize: '0.88rem' }}>{selected.instruction}</p>
            </div>

            {status === 'idle' && (
              <div className="nx-actions" style={{ marginTop: 18 }}>
                <button type="button" className="nx-btn" onClick={() => start(true)}>Ensayo de práctica</button>
                <button type="button" className="nx-btn nx-btn-primary" onClick={() => start(false)}>
                  <Play size={15} /> Iniciar experimento
                </button>
              </div>
            )}

            {status === 'wait' && (
              <div style={{ textAlign: 'center', padding: 40, color: 'var(--text-muted)', fontSize: '1.1rem' }}>
                Espera la señal…
              </div>
            )}

            {status === 'run' && selected.id === 'digit-span' && (
              <div style={{ textAlign: 'center', padding: 20 }}>
                {digitShow ? (
                  <div className="nx-mono" style={{ fontSize: '2.6rem', fontWeight: 700, letterSpacing: '0.3em', color: 'var(--accent-cyan)' }}>{digitSeq}</div>
                ) : (
                  <div style={{ maxWidth: 280, margin: '0 auto' }}>
                    <input className="nx-input nx-mono" value={digitInput} onChange={(e) => setDigitInput(e.target.value)} placeholder="Escribe los dígitos" />
                    <button
                      type="button"
                      className="nx-btn nx-btn-primary"
                      style={{ marginTop: 10 }}
                      onClick={() => {
                        const ok = digitInput.trim() === digitSeq;
                        finish(ok ? 100 : 0, 0, ok ? 0 : 1, 'Secuencia', digitSeq);
                      }}
                    >
                      Comprobar
                    </button>
                  </div>
                )}
              </div>
            )}

            {status === 'run' && selected.id === 'spatial-span' && (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 64px)', gap: 8, justifyContent: 'center', margin: '12px auto' }}>
                {Array.from({ length: 9 }, (_, i) => {
                  const pos = corsiSeq.indexOf(i);
                  const picked = corsiPick.includes(i);
                  return (
                    <button
                      key={i}
                      type="button"
                      className="nx-btn"
                      style={{
                        height: 64,
                        background: (corsiShow && pos !== -1) || picked ? 'var(--accent-cyan-soft)' : 'var(--bg-deep)',
                        borderColor: (corsiShow && pos !== -1) || picked ? 'var(--accent-cyan)' : 'var(--border-default)',
                      }}
                      disabled={corsiShow}
                      onClick={() => {
                        const next = [...corsiPick, i];
                        setCorsiPick(next);
                        if (next.length >= corsiSeq.length) {
                          const ok = next.every((v, k) => v === corsiSeq[k]);
                          finish(ok ? 100 : 0, 0, ok ? 0 : 1, 'Longitud', String(corsiSeq.length));
                        }
                      }}
                    >
                      {corsiShow && pos !== -1 ? pos + 1 : ''}
                    </button>
                  );
                })}
              </div>
            )}

            {status === 'run' && selected.id === 'time-perc' && (
              <div style={{ textAlign: 'center', padding: 24 }}>
                {timeStart === null ? (
                  <button type="button" className="nx-btn nx-btn-primary" onClick={() => setTimeStart(performance.now())}>
                    Iniciar conteo mental (meta: 3,0 s)
                  </button>
                ) : (
                  <button
                    type="button"
                    className="nx-btn nx-btn-primary"
                    onClick={() => {
                      const elapsed = Math.round(performance.now() - timeStart);
                      const diff = Math.abs(elapsed - 3000);
                      finish(Math.max(0, Math.round(100 - diff / 30)), elapsed, diff > 500 ? 1 : 0, 'Estimación', `${(elapsed / 1000).toFixed(2)} s`);
                    }}
                  >
                    Detener ahora
                  </button>
                )}
              </div>
            )}

            {status === 'run' && cur && (
              <div style={{ textAlign: 'center', padding: '14px 0' }}>
                <div className="nx-muted" style={{ fontSize: '0.76rem', marginBottom: 8 }}>
                  {practice ? 'PRÁCTICA · ' : ''}Ensayo {idx + 1} / {trials.length}
                </div>
                {cur.rule && <div className="nx-badge nx-badge-violet" style={{ marginBottom: 10 }}>{cur.rule}</div>}
                {cur.stop && <div className="nx-badge nx-badge-danger" style={{ marginBottom: 10 }}>DETENER</div>}

                {cur.grid ? (
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 48px)', gap: 8, justifyContent: 'center', margin: '10px auto 18px' }}>
                    {cur.grid.map((cell, i) => (
                      <div key={i} className="nx-panel nx-panel-tight" style={{ textAlign: 'center', fontWeight: 700, color: cell.target ? '#30D5FF' : '#9CA9BC' }}>
                        {cell.ch}
                      </div>
                    ))}
                  </div>
                ) : (
                  <div
                    style={{
                      fontSize: cur.prompt.length > 18 ? '1.1rem' : '2.8rem',
                      fontWeight: 700,
                      color: cur.color ?? 'var(--text-primary)',
                      margin: '18px 0 24px',
                      textAlign: cur.side === 'left' ? 'left' : cur.side === 'right' ? 'right' : 'center',
                      padding: '0 24px',
                      transform: cur.rotate ? `rotate(${cur.rotate}deg) scaleX(${cur.mirror ? -1 : 1})` : undefined,
                      display: cur.rotate ? 'inline-block' : 'block',
                    }}
                  >
                    {cur.prompt}
                  </div>
                )}

                <div className="nx-actions" style={{ justifyContent: 'center' }}>
                  {cur.options.map((opt) => (
                    <button key={opt} type="button" className="nx-btn nx-btn-primary" onClick={() => answer(opt)}>
                      {opt}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {status === 'done' && (
              <div style={{ marginTop: 14 }}>
                <div className="nx-notice nx-notice-info">{lastSummary}{practice ? ' (práctica, no guardada)' : ' (guardado localmente)'}</div>
                <div className="nx-actions">
                  <button type="button" className="nx-btn nx-btn-primary nx-btn-sm" onClick={() => start(false)}>
                    <RotateCcw size={14} /> Repetir
                  </button>
                </div>
              </div>
            )}
          </div>

          <div className="nx-panel">
            <h3 className="nx-panel-title" style={{ marginBottom: 8 }}>Resultados guardados recientes</h3>
            {history.length === 0 ? (
              <div className="nx-muted" style={{ fontSize: '0.84rem' }}>Completa un experimento (modo normal) para ver tu evolución local.</div>
            ) : (
              <div className="nx-table-wrap">
                <table className="nx-table">
                  <thead><tr><th>Experimento</th><th>Precisión</th><th>TR medio</th><th>Errores</th></tr></thead>
                  <tbody>
                    {history.slice(0, 8).map((h) => (
                      <tr key={h.id}>
                        <td>{h.experimentName}</td>
                        <td className="nx-mono">{h.accuracy}%</td>
                        <td className="nx-mono">{h.meanRtMs ? `${h.meanRtMs} ms` : h.metricValue ?? '—'}</td>
                        <td className="nx-mono">{h.errors}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
            <ReferenceList refIds={['nbk-538496']} />
          </div>
        </div>
      </div>
    </div>
  );
}
