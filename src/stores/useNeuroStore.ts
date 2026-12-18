import { create } from 'zustand';
import {
  clearAllUserData,
  db,
  DEFAULT_DASHBOARD_WIDGETS,
  DEFAULT_SETTINGS,
  sanitizeText,
} from '@/services/db';
import { reviewCardFSRS } from '@/utils/fsrs';
import type {
  ActivityItem,
  BookmarkItem,
  CardReviewState,
  CaseAttempt,
  DashboardWidgetConfig,
  DepthLevel,
  ExamAttempt,
  ExperimentResult,
  FlashcardRecord,
  FSRSRating,
  GraphicsProfile,
  ModuleId,
  SavedCircuit,
  StudyLogEntry,
  ThemeMode,
  UserNote,
  UserSettings,
} from '@/types/domain';

function todayKey(): string {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function uid(prefix: string): string {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
}

interface NeuroStoreState {
  hydrated: boolean;
  persistenceError: string | null;
  settings: UserSettings;
  notes: UserNote[];
  bookmarks: BookmarkItem[];
  completedLessonIds: string[];
  examAttempts: ExamAttempt[];
  caseAttempts: CaseAttempt[];
  experimentResults: ExperimentResult[];
  cardStates: Record<string, CardReviewState>;
  customCards: FlashcardRecord[];
  savedCircuits: SavedCircuit[];
  studyLogs: StudyLogEntry[];
  activityHistory: ActivityItem[];

  // UI transitoria
  sidebarCollapsed: boolean;
  mobileNavOpen: boolean;
  searchOpen: boolean;
  atlasFocusQuery: string | null;
  online: boolean;

  hydrate: () => Promise<void>;
  updateSettings: (patch: Partial<UserSettings>) => void;
  setTheme: (theme: ThemeMode) => void;
  setGraphicsProfile: (profile: GraphicsProfile) => void;
  setFontScale: (scale: number) => void;
  setPreferredDepth: (depth: DepthLevel) => void;
  setDashboardWidgets: (widgets: DashboardWidgetConfig[]) => void;

  setSidebarCollapsed: (v: boolean) => void;
  setMobileNavOpen: (v: boolean) => void;
  setSearchOpen: (v: boolean) => void;
  setAtlasFocusQuery: (q: string | null) => void;
  setOnline: (v: boolean) => void;

  recordActivity: (moduleId: ModuleId, label: string, route: string) => void;
  addStudySeconds: (sec: number) => void;
  toggleLessonComplete: (lessonId: string) => void;

  saveNote: (note: { id?: string; title: string; body: string; moduleId: ModuleId; tags?: string[] }) => void;
  deleteNote: (id: string) => void;

  toggleBookmark: (item: Omit<BookmarkItem, 'createdAt'>) => void;
  recordExamAttempt: (attempt: Omit<ExamAttempt, 'id' | 'createdAt'>) => void;
  recordCaseAttempt: (attempt: Omit<CaseAttempt, 'id' | 'completedAt'>) => void;
  recordExperimentResult: (result: Omit<ExperimentResult, 'id' | 'completedAt'>) => void;

  reviewCard: (cardId: string, rating: FSRSRating) => void;
  addCustomCard: (card: Omit<FlashcardRecord, 'id' | 'isCustom'>) => void;
  deleteCustomCard: (id: string) => void;

  saveCircuit: (circuit: Omit<SavedCircuit, 'id' | 'createdAt'>) => void;
  deleteCircuit: (id: string) => void;

  resetAllData: () => Promise<void>;
}

function applyDomSettings(s: UserSettings): void {
  if (typeof document === 'undefined') return;
  document.documentElement.dataset.theme = s.theme;
  document.documentElement.style.setProperty('--font-scale', String(s.fontScale));
  document.documentElement.dataset.reducedMotion = s.reducedMotion ? 'true' : 'false';
}

export const useNeuroStore = create<NeuroStoreState>((set, get) => ({
  hydrated: false,
  persistenceError: null,
  settings: DEFAULT_SETTINGS,
  notes: [],
  bookmarks: [],
  completedLessonIds: [],
  examAttempts: [],
  caseAttempts: [],
  experimentResults: [],
  cardStates: {},
  customCards: [],
  savedCircuits: [],
  studyLogs: [],
  activityHistory: [],

  sidebarCollapsed: false,
  mobileNavOpen: false,
  searchOpen: false,
  atlasFocusQuery: null,
  online: typeof navigator !== 'undefined' ? navigator.onLine : true,

  hydrate: async () => {
    try {
      const [
        savedSettings,
        notes,
        bookmarks,
        completedLessons,
        examAttempts,
        caseAttempts,
        experimentResults,
        cardStatesArr,
        customCards,
        savedCircuits,
        studyLogs,
        activityHistory,
      ] = await Promise.all([
        db.settings.get('singleton'),
        db.notes.orderBy('updatedAt').reverse().toArray(),
        db.bookmarks.orderBy('createdAt').reverse().toArray(),
        db.completedLessons.toArray(),
        db.examAttempts.orderBy('createdAt').reverse().toArray(),
        db.caseAttempts.orderBy('completedAt').reverse().toArray(),
        db.experimentResults.orderBy('completedAt').reverse().toArray(),
        db.cardStates.toArray(),
        db.customCards.toArray(),
        db.savedCircuits.orderBy('createdAt').reverse().toArray(),
        db.studyLogs.toArray(),
        db.activityHistory.orderBy('timestamp').reverse().limit(40).toArray(),
      ]);

      const settings: UserSettings = {
        ...DEFAULT_SETTINGS,
        ...savedSettings,
        dashboardWidgets:
          savedSettings?.dashboardWidgets && savedSettings.dashboardWidgets.length > 0
            ? savedSettings.dashboardWidgets
            : DEFAULT_DASHBOARD_WIDGETS,
      };
      applyDomSettings(settings);

      const cardStates: Record<string, CardReviewState> = {};
      for (const cs of cardStatesArr) cardStates[cs.cardId] = cs;

      set({
        hydrated: true,
        persistenceError: null,
        settings,
        notes,
        bookmarks,
        completedLessonIds: completedLessons.map((l) => l.lessonId),
        examAttempts,
        caseAttempts,
        experimentResults,
        cardStates,
        customCards,
        savedCircuits,
        studyLogs,
        activityHistory,
      });
    } catch (err) {
      applyDomSettings(DEFAULT_SETTINGS);
      set({
        hydrated: true,
        persistenceError:
          err instanceof Error
            ? `No se pudo inicializar IndexedDB: ${err.message}. Los cambios se mantendrán solo en esta sesión.`
            : 'No se pudo inicializar IndexedDB.',
      });
    }
  },

  updateSettings: (patch) => {
    const next = { ...get().settings, ...patch, id: 'singleton' as const };
    applyDomSettings(next);
    set({ settings: next });
    void db.settings.put(next).catch((err) => {
      console.error('[NEURO X IndexedDB] settings:', err);
    });
  },
  setTheme: (theme) => get().updateSettings({ theme }),
  setGraphicsProfile: (graphicsProfile) => get().updateSettings({ graphicsProfile }),
  setFontScale: (fontScale) => get().updateSettings({ fontScale: Math.min(1.3, Math.max(0.85, fontScale)) }),
  setPreferredDepth: (preferredDepth) => get().updateSettings({ preferredDepth }),
  setDashboardWidgets: (dashboardWidgets) => get().updateSettings({ dashboardWidgets }),

  setSidebarCollapsed: (sidebarCollapsed) => set({ sidebarCollapsed }),
  setMobileNavOpen: (mobileNavOpen) => set({ mobileNavOpen }),
  setSearchOpen: (searchOpen) => set({ searchOpen }),
  setAtlasFocusQuery: (atlasFocusQuery) => set({ atlasFocusQuery }),
  setOnline: (online) => set({ online }),

  recordActivity: (moduleId, label, route) => {
    const prev = get().activityHistory;
    if (prev[0]?.route === route && Date.now() - prev[0].timestamp < 15_000) return;
    const item: ActivityItem = { id: uid('act'), moduleId, label, route, timestamp: Date.now() };
    const next = [item, ...prev.filter((x) => x.route !== route)].slice(0, 30);
    set({ activityHistory: next });
    void db.activityHistory.put(item).catch((err) => {
      console.error('[NEURO X IndexedDB] activityHistory:', err);
    });
  },

  addStudySeconds: (sec) => {
    if (sec <= 0 || sec > 300) return;
    const key = todayKey();
    const logs = get().studyLogs;
    const existing = logs.find((l) => l.dateKey === key);
    const updated: StudyLogEntry = { dateKey: key, seconds: (existing?.seconds ?? 0) + sec };
    const next = existing ? logs.map((l) => (l.dateKey === key ? updated : l)) : [...logs, updated];
    set({ studyLogs: next });
    void db.studyLogs.put(updated).catch((err) => {
      console.error('[NEURO X IndexedDB] studyLogs:', err);
    });
  },

  toggleLessonComplete: (lessonId) => {
    const cur = get().completedLessonIds;
    const exists = cur.includes(lessonId);
    const next = exists ? cur.filter((id) => id !== lessonId) : [...cur, lessonId];
    set({ completedLessonIds: next });
    const op: Promise<unknown> = exists
      ? db.completedLessons.delete(lessonId)
      : db.completedLessons.put({ lessonId, completedAt: Date.now() });
    void op.catch((err: unknown) => {
      console.error('[NEURO X IndexedDB] completedLessons:', err);
      set({ persistenceError: 'No se pudo guardar el progreso de la lección en IndexedDB.' });
    });
  },

  saveNote: ({ id, title, body, moduleId, tags }) => {
    const cleanTitle = sanitizeText(title, 200) || 'Nota sin título';
    const cleanBody = sanitizeText(body, 12000);
    const cleanTags = (tags ?? []).map((t) => sanitizeText(t, 40)).filter(Boolean);
    const note: UserNote = {
      id: id ?? uid('note'),
      title: cleanTitle,
      body: cleanBody,
      moduleId,
      tags: cleanTags,
      updatedAt: Date.now(),
    };
    const next = [note, ...get().notes.filter((n) => n.id !== note.id)];
    set({ notes: next });
    void db.notes.put(note).catch((err) => {
      console.error('[NEURO X IndexedDB] notes:', err);
      set({ persistenceError: 'No se pudo guardar la nota en IndexedDB.' });
    });
  },

  deleteNote: (id) => {
    set({ notes: get().notes.filter((n) => n.id !== id) });
    void db.notes.delete(id).catch((err) => {
      console.error('[NEURO X IndexedDB] deleteNote:', err);
    });
  },

  toggleBookmark: (item) => {
    const cur = get().bookmarks;
    const exists = cur.some((b) => b.id === item.id);
    if (exists) {
      set({ bookmarks: cur.filter((b) => b.id !== item.id) });
      void db.bookmarks.delete(item.id).catch((err) => {
        console.error('[NEURO X IndexedDB] deleteBookmark:', err);
      });
    } else {
      const full: BookmarkItem = { ...item, createdAt: Date.now() };
      set({ bookmarks: [full, ...cur] });
      void db.bookmarks.put(full).catch((err) => {
        console.error('[NEURO X IndexedDB] addBookmark:', err);
      });
    }
  },

  recordExamAttempt: (attempt) => {
    const full: ExamAttempt = { ...attempt, id: uid('exam'), createdAt: Date.now() };
    set({ examAttempts: [full, ...get().examAttempts] });
    void db.examAttempts.put(full).catch(() => {});
  },

  recordCaseAttempt: (attempt) => {
    const full: CaseAttempt = { ...attempt, id: uid('case'), completedAt: Date.now() };
    set({ caseAttempts: [full, ...get().caseAttempts] });
    void db.caseAttempts.put(full).catch(() => {});
  },

  recordExperimentResult: (result) => {
    const full: ExperimentResult = { ...result, id: uid('exp'), completedAt: Date.now() };
    set({ experimentResults: [full, ...get().experimentResults] });
    void db.experimentResults.put(full).catch(() => {});
  },

  reviewCard: (cardId, rating) => {
    const prev = get().cardStates[cardId];
    const nextState = reviewCardFSRS(prev, cardId, rating);
    set({ cardStates: { ...get().cardStates, [cardId]: nextState } });
    void db.cardStates.put(nextState).catch(() => {});
  },

  addCustomCard: (card) => {
    const full: FlashcardRecord = {
      ...card,
      id: uid('fc-custom'),
      front: sanitizeText(card.front, 1000),
      back: sanitizeText(card.back, 2000),
      isCustom: true,
    };
    set({ customCards: [full, ...get().customCards] });
    void db.customCards.put(full).catch(() => {});
  },

  deleteCustomCard: (id) => {
    set({ customCards: get().customCards.filter((c) => c.id !== id) });
    void db.customCards.delete(id).catch(() => {});
  },

  saveCircuit: (circuit) => {
    const full: SavedCircuit = {
      ...circuit,
      id: uid('circ'),
      name: sanitizeText(circuit.name, 120) || 'Circuito',
      createdAt: Date.now(),
    };
    set({ savedCircuits: [full, ...get().savedCircuits] });
    void db.savedCircuits.put(full).catch(() => {});
  },

  deleteCircuit: (id) => {
    set({ savedCircuits: get().savedCircuits.filter((c) => c.id !== id) });
    void db.savedCircuits.delete(id).catch(() => {});
  },

  resetAllData: async () => {
    await clearAllUserData();
    applyDomSettings(DEFAULT_SETTINGS);
    set({
      settings: DEFAULT_SETTINGS,
      notes: [],
      bookmarks: [],
      completedLessonIds: [],
      examAttempts: [],
      caseAttempts: [],
      experimentResults: [],
      cardStates: {},
      customCards: [],
      savedCircuits: [],
      studyLogs: [],
      activityHistory: [],
    });
  },
}));
