import type { Neurochemical } from '@/types/domain';

export type PathwayMapKey = NonNullable<Neurochemical['pathwayKey']>;

export interface PathwayMapNode {
  id: string;
  label: string;
  shortLabel: string;
  x: number;
  y: number;
  role: 'origin' | 'relay' | 'target';
  region: string;
}

export interface PathwayMapEdge {
  from: string;
  to: string;
  label: string;
  controlX?: number;
  controlY?: number;
}

export interface NeurochemicalPathwayMap {
  key: PathwayMapKey;
  title: string;
  subtitle: string;
  color: string;
  viewBox: '0 0 420 280';
  nodes: PathwayMapNode[];
  edges: PathwayMapEdge[];
}

/**
 * Catálogo universitario de los 18 neuroquímicos principales del sistema nervioso humano.
 * Las interpretaciones clínicas evitan el reduccionismo «una molécula = una emoción»
 * y la hipótesis simplista del «desequilibrio químico» aislado.
 */
export const NEUROCHEMICALS: Neurochemical[] = [
  {
    id: 'dopamina',
    name: 'Dopamina',
    classification: 'Catecolamina (monoamina)',
    formula: 'C₈H₁₁NO₂',
    structureType: 'small-molecule',
    synthesis:
      'Se sintetiza en el citosol a partir de L-tirosina, que se hidroxila a L-DOPA mediante la tirosina hidroxilasa (enzima limitante, dependiente de tetrahidrobiopterina, Fe²⁺ y O₂). Luego la descarboxilasa de L-aminoácidos aromáticos (AADC, dependiente de fosfato de piridoxal) convierte L-DOPA en dopamina, que se almacena en vesículas por el transportador VMAT2.',
    receptors: [
      {
        name: 'D₁ y D₅ (familia tipo D₁)',
        type: 'Metabotrópico',
        effect:
          'Acoplados a Gs/Golf; activan la adenilil ciclasa, elevan el AMPc y la PKA, y facilitan la vía directa estriatal y la plasticidad sináptica.',
      },
      {
        name: 'D₂, D₃ y D₄ (familia tipo D₂)',
        type: 'Metabotrópico',
        effect:
          'Acoplados a Gi/o; inhiben la adenilil ciclasa, abren canales de K⁺ y cierran canales de Ca²⁺. Actúan también como autorreceptores presinápticos que frenan síntesis y liberación.',
      },
    ],
    pathways: [
      'Vía nigroestriada (sustancia negra pars compacta → estriado dorsal)',
      'Vía mesolímbica (área tegmental ventral → núcleo accumbens y amígdala)',
      'Vía mesocortical (área tegmental ventral → corteza prefrontal)',
      'Vía tuberoinfundibular (núcleo arcuato hipotalámico → eminencia media e hipófisis anterior)',
    ],
    localization:
      'Sustancia negra pars compacta (A9), área tegmental ventral (A10), núcleo arcuato del hipotálamo (A12), bulbo olfatorio y células amacrinas de la retina; en la periferia participa en regulación vascular renal y gastrointestinal (no cruza la barrera hematoencefálica).',
    functions:
      'Modula la selección e iniciación del movimiento voluntario, el aprendizaje por refuerzo mediante señales fásicas de error de predicción de recompensa, la asignación de saliencia motivacional, la memoria de trabajo y flexibilidad cognitiva prefrontal, y la inhibición tónica de la secreción de prolactina.',
    regulation:
      'Regulada por retroalimentación sobre la tirosina hidroxilasa, activación de autorreceptores D₂ somatodendríticos y terminales, frecuencia de disparo (tónico basal frente a ráfagas fásicas) e interacción con aferencias glutamatérgicas, GABAérgicas, colinérgicas y serotoninérgicas.',
    degradation:
      'Terminación principal por recaptación presináptica vía DAT (SLC6A3) y, en la corteza prefrontal (donde DAT es escaso), mediante degradación extracelular y NET. El catabolismo enzimático depende de la monoaminooxidasa (MAO-A intraneuronal y MAO-B predominantemente glial) y de la catecol-O-metiltransferasa (COMT), generando DOPAC y ácido homovanílico (HVA).',
    clinicalImplications:
      'La degeneración de neuronas dopaminérgicas de la sustancia negra pars compacta es el rasgo central de la enfermedad de Parkinson, originando bradicinesia, rigidez y temblor de reposo. Su bloqueo en la vía tuberoinfundibular induce hiperprolactinemia. En psiquiatría, reducir la dopamina a «la molécula del placer» o explicar trastornos como la esquizofrenia, el TDAH o las adicciones como un simple «exceso o déficit químico global» es científicamente inexacto: intervienen patrones dinámicos de circuitos distribuidos, subtipos de receptores, neurodesarrollo y contexto ambiental.',
    drugs: [
      'Levodopa (con carbidopa o benserazida)',
      'Pramipexol y ropinirol (agonistas D₂/D₃)',
      'Selegilina y rasagilina (inhibidores de MAO-B)',
      'Entacapona (inhibidor periférico de COMT)',
      'Haloperidol, risperidona y aripiprazol (antagonistas/agonistas parciales D₂)',
      'Metilfenidato (inhibidor de DAT/NET)',
    ],
    evidence: 'consolidada',
    refIds: ['nbk-539894', 'nbk-470193', 'openstax-12-3', 'nbk-538496'],
    pathwayKey: 'dopamina',
  },
  {
    id: 'serotonina',
    name: 'Serotonina (5-HT)',
    classification: 'Indolamina (monoamina)',
    formula: 'C₁₀H₁₂N₂O',
    structureType: 'small-molecule',
    synthesis:
      'Deriva del aminoácido esencial L-triptófano, hidroxilado a 5-hidroxitriptófano (5-HTP) por la triptófano hidroxilasa (TPH2 en el SNC y TPH1 en la periferia; paso limitante). La AADC descarboxila el 5-HTP a 5-hidroxitriptamina (5-HT), que se almacena en vesículas mediante VMAT2.',
    receptors: [
      {
        name: '5-HT₁ (A, B, D, E, F)',
        type: 'Metabotrópico',
        effect:
          'Acoplados a Gi/o; reducen AMPc e inhiben la descarga neuronal. 5-HT₁A actúa como autorreceptor somatodendrítico en el rafe; 5-HT₁B/₁D regulan liberación terminal y tono trigeminovascular.',
      },
      {
        name: '5-HT₂ (A, B, C)',
        type: 'Metabotrópico',
        effect:
          'Acoplados a Gq/11; activan fosfolipasa C (IP₃/DAG) produciendo despolarización y modulación cortical, vascular y plaquetaria.',
      },
      {
        name: '5-HT₃',
        type: 'Ionotrópico',
        effect:
          'Único receptor ionotrópico de la familia; canal catiónico pentamérico permeable a Na⁺/K⁺/Ca²⁺ implicado en excitación rápida y reflejo emético.',
      },
      {
        name: '5-HT₄, 5-HT₆ y 5-HT₇',
        type: 'Metabotrópico',
        effect:
          'Acoplados a Gs; elevan AMPc y modulan motilidad entérica, ritmos circadianos y plasticidad hipocampal.',
      },
    ],
    pathways: [
      'Núcleos del rafe rostrales (dorsal y mediano) → neocorteza, hipocampo, amígdala, estriado y tálamo',
      'Núcleos del rafe caudales (magno, pálido y oscuro) → asta dorsal y ventral de la médula espinal y bulbo',
      'Proyecciones del rafe al núcleo supraquiasmático e hipotálamo',
    ],
    localization:
      'Alrededor del 90 % de la serotonina corporal reside en células enterocromafines del tubo digestivo y plaquetas (compartimento independiente que no cruza la BHE). En el SNC se origina en los núcleos del rafe de la línea media del tronco encefálico, proyectando de forma difusa por todo el neuroeje.',
    functions:
      'Modula el ciclo sueño-vigilia (activa en vigilia, decrece en NREM y casi nula en REM), la inhibición descendente de la nocicepción, la regulación autónoma y térmica, el apetito, la motilidad intestinal, la vasoconstricción y la modulación del tono afectivo y del procesamiento de amenazas.',
    regulation:
      'Depende de la disponibilidad plasmática de triptófano (que compite por el transportador LAT1 en la BHE), la actividad de TPH2 y la retroalimentación inhibitoria de los autorreceptores 5-HT₁A y 5-HT₁B/₁D.',
    degradation:
      'Se inactiva por recaptación de alta afinidad a través del transportador SERT (SLC6A4). La enzima MAO-A y la aldehído deshidrogenasa la oxidan a ácido 5-hidroxiindolacético (5-HIAA), excretado por vía renal.',
    clinicalImplications:
      'Es esencial rechazar el mito del «desequilibrio químico» que atribuye la depresión mayor a una supuesta «falta de serotonina» y la etiqueta reductora de «hormona de la felicidad»: la evidencia clínica y neurobiológica muestra que la depresión es un fenómeno heterogéneo que involucra redes corticolímbicas, neuroplasticidad, estrés crónico, factores genéticos y psicosociales. Aunque los ISRS aumentan la 5-HT sináptica en horas, sus efectos terapéuticos tardan semanas, lo que apunta a adaptaciones receptoriales y plásticas. También es diana clave en migraña, emesis, modulación del dolor y síndrome serotoninérgico (toxicidad potencialmente grave por exceso farmacológico combinado).',
    drugs: [
      'Fluoxetina, sertralina y escitalopram (ISRS)',
      'Venlafaxina y duloxetina (IRSN)',
      'Sumatriptán y zolmitriptán (agonistas 5-HT₁B/₁D en migraña)',
      'Ondansetrón (antagonista 5-HT₃ antiemético)',
      'Buspirona (agonista parcial 5-HT₁A)',
      'Risperidona y olanzapina (antagonistas 5-HT₂A/D₂)',
    ],
    evidence: 'consolidada',
    refIds: ['nbk-539894', 'nbk-560787', 'openstax-12-3', 'nbk-526132'],
    pathwayKey: 'serotonina',
  },
  {
    id: 'noradrenalina',
    name: 'Noradrenalina (norepinefrina)',
    classification: 'Catecolamina (monoamina)',
    formula: 'C₈H₁₁NO₃',
    structureType: 'small-molecule',
    synthesis:
      'Se sintetiza a partir de dopamina una vez transportada al interior de las vesículas sinápticas (vía VMAT2), donde la enzima dopamina β-hidroxilasa (DBH, dependiente de Cu²⁺, ascorbato y O₂) añade un grupo hidroxilo en el carbono β.',
    receptors: [
      {
        name: 'α₁ (A, B, D)',
        type: 'Metabotrópico',
        effect:
          'Acoplados a Gq/11; aumentan Ca²⁺ intracelular, promueven despolarización neuronal, vasoconstricción periférica y midriasis (músculo dilatador del iris).',
      },
      {
        name: 'α₂ (A, B, C)',
        type: 'Metabotrópico',
        effect:
          'Acoplados a Gi/o; autorreceptores presinápticos que frenan la liberación de noradrenalina y reducen el tono simpático central y el dolor espinal.',
      },
      {
        name: 'β₁, β₂ y β₃',
        type: 'Metabotrópico',
        effect:
          'Acoplados a Gs; elevan AMPc. β₁ aumenta frecuencia y contractilidad cardíaca; β₂ produce broncodilatación, vasodilatación muscular y modula consolidación de memoria emocional; β₃ participa en lipólisis y relajación vesical.',
      },
    ],
    pathways: [
      'Haz noradrenérgico dorsal (locus coeruleus → neocorteza, hipocampo, tálamo y amígdala)',
      'Proyecciones cerebelosas y descendentes (locus coeruleus → cerebelo y médula espinal)',
      'Haz tegmental lateral (grupos A1, A2, A5 y A7 → hipotálamo, tronco y asta intermediolateral)',
      'Neuronas posganglionares del sistema nervioso simpático periférico',
    ],
    localization:
      'En el SNC, su principal fuente es el locus coeruleus (grupo A6) en la protuberancia dorsal, junto con núcleos tegmentales laterales bulbopontinos. En la periferia es el neurotransmisor predominante de las fibras simpáticas posganglionares.',
    functions:
      'Optimiza la relación señal-ruido en redes corticales, sostiene la vigilia y la orientación atencional, regula la alternancia entre explotación y exploración conductual, facilita la consolidación de recuerdos con alta carga emocional en la amígdala y el hipocampo, y ejecuta la modulación cardiovascular simpática y la inhibición descendente del dolor.',
    regulation:
      'La actividad del locus coeruleus oscila según el nivel de alerta y recibe aferencias orexinérgicas, del núcleo paragigantocelular (excitadoras) y del núcleo prepositus hypoglossi (inhibidoras); en la terminal se autorregula por receptores α₂.',
    degradation:
      'Recaptación presináptica por el transportador NET (SLC6A2). Metabolismo intracelular por MAO-A y COMT hacia 3-metoxi-4-hidroxifenilglicol (MHPG, principal metabolito central) y ácido vanililmandélico (VMA, periférico).',
    clinicalImplications:
      'No constituye una «molécula del miedo» o «del estrés» en solitario; su efecto depende de la arquitectura de receptores (p. ej., afinidad diferencial α₂ frente a α₁ en la corteza prefrontal según la intensidad del disparo) y de la evaluación cognitiva del contexto. Participa en la fisiopatología de la hipotensión ortostática neurogénica, la abstinencia de opioides, el dolor neuropático, el TDAH y la degeneración precoz del locus coeruleus observada en las enfermedades de Alzheimer y Parkinson.',
    drugs: [
      'Duloxetina y venlafaxina (IRSN)',
      'Atomoxetina y reboxetina (inhibidores de NET)',
      'Clonidina y dexmedetomidina (agonistas α₂)',
      'Propranolol y metoprolol (antagonistas β)',
      'Prazosina (antagonista α₁)',
    ],
    evidence: 'consolidada',
    refIds: ['nbk-539894', 'openstax-15-1', 'openstax-12-3', 'ninds-sleep'],
    pathwayKey: 'noradrenalina',
  },
  {
    id: 'adrenalina',
    name: 'Adrenalina (epinefrina)',
    classification: 'Catecolamina (monoamina y neurohormona)',
    formula: 'C₉H₁₃NO₃',
    structureType: 'small-molecule',
    synthesis:
      'Se forma por N-metilación de la noradrenalina en el citosol mediante la feniletanolamina N-metiltransferasa (PNMT), empleando S-adenosilmetionina como donador de metilos. En la médula suprarrenal, las altas concentraciones locales de cortisol cortical inducen la expresión de PNMT.',
    receptors: [
      {
        name: 'α₁ y α₂ adrenérgicos',
        type: 'Metabotrópico',
        effect:
          'Activados preferentemente a concentraciones moderadas-altas; median vasoconstricción cutánea y esplácnica (α₁) e inhibición presináptica/pancreática (α₂).',
      },
      {
        name: 'β₁ y β₂ adrenérgicos',
        type: 'Metabotrópico',
        effect:
          'A bajas concentraciones predomina la acción β₂ (vasodilatación en músculo esquelético y broncodilatación); β₁ eleva gasto cardíaco y secreción de renina.',
      },
    ],
    pathways: [
      'Grupos adrenérgicos bulbares (C1, C2 y C3) → hipotálamo, núcleo del tracto solitario, locus coeruleus y médula espinal',
      'Eje simpático-adrenomedular (células cromafines suprarrenales → circulación sistémica)',
    ],
    localization:
      'En el SNC es cuantitativamente minoritaria frente a la noradrenalina y se restringe a pequeños grupos neuronales del bulbo raquídeo (C1–C3). En la periferia representa la principal hormona secretada por las células cromafines de la médula suprarrenal (equivalentes a neuronas simpáticas posganglionares).',
    functions:
      'En el tronco encefálico modula el control barorreceptor, la presión arterial y la respuesta autónoma al estrés agudo y la hipoglucemia. En la circulación coordina la movilización metabólica (glucogenólisis hepática y lipólisis), el aumento del gasto cardíaco y la broncodilatación.',
    regulation:
      'La secreción suprarrenal responde a fibras simpáticas preganglionares colinérgicas (nervios esplácnicos) que activan receptores nicotínicos cromafines ante hipotensión, hipoxia, hipoglucemia o demandas agudas.',
    degradation:
      'Aclaramiento rápido por captación neuronal (NET) y extraneuronal, seguido de degradación por COMT y MAO-A a metanefrina y ácido vanililmandélico (VMA).',
    clinicalImplications:
      'Es fármaco de primera línea en anafilaxia y pieza clave en el soporte vital avanzado. Su exceso patológico periférico ocurre en tumores neuroendocrinos como el feocromocitoma (crisis hipertensivas paroxísticas, taquicardia y diaforesis). Dado que prácticamente no atraviesa la barrera hematoencefálica, no debe presentarse como «la hormona que causa emociones extremas» por sí misma; la experiencia subjetiva de excitación o peligro emerge de la interacción entre señales interoceptivas (p. ej., vía aferentes vagales) y valoración cortical.',
    drugs: [
      'Adrenalina exógena (anafilaxia y reanimación)',
      'Propranolol (antagonista β no selectivo)',
      'Labetalol y carvedilol (antagonistas α/β)',
      'Fenoxibenzamina y fentolamina (antagonistas α)',
    ],
    evidence: 'consolidada',
    refIds: ['nbk-539894', 'openstax-15-1', 'openstax-12-3'],
  },
  {
    id: 'glutamato',
    name: 'Glutamato (L-glutamato)',
    classification: 'Aminoácido excitador',
    formula: 'C₅H₉NO₄',
    structureType: 'small-molecule',
    synthesis:
      'El L-glutamato se genera a partir de α-cetoglutarato (ciclo de Krebs) por transaminación y, de modo predominante en terminales sinápticas, por hidrólisis de L-glutamina procedente de astrocitos mediante la glutaminasa mitocondrial (ciclo glutamato-glutamina). Se empaqueta en vesículas por VGLUT1–3.',
    receptors: [
      {
        name: 'AMPA (GluA1–4)',
        type: 'Ionotrópico',
        effect:
          'Canales catiónicos de activación y desensibilización rápidas permeables a Na⁺ y K⁺ (y Ca²⁺ si carecen de subunidad GluA2 editada); median la mayor parte de la transmisión excitadora rápida.',
      },
      {
        name: 'NMDA (GluN1/GluN2A–D)',
        type: 'Ionotrópico',
        effect:
          'Permeables a Ca²⁺, Na⁺ y K⁺. Funcionan como detectores de coincidencia: requieren unión de glutamato, coagonista (glicina o D-serina) y despolarización previa para expulsar el bloqueo de Mg²⁺ del poro.',
      },
      {
        name: 'Kainato (GluK1–5)',
        type: 'Ionotrópico',
        effect:
          'Canales catiónicos de cinética más lenta que modulan la transmisión excitadora y la liberación presináptica de neurotransmisores.',
      },
      {
        name: 'mGluR1–8 (grupos I, II y III)',
        type: 'Metabotrópico',
        effect:
          'Grupo I (mGluR1/5, Gq/11) excitador postsináptico; grupos II (mGluR2/3) y III (mGluR4/6/7/8), acoplados a Gi/o, inhiben la liberación presináptica.',
      },
    ],
    pathways: [
      'Neuronas piramidales de proyección cortico-cortical, corticoespinal, corticoestriada y corticotalámica',
      'Proyecciones talamocorticales y aferencias sensitivas primarias',
      'Circuito trisináptico hipocampal (vía perforante, fibras musgosas y colaterales de Schaffer)',
      'Fibras paralelas y trepadoras del cerebelo',
    ],
    localization:
      'Ubicuo en todo el SNC; constituye el neurotransmisor excitador principal en aproximadamente el 70–80 % de las sinapsis corticales y en la mayoría de las vías largas ascendentes y descendentes.',
    functions:
      'Sustenta el procesamiento sensorial, motor y cognitivo rápido, la integración sináptica en redes corticales y los mecanismos moleculares de plasticidad sináptica (potenciación y depresión a largo plazo) esenciales para el aprendizaje y la memoria.',
    regulation:
      'Regulación estricta de la concentración extracelular (en rango nanomolar-bajo micromolar en reposo) mediante recaptación astrocitaria, autorreceptores presinápticos mGluR grupo II/III y señalización retrógrada por endocannabinoides.',
    degradation:
      'No existe degradación enzimática directa en la hendidura sináptica. Se aclara mediante transportadores de aminoácidos excitadores dependientes de Na⁺, principalmente EAAT1 (GLAST) y EAAT2 (GLT-1) en astrocitos, donde la glutamina sintetasa lo convierte en glutamina inocua para devolverla a la neurona.',
    clinicalImplications:
      'Su acumulación extracelular masiva durante el ictus isquémico, el traumatismo craneoencefálico o el estado epiléptico sobreactiva receptores NMDA y provoca entrada excesiva de Ca²⁺, estrés oxidativo y muerte celular (excitotoxicidad). También participa en la hiperexcitabilidad epileptiforme y se estudia su papel en la esclerosis lateral amiotrófica y en trastornos depresivos refractarios. No es un «neurotransmisor tóxico» per se: su peligro surge al perderse la homeostasis energética y el aclaramiento astrocitario.',
    drugs: [
      'Memantina (antagonista NMDA no competitivo de baja afinidad)',
      'Ketamina y esketamina (antagonistas NMDA)',
      'Riluzol (reduce liberación glutamatérgica en ELA)',
      'Perampanel (antagonista selectivo AMPA)',
      'Topiramato y lamotrigina (modulación indirecta anticonvulsivante)',
    ],
    evidence: 'consolidada',
    refIds: [
      'nbk-539894',
      'openstax-12-3',
      'pmid-9852584',
      'nbk-499997',
      'nbk-556151',
      'nbk-430765',
    ],
  },
  {
    id: 'gaba',
    name: 'GABA (ácido γ-aminobutírico)',
    classification: 'Aminoácido inhibidor',
    formula: 'C₄H₉NO₂',
    structureType: 'small-molecule',
    synthesis:
      'Se sintetiza mediante la descarboxilación irreversible del L-glutamato catalizada por la glutamato descarboxilasa (isoformas GAD65 en terminales y GAD67 en el soma), dependiente de fosfato de piridoxal (vitamina B₆). Se transporta a vesículas por VGAT (VIAAT).',
    receptors: [
      {
        name: 'GABA-A',
        type: 'Ionotrópico',
        effect:
          'Canal pentamérico permeable a Cl⁻ (y en menor medida HCO₃⁻). Produce hiperpolarización o inhibición por derivación (shunting) rápida; posee sitios moduladores alostéricos para benzodiazepinas, barbitúricos, neuroesteroides y anestésicos.',
      },
      {
        name: 'GABA-B',
        type: 'Metabotrópico',
        effect:
          'Heterodímero (GABA-B1/B2) acoplado a Gi/o; abre canales de K⁺ GIRK postsinápticos y bloquea canales de Ca²⁺ presinápticos, mediando inhibición lenta y prolongada.',
      },
    ],
    pathways: [
      'Interneuronas corticales e hipocampales (parvalbúmina, somatostatina y VIP)',
      'Neuronas espinosas medianas del estriado y proyecciones del globo pálido y sustancia negra pars reticulata',
      'Células de Purkinje del cerebelo → núcleos cerebelosos profundos',
      'Núcleo preóptico ventrolateral (VLPO) → núcleos promotores de la vigilia',
      'Núcleo reticular del tálamo',
    ],
    localization:
      'Principal neurotransmisor inhibidor del encéfalo adulto (aproximadamente el 20–30 % de las sinapsis corticales), presente sobre todo en interneuronas locales y en neuronas de proyección específicas (estriado, pálido y cerebelo).',
    functions:
      'Estabiliza el equilibrio excitación-inhibición (E/I), sincroniza oscilaciones neuronales (como el ritmo gamma), delimita campos receptivos mediante inhibición lateral, controla el inicio y mantenimiento del sueño NREM y refina los programas motores en ganglios basales y cerebelo. En fases embrionarias y neonatales tempranas puede ser despolarizante por la elevada concentración intracelular de Cl⁻ (predominio de NKCC1 sobre KCC2).',
    regulation:
      'Modulada por disponibilidad de glutamato y vitamina B₆, expresión diferencial de subunidades GABA-A (sinápticas fásicas frente a extrasinápticas tónicas con subunidad δ), autorreceptores GABA-B y gradientes de Cl⁻ regulados por KCC2.',
    degradation:
      'Recaptación neuronal (GAT-1) y astrocitaria (GAT-3). Se metaboliza en la mitocondria por la GABA transaminasa (GABA-T) a semialdehído succínico y posteriormente a succinato, reingresando al ciclo de Krebs (derivación o shunt del GABA).',
    clinicalImplications:
      'La disfunción de circuitos GABAérgicos se asocia a crisis epilépticas, espasticidad y alteraciones de las oscilaciones corticales. La deficiencia congénita o adquirida grave de vitamina B₆ desencadena crisis refractarias por fallo de la GAD. En la enfermedad de Huntington degeneran de manera precoz las neuronas espinosas medianas GABAérgicas del estriado. No obstante, presentar al GABA como «la molécula de la calma» simplifica en exceso su papel: su acción precisa en microcircuitos determina la temporalidad del procesamiento cerebral, no una sedación uniforme.',
    drugs: [
      'Diazepam, lorazepam y midazolam (moduladores alostéricos positivos GABA-A)',
      'Zolpidem (modulador selectivo de subunidad α₁ de GABA-A)',
      'Fenobarbital y propofol (potenciadores GABA-A)',
      'Baclofeno (agonista GABA-B antiespástico)',
      'Vigabatrina (inhibidor irreversible de GABA-T)',
      'Tiagabina (inhibidor de GAT-1)',
    ],
    evidence: 'consolidada',
    refIds: ['nbk-539894', 'openstax-12-3', 'nbk-430765', 'nbk-559166', 'nbk-526132'],
  },
  {
    id: 'acetilcolina',
    name: 'Acetilcolina (ACh)',
    classification: 'Éster de colina',
    formula: 'C₇H₁₆NO₂⁺',
    structureType: 'small-molecule',
    synthesis:
      'Se sintetiza en el citosol terminal a partir de colina y acetil-CoA (procedente de la mitocondria) mediante la colina acetiltransferasa (ChAT). El paso limitante fisiológico suele ser la recaptación de colina por el transportador de alta afinidad CHT1. Se almacena mediante VAChT.',
    receptors: [
      {
        name: 'Nicotínicos (nAChR)',
        type: 'Ionotrópico',
        effect:
          'Canales pentaméricos permeables a Na⁺, K⁺ y Ca²⁺. Subtipo muscular (NM) en la placa motora (despolarización rápida); subtipos neuronales (NN, p. ej., α₄β₂ y α₇) en ganglios autónomos y SNC.',
      },
      {
        name: 'Muscarínicos M₁, M₃ y M₅',
        type: 'Metabotrópico',
        effect:
          'Acoplados a Gq/11; generalmente excitadores. Median secreción glandular, contracción de músculo liso, miosis y modulación cognitiva cortical/estriatal.',
      },
      {
        name: 'Muscarínicos M₂ y M₄',
        type: 'Metabotrópico',
        effect:
          'Acoplados a Gi/o; inhibidores. M₂ reduce la frecuencia cardíaca en el nodo sinoauricular; M₂/M₄ actúan como autorreceptores centrales.',
      },
    ],
    pathways: [
      'Prosencéfalo basal (núcleo basal de Meynert → neocorteza y amígdala)',
      'Septo medial y banda diagonal de Broca (vía septohipocampal → hipocampo)',
      'Complejo tegmental pedunculopontino y laterodorsal (PPT/LDT → tálamo, tronco y sueño REM)',
      'Interneuronas colinérgicas estriatales y vías motoras somáticas/autónomas periféricas',
    ],
    localization:
      'Primer neurotransmisor identificado históricamente. Actúa en todas las uniones neuromusculares esqueléticas, todas las neuronas preganglionares autónomas (simpáticas y parasimpáticas), casi todas las posganglionares parasimpáticas, fibras simpáticas sudoríparas ecrinas y núcleos colinérgicos del SNC.',
    functions:
      'Ejecuta la contracción muscular voluntaria, regula las respuestas parasimpáticas viscerales, facilita la atención selectiva, la codificación de la memoria episódica, la plasticidad cortical y la desincronización EEG durante la vigilia y el sueño REM.',
    regulation:
      'La disponibilidad de colina y la actividad de CHT1 se acoplan estrechamente a la frecuencia de disparo neuronal; los autorreceptores muscarínicos M₂ y M₄ frenan la liberación adicional.',
    degradation:
      'Hidrólisis extraordinariamente rápida en la propia hendidura sináptica por la enzima acetilcolinesterasa (AChE) en acetato y colina; la colina se recicla a la terminal presináptica por CHT1.',
    clinicalImplications:
      'La pérdida de neuronas colinérgicas del núcleo basal de Meynert contribuye al deterioro cognitivo en la enfermedad de Alzheimer (aunque coexiste con patología amiloide, tau, sináptica y vascular; no explica la enfermedad en solitario). En la periferia, autoanticuerpos contra nAChR musculares causan miastenia gravis; la toxina botulínica impide la exocitosis de ACh provocando parálisis flácida; y los organofosforados inhiben la AChE generando una crisis colinérgica grave. El exceso de anticolinérgicos puede precipitar delirio en adultos mayores.',
    drugs: [
      'Donepezilo, rivastigmina y galantamina (inhibidores centrales de AChE)',
      'Piridostigmina y neostigmina (inhibidores periféricos de AChE)',
      'Atropina, escopolamina e ipratropio (antagonistas muscarínicos)',
      'Rocuronio y succinilcolina (bloqueantes neuromusculares)',
      'Pilocarpina (agonista muscarínico)',
    ],
    evidence: 'consolidada',
    refIds: ['nbk-539894', 'openstax-12-3', 'openstax-15-1', 'nbk-499922'],
    pathwayKey: 'acetilcolina',
  },
  {
    id: 'glicina',
    name: 'Glicina',
    classification: 'Aminoácido inhibidor y coagonista excitador',
    formula: 'C₂H₅NO₂',
    structureType: 'small-molecule',
    synthesis:
      'Se obtiene a partir de L-serina mediante la serina hidroximetiltransferasa (SHMT), enzima dependiente de tetrahidrofolato y fosfato de piridoxal. Se acumula en vesículas sinápticas a través del mismo transportador VGAT (VIAAT) que el GABA, por lo que ambos se coliberan con frecuencia.',
    receptors: [
      {
        name: 'Receptor de glicina (GlyR)',
        type: 'Ionotrópico',
        effect:
          'Canal pentamérico permeable a Cl⁻ (subunidades α₁–₄ y β); media inhibición postsináptica rápida en la médula espinal, el tronco encefálico y la retina.',
      },
      {
        name: 'Sitio GluN1 del receptor NMDA',
        type: 'Ionotrópico',
        effect:
          'Actúa como coagonista obligatorio (junto con el glutamato y en competencia con la D-serina) para la apertura del canal NMDA en sinapsis excitadoras.',
      },
    ],
    pathways: [
      'Interneuronas inhibidoras Ia (inhibición recíproca de músculos antagonistas)',
      'Células de Renshaw del asta ventral medular (inhibición recurrente)',
      'Interneuronas glicinérgicas del tronco encefálico (atonía del sueño REM y núcleos auditivos)',
    ],
    localization:
      'Predomina en la médula espinal, el tronco encefálico (núcleo del hipogloso, núcleos cocleares y formación reticular) y la retina; como coagonista NMDA tiene relevancia también en todo el prosencéfalo.',
    functions:
      'Es el principal neurotransmisor inhibidor rápido en la médula espinal y el tronco encefálico: coordina la inhibición recíproca y recurrente en reflejos motores, modula el procesamiento nociceptivo en el asta dorsal, ejecuta la atonía muscular en sueño REM y habilita la apertura de receptores NMDA en circuitos excitadores.',
    regulation:
      'Al compartir el transportador VGAT con el GABA, la proporción relativa de cada aminoácido en el citosol determina la mezcla liberada; la concentración extracelular cerca de receptores NMDA está finamente tamponada por transportadores astrocitarios.',
    degradation:
      'Recaptación mediante GlyT2 (neuronal, esencial para recargar vesículas) y GlyT1 (astrocitario, regula la saturación del sitio coagonista NMDA). El catabolismo mitocondrial ocurre a través del sistema enzimático de escisión de glicina.',
    clinicalImplications:
      'La toxina tetánica (tetanoespasmina) viaja de forma retrógrada hasta las interneuronas espinales y escinde la sinaptobrevina, bloqueando la liberación de glicina y GABA y causando espasmos musculares rígidos graves. La estricnina antagoniza los receptores GlyR produciendo convulsiones reflejas con conciencia preservada. Las mutaciones en GlyR α₁ o GlyT2 provocan hiperekplexia hereditaria (sobresalto exagerado con rigidez).',
    drugs: [
      'Estricnina (toxina y antagonista competitivo de GlyR de referencia experimental)',
      'Inhibidores selectivos de GlyT1 (p. ej., bitopertina e iclepertina, en investigación)',
      'Glicina (modulador experimental del sitio coagonista NMDA)',
    ],
    evidence: 'consolidada',
    refIds: ['nbk-539894', 'nbk-544267', 'openstax-12-3'],
  },
  {
    id: 'histamina',
    name: 'Histamina',
    classification: 'Amina biógena (imidazolamina)',
    formula: 'C₅H₉N₃',
    structureType: 'small-molecule',
    synthesis:
      'Se sintetiza en un único paso por descarboxilación del aminoácido esencial L-histidina, catalizada por la histidina descarboxilasa (HDC, dependiente de fosfato de piridoxal). Se almacena en vesículas mediante VMAT2.',
    receptors: [
      {
        name: 'H₁',
        type: 'Metabotrópico',
        effect:
          'Acoplado a Gq/11; excita neuronas corticales y talámicas, promoviendo el estado de vigilia y modulando el tono vestibular.',
      },
      {
        name: 'H₂',
        type: 'Metabotrópico',
        effect:
          'Acoplado a Gs; eleva AMPc y modula excitabilidad neuronal (además de estimular secreción ácida gástrica en la periferia).',
      },
      {
        name: 'H₃',
        type: 'Metabotrópico',
        effect:
          'Acoplado a Gi/o; autorreceptor presináptico que frena la liberación de histamina y heterorreceptor que inhibe ACh, NA, DA y 5-HT.',
      },
      {
        name: 'H₄',
        type: 'Metabotrópico',
        effect:
          'Acoplado a Gi/o; expresado principalmente en células inmunitarias y microglía activada.',
      },
    ],
    pathways: [
      'Proyecciones ascendentes desde el núcleo tuberomamilar (NTM) → corteza cerebral, hipocampo, tálamo y prosencéfalo basal',
      'Proyecciones descendentes del NTM → tronco encefálico, núcleos vestibulares y médula espinal',
    ],
    localization:
      'En el SNC, los únicos somas neuronales histaminérgicos se agrupan en el núcleo tuberomamilar del hipotálamo posterior, desde donde proyectan de forma muy amplia (también existe histamina en mastocitos meníngeos y células enterocromafines periféricas).',
    functions:
      'Mantiene la vigilia sostenida y el estado de alerta cortical (descarga máxima en vigilia, reducida en NREM y virtualmente silenciosa en sueño REM), interviene en la termorregulación, el control neuroendocrino, la regulación del apetito y la integración vestibular.',
    regulation:
      'Las neuronas del NTM reciben excitación intensa de las neuronas orexinérgicas del hipotálamo lateral e inhibición GABAérgica del núcleo preóptico ventrolateral (VLPO) durante el sueño; además se autorregulan mediante receptores H₃ con alta actividad constitutiva.',
    degradation:
      'Carece de un transportador de recaptación neuronal exclusivo de alta afinidad (emplea captación de baja afinidad). En el SNC se inactiva por metilación mediante la histamina N-metiltransferasa (HNMT) a tele-metilhistamina, oxidada después por MAO-B.',
    clinicalImplications:
      'Los antihistamínicos H₁ de primera generación atraviesan fácilmente la BHE y bloquean receptores H₁ centrales, provocando somnolencia y enlentecimiento psicomotor; los de segunda generación son sustratos de la glucoproteína P y penetran mucho menos. El antagonismo/agonismo inverso H₃ se emplea para potenciar la vigilia en la narcolepsia, y la modulación histaminérgica se utiliza en trastornos vestibulares y cinetosis.',
    drugs: [
      'Difenhidramina, dimenhidrinato e hidroxicina (antihistamínicos H₁ de 1.ª generación)',
      'Cetirizina y loratadina (antihistamínicos H₁ de 2.ª generación)',
      'Pitolisant (antagonista/agonista inverso H₃)',
      'Betahistina (agonista H₁ débil / antagonista H₃)',
    ],
    evidence: 'consolidada',
    refIds: ['nbk-539894', 'nbk-526132', 'ninds-sleep', 'openstax-12-3'],
  },
  {
    id: 'adenosina',
    name: 'Adenosina',
    classification: 'Nucleósido purinérgico (neuromodulador)',
    formula: 'C₁₀H₁₃N₅O₄',
    structureType: 'small-molecule',
    synthesis:
      'No es un neurotransmisor vesicular clásico de liberación exclusiva. Su concentración extracelular aumenta por hidrólisis escalonada del ATP, ADP y AMP liberados por neuronas y astrocitos (vía ectonucleotidasas CD39 y CD73) y por eflujo directo a través de transportadores equilibrativos de nucleósidos (ENT1/2) durante el gasto metabólico elevado.',
    receptors: [
      {
        name: 'A₁',
        type: 'Metabotrópico',
        effect:
          'Acoplado a Gi/o; inhibe la liberación presináptica de glutamato y acetilcolina e hiperpolariza neuronas postsinápticas (apertura de K⁺). Efecto somnogénico y anticonvulsivante.',
      },
      {
        name: 'A₂A',
        type: 'Metabotrópico',
        effect:
          'Acoplado a Gs/Golf; muy abundante en el estriado (forma heterómeros funcionales antagónicos con D₂) y en el núcleo accumbens; contribuye a la inducción del sueño y al control motor.',
      },
      {
        name: 'A₂B y A₃',
        type: 'Metabotrópico',
        effect:
          'Menor afinidad (A₂B acoplado a Gs/Gq; A₃ a Gi/o); se activan sobre todo en hipoxia, isquemia o inflamación.',
      },
    ],
    pathways: [
      'Modulación local paracrina en prosencéfalo basal, corteza cerebral e hipocampo',
      'Señalización purinérgica en neuronas espinosas medianas D₂ del estriado',
      'Regulación vasodilatadora en la microcirculación cerebral',
    ],
    localization:
      'Distribución ubicua en el SNC y la periferia, ligada al metabolismo energético celular (ATP). Los receptores A₁ son muy densos en corteza, hipocampo y cerebelo; los A₂A se concentran en el estriado y el núcleo accumbens.',
    functions:
      'Actúa como señal homeostática de fatiga metabólica que se acumula durante la vigilia prolongada (correlato clave del proceso S de Borbély, especialmente en el prosencéfalo basal), inhibe la excitabilidad neuronal excesiva y promueve la vasodilatación ante hipoxia o demanda energética elevada.',
    regulation:
      'Su nivel extracelular refleja el balance entre hidrólisis de ATP/AMP, liberación gliotransmisora astrocitaria y tasa de recaptación/fosforilación intracelular; desciende progresivamente durante el sueño de ondas lentas.',
    degradation:
      'Recaptación mediada por transportadores ENT1/2. En los astrocitos se fosforila rápidamente a AMP mediante la adenosina cinasa (ADK, vía predominante) o se desamina a inosina mediante la adenosina desaminasa (ADA).',
    clinicalImplications:
      'El bloqueo competitivo de receptores A₁ y A₂A por la cafeína enmascara la presión homeostática del sueño sin eliminarla (lo que puede fragmentar el sueño posterior y generar efecto rebote). Endógenamente ejerce un papel neuroprotector y anticonvulsivante ante crisis e isquemia. El antagonismo selectivo A₂A se emplea como coadyuvante en la enfermedad de Parkinson para reducir episodios «off» al atenuar la hiperactividad de la vía indirecta.',
    drugs: [
      'Cafeína y teofilina (antagonistas competitivos no selectivos A₁/A₂A)',
      'Istradefilina (antagonista selectivo A₂A)',
      'Adenosina intravenosa (antiarrítmico de acción periférica)',
      'Dipiridamol (inhibidor de la recaptación de adenosina)',
    ],
    evidence: 'consolidada',
    refIds: ['nbk-539894', 'pmid-7185792', 'ninds-sleep', 'nbk-526132', 'nbk-470193'],
  },
  {
    id: 'endorfinas',
    name: 'Endorfinas (p. ej., β-endorfina)',
    classification: 'Neuropéptido opioide endógeno',
    formula: 'C₁₅₈H₂₅₁N₃₉O₄₆S (β-endorfina)',
    structureType: 'peptide',
    synthesis:
      'Se sintetizan en los ribosomas del soma como parte de la prohormona proopiomelanocortina (POMC), que sufre escisión proteolítica por prohormona convertasas (PC1/3 y PC2) en el aparato de Golgi y vesículas de núcleo denso, generando α-, β- (31 aminoácidos) y γ-endorfina. Viajan a las terminales por transporte axonal anterógrado rápido.',
    receptors: [
      {
        name: 'μ-opioide (MOR)',
        type: 'Metabotrópico',
        effect:
          'Principal diana de la β-endorfina; acoplado a Gi/o. Inhibe la adenilil ciclasa, abre canales de K⁺ (hiperpolarización postsináptica) y cierra canales de Ca²⁺ presinápticos, frenando la liberación de neurotransmisores.',
      },
      {
        name: 'δ-opioide (DOR)',
        type: 'Metabotrópico',
        effect:
          'Acoplado a Gi/o; afinidad elevada para β-endorfina, contribuye a analgesia y modulación sináptica inhibidora.',
      },
      {
        name: 'κ-opioide (KOR)',
        type: 'Metabotrópico',
        effect: 'Acoplado a Gi/o; baja afinidad por β-endorfina (preferente para dinorfinas).',
      },
    ],
    pathways: [
      'Núcleo arcuato del hipotálamo → sustancia gris periacueductal (SGPA), amígdala, núcleo accumbens y tálamo medial',
      'Núcleo del tracto solitario → centros autónomos del tronco encefálico',
      'Adenohipófisis (células corticotropas) → secreción sistémica simultánea con ACTH',
    ],
    localization:
      'En el SNC se concentran en el núcleo arcuato hipotalámico y el núcleo del tracto solitario; en la periferia las libera la adenohipófisis junto con la hormona adrenocorticotropa (ACTH).',
    functions:
      'Regulan la inhibición descendente de la nocicepción (al desinhibir neuronas de la SGPA mediante inhibición de interneuronas GABAérgicas), participan en la analgesia inducida por estrés y en componentes del efecto placebo, y modulan el tono autónomo y neuroendocrino.',
    regulation:
      'Su reposición es más lenta que la de los neurotransmisores de molécula pequeña porque requiere transcripción nuclear y transporte axonal; suelen liberarse ante trenes de disparos de alta frecuencia y se coliberan con otros mensajeros.',
    degradation:
      'Carecen de transportador de recaptación específico; su acción concluye por difusión desde el sitio sináptico e hidrólisis por peptidasas extracelulares (aminopeptidasas y endopeptidasas).',
    clinicalImplications:
      'Son clave en la analgesia endógena, y sus receptores explican tanto la potente analgesia como los riesgos de los opioides exógenos (tolerancia, dependencia física, estreñimiento y depresión respiratoria por inhibición de centros bulbares). Debe evitarse llamarlas «hormonas de la felicidad» o atribuir en exclusiva el bienestar tras el ejercicio a la β-endorfina plasmática, ya que atraviesa escasamente la BHE y también intervienen endocannabinoides y factores cognitivos.',
    drugs: [
      'Morfina, fentanilo, oxicodona y metadona (agonistas MOR)',
      'Buprenorfina (agonista parcial MOR)',
      'Naloxona (antagonista opioide de reversión rápida)',
      'Naltrexona (antagonista opioide de acción prolongada)',
    ],
    evidence: 'consolidada',
    refIds: ['nbk-539894', 'openstax-12-3', 'nbk-544267'],
  },
  {
    id: 'encefalinas',
    name: 'Encefalinas (Met- y Leu-encefalina)',
    classification: 'Pentapéptidos opioides endógenos',
    formula: 'C₂₇H₃₅N₅O₇S (Met) · C₂₈H₃₇N₅O₇ (Leu)',
    structureType: 'peptide',
    synthesis:
      'Pentapéptidos derivados de la escisión proteolítica ribosómica de la proencefalina (PENK) —la Leu-encefalina también puede originarse de la prodinorfina—. Se almacenan en vesículas de núcleo denso y se coliberan a menudo con GABA o glutamato.',
    receptors: [
      {
        name: 'δ-opioide (DOR)',
        type: 'Metabotrópico',
        effect:
          'Mayor afinidad relativa; acoplado a Gi/o. Reduce la entrada de Ca²⁺ presináptica y aumenta la conductancia de K⁺ postsináptica.',
      },
      {
        name: 'μ-opioide (MOR)',
        type: 'Metabotrópico',
        effect:
          'Acoplado a Gi/o; afinidad ligeramente menor que por DOR, comparte efectos inhibitorios sobre la transmisión nociceptiva.',
      },
    ],
    pathways: [
      'Interneuronas locales del asta dorsal medular (lámina II / sustancia gelatinosa)',
      'Sustancia gris periacueductal (SGPA) y núcleo magno del rafe',
      'Neuronas espinosas medianas D₂ del estriado (vía indirecta → globo pálido externo)',
      'Amígdala, núcleo accumbens y plexo mientérico entérico',
    ],
    localization:
      'A diferencia de la β-endorfina (vías largas), las encefalinas se expresan de forma amplia en interneuronas de axón corto distribuidas por el asta dorsal medular, el tronco encefálico, los ganglios basales, la médula suprarrenal y el sistema nervioso entérico.',
    functions:
      'Modulan el filtrado segmentario del dolor en la médula espinal al inhibir presinápticamente la liberación de glutamato y sustancia P desde fibras nociceptivas C e hiperpolarizar neuronas de proyección. También participan en la vía indirecta de los ganglios basales y en la regulación de la motilidad gastrointestinal.',
    regulation:
      'Su liberación requiere actividad neuronal intensa sostenida; la expresión génica de proencefalina está regulada por la actividad dopaminérgica estriatal (D₂) y por señales nociceptivas persistentes.',
    degradation:
      'Inactivación rápida (segundos a pocos minutos) en la superficie celular por ectopeptidasas como la neprilisina (encefalinasa, NEP/CD10) y la aminopeptidasa N (APN).',
    clinicalImplications:
      'Son mediadoras esenciales de la analgesia segmentaria y descendente (activadas desde el núcleo magno del rafe y la SGPA). En la enfermedad de Huntington, la pérdida temprana de neuronas espinosas medianas D₂ que coexpresan GABA y encefalina desestabiliza la vía indirecta y favorece movimientos coreicos. Su acción periférica es aprovechada farmacológicamente para inhibir la hipersecreción intestinal.',
    drugs: [
      'Morfina y tramadol (actúan sobre receptores opioides compartidos)',
      'Naloxona y naltrexona (antagonistas opioides)',
      'Racecadotrilo (inhibidor periférico de encefalinasa, antidiarreico)',
    ],
    evidence: 'consolidada',
    refIds: ['nbk-539894', 'nbk-544267', 'nbk-559166'],
  },
  {
    id: 'sustancia-p',
    name: 'Sustancia P',
    classification: 'Neuropéptido (taquicinina)',
    formula: 'C₆₃H₉₈N₁₈O₁₃S',
    structureType: 'peptide',
    synthesis:
      'Undecapéptido codificado por el gen TAC1 (preprotaquicinina-A). Se sintetiza en el soma neuronal (p. ej., ganglios de la raíz dorsal y ganglio trigeminal), se procesa en el aparato de Golgi y se empaqueta en vesículas de núcleo denso, frecuentemente coliberado con glutamato y CGRP.',
    receptors: [
      {
        name: 'NK₁ (neurocinina-1)',
        type: 'Metabotrópico',
        effect:
          'Receptor de alta afinidad; acoplado a Gq/11. Eleva IP₃/DAG y Ca²⁺ intracelular, generando despolarizaciones postsinápticas lentas y prolongadas que potencian la respuesta a receptores NMDA.',
      },
      {
        name: 'NK₂ y NK₃',
        type: 'Metabotrópico',
        effect:
          'Acoplados a Gq/11; menor afinidad por sustancia P (mayor afinidad por neurocininas A y B, respectivamente).',
      },
    ],
    pathways: [
      'Fibras aferentes nociceptivas C y Aδ → láminas I–II del asta dorsal medular y núcleo espinal del trigémino',
      'Sistema trigeminovascular (meninges y vasos durales)',
      'Área postrema y núcleo del tracto solitario (regulación del reflejo emético)',
      'Neuronas espinosas medianas D₁ del estriado (vía directa → globo pálido interno / SNr)',
    ],
    localization:
      'Neuronas sensitivas primarias nociceptivas (terminales centrales y periféricas), tronco encefálico (área postrema, núcleo del tracto solitario), amígdala, hipotálamo, estriado y sistema nervioso entérico.',
    functions:
      'Transmite y amplifica señales nociceptivas de alta intensidad, contribuye a la sensibilización central (sumación temporal o wind-up), media la inflamación neurogénica periférica (vasodilatación y extravasación plasmática), participa en el reflejo del vómito y actúa como cotransmisor en la vía directa de los ganglios basales.',
    regulation:
      'Su liberación requiere trenes de impulsos de alta frecuencia (estímulos intensos o sostenidos) y es frenada por interneuronas opioides (encefalinas) y señales descendentes monoaminérgicas en el asta dorsal.',
    degradation:
      'Hidrólisis extracelular por neprilisina (NEP) y enzima convertidora de angiotensina (ECA), junto con internalización rápida del complejo ligando-receptor NK₁.',
    clinicalImplications:
      'Participa en el desarrollo de hiperalgesia y dolor crónico, en la fisiopatología de la migraña (junto con CGRP) y en las náuseas y vómitos inducidos por quimioterapia, donde el bloqueo selectivo NK₁ tiene eficacia clínica demostrada. En contraste, los antagonistas NK₁ aislados no resultaron analgésicos universales ni antidepresivos eficaces en ensayos humanos, ilustrando que ningún neuropéptido explica por sí solo el dolor ni el estado de ánimo.',
    drugs: [
      'Aprepitant, fosaprepitant, rolapitant y netupitant (antagonistas NK₁ antieméticos)',
      'Capsaicina tópica (desensibiliza fibras nociceptivas TRPV1⁺ ricas en sustancia P)',
    ],
    evidence: 'consolidada',
    refIds: ['nbk-539894', 'nbk-544267', 'nbk-560787'],
  },
  {
    id: 'oxitocina',
    name: 'Oxitocina',
    classification: 'Nonapéptido neurohipofisario (neuropéptido y neurohormona)',
    formula: 'C₄₃H₆₆N₁₂O₁₂S₂',
    structureType: 'peptide',
    synthesis:
      'Nonapéptido cíclico con un puente disulfuro, sintetizado en neuronas magnocelulares y parvocelulares de los núcleos supraóptico y paraventricular del hipotálamo como precursor preprooxitocina-neurofisina I. Se transporta en vesículas de núcleo denso por el tracto hipotalamohipofisario hasta la neurohipófisis.',
    receptors: [
      {
        name: 'OXTR (receptor de oxitocina)',
        type: 'Metabotrópico',
        effect:
          'Acoplado principalmente a Gq/11 (y en algunos tejidos a Gi/o). Eleva Ca²⁺ intracelular, promoviendo contracción miometrial/mioepitelial en la periferia y modulación de la excitabilidad sináptica en el SNC.',
      },
    ],
    pathways: [
      'Tracto hipotalamohipofisario (núcleos supraóptico y paraventricular → neurohipófisis y circulación sistémica)',
      'Proyecciones parvocelulares y liberación somatodendrítica → amígdala, núcleo accumbens, hipocampo, corteza prefrontal y tronco encefálico',
    ],
    localization:
      'Núcleos supraóptico (NSO) y paraventricular (NPV) del hipotálamo, neurohipófisis y proyecciones centrales límbicas y autonómicas; receptores periféricos en útero y glándula mamaria.',
    functions:
      'En la periferia desempeña funciones consolidadas en la contracción uterina durante el parto (reflejo de Ferguson) y en la eyección láctea durante la lactancia. En el SNC modula la saliencia de claves sociales, la plasticidad auditiva y olfatoria materna, la reactividad de la amígdala y respuestas autonómicas afiliativas.',
    regulation:
      'Liberación endocrina pulsátil en respuesta a la distensión cervical o la succión del pezón (retroalimentación positiva). En el SNC, la liberación somatodendrítica y axonal puede desacoplarse de la secreción sanguínea; además, los estrógenos regulan la expresión de OXTR.',
    degradation:
      'Degradación por oxitocinasa (leucil-cistinil aminopeptidasa, LNPEP) y otras aminopeptidasas en plasma y encéfalo; aclaramiento renal y hepático periférico (vida media plasmática de pocos minutos).',
    clinicalImplications:
      'La oxitocina exógena es fundamental para inducir o conducir el parto y prevenir la hemorragia posparto. A nivel conductual, es imprescindible descartar la caricatura mediática de «hormona del amor» o «molécula de la confianza universal»: sus efectos dependen estrechamente del contexto, la historia previa y los circuitos en juego (p. ej., puede modular tanto el apego como la cautela o el sesgo hacia el propio grupo). Además, los estudios con oxitocina intranasal en humanos presentan tamaños de efecto modestos, heterogeneidad y debate sobre su paso real al SNC.',
    drugs: [
      'Oxitocina sintética (inducción del parto y prevención de hemorragia posparto)',
      'Carbetocina (análogo de acción prolongada)',
      'Atosibán (antagonista OXTR/V₁A, tocolítico)',
    ],
    evidence: 'consolidada',
    refIds: ['nbk-539894', 'openstax-13-2', 'ninds-brain'],
  },
  {
    id: 'vasopresina',
    name: 'Vasopresina (AVP / ADH)',
    classification: 'Nonapéptido neurohipofisario (neuropéptido y neurohormona)',
    formula: 'C₄₆H₆₅N₁₅O₁₂S₂',
    structureType: 'peptide',
    synthesis:
      'Nonapéptido (arginina vasopresina) estructuralmente afín a la oxitocina (difiere en solo dos aminoácidos). Se sintetiza como preprovasopresina-neurofisina II-copeptina en los núcleos supraóptico y paraventricular del hipotálamo y en el núcleo supraquiasmático.',
    receptors: [
      {
        name: 'V₁A',
        type: 'Metabotrópico',
        effect:
          'Acoplado a Gq/11; media vasoconstricción arteriolar periférica, agregación plaquetaria y señalización central en septo lateral, amígdala y tronco.',
      },
      {
        name: 'V₁B (V₃)',
        type: 'Metabotrópico',
        effect:
          'Acoplado a Gq/11; localizado en la adenohipófisis, donde potencia sinérgicamente con la CRH la secreción de ACTH, y en el hipocampo (CA2).',
      },
      {
        name: 'V₂',
        type: 'Metabotrópico',
        effect:
          'Acoplado a Gs; en las células principales del túbulo colector renal promueve la inserción de canales de acuaporina-2 para reabsorber agua libre.',
      },
    ],
    pathways: [
      'Tracto hipotalamohipofisario (NSO y NPV → neurohipófisis y circulación sistémica)',
      'Proyecciones parvocelulares → eminencia media (sistema porta hipofisario, modulación del eje HPA)',
      'Núcleo supraquiasmático, amígdala medial y núcleo del lecho de la estría terminal → septo lateral, pálido ventral y tronco encefálico',
    ],
    localization:
      'Núcleos supraóptico, paraventricular y supraquiasmático del hipotálamo, neurohipófisis y áreas límbicas selectivas; receptores periféricos en riñón, vasos sanguíneos y adenohipófisis.',
    functions:
      'Mantiene la osmolaridad plasmática (hormona antidiurética) y la presión arterial ante hipovolemia. En el SNC actúa como señal de salida del reloj circadiano, amplifica la respuesta del eje hipotálamo-hipófisis-adrenal (HPA) y modula la memoria social y respuestas conductuales dependientes del contexto.',
    regulation:
      'Estímulo principal: aumento mínimo (1–2 %) de la osmolaridad plasmática detectado por osmorreceptores en los órganos circunventriculares (OVLT y órgano subfornical). También se libera ante descensos marcados (>8–10 %) del volumen o la presión arterial (vía barorreceptores), náuseas o angiotensina II.',
    degradation:
      'Inactivación por vasopresinasa y otras peptidasas plasmáticas y tisulares, con aclaramiento hepático y renal.',
    clinicalImplications:
      'La deficiencia de arginina vasopresina (antes denominada diabetes insípida central) puede aparecer tras traumatismo craneoencefálico, neurocirugía o lesiones hipotalamohipofisarias, causando poliuria hipotónica e hipernatremia. Por el contrario, el síndrome de secreción inadecuada de ADH (SIADH) acompaña a meningitis, ictus, TCE o fármacos y produce hiponatremia. En neurociencia social, no debe reducirse a «la hormona de la agresividad o de la monogamia»: los hallazgos en roedores no se extrapolan linealmente a conductas humanas complejas.',
    drugs: [
      'Desmopresina / DDAVP (agonista selectivo V₂)',
      'Vasopresina y terlipresina (vasopresores V₁)',
      'Tolvaptán y conivaptán (antagonistas V₂ y V₁A/V₂)',
    ],
    evidence: 'consolidada',
    refIds: ['nbk-539894', 'openstax-13-2', 'nbk-557861', 'nbk-459360'],
  },
  {
    id: 'endocannabinoides',
    name: 'Endocannabinoides (AEA y 2-AG)',
    classification: 'Neuromoduladores lipídicos retrógrados',
    formula: 'C₂₂H₃₇NO₂ (AEA) · C₂₃H₃₈O₄ (2-AG)',
    structureType: 'lipid',
    synthesis:
      'Al ser lípidos derivados del ácido araquidónico, no se almacenan en vesículas sinápticas; se sintetizan a demanda en la membrana postsináptica tras despolarización y aumento de Ca²⁺ (o activación de receptores Gq/11). El 2-araquidonoilglicerol (2-AG) se produce vía fosfolipasa C-β y diacilglicerol lipasa (DAGL); la anandamida (AEA) deriva principalmente de N-acilfosfatidiletanolamina vía NAPE-PLD.',
    receptors: [
      {
        name: 'CB₁',
        type: 'Metabotrópico',
        effect:
          'Uno de los receptores acoplados a proteína G más abundantes del encéfalo (Gi/o). De predominio presináptico, inhibe canales de Ca²⁺ y abre canales de K⁺, reduciendo la liberación de glutamato o GABA.',
      },
      {
        name: 'CB₂',
        type: 'Metabotrópico',
        effect:
          'Acoplado a Gi/o; expresado sobre todo en células inmunitarias periféricas y en microglía activada durante neuroinflamación.',
      },
      {
        name: 'TRPV1',
        type: 'Ionotrópico',
        effect:
          'Canal catiónico activado por anandamida (además de calor y capsaicina), implicado en nocicepción y plasticidad.',
      },
    ],
    pathways: [
      'Señalización retrógrada local (postsinapsis → presinapsis) en corteza, hipocampo y amígdala',
      'Modulación de circuitos motores en ganglios basales y cerebelo',
      'Control hipotalámico del apetito y modulación nociceptiva en el asta dorsal medular',
    ],
    localization:
      'Receptores CB₁ muy abundantes en ganglios basales, cerebelo, hipocampo, corteza cerebral y amígdala; notablemente escasos en los centros cardiorrespiratorios del bulbo raquídeo.',
    functions:
      'Media la supresión retrógrada a corto plazo de la inhibición (DSI) y de la excitación (DSE), así como la depresión a largo plazo (eCB-LTD). Regula el aprendizaje motor, la extinción de respuestas condicionadas de miedo, la nocicepción, la ingesta energética y la protección frente a excitabilidad excesiva.',
    regulation:
      'Controlada directamente por la actividad eléctrica postsináptica (flujo de Ca²⁺) y por la compartimentalización subcelular de sus enzimas de síntesis y degradación, que restringen el radio de acción a decenas de micrómetros.',
    degradation:
      'Captación celular facilitada seguida de hidrólisis intracelular rápida: la anandamida es degradada por la amida hidrolasa de ácidos grasos (FAAH, predominio postsináptico) y el 2-AG por la monoacilglicerol lipasa (MAGL, predominio presináptico).',
    clinicalImplications:
      'Los cannabinoides actúan sobre este sistema endógeno, pero los agonistas exógenos como el Δ⁹-THC (agonista parcial CB₁) activan receptores de forma prolongada y difusa, sin reproducir la precisión espaciotemporal a demanda de AEA y 2-AG; la exposición repetida en adolescencia se asocia con mayor vulnerabilidad a alteraciones cognitivas y psiquiátricas. Ciertas formulaciones reguladas tienen indicaciones específicas (p. ej., cannabidiol en epilepsias refractarias infantiles y nabiximols en espasticidad por esclerosis múltiple).',
    drugs: [
      'Cannabidiol / CBD (modulación multimodal; baja afinidad ortostérica directa por CB₁)',
      'Nabiximols (combinación THC:CBD)',
      'Dronabinol y nabilona (agonistas CB₁/CB₂)',
    ],
    evidence: 'consolidada',
    refIds: ['nbk-539894', 'openstax-12-3', 'nbk-499849', 'nbk-430765'],
  },
  {
    id: 'oxido-nitrico',
    name: 'Óxido nítrico (NO)',
    classification: 'Gasotransmisor (radical libre gaseoso)',
    formula: 'NO',
    structureType: 'gas',
    synthesis:
      'Se sintetiza a demanda a partir de L-arginina y O₂, produciendo L-citrulina y NO, mediante la óxido nítrico sintasa (NOS): nNOS neuronal (activada por Ca²⁺/calmodulina tras la entrada de Ca²⁺ por receptores NMDA), eNOS endotelial (Ca²⁺-dependiente) e iNOS inducible (en microglía y astrocitos durante inflamación). No se almacena en vesículas ni requiere exocitosis: difunde libremente por las membranas.',
    receptors: [
      {
        name: 'Guanilil ciclasa soluble (sGC)',
        type: 'Enzimático',
        effect:
          'Receptor enzimático intracelular con grupo hemo; al unirse el NO cataliza la conversión de GTP en GMPc, activando la proteína cinasa G (PKG) y canales regulados por nucleótidos cíclicos.',
      },
    ],
    pathways: [
      'Señalización retrógrada y paracrina local en hipocampo, cerebelo, corteza y bulbo olfatorio',
      'Unidad neurovascular (acoplamiento entre actividad sináptica y vasodilatación arteriolar)',
      'Nervios parasimpáticos y entéricos no adrenérgicos-no colinérgicos (NANC)',
    ],
    localization:
      'Interneuronas y subpoblaciones neuronales en todo el SNC (especialmente cerebelo, hipocampo, cuerpo estriado e hipotálamo), endotelio cerebrovascular y sistema nervioso entérico y autónomo periférico.',
    functions:
      'Participa en el acoplamiento neurovascular (hiperemia funcional local), actúa como mensajero retrógrado en formas de plasticidad sináptica (LTP/LTD), regula la relajación del músculo liso vascular y gastrointestinal, y modifica proteínas mediante S-nitrosilación reversible.',
    regulation:
      'La actividad de nNOS está anclada físicamente cerca de receptores NMDA mediante la proteína PSD-95, acoplando la producción de NO al flujo local de Ca²⁺. La eNOS responde también al esfuerzo de cizallamiento vascular.',
    degradation:
      'No cuenta con recaptación ni enzima degradadora específica. Su vida media es de pocos segundos debido a su rápida oxidación a nitritos (NO₂⁻) y nitratos (NO₃⁻), su unión a la oxihemoglobina o su reacción con el anión superóxido (O₂•⁻) para formar peroxinitrito (ONOO⁻).',
    clinicalImplications:
      'A concentraciones fisiológicas es esencial para la perfusión cerebral y la plasticidad. Sin embargo, durante el ictus isquémico o la neuroinflamación intensa, la sobreproducción de NO (nNOS e iNOS) genera peroxinitrito y estrés nitrosativo que agravan la lesión neuronal y mitocondrial. En la migraña, los donadores de NO desencadenan cefalea y sensibilizan la vía trigeminovascular.',
    drugs: [
      'Nitroglicerina y dinitrato de isosorbida (donadores de NO)',
      'Nitroprusiato de sodio (donador directo de NO)',
      'Sildenafilo y tadalafilo (inhibidores de PDE-5 que prolongan el GMPc)',
    ],
    evidence: 'consolidada',
    refIds: ['nbk-539894', 'openstax-13-3', 'nbk-499997', 'nbk-560787'],
  },
  {
    id: 'orexinas',
    name: 'Orexinas A y B (hipocretinas 1 y 2)',
    classification: 'Neuropéptidos excitadores hipotalámicos',
    structureType: 'peptide',
    synthesis:
      'Derivan de la escisión proteolítica de la preproorexina (codificada por el gen HCRT) en orexina A (hipocretina-1, 33 aminoácidos con dos puentes disulfuro) y orexina B (hipocretina-2, 28 aminoácidos). Se almacenan en vesículas de núcleo denso y suelen coliberarse con glutamato y dinorfina.',
    receptors: [
      {
        name: 'OX₁R (HCRTR1)',
        type: 'Metabotrópico',
        effect:
          'Acoplado preferentemente a Gq/11; muestra mayor afinidad por orexina A que por orexina B y produce excitación sostenida.',
      },
      {
        name: 'OX₂R (HCRTR2)',
        type: 'Metabotrópico',
        effect:
          'Acoplado a Gq/11 y Gi/o; afinidad similar por orexina A y B. Resulta crucial para consolidar la vigilia y suprimir entradas bruscas en sueño REM.',
      },
    ],
    pathways: [
      'Hipotálamo lateral y área perifornical → locus coeruleus (NA), núcleos del rafe (5-HT) y núcleo tuberomamilar (histamina)',
      'Hipotálamo lateral → complejo PPT/LDT (ACh), área tegmental ventral (DA) y corteza cerebral',
    ],
    localization:
      'Sintetizadas exclusivamente por una pequeña población neuronal (aproximadamente 50 000–80 000 neuronas en el encéfalo humano) ubicada en el hipotálamo lateral y la región perifornical, aunque sus axones alcanzan casi todo el SNC.',
    functions:
      'Estabilizan el circuito «interruptor» (flip-flop) vigilia-sueño al reforzar tónicamente los núcleos monoaminérgicos e histaminérgicos promotores de la vigilia, impidiendo transiciones inapropiadas hacia el sueño REM y la atonía muscular. Además integran señales metabólicas (glucosa, leptina, grelina) con el nivel de alerta y la conducta motivada.',
    regulation:
      'Se activan durante la vigilia activa, la hipoglucemia y el ayuno (grelina), y son inhibidas por leptina, glucosa elevada y por las proyecciones GABAérgicas del núcleo preóptico ventrolateral (VLPO) durante el sueño.',
    degradation:
      'Eliminación por difusión y proteólisis mediada por peptidasas extracelulares, sin recaptación específica.',
    clinicalImplications:
      'La pérdida selectiva de las neuronas productoras de orexina (con probable mecanismo autoinmune en personas genéticamente susceptibles) produce narcolepsia tipo 1, caracterizada por somnolencia diurna excesiva, sueño nocturno fragmentado, parálisis del sueño, alucinaciones hipnagógicas y cataplejía (pérdida súbita del tono muscular desencadenada por emociones intensas). Por el contrario, el bloqueo farmacológico de sus receptores induce sueño fisiológico en el insomnio.',
    drugs: [
      'Suvorexant (antagonista dual OX₁R/OX₂R)',
      'Lemborexant (antagonista dual OX₁R/OX₂R)',
      'Daridorexant (antagonista dual OX₁R/OX₂R)',
      'Agonistas selectivos OX₂R (en evaluación clínica para narcolepsia tipo 1)',
    ],
    evidence: 'consolidada',
    refIds: ['nbk-539894', 'ninds-sleep', 'nbk-526132', 'nbk-551680'],
  },
];

/**
 * Coordenadas esquemáticas en corte sagital medial (polo frontal a la izquierda,
 * polo occipital a la derecha; viewBox 0 0 420 280) para los cuatro grandes sistemas
 * neuromoduladores ascendentes y descendentes.
 */
export const PATHWAY_MAPS: Record<PathwayMapKey, NeurochemicalPathwayMap> = {
  dopamina: {
    key: 'dopamina',
    title: 'Vías dopaminérgicas principales',
    subtitle:
      'Cuatro sistemas mayores: nigroestriada, mesolímbica, mesocortical y tuberoinfundibular',
    color: '#38bdf8',
    viewBox: '0 0 420 280',
    nodes: [
      {
        id: 'da-snc',
        label: 'Sustancia negra pars compacta (A9)',
        shortLabel: 'SNc',
        x: 218,
        y: 168,
        role: 'origin',
        region: 'Mesencéfalo',
      },
      {
        id: 'da-atv',
        label: 'Área tegmental ventral (A10)',
        shortLabel: 'ATV',
        x: 230,
        y: 184,
        role: 'origin',
        region: 'Mesencéfalo',
      },
      {
        id: 'da-arc',
        label: 'Núcleo arcuato (A12)',
        shortLabel: 'Hipotálamo',
        x: 180,
        y: 174,
        role: 'origin',
        region: 'Diencéfalo',
      },
      {
        id: 'da-est',
        label: 'Estriado dorsal (caudado y putamen)',
        shortLabel: 'Estriado',
        x: 176,
        y: 114,
        role: 'target',
        region: 'Ganglios basales',
      },
      {
        id: 'da-nacc',
        label: 'Núcleo accumbens y amígdala',
        shortLabel: 'NAcc / Límbico',
        x: 138,
        y: 152,
        role: 'target',
        region: 'Estriado ventral',
      },
      {
        id: 'da-cpf',
        label: 'Corteza prefrontal',
        shortLabel: 'CPF',
        x: 76,
        y: 112,
        role: 'target',
        region: 'Lóbulo frontal',
      },
      {
        id: 'da-hip',
        label: 'Eminencia media e hipófisis',
        shortLabel: 'Hipófisis',
        x: 166,
        y: 208,
        role: 'target',
        region: 'Diencéfalo ventral',
      },
    ],
    edges: [
      {
        from: 'da-snc',
        to: 'da-est',
        label: 'Nigroestriada',
        controlX: 204,
        controlY: 132,
      },
      {
        from: 'da-atv',
        to: 'da-nacc',
        label: 'Mesolímbica',
        controlX: 192,
        controlY: 166,
      },
      {
        from: 'da-atv',
        to: 'da-cpf',
        label: 'Mesocortical',
        controlX: 146,
        controlY: 142,
      },
      {
        from: 'da-arc',
        to: 'da-hip',
        label: 'Tuberoinfundibular',
        controlX: 170,
        controlY: 192,
      },
    ],
  },
  serotonina: {
    key: 'serotonina',
    title: 'Vías serotoninérgicas principales',
    subtitle: 'Proyecciones difusas desde los núcleos del rafe rostrales y caudales',
    color: '#a78bfa',
    viewBox: '0 0 420 280',
    nodes: [
      {
        id: 'ht-rafe-r',
        label: 'Núcleos del rafe rostrales (dorsal y mediano)',
        shortLabel: 'Rafe rostral',
        x: 238,
        y: 190,
        role: 'origin',
        region: 'Mesencéfalo / Puente',
      },
      {
        id: 'ht-rafe-c',
        label: 'Núcleos del rafe caudales (magno, pálido, oscuro)',
        shortLabel: 'Rafe caudal',
        x: 248,
        y: 228,
        role: 'origin',
        region: 'Bulbo raquídeo',
      },
      {
        id: 'ht-lim',
        label: 'Hipocampo, amígdala e hipotálamo',
        shortLabel: 'Límbico',
        x: 178,
        y: 158,
        role: 'relay',
        region: 'Diencéfalo / Temporal medial',
      },
      {
        id: 'ht-front',
        label: 'Corteza prefrontal y frontal',
        shortLabel: 'Frontal',
        x: 84,
        y: 102,
        role: 'target',
        region: 'Lóbulo frontal',
      },
      {
        id: 'ht-par',
        label: 'Corteza parietal y cingulada',
        shortLabel: 'Parietal',
        x: 224,
        y: 54,
        role: 'target',
        region: 'Lóbulo parietal',
      },
      {
        id: 'ht-occ',
        label: 'Corteza occipital',
        shortLabel: 'Occipital',
        x: 336,
        y: 112,
        role: 'target',
        region: 'Lóbulo occipital',
      },
      {
        id: 'ht-med',
        label: 'Asta dorsal y ventral medular',
        shortLabel: 'Médula espinal',
        x: 256,
        y: 264,
        role: 'target',
        region: 'Médula espinal',
      },
    ],
    edges: [
      {
        from: 'ht-rafe-r',
        to: 'ht-lim',
        label: 'Rafe-límbica',
        controlX: 206,
        controlY: 176,
      },
      {
        from: 'ht-lim',
        to: 'ht-front',
        label: 'Hacia corteza frontal',
        controlX: 118,
        controlY: 148,
      },
      {
        from: 'ht-lim',
        to: 'ht-par',
        label: 'Arco cingulado dorsal',
        controlX: 116,
        controlY: 64,
      },
      {
        from: 'ht-par',
        to: 'ht-occ',
        label: 'Extensión posterior',
        controlX: 300,
        controlY: 56,
      },
      {
        from: 'ht-rafe-c',
        to: 'ht-med',
        label: 'Vía descendente (rafespinal)',
        controlX: 252,
        controlY: 248,
      },
    ],
  },
  acetilcolina: {
    key: 'acetilcolina',
    title: 'Vías colinérgicas centrales',
    subtitle: 'Complejos del prosencéfalo basal (Meynert/septo) y pontomesencefálico (PPT/LDT)',
    color: '#34d399',
    viewBox: '0 0 420 280',
    nodes: [
      {
        id: 'ach-mey',
        label: 'Núcleo basal de Meynert',
        shortLabel: 'N. Meynert',
        x: 158,
        y: 160,
        role: 'origin',
        region: 'Prosencéfalo basal',
      },
      {
        id: 'ach-sep',
        label: 'Septo medial y banda diagonal',
        shortLabel: 'Septo medial',
        x: 156,
        y: 126,
        role: 'origin',
        region: 'Prosencéfalo basal',
      },
      {
        id: 'ach-ppt',
        label: 'Complejo PPT / LDT',
        shortLabel: 'PPT / LDT',
        x: 242,
        y: 186,
        role: 'origin',
        region: 'Unión pontomesencefálica',
      },
      {
        id: 'ach-front',
        label: 'Neocorteza frontal y prefrontal',
        shortLabel: 'Frontal',
        x: 86,
        y: 96,
        role: 'target',
        region: 'Lóbulo frontal',
      },
      {
        id: 'ach-par',
        label: 'Neocorteza parietal y occipital',
        shortLabel: 'Parieto-occipital',
        x: 292,
        y: 72,
        role: 'target',
        region: 'Corteza posterior',
      },
      {
        id: 'ach-hip',
        label: 'Hipocampo (vía fórnix)',
        shortLabel: 'Hipocampo',
        x: 244,
        y: 148,
        role: 'target',
        region: 'Lóbulo temporal medial',
      },
      {
        id: 'ach-tal',
        label: 'Tálamo',
        shortLabel: 'Tálamo',
        x: 212,
        y: 126,
        role: 'target',
        region: 'Diencéfalo',
      },
      {
        id: 'ach-tronco',
        label: 'Formación reticular y puente caudal',
        shortLabel: 'Puente / Bulbo',
        x: 248,
        y: 230,
        role: 'target',
        region: 'Tronco encefálico',
      },
    ],
    edges: [
      {
        from: 'ach-mey',
        to: 'ach-front',
        label: 'Basocortical anterior',
        controlX: 112,
        controlY: 138,
      },
      {
        from: 'ach-mey',
        to: 'ach-par',
        label: 'Basocortical dorsal',
        controlX: 112,
        controlY: 46,
      },
      {
        from: 'ach-sep',
        to: 'ach-hip',
        label: 'Septohipocampal',
        controlX: 204,
        controlY: 102,
      },
      {
        from: 'ach-ppt',
        to: 'ach-tal',
        label: 'Pontotalámica (activación/REM)',
        controlX: 224,
        controlY: 158,
      },
      {
        from: 'ach-ppt',
        to: 'ach-tronco',
        label: 'Proyección descendente',
        controlX: 246,
        controlY: 208,
      },
    ],
  },
  noradrenalina: {
    key: 'noradrenalina',
    title: 'Vías noradrenérgicas centrales',
    subtitle: 'Proyecciones divergentes del locus coeruleus (A6) y grupo tegmental lateral',
    color: '#fb923c',
    viewBox: '0 0 420 280',
    nodes: [
      {
        id: 'na-lc',
        label: 'Locus coeruleus (A6)',
        shortLabel: 'Locus coeruleus',
        x: 248,
        y: 196,
        role: 'origin',
        region: 'Protuberancia dorsal',
      },
      {
        id: 'na-haz',
        label: 'Haz noradrenérgico dorsal',
        shortLabel: 'Haz dorsal',
        x: 190,
        y: 146,
        role: 'relay',
        region: 'Diencéfalo',
      },
      {
        id: 'na-front',
        label: 'Corteza prefrontal',
        shortLabel: 'CPF',
        x: 78,
        y: 108,
        role: 'target',
        region: 'Lóbulo frontal',
      },
      {
        id: 'na-par',
        label: 'Corteza frontoparietal',
        shortLabel: 'Parietal',
        x: 212,
        y: 52,
        role: 'target',
        region: 'Corteza dorsal',
      },
      {
        id: 'na-occ',
        label: 'Corteza occipital',
        shortLabel: 'Occipital',
        x: 340,
        y: 114,
        role: 'target',
        region: 'Lóbulo occipital',
      },
      {
        id: 'na-hip',
        label: 'Hipocampo y amígdala',
        shortLabel: 'Hipocampo',
        x: 170,
        y: 178,
        role: 'target',
        region: 'Sistema límbico',
      },
      {
        id: 'na-cer',
        label: 'Cerebelo',
        shortLabel: 'Cerebelo',
        x: 314,
        y: 196,
        role: 'target',
        region: 'Fosa posterior',
      },
      {
        id: 'na-med',
        label: 'Médula espinal',
        shortLabel: 'Médula espinal',
        x: 256,
        y: 264,
        role: 'target',
        region: 'Médula espinal',
      },
    ],
    edges: [
      {
        from: 'na-lc',
        to: 'na-haz',
        label: 'Vía ascendente principal',
        controlX: 222,
        controlY: 168,
      },
      {
        from: 'na-haz',
        to: 'na-front',
        label: 'Modulación prefrontal',
        controlX: 124,
        controlY: 132,
      },
      {
        from: 'na-haz',
        to: 'na-par',
        label: 'Rama cortical dorsal',
        controlX: 114,
        controlY: 62,
      },
      {
        from: 'na-par',
        to: 'na-occ',
        label: 'Proyección posterior',
        controlX: 294,
        controlY: 54,
      },
      {
        from: 'na-haz',
        to: 'na-hip',
        label: 'Proyección límbica',
        controlX: 176,
        controlY: 164,
      },
      {
        from: 'na-lc',
        to: 'na-cer',
        label: 'Proyección cerebelosa',
        controlX: 282,
        controlY: 186,
      },
      {
        from: 'na-lc',
        to: 'na-med',
        label: 'Vía coeruleoespinal',
        controlX: 254,
        controlY: 232,
      },
    ],
  },
};
