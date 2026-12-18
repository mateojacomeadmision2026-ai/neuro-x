export interface SearchDoc {
  id: string;
  title: string;
  subtitle: string;
  body: string;
  category:
    | 'Módulo'
    | 'Estructura'
    | 'Patología'
    | 'Neuroquímico'
    | 'Fármaco'
    | 'Vía'
    | 'Lección'
    | 'Caso clínico'
    | 'Glosario'
    | 'Mente y emoción'
    | 'Par craneal';
  route: string;
  atlasQuery?: string;
  tags?: string[];
  refIds?: string[];
}

export interface SearchHit {
  doc: SearchDoc;
  score: number;
}

const SYNONYMS: Record<string, string[]> = {
  acv: ['ictus', 'accidente cerebrovascular', 'stroke', 'infarto cerebral'],
  ictus: ['acv', 'accidente cerebrovascular', 'isquemico', 'hemorragico'],
  em: ['esclerosis multiple', 'desmielinizante'],
  ela: ['esclerosis lateral amiotrofica', 'motoneurona'],
  tce: ['traumatismo craneoencefalico', 'trauma craneal'],
  snc: ['sistema nervioso central', 'encefalo', 'medula'],
  snp: ['sistema nervioso periferico', 'nervios', 'plexo'],
  sna: ['sistema nervioso autonomo', 'simpatico', 'parasimpatico', 'enterico'],
  lcr: ['liquido cefalorraquideo', 'ventriculos', 'hidrocefalia'],
  bhe: ['barrera hematoencefalica'],
  eeg: ['electroencefalograma', 'electroencefalografia', 'ondas'],
  rm: ['resonancia magnetica', 'flair', 'dwi', 't1', 't2'],
  tc: ['tomografia computarizada', 'scanner'],
  da: ['dopamina', 'dopaminergica'],
  ach: ['acetilcolina', 'colinergica'],
  '5ht': ['serotonina', 'serotoninergica'],
  pa: ['potencial de accion', 'despolarizacion', 'hodgkin'],
  gaba: ['inhibitorio', 'acido gamma aminobutirico'],
  nms: ['neurona motora superior', 'piramidal', 'corticoespinal'],
  nmi: ['neurona motora inferior', 'asta anterior'],
  gcs: ['glasgow', 'coma', 'conciencia'],
  pic: ['presion intracraneal', 'monro kellie'],
  nsq: ['nucleo supraquiasmatico', 'circadiano'],
  ltp: ['potenciacion a largo plazo', 'plasticidad'],
  ltd: ['depresion a largo plazo', 'plasticidad'],
  stdp: ['plasticidad dependiente del tiempo de disparo', 'hebbiana'],
  hpa: ['hipotalamo hipofisis adrenal', 'cortisol', 'estres'],
  dmn: ['red por defecto'],
};

const STOP_WORDS = new Set([
  'de', 'la', 'el', 'los', 'las', 'en', 'y', 'o', 'a', 'que', 'es', 'un', 'una',
  'por', 'para', 'con', 'del', 'al', 'se', 'su', 'sus', 'como', 'sobre', 'que',
  'cual', 'cuales', 'tiene', 'son', 'me', 'mi', 'quiero', 'explicame', 'muestrame',
  'diferencia', 'entre', 'funcion', 'hace',
]);

export function normalizeText(str: string): string {
  return str
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\s-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function tokenize(str: string, keepStop = false): string[] {
  const norm = normalizeText(str);
  if (!norm) return [];
  const raw = norm.split(' ').filter((t) => t.length >= 2);
  if (keepStop) return raw;
  const filtered = raw.filter((t) => !STOP_WORDS.has(t));
  return filtered.length > 0 ? filtered : raw;
}

export function expandQueryTokens(tokens: string[]): string[] {
  const out = new Set<string>(tokens);
  for (const tok of tokens) {
    const clean = tok.replace(/-/g, '');
    const syns = SYNONYMS[clean];
    if (syns) {
      for (const s of syns) {
        for (const st of normalizeText(s).split(' ')) {
          if (st.length >= 2) out.add(st);
        }
      }
    }
  }
  return Array.from(out);
}

export function levenshtein(a: string, b: string): number {
  if (a === b) return 0;
  if (Math.abs(a.length - b.length) > 2) return 99;
  const m = a.length;
  const n = b.length;
  const prev = new Array<number>(n + 1);
  const curr = new Array<number>(n + 1);
  for (let j = 0; j <= n; j++) prev[j] = j;
  for (let i = 1; i <= m; i++) {
    curr[0] = i;
    for (let j = 1; j <= n; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      curr[j] = Math.min(prev[j] + 1, curr[j - 1] + 1, prev[j - 1] + cost);
    }
    for (let j = 0; j <= n; j++) prev[j] = curr[j];
  }
  return prev[n];
}

interface IndexedDoc {
  doc: SearchDoc;
  normTitle: string;
  normSub: string;
  normBody: string;
  titleTokens: string[];
  tagTokens: string[];
  bodyTokens: Set<string>;
}

export class LocalSearchIndex {
  private entries: IndexedDoc[] = [];

  constructor(docs: SearchDoc[]) {
    this.entries = docs.map((doc) => {
      const normTitle = normalizeText(doc.title);
      const normSub = normalizeText(doc.subtitle);
      const normBody = normalizeText(doc.body);
      const titleTokens = normTitle.split(' ').filter(Boolean);
      const tagTokens = (doc.tags ?? []).flatMap((t) => normalizeText(t).split(' ')).filter(Boolean);
      const bodyTokens = new Set([...normSub.split(' '), ...normBody.split(' ')].filter(Boolean));
      return { doc, normTitle, normSub, normBody, titleTokens, tagTokens, bodyTokens };
    });
  }

  get size(): number {
    return this.entries.length;
  }

  search(query: string, limit = 20, category?: SearchDoc['category']): SearchHit[] {
    const normQ = normalizeText(query);
    if (!normQ) return [];
    const baseTokens = tokenize(query);
    const expanded = expandQueryTokens(baseTokens);
    const hits: SearchHit[] = [];

    for (const entry of this.entries) {
      if (category && entry.doc.category !== category) continue;
      let score = 0;

      if (entry.normTitle === normQ) score += 120;
      else if (entry.normTitle.startsWith(normQ)) score += 70;
      else if (entry.normTitle.includes(normQ)) score += 45;
      else if (entry.normSub.includes(normQ)) score += 20;

      let matchedBase = 0;
      for (const tok of expanded) {
        const isBase = baseTokens.includes(tok);
        const weight = isBase ? 1 : 0.48;
        let hitToken = false;

        if (entry.titleTokens.includes(tok)) {
          score += 24 * weight;
          hitToken = true;
        } else if (entry.titleTokens.some((tt) => tt.startsWith(tok))) {
          score += 14 * weight;
          hitToken = true;
        } else if (entry.tagTokens.some((tg) => tg === tok || tg.startsWith(tok))) {
          score += 12 * weight;
          hitToken = true;
        } else if (entry.bodyTokens.has(tok)) {
          score += 6 * weight;
          hitToken = true;
        } else if (tok.length >= 4 && entry.normBody.includes(tok)) {
          score += 3.5 * weight;
          hitToken = true;
        } else if (isBase && tok.length >= 5) {
          // Tolerancia ortográfica en título y etiquetas
          const fuzzy = entry.titleTokens.some((tt) => levenshtein(tt, tok) === 1);
          if (fuzzy) {
            score += 9;
            hitToken = true;
          }
        }
        if (isBase && hitToken) matchedBase++;
      }

      if (baseTokens.length > 1 && matchedBase === baseTokens.length) {
        score += 18;
      }

      if (score >= 4) {
        hits.push({ doc: entry.doc, score });
      }
    }

    hits.sort((a, b) => b.score - a.score || a.doc.title.localeCompare(b.doc.title, 'es'));
    return hits.slice(0, limit);
  }
}
