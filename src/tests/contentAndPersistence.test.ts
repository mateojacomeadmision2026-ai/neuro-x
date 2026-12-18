import { describe, expect, it } from 'vitest';
import { CORE_MODULES } from '@/data/moduleRegistry';
import { ANATOMY_STRUCTURES } from '@/data/anatomyCatalog';
import { CRANIAL_NERVES } from '@/data/cranialNerves';
import { SPINAL_NERVES } from '@/data/spinalNerves';
import { NEUROCHEMICALS } from '@/data/neurochemicals';
import { NEURAL_PATHWAYS } from '@/data/pathways';
import { PHYSIOLOGICAL_MECHANISMS } from '@/data/mechanisms';
import { PATHOLOGIES } from '@/data/pathologies';
import { DRUG_CLASSES } from '@/data/pharmacology';
import { MIND_TOPICS } from '@/data/mindTopics';
import { CLINICAL_CASES } from '@/data/clinicalCases';
import { LESSONS } from '@/data/lessons';
import { QUESTIONS } from '@/data/questions';
import { FLASHCARDS } from '@/data/flashcards';
import { GLOSSARY_TERMS } from '@/data/glossary';
import { REFERENCE_MAP } from '@/data/references';
import { RADIOLOGY_SERIES } from '@/data/radiologySeries';
import { HISTOLOGY_SLIDES } from '@/data/histologySlides';
import { LocalSearchIndex } from '@/utils/search';
import { clearAllUserData, db, exportAllData, importAllData } from '@/services/db';
import { gradeQuestion } from '@/modules/AssessmentsModule';
import { COGNITIVE_EXPERIMENTS } from '@/modules/CognitionModule';

describe('Integridad científica y conteo de contenido', () => {
  it('contiene los 30 módulos principales y coberturas exactas', () => {
    expect(CORE_MODULES.length).toBe(30);
    expect(ANATOMY_STRUCTURES.length).toBeGreaterThanOrEqual(400);
    expect(CRANIAL_NERVES.length).toBe(12);
    expect(SPINAL_NERVES.length).toBe(31);
    expect(NEUROCHEMICALS.length).toBe(18);
    expect(NEURAL_PATHWAYS.length).toBe(30);
    expect(PHYSIOLOGICAL_MECHANISMS.length).toBe(50);
    expect(PATHOLOGIES.length).toBe(100);
    expect(DRUG_CLASSES.length).toBe(12);
    expect(MIND_TOPICS.length).toBe(31);
    expect(CLINICAL_CASES.length).toBeGreaterThanOrEqual(15);
    expect(LESSONS.length).toBeGreaterThanOrEqual(25);
    expect(COGNITIVE_EXPERIMENTS.length).toBe(20);
    expect(RADIOLOGY_SERIES.reduce((a, s) => a + s.slices.length, 0)).toBe(35);
    expect(HISTOLOGY_SLIDES.length).toBeGreaterThanOrEqual(14);
  });

  it('no contiene preguntas duplicadas ni opciones inválidas', () => {
    const ids = new Set<string>();
    const prompts = new Set<string>();
    const formats = new Set<string>();
    for (const q of QUESTIONS) {
      expect(ids.has(q.id), `ID duplicado: ${q.id}`).toBe(false);
      ids.add(q.id);
      const norm = q.prompt.trim().toLowerCase();
      expect(prompts.has(norm), `Pregunta duplicada: ${q.id}`).toBe(false);
      prompts.add(norm);
      formats.add(q.format);
      expect(REFERENCE_MAP.has(q.refId), `refId inválido en ${q.id}: ${q.refId}`).toBe(true);
      if (q.options && typeof q.correctIndex === 'number') {
        expect(q.correctIndex).toBeGreaterThanOrEqual(0);
        expect(q.correctIndex).toBeLessThan(q.options.length);
        expect(gradeQuestion(q, q.correctIndex)).toBe(true);
      }
      if (q.format === 'multi_select') {
        expect((q.correctIndices ?? []).length).toBeGreaterThan(0);
        expect(gradeQuestion(q, q.correctIndices)).toBe(true);
      }
    }
    expect(formats.size).toBe(12);
  });

  it('no contiene patologías, flashcards ni términos de glosario duplicados', () => {
    expect(new Set(PATHOLOGIES.map((p) => p.id)).size).toBe(PATHOLOGIES.length);
    expect(new Set(PATHOLOGIES.map((p) => p.name.toLowerCase())).size).toBe(PATHOLOGIES.length);
    expect(new Set(FLASHCARDS.map((f) => f.id)).size).toBe(FLASHCARDS.length);
    expect(new Set(GLOSSARY_TERMS.map((g) => g.term.toLowerCase().trim())).size).toBe(GLOSSARY_TERMS.length);
    expect(GLOSSARY_TERMS.length).toBeGreaterThanOrEqual(500);
  });

  it('usa únicamente refIds verificados en patologías, casos, lecciones y mente', () => {
    for (const p of PATHOLOGIES) {
      for (const r of p.refIds) expect(REFERENCE_MAP.has(r), `pat ${p.id}: ${r}`).toBe(true);
    }
    for (const c of CLINICAL_CASES) {
      for (const r of c.refIds) expect(REFERENCE_MAP.has(r), `case ${c.id}: ${r}`).toBe(true);
    }
    for (const l of LESSONS) {
      for (const r of l.refIds) expect(REFERENCE_MAP.has(r), `lesson ${l.id}: ${r}`).toBe(true);
      expect(l.depths.sencilla.intro).not.toBe(l.depths.avanzada.intro);
    }
  });

  it('búsqueda local soporta sinónimos, ausencia de tildes y errores tipográficos', () => {
    const idx = new LocalSearchIndex([
      { id: '1', title: 'Hipocampo', subtitle: 'Memoria', body: 'Consolidación episódica', category: 'Estructura', route: '/atlas' },
      { id: '2', title: 'Accidente cerebrovascular isquémico', subtitle: 'Vascular', body: 'Oclusión arterial ACM', category: 'Patología', route: '/neuropathology' },
    ]);
    expect(idx.search('hipocanpo')[0]?.doc.id).toBe('1');
    expect(idx.search('acv')[0]?.doc.id).toBe('2');
  });

  it('exporta, valida e importa datos en IndexedDB (Dexie)', async () => {
    await clearAllUserData();
    await db.notes.put({ id: 'n1', title: 'Apunte', body: 'Texto seguro', moduleId: 'atlas', tags: ['test'], updatedAt: 100 });
    const exported = await exportAllData();
    expect(exported.notes.length).toBe(1);
    await clearAllUserData();
    expect((await db.notes.toArray()).length).toBe(0);
    const bad = await importAllData('{"app":"OTRO"}');
    expect(bad.ok).toBe(false);
    const ok = await importAllData(JSON.stringify(exported));
    expect(ok.ok).toBe(true);
    expect((await db.notes.toArray()).length).toBe(1);
  });
});
