export type ThemeMode = 'dark' | 'light' | 'high-contrast';
export type GraphicsProfile = 'auto' | 'eco' | 'balanced' | 'ultra';
export type ResolvedGraphicsProfile = 'eco' | 'balanced' | 'ultra';
export type ModelCategory = 'A' | 'B' | 'C';
export type EvidenceLevel =
  | 'consolidada'
  | 'modelo_educativo'
  | 'observacional'
  | 'hipotesis'
  | 'limitada'
  | 'debate';
export type DepthLevel = 'sencilla' | 'universitaria' | 'avanzada';
export type DifficultyLevel =
  | 'principiante'
  | 'intermedia'
  | 'universitaria'
  | 'avanzada'
  | 'integracion';

export type NavPillar =
  | 'principal'
  | 'anatomia'
  | 'laboratorios'
  | 'sistemas'
  | 'mente'
  | 'clinica'
  | 'academia'
  | 'plataforma';

export type ModuleId =
  | 'dashboard'
  // 30 módulos educativos principales (I–XXX)
  | 'atlas'
  | 'deep-anatomy'
  | 'spinal-cord'
  | 'cranial-nerves'
  | 'pns'
  | 'ans'
  | 'histology'
  | 'neuron-lab'
  | 'electrophysiology'
  | 'synapse'
  | 'neurochemistry'
  | 'neural-networks'
  | 'pathways'
  | 'sensory'
  | 'motor'
  | 'vascular'
  | 'csf'
  | 'neuroendocrinology'
  | 'memory'
  | 'mind-x'
  | 'sleep-lab'
  | 'eeg-master'
  | 'neuroradiology'
  | 'lesion-lab'
  | 'neuropathology'
  | 'neuropharmacology'
  | 'neuro-clinic'
  | 'neuro-exam'
  | 'neurodevelopment'
  | 'cognition'
  // Sistemas transversales
  | 'academy'
  | 'assessments'
  | 'flashcards'
  | 'tutor'
  | 'glossary'
  | 'progress'
  | 'downloads'
  | 'sources'
  | 'privacy';

export interface ModuleMeta {
  id: ModuleId;
  roman?: string;
  isCoreModule: boolean;
  title: string;
  shortTitle: string;
  subtitle: string;
  pillar: NavPillar;
  route: string;
  icon: string;
  modelCategory?: ModelCategory;
  simulatorCount?: number;
  keywords: string[];
}

export interface ReferenceSource {
  id: string;
  title: string;
  authors: string;
  source: string;
  year: string;
  url: string;
  identifier?: string;
  modules: string[];
  notes?: string;
}

export type BrainCategoryKey =
  | 'cortex'
  | 'cranial_nerves'
  | 'brainstem'
  | 'tracts'
  | 'diencephalon'
  | 'arteries'
  | 'white_matter'
  | 'veins_sinuses'
  | 'cerebellum'
  | 'deep_grey'
  | 'ventricles'
  | 'meninges_dura';

export interface BrainManifestNode {
  id: number;
  name: string;
  label: string;
  category: BrainCategoryKey;
  side: 'left' | 'right' | 'median';
  region: string;
  core: boolean;
  ta2: string[];
  source: string;
}

export interface AnatomyStructure extends BrainManifestNode {
  spanishLabel: string;
  latinName?: string;
  location: string;
  relations: string;
  functionSummary: string;
  connections: string;
  bloodSupply: string;
  clinicalRelevance: string;
  associatedPathologies: string[];
  modelCategory: ModelCategory;
  evidence: EvidenceLevel;
  refIds: string[];
  selfCheck?: {
    question: string;
    options: string[];
    correctIndex: number;
    explanation: string;
  };
}

export interface CranialNerve {
  number: string;
  order: number;
  name: string;
  latin: string;
  modality: 'Sensitivo' | 'Motor' | 'Mixto';
  components: string[];
  origin: string;
  nuclei: string[];
  course: string;
  foramina: string;
  branches: string[];
  territory: string;
  exam: string;
  lesions: string;
  atlasQuery: string;
  refIds: string[];
}

export interface SpinalNerve {
  code: string;
  region: 'Cervical' | 'Torácico' | 'Lumbar' | 'Sacro' | 'Coccígeo';
  index: number;
  plexus: string;
  dermatome: string;
  myotome: string;
  reflex?: string;
  keyBranches: string;
  clinicalNote: string;
}

export interface Neurochemical {
  id: string;
  name: string;
  classification: string;
  formula?: string;
  structureType: 'small-molecule' | 'peptide' | 'gas' | 'lipid';
  synthesis: string;
  receptors: { name: string; type: 'Ionotrópico' | 'Metabotrópico' | 'Enzimático'; effect: string }[];
  pathways: string[];
  localization: string;
  functions: string;
  regulation: string;
  degradation: string;
  clinicalImplications: string;
  drugs: string[];
  evidence: EvidenceLevel;
  refIds: string[];
  pathwayKey?: 'dopamina' | 'serotonina' | 'acetilcolina' | 'noradrenalina';
}

export interface NeuralPathway {
  id: string;
  name: string;
  group: 'Motora' | 'Sensitiva' | 'Sensorial especial' | 'Circuito integrador';
  direction: 'Descendente' | 'Ascendente' | 'Recíproco';
  origin: string;
  course: string;
  synapses: string[];
  decussation: string;
  destination: string;
  functionSummary: string;
  lesionEffects: string;
  steps: { label: string; level: string; detail: string; x: number; y: number }[];
  atlasQuery?: string;
  refIds: string[];
}

export interface PhysiologicalMechanism {
  id: string;
  title: string;
  domain: string;
  evidence: EvidenceLevel;
  summary: string;
  steps: { step: number; title: string; detail: string }[];
  clinicalLink: string;
  moduleLink: ModuleId;
}

export type PathologyCategory =
  | 'Neurodegenerativas'
  | 'Vasculares'
  | 'Epilepsias'
  | 'Cefaleas'
  | 'Desmielinizantes'
  | 'Neuromusculares'
  | 'Neuropatías'
  | 'Infecciones'
  | 'Trastornos del movimiento'
  | 'Tumores'
  | 'Malformaciones congénitas'
  | 'Traumatismos'
  | 'Trastornos del sueño'
  | 'Autoinmunes'
  | 'Metabólicas';

export interface PathologyRecord {
  id: string;
  name: string;
  category: PathologyCategory;
  definition: string;
  classification: string;
  epidemiology: string;
  etiology: string;
  riskFactors: string[];
  pathophysiology: string;
  affectedAnatomy: string[];
  atlasQuery?: string;
  manifestations: string[];
  diagnostics: string;
  differentials: string[];
  managementPrinciples: string;
  complications: string[];
  prognosis: string;
  academicCase: string;
  evidence: EvidenceLevel;
  refIds: string[];
  reviewedAt: string;
  relatedModules?: ModuleId[];
}

export interface DrugClassRecord {
  id: string;
  name: string;
  examples: string[];
  mechanism: string;
  targets: string[];
  signalingEffects: string;
  pharmacokinetics: string;
  pharmacodynamics: string;
  adverseReactions: string[];
  interactions: string[];
  safetyPrinciples: string;
  educationalUse: string;
  refIds: string[];
}

export interface ClinicalCaseOption {
  id: string;
  label: string;
  quality: 'optima' | 'aceptable' | 'suboptima' | 'inadecuada';
  points: number;
  feedback: string;
}

export interface ClinicalCase {
  id: string;
  title: string;
  difficulty: DifficultyLevel;
  specialty: string;
  patient: { name: string; age: number; sex: string; occupation: string };
  chiefComplaint: string;
  history: string;
  antecedents: string[];
  symptoms: string[];
  examFindings: { area: string; finding: string; abnormal?: boolean }[];
  studies: { id: string; name: string; costTime: string; result: string; essential: boolean }[];
  evolution: string;
  hypotheses: ClinicalCaseOption[];
  localizationOptions: ClinicalCaseOption[];
  managementOptions: ClinicalCaseOption[];
  differentials: string[];
  objectives: string[];
  finalExplanation: string;
  atlasQuery?: string;
  refIds: string[];
}

export interface MindTopic {
  id: string;
  title: string;
  cluster: 'Vínculo y afecto' | 'Emociones y amenaza' | 'Motivación y control' | 'Cognición y sentido';
  definition: string;
  networks: string[];
  mechanisms: string;
  neurotransmitters: string;
  contextInfluence: string;
  experienceInfluence: string;
  evidenceSummary: string;
  evidence: EvidenceLevel;
  limitations: string;
  myths: { myth: string; reality: string }[];
  applications: string;
  refIds: string[];
}

export interface LessonDepthContent {
  intro: string;
  explanation: string[];
  example: string;
  application: string;
}

export interface LessonRecord {
  id: string;
  level: 1 | 2 | 3 | 4 | 5;
  order: number;
  title: string;
  durationMin: number;
  objectives: string[];
  prerequisites: string[];
  depths: Record<DepthLevel, LessonDepthContent>;
  terminology: { term: string; meaning: string }[];
  visualCaption: string;
  visualType: 'membrane' | 'cortex' | 'synapse' | 'pathway' | 'network' | 'vascular' | 'sleep' | 'clinical';
  relatedModules: ModuleId[];
  commonMistakes: string[];
  summary: string[];
  retrievalQuestions: { prompt: string; answer: string }[];
  evidence: EvidenceLevel;
  refIds: string[];
}

export type QuestionFormat =
  | 'multiple_choice'
  | 'true_false'
  | 'multi_select'
  | 'anatomy_3d'
  | 'fill_blank'
  | 'ordering'
  | 'matching'
  | 'graph'
  | 'clinical'
  | 'lesion'
  | 'image'
  | 'calculation';

export interface QuestionRecord {
  id: string;
  format: QuestionFormat;
  topic: string;
  level: 1 | 2 | 3 | 4 | 5;
  difficulty: 'basica' | 'intermedia' | 'avanzada';
  competency: string;
  prompt: string;
  options?: string[];
  correctIndex?: number;
  correctIndices?: number[];
  correctText?: string[];
  correctOrder?: string[];
  pairs?: { left: string; right: string }[];
  numericAnswer?: { value: number; tolerance: number; unit: string };
  atlasTarget?: string;
  imageRef?: string;
  graphType?: 'action_potential' | 'eeg_alpha' | 'eeg_delta' | 'dose_response';
  justification: string;
  distractorNotes: string;
  refId: string;
}

export type FSRSRating = 'again' | 'hard' | 'good' | 'easy';

export interface FlashcardRecord {
  id: string;
  deck: string;
  type: 'texto' | 'visual' | 'anatomica' | 'clinica';
  front: string;
  back: string;
  hint?: string;
  tags: string[];
  atlasQuery?: string;
  imageRef?: string;
  isCustom?: boolean;
}

export interface CardReviewState {
  cardId: string;
  stability: number;
  difficulty: number;
  reps: number;
  lapses: number;
  dueAt: number;
  lastReviewAt: number;
  state: 'new' | 'learning' | 'review' | 'relearning';
}

export interface GlossaryTerm {
  id: string;
  term: string;
  category: string;
  definition: string;
  moduleId?: ModuleId;
  synonyms?: string[];
}

export interface UserNote {
  id: string;
  title: string;
  body: string;
  moduleId: ModuleId;
  tags: string[];
  updatedAt: number;
}

export interface BookmarkItem {
  id: string;
  title: string;
  route: string;
  kind: 'modulo' | 'estructura' | 'patologia' | 'leccion' | 'neuroquimico' | 'caso';
  createdAt: number;
}

export interface ExamAttempt {
  id: string;
  createdAt: number;
  topic: string;
  total: number;
  correct: number;
  score10: number;
  score100: number;
  durationSec: number;
  missedIds: string[];
}

export interface CaseAttempt {
  id: string;
  caseId: string;
  caseTitle: string;
  completedAt: number;
  score: number;
  maxScore: number;
}

export interface ExperimentResult {
  id: string;
  experimentId: string;
  experimentName: string;
  completedAt: number;
  accuracy: number;
  meanRtMs: number;
  rtStdMs?: number;
  errors: number;
  omissions?: number;
  metricLabel?: string;
  metricValue?: string;
}

export interface StudyLogEntry {
  dateKey: string; // YYYY-MM-DD
  seconds: number;
}

export interface ActivityItem {
  id: string;
  label: string;
  route: string;
  moduleId: ModuleId;
  timestamp: number;
}

export interface SavedCircuit {
  id: string;
  name: string;
  createdAt: number;
  neurons: { id: string; label: string; x: number; y: number; type: 'E' | 'I' }[];
  synapses: { from: string; to: string; weight: number }[];
}

export interface DashboardWidgetConfig {
  id: string;
  label: string;
  visible: boolean;
}

export interface UserSettings {
  id: 'singleton';
  displayName: string;
  theme: ThemeMode;
  graphicsProfile: GraphicsProfile;
  fontScale: number;
  reducedMotion: boolean;
  weeklyGoalMin: number;
  preferredDepth: DepthLevel;
  dashboardWidgets: DashboardWidgetConfig[];
}
