import type { PathologyCategory, PathologyRecord } from '@/types/domain';
import { PATHOLOGIES_PART_1 } from './pathologiesPart1';
import { PATHOLOGIES_PART_2 } from './pathologiesPart2';

export const PATHOLOGY_CATEGORIES: PathologyCategory[] = [
  'Neurodegenerativas',
  'Vasculares',
  'Epilepsias',
  'Cefaleas',
  'Desmielinizantes',
  'Neuromusculares',
  'Neuropatías',
  'Infecciones',
  'Trastornos del movimiento',
  'Tumores',
  'Malformaciones congénitas',
  'Traumatismos',
  'Trastornos del sueño',
  'Autoinmunes',
  'Metabólicas',
];

export const PATHOLOGIES: PathologyRecord[] = [...PATHOLOGIES_PART_1, ...PATHOLOGIES_PART_2];
