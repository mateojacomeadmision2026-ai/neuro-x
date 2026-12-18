/**
 * Atlas de neurohistología: 15 preparaciones (5 con imágenes reales/históricas documentadas
 * en `public/images/histology/` y 10 láminas esquemáticas SVG).
 *
 * Política de rigor visual:
 * - Nunca se inventan escalas micrométricas cuando la imagen no incluye calibración certificada.
 * - `imageFile` es relativa a `public/` (usar `assetUrl(slide.imageFile)`).
 */

export type HistologySourceKind = 'documented' | 'schematic';
export type HistologyCategory = 'Neuronas' | 'Glía del SNC' | 'Glía del SNP' | 'Tejido nervioso';

export interface HistologyAnnotation {
  label: string;
  x: number;
  y: number;
  detail: string;
}

export interface HistologySlide {
  id: string;
  name: string;
  category: HistologyCategory;
  sourceKind: HistologySourceKind;
  schematicKey:
    | 'multipolar'
    | 'bipolar'
    | 'pseudounipolar'
    | 'astrocyte'
    | 'oligodendrocyte'
    | 'microglia'
    | 'schwann'
    | 'ependymal'
    | 'purkinje'
    | 'pyramidal'
    | 'ganglion'
    | 'cerebral-cortex'
    | 'cerebellar-cortex'
    | 'spinal-cord'
    | 'hippocampus';
  imageFile?: string;
  author?: string;
  license?: string;
  sourceUrl?: string;
  sourceNote: string;
  scaleNote: string;
  classicStains: string[];
  location: string;
  morphology: string;
  functions: string[];
  keyFeatures: string[];
  clinicalCorrelates: string[];
  annotations: HistologyAnnotation[];
  refIds: string[];
}

const UNCERTIFIED_SCALE = 'Escala no certificada en lámina histórica/esquemática';

export const HISTOLOGY_SLIDES: HistologySlide[] = [
  {
    id: 'neurona-multipolar',
    name: 'Neurona multipolar',
    category: 'Neuronas',
    sourceKind: 'documented',
    schematicKey: 'multipolar',
    imageFile: 'images/histology/neuron-multipolar.webp',
    author: 'BruceBlaus',
    license: 'CC BY 3.0',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Blausen_0657_MultipolarNeuron.png',
    sourceNote:
      'Ilustración anatómica documentada (Wikimedia Commons, Blausen). Representación didáctica rotulada; no corresponde a una micrografía óptica real.',
    scaleNote: UNCERTIFIED_SCALE,
    classicStains: ['Tinción de Nissl (violeta de cresilo)', 'Impregnación argéntica de Golgi', 'Inmunohistoquímica MAP2 / NeuN'],
    location: 'Tipo neuronal más abundante del SNC (motoneuronas del asta anterior, interneuronas, corteza cerebral y ganglios autónomos).',
    morphology:
      'Presenta un soma poligonal o estrellado con núcleo grande eucromático, nucléolo prominente, abundantes cuerpos de Nissl (retículo endoplasmático rugoso), múltiples dendritas ramificadas y un único axón que nace del cono axónico.',
    functions: [
      'Integración convergente de miles de señales sinápticas excitatorias e inhibitorias en su árbol dendrítico y soma',
      'Generación del potencial de acción en el segmento inicial del axón',
      'Conducción ortodrómica hacia terminales sinápticas (telodendrias) distantes',
    ],
    keyFeatures: [
      'Múltiples dendritas y un solo axón (polaridad estructural y funcional)',
      'Cono axónico desprovisto de cuerpos de Nissl',
      'Alta densidad mitocondrial para sostener la bomba Na⁺/K⁺-ATPasa',
    ],
    clinicalCorrelates: [
      'Degeneración selectiva de motoneuronas multipolares en la esclerosis lateral amiotrófica (ELA)',
      'Cromatólisis central del soma tras lesión axonal periférica',
    ],
    annotations: [
      { label: 'Soma (pericarion)', x: 22, y: 54, detail: 'Aloja el núcleo, aparato de Golgi y cuerpos de Nissl.' },
      { label: 'Cono axónico', x: 30, y: 54, detail: 'Zona de transición rica en canales de Na⁺ dependientes de voltaje.' },
      { label: 'Axón', x: 50, y: 26, detail: 'Prolongación única especializada en conducción de larga distancia.' },
      { label: 'Telodendrias y botones sinápticos', x: 78, y: 40, detail: 'Sitio de liberación regulada de neurotransmisores.' },
    ],
    refIds: ['openstax-12-2', 'openstax-12-3', 'nbk-556151'],
  },
  {
    id: 'neurona-bipolar',
    name: 'Neurona bipolar',
    category: 'Neuronas',
    sourceKind: 'schematic',
    schematicKey: 'bipolar',
    sourceNote: 'Esquema vectorial educativo (SVG) elaborado con fines didácticos de morfología celular.',
    scaleNote: UNCERTIFIED_SCALE,
    classicStains: ['Impregnación de Golgi', 'Inmunofluorescencia específica de retina o epitelio olfatorio'],
    location: 'Órganos de los sentidos especiales: capa nuclear interna de la retina, epitelio olfatorio y ganglios vestibular y espiral (coclear) del VIII par.',
    morphology:
      'Soma fusiforme pequeño con exactamente dos prolongaciones principales emergiendo de polos opuestos: una dendrita receptora y un axón eferente.',
    functions: [
      'Transmisión fiel y de bajo grado de convergencia en vías sensoriales especiales',
      'En la retina, establecimiento de vías ON y OFF mediante respuestas graduadas',
    ],
    keyFeatures: [
      'Perfil simétrico bipolar (1 árbol dendrítico principal + 1 axón)',
      'Distribución anatómica restringida a sistemas sensoriales especiales',
      'Soma ovoide centrado respecto al eje celular',
    ],
    clinicalCorrelates: [
      'Lesión del ganglio espiral o neuronas bipolares cocleares en hipoacusia neurosensorial',
      'Disfunción de neuronas receptoras olfatorias bipolares en anosmias posvirales',
    ],
    annotations: [
      { label: 'Polo dendrítico', x: 20, y: 50, detail: 'Recibe señales de fotorreceptores, células ciliadas o estímulos odorantes.' },
      { label: 'Soma fusiforme', x: 50, y: 50, detail: 'Cuerpo celular elongado con núcleo oval central.' },
      { label: 'Axón eferente', x: 80, y: 50, detail: 'Proyecta hacia células ganglionares o núcleos sensoriales centrales.' },
    ],
    refIds: ['openstax-12-2', 'nbk-470353'],
  },
  {
    id: 'neurona-seudounipolar',
    name: 'Neurona seudounipolar',
    category: 'Neuronas',
    sourceKind: 'schematic',
    schematicKey: 'pseudounipolar',
    sourceNote: 'Esquema vectorial educativo (SVG) que ilustra la bifurcación en T característica.',
    scaleNote: UNCERTIFIED_SCALE,
    classicStains: ['Hematoxilina-eosina (en ganglio de raíz dorsal)', 'Impregnación argéntica (Cajal/Golgi)'],
    location: 'Ganglios de la raíz dorsal (espinales) y ganglios sensitivos de la mayoría de los nervios craneales (p. ej., ganglio trigeminal de Gasser).',
    morphology:
      'Soma globoso y redondeado rodeado por células satélite, del cual emerge una única prolongación corta que se bifurca en forma de «T» en una rama periférica (hacia receptores) y una rama central (hacia la médula o el tronco encefálico).',
    functions: [
      'Conducción sensitiva somática (tacto, propiocepción, vibración, dolor y temperatura) sin necesidad de atravesar el soma',
      'Soporte metabólico y trófico continuo de axones que pueden superar un metro de longitud',
    ],
    keyFeatures: [
      'Ausencia de dendritas verdaderas emergiendo del soma',
      'Bifurcación en T: ambas ramas poseen estructura axonal mielinizada o amielínica',
      'Corona de células satélite gliales alrededor del pericarion',
    ],
    clinicalCorrelates: [
      'Ganglionopatías sensitivas (p. ej., paraneoplásicas o por neurotoxicidad) con ataxia sensitiva asimétrica',
      'Latencia del virus varicela-zóster en el soma de neuronas seudounipolares (reactivación como herpes zóster dermatómico)',
    ],
    annotations: [
      { label: 'Soma globoso', x: 50, y: 26, detail: 'Cuerpo redondeado excéntrico respecto a la vía de conducción principal.' },
      { label: 'Bifurcación en T', x: 50, y: 60, detail: 'Punto donde el potencial de acción pasa directo de la rama periférica a la central.' },
      { label: 'Rama periférica', x: 20, y: 74, detail: 'Se origina en terminaciones sensitivas cutáneas, musculares o articulares.' },
      { label: 'Rama central', x: 80, y: 74, detail: 'Ingresa al SNC por la raíz dorsal medular.' },
    ],
    refIds: ['openstax-12-2', 'openstax-13-4', 'nbk-544267'],
  },
  {
    id: 'astrocito',
    name: 'Astrocito',
    category: 'Glía del SNC',
    sourceKind: 'documented',
    schematicKey: 'astrocyte',
    imageFile: 'images/histology/astrocyte-fluor.webp',
    author: 'KercikuL',
    license: 'CC BY-SA 4.0',
    sourceUrl:
      'https://commons.wikimedia.org/wiki/File:Neuronal_differentiation_of_human_astrocytes_through_induced_NGN2_expression_(in_vitro).png',
    sourceNote:
      'Micrografía de inmunofluorescencia documentada (Wikimedia Commons, cultivo in vitro de astrocitos humanos). Paneles rotulados con DAPI (azul, núcleos), GFAP (rojo, filamentos astrocitarios) y MAP2 (verde, diferenciación neuronal inducida por NGN2).',
    scaleNote: UNCERTIFIED_SCALE,
    classicStains: ['Inmunofluorescencia anti-GFAP', 'Sublimado de oro de Cajal', 'S100β / ALDH1L1'],
    location: 'Distribuido por todo el SNC: astrocitos protoplasmáticos (sustancia gris) y fibrosos (sustancia blanca).',
    morphology:
      'Célula glial de aspecto estrellado con núcleo oval claro y numerosas prolongaciones radiadas ricas en proteína ácida fibrilar glial (GFAP), cuyos pies terminales envuelven capilares sanguíneos y hendiduras sinápticas.',
    functions: [
      'Inducción y mantenimiento de la barrera hematoencefálica (BHE) junto al endotelio y pericitos',
      'Regulación de la homeostasis iónica extracelular (amortiguación espacial de K⁺)',
      'Recaptación y reciclaje metabólico de neurotransmisores como el glutamato (ciclo glutamato-glutamina)',
      'Soporte energético neuronal y respuesta cicatricial (astrogliosis reactiva) ante daño tisular',
    ],
    keyFeatures: [
      'Expresión característica de filamentos intermedios GFAP (rojo en la imagen superior)',
      'Pies perivasculares que forman la membrana limitante glial',
      'Participación en la «sinapsis tripartita» y acoplamiento mediante uniones en hendidura',
    ],
    clinicalCorrelates: [
      'Astrogliosis reactiva y cicatriz glial tras isquemia, trauma o desmielinización',
      'Disfunción de la recaptación de glutamato asociada a excitotoxicidad en el ACV',
      'Origen celular de neoplasias gliales astrocíticas',
    ],
    annotations: [
      { label: 'Señal GFAP (rojo)', x: 22, y: 36, detail: 'Citoesqueleto de filamentos intermedios característico de los astrocitos.' },
      { label: 'Núcleos DAPI (azul)', x: 50, y: 66, detail: 'Marcaje fluorescente de ADN nuclear presente en todas las células del campo.' },
      { label: 'Señal MAP2 (verde)', x: 78, y: 78, detail: 'Marcador dendrítico/neuronal observado en la diferenciación experimental in vitro.' },
    ],
    refIds: ['openstax-12-2', 'nbk-539894', 'openstax-13-2'],
  },
  {
    id: 'oligodendrocito',
    name: 'Oligodendrocito',
    category: 'Glía del SNC',
    sourceKind: 'schematic',
    schematicKey: 'oligodendrocyte',
    sourceNote: 'Esquema vectorial educativo (SVG) de mielinización multiaxonal en el SNC.',
    scaleNote: UNCERTIFIED_SCALE,
    classicStains: ['Luxol fast blue (para vainas de mielina)', 'Inmunohistoquímica OLIG2 / MBP', 'Carbonato de plata de Río-Hortega'],
    location: 'Exclusivo del SNC, predominantemente alineado en hileras interfasciculares en la sustancia blanca y como célula satélite perineuronal en la sustancia gris.',
    morphology:
      'Célula pequeña con núcleo redondo y denso en cromatina (en cortes en parafina de rutina suele mostrar un halo citoplasmático claro por artefacto de fijación) y escasas prolongaciones que se enrollan en espiral alrededor de segmentos axonales.',
    functions: [
      'Síntesis y mantenimiento de las vainas de mielina en el SNC',
      'Mielinización simultánea de múltiples internodos pertenecientes a varios axones distintos',
      'Incremento de la velocidad de conducción mediante propagación saltatoria entre nodos de Ranvier',
      'Soporte metabólico axonal a través de transportadores de lactato',
    ],
    keyFeatures: [
      'Un solo oligodendrocito mieliniza decenas de segmentos axonales (diferencia clave frente a la célula de Schwann)',
      'Aislamiento eléctrico discontinuo interrumpido por nodos de Ranvier',
      'Mielina del SNC inhibe parcialmente la regeneración axonal tras lesión grave',
    ],
    clinicalCorrelates: [
      'Lesión inflamatoria inmunomediada de mielina y oligodendrocitos en la esclerosis múltiple',
      'Leucodistrofias hereditarias por defectos en la formación o mantenimiento de la mielina',
    ],
    annotations: [
      { label: 'Soma oligodendrocítico', x: 50, y: 24, detail: 'Núcleo pequeño, esférico e hipercromático.' },
      { label: 'Vainas de mielina (internodos)', x: 30, y: 62, detail: 'Láminas concéntricas ricas en lípidos que reducen la capacitancia de membrana.' },
      { label: 'Nodo de Ranvier', x: 58, y: 62, detail: 'Segmento desnudo donde se concentran canales de Na⁺ para conducción saltatoria.' },
    ],
    refIds: ['openstax-12-2', 'nbk-546639', 'nbk-499849'],
  },
  {
    id: 'microglia',
    name: 'Microglía',
    category: 'Glía del SNC',
    sourceKind: 'schematic',
    schematicKey: 'microglia',
    sourceNote: 'Esquema vectorial educativo (SVG) comparando estados morfológicos vigilante y activado.',
    scaleNote: UNCERTIFIED_SCALE,
    classicStains: ['Inmunohistoquímica IBA1 / CD68 / TMEM119', 'Carbonato de plata de Río-Hortega'],
    location: 'Distribuida uniformemente por toda la sustancia gris y blanca del SNC (constituye aproximadamente el 5–15 % de las células gliales).',
    morphology:
      'La célula glial más pequeña del SNC, de origen mesodérmico (saco vitelino), no neuroectodérmico. En estado vigilante presenta soma pequeño alargado y finas prolongaciones ramificadas; al activarse retrae sus ramas y adopta morfología ameboide.',
    functions: [
      'Macrófago residente del SNC encargado de la vigilancia inmunitaria continua',
      'Fagocitosis de restos celulares, mielina dañada y microorganismos',
      'Poda sináptica durante el neurodesarrollo y remodelación de circuitos',
      'Secreción moduladora de citocinas, quimiocinas y factores tróficos',
    ],
    keyFeatures: [
      'Única célula glial principal derivada del mesodermo (linaje mieloide embrionario)',
      'Alta plasticidad morfológica (ramificada ↔ ameboide)',
      'Núcleo elongado e intensamente basófilo en cortes de rutina',
    ],
    clinicalCorrelates: [
      'Activación microglial sostenida (neuroinflamación) en enfermedad de Alzheimer, Parkinson y esclerosis múltiple',
      'Respuesta fagocítica precoz tras ACV isquémico o infección meningoencefálica',
    ],
    annotations: [
      { label: 'Forma ramificada (vigilante)', x: 30, y: 50, detail: 'Explora constantemente el microambiente sináptico.' },
      { label: 'Forma ameboide (activada)', x: 72, y: 50, detail: 'Aumenta su capacidad migratoria y fagocítica ante lesión tisular.' },
    ],
    refIds: ['openstax-12-2', 'nbk-499922', 'nbk-499849'],
  },
  {
    id: 'celula-schwann',
    name: 'Célula de Schwann',
    category: 'Glía del SNP',
    sourceKind: 'schematic',
    schematicKey: 'schwann',
    sourceNote: 'Esquema vectorial educativo (SVG) de un segmento internodal periférico.',
    scaleNote: UNCERTIFIED_SCALE,
    classicStains: ['Tetróxido de osmio (lípidos de mielina)', 'Hematoxilina-eosina (nervio periférico)', 'Inmunohistoquímica S100'],
    location: 'Exclusiva del sistema nervioso periférico (nervios espinales y pares craneales III a XII).',
    morphology:
      'Derivada de la cresta neural. En fibras mielinizadas, una única célula de Schwann envuelve un único segmento internodal de un solo axón, desplazando su núcleo aplanado hacia la periferia (neurilema) y rodeándose de lámina basal.',
    functions: [
      'Formación de mielina periférica para conducción saltatoria rápida (1 célula = 1 internodo)',
      'Envoltura sin mielina (haces de Remak) de múltiples axones delgados amielínicos (fibras C)',
      'Guía de la regeneración axonal periférica tras degeneración walleriana (bandas de Büngner)',
    ],
    keyFeatures: [
      'Relación 1:1 con cada internodo en axones mielinizados',
      'Presencia de lámina basal externa, esencial para la regeneración nerviosa',
      'Los nervios I y II están mielinizados por oligodendrocitos (extensiones del SNC), no por células de Schwann',
    ],
    clinicalCorrelates: [
      'Desmielinización inflamatoria aguda del SNP en el síndrome de Guillain-Barré',
      'Desmielinización focal y compresiva en neuropatías por atrapamiento (túnel carpiano) y diabética',
      'Schwannoma vestibular (tumor benigno de células de Schwann en el VIII par)',
    ],
    annotations: [
      { label: 'Núcleo periférico (neurilema)', x: 50, y: 28, detail: 'Desplazado al borde externo de la vaina compactada.' },
      { label: 'Vaina de mielina', x: 50, y: 46, detail: 'Capas enrolladas de membrana plasmática de la célula de Schwann.' },
      { label: 'Axón periférico', x: 50, y: 60, detail: 'Rodeado por un único internodo por cada célula de Schwann.' },
      { label: 'Lámina basal', x: 78, y: 74, detail: 'Andamiaje extracelular clave durante la reparación axonal.' },
    ],
    refIds: ['openstax-12-2', 'openstax-13-4', 'nbk-542220'],
  },
  {
    id: 'celula-ependimaria',
    name: 'Célula ependimaria',
    category: 'Glía del SNC',
    sourceKind: 'schematic',
    schematicKey: 'ependymal',
    sourceNote: 'Esquema vectorial educativo (SVG) del epitelio cuboide-cilíndrico ventricular.',
    scaleNote: UNCERTIFIED_SCALE,
    classicStains: ['Hematoxilina-eosina', 'Inmunohistoquímica vimentina / S100 / FOXJ1'],
    location: 'Reviste los ventrículos cerebrales (laterales, tercero y cuarto), el acueducto cerebral y el conducto central (ependimario) de la médula espinal.',
    morphology:
      'Células cuboideas o cilíndricas bajas dispuestas en una monocapa de aspecto epitelial con cilios móviles y microvellosidades en su superficie apical. A diferencia de los epitelios típicos, carecen de lámina basal continua en la mayor parte de la pared ventricular.',
    functions: [
      'Recubrimiento continuo de las cavidades que contienen líquido cefalorraquídeo',
      'Movimiento coordinado de los cilios para favorecer la circulación local del LCR',
      'En los plexos coroideos (epitelio coroideo especializado con uniones estrechas), secreción activa del LCR',
    ],
    keyFeatures: [
      'Monocapa polarizada con cilios apicales hacia la luz ventricular',
      'Uniones estrechas sellantes en el epitelio de los plexos coroideos (barrera sangre-LCR)',
      'Intercambio regulado entre LCR y líquido intersticial en el epéndimo ventricular',
    ],
    clinicalCorrelates: [
      'Alteración del epéndimo periventricular y edema transependimario en la hidrocefalia',
      'Ependimoma (neoplasia originada en células ependimarias, frecuente en fosa posterior y médula)',
    ],
    annotations: [
      { label: 'Cilios y microvellosidades apicales', x: 50, y: 26, detail: 'Orientados hacia la luz ventricular para propulsar y sensar el LCR.' },
      { label: 'Monocapa ependimaria', x: 50, y: 50, detail: 'Células cuboideas unidas lateralmente formando el revestimiento ventricular.' },
      { label: 'Neuropilo subependimario', x: 50, y: 78, detail: 'Contacto directo basal con prolongaciones gliales y parénquima.' },
    ],
    refIds: ['openstax-12-2', 'openstax-13-3', 'nbk-560875'],
  },
  {
    id: 'celula-purkinje',
    name: 'Célula de Purkinje',
    category: 'Neuronas',
    sourceKind: 'documented',
    schematicKey: 'purkinje',
    imageFile: 'images/histology/purkinje-cajal.webp',
    author: 'Santiago Ramón y Cajal (dominio público, Museo Cajal vía Wikimedia Commons)',
    license: 'Public domain',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:PurkinjeCell.jpg',
    sourceNote:
      'Dibujo histórico clásico en dominio público de Santiago Ramón y Cajal (corteza cerebelosa; A: célula de Purkinje, B: célula granular, impregnación de Golgi).',
    scaleNote: UNCERTIFIED_SCALE,
    classicStains: ['Impregnación argéntica de Golgi', 'Inmunohistoquímica anti-calbindina', 'Hematoxilina-eosina (en capa intermedia)'],
    location: 'Capa de células de Purkinje (capa media en monocapa) de la corteza cerebelosa.',
    morphology:
      'Una de las neuronas más grandes y distintivas del SNC: soma piriforme («en botella») del que surge un árbol dendrítico extraordinariamente ramificado y aplanado en un único plano (como un abanico), perpendicular al eje largo de la folia cerebelosa.',
    functions: [
      'Constituye la única vía de salida (eferencia) de toda la corteza cerebelosa',
      'Proyecta señales inhibitorias (GABAérgicas) hacia los núcleos cerebelosos profundos y vestibulares',
      'Integra entradas de cientos de miles de fibras paralelas y de una única fibra trepadora',
    ],
    keyFeatures: [
      'Árbol dendrítico en abanico estrictamente planar orientado hacia la piamadre',
      'Soma piriforme (marcado «A» en la lámina de Cajal) dispuesto en una sola fila',
      'Neurotransmisor principal: GABA (efecto inhibidor neto sobre núcleos profundos)',
    ],
    clinicalCorrelates: [
      'Alta vulnerabilidad a hipoxia-isquemia global, toxicidad alcohólica crónica y ciertos tóxicos',
      'Ataxia cerebelosa degenerativa o paraneoplásica por pérdida de células de Purkinje',
    ],
    annotations: [
      { label: 'Árbol dendrítico en abanico', x: 52, y: 34, detail: 'Se extiende por la capa molecular recibiendo múltiples sinapsis de fibras paralelas.' },
      { label: 'Soma piriforme (A)', x: 42, y: 55, detail: 'Cuerpo neuronal voluminoso en forma de pera en la capa de Purkinje.' },
      { label: 'Célula granular (B)', x: 68, y: 72, detail: 'Interneurona excitatoria diminuta cuyo axón asciende y se bifurca en fibras paralelas.' },
    ],
    refIds: ['openstax-12-2', 'openstax-13-2', 'nbk-539894'],
  },
  {
    id: 'neurona-piramidal',
    name: 'Neurona piramidal',
    category: 'Neuronas',
    sourceKind: 'schematic',
    schematicKey: 'pyramidal',
    sourceNote:
      'Esquema vectorial educativo (SVG) de una neurona piramidal cortical. Puede contrastarse con las láminas históricas de Cajal en la preparación «Corteza cerebral».',
    scaleNote: UNCERTIFIED_SCALE,
    classicStains: ['Impregnación de Golgi', 'Tinción de Nissl', 'Inmunohistoquímica anti-neurofilamentos (SMI-32)'],
    location: 'Predominantemente en las capas II, III y V de la neocorteza cerebral (especialmente gigantes de Betz en la capa V motora), así como en el hipocampo (CA1–CA3) y la amígdala.',
    morphology:
      'Soma triangular o cónico con el vértice orientado hacia la superficie pial. Posee una dendrita apical larga y ascendente, múltiples dendritas basales horizontales, miles de espinas dendríticas y un axón descendente desde la base que emite colaterales recurrentes.',
    functions: [
      'Principal neurona excitatoria (glutamatérgica) de proyección de la corteza cerebral',
      'Generación de salidas corticoespinales, corticobulbares, corticotalámicas y corticocorticales',
      'Generación predominante de los dipolos sinápticos sincrónicos registrados en el EEG de superficie',
    ],
    keyFeatures: [
      'Orientación radial en empalizada perpendicular a la piamadre',
      'Abundantes espinas dendríticas (sitio clave de plasticidad sináptica)',
      'Las capas II/III emiten proyecciones de asociación/comisurales; la capa V proyecta a estructuras subcorticales',
    ],
    clinicalCorrelates: [
      'Descargas síncronas anómalas de poblaciones piramidales en la epilepsia',
      'Degeneración de neuronas piramidales de Betz en la ELA y pérdida en la enfermedad de Alzheimer',
    ],
    annotations: [
      { label: 'Penacho dendrítico apical', x: 50, y: 20, detail: 'Alcanza la capa molecular (I) integrando señales de retroalimentación.' },
      { label: 'Dendrita apical', x: 50, y: 40, detail: 'Tallo ascendente cubierto de espinas dendríticas.' },
      { label: 'Soma piramidal y dendritas basales', x: 50, y: 64, detail: 'Cuerpo triangular con prolongaciones horizontales.' },
      { label: 'Axón descendente', x: 50, y: 86, detail: 'Ingresa en la sustancia blanca subcortical hacia su diana.' },
    ],
    refIds: ['nbk-537247', 'nbk-563295', 'nbk-539894'],
  },
  {
    id: 'ganglio-periferico',
    name: 'Ganglio periférico (raíz dorsal)',
    category: 'Tejido nervioso',
    sourceKind: 'schematic',
    schematicKey: 'ganglion',
    sourceNote: 'Esquema vectorial educativo (SVG) de un corte de ganglio sensitivo espinal.',
    scaleNote: UNCERTIFIED_SCALE,
    classicStains: ['Hematoxilina-eosina', 'Tricrómico de Masson', 'Tinción de Nissl'],
    location: 'En la raíz dorsal de cada nervio espinal, habitualmente dentro o cerca del foramen intervertebral.',
    morphology:
      'Conjunto encapsulado por tejido conectivo denso que agrupa somas voluminosos y esféricos de neuronas seudounipolares (con núcleos centrales y nucléolo evidente), rodeados de forma completa por una corona ordenada de células satélite y separados por haces de fibras nerviosas mielinizadas.',
    functions: [
      'Alojar los cuerpos celulares de las neuronas sensitivas primarias (primera neurona de la vía aferente)',
      'Proveer soporte metabólico e iónico local mediante las células satélite gliales',
      'Carece de sinapsis internas (a diferencia de los ganglios autónomos)',
    ],
    keyFeatures: [
      'Somas grandes, redondos y de tamaño variable con núcleo central («ojo de búho»)',
      'Anillo continuo y regular de células satélite alrededor de cada soma',
      'Ausencia de sinapsis y de dendritas dentro del ganglio (clave frente al ganglio autónomo)',
    ],
    clinicalCorrelates: [
      'Compresión radicular o ganglionar en hernias discales y estenosis foraminal',
      'Afectación en neuropatías sensitivas puras y neuralgia posherpética',
    ],
    annotations: [
      { label: 'Cápsula conectiva', x: 50, y: 12, detail: 'Continúa con el epineuro del nervio espinal.' },
      { label: 'Soma sensitivo grande', x: 38, y: 48, detail: 'Neurona seudounipolar con núcleo central y nucléolo nítido.' },
      { label: 'Células satélite', x: 46, y: 58, detail: 'Glía periférica envolvente que regula el microambiente neuronal.' },
      { label: 'Haces de fibras nerviosas', x: 72, y: 56, detail: 'Axones aferentes que atraviesan el ganglio sin hacer sinapsis.' },
    ],
    refIds: ['openstax-12-2', 'openstax-13-4', 'nbk-544267'],
  },
  {
    id: 'corteza-cerebral',
    name: 'Corteza cerebral (neocorteza)',
    category: 'Tejido nervioso',
    sourceKind: 'documented',
    schematicKey: 'cerebral-cortex',
    imageFile: 'images/histology/cortex-cajal.webp',
    author: 'Santiago Ramón y Cajal (obra original); User:Looie496 (archivo)',
    license: 'Public domain',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Cajal_cortex_drawings.png',
    sourceNote:
      'Lámina histórica en dominio público de Santiago Ramón y Cajal comparando la citoarquitectura de la corteza visual (Nissl, izquierda), corteza motora (Nissl, centro) y corteza motora (Golgi, derecha).',
    scaleNote: UNCERTIFIED_SCALE,
    classicStains: ['Tinción de Nissl (somas y citoarquitectura)', 'Impregnación de Golgi (árboles dendríticos)', 'Weigert (mieloarquitectura)'],
    location: 'Manto externo de sustancia gris que recubre los hemisferios cerebrales (neocorteza de 6 capas en ~90 % de la superficie).',
    morphology:
      'Organizada en seis capas horizontales (I molecular, II granular externa, III piramidal externa, IV granular interna, V piramidal interna y VI multiforme) y columnas verticales funcionales. Su grosor relativo varía según la especialización regional (corteza granular en áreas sensitivas; agranular con grandes piramidales en la motora).',
    functions: [
      'Capa IV: principal receptora de aferencias talámicas específicas',
      'Capas II y III: conexiones corticocorticales de asociación y comisurales',
      'Capa V: proyección motora y subcortical (tronco, médula, estriado); capa VI: retroalimentación corticotalámica',
    ],
    keyFeatures: [
      'Compárese la densidad de capa IV en corteza visual (izquierda) frente a las grandes piramidales de capa V en corteza motora (centro)',
      'La tinción de Golgi (derecha) impregna solo un pequeño porcentaje de neuronas, revelando su morfología completa',
      'Organización base de los mapas citoarquitectónicos clásicos (p. ej., Brodmann)',
    ],
    clinicalCorrelates: [
      'Atrofia laminar cortical en enfermedades neurodegenerativas y trastornos neurocognitivos',
      'Displasias corticales focales (alteración de la laminación) como causa de epilepsia farmacorresistente',
    ],
    annotations: [
      { label: 'Capas superficiales (I–III)', x: 20, y: 20, detail: 'Integración horizontal y conexiones corticocorticales.' },
      { label: 'Corteza visual (Nissl)', x: 20, y: 58, detail: 'Alta densidad de neuronas granulares receptoras en la capa IV.' },
      { label: 'Corteza motora (Nissl)', x: 47, y: 68, detail: 'Capa IV reducida y voluminosas células piramidales en la capa V.' },
      { label: 'Corteza motora (Golgi)', x: 78, y: 48, detail: 'Impregnación selectiva que muestra dendritas apicales y ramificaciones.' },
    ],
    refIds: ['nbk-537247', 'nbk-538496', 'openstax-13-2'],
  },
  {
    id: 'corteza-cerebelosa',
    name: 'Corteza cerebelosa',
    category: 'Tejido nervioso',
    sourceKind: 'schematic',
    schematicKey: 'cerebellar-cortex',
    sourceNote: 'Esquema vectorial educativo (SVG) de la organización trilaminar uniforme de una folia cerebelosa.',
    scaleNote: UNCERTIFIED_SCALE,
    classicStains: ['Hematoxilina-eosina', 'Impregnación de Golgi', 'Tinción de Nissl'],
    location: 'Superficie plegada en folias de los hemisferios y el vermis del cerebelo, por encima de la sustancia blanca arborizada («árbol de la vida»).',
    morphology:
      'A diferencia de la neocorteza, presenta una arquitectura notablemente uniforme de tres capas: externa (molecular, escasos somas y abundantes dendritas/axones), media (monocapa de grandes células de Purkinje) e interna (granular, densamente poblada de pequeños somas basófilos).',
    functions: [
      'Cómputo comparativo en tiempo real entre el plan motor cortical y la retroalimentación propioceptiva/vestibular',
      'Ajuste de precisión, temporalidad, equilibrio y aprendizaje motor',
      'Aferencias: fibras musgosas (a células granulares) y fibras trepadoras (desde la oliva inferior a Purkinje)',
    ],
    keyFeatures: [
      'Exactamente 3 capas: molecular, Purkinje y granular',
      'La capa granular concentra la mayoría de las neuronas del encéfalo humano',
      'Única eferencia cortical: axones GABAérgicos de las células de Purkinje',
    ],
    clinicalCorrelates: [
      'Síndrome cerebeloso: ataxia de la marcha, dismetría, disdiadococinesia, temblor de intención y disartria escandida',
      'Degeneración cortical cerebelosa en alcoholismo crónico, déficits nutricionales (tiamina) o síndromes paraneoplásicos',
    ],
    annotations: [
      { label: 'Capa molecular (externa)', x: 50, y: 20, detail: 'Rica en fibras paralelas, árboles dendríticos de Purkinje e interneuronas inhibitorias.' },
      { label: 'Capa de Purkinje (media)', x: 50, y: 44, detail: 'Fila única de somas piriformes; única salida cortical.' },
      { label: 'Capa granular (interna)', x: 50, y: 68, detail: 'Altísima densidad de neuronas granulares excitatorias y glomérulos cerebelosos.' },
      { label: 'Sustancia blanca medular', x: 50, y: 88, detail: 'Contiene axones aferentes y eferentes de la folia.' },
    ],
    refIds: ['openstax-13-2', 'openstax-12-2', 'ninds-brain'],
  },
  {
    id: 'medula-espinal',
    name: 'Médula espinal (corte transversal)',
    category: 'Tejido nervioso',
    sourceKind: 'schematic',
    schematicKey: 'spinal-cord',
    sourceNote: 'Esquema vectorial educativo (SVG) de la sección transversal medular.',
    scaleNote: UNCERTIFIED_SCALE,
    classicStains: ['Luxol fast blue + cresil violeta (Klüver-Barrera)', 'Weigert', 'Hematoxilina-eosina'],
    location: 'Conducto vertebral desde el foramen magno hasta aproximadamente el nivel L1–L2 en el adulto (cono medular).',
    morphology:
      'Disposición inversa a la del cerebro: sustancia blanca periférica organizada en cordones (posterior, lateral y anterior) y sustancia gris central en forma de «H» o mariposa (astas posteriores sensitivas, astas anteriores motoras y, entre T1 y L2, astas laterales simpáticas), centrada por el conducto ependimario.',
    functions: [
      'Asta posterior: procesamiento y relevo de información aferente (dolor, temperatura, tacto)',
      'Asta anterior: aloja motoneuronas inferiores (α y γ) que inervan el músculo esquelético',
      'Cordones blancos: conducción de tractos ascendentes (cordones posteriores, espinotalámico) y descendentes (corticoespinal)',
    ],
    keyFeatures: [
      'Sustancia gris central (somas) rodeada de sustancia blanca periférica (tractos mielinizados)',
      'Asta lateral simpática presente específicamente en segmentos toracolumbares (T1–L2)',
      'Conducto central revestido por células ependimarias en la comisura gris',
    ],
    clinicalCorrelates: [
      'Síndrome de Brown-Séquard (hemisección): déficit motor/propioceptivo ipsilateral y termoalgésico contralateral',
      'Afectación selectiva del asta anterior en ELA y poliomielitis',
      'Degeneración de cordones posteriores y laterales en mielopatía carencial (vitamina B₁₂)',
    ],
    annotations: [
      { label: 'Cordones posteriores', x: 50, y: 20, detail: 'Fascículos grácil y cuneiforme: propiocepción, vibración y tacto discriminativo.' },
      { label: 'Asta posterior', x: 38, y: 34, detail: 'Recibe aferencias sensitivas de las raíces dorsales.' },
      { label: 'Cordón lateral', x: 20, y: 50, detail: 'Contiene tracto corticoespinal lateral y vías espinotalámica/espinocerebelosas.' },
      { label: 'Asta anterior', x: 38, y: 66, detail: 'Somas multipolares de motoneuronas inferiores hacia la raíz ventral.' },
      { label: 'Conducto central', x: 50, y: 50, detail: 'Revestido por epéndimo en el centro de la comisura gris.' },
    ],
    refIds: ['nbk-544267', 'nbk-560721', 'openstax-13-2'],
  },
  {
    id: 'hipocampo-cajal',
    name: 'Formación hipocampal (Cajal)',
    category: 'Tejido nervioso',
    sourceKind: 'documented',
    schematicKey: 'hippocampus',
    imageFile: 'images/histology/hippocampus-cajal.webp',
    author: 'Santiago Ramón y Cajal (dominio público, vía Wikimedia Commons)',
    license: 'Public domain',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:CajalHippocampus.jpeg',
    sourceNote:
      'Dibujo histórico en dominio público de Santiago Ramón y Cajal que ilustra el circuito trisináptico del hipocampo y la dirección del flujo nervioso (flechas originales).',
    scaleNote: UNCERTIFIED_SCALE,
    classicStains: ['Impregnación argéntica de Golgi', 'Tinción de Nissl', 'Tinciones argénticas para ovillos neurofibrilares'],
    location: 'Lóbulo temporal medial (alocorteza / arquicorteza de 3 capas principales), formado por giro dentado, asta de Ammón (CA1–CA3) y subículo.',
    morphology:
      'Arquitectura trilaminar (capas molecular, piramidal/granular y polimorfa) en dos láminas corticales entrelazadas en forma de «C» (giro dentado y campos CA). Las flechas de Cajal resumen la ley de polarización dinámica a lo largo del circuito trisináptico.',
    functions: [
      'Circuito trisináptico clásico: corteza entorrinal → giro dentado (vía perforante) → CA3 (fibras musgosas) → CA1 (colaterales de Schaffer)',
      'Consolidación de la memoria episódica y representación de mapas cognitivos y espaciales',
      'Modelo experimental fundamental para el estudio de la potenciación a largo plazo (LTP) y la STDP',
    ],
    keyFeatures: [
      'Alocorteza de 3 capas (a diferencia de las 6 capas de la neocorteza)',
      'Las flechas históricas ilustran la propagación direccional de las señales sinápticas',
      'Referente histórico de la doctrina neuronal y de la plasticidad hebbiana',
    ],
    clinicalCorrelates: [
      'Atrofia hipocampal precoz en la enfermedad de Alzheimer (deterioro de la memoria episódica reciente)',
      'Esclerosis hipocampal en epilepsia del lóbulo temporal mesial',
      'Alta susceptibilidad del sector CA1 (sector de Sommer) a la hipoxia-isquemia',
    ],
    annotations: [
      { label: 'Corteza entorrinal y entrada (A)', x: 52, y: 18, detail: 'Origen de la vía perforante hacia la formación hipocampal.' },
      { label: 'Campos piramidales CA', x: 32, y: 58, detail: 'Neuronas piramidales de CA3 y CA1 en disposición arqueada.' },
      { label: 'Giro dentado (D)', x: 54, y: 50, detail: 'Banda de células granulares que recibe la vía perforante.' },
      { label: 'Fimbria / salida (G)', x: 34, y: 26, detail: 'Fibras eferentes que continúan hacia el fórnix.' },
    ],
    refIds: ['pmid-9852584', 'nbk-499922', 'openstax-13-2'],
  },
];
