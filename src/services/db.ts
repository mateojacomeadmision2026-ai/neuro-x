import Dexie, { type Table } from 'dexie';
import { z } from 'zod';
import type {
  ActivityItem,
  BookmarkItem,
  CardReviewState,
  CaseAttempt,
  DashboardWidgetConfig,
  ExamAttempt,
  ExperimentResult,
  FlashcardRecord,
  SavedCircuit,
  StudyLogEntry,
  UserNote,
  UserSettings,
} from '@/types/domain';

export const DEFAULT_DASHBOARD_WIDGETS: DashboardWidgetConfig[] = [
  { id: 'continue', label: 'Continuar estudiando', visible: true },
  { id: 'metrics', label: 'Resumen académico', visible: true },
  { id: 'quick-access', label: 'Accesos principales', visible: true },
  { id: 'reviews', label: 'Repasos pendientes', visible: true },
  { id: 'favorites', label: 'Favoritos y marcadores', visible: true },
  { id: 'history', label: 'Historial reciente', visible: true },
  { id: 'recommendations', label: 'Recomendaciones locales', visible: true },
];

export const DEFAULT_SETTINGS: UserSettings = {
  id: 'singleton',
  displayName: 'Estudiante de Neurociencia',
  theme: 'dark',
  graphicsProfile: 'auto',
  fontScale: 1,
  reducedMotion: false,
  weeklyGoalMin: 180,
  preferredDepth: 'universitaria',
  dashboardWidgets: DEFAULT_DASHBOARD_WIDGETS,
};

export interface CompletedLessonRow {
  lessonId: string;
  completedAt: number;
}

class NeuroXDatabase extends Dexie {
  settings!: Table<UserSettings, string>;
  notes!: Table<UserNote, string>;
  bookmarks!: Table<BookmarkItem, string>;
  completedLessons!: Table<CompletedLessonRow, string>;
  examAttempts!: Table<ExamAttempt, string>;
  caseAttempts!: Table<CaseAttempt, string>;
  experimentResults!: Table<ExperimentResult, string>;
  cardStates!: Table<CardReviewState, string>;
  customCards!: Table<FlashcardRecord, string>;
  savedCircuits!: Table<SavedCircuit, string>;
  studyLogs!: Table<StudyLogEntry, string>;
  activityHistory!: Table<ActivityItem, string>;

  constructor() {
    super('NeuroXDatabase');
    this.version(1).stores({
      settings: 'id',
      notes: 'id, moduleId, updatedAt',
      bookmarks: 'id, kind, createdAt',
      completedLessons: 'lessonId, completedAt',
      examAttempts: 'id, createdAt, topic',
      caseAttempts: 'id, caseId, completedAt',
      experimentResults: 'id, experimentId, completedAt',
      cardStates: 'cardId, dueAt, state',
      customCards: 'id, deck',
      savedCircuits: 'id, createdAt',
      studyLogs: 'dateKey',
      activityHistory: 'id, timestamp',
    });
  }
}

export const db = new NeuroXDatabase();

export function sanitizeText(input: string, maxLen = 8000): string {
  return input
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi, '')
    .trim()
    .slice(0, maxLen);
}

const widgetSchema = z.object({
  id: z.string().min(1).max(60),
  label: z.string().min(1).max(100),
  visible: z.boolean(),
});

const settingsSchema = z.object({
  id: z.literal('singleton'),
  displayName: z.string().max(120),
  theme: z.enum(['dark', 'light', 'high-contrast']),
  graphicsProfile: z.enum(['auto', 'eco', 'balanced', 'ultra']),
  fontScale: z.number().min(0.85).max(1.35),
  reducedMotion: z.boolean(),
  weeklyGoalMin: z.number().min(15).max(2000),
  preferredDepth: z.enum(['sencilla', 'universitaria', 'avanzada']),
  dashboardWidgets: z.array(widgetSchema).max(20),
});

const noteSchema = z.object({
  id: z.string().min(1).max(120),
  title: z.string().max(200),
  body: z.string().max(12000),
  moduleId: z.string().max(60),
  tags: z.array(z.string().max(40)).max(20),
  updatedAt: z.number().finite(),
});

const bookmarkSchema = z.object({
  id: z.string().min(1).max(160),
  title: z.string().max(240),
  route: z.string().max(300),
  kind: z.enum(['modulo', 'estructura', 'patologia', 'leccion', 'neuroquimico', 'caso']),
  createdAt: z.number().finite(),
});

const examAttemptSchema = z.object({
  id: z.string().min(1).max(120),
  createdAt: z.number().finite(),
  topic: z.string().max(160),
  total: z.number().int().min(1).max(2000),
  correct: z.number().int().min(0).max(2000),
  score10: z.number().min(0).max(10),
  score100: z.number().min(0).max(100),
  durationSec: z.number().min(0).max(100000),
  missedIds: z.array(z.string().max(120)).max(2000),
});

const caseAttemptSchema = z.object({
  id: z.string().min(1).max(120),
  caseId: z.string().max(120),
  caseTitle: z.string().max(240),
  completedAt: z.number().finite(),
  score: z.number().min(0).max(1000),
  maxScore: z.number().min(1).max(1000),
});

const experimentSchema = z.object({
  id: z.string().min(1).max(120),
  experimentId: z.string().max(100),
  experimentName: z.string().max(160),
  completedAt: z.number().finite(),
  accuracy: z.number().min(0).max(100),
  meanRtMs: z.number().min(0).max(60000),
  rtStdMs: z.number().min(0).max(60000).optional(),
  errors: z.number().int().min(0).max(10000),
  omissions: z.number().int().min(0).max(10000).optional(),
  metricLabel: z.string().max(100).optional(),
  metricValue: z.string().max(100).optional(),
});

const cardStateSchema = z.object({
  cardId: z.string().min(1).max(160),
  stability: z.number().min(0.01).max(36500),
  difficulty: z.number().min(1).max(10),
  reps: z.number().int().min(0),
  lapses: z.number().int().min(0),
  dueAt: z.number().finite(),
  lastReviewAt: z.number().finite(),
  state: z.enum(['new', 'learning', 'review', 'relearning']),
});

const customCardSchema = z.object({
  id: z.string().min(1).max(160),
  deck: z.string().min(1).max(100),
  type: z.enum(['texto', 'visual', 'anatomica', 'clinica']),
  front: z.string().min(1).max(1000),
  back: z.string().min(1).max(2000),
  hint: z.string().max(400).optional(),
  tags: z.array(z.string().max(40)).max(20),
  isCustom: z.boolean().optional(),
});

const savedCircuitSchema = z.object({
  id: z.string().min(1).max(120),
  name: z.string().min(1).max(120),
  createdAt: z.number().finite(),
  neurons: z.array(
    z.object({
      id: z.string().max(40),
      label: z.string().max(40),
      x: z.number().finite(),
      y: z.number().finite(),
      type: z.enum(['E', 'I']),
    }),
  ),
  synapses: z.array(
    z.object({
      from: z.string().max(40),
      to: z.string().max(40),
      weight: z.number().min(-5).max(5),
    }),
  ),
});

export const exportPayloadSchema = z.object({
  app: z.literal('NEURO X'),
  schemaVersion: z.literal(1),
  exportedAt: z.number().finite(),
  settings: settingsSchema,
  notes: z.array(noteSchema),
  bookmarks: z.array(bookmarkSchema),
  completedLessons: z.array(z.object({ lessonId: z.string().max(120), completedAt: z.number() })),
  examAttempts: z.array(examAttemptSchema),
  caseAttempts: z.array(caseAttemptSchema),
  experimentResults: z.array(experimentSchema),
  cardStates: z.array(cardStateSchema),
  customCards: z.array(customCardSchema),
  savedCircuits: z.array(savedCircuitSchema),
  studyLogs: z.array(z.object({ dateKey: z.string().regex(/^\d{4}-\d{2}-\d{2}$/), seconds: z.number().min(0).max(86400) })),
});

export type ExportPayload = z.infer<typeof exportPayloadSchema>;

export async function exportAllData(): Promise<ExportPayload> {
  const [
    settings,
    notes,
    bookmarks,
    completedLessons,
    examAttempts,
    caseAttempts,
    experimentResults,
    cardStates,
    customCards,
    savedCircuits,
    studyLogs,
  ] = await Promise.all([
    db.settings.get('singleton'),
    db.notes.toArray(),
    db.bookmarks.toArray(),
    db.completedLessons.toArray(),
    db.examAttempts.toArray(),
    db.caseAttempts.toArray(),
    db.experimentResults.toArray(),
    db.cardStates.toArray(),
    db.customCards.toArray(),
    db.savedCircuits.toArray(),
    db.studyLogs.toArray(),
  ]);

  return {
    app: 'NEURO X',
    schemaVersion: 1,
    exportedAt: Date.now(),
    settings: settings ?? DEFAULT_SETTINGS,
    notes,
    bookmarks,
    completedLessons,
    examAttempts,
    caseAttempts,
    experimentResults,
    cardStates,
    customCards,
    savedCircuits,
    studyLogs,
  };
}

export async function importAllData(rawJson: string): Promise<{ ok: true; summary: string } | { ok: false; error: string }> {
  let parsed: unknown;
  try {
    parsed = JSON.parse(rawJson);
  } catch {
    return { ok: false, error: 'El archivo no contiene un JSON válido.' };
  }

  const check = exportPayloadSchema.safeParse(parsed);
  if (!check.success) {
    return {
      ok: false,
      error: `Estructura incompatible: ${check.error.issues[0]?.message ?? 'esquema inválido'}.`,
    };
  }

  const data = check.data;
  const cleanNotes = data.notes.map((n) => ({
    ...n,
    title: sanitizeText(n.title, 200),
    body: sanitizeText(n.body, 12000),
    moduleId: n.moduleId as UserNote['moduleId'],
  }));
  const cleanCards = data.customCards.map((c) => ({
    ...c,
    front: sanitizeText(c.front, 1000),
    back: sanitizeText(c.back, 2000),
    isCustom: true,
  }));

  await db.transaction(
    'rw',
    [
      db.settings,
      db.notes,
      db.bookmarks,
      db.completedLessons,
      db.examAttempts,
      db.caseAttempts,
      db.experimentResults,
      db.cardStates,
      db.customCards,
      db.savedCircuits,
      db.studyLogs,
    ],
    async () => {
      await db.settings.put({
        ...data.settings,
        displayName: sanitizeText(data.settings.displayName, 120) || DEFAULT_SETTINGS.displayName,
      });
      await db.notes.clear();
      await db.notes.bulkPut(cleanNotes);
      await db.bookmarks.clear();
      await db.bookmarks.bulkPut(data.bookmarks);
      await db.completedLessons.clear();
      await db.completedLessons.bulkPut(data.completedLessons);
      await db.examAttempts.clear();
      await db.examAttempts.bulkPut(data.examAttempts);
      await db.caseAttempts.clear();
      await db.caseAttempts.bulkPut(data.caseAttempts);
      await db.experimentResults.clear();
      await db.experimentResults.bulkPut(data.experimentResults);
      await db.cardStates.clear();
      await db.cardStates.bulkPut(data.cardStates);
      await db.customCards.clear();
      await db.customCards.bulkPut(cleanCards);
      await db.savedCircuits.clear();
      await db.savedCircuits.bulkPut(data.savedCircuits);
      await db.studyLogs.clear();
      await db.studyLogs.bulkPut(data.studyLogs);
    },
  );

  return {
    ok: true,
    summary: `${cleanNotes.length} notas, ${data.completedLessons.length} lecciones, ${data.examAttempts.length} exámenes y ${data.cardStates.length} estados de tarjetas.`,
  };
}

export async function clearAllUserData(): Promise<void> {
  await db.transaction(
    'rw',
    [
      db.settings,
      db.notes,
      db.bookmarks,
      db.completedLessons,
      db.examAttempts,
      db.caseAttempts,
      db.experimentResults,
      db.cardStates,
      db.customCards,
      db.savedCircuits,
      db.studyLogs,
      db.activityHistory,
    ],
    async () => {
      await Promise.all([
        db.settings.put(DEFAULT_SETTINGS),
        db.notes.clear(),
        db.bookmarks.clear(),
        db.completedLessons.clear(),
        db.examAttempts.clear(),
        db.caseAttempts.clear(),
        db.experimentResults.clear(),
        db.cardStates.clear(),
        db.customCards.clear(),
        db.savedCircuits.clear(),
        db.studyLogs.clear(),
        db.activityHistory.clear(),
      ]);
    },
  );
}
