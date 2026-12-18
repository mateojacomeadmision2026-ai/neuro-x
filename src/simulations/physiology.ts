/**
 * Modelos fisiológicos educativos documentados:
 * - Modelo de dos procesos del sueño (Borbély 1982, PMID 7185792)
 * - Curvas concentración-respuesta de Hill / Clark-Ariëns
 * - Relación volumen-presión intracraneal conceptual (doctrina de Monro-Kellie)
 * - Retroalimentación negativa neuroendocrina (ejes HPA / HPT / HPG)
 * - Generador sintético de EEG 10-20 con bandas de frecuencia y artefactos
 * - Escalas educativas Glasgow (GCS / GCS-P) y estratificación NIHSS
 */

export interface BorbelyParams {
  bedtimeHour: number; // 0..23
  sleepDurationHours: number; // 3..11
  caffeineMg: number; // 0..400
  caffeineHour: number; // 0..23
  circadianShiftHours: number; // -6..+6
  priorDeprivationHours: number; // 0..24
}

export interface BorbelyPoint {
  hour: number;
  label: string;
  processS: number; // presión homeostática efectiva (0..1)
  adenosine: number;
  processC: number; // señal circadiana de alerta (0..1)
  melatonin: number; // 0..1
  sleepPropensity: number; // S - C
  asleep: boolean;
}

export type SleepStage = 'W' | 'REM' | 'N1' | 'N2' | 'N3';
export const STAGE_NUMERIC: Record<SleepStage, number> = { W: 4, REM: 3, N1: 2, N2: 1, N3: 0 };

export function runBorbelyTwoProcess(p: BorbelyParams): {
  timeline: BorbelyPoint[];
  hypnogram: { minute: number; hourLabel: string; stage: SleepStage; level: number }[];
} {
  const tauRise = 18.2; // h (constante clásica Daan/Borbély)
  const tauDecay = 4.2; // h
  let s = Math.min(0.95, 0.28 + p.priorDeprivationHours * 0.025);
  const timeline: BorbelyPoint[] = [];
  const step = 0.5;

  const isSleeping = (hMod: number) => {
    const start = ((p.bedtimeHour % 24) + 24) % 24;
    const end = (start + p.sleepDurationHours) % 24;
    if (start < end) return hMod >= start && hMod < end;
    return hMod >= start || hMod < end;
  };

  for (let h = 0; h <= 48; h += step) {
    const hMod = h % 24;
    const asleep = isSleeping(hMod);
    if (asleep) {
      s = s * Math.exp(-step / tauDecay);
    } else {
      s = 1 - (1 - s) * Math.exp(-step / tauRise);
    }

    // Proceso C: mínimo de alerta ~04:30, máximo ~18:30 (desplazado)
    const phase = ((hMod - p.circadianShiftHours - 16.5) / 24) * 2 * Math.PI;
    const processC = 0.5 + 0.34 * Math.cos(phase);

    // Melatonina: pico nocturno ~02:30
    const melPhase = ((hMod - p.circadianShiftHours - 2.5) / 24) * 2 * Math.PI;
    const melatonin = Math.max(0, Math.pow(Math.max(0, Math.cos(melPhase)), 2.2));

    // Antagonismo educativo de adenosina por cafeína (vida media ~5 h)
    const hoursSinceCaf = hMod >= p.caffeineHour ? hMod - p.caffeineHour : hMod + 24 - p.caffeineHour;
    const cafEffect = p.caffeineMg > 0 ? Math.min(0.28, (p.caffeineMg / 400) * 0.28 * Math.exp(-hoursSinceCaf / 5)) : 0;
    const effectiveS = Math.max(0.05, s - cafEffect);

    const hh = Math.floor(hMod).toString().padStart(2, '0');
    const mm = hMod % 1 === 0 ? '00' : '30';
    timeline.push({
      hour: h,
      label: `D${h < 24 ? 1 : 2} ${hh}:${mm}`,
      processS: Number(effectiveS.toFixed(3)),
      adenosine: Number(s.toFixed(3)),
      processC: Number(processC.toFixed(3)),
      melatonin: Number(melatonin.toFixed(3)),
      sleepPropensity: Number((effectiveS - processC).toFixed(3)),
      asleep,
    });
  }

  // Hipnograma educativo por ciclos ultradianos de ~90 min (predominio N3 temprano, REM tardío)
  const totalMin = Math.round(p.sleepDurationHours * 60);
  const hypnogram: { minute: number; hourLabel: string; stage: SleepStage; level: number }[] = [];
  for (let m = 0; m <= totalMin; m += 10) {
    const cycle = Math.floor(m / 90);
    const inCycle = (m % 90) / 90;
    let stage: SleepStage = 'N2';
    if (m === 0) stage = 'W';
    else if (m === 10) stage = 'N1';
    else if (cycle === 0) {
      stage = inCycle < 0.22 ? 'N2' : inCycle < 0.72 ? 'N3' : inCycle < 0.88 ? 'N2' : 'REM';
    } else if (cycle === 1) {
      stage = inCycle < 0.25 ? 'N2' : inCycle < 0.62 ? 'N3' : inCycle < 0.8 ? 'N2' : 'REM';
    } else if (cycle === 2) {
      stage = inCycle < 0.35 ? 'N2' : inCycle < 0.5 ? 'N3' : inCycle < 0.7 ? 'N2' : 'REM';
    } else {
      stage = inCycle < 0.08 ? 'W' : inCycle < 0.14 ? 'N1' : inCycle < 0.52 ? 'N2' : 'REM';
    }
    if (p.priorDeprivationHours >= 10 && cycle === 2 && inCycle >= 0.3 && inCycle < 0.6) {
      stage = 'N3'; // rebote conceptual de sueño de ondas lentas
    }
    if (p.caffeineMg >= 250 && m < 30) stage = m < 20 ? 'W' : 'N1';
    const absH = (p.bedtimeHour + m / 60) % 24;
    const label = `${Math.floor(absH).toString().padStart(2, '0')}:${Math.round((absH % 1) * 60)
      .toString()
      .padStart(2, '0')}`;
    hypnogram.push({ minute: m, hourLabel: label, stage, level: STAGE_NUMERIC[stage] });
  }

  return { timeline, hypnogram };
}

export interface HillParams {
  ec50Log: number; // log10(concentración) en µM, ej. -1 a 2
  eMax: number; // eficacia máxima (0..100%)
  hillSlope: number; // 0.5..3
  antagonistType: 'none' | 'competitive' | 'noncompetitive' | 'inverse';
  antagonistConc: number; // relación [B]/Ki (0..10)
}

export function runHillDoseResponse(p: HillParams): {
  logC: number;
  baseEffect: number;
  modifiedEffect: number;
  occupancy: number;
}[] {
  const kd = Math.pow(10, p.ec50Log);
  const out = [];
  for (let logC = -3; logC <= 3; logC += 0.2) {
    const c = Math.pow(10, logC);
    const n = p.hillSlope;
    const baseOcc = Math.pow(c, n) / (Math.pow(c, n) + Math.pow(kd, n));
    const baseEffect = p.eMax * baseOcc;
    let modEffect = baseEffect;
    let occupancy = baseOcc * 100;

    if (p.antagonistType === 'competitive') {
      // Ecuación de Schild: desplazamiento a la derecha del EC50 aparente
      const kdApp = kd * (1 + p.antagonistConc);
      const occ = Math.pow(c, n) / (Math.pow(c, n) + Math.pow(kdApp, n));
      modEffect = p.eMax * occ;
      occupancy = occ * 100;
    } else if (p.antagonistType === 'noncompetitive') {
      // Reducción de Emax aparente sin desplazar Kd en el modelo simple
      const factor = 1 / (1 + p.antagonistConc * 0.65);
      modEffect = p.eMax * factor * baseOcc;
    } else if (p.antagonistType === 'inverse') {
      // Reduce actividad constitutiva basal conceptual
      modEffect = -p.eMax * 0.45 * baseOcc;
    }

    out.push({
      logC: Number(logC.toFixed(1)),
      baseEffect: Number(baseEffect.toFixed(1)),
      modifiedEffect: Number(modEffect.toFixed(1)),
      occupancy: Number(occupancy.toFixed(1)),
    });
  }
  return out;
}

export function runMonroKellie(params: {
  parenchymaMl: number; // ~1400
  bloodMl: number; // ~150
  csfMl: number; // ~150
  massMl: number; // 0..180
}): {
  totalMl: number;
  icpMmHg: number;
  zone: 'Compensada' | 'Transición' | 'Descompensada (riesgo conceptual)';
  curve: { addedMl: number; icp: number }[];
} {
  const baseline = 1700;
  const total = params.parenchymaMl + params.bloodMl + params.csfMl + params.massMl;
  const excess = Math.max(-100, total - baseline);
  // Curva exponencial de Langfitt simplificada (estrictamente educativa)
  const calcIcp = (dx: number) => Math.max(4, Math.min(90, 9.5 * Math.exp(Math.max(0, dx) / 68)));
  const icp = Number(calcIcp(excess).toFixed(1));
  const zone = icp < 15 ? 'Compensada' : icp < 22 ? 'Transición' : 'Descompensada (riesgo conceptual)';
  const curve = [];
  for (let added = 0; added <= 160; added += 10) {
    curve.push({ addedMl: added, icp: Number(calcIcp(added).toFixed(1)) });
  }
  return { totalMl: total, icpMmHg: icp, zone, curve };
}

export interface EndocrineParams {
  drive: number; // estímulo hipotalámico basal (0.2..2.5)
  feedbackGain: number; // sensibilidad de retroalimentación negativa (0.2..2.5)
  exogenousHormone: number; // administración externa abstracta (0..2)
  glandSensitivity: number; // respuesta de glándula periférica (0.1..2)
}

export function runEndocrineAxis(p: EndocrineParams): {
  step: number;
  hypothalamic: number;
  pituitary: number;
  peripheral: number;
}[] {
  let h = 1;
  let pit = 1;
  let end = 1;
  const out = [];
  for (let t = 0; t <= 40; t++) {
    out.push({
      step: t,
      hypothalamic: Number(h.toFixed(2)),
      pituitary: Number(pit.toFixed(2)),
      peripheral: Number((end + p.exogenousHormone).toFixed(2)),
    });
    const totalPerif = end + p.exogenousHormone;
    const inhib = 1 / (1 + p.feedbackGain * totalPerif);
    h += 0.35 * (p.drive * 2 * inhib - h);
    pit += 0.35 * (h * 1.9 * inhib - pit);
    end += 0.3 * (pit * p.glandSensitivity - end);
  }
  return out;
}

export type EEGPreset =
  | 'alpha_closed'
  | 'beta_open'
  | 'sleep_n1'
  | 'sleep_n2'
  | 'sleep_n3'
  | 'rem'
  | 'blink_artifact'
  | 'emg_artifact'
  | 'line_60hz'
  | 'spike_wave_3hz';

export interface EEGConfig {
  delta: number;
  theta: number;
  alpha: number;
  beta: number;
  gamma: number;
  blinkArtifact: boolean;
  emgArtifact: boolean;
  lineNoise: boolean;
  spikeWave: boolean;
  spindles: boolean;
  amplitudeGain: number;
  freqScale: number;
  notchFilter: boolean;
}

export function getEEGPreset(preset: EEGPreset): EEGConfig {
  const base: EEGConfig = {
    delta: 0.15,
    theta: 0.2,
    alpha: 0.25,
    beta: 0.3,
    gamma: 0.1,
    blinkArtifact: false,
    emgArtifact: false,
    lineNoise: false,
    spikeWave: false,
    spindles: false,
    amplitudeGain: 1,
    freqScale: 1,
    notchFilter: true,
  };
  switch (preset) {
    case 'alpha_closed':
      return { ...base, alpha: 1.0, beta: 0.18, theta: 0.12 };
    case 'beta_open':
      return { ...base, alpha: 0.2, beta: 0.95, gamma: 0.25 };
    case 'sleep_n1':
      return { ...base, alpha: 0.12, theta: 0.85, beta: 0.1, delta: 0.2 };
    case 'sleep_n2':
      return { ...base, theta: 0.65, delta: 0.4, alpha: 0.08, beta: 0.08, spindles: true };
    case 'sleep_n3':
      return { ...base, delta: 1.25, theta: 0.25, alpha: 0.05, beta: 0.04 };
    case 'rem':
      return { ...base, theta: 0.6, beta: 0.55, alpha: 0.2, delta: 0.1 };
    case 'blink_artifact':
      return { ...base, alpha: 0.5, blinkArtifact: true };
    case 'emg_artifact':
      return { ...base, beta: 0.5, emgArtifact: true };
    case 'line_60hz':
      return { ...base, alpha: 0.5, lineNoise: true, notchFilter: false };
    case 'spike_wave_3hz':
      return { ...base, alpha: 0.15, delta: 0.3, spikeWave: true };
  }
}

export function generateEEGSample(
  tSec: number,
  channelIndex: number,
  region: 'frontal' | 'temporal' | 'central' | 'occipital',
  cfg: EEGConfig,
): number {
  const phase = channelIndex * 0.91;
  const fs = cfg.freqScale;
  const occBoost = region === 'occipital' ? 1.45 : region === 'central' ? 0.75 : 0.45;
  const frontBoost = region === 'frontal' ? 1.35 : 0.75;

  let y = 0;
  y += cfg.delta * 26 * Math.sin(2 * Math.PI * 2.1 * fs * tSec + phase);
  y += cfg.theta * 16 * Math.sin(2 * Math.PI * 5.8 * fs * tSec + phase * 1.3);
  y += cfg.alpha * occBoost * 19 * Math.sin(2 * Math.PI * 10.2 * fs * tSec + phase * 0.5);
  y += cfg.beta * frontBoost * 8.5 * Math.sin(2 * Math.PI * 19.5 * fs * tSec + phase * 1.7);
  y += cfg.gamma * 4.2 * Math.sin(2 * Math.PI * 36 * fs * tSec + phase * 2.3);

  // Husos de sueño (12–14 Hz) y complejo K en N2
  if (cfg.spindles && (region === 'central' || region === 'frontal')) {
    const mod = tSec % 2.6;
    if (mod > 0.3 && mod < 1.1) {
      const env = Math.sin(((mod - 0.3) / 0.8) * Math.PI);
      y += env * 17 * Math.sin(2 * Math.PI * 13 * tSec + phase);
    }
    const kMod = tSec % 3.4;
    if (kMod > 1.8 && kMod < 2.45) {
      const u = (kMod - 1.8) / 0.65;
      y += -42 * Math.sin(u * Math.PI * 2) * Math.exp(-u * 1.6);
    }
  }

  // Punta-onda 3 Hz sintética educativa
  if (cfg.spikeWave) {
    const w = (tSec * 3) % 1;
    const spike = w < 0.14 ? -52 * Math.sin((w / 0.14) * Math.PI) : 0;
    const wave = w >= 0.14 ? 32 * Math.sin(((w - 0.14) / 0.86) * Math.PI) : 0;
    y += (spike + wave) * (region === 'frontal' ? 1.2 : 0.9);
  }

  // Artefacto de parpadeo (gran deflexión lenta frontal)
  if (cfg.blinkArtifact && region === 'frontal') {
    const b = tSec % 2.2;
    if (b < 0.32) {
      y += 68 * Math.sin((b / 0.32) * Math.PI);
    }
  }

  // Artefacto muscular EMG (alta frecuencia en derivaciones temporales/frontales)
  if (cfg.emgArtifact && (region === 'temporal' || region === 'frontal')) {
    y += 18 * Math.sin(2 * Math.PI * 53 * tSec + phase) * Math.cos(2 * Math.PI * 71 * tSec);
  }

  // Interferencia de red 60 Hz (atenuable con filtro notch)
  if (cfg.lineNoise && !cfg.notchFilter) {
    y += 14 * Math.sin(2 * Math.PI * 60 * tSec);
  }

  return y * cfg.amplitudeGain;
}

export function computeGCS(eye: number, verbal: number, motor: number, unreactivePupils = 0): {
  total: number;
  gcsP: number;
  category: 'Leve (13–15)' | 'Moderado (9–12)' | 'Grave (3–8)';
} {
  const e = Math.min(4, Math.max(1, Math.round(eye)));
  const v = Math.min(5, Math.max(1, Math.round(verbal)));
  const m = Math.min(6, Math.max(1, Math.round(motor)));
  const p = Math.min(2, Math.max(0, Math.round(unreactivePupils)));
  const total = e + v + m;
  const gcsP = Math.max(1, total - p);
  const category = total >= 13 ? 'Leve (13–15)' : total >= 9 ? 'Moderado (9–12)' : 'Grave (3–8)';
  return { total, gcsP, category };
}

export function computeNIHSSSeverity(score: number): string {
  if (score <= 0) return 'Sin déficit detectado en la escala (0)';
  if (score <= 4) return 'Déficit leve (1–4)';
  if (score <= 15) return 'Déficit moderado (5–15)';
  if (score <= 20) return 'Déficit moderado a grave (16–20)';
  return 'Déficit grave (21–42)';
}
