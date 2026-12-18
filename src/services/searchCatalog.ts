import { LocalSearchIndex, type SearchDoc } from '@/utils/search';
import { MODULE_REGISTRY } from '@/data/moduleRegistry';
import { ANATOMY_STRUCTURES } from '@/data/anatomyCatalog';
import { PATHOLOGIES } from '@/data/pathologies';
import { NEUROCHEMICALS } from '@/data/neurochemicals';
import { DRUG_CLASSES } from '@/data/pharmacology';
import { NEURAL_PATHWAYS } from '@/data/pathways';
import { LESSONS } from '@/data/lessons';
import { CLINICAL_CASES } from '@/data/clinicalCases';
import { GLOSSARY_TERMS } from '@/data/glossary';
import { MIND_TOPICS } from '@/data/mindTopics';
import { CRANIAL_NERVES } from '@/data/cranialNerves';

let cached: LocalSearchIndex | null = null;

export function getSearchIndex(): LocalSearchIndex {
  if (cached) return cached;
  const docs: SearchDoc[] = [];

  for (const m of MODULE_REGISTRY) {
    docs.push({
      id: `mod:${m.id}`,
      title: m.title,
      subtitle: m.subtitle,
      body: m.keywords.join(' '),
      category: 'Módulo',
      route: m.route,
      tags: m.keywords,
    });
  }

  for (const s of ANATOMY_STRUCTURES) {
    docs.push({
      id: `str:${s.id}`,
      title: s.spanishLabel,
      subtitle: `${s.label} · ${s.region}`,
      body: `${s.functionSummary} ${s.location} ${s.clinicalRelevance}`,
      category: 'Estructura',
      route: '/atlas',
      atlasQuery: s.label,
      tags: [s.region, s.category, s.side],
      refIds: s.refIds,
    });
  }

  for (const p of PATHOLOGIES) {
    docs.push({
      id: `pat:${p.id}`,
      title: p.name,
      subtitle: `${p.category} · ${p.definition.slice(0, 120)}`,
      body: `${p.definition} ${p.pathophysiology} ${p.manifestations.join(' ')} ${p.affectedAnatomy.join(' ')}`,
      category: 'Patología',
      route: '/neuropathology',
      atlasQuery: p.atlasQuery,
      tags: [p.category],
      refIds: p.refIds,
    });
  }

  for (const n of NEUROCHEMICALS) {
    docs.push({
      id: `nt:${n.id}`,
      title: n.name,
      subtitle: `${n.classification} · ${n.functions.slice(0, 110)}`,
      body: `${n.functions} ${n.synthesis} ${n.receptors.map((r) => r.name).join(' ')} ${n.clinicalImplications}`,
      category: 'Neuroquímico',
      route: '/neurochemistry',
      tags: [n.classification, ...(n.formula ? [n.formula] : [])],
      refIds: n.refIds,
    });
  }

  for (const d of DRUG_CLASSES) {
    docs.push({
      id: `drug:${d.id}`,
      title: d.name,
      subtitle: d.examples.slice(0, 5).join(', '),
      body: `${d.mechanism} ${d.targets.join(' ')} ${d.examples.join(' ')}`,
      category: 'Fármaco',
      route: '/neuropharmacology',
      tags: d.examples,
      refIds: d.refIds,
    });
  }

  for (const pw of NEURAL_PATHWAYS) {
    docs.push({
      id: `pw:${pw.id}`,
      title: pw.name,
      subtitle: `${pw.group} (${pw.direction}) · ${pw.functionSummary.slice(0, 100)}`,
      body: `${pw.origin} ${pw.course} ${pw.destination} ${pw.lesionEffects}`,
      category: 'Vía',
      route: '/pathways',
      atlasQuery: pw.atlasQuery,
      refIds: pw.refIds,
    });
  }

  for (const l of LESSONS) {
    docs.push({
      id: `les:${l.id}`,
      title: `N${l.level} · ${l.title}`,
      subtitle: l.depths.sencilla.intro.slice(0, 120),
      body: `${l.objectives.join(' ')} ${l.summary.join(' ')} ${l.terminology.map((t) => t.term).join(' ')}`,
      category: 'Lección',
      route: '/academy',
      refIds: l.refIds,
    });
  }

  for (const c of CLINICAL_CASES) {
    docs.push({
      id: `case:${c.id}`,
      title: c.title,
      subtitle: `${c.difficulty} · ${c.chiefComplaint}`,
      body: `${c.history} ${c.symptoms.join(' ')} ${c.differentials.join(' ')}`,
      category: 'Caso clínico',
      route: '/neuro-clinic',
      refIds: c.refIds,
    });
  }

  for (const m of MIND_TOPICS) {
    docs.push({
      id: `mind:${m.id}`,
      title: m.title,
      subtitle: `${m.cluster} · ${m.definition.slice(0, 110)}`,
      body: `${m.definition} ${m.networks.join(' ')} ${m.mechanisms}`,
      category: 'Mente y emoción',
      route: '/mind-x',
      refIds: m.refIds,
    });
  }

  for (const cn of CRANIAL_NERVES) {
    docs.push({
      id: `cn:${cn.number}`,
      title: `Par ${cn.number} — ${cn.name}`,
      subtitle: `${cn.modality} · ${cn.foramina}`,
      body: `${cn.territory} ${cn.lesions} ${cn.exam} ${cn.nuclei.join(' ')}`,
      category: 'Par craneal',
      route: '/cranial-nerves',
      atlasQuery: cn.atlasQuery,
      refIds: cn.refIds,
    });
  }

  for (const g of GLOSSARY_TERMS) {
    docs.push({
      id: `glo:${g.id}`,
      title: g.term,
      subtitle: g.definition.slice(0, 130),
      body: g.definition,
      category: 'Glosario',
      route: '/glossary',
      tags: [g.category, ...(g.synonyms ?? [])],
    });
  }

  cached = new LocalSearchIndex(docs);
  return cached;
}
