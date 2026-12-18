import { readFileSync, writeFileSync } from 'node:fs';
import { createServer } from 'vite';

const server = await createServer({
  server: { middlewareMode: true },
  appType: 'custom',
  logLevel: 'silent',
});

try {
  const [
    { CORE_MODULES, MODULE_REGISTRY },
    { ANATOMY_STRUCTURES },
    { CRANIAL_NERVES },
    { SPINAL_NERVES },
    { NEUROCHEMICALS },
    { NEURAL_PATHWAYS },
    { PHYSIOLOGICAL_MECHANISMS },
    { MIND_TOPICS },
    { PATHOLOGIES },
    { DRUG_CLASSES },
    { GLOSSARY_TERMS },
    { ACADEMY_LEVELS, LESSONS },
    { CLINICAL_CASES },
    { QUESTIONS },
    { FLASHCARDS },
    { REFERENCES },
    { RADIOLOGY_SERIES },
    { HISTOLOGY_SLIDES },
  ] = await Promise.all([
    server.ssrLoadModule('/src/data/moduleRegistry.ts'),
    server.ssrLoadModule('/src/data/anatomyCatalog.ts'),
    server.ssrLoadModule('/src/data/cranialNerves.ts'),
    server.ssrLoadModule('/src/data/spinalNerves.ts'),
    server.ssrLoadModule('/src/data/neurochemicals.ts'),
    server.ssrLoadModule('/src/data/pathways.ts'),
    server.ssrLoadModule('/src/data/mechanisms.ts'),
    server.ssrLoadModule('/src/data/mindTopics.ts'),
    server.ssrLoadModule('/src/data/pathologies.ts'),
    server.ssrLoadModule('/src/data/pharmacology.ts'),
    server.ssrLoadModule('/src/data/glossary.ts'),
    server.ssrLoadModule('/src/data/lessons.ts'),
    server.ssrLoadModule('/src/data/clinicalCases.ts'),
    server.ssrLoadModule('/src/data/questions.ts'),
    server.ssrLoadModule('/src/data/flashcards.ts'),
    server.ssrLoadModule('/src/data/references.ts'),
    server.ssrLoadModule('/src/data/radiologySeries.ts'),
    server.ssrLoadModule('/src/data/histologySlides.ts'),
  ]);

  const cognitionSrc = readFileSync('src/modules/CognitionModule.tsx', 'utf8');
  const cogMatch = cognitionSrc.match(/export const COGNITIVE_EXPERIMENTS[\s\S]*?=\s*\[([\s\S]*?)\];/);
  const cognitiveExperiments = cogMatch ? (cogMatch[1].match(/\bid:\s*'/g) || []).length : 0;

  const simulatorCount = CORE_MODULES.reduce((acc, m) => acc + (m.simulatorCount ?? 0), 0);
  const realRadiologySlices = RADIOLOGY_SERIES.reduce((acc, s) => acc + s.slices.length, 0);
  const documentedHistologyImages = HISTOLOGY_SLIDES.filter((s) => s.sourceKind === 'documented').length;

  const inventory = {
    generatedAt: new Date().toISOString(),
    version: '1.0.0-partial',
    classification:
      'Versión funcional parcial respecto a metas editoriales máximas v2.0 (30/30 módulos principales implementados; sin contenido duplicado).',
    metrics: {
      coreModules: { actual: CORE_MODULES.length, target: 30 },
      transversalHubs: { actual: MODULE_REGISTRY.length - CORE_MODULES.length },
      anatomyStructures3D: { actual: ANATOMY_STRUCTURES.length, target: 300 },
      cranialNerves: { actual: CRANIAL_NERVES.length, target: 12 },
      spinalNerves: { actual: SPINAL_NERVES.length, target: 31 },
      neurochemicals: { actual: NEUROCHEMICALS.length, target: 18 },
      drugClasses: { actual: DRUG_CLASSES.length, target: 12 },
      neuralPathways: { actual: NEURAL_PATHWAYS.length, target: 30 },
      physiologicalMechanisms: { actual: PHYSIOLOGICAL_MECHANISMS.length, target: 50 },
      mindTopics: { actual: MIND_TOPICS.length, target: 31 },
      cognitiveExperiments: { actual: cognitiveExperiments, target: 20 },
      interactiveSimulators: {
        actual: simulatorCount,
        target: 25,
        note: 'Suma de simulatorCount en moduleRegistry.ts (coincide con SourcesModule.tsx; incluye simuladores matemáticos, visores 3D/imagen e interactivos).',
      },
      academicLevels: { actual: ACADEMY_LEVELS.length, target: 5 },
      pathologies: { actual: PATHOLOGIES.length, target: 100 },
      glossaryTerms: { actual: GLOSSARY_TERMS.length, target: 500 },
      lessons: { actual: LESSONS.length, target: 250, remaining: Math.max(0, 250 - LESSONS.length) },
      clinicalCases: { actual: CLINICAL_CASES.length, target: 60, remaining: Math.max(0, 60 - CLINICAL_CASES.length) },
      questions: { actual: QUESTIONS.length, target: 1500, remaining: Math.max(0, 1500 - QUESTIONS.length) },
      flashcards: { actual: FLASHCARDS.length, target: 1000, remaining: Math.max(0, 1000 - FLASHCARDS.length) },
      verifiedReferences: { actual: REFERENCES.length },
      realRadiologySlices: { actual: realRadiologySlices },
      documentedHistologyImages: { actual: documentedHistologyImages },
      totalHistologySlides: { actual: HISTOLOGY_SLIDES.length },
    },
  };

  writeFileSync('CONTENT_INVENTORY.json', JSON.stringify(inventory, null, 2) + '\n');
  console.log(JSON.stringify(inventory, null, 2));
} finally {
  await server.close();
}
