import { describe, expect, it } from 'vitest';
import {
  estimateConductionVelocity,
  ghkPotential,
  nernstPotential,
  runFitzHughNagumo,
  runHodgkinHuxley,
  runLIFNetwork,
  runSummation,
} from '@/simulations/electrophysiology';
import {
  computeGCS,
  computeNIHSSSeverity,
  generateEEGSample,
  getEEGPreset,
  runBorbelyTwoProcess,
  runEndocrineAxis,
  runHillDoseResponse,
  runMonroKellie,
} from '@/simulations/physiology';
import { computeRetrievability, reviewCardFSRS } from '@/utils/fsrs';

describe('Motores de electrofisiología', () => {
  it('calcula Nernst dentro de rangos fisiológicos esperados a 37 °C', () => {
    const eNa = nernstPotential(1, 145, 12, 37);
    const eK = nernstPotential(1, 4, 140, 37);
    const eCl = nernstPotential(-1, 120, 10, 37);
    expect(eNa).toBeGreaterThan(60);
    expect(eNa).toBeLessThan(72);
    expect(eK).toBeLessThan(-90);
    expect(eK).toBeGreaterThan(-100);
    expect(eCl).toBeLessThan(-60);
  });

  it('calcula Goldman-Hodgkin-Katz cercano a reposo y se despolariza al subir P_Na', () => {
    const rest = ghkPotential({ pK: 1, pNa: 0.04, pCl: 0.45, kOut: 4, kIn: 140, naOut: 145, naIn: 12, clOut: 120, clIn: 10 });
    const peak = ghkPotential({ pK: 1, pNa: 20, pCl: 0.45, kOut: 4, kIn: 140, naOut: 145, naIn: 12, clOut: 120, clIn: 10 });
    expect(rest).toBeLessThan(-60);
    expect(peak).toBeGreaterThan(40);
  });

  it('integra Hodgkin-Huxley RK4 con disparo supraumbral y bloqueo al reducir gNa', () => {
    const fired = runHodgkinHuxley({ durationMs: 50, gNa: 120, gK: 36, gL: 0.3, eNa: 50, eK: -77, eL: -54.4, stimAmp: 12, stimStartMs: 5, stimDurationMs: 20 });
    expect(fired.spikeCount).toBeGreaterThanOrEqual(1);
    expect(fired.peakMv).toBeGreaterThan(15);
    expect(fired.minMv).toBeLessThan(-70);

    const blocked = runHodgkinHuxley({ durationMs: 50, gNa: 10, gK: 36, gL: 0.3, eNa: 50, eK: -77, eL: -54.4, stimAmp: 12, stimStartMs: 5, stimDurationMs: 20 });
    expect(blocked.spikeCount).toBe(0);
  });

  it('integra FitzHugh-Nagumo sin NaN ni divergencia', () => {
    const pts = runFitzHughNagumo({ duration: 100, iExt: 0.5 });
    expect(pts.length).toBeGreaterThan(100);
    expect(pts.every((p) => Number.isFinite(p.v) && Number.isFinite(p.w))).toBe(true);
  });

  it('distingue conducción saltatoria frente a amielínica y desmielinización', () => {
    const myel = estimateConductionVelocity(10, true, 1);
    const demyel = estimateConductionVelocity(10, true, 0.3);
    const unmyel = estimateConductionVelocity(10, false, 0);
    expect(myel.velocityMs).toBeGreaterThan(demyel.velocityMs);
    expect(demyel.velocityMs).toBeGreaterThan(unmyel.velocityMs);
    expect(myel.mode).toBe('Saltatoria');
    expect(unmyel.mode).toBe('Continua');
  });

  it('demuestra sumación espacial/temporal y STDP (LTP)', () => {
    const sub = runSummation({ epspCount: 1, epspAmpMv: 3, ipspCount: 0, ipspAmpMv: 0, intervalMs: 10, spatialInputs: 1 });
    const sup = runSummation({ epspCount: 4, epspAmpMv: 6, ipspCount: 0, ipspAmpMv: 0, intervalMs: 3, spatialInputs: 2 });
    expect(sub.fired).toBe(false);
    expect(sup.fired).toBe(true);

    const net = runLIFNetwork(
      [{ id: 'a', type: 'E', externalCurrent: 2.3 }, { id: 'b', type: 'E', externalCurrent: 1.5 }],
      [{ from: 'a', to: 'b', weight: 1.2 }],
      200,
      true,
      0.1,
    );
    expect(net.spikes.length).toBeGreaterThan(0);
    expect(net.finalWeights[0].weight).not.toBe(1.2);
  });
});

describe('Modelos fisiológicos y escalas', () => {
  it('calcula Borbély con reducción de presión efectiva por cafeína', () => {
    const base = runBorbelyTwoProcess({ bedtimeHour: 23, sleepDurationHours: 8, caffeineMg: 0, caffeineHour: 15, circadianShiftHours: 0, priorDeprivationHours: 0 });
    const caf = runBorbelyTwoProcess({ bedtimeHour: 23, sleepDurationHours: 8, caffeineMg: 300, caffeineHour: 15, circadianShiftHours: 0, priorDeprivationHours: 0 });
    const pBase = base.timeline.find((x) => x.hour === 16)!;
    const pCaf = caf.timeline.find((x) => x.hour === 16)!;
    expect(pCaf.processS).toBeLessThan(pBase.processS);
    expect(base.hypnogram.length).toBeGreaterThan(10);
  });

  it('diferencia antagonismo competitivo vs no competitivo en curvas de Hill', () => {
    const comp = runHillDoseResponse({ ec50Log: 0, eMax: 100, hillSlope: 1, antagonistType: 'competitive', antagonistConc: 9 });
    const noncomp = runHillDoseResponse({ ec50Log: 0, eMax: 100, hillSlope: 1, antagonistType: 'noncompetitive', antagonistConc: 9 });
    const highComp = comp[comp.length - 1];
    const highNon = noncomp[noncomp.length - 1];
    expect(highComp.modifiedEffect).toBeGreaterThan(95);
    expect(highNon.modifiedEffect).toBeLessThan(40);
  });

  it('incrementa PIC en Monro-Kellie al añadir masa', () => {
    const normal = runMonroKellie({ parenchymaMl: 1400, bloodMl: 150, csfMl: 150, massMl: 0 });
    const mass = runMonroKellie({ parenchymaMl: 1400, bloodMl: 150, csfMl: 150, massMl: 100 });
    expect(mass.icpMmHg).toBeGreaterThan(normal.icpMmHg);
  });

  it('suprime eje endocrino ante hormona exógena', () => {
    const base = runEndocrineAxis({ drive: 1, feedbackGain: 1, exogenousHormone: 0, glandSensitivity: 1 });
    const exog = runEndocrineAxis({ drive: 1, feedbackGain: 1, exogenousHormone: 2, glandSensitivity: 1 });
    expect(exog[exog.length - 1].pituitary).toBeLessThan(base[base.length - 1].pituitary);
  });

  it('genera EEG sintético finito y atenúa 60 Hz con filtro notch', () => {
    const raw = getEEGPreset('line_60hz');
    const filtered = { ...raw, notchFilter: true };
    expect(Number.isFinite(generateEEGSample(0.123, 0, 'occipital', raw))).toBe(true);
    expect(generateEEGSample(0.129, 0, 'occipital', raw)).not.toBe(generateEEGSample(0.129, 0, 'occipital', filtered));
  });

  it('calcula GCS, GCS-P y NIHSS correctamente', () => {
    expect(computeGCS(4, 5, 6, 0)).toEqual({ total: 15, gcsP: 15, category: 'Leve (13–15)' });
    expect(computeGCS(1, 1, 2, 2)).toEqual({ total: 4, gcsP: 2, category: 'Grave (3–8)' });
    expect(computeNIHSSSeverity(22)).toContain('grave');
  });

  it('programa FSRS incrementando estabilidad tras respuestas correctas', () => {
    const t0 = 1_700_000_000_000;
    const s1 = reviewCardFSRS(undefined, 'c1', 'good', t0);
    const s2 = reviewCardFSRS(s1, 'c1', 'good', t0 + 3 * 86_400_000);
    const sAgain = reviewCardFSRS(s2, 'c1', 'again', t0 + 10 * 86_400_000);
    expect(s2.stability).toBeGreaterThan(s1.stability);
    expect(sAgain.lapses).toBe(1);
    expect(computeRetrievability(10, 10)).toBeLessThan(1);
  });
});
