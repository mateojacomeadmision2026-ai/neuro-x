/**
 * Motores matemáticos de electrofisiología validados numéricamente.
 * Referencia principal: Hodgkin & Huxley (1952), J Physiol 117(4):500-544 (PMID 12991237).
 */

const R_GAS = 8.314462618; // J / (mol·K)
const FARADAY = 96485.33212; // C / mol

export function nernstPotential(
  valenceZ: number,
  extraMm: number,
  intraMm: number,
  tempC = 37,
): number {
  if (valenceZ === 0 || extraMm <= 0 || intraMm <= 0) return Number.NaN;
  const tempK = tempC + 273.15;
  return ((R_GAS * tempK) / (valenceZ * FARADAY)) * Math.log(extraMm / intraMm) * 1000;
}

export interface GHKParams {
  pK: number;
  pNa: number;
  pCl: number;
  kOut: number;
  kIn: number;
  naOut: number;
  naIn: number;
  clOut: number;
  clIn: number;
  tempC?: number;
}

export function ghkPotential(p: GHKParams): number {
  const tempK = (p.tempC ?? 37) + 273.15;
  const num = p.pK * p.kOut + p.pNa * p.naOut + p.pCl * p.clIn;
  const den = p.pK * p.kIn + p.pNa * p.naIn + p.pCl * p.clOut;
  if (num <= 0 || den <= 0) return Number.NaN;
  return ((R_GAS * tempK) / FARADAY) * Math.log(num / den) * 1000;
}

export interface HHParams {
  durationMs: number;
  dtMs?: number;
  cm?: number; // µF/cm²
  gNa: number; // mS/cm² (clásico: 120)
  gK: number; // mS/cm² (clásico: 36)
  gL: number; // mS/cm² (clásico: 0.3)
  eNa: number; // mV (clásico: 50)
  eK: number; // mV (clásico: -77)
  eL: number; // mV (clásico: -54.387)
  stimAmp: number; // µA/cm²
  stimStartMs: number;
  stimDurationMs: number;
  pulseFreqHz?: number; // 0 = pulso único
  tempC?: number; // Q10 clásico relativo a 6.3 °C (escala educativa acotada)
}

export interface HHPoint {
  t: number;
  v: number;
  m: number;
  h: number;
  n: number;
  iNa: number;
  iK: number;
  iL: number;
  iExt: number;
}

export interface HHResult {
  points: HHPoint[];
  spikeCount: number;
  spikeTimesMs: number[];
  peakMv: number;
  minMv: number;
  restingMv: number;
}

function vtrap(x: number, y: number): number {
  if (Math.abs(x / y) < 1e-6) return y * (1 - x / (2 * y));
  return x / (Math.exp(x / y) - 1);
}

// Convención desplazada estándar de Hodgkin-Huxley (reposo ≈ -65 mV)
function alphaM(v: number): number {
  return 0.1 * vtrap(-(v + 40), 10);
}
function betaM(v: number): number {
  return 4 * Math.exp(-(v + 65) / 18);
}
function alphaH(v: number): number {
  return 0.07 * Math.exp(-(v + 65) / 20);
}
function betaH(v: number): number {
  return 1 / (Math.exp(-(v + 35) / 10) + 1);
}
function alphaN(v: number): number {
  return 0.01 * vtrap(-(v + 55), 10);
}
function betaN(v: number): number {
  return 0.125 * Math.exp(-(v + 65) / 80);
}

function stimulusAt(t: number, p: HHParams): number {
  if (t < p.stimStartMs) return 0;
  const freq = p.pulseFreqHz ?? 0;
  if (freq <= 0) {
    return t <= p.stimStartMs + p.stimDurationMs ? p.stimAmp : 0;
  }
  const period = 1000 / freq;
  const phase = (t - p.stimStartMs) % period;
  return phase <= Math.min(p.stimDurationMs, period * 0.6) ? p.stimAmp : 0;
}

export function runHodgkinHuxley(raw: HHParams): HHResult {
  const p: Required<HHParams> = {
    durationMs: Math.min(200, Math.max(10, raw.durationMs)),
    dtMs: raw.dtMs ?? 0.025,
    cm: raw.cm ?? 1,
    gNa: Math.max(0, Math.min(240, raw.gNa)),
    gK: Math.max(0, Math.min(100, raw.gK)),
    gL: Math.max(0.05, Math.min(5, raw.gL)),
    eNa: raw.eNa,
    eK: raw.eK,
    eL: raw.eL,
    stimAmp: Math.max(-40, Math.min(80, raw.stimAmp)),
    stimStartMs: raw.stimStartMs,
    stimDurationMs: raw.stimDurationMs,
    pulseFreqHz: raw.pulseFreqHz ?? 0,
    tempC: raw.tempC ?? 6.3,
  };

  // Factor Q10 = 3 respecto a 6.3 °C (acotado para estabilidad educativa)
  const phi = Math.min(2.8, Math.pow(3, (p.tempC - 6.3) / 10));
  const dt = p.dtMs;
  const steps = Math.floor(p.durationMs / dt);
  const sampleEvery = Math.max(1, Math.floor(steps / 480));

  let v = -65;
  let m = alphaM(v) / (alphaM(v) + betaM(v));
  let h = alphaH(v) / (alphaH(v) + betaH(v));
  let n = alphaN(v) / (alphaN(v) + betaN(v));

  const deriv = (sv: number, sm: number, sh: number, sn: number, iExt: number) => {
    const iNa = p.gNa * sm * sm * sm * sh * (sv - p.eNa);
    const iK = p.gK * sn * sn * sn * sn * (sv - p.eK);
    const iL = p.gL * (sv - p.eL);
    const dv = (iExt - iNa - iK - iL) / p.cm;
    const dm = phi * (alphaM(sv) * (1 - sm) - betaM(sv) * sm);
    const dh = phi * (alphaH(sv) * (1 - sh) - betaH(sv) * sh);
    const dn = phi * (alphaN(sv) * (1 - sn) - betaN(sv) * sn);
    return { dv, dm, dh, dn, iNa, iK, iL };
  };

  const points: HHPoint[] = [];
  const spikeTimesMs: number[] = [];
  let peakMv = v;
  let minMv = v;
  let aboveThreshold = false;
  let restingMv = v;

  for (let i = 0; i <= steps; i++) {
    const t = i * dt;
    const iExt = stimulusAt(t, p);
    const k1 = deriv(v, m, h, n, iExt);

    if (Math.abs(t - Math.max(0.5, p.stimStartMs - 0.5)) < dt) {
      restingMv = v;
    }

    if (v > 0 && !aboveThreshold) {
      aboveThreshold = true;
      spikeTimesMs.push(Number(t.toFixed(2)));
    } else if (v < -25 && aboveThreshold) {
      aboveThreshold = false;
    }

    if (v > peakMv) peakMv = v;
    if (v < minMv) minMv = v;

    if (i % sampleEvery === 0) {
      points.push({
        t: Number(t.toFixed(2)),
        v: Number(v.toFixed(2)),
        m: Number(m.toFixed(3)),
        h: Number(h.toFixed(3)),
        n: Number(n.toFixed(3)),
        iNa: Number(k1.iNa.toFixed(2)),
        iK: Number(k1.iK.toFixed(2)),
        iL: Number(k1.iL.toFixed(2)),
        iExt: Number(iExt.toFixed(2)),
      });
    }

    const iMid = stimulusAt(t + dt * 0.5, p);
    const iEnd = stimulusAt(t + dt, p);
    const k2 = deriv(v + 0.5 * dt * k1.dv, m + 0.5 * dt * k1.dm, h + 0.5 * dt * k1.dh, n + 0.5 * dt * k1.dn, iMid);
    const k3 = deriv(v + 0.5 * dt * k2.dv, m + 0.5 * dt * k2.dm, h + 0.5 * dt * k2.dh, n + 0.5 * dt * k2.dn, iMid);
    const k4 = deriv(v + dt * k3.dv, m + dt * k3.dm, h + dt * k3.dh, n + dt * k3.dn, iEnd);

    v += (dt / 6) * (k1.dv + 2 * k2.dv + 2 * k3.dv + k4.dv);
    m += (dt / 6) * (k1.dm + 2 * k2.dm + 2 * k3.dm + k4.dm);
    h += (dt / 6) * (k1.dh + 2 * k2.dh + 2 * k3.dh + k4.dh);
    n += (dt / 6) * (k1.dn + 2 * k2.dn + 2 * k3.dn + k4.dn);

    if (!Number.isFinite(v)) break;
  }

  return {
    points,
    spikeCount: spikeTimesMs.length,
    spikeTimesMs,
    peakMv: Number(peakMv.toFixed(1)),
    minMv: Number(minMv.toFixed(1)),
    restingMv: Number(restingMv.toFixed(1)),
  };
}

export interface FHNParams {
  duration: number;
  iExt: number;
  a?: number;
  b?: number;
  tau?: number;
}

export function runFitzHughNagumo(p: FHNParams): { t: number; v: number; w: number }[] {
  const a = p.a ?? 0.7;
  const b = p.b ?? 0.8;
  const tau = p.tau ?? 12.5;
  const dt = 0.05;
  const steps = Math.floor(Math.min(300, Math.max(20, p.duration)) / dt);
  const stride = Math.max(1, Math.floor(steps / 400));
  let v = -1.2;
  let w = -0.62;
  const out: { t: number; v: number; w: number }[] = [];

  for (let i = 0; i <= steps; i++) {
    const t = i * dt;
    if (i % stride === 0) {
      out.push({ t: Number(t.toFixed(2)), v: Number(v.toFixed(3)), w: Number(w.toFixed(3)) });
    }
    const f = (sv: number, sw: number) => ({
      dv: sv - (sv * sv * sv) / 3 - sw + p.iExt,
      dw: (sv + a - b * sw) / tau,
    });
    const k1 = f(v, w);
    const k2 = f(v + 0.5 * dt * k1.dv, w + 0.5 * dt * k1.dw);
    const k3 = f(v + 0.5 * dt * k2.dv, w + 0.5 * dt * k2.dw);
    const k4 = f(v + dt * k3.dv, w + dt * k3.dw);
    v += (dt / 6) * (k1.dv + 2 * k2.dv + 2 * k3.dv + k4.dv);
    w += (dt / 6) * (k1.dw + 2 * k2.dw + 2 * k3.dw + k4.dw);
  }
  return out;
}

export function estimateConductionVelocity(
  diameterUm: number,
  myelinated: boolean,
  myelinIntegrity = 1,
): { velocityMs: number; mode: 'Saltatoria' | 'Continua' | 'Enlentecida (desmielinización)' } {
  const d = Math.max(0.2, Math.min(20, diameterUm));
  const integrity = Math.max(0, Math.min(1, myelinIntegrity));
  if (!myelinated || integrity <= 0.1) {
    // Aproximación educativa para axones amielínicos: v ≈ 1.4 * sqrt(d)
    return { velocityMs: Number((1.4 * Math.sqrt(d)).toFixed(1)), mode: 'Continua' };
  }
  // Factor de Hursh clásico (~5.5–6 m/s por µm de diámetro total mielinizado)
  const full = 5.5 * d;
  const unmyel = 1.4 * Math.sqrt(d);
  const v = unmyel + (full - unmyel) * integrity;
  return {
    velocityMs: Number(v.toFixed(1)),
    mode: integrity < 0.75 ? 'Enlentecida (desmielinización)' : 'Saltatoria',
  };
}

export interface SummationParams {
  epspCount: number;
  epspAmpMv: number;
  ipspCount: number;
  ipspAmpMv: number;
  intervalMs: number; // separación temporal
  spatialInputs: number; // entradas simultáneas
  thresholdMv?: number;
}

export function runSummation(p: SummationParams): {
  points: { t: number; v: number; threshold: number }[];
  peakMv: number;
  fired: boolean;
} {
  const rest = -70;
  const threshold = p.thresholdMv ?? -55;
  const tauE = 4.5;
  const tauI = 7.5;
  const duration = 60;
  const points: { t: number; v: number; threshold: number }[] = [];
  let peak = rest;
  let fired = false;

  const alpha = (dt: number, tau: number) => (dt <= 0 ? 0 : (dt / tau) * Math.exp(1 - dt / tau));

  for (let t = 0; t <= duration; t += 0.5) {
    let delta = 0;
    for (let i = 0; i < p.epspCount; i++) {
      const onset = 6 + i * p.intervalMs;
      delta += p.spatialInputs * p.epspAmpMv * alpha(t - onset, tauE);
    }
    for (let j = 0; j < p.ipspCount; j++) {
      const onset = 8 + j * p.intervalMs;
      delta -= p.ipspAmpMv * alpha(t - onset, tauI);
    }
    let v = rest + delta;
    if (v >= threshold && !fired) {
      fired = true;
    }
    if (fired && v >= threshold) {
      v = Math.min(35, v + 22);
    }
    if (v > peak) peak = v;
    points.push({ t, v: Number(v.toFixed(2)), threshold });
  }
  return { points, peakMv: Number(peak.toFixed(1)), fired };
}

export interface LIFNeuronInput {
  id: string;
  type: 'E' | 'I';
  externalCurrent: number;
}
export interface LIFSynapseInput {
  from: string;
  to: string;
  weight: number;
}
export interface LIFResult {
  spikes: { neuronId: string; t: number }[];
  finalWeights: { key: string; weight: number; initial: number }[];
  weightHistory: { t: number; meanWeight: number }[];
}

/**
 * Red Leaky Integrate-and-Fire con regla STDP asimétrica inspirada en Bi & Poo (1998), PMID 9852584.
 */
export function runLIFNetwork(
  neurons: LIFNeuronInput[],
  synapses: LIFSynapseInput[],
  durationMs = 200,
  enableSTDP = true,
  learningRate = 0.08,
): LIFResult {
  const dt = 1;
  const tauM = 20;
  const vRest = -65;
  const vThresh = -50;
  const vReset = -72;
  const refracMs = 4;
  const tauPlus = 20;
  const tauMinus = 20;

  const v = new Map<string, number>();
  const lastSpike = new Map<string, number>();
  const refUntil = new Map<string, number>();
  const synCur = new Map<string, number>();
  for (const n of neurons) {
    v.set(n.id, vRest);
    lastSpike.set(n.id, -999);
    refUntil.set(n.id, -1);
    synCur.set(n.id, 0);
  }

  const weights = synapses.map((s) => ({
    ...s,
    initial: s.weight,
    current: s.weight,
    key: `${s.from}->${s.to}`,
  }));

  const spikes: { neuronId: string; t: number }[] = [];
  const weightHistory: { t: number; meanWeight: number }[] = [];

  for (let t = 0; t <= durationMs; t += dt) {
    const spikedNow = new Set<string>();

    for (const n of neurons) {
      if (t < (refUntil.get(n.id) ?? -1)) continue;
      const vn = v.get(n.id) ?? vRest;
      const isyn = synCur.get(n.id) ?? 0;
      const dv = (-(vn - vRest) + n.externalCurrent * 12 + isyn * 18) / tauM;
      const nextV = vn + dv * dt;
      if (nextV >= vThresh) {
        v.set(n.id, vReset);
        refUntil.set(n.id, t + refracMs);
        lastSpike.set(n.id, t);
        spikedNow.add(n.id);
        spikes.push({ neuronId: n.id, t });
      } else {
        v.set(n.id, Math.max(-85, nextV));
      }
      synCur.set(n.id, isyn * 0.78);
    }

    for (const s of weights) {
      const preSpiked = spikedNow.has(s.from);
      const postSpiked = spikedNow.has(s.to);
      if (preSpiked) {
        const preNode = neurons.find((n) => n.id === s.from);
        const sign = preNode?.type === 'I' ? -1 : 1;
        synCur.set(s.to, (synCur.get(s.to) ?? 0) + sign * Math.abs(s.current));
      }
      if (enableSTDP && (preSpiked || postSpiked)) {
        const tPre = lastSpike.get(s.from) ?? -999;
        const tPost = lastSpike.get(s.to) ?? -999;
        const deltaT = tPost - tPre;
        if (postSpiked && deltaT > 0 && deltaT < 80) {
          // LTP: pre antes que post
          s.current = Math.min(3.5, s.current + learningRate * Math.exp(-deltaT / tauPlus));
        } else if (preSpiked && deltaT < 0 && deltaT > -80) {
          // LTD: post antes que pre
          s.current = Math.max(0.05, s.current - learningRate * 0.95 * Math.exp(deltaT / tauMinus));
        }
      }
    }

    if (t % 5 === 0) {
      const mean = weights.length > 0 ? weights.reduce((acc, w) => acc + w.current, 0) / weights.length : 0;
      weightHistory.push({ t, meanWeight: Number(mean.toFixed(3)) });
    }
  }

  return {
    spikes,
    finalWeights: weights.map((w) => ({
      key: w.key,
      weight: Number(w.current.toFixed(3)),
      initial: w.initial,
    })),
    weightHistory,
  };
}
