import type { CardReviewState, FSRSRating } from '@/types/domain';

/**
 * Implementación educativa documentada del algoritmo FSRS (Free Spaced Repetition Scheduler,
 * inspirada en FSRS-4.5 de Jarrett Ye).
 *
 * Variables:
 * - D (dificultad): [1, 10]
 * - S (estabilidad): días aproximados para que la recuperabilidad caiga de 1.0 a 0.9
 * - R (recuperabilidad): (1 + t / (9 * S)) ^ (-1)
 */
const FACTOR = 19 / 81;
const DECAY = -0.5;
const TARGET_RETENTION = 0.9;
const DAY_MS = 24 * 60 * 60 * 1000;

const INIT_STABILITY: Record<FSRSRating, number> = {
  again: 0.4,
  hard: 0.9,
  good: 2.4,
  easy: 5.8,
};

const INIT_DIFFICULTY: Record<FSRSRating, number> = {
  again: 7.2,
  hard: 6.1,
  good: 4.9,
  easy: 3.4,
};

function clamp(v: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, v));
}

export function computeRetrievability(elapsedDays: number, stability: number): number {
  if (stability <= 0 || elapsedDays <= 0) return 1;
  return Math.pow(1 + (FACTOR * elapsedDays) / stability, DECAY);
}

export function nextIntervalDays(stability: number, desiredRetention = TARGET_RETENTION): number {
  const interval = (stability / FACTOR) * (Math.pow(desiredRetention, 1 / DECAY) - 1);
  return Math.max(1, Math.round(interval));
}

export function createInitialCardState(cardId: string, now = Date.now()): CardReviewState {
  return {
    cardId,
    stability: 0.4,
    difficulty: 5,
    reps: 0,
    lapses: 0,
    dueAt: now,
    lastReviewAt: 0,
    state: 'new',
  };
}

export function reviewCardFSRS(
  prev: CardReviewState | undefined,
  cardId: string,
  rating: FSRSRating,
  now = Date.now(),
): CardReviewState {
  const base = prev ?? createInitialCardState(cardId, now);

  if (base.state === 'new' || base.reps === 0) {
    const stability = INIT_STABILITY[rating];
    const difficulty = INIT_DIFFICULTY[rating];
    const dueOffset =
      rating === 'again'
        ? 10 * 60 * 1000 // 10 min
        : rating === 'hard'
          ? 12 * 60 * 60 * 1000 // 12 h
          : nextIntervalDays(stability) * DAY_MS;

    return {
      cardId,
      stability,
      difficulty,
      reps: 1,
      lapses: rating === 'again' ? 1 : 0,
      dueAt: now + dueOffset,
      lastReviewAt: now,
      state: rating === 'again' || rating === 'hard' ? 'learning' : 'review',
    };
  }

  const elapsedDays = Math.max(0.01, (now - base.lastReviewAt) / DAY_MS);
  const r = computeRetrievability(elapsedDays, base.stability);

  const ratingDelta = rating === 'again' ? 1.15 : rating === 'hard' ? 0.45 : rating === 'good' ? -0.15 : -0.75;
  const meanRevertedD = 0.08 * INIT_DIFFICULTY.good + 0.92 * (base.difficulty + ratingDelta);
  const nextD = clamp(meanRevertedD, 1, 10);

  if (rating === 'again') {
    const nextS = clamp(0.45 * Math.pow(nextD, -0.22) * Math.pow(base.stability, 0.28) * Math.exp(0.8 * (1 - r)), 0.3, 30);
    return {
      cardId,
      stability: Number(nextS.toFixed(2)),
      difficulty: Number(nextD.toFixed(2)),
      reps: base.reps + 1,
      lapses: base.lapses + 1,
      dueAt: now + 15 * 60 * 1000,
      lastReviewAt: now,
      state: 'relearning',
    };
  }

  const hardPenalty = rating === 'hard' ? 0.65 : 1;
  const easyBonus = rating === 'easy' ? 1.35 : 1;
  const gain =
    1 +
    Math.exp(1.6) *
      (11 - nextD) *
      Math.pow(base.stability, -0.18) *
      (Math.exp(0.75 * (1 - r)) - 1) *
      hardPenalty *
      easyBonus;

  const nextS = clamp(base.stability * Math.max(1.08, gain), 0.5, 3650);
  const intervalDays = nextIntervalDays(nextS);

  return {
    cardId,
    stability: Number(nextS.toFixed(2)),
    difficulty: Number(nextD.toFixed(2)),
    reps: base.reps + 1,
    lapses: base.lapses,
    dueAt: now + intervalDays * DAY_MS,
    lastReviewAt: now,
    state: 'review',
  };
}

export function formatIntervalLabel(state: CardReviewState, now = Date.now()): string {
  const diffMin = Math.round((state.dueAt - now) / 60000);
  if (diffMin <= 60) return `${Math.max(1, diffMin)} min`;
  const diffHours = Math.round(diffMin / 60);
  if (diffHours < 24) return `${diffHours} h`;
  const diffDays = Math.round(diffHours / 24);
  if (diffDays < 30) return `${diffDays} d`;
  return `${Math.round(diffDays / 30)} mes${diffDays >= 60 ? 'es' : ''}`;
}
