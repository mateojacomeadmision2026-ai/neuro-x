import type { NeuralPathway } from '@/types/domain';

/**
 * 30 vías y circuitos neurales humanos documentados.
 * Las coordenadas de cada paso están diseñadas para un diagrama vertical del SNC
 * (x en 40..360 con línea media en x = 200; y en 30..430 de corteza arriba a médula abajo).
 */
export const NEURAL_PATHWAYS: NeuralPathway[] = [
  {
    id: 'corticoespinal-lateral',
    name: 'Vía corticoespinal lateral',
    group: 'Motora',
    direction: 'Descendente',
    origin:
      'Corteza motora primaria (giro precentral, área 4, incluidas células piramidales gigantes de Betz en capa V), corteza premotora, área motora suplementaria (área 6) y corteza parietal somatosensorial (áreas 3, 1, 2).',
    course:
      'Corona radiada → brazo posterior de la cápsula interna → tercio medio del pie del pedúnculo cerebral (mesencéfalo) → porción basilar de la protuberancia → pirámide bulbar → decusación piramidal → cordón lateral contralateral de la médula espinal.',
    synapses: [
      'Neurona motora superior (corteza motora) → interneuronas espinales o motoneuronas α/γ del asta anterior lateral (médula espinal contralateral)',
    ],
    decussation:
      'Aproximadamente el 85–90 % de las fibras decusan en la unión bulbomedular (decusación de las pirámides).',
    destination:
      'Motoneuronas α y γ del asta anterior (lámina IX) e interneuronas intermedias contralaterales, con especial densidad en los engrosamientos cervical y lumbosacro para musculatura distal.',
    functionSummary:
      'Controla los movimientos voluntarios finos, hábiles y fraccionados de las extremidades, en particular manos y dedos.',
    lesionEffects:
      'Por encima de la decusación piramidal: síndrome de neurona motora superior contralateral (hemiparesia/hemiplejia, espasticidad, hiperreflexia, clonus y signo de Babinski). Por debajo (médula espinal): los mismos signos pero ipsilaterales.',
    steps: [
      {
        label: 'Corteza motora primaria (M1)',
        level: 'Corteza cerebral',
        detail:
          'Somas de neuronas motoras superiores (capa V) organizados somatotópicamente en el giro precentral.',
        x: 112,
        y: 44,
      },
      {
        label: 'Brazo posterior de cápsula interna',
        level: 'Sustancia blanca',
        detail: 'Convergencia compacta de axones motores entre el tálamo y el núcleo lenticular.',
        x: 126,
        y: 122,
      },
      {
        label: 'Pedúnculo cerebral y puente',
        level: 'Mesencéfalo / Puente',
        detail:
          'Desciende por el tercio medio del pie peduncular y se fragmenta en fascículos en el puente basilar.',
        x: 142,
        y: 230,
      },
      {
        label: 'Decusación piramidal',
        level: 'Bulbo raquídeo caudal',
        detail:
          'Cruce del 85–90 % de las fibras hacia el lado contralateral en la unión bulbomedular.',
        x: 200,
        y: 326,
      },
      {
        label: 'Cordón lateral y asta anterior',
        level: 'Médula espinal',
        detail:
          'Sinapsis en la porción lateral del asta anterior contralateral para musculatura distal.',
        x: 274,
        y: 412,
      },
    ],
    atlasQuery: 'Corticospinal tract',
    refIds: ['openstax-13-2', 'nbk-538496', 'nbk-544267', 'nbk-556151', 'nbk-556132'],
  },
  {
    id: 'corticoespinal-anterior',
    name: 'Vía corticoespinal anterior (ventral)',
    group: 'Motora',
    direction: 'Descendente',
    origin:
      'Corteza motora primaria (región de representación de tronco y cintura escapular/pélvica), corteza premotora y área motora suplementaria.',
    course:
      'Corona radiada → brazo posterior de la cápsula interna → pedúnculo cerebral → puente → pirámide bulbar (sin cruzar en la decusación piramidal) → cordón anterior ipsilateral hasta niveles cervicales y torácicos superiores.',
    synapses: [
      'Neurona motora superior cortical → interneuronas comisurales y motoneuronas mediales del asta anterior (médula cervical y torácica)',
    ],
    decussation:
      'No cruza en el bulbo; la mayoría de sus fibras decusan de forma segmentaria a través de la comisura blanca anterior justo antes de hacer sinapsis (con proyecciones bilaterales).',
    destination:
      'Motoneuronas mediales del asta anterior (musculatura axial del tronco, cuello y proximal de las extremidades), principalmente hasta la médula torácica media.',
    functionSummary:
      'Coordina el control postural voluntario, la estabilidad del tronco y los movimientos bilaterales de la musculatura axial y proximal.',
    lesionEffects:
      'Su lesión unilateral suele producir un déficit motor axial discreto o transitorio debido a la abundante inervación bilateral de la musculatura del tronco.',
    steps: [
      {
        label: 'Corteza motora y premotora',
        level: 'Corteza cerebral',
        detail: 'Representación medial del tronco y cinturas en el giro precentral y área 6.',
        x: 132,
        y: 44,
      },
      {
        label: 'Cápsula interna (brazo posterior)',
        level: 'Sustancia blanca',
        detail: 'Acompaña inicialmente al contingente corticoespinal lateral.',
        x: 146,
        y: 126,
      },
      {
        label: 'Pirámide bulbar ipsilateral',
        level: 'Bulbo raquídeo',
        detail: 'El 10–15 % de las fibras piramidales continúa descendiendo sin decusar.',
        x: 164,
        y: 306,
      },
      {
        label: 'Cordón anterior medular',
        level: 'Médula cervical / torácica',
        detail:
          'Desciende junto a la fisura mediana anterior a nivel cervical y torácico superior.',
        x: 170,
        y: 372,
      },
      {
        label: 'Comisura blanca anterior y asta medial',
        level: 'Médula espinal',
        detail:
          'Cruce segmentario hacia motoneuronas mediales contralaterales (con ramas ipsilaterales).',
        x: 242,
        y: 416,
      },
    ],
    atlasQuery: 'Pyramid of medulla oblongata',
    refIds: ['openstax-13-2', 'nbk-544267', 'nbk-560721'],
  },
  {
    id: 'corticobulbar',
    name: 'Vía corticobulbar (corticonuclear)',
    group: 'Motora',
    direction: 'Descendente',
    origin:
      'Porción inferior/lateral del giro precentral (corteza motora primaria de cara, lengua, laringe y faringe) y campo ocular frontal.',
    course:
      'Corona radiada → rodilla de la cápsula interna → porción medial del pie del pedúnculo cerebral → tronco encefálico, desprendiendo fibras sucesivamente hacia los núcleos motores craneales.',
    synapses: [
      'Neurona motora superior cortical → interneuronas de la formación reticular o directamente motoneuronas de núcleos motores craneales (V, VII, IX, X, XI y XII)',
    ],
    decussation:
      'Inervación bilateral (fibras ipsilaterales y cruzadas) para la mayoría de los núcleos motores craneales; excepciones clínicas clásicas: porción inferior del núcleo facial (VII) y subnúcleo del geniogloso (XII), de predominio contralateral.',
    destination:
      'Núcleos motores de los pares craneales V (trigémino), VII (facial), ambiguo (IX, X), accesorio (XI) e hipogloso (XII), además de centros de la mirada conjugada.',
    functionSummary:
      'Gobierna los movimientos voluntarios de masticación, expresión facial, fonación, deglución, articulación del habla y movilidad lingual y cervical.',
    lesionEffects:
      'Lesión unilateral: parálisis facial central contralateral (respeta la frente y el cierre ocular por inervación bilateral superior) y leve desviación lingual hacia el lado débil. Lesión bilateral: parálisis seudobulbar (disartria espástica, disfagia, reflejo nauseoso/maseterino exaltado y labilidad emocional).',
    steps: [
      {
        label: 'Corteza motora lateral (cara)',
        level: 'Corteza cerebral',
        detail:
          'Zona ventral del giro precentral encargada de músculos craneofaciales y orofaríngeos.',
        x: 84,
        y: 62,
      },
      {
        label: 'Rodilla de la cápsula interna',
        level: 'Sustancia blanca',
        detail: 'Ubicación característica en el vértice anterior del brazo posterior capsular.',
        x: 132,
        y: 128,
      },
      {
        label: 'Pedúnculo cerebral medial',
        level: 'Mesencéfalo',
        detail: 'Fibras situadas medialmente al tracto corticoespinal.',
        x: 158,
        y: 206,
      },
      {
        label: 'Núcleos motores V y VII',
        level: 'Protuberancia',
        detail:
          'Proyección bilateral al V y VII superior; estrictamente contralateral al VII inferior.',
        x: 244,
        y: 266,
      },
      {
        label: 'Núcleo ambiguo y XII',
        level: 'Bulbo raquídeo',
        detail:
          'Inervación bilateral de deglución/fonación y predominio contralateral al geniogloso.',
        x: 256,
        y: 332,
      },
    ],
    atlasQuery: 'Corticobulbar tract',
    refIds: ['nbk-470353', 'nbk-585066', 'nbk-538496', 'nbk-556132'],
  },
  {
    id: 'espinotalamica-lateral',
    name: 'Vía espinotalámica lateral',
    group: 'Sensitiva',
    direction: 'Ascendente',
    origin:
      'Nociceptores y termorreceptores cutáneos y profundos → neuronas seudounipolares de los ganglios de la raíz dorsal (fibras Aδ mielinizadas finas y C amielínicas).',
    course:
      'Raíz dorsal → fascículo dorsolateral de Lissauer (asciende o desciende 1–2 segmentos) → asta dorsal (láminas I, II, IV y V) → decusación por comisura blanca anterior → cordón anterolateral contralateral → lemnisco espinal en tronco → tálamo (VPL) → cápsula interna → corteza S1.',
    synapses: [
      '1.ª neurona (GRD) → 2.ª neurona en asta dorsal (láminas I, IV–V)',
      '2.ª neurona → 3.ª neurona en núcleo ventral posterolateral (VPL) del tálamo',
      '3.ª neurona → corteza somatosensorial primaria (S1)',
    ],
    decussation:
      'Decusa en la médula espinal a través de la comisura blanca anterior, 1 a 2 segmentos por encima del nivel de entrada de la raíz dorsal.',
    destination:
      'Núcleo VPL del tálamo y giro poscentral (S1, áreas 3, 1 y 2) para localización discriminativa; ramas espinorreticulares/espinomesencefálicas proyectan a ínsula y cíngulo anterior para el componente afectivo.',
    functionSummary:
      'Transmite la sensibilidad termoalgésica (dolor agudo, dolor lento y temperatura) del tronco y las extremidades.',
    lesionEffects:
      'Lesión medular unilateral (p. ej., síndrome de Brown-Séquard): pérdida contralateral de dolor y temperatura comenzando 1–2 dermatomas por debajo del nivel lesional. Lesión de la comisura blanca anterior (siringomielia): anestesia termoalgésica bilateral suspendida «en capa».',
    steps: [
      {
        label: 'Ganglio de la raíz dorsal (GRD)',
        level: 'SNP / Médula espinal',
        detail: '1.ª neurona (fibras Aδ y C) conduce señales de nocicepción y temperatura.',
        x: 316,
        y: 416,
      },
      {
        label: 'Asta dorsal y decusación anterior',
        level: 'Médula espinal',
        detail:
          'Sinapsis en láminas I/IV–V y cruce por la comisura blanca anterior 1–2 niveles arriba.',
        x: 200,
        y: 382,
      },
      {
        label: 'Cordón anterolateral',
        level: 'Médula cervical',
        detail:
          'Ascenso contralateral organizado somatotópicamente (sacras laterales, cervicales mediales).',
        x: 126,
        y: 342,
      },
      {
        label: 'Lemnisco espinal',
        level: 'Tronco encefálico',
        detail:
          'Recorre la región dorsolateral del bulbo y el tegmento lateral pontomesencefálico.',
        x: 122,
        y: 238,
      },
      {
        label: 'Núcleo VPL del tálamo',
        level: 'Diencéfalo',
        detail: '2.ª sinapsis en el relevo somatosensorial talámico.',
        x: 142,
        y: 152,
      },
      {
        label: 'Corteza somatosensorial (S1)',
        level: 'Corteza cerebral',
        detail: 'Proyección al giro poscentral a través del brazo posterior de la cápsula interna.',
        x: 104,
        y: 46,
      },
    ],
    atlasQuery: 'Postcentral gyrus',
    refIds: ['nbk-544267', 'nbk-560721', 'openstax-13-2', 'nbk-538496'],
  },
  {
    id: 'espinotalamica-anterior',
    name: 'Vía espinotalámica anterior (ventral)',
    group: 'Sensitiva',
    direction: 'Ascendente',
    origin:
      'Mecanorreceptores de tacto grueso (protopático), presión y cosquilleo → neuronas del ganglio de la raíz dorsal (fibras Aβ y Aδ).',
    course:
      'Raíz dorsal → tracto de Lissauer (puede ascender varios segmentos) → asta dorsal → comisura blanca anterior → cordón anterior contralateral → se une al lemnisco espinal en el tronco → núcleo VPL talámico → brazo posterior de la cápsula interna → giro poscentral (S1).',
    synapses: [
      '1.ª neurona (GRD) → 2.ª neurona en asta dorsal medular (núcleo propio)',
      '2.ª neurona → 3.ª neurona en núcleo VPL del tálamo',
      '3.ª neurona → giro poscentral (S1)',
    ],
    decussation:
      'Decusa en la médula espinal por la comisura blanca anterior (1 a varios segmentos por encima de su ingreso).',
    destination:
      'Núcleo VPL del tálamo y corteza somatosensorial primaria (giro poscentral) contralateral.',
    functionSummary:
      'Conduce el tacto protopático (grueso, escasamente discriminativo) y la sensación de presión del cuerpo; junto con la vía espinotalámica lateral integra el sistema anterolateral.',
    lesionEffects:
      'La lesión aislada causa pérdida leve o incompleta del tacto grueso contralateral, porque la vía de la columna dorsal-lemnisco medial también transmite tacto discriminativo e ipsilateralmente compensa gran parte de la detección táctil.',
    steps: [
      {
        label: 'Receptores táctiles y GRD',
        level: 'SNP / Médula espinal',
        detail: '1.ª neurona recoge estímulos de tacto ligero no discriminativo y presión.',
        x: 310,
        y: 416,
      },
      {
        label: 'Núcleo propio y cruce anterior',
        level: 'Médula espinal',
        detail: 'Sinapsis en asta dorsal y decusación oblicua por la comisura blanca anterior.',
        x: 200,
        y: 376,
      },
      {
        label: 'Cordón anterior contralateral',
        level: 'Médula espinal',
        detail:
          'Ascenso por el funículo anterior antes de converger con la vía espinotalámica lateral.',
        x: 152,
        y: 326,
      },
      {
        label: 'Lemnisco espinal',
        level: 'Tronco encefálico',
        detail: 'Asciende lateralmente en bulbo, puente y mesencéfalo.',
        x: 138,
        y: 232,
      },
      {
        label: 'Núcleo VPL talámico y S1',
        level: 'Diencéfalo / Corteza',
        detail: 'Relevo en VPL y proyección final al giro poscentral contralateral.',
        x: 118,
        y: 52,
      },
    ],
    atlasQuery: 'Medulla oblongata',
    refIds: ['nbk-544267', 'nbk-560721', 'openstax-13-2'],
  },
  {
    id: 'columna-dorsal-lemnisco-medial',
    name: 'Vía de la columna dorsal-lemnisco medial',
    group: 'Sensitiva',
    direction: 'Ascendente',
    origin:
      'Mecanorreceptores encapsulados de adaptación rápida/lenta (Meissner, Pacini, Merkel, Ruffini) y propioceptores (husos musculares, órganos tendinosos de Golgi) → fibras Aβ/Ia gruesas y muy mielinizadas del GRD.',
    course:
      'Raíz dorsal → cordón posterior ipsilateral sin sinapsis: fascículo grácil (medial, niveles inferiores a T6) y fascículo cuneiforme (lateral, T6 y superiores) → núcleos grácil y cuneiforme en bulbo caudal → fibras arqueadas internas → decusación del lemnisco medial → lemnisco medial contralateral → VPL talámico → cápsula interna → giro poscentral (S1).',
    synapses: [
      '1.ª neurona (GRD) → 2.ª neurona en núcleos grácil y cuneiforme (bulbo raquídeo)',
      '2.ª neurona → 3.ª neurona en núcleo VPL del tálamo',
      '3.ª neurona → giro poscentral (S1)',
    ],
    decussation:
      'Decusa en el bulbo raquídeo caudal mediante las fibras arqueadas internas (decusación sensitiva o del lemnisco medial).',
    destination:
      'Corteza somatosensorial primaria (giro poscentral, áreas 3a, 3b, 1 y 2) contralateral.',
    functionSummary:
      'Transmite tacto epicrítico (discriminación entre dos puntos, estereognosia, grafestesia), sensibilidad vibratoria (palestesia) y propiocepción consciente.',
    lesionEffects:
      'Lesión medular (por debajo del bulbo): pérdida ipsilateral de vibración, propiocepción y tacto fino (ataxia sensitiva, signo de Romberg positivo). Lesión del lemnisco medial, tálamo o S1: pérdida contralateral. Puede afectarse en deficiencia de vitamina B₁₂, tabes dorsal o esclerosis múltiple.',
    steps: [
      {
        label: 'Ganglio de la raíz dorsal',
        level: 'SNP / Médula espinal',
        detail: 'Fibras Aβ gruesas mielinizadas ingresan por la división medial de la raíz dorsal.',
        x: 304,
        y: 416,
      },
      {
        label: 'Fascículos grácil y cuneiforme',
        level: 'Médula espinal (posterior)',
        detail:
          'Ascenso ipsilateral directo; grácil lleva miembro inferior y cuneiforme el superior.',
        x: 264,
        y: 364,
      },
      {
        label: 'Núcleos grácil y cuneiforme',
        level: 'Bulbo raquídeo caudal',
        detail: 'Primera sinapsis; emisión de fibras arqueadas internas.',
        x: 248,
        y: 318,
      },
      {
        label: 'Decusación sensitiva',
        level: 'Bulbo raquídeo',
        detail: 'Cruce en la línea media para formar el lemnisco medial contralateral.',
        x: 200,
        y: 296,
      },
      {
        label: 'Lemnisco medial → VPL',
        level: 'Tronco / Diencéfalo',
        detail: 'Ascenso contralateral y segunda sinapsis en el núcleo VPL del tálamo.',
        x: 152,
        y: 160,
      },
      {
        label: 'Giro poscentral (S1)',
        level: 'Corteza cerebral',
        detail: 'Integración somatotópica del tacto fino y la posición articular.',
        x: 108,
        y: 44,
      },
    ],
    atlasQuery: 'Medial lemniscus',
    refIds: ['nbk-544267', 'nbk-560721', 'openstax-13-2', 'nbk-499849'],
  },
  {
    id: 'espinocerebelosa-posterior',
    name: 'Vía espinocerebelosa posterior (dorsal)',
    group: 'Sensitiva',
    direction: 'Ascendente',
    origin:
      'Husos musculares, órganos tendinosos de Golgi y receptores articulares de tronco inferior y extremidad inferior → fibras Ia, Ib y II del GRD.',
    course:
      'Fibras inferiores a L2 ascienden por el fascículo grácil hasta el núcleo torácico posterior (columna de Clarke, C8–L2) → axones de 2.ª neurona ascienden ipsilateralmente por el borde posterolateral del cordón lateral → ingresan al cerebelo por el pedúnculo cerebeloso inferior (cuerpo restiforme).',
    synapses: [
      '1.ª neurona (GRD) → 2.ª neurona en columna de Clarke (lámina VII, C8–L2)',
      '2.ª neurona → fibras musgosas en la corteza cerebelosa (vermis y zona intermedia)',
    ],
    decussation: 'No decusa; permanece estrictamente ipsilateral.',
    destination:
      'Corteza del espinocerebelo (vermis y hemisferio intermedio/paravermis) ipsilateral, terminando como fibras musgosas.',
    functionSummary:
      'Transmite propiocepción inconsciente precisa y rápida de músculos individuales del tronco inferior y miembros inferiores para el ajuste automático de la postura y la marcha.',
    lesionEffects:
      'Ataxia cerebelosa ipsilateral de la extremidad inferior (dismetría e inestabilidad de la marcha) sin pérdida de la propiocepción consciente.',
    steps: [
      {
        label: 'Propioceptores y GRD (L2–S5)',
        level: 'SNP / Médula lumbar',
        detail: 'Señales de longitud y tensión muscular de extremidad inferior y tronco bajo.',
        x: 298,
        y: 416,
      },
      {
        label: 'Columna de Clarke (C8–L2)',
        level: 'Médula toracolumbar',
        detail: 'Sinapsis ipsilateral en el núcleo torácico posterior (lámina VII).',
        x: 266,
        y: 368,
      },
      {
        label: 'Cordón posterolateral',
        level: 'Médula cervical / Bulbo',
        detail: 'Asciende periféricamente sin cruzar la línea media.',
        x: 268,
        y: 318,
      },
      {
        label: 'Pedúnculo cerebeloso inferior',
        level: 'Bulbo / Puente',
        detail: 'Entrada ipsilateral hacia la fosa posterior.',
        x: 296,
        y: 280,
      },
      {
        label: 'Corteza espinocerebelosa',
        level: 'Cerebelo',
        detail: 'Terminación como fibras musgosas en vermis y paravermis ipsilaterales.',
        x: 334,
        y: 260,
      },
    ],
    atlasQuery: 'Inferior cerebellar peduncle',
    refIds: ['nbk-544267', 'openstax-13-2', 'nbk-560721'],
  },
  {
    id: 'espinocerebelosa-anterior',
    name: 'Vía espinocerebelosa anterior (ventral)',
    group: 'Sensitiva',
    direction: 'Ascendente',
    origin:
      'Órganos tendinosos de Golgi e interneuronas espinales (células limitantes espinales) de los segmentos lumbosacros.',
    course:
      '1.ª neurona (GRD) → asta dorsal/zona intermedia lumbosacra → 2.ª neurona cruza por la comisura blanca anterior → asciende por la periferia del cordón anterolateral contralateral hasta la unión pontomesencefálica → entra por el pedúnculo cerebeloso superior → la mayoría de fibras vuelve a cruzar dentro del cerebelo.',
    synapses: [
      '1.ª neurona (GRD) → 2.ª neurona en láminas V–VII lumbosacras',
      '2.ª neurona → corteza espinocerebelosa (fibras musgosas)',
    ],
    decussation:
      'Doble decusación (en la comisura blanca anterior medular y nuevamente en el interior del cerebelo tras ingresar por el pedúnculo cerebeloso superior), resultando en una proyección neta ipsilateral.',
    destination:
      'Corteza del vermis y zona intermedia del cerebelo (lado ipsilateral al miembro de origen).',
    functionSummary:
      'Informa al cerebelo de la actividad integrada de la extremidad inferior y del estado interno de las interneuronas reflejas y vías descendentes (copia eferente espinal).',
    lesionEffects:
      'Contribuye a ataxia ipsilateral de la extremidad inferior (rara vez lesionada de manera aislada; suele acompañarse de afectación del tracto espinocerebeloso posterior).',
    steps: [
      {
        label: 'Aferentes lumbosacras e interneuronas',
        level: 'Médula lumbosacra',
        detail: 'Integra señales de órganos tendinosos de Golgi y estado motor interneuronal.',
        x: 288,
        y: 414,
      },
      {
        label: 'Primera decusación medular',
        level: 'Médula espinal',
        detail: 'Cruza la línea media por la comisura blanca anterior.',
        x: 200,
        y: 384,
      },
      {
        label: 'Cordón anterolateral',
        level: 'Médula / Tronco',
        detail:
          'Asciende contralateralmente a través de bulbo y protuberancia hasta el mesencéfalo bajo.',
        x: 126,
        y: 300,
      },
      {
        label: 'Pedúnculo cerebeloso superior',
        level: 'Puente rostral',
        detail: 'Ingresa al cerebelo curvándose sobre el pedúnculo cerebeloso superior.',
        x: 146,
        y: 236,
      },
      {
        label: 'Segunda decusación y cerebelo',
        level: 'Cerebelo',
        detail: 'Recruce intracerebeloso hacia la corteza espinocerebelosa ipsilateral al origen.',
        x: 326,
        y: 256,
      },
    ],
    atlasQuery: 'Superior cerebellar peduncle',
    refIds: ['nbk-544267', 'openstax-13-2'],
  },
  {
    id: 'cuneocerebelosa',
    name: 'Vía cuneocerebelosa',
    group: 'Sensitiva',
    direction: 'Ascendente',
    origin:
      'Propioceptores (husos musculares y órganos tendinosos de Golgi) del miembro superior y el cuello (segmentos C1–T6, por encima del nivel de la columna de Clarke).',
    course:
      'GRD → fascículo cuneiforme ipsilateral → núcleo cuneiforme accesorio (lateral) en el bulbo raquídeo → fibras arqueadas externas posteriores → pedúnculo cerebeloso inferior ipsilateral → cerebelo.',
    synapses: [
      '1.ª neurona (GRD) → 2.ª neurona en núcleo cuneiforme accesorio (bulbo)',
      '2.ª neurona → corteza espinocerebelosa ipsilateral (fibras musgosas)',
    ],
    decussation: 'No decusa; vía estrictamente ipsilateral.',
    destination: 'Corteza cerebelosa (lóbulo anterior y zona intermedia/vermis) ipsilateral.',
    functionSummary:
      'Equivalente para la extremidad superior y el cuello de la vía espinocerebelosa posterior: conduce propiocepción inconsciente de alta fidelidad al cerebelo.',
    lesionEffects:
      'Su interrupción en el bulbo lateral o pedúnculo cerebeloso inferior contribuye a ataxia ipsilateral del brazo (como ocurre en el síndrome bulbar lateral de Wallenberg).',
    steps: [
      {
        label: 'Propioceptores y GRD (C1–T6)',
        level: 'SNP / Médula cervical',
        detail: 'Recoge información propioceptiva de músculos y articulaciones de brazo y cuello.',
        x: 298,
        y: 382,
      },
      {
        label: 'Fascículo cuneiforme',
        level: 'Médula cervical',
        detail: 'Ascenso ipsilateral por la porción lateral del cordón posterior.',
        x: 266,
        y: 350,
      },
      {
        label: 'Núcleo cuneiforme accesorio',
        level: 'Bulbo raquídeo',
        detail:
          'Homólogo bulbar de la columna de Clarke; origina fibras arqueadas externas posteriores.',
        x: 268,
        y: 314,
      },
      {
        label: 'Pedúnculo cerebeloso inferior',
        level: 'Bulbo / Cerebelo',
        detail: 'Ingresa al cerebelo ipsilateral sin cruzar la línea media.',
        x: 300,
        y: 280,
      },
      {
        label: 'Corteza espinocerebelosa',
        level: 'Cerebelo',
        detail: 'Proyección ipsilateral para calibrar la coordinación del miembro superior.',
        x: 334,
        y: 258,
      },
    ],
    atlasQuery: 'Inferior cerebellar peduncle',
    refIds: ['nbk-544267', 'openstax-13-2'],
  },
  {
    id: 'trigeminotalamica-anterior',
    name: 'Vía trigeminotalámica anterior (lemnisco trigeminal)',
    group: 'Sensitiva',
    direction: 'Ascendente',
    origin:
      'Nociceptores, termorreceptores y receptores táctiles de la hemicara, córnea, mucosa oral/nasal y meninges anteriores → ganglio trigeminal (de Gasser, NC V; pequeñas contribuciones de VII, IX y X).',
    course:
      'Raíz sensitiva del V (puente) → desciende ipsilateralmente por el tracto espinal del trigémino hasta bulbo/C2 → sinapsis en el núcleo espinal del V (especialmente subnúcleo caudal) → decusación → tracto trigeminotalámico anterior contralateral → núcleo VPM del tálamo → cápsula interna → giro poscentral inferior.',
    synapses: [
      '1.ª neurona (ganglio trigeminal) → 2.ª neurona en núcleo espinal del trigémino (y sensitivo principal)',
      '2.ª neurona → 3.ª neurona en núcleo ventral posteromedial (VPM) del tálamo',
      '3.ª neurona → región facial de la corteza somatosensorial primaria (S1)',
    ],
    decussation:
      'Decusa en el bulbo raquídeo y la protuberancia inmediatamente tras salir del núcleo espinal del trigémino.',
    destination:
      'Porción inferolateral (representación facial) del giro poscentral (S1) contralateral.',
    functionSummary:
      'Transmite la sensibilidad termoalgésica y el tacto protopático de la cara y estructuras craneales anteriores.',
    lesionEffects:
      'Lesión del tracto/núcleo espinal en el bulbo lateral: pérdida ipsilateral de dolor y temperatura facial (combinada con pérdida corporal contralateral en el síndrome de Wallenberg). Lesión superior (tracto trigeminotalámico anterior o VPM): pérdida termoalgésica facial contralateral.',
    steps: [
      {
        label: 'Ganglio trigeminal (NC V)',
        level: 'SNP / Puente',
        detail:
          'Somas de 1.ª neurona para las ramas oftálmica (V1), maxilar (V2) y mandibular (V3).',
        x: 326,
        y: 266,
      },
      {
        label: 'Tracto y núcleo espinal del V',
        level: 'Bulbo raquídeo / C2',
        detail: 'Descenso ipsilateral y sinapsis en el subnúcleo caudal para dolor y temperatura.',
        x: 274,
        y: 328,
      },
      {
        label: 'Decusación bulbar',
        level: 'Bulbo raquídeo',
        detail:
          'Los axones de 2.ª neurona cruzan la línea media formando el lemnisco trigeminal ventral.',
        x: 200,
        y: 304,
      },
      {
        label: 'Ascenso tegmental contralateral',
        level: 'Puente / Mesencéfalo',
        detail: 'Asciende adyacente al lemnisco medial y al lemnisco espinal.',
        x: 138,
        y: 222,
      },
      {
        label: 'Núcleo VPM del tálamo',
        level: 'Diencéfalo',
        detail: 'Relevo talámico específico para la sensibilidad somática craneofacial.',
        x: 150,
        y: 154,
      },
      {
        label: 'Giro poscentral (región facial)',
        level: 'Corteza cerebral',
        detail: 'Corteza S1 lateral contralateral.',
        x: 88,
        y: 62,
      },
    ],
    atlasQuery: 'Sensory root of trigeminal nerve',
    refIds: ['nbk-470353', 'nbk-585066', 'openstax-13-4', 'nbk-560787'],
  },
  {
    id: 'visual-retino-geniculo-estriada',
    name: 'Vía visual retino-genículo-estriada',
    group: 'Sensorial especial',
    direction: 'Ascendente',
    origin:
      'Fotorreceptores (conos y bastones) → células bipolares → células ganglionares de la retina.',
    course:
      'Nervio óptico (II) → quiasma óptico → tracto óptico → núcleo geniculado lateral (NGL) del tálamo → radiaciones ópticas (asa de Meyer temporal para campo superior; haz parietal para campo inferior) → corteza visual primaria (V1, surco calcarino).',
    synapses: [
      'Fotorreceptores → células bipolares → células ganglionares (retina)',
      'Células ganglionares → núcleo geniculado lateral (NGL, 6 capas) del tálamo',
      'NGL → corteza visual primaria (V1, capa IVc)',
    ],
    decussation:
      'Hemidecusación en el quiasma óptico: cruzan las fibras de la hemirretina nasal (campo visual temporal), mientras que las de la hemirretina temporal (campo nasal) continúan ipsilaterales.',
    destination:
      'Corteza visual primaria o estriada (V1, área 17 de Brodmann) en ambos labios del surco calcarino del lóbulo occipital.',
    functionSummary:
      'Conduce con organización retinotópica la información visual de forma, color, agudeza y movimiento hacia el procesamiento consciente cortical.',
    lesionEffects:
      'Nervio óptico: ceguera monocular ipsilateral. Quiasma óptico: hemianopsia bitemporal. Tracto óptico o V1: hemianopsia homónima contralateral (con respeto macular frecuente en lesiones vasculares de V1). Asa de Meyer temporal: cuadrantanopsia superior homónima contralateral.',
    steps: [
      {
        label: 'Retina y nervio óptico (II)',
        level: 'Órgano receptor / NC II',
        detail: 'Axones de células ganglionares salen por la papila óptica.',
        x: 294,
        y: 238,
      },
      {
        label: 'Quiasma óptico',
        level: 'Diencéfalo basal',
        detail:
          'Decusan las fibras nasales; cada tracto óptico reúne el hemicampo visual contralateral.',
        x: 200,
        y: 196,
      },
      {
        label: 'Tracto óptico',
        level: 'Diencéfalo',
        detail: 'Rodea el pedúnculo cerebral en dirección al tálamo posterior.',
        x: 146,
        y: 170,
      },
      {
        label: 'Núcleo geniculado lateral (NGL)',
        level: 'Tálamo',
        detail: 'Segregación en 6 capas (magnocelulares 1–2 y parvocelulares 3–6) por ojo.',
        x: 128,
        y: 140,
      },
      {
        label: 'Radiaciones ópticas',
        level: 'Sustancia blanca',
        detail:
          'División en haz parietal (labio superior calcarino) y asa de Meyer temporal (labio inferior).',
        x: 96,
        y: 96,
      },
      {
        label: 'Corteza visual primaria (V1)',
        level: 'Lóbulo occipital',
        detail:
          'Surco calcarino (área 17) con representación retinotópica invertida y magnificada de la fóvea.',
        x: 118,
        y: 44,
      },
    ],
    atlasQuery: 'Optic radiation',
    refIds: ['nbk-470353', 'nbk-585066', 'openstax-13-4', 'nbk-538496'],
  },
  {
    id: 'auditiva-central',
    name: 'Vía auditiva central',
    group: 'Sensorial especial',
    direction: 'Ascendente',
    origin:
      'Células ciliadas del órgano de Corti (cóclea) → neuronas bipolares del ganglio espiral (división coclear del NC VIII).',
    course:
      'Nervio coclear → núcleos cocleares dorsal y ventral (unión bulboprotuberancial) → cuerpo trapezoide y complejo olivar superior (bilateral) → lemnisco lateral → colículo inferior (mesencéfalo) → brazo del colículo inferior → núcleo geniculado medial (NGM) → radiación acústica → corteza auditiva primaria (A1).',
    synapses: [
      'Ganglio espiral → núcleos cocleares dorsal y ventral',
      'Núcleos cocleares → complejo olivar superior (bilateral, relevante para localización sonora)',
      'Lemnisco lateral → colículo inferior',
      'Colículo inferior → núcleo geniculado medial (NGM) → corteza A1',
    ],
    decussation:
      'Decusación parcial a múltiples niveles (cuerpo trapezoide, comisura del lemnisco lateral y comisura del colículo inferior), por lo que la representación central es bilateral con ligero predominio contralateral.',
    destination:
      'Corteza auditiva primaria (A1, giros temporales transversos de Heschl, áreas 41 y 42 de Brodmann) con organización tonotópica.',
    functionSummary:
      'Procesa frecuencia (tonotopía), intensidad, estructura temporal y localización espacial del sonido mediante diferencias interaurales de tiempo e intensidad.',
    lesionEffects:
      'Lesión periférica (cóclea, NC VIII o núcleos cocleares): hipoacusia neurosensorial unilateral ipsilateral. Lesión central supranuclear unilateral: no causa sordera completa por la proyección bilateral, sino dificultades sutiles para localizar sonidos en el espacio o comprender en ruido.',
    steps: [
      {
        label: 'Cóclea y ganglio espiral (VIII)',
        level: 'Oído interno / NC VIII',
        detail:
          'Transducción mecánica en el órgano de Corti y envío por el nervio vestibulococlear.',
        x: 328,
        y: 288,
      },
      {
        label: 'Núcleos cocleares',
        level: 'Unión bulboprotuberancial',
        detail: 'Relevo obligatorio ipsilateral (dorsal y ventral).',
        x: 268,
        y: 278,
      },
      {
        label: 'Complejo olivar superior',
        level: 'Protuberancia',
        detail: 'Primer sitio de integración binaural tras cruce parcial por el cuerpo trapezoide.',
        x: 200,
        y: 256,
      },
      {
        label: 'Lemnisco lateral y colículo inferior',
        level: 'Mesencéfalo',
        detail: 'Relevo integrador y reflejo de orientación acústica.',
        x: 148,
        y: 204,
      },
      {
        label: 'Núcleo geniculado medial (NGM)',
        level: 'Tálamo',
        detail: 'Relevo talámico auditivo hacia la cápsula interna sublenticular.',
        x: 138,
        y: 148,
      },
      {
        label: 'Corteza auditiva primaria (A1)',
        level: 'Lóbulo temporal',
        detail: 'Giros temporales transversos de Heschl (áreas 41–42) con mapa tonotópico.',
        x: 88,
        y: 66,
      },
    ],
    atlasQuery: 'Acoustic radiation',
    refIds: ['nbk-470353', 'nbk-585066', 'openstax-13-4', 'nbk-538496'],
  },
  {
    id: 'olfatoria',
    name: 'Vía olfatoria',
    group: 'Sensorial especial',
    direction: 'Ascendente',
    origin:
      'Neuronas receptoras olfatorias bipolares del epitelio olfatorio nasal (capaces de regeneración continua a partir de células basales).',
    course:
      'Filetes del nervio olfatorio (NC I) atraviesan la lámina cribosa del etmoides → glomérulos del bulbo olfatorio → tracto olfatorio → trígono y estría olfatoria lateral → corteza olfatoria primaria (sin relevo talámico previo); posteriormente proyecta a corteza orbitofrontal (vía núcleo dorsomedial del tálamo) y al sistema límbico.',
    synapses: [
      'Neuronas receptoras olfatorias → células mitrales y en penacho (glomérulos del bulbo olfatorio)',
      'Células mitrales/en penacho → corteza olfatoria primaria (piriforme, amígdala y entorrinal)',
    ],
    decussation:
      'Principalmente ipsilateral hacia la corteza olfatoria primaria (existen pequeñas interconexiones entre bulbos vía núcleo olfatorio anterior y comisura anterior).',
    destination:
      'Corteza piriforme, corteza periamigdalina, amígdala corticomedial, tubérculo olfatorio y corteza entorrinal; discriminación consciente en la corteza orbitofrontal.',
    functionSummary:
      'Única vía sensorial que alcanza la corteza cerebral sin un relevo talámico obligado previo; explica la estrecha evocación emocional y mnésica asociada a los olores.',
    lesionEffects:
      'Anosmia o hiposmia ipsilateral tras cizallamiento de filetes en la lámina cribosa por traumatismo craneoencefálico, infecciones virales o meningiomas del surco olfatorio. La irritación del uncus (corteza piriforme) puede originar crisis epilépticas focales con alucinaciones olfatorias (crisis uncinadas).',
    steps: [
      {
        label: 'Epitelio olfatorio y NC I',
        level: 'Mucosa nasal / Lámina cribosa',
        detail: 'Quimiorreceptores bipolares proyectan axones amielínicos por la lámina cribosa.',
        x: 200,
        y: 238,
      },
      {
        label: 'Bulbo olfatorio',
        level: 'Telencéfalo basal',
        detail: 'Convergencia glomerular sobre células mitrales y en penacho.',
        x: 168,
        y: 192,
      },
      {
        label: 'Tracto y estría olfatoria lateral',
        level: 'Base frontal',
        detail: 'Conducción ipsilateral directa sin pasar por el tálamo.',
        x: 144,
        y: 142,
      },
      {
        label: 'Corteza piriforme y amígdala',
        level: 'Lóbulo temporal medial',
        detail: 'Corteza olfatoria primaria e integración emocional y mnésica directa.',
        x: 112,
        y: 92,
      },
      {
        label: 'Corteza orbitofrontal',
        level: 'Lóbulo frontal',
        detail:
          'Identificación consciente y sabor (vía directa y vía núcleo dorsomedial del tálamo).',
        x: 148,
        y: 44,
      },
    ],
    atlasQuery: 'Olfactory nerve (I)',
    refIds: ['nbk-470353', 'openstax-13-4', 'nbk-557861', 'nbk-537247'],
  },
  {
    id: 'gustativa',
    name: 'Vía gustativa',
    group: 'Sensorial especial',
    direction: 'Ascendente',
    origin:
      'Células receptoras de las papilas gustativas → ganglio geniculado (NC VII, dos tercios anteriores de la lengua vía cuerda del tímpano), ganglio inferior del glosofaríngeo (NC IX, tercio posterior) y ganglio inferior del vago (NC X, epiglotis).',
    course:
      'Nervios VII, IX y X → tracto solitario → porción rostral (gustativa) del núcleo del tracto solitario (bulbo/puente bajo) → ascenso predominantemente ipsilateral por el tracto tegmental central → núcleo VPM parvocelular (VPMpc) del tálamo → ínsula anterior y opérculo frontal.',
    synapses: [
      '1.ª neurona (ganglios de VII, IX y X) → 2.ª neurona en núcleo del tracto solitario (porción rostral)',
      '2.ª neurona → 3.ª neurona en núcleo VPMpc del tálamo',
      '3.ª neurona → corteza gustativa primaria (ínsula anterior y opérculo frontal)',
    ],
    decussation:
      'Predominantemente ipsilateral desde el núcleo del tracto solitario hasta la corteza gustativa (en humanos se describe proyección mayoritariamente ipsilateral, con menor componente bilateral).',
    destination:
      'Ínsula anterior y opérculo frontal (corteza gustativa primaria, área 43); proyección secundaria a corteza orbitofrontal (integración con olfato para el sabor).',
    functionSummary:
      'Codifica las cinco cualidades gustativas básicas (dulce, salado, ácido, amargo y umami) y coordina reflejos salivales y viscerales.',
    lesionEffects:
      'Ageusia o hipogeusia ipsilateral en el territorio correspondiente (p. ej., dos tercios anteriores de la lengua en lesiones del NC VII proximales a la cuerda del tímpano).',
    steps: [
      {
        label: 'Ganglios de VII, IX y X',
        level: 'SNP / Pares craneales',
        detail: 'Aferencias gustativas de lengua y epiglotis ingresan al tronco encefálico.',
        x: 312,
        y: 332,
      },
      {
        label: 'Núcleo del tracto solitario (rostral)',
        level: 'Bulbo raquídeo',
        detail: 'Núcleo gustativo; primera sinapsis central y origen de reflejos autonómicos.',
        x: 248,
        y: 304,
      },
      {
        label: 'Tracto tegmental central',
        level: 'Protuberancia / Mesencéfalo',
        detail: 'Ascenso predominantemente ipsilateral por el tegmento del tronco.',
        x: 246,
        y: 224,
      },
      {
        label: 'Núcleo VPMpc del tálamo',
        level: 'Diencéfalo',
        detail: 'División medial parvocelular del VPM dedicada al gusto.',
        x: 252,
        y: 148,
      },
      {
        label: 'Ínsula anterior y opérculo frontal',
        level: 'Corteza cerebral',
        detail: 'Percepción consciente de las cualidades gustativas básicas.',
        x: 292,
        y: 66,
      },
    ],
    atlasQuery: 'Insula',
    refIds: ['nbk-470353', 'nbk-585066', 'openstax-13-4', 'nbk-538496'],
  },
  {
    id: 'vestibular-central',
    name: 'Vía vestibular central',
    group: 'Sensorial especial',
    direction: 'Ascendente',
    origin:
      'Células ciliadas de los conductos semicirculares (aceleración angular), utrículo y sáculo (aceleración lineal y gravedad) → ganglio vestibular de Scarpa (NC VIII).',
    course:
      'División vestibular del NC VIII → complejo nuclear vestibular (núcleos superior, medial, lateral e inferior en la unión bulboprotuberancial; algunas fibras alcanzan directamente el vestibulocerebelo por el PCI) → proyecciones bilaterales al tálamo (VPL/VPI) → corteza parietoinsular vestibular (PIVC), además de conexiones con FLM y médula.',
    synapses: [
      'Ganglio vestibular → núcleos vestibulares (puente/bulbo)',
      'Núcleos vestibulares → tálamo (complejo VPL/VPI, bilateral) → corteza vestibular (PIVC)',
    ],
    decussation:
      'Proyección talamocortical bilateral (con predominio contralateral al estímulo); las conexiones reflejas oculomotoras y espinales son bilaterales o ipsilaterales según el núcleo.',
    destination:
      'Corteza parietoinsular vestibular (ínsula posterior y opérculo parietal), lóbulo floculonodular del cerebelo, núcleos oculomotores (vía FLM) y médula espinal.',
    functionSummary:
      'Integra la orientación espacial de la cabeza, el equilibrio, la percepción de la verticalidad y la estabilización de la mirada durante el movimiento.',
    lesionEffects:
      'Lesión periférica: vértigo rotatorio intenso, nistagmo horizonto-rotatorio unidireccional inhibible con la fijación y desequilibrio. Lesión central: nistagmo bidireccional o vertical que no suprime con la fijación, ataxia troncal grave y signos asociados de tronco.',
    steps: [
      {
        label: 'Laberinto y ganglio de Scarpa',
        level: 'Oído interno / NC VIII',
        detail: 'Detecta aceleraciones angulares y lineales de la cabeza.',
        x: 326,
        y: 288,
      },
      {
        label: 'Complejo nuclear vestibular',
        level: 'Unión bulboprotuberancial',
        detail:
          'Cuatro núcleos (superior, medial, lateral e inferior) integran señales y envían rama cerebelosa.',
        x: 258,
        y: 274,
      },
      {
        label: 'Proyección ascendente (FLM / tronco)',
        level: 'Puente / Mesencéfalo',
        detail: 'Conecta bilateralmente con núcleos III, IV y VI y asciende hacia el tálamo.',
        x: 176,
        y: 206,
      },
      {
        label: 'Tálamo (complejo VPL / VPI)',
        level: 'Diencéfalo',
        detail: 'Integra señales vestibulares con aferencias propioceptivas cervicales y visuales.',
        x: 146,
        y: 148,
      },
      {
        label: 'Corteza parietoinsular (PIVC)',
        level: 'Corteza cerebral',
        detail: 'Procesamiento consciente del movimiento propio, equilibrio y verticalidad.',
        x: 102,
        y: 66,
      },
    ],
    atlasQuery: 'Vestibular nuclei',
    refIds: ['nbk-470353', 'nbk-585066', 'openstax-13-4', 'nbk-538496'],
  },
  {
    id: 'via-directa-ganglios-basales',
    name: 'Vía directa de los ganglios basales',
    group: 'Circuito integrador',
    direction: 'Recíproco',
    origin:
      'Corteza cerebral (motora, premotora, somatosensorial y asociativa), modulada por aferencias dopaminérgicas de la sustancia negra pars compacta (receptores D₁ excitadores).',
    course:
      'Corteza (+ glutamato) → estriado (neuronas espinosas medianas D₁) → globo pálido interno / sustancia negra pars reticulata (GPi/SNr, – GABA/sustancia P) → tálamo (núcleos ventral anterior y ventral lateral, – GABA) → corteza motora/premotora (+ glutamato).',
    synapses: [
      'Corteza → estriado D₁ (excitadora, glutamato)',
      'Estriado D₁ → GPi/SNr (inhibidora, GABA/sustancia P)',
      'GPi/SNr → tálamo VA/VL (inhibidora tónica, GABA; desinhibida)',
      'Tálamo VA/VL → corteza frontal motora (excitadora, glutamato)',
    ],
    decussation:
      'Circuito intrahemisférico ipsilateral (su efecto motor se expresa contralateralmente a través de la vía corticoespinal).',
    destination: 'Área motora suplementaria, corteza premotora y corteza prefrontal ipsilaterales.',
    functionSummary:
      'Mediante doble inhibición (desinhibición talámica), facilita el inicio y la ejecución del programa motor deseado.',
    lesionEffects:
      'En la enfermedad de Parkinson, la pérdida de dopamina nigroestriada reduce la activación D₁ de esta vía (y desinhibe la indirecta), produciendo excesiva inhibición talámica, hipocinesia y bradicinesia.',
    steps: [
      {
        label: 'Corteza motora / premotora (+)',
        level: 'Corteza cerebral',
        detail: 'Envía señal glutamatérgica excitadora al putamen/estriado.',
        x: 118,
        y: 48,
      },
      {
        label: 'Estriado — neuronas D₁ (–)',
        level: 'Ganglios basales',
        detail: 'Modulado positivamente por dopamina (SNc); proyecta fibras GABAérgicas directas.',
        x: 92,
        y: 122,
      },
      {
        label: 'GPi / SNr (desinhibido)',
        level: 'Ganglios basales / Mesencéfalo',
        detail: 'Reduce su descarga inhibidora tónica sobre el tálamo.',
        x: 156,
        y: 188,
      },
      {
        label: 'Tálamo VA / VL (+)',
        level: 'Diencéfalo',
        detail: 'Liberado de la inhibición, incrementa su impulso excitador.',
        x: 244,
        y: 146,
      },
      {
        label: 'Retorno a corteza frontal',
        level: 'Corteza cerebral',
        detail: 'Refuerza y facilita la ejecución del movimiento seleccionado.',
        x: 268,
        y: 58,
      },
    ],
    atlasQuery: 'Putamen',
    refIds: ['nbk-470193', 'openstax-13-2', 'nbk-538496', 'nbk-539894'],
  },
  {
    id: 'via-indirecta-ganglios-basales',
    name: 'Vía indirecta de los ganglios basales',
    group: 'Circuito integrador',
    direction: 'Recíproco',
    origin:
      'Corteza cerebral, proyectando sobre neuronas espinosas medianas del estriado que expresan receptores dopaminérgicos D₂ (inhibidores) y A₂A.',
    course:
      'Corteza (+ Glu) → estriado D₂ (– GABA/encefalina) → globo pálido externo (GPe, – GABA) → núcleo subtalámico (NST, + Glu) → GPi/SNr (– GABA) → tálamo VA/VL → corteza frontal.',
    synapses: [
      'Corteza → estriado D₂ (excitadora, glutamato)',
      'Estriado D₂ → GPe (inhibidora, GABA/encefalina)',
      'GPe → núcleo subtalámico (inhibidora, GABA; desinhibido)',
      'NST → GPi/SNr (excitadora, glutamato)',
      'GPi/SNr → tálamo VA/VL (inhibidora reforzada, GABA)',
    ],
    decussation:
      'Circuito ipsilateral; controla el hemicuerpo contralateral a través de las proyecciones corticales descendentes.',
    destination:
      'Corteza premotora y área motora suplementaria ipsilaterales (menor activación talamocortical).',
    functionSummary:
      'Incrementa la inhibición talamocortical para suprimir programas motores competidores o no deseados, enfocando espacial y temporalmente el movimiento.',
    lesionEffects:
      'La pérdida precoz de neuronas estriatales D₂ (enfermedad de Huntington) hipoactiva el NST y causa corea; una lesión vascular del NST provoca hemibalismo contralateral. En el Parkinson, la falta de inhibición D₂ sobreactiva esta vía y frena el movimiento.',
    steps: [
      {
        label: 'Corteza cerebral (+)',
        level: 'Corteza cerebral',
        detail: 'Activa con glutamato la población estriatal D₂.',
        x: 112,
        y: 46,
      },
      {
        label: 'Estriado — neuronas D₂ (–)',
        level: 'Ganglios basales',
        detail: 'Inhibe al globo pálido externo (GABA/encefalina).',
        x: 78,
        y: 116,
      },
      {
        label: 'Globo pálido externo — GPe (–)',
        level: 'Ganglios basales',
        detail: 'Al ser inhibido, deja de frenar al núcleo subtalámico.',
        x: 102,
        y: 176,
      },
      {
        label: 'Núcleo subtalámico — NST (+)',
        level: 'Diencéfalo ventral',
        detail: 'Desinhibido, excita intensamente con glutamato al GPi/SNr.',
        x: 184,
        y: 222,
      },
      {
        label: 'GPi / SNr (–) → Tálamo VA/VL',
        level: 'Diencéfalo',
        detail: 'Aumenta la inhibición sobre el tálamo y reduce la activación cortical.',
        x: 266,
        y: 150,
      },
      {
        label: 'Corteza motora (frenada)',
        level: 'Corteza cerebral',
        detail: 'Suprime movimientos rivales o involuntarios.',
        x: 278,
        y: 56,
      },
    ],
    atlasQuery: 'Globus pallidus external',
    refIds: ['nbk-559166', 'nbk-470193', 'openstax-13-2', 'nbk-538496'],
  },
  {
    id: 'via-hiperdirecta-corticosubtalamica',
    name: 'Vía hiperdirecta corticosubtalámica',
    group: 'Circuito integrador',
    direction: 'Recíproco',
    origin:
      'Corteza frontal motora (área motora suplementaria, corteza motora primaria) y corteza prefrontal (incluido giro frontal inferior derecho y cíngulo anterior).',
    course:
      'Corteza frontal (+ glutamato) → proyección directa al núcleo subtalámico (omitiendo el estriado y el GPe) → GPi/SNr (+ glutamato) → inhibición difusa del tálamo VA/VL (– GABA) → corteza frontal.',
    synapses: [
      'Corteza frontal → núcleo subtalámico (excitadora directa, glutamato)',
      'Núcleo subtalámico → GPi/SNr (excitadora divergente, glutamato)',
      'GPi/SNr → tálamo VA/VL (inhibidora rápida, GABA)',
    ],
    decussation: 'Ipsilateral (intrahemisférica).',
    destination:
      'Núcleos talámicos motores VA/VL y, por retroalimentación, redes motoras corticales ipsilaterales.',
    functionSummary:
      'Conduce señales de frenado más rápido que las vías directa e indirecta, generando una inhibición global y breve para detener acciones en curso o pausar respuestas ante conflicto decisional.',
    lesionEffects:
      'Su disfunción o modulación (p. ej., en la enfermedad de Parkinson o mediante estimulación cerebral profunda del núcleo subtalámico) altera la inhibición de respuesta, pudiendo mejorar la bradicinesia pero incrementar impulsividad si se desregula.',
    steps: [
      {
        label: 'Corteza frontal / AMS (+)',
        level: 'Corteza cerebral',
        detail: 'Detecta conflicto o señal de parada y envía un pulso rápido.',
        x: 118,
        y: 48,
      },
      {
        label: 'Núcleo subtalámico — NST (+)',
        level: 'Diencéfalo ventral',
        detail: 'Atajo directo sin paso por el estriado; latencia de conducción muy corta.',
        x: 146,
        y: 204,
      },
      {
        label: 'GPi / SNr (– amplificado)',
        level: 'Ganglios basales',
        detail: 'Activación rápida y difusa que eleva la salida GABAérgica.',
        x: 242,
        y: 196,
      },
      {
        label: 'Tálamo VA / VL (inhibido)',
        level: 'Diencéfalo',
        detail: 'Frenado global transitorio de programas motores.',
        x: 274,
        y: 132,
      },
      {
        label: 'Corteza motora (pausa)',
        level: 'Corteza cerebral',
        detail: 'Detiene la acción o permite que la vía directa seleccione con precisión.',
        x: 262,
        y: 52,
      },
    ],
    atlasQuery: 'Subthalamic nucleus',
    refIds: ['nbk-470193', 'nbk-538496', 'openstax-13-2'],
  },
  {
    id: 'circuito-de-papez',
    name: 'Circuito de Papez',
    group: 'Circuito integrador',
    direction: 'Recíproco',
    origin: 'Formación hipocampal (principalmente el subículo y CA1) en el lóbulo temporal medial.',
    course:
      'Subículo del hipocampo → fimbria y fórnix (poscomisural) → cuerpos mamilares del hipotálamo → tracto mamilotalámico (de Vicq d’Azyr) → núcleos anteriores del tálamo → brazo anterior de la cápsula interna → giro del cíngulo → fascículo del cíngulo → giro parahipocampal / corteza entorrinal → vuelta al hipocampo.',
    synapses: [
      'Subículo → cuerpos mamilares (vía fórnix)',
      'Cuerpos mamilares → núcleos anteriores del tálamo (tracto mamilotalámico)',
      'Núcleos anteriores del tálamo → corteza cingulada',
      'Corteza cingulada → corteza entorrinal/parahipocampal → hipocampo',
    ],
    decussation:
      'Circuito fundamentalmente ipsilateral (existen escasas fibras comisurales hipocampales).',
    destination:
      'Bucle cerrado que retorna al hipocampo integrando información asociativa de la corteza cingulada y parahipocampal.',
    functionSummary:
      'Aunque en 1937 se propuso como circuito emocional, la evidencia actual demuestra que su papel principal es la consolidación de la memoria episódica y la navegación espacial (en interacción con la amígdala y redes frontales para el afecto).',
    lesionEffects:
      'Las lesiones bilaterales en cualquiera de sus nodos (hipocampo, fórnix, cuerpos mamilares en el síndrome de Wernicke-Korsakoff por déficit de tiamina, o tálamo anterior) provocan amnesia anterógrada grave y, en el Korsakoff, confabulación.',
    steps: [
      {
        label: 'Hipocampo (subículo)',
        level: 'Lóbulo temporal medial',
        detail: 'Punto de salida hacia el fórnix; crucial para memoria episódica.',
        x: 298,
        y: 196,
      },
      {
        label: 'Fórnix',
        level: 'Sustancia blanca límbica',
        detail: 'Arco axonal que rodea el tálamo y desciende detrás de la comisura anterior.',
        x: 204,
        y: 120,
      },
      {
        label: 'Cuerpos mamilares',
        level: 'Hipotálamo posterior',
        detail: 'Emite el tracto mamilotalámico; vulnerable al déficit de tiamina (B₁).',
        x: 112,
        y: 212,
      },
      {
        label: 'Núcleos anteriores del tálamo',
        level: 'Diencéfalo',
        detail: 'Relevo talámico con proyección hacia la corteza cingulada.',
        x: 108,
        y: 132,
      },
      {
        label: 'Giro del cíngulo',
        level: 'Corteza límbica medial',
        detail: 'Rodea el cuerpo calloso llevando fibras hacia atrás por el cíngulo.',
        x: 200,
        y: 48,
      },
      {
        label: 'Corteza entorrinal',
        level: 'Lóbulo temporal medial',
        detail: 'Cierra el bucle proyectando de nuevo al hipocampo (vía perforante).',
        x: 312,
        y: 126,
      },
    ],
    atlasQuery: 'Fornix',
    refIds: ['openstax-13-2', 'nbk-537247', 'nbk-538496', 'nbk-499922'],
  },
  {
    id: 'circuito-cerebelo-talamo-cortical',
    name: 'Circuito cerebelo-tálamo-cortical',
    group: 'Circuito integrador',
    direction: 'Recíproco',
    origin:
      'Corteza del hemisferio cerebeloso lateral (neocerebelo/cerebrocerebelo) → núcleo dentado.',
    course:
      'Núcleo dentado → pedúnculo cerebeloso superior → decusación en el tegmento mesencefálico caudal (decusación de Wernekinck) → rodea/sinapta parcialmente en la porción parvocelular del núcleo rojo → núcleo ventral lateral (VL) del tálamo contralateral → brazo posterior de la cápsula interna → corteza motora y premotora contralateral.',
    synapses: [
      'Células de Purkinje (corteza cerebelosa) → núcleo dentado (inhibidora, GABA)',
      'Núcleo dentado → núcleo VL del tálamo contralateral (excitadora, glutamato)',
      'Tálamo VL → corteza motora primaria y premotora (excitadora)',
    ],
    decussation:
      'Decusa en el tegmento mesencefálico caudal (decusación de los pedúnculos cerebelosos superiores). Como la vía corticoespinal vuelve a cruzar en el bulbo, cada hemisferio cerebeloso controla el mismo lado del cuerpo.',
    destination:
      'Corteza motora primaria (M1), corteza premotora y áreas prefrontales contralaterales.',
    functionSummary:
      'Principal vía eferente del cerebrocerebelo (tracto dentorrubrotalamocortical); coordina la planificación, precisión temporal, fluidez y aprendizaje motor.',
    lesionEffects:
      'Lesión del hemisferio cerebeloso o del pedúnculo cerebeloso superior (antes de decusar): ataxia apendicular ipsilateral, dismetría, temblor intencional y disdiadococinesia.',
    steps: [
      {
        label: 'Corteza cerebelosa y núcleo dentado',
        level: 'Cerebelo',
        detail:
          'Las células de Purkinje modulan el núcleo dentado, principal salida neocerebelosa.',
        x: 326,
        y: 282,
      },
      {
        label: 'Pedúnculo cerebeloso superior',
        level: 'Puente rostral',
        detail: 'Fibras ascendentes emergen hacia el mesencéfalo.',
        x: 278,
        y: 248,
      },
      {
        label: 'Decusación de Wernekinck',
        level: 'Mesencéfalo caudal',
        detail: 'Cruce completo de las fibras dentotalámicas a nivel del colículo inferior.',
        x: 200,
        y: 222,
      },
      {
        label: 'Núcleo rojo (parvocelular)',
        level: 'Mesencéfalo rostral',
        detail:
          'La mayoría de axones lo atraviesa o rodea rumbo al tálamo; una fracción hace sinapsis.',
        x: 152,
        y: 196,
      },
      {
        label: 'Núcleo VL del tálamo',
        level: 'Diencéfalo',
        detail: 'Relevo excitador contralateral hacia la corteza motora.',
        x: 138,
        y: 140,
      },
      {
        label: 'Corteza motora y premotora',
        level: 'Corteza cerebral',
        detail: 'Refina el comando motor que luego descenderá y volverá a cruzar en el bulbo.',
        x: 108,
        y: 46,
      },
    ],
    atlasQuery: 'Dentatorubrothalamic tract',
    refIds: ['openstax-13-2', 'nbk-538496', 'ninds-brain'],
  },
  {
    id: 'via-cortico-ponto-cerebelosa',
    name: 'Vía cortico-ponto-cerebelosa',
    group: 'Circuito integrador',
    direction: 'Descendente',
    origin:
      'Amplias regiones de los lóbulos frontal, parietal, temporal y occipital (principalmente áreas motoras, premotoras y somatosensoriales).',
    course:
      'Corona radiada → cápsula interna → porciones medial (frontopontinas) y lateral (parietotemporooccipitopontinas) del pie del pedúnculo cerebral → núcleos pontinos ipsilaterales → fibras pontocerebelosas transversas (cruzan la línea media) → pedúnculo cerebeloso medio contralateral → corteza cerebelosa contralateral.',
    synapses: [
      'Corteza cerebral → núcleos pontinos ipsilaterales (excitadora, glutamato)',
      'Núcleos pontinos → corteza cerebelosa contralateral (fibras musgosas)',
    ],
    decussation:
      'Decusa en la porción basilar de la protuberancia mediante las fibras transversas pontocerebelosas.',
    destination: 'Corteza del hemisferio cerebeloso lateral (neocerebelo) contralateral.',
    functionSummary:
      'Constituye la mayor vía de entrada cortical al cerebelo (~20 millones de axones por lado); envía una copia del plan motor y del contexto sensorial para anticipar y corregir errores.',
    lesionEffects:
      'Su interrupción en el puente o en el pedúnculo cerebeloso medio provoca dismetría, ataxia y disartria (la lesión del pedúnculo cerebeloso medio causa ataxia ipsilateral al lado dañado).',
    steps: [
      {
        label: 'Neocorteza (frontoparietal)',
        level: 'Corteza cerebral',
        detail: 'Envía copia de la intención motora y parámetros sensoriomotores.',
        x: 108,
        y: 46,
      },
      {
        label: 'Cápsula interna',
        level: 'Sustancia blanca',
        detail:
          'Desciende por brazo anterior (frontopontinas) y posterior (parietooccipitopontinas).',
        x: 128,
        y: 122,
      },
      {
        label: 'Pie del pedúnculo cerebral',
        level: 'Mesencéfalo',
        detail: 'Flanquea medial y lateralmente a las fibras corticoespinales.',
        x: 144,
        y: 204,
      },
      {
        label: 'Núcleos pontinos y cruce',
        level: 'Protuberancia',
        detail: 'Sinapsis ipsilateral y decusación como fibras pontocerebelosas transversas.',
        x: 200,
        y: 266,
      },
      {
        label: 'Pedúnculo cerebeloso medio',
        level: 'Puente / Cerebelo',
        detail: 'Entrada masiva de fibras aferentes hacia el hemisferio cerebeloso contralateral.',
        x: 318,
        y: 274,
      },
    ],
    atlasQuery: 'Middle cerebellar peduncle',
    refIds: ['openstax-13-2', 'nbk-538496', 'nbk-499997'],
  },
  {
    id: 'via-rubroespinal',
    name: 'Vía rubroespinal',
    group: 'Motora',
    direction: 'Descendente',
    origin:
      'Porción magnocelular del núcleo rojo en el tegmento del mesencéfalo (recibe aferencias corticales y de los núcleos interpósitos del cerebelo).',
    course:
      'Núcleo rojo → decusación tegmental ventral (de Forel) en el mesencéfalo → desciende por el tegmento lateral de puente y bulbo → cordón lateral medular (inmediatamente anterior al tracto corticoespinal lateral) → principalmente segmentos cervicales superiores.',
    synapses: [
      'Núcleo rojo → interneuronas de láminas V–VII y motoneuronas del asta anterior cervical contralateral',
    ],
    decussation:
      'Decusa inmediatamente tras salir del núcleo rojo en la decusación tegmental ventral del mesencéfalo.',
    destination:
      'Interneuronas y motoneuronas de la médula espinal cervical superior (en humanos es mucho menos prominente y extensa que en otros mamíferos).',
    functionSummary:
      'Facilita el tono de la musculatura flexora e inhibe la extensora de la extremidad superior contralateral, actuando como vía accesoria a la corticoespinal.',
    lesionEffects:
      'Lesiones por encima del núcleo rojo producen postura de decorticación (flexión de brazos por persistencia de la acción rubroespinal); lesiones por debajo del núcleo rojo (entre este y los núcleos vestibulares) causan postura de descerebración (extensión rígida de las cuatro extremidades).',
    steps: [
      {
        label: 'Núcleo rojo (magnocelular)',
        level: 'Mesencéfalo',
        detail: 'Ubicado en el tegmento mesencefálico a nivel del colículo superior.',
        x: 138,
        y: 204,
      },
      {
        label: 'Decusación tegmental ventral',
        level: 'Mesencéfalo',
        detail: 'Cruce inmediato (decusación de Forel) hacia el lado contralateral.',
        x: 200,
        y: 224,
      },
      {
        label: 'Tegmento pontobulbar lateral',
        level: 'Puente / Bulbo',
        detail: 'Desciende contralateralmente próximo al lemnisco espinal.',
        x: 268,
        y: 294,
      },
      {
        label: 'Cordón lateral cervical',
        level: 'Médula cervical',
        detail: 'Desciende anterior al tracto corticoespinal lateral.',
        x: 274,
        y: 358,
      },
      {
        label: 'Asta anterior (flexores)',
        level: 'Médula cervical',
        detail: 'Facilita neuronas flexoras del miembro superior contralateral.',
        x: 248,
        y: 392,
      },
    ],
    atlasQuery: 'Red nucleus',
    refIds: ['nbk-544267', 'openstax-13-2', 'nbk-513298'],
  },
  {
    id: 'via-vestibuloespinal-lateral',
    name: 'Vía vestibuloespinal lateral',
    group: 'Motora',
    direction: 'Descendente',
    origin:
      'Núcleo vestibular lateral (de Deiters) en la unión bulboprotuberancial, que recibe aferencias del laberinto (utrículo/sáculo) y del cerebelo.',
    course:
      'Núcleo vestibular lateral → desciende ipsilateralmente por el bulbo lateral → cordón anterior de la médula espinal a lo largo de toda su extensión (cervical a sacra) → asta anterior medial.',
    synapses: [
      'Núcleo vestibular lateral → motoneuronas extensoras (excitación) e interneuronas inhibidoras de flexores en el asta anterior ipsilateral',
    ],
    decussation: 'No decusa; vía estrictamente ipsilateral.',
    destination:
      'Motoneuronas α y γ e interneuronas de la lámina VII–VIII/IX que inervan musculatura extensora (antigravitatoria) ipsilateral en todos los niveles medulares.',
    functionSummary:
      'Mantiene el equilibrio y la postura erguida frente a la gravedad activando los músculos extensores (especialmente del tronco y miembros inferiores) e inhibiendo flexores.',
    lesionEffects:
      'Su daño causa pérdida ipsilateral del tono extensor y tendencia a caer hacia el lado lesionado. Su liberación por desconexión supranuclear (lesión troncoencefálica por debajo del núcleo rojo) explica la rigidez de descerebración.',
    steps: [
      {
        label: 'Núcleo vestibular lateral (Deiters)',
        level: 'Unión bulboprotuberancial',
        detail: 'Integra señales de gravedad/equilibrio e inhibición tónica cerebelosa.',
        x: 138,
        y: 274,
      },
      {
        label: 'Bulbo raquídeo ipsilateral',
        level: 'Bulbo raquídeo',
        detail: 'Desciende sin cruzar la línea media en posición ventral-lateral.',
        x: 148,
        y: 318,
      },
      {
        label: 'Cordón anterior medular',
        level: 'Médula cervical y torácica',
        detail: 'Recorre toda la longitud de la médula en la periferia anteromedial.',
        x: 158,
        y: 368,
      },
      {
        label: 'Asta anterior (extensores)',
        level: 'Médula lumbosacra',
        detail: 'Excitación potente de motoneuronas extensoras antigravitatorias ipsilaterales.',
        x: 162,
        y: 416,
      },
    ],
    atlasQuery: 'Vestibular nuclei',
    refIds: ['nbk-544267', 'openstax-13-2', 'nbk-470353'],
  },
  {
    id: 'via-tectoespinal',
    name: 'Vía tectoespinal',
    group: 'Motora',
    direction: 'Descendente',
    origin:
      'Capas profundas del colículo superior en el tecto mesencefálico (integrador de mapas visuales, auditivos y somatosensoriales).',
    course:
      'Colículo superior → decusación tegmental dorsal (de Meynert) alrededor de la sustancia gris periacueductal → desciende ventral al fascículo longitudinal medial en puente y bulbo → cordón anterior de la médula espinal cervical superior.',
    synapses: [
      'Colículo superior → interneuronas de las láminas VI–VIII de la médula espinal cervical superior (C1–C4)',
    ],
    decussation: 'Decusa en el mesencéfalo mediante la decusación tegmental dorsal (de Meynert).',
    destination:
      'Interneuronas y motoneuronas que inervan los músculos del cuello (y cintura escapular superior) en la médula cervical contralateral.',
    functionSummary:
      'Media reflejos rápidos de orientación postural de la cabeza, el cuello y los ojos hacia estímulos visuales o auditivos súbitos en el entorno.',
    lesionEffects:
      'Alteración sutil de los reflejos automáticos de giro cefálico hacia estímulos visuales/acústicos inesperados; rara vez se identifica como déficit clínico aislado.',
    steps: [
      {
        label: 'Colículo superior',
        level: 'Mesencéfalo (tecto)',
        detail: 'Recibe mapas retinotópicos, auditivos y somatosensoriales del entorno.',
        x: 138,
        y: 196,
      },
      {
        label: 'Decusación tegmental dorsal',
        level: 'Mesencéfalo',
        detail: 'Cruza la línea media (decusación de Meynert) ventral al acueducto.',
        x: 200,
        y: 220,
      },
      {
        label: 'Tegmento paramediano',
        level: 'Puente / Bulbo',
        detail: 'Desciende contralateralmente justo por delante del FLM.',
        x: 236,
        y: 294,
      },
      {
        label: 'Cordón anterior cervical',
        level: 'Médula cervical (C1–C4)',
        detail: 'Termina en interneuronas que coordinan los músculos rotadores del cuello.',
        x: 248,
        y: 368,
      },
    ],
    atlasQuery: 'Superior colliculus',
    refIds: ['nbk-544267', 'openstax-13-2'],
  },
  {
    id: 'via-reticuloespinal',
    name: 'Vía reticuloespinal (pontina y bulbar)',
    group: 'Motora',
    direction: 'Descendente',
    origin:
      'Dos componentes: tracto reticuloespinal pontino (medial), desde los núcleos reticulares pontinos oral y caudal; y tracto reticuloespinal bulbar (lateral), desde el núcleo reticular gigantocelular bulbar.',
    course:
      'El componente pontino desciende ipsilateralmente por el cordón anterior; el componente bulbar desciende de forma bilateral (predominio ipsilateral) por el cordón anterolateral a lo largo de toda la médula espinal.',
    synapses: [
      'Formación reticular pontobulbar → interneuronas y motoneuronas α/γ de las láminas VII–IX medulares',
    ],
    decussation:
      'Pontina: esencialmente ipsilateral. Bulbar: mayoritariamente ipsilateral con un componente bilateral.',
    destination:
      'Motoneuronas e interneuronas que controlan la musculatura axial y proximal, los reflejos espinales y circuitos generadores de locomoción (además de influencias autónomas).',
    functionSummary:
      'Ajusta el tono postural anticipatorio y la locomoción mediante dos sistemas opuestos: la vía pontina facilita extensores e inhibe flexores; la vía bulbar inhibe extensores (y reflejos antigravitatorios) y facilita flexores.',
    lesionEffects:
      'La pérdida del control cortical excitador sobre la vía reticuloespinal bulbar (inhibidora) contribuye a la hipertonía, hiperreflexia y espasticidad características del síndrome de neurona motora superior.',
    steps: [
      {
        label: 'Núcleos reticulares pontinos',
        level: 'Protuberancia',
        detail: 'Origen del haz medial/pontino (facilita extensores axiales y proximales).',
        x: 136,
        y: 256,
      },
      {
        label: 'Núcleo gigantocelular bulbar',
        level: 'Bulbo raquídeo',
        detail: 'Origen del haz lateral/bulbar (inhibe extensores y modula tono reflejo).',
        x: 258,
        y: 312,
      },
      {
        label: 'Cordones anterior y anterolateral',
        level: 'Médula cervical / torácica',
        detail: 'El haz pontino baja anterior y el bulbar por el funículo anterolateral.',
        x: 162,
        y: 368,
      },
      {
        label: 'Interneuronas y asta anterior',
        level: 'Médula lumbosacra',
        detail: 'Regula motoneuronas α y γ, postura anticipatoria y tono muscular.',
        x: 224,
        y: 416,
      },
    ],
    atlasQuery: 'Reticulospinal tract',
    refIds: ['nbk-544267', 'nbk-560721', 'openstax-13-2'],
  },
  {
    id: 'fasciculo-longitudinal-medial',
    name: 'Fascículo longitudinal medial (FLM)',
    group: 'Circuito integrador',
    direction: 'Recíproco',
    origin:
      'Principalmente interneuronas internucleares del núcleo abducens (VI), núcleos vestibulares y formación reticular pontina paramediana (FRPP).',
    course:
      'Haz densamente mielinizado situado en el tegmento dorsomedial del tronco encefálico, justo ventral al cuarto ventrículo y al acueducto cerebral. En la mirada horizontal, las interneuronas del núcleo VI cruzan de inmediato la línea media y ascienden por el FLM contralateral hasta el subnúcleo del recto medial del oculomotor (III).',
    synapses: [
      'FRPP → núcleo abducens (VI) ipsilateral (motoneuronas e interneuronas)',
      'Interneuronas del VI → cruzan y ascienden por FLM contralateral → subnúcleo del recto medial del núcleo III',
      'Núcleos vestibulares ↔ núcleos III, IV, VI y médula cervical (vía vestibuloespinal medial)',
    ],
    decussation:
      'Las fibras internucleares abducens-oculomotoras decusan inmediatamente a nivel de la protuberancia para ascender por el FLM contralateral.',
    destination:
      'Subnúcleo del recto medial del NC III, núcleos troclear (IV) y abducens (VI), núcleos vestibulares y motoneuronas cervicales.',
    functionSummary:
      'Sincroniza la mirada conjugada horizontal (aducción de un ojo y abducción simultánea del otro), ejecuta el reflejo vestibuloocular (VOR) y coordina los movimientos de ojos y cabeza.',
    lesionEffects:
      'Oftalmoplejía internuclear (OIN): imposibilidad de aducir el ojo ipsilateral al FLM lesionado durante la mirada lateral conjugada, con nistagmo disociado en el ojo contralateral abductor y convergencia habitualmente preservada. Clásica en la esclerosis múltiple (a menudo bilateral) y el ictus lacunar pontino.',
    steps: [
      {
        label: 'FRPP (centro mirada horizontal)',
        level: 'Protuberancia',
        detail: 'Inicia la orden para mirar hacia el mismo lado.',
        x: 96,
        y: 280,
      },
      {
        label: 'Núcleo abducens (VI)',
        level: 'Protuberancia',
        detail: 'Activa el recto lateral ipsilateral y dispara interneuronas internucleares.',
        x: 152,
        y: 272,
      },
      {
        label: 'Cruce pontino al FLM',
        level: 'Protuberancia',
        detail: 'Las interneuronas cruzan la línea media ventrales al cuarto ventrículo.',
        x: 200,
        y: 256,
      },
      {
        label: 'FLM ascendente contralateral',
        level: 'Puente rostral / Mesencéfalo',
        detail: 'Tracto paramediano muy mielinizado y vulnerable a desmielinización.',
        x: 242,
        y: 224,
      },
      {
        label: 'Subnúcleo recto medial (III)',
        level: 'Mesencéfalo',
        detail: 'Produce la aducción conjugada del ojo opuesto.',
        x: 274,
        y: 192,
      },
    ],
    atlasQuery: 'Nucleus of abducens nerve',
    refIds: ['nbk-470353', 'nbk-585066', 'nbk-499849', 'nbk-499997'],
  },
  {
    id: 'fasciculo-arqueado-lenguaje',
    name: 'Fascículo arqueado del lenguaje',
    group: 'Circuito integrador',
    direction: 'Recíproco',
    origin:
      'Corteza temporal posterior (área de Wernicke: porción posterior de los giros temporales superior y medio) y áreas parietotemporales adyacentes (habitualmente hemisferio izquierdo).',
    course:
      'Haz de asociación de sustancia blanca perisilviano que se arquea dorsalmente alrededor del extremo posterior de la cisura lateral (de Silvio) y de la ínsula, conectando bidireccionalmente la corteza temporal posterior con el lóbulo parietal inferior y la corteza frontal inferior.',
    synapses: [
      'Corteza temporal posterior (Wernicke) ↔ lóbulo parietal inferior ↔ corteza frontal inferior (Broca) y premotora ventral',
    ],
    decussation:
      'No decusa; es un fascículo de asociación intrahemisférico, asimétricamente más desarrollado en el hemisferio dominante para el lenguaje (izquierdo en la mayoría de la población).',
    destination:
      'Giro frontal inferior (área de Broca: pars opercularis y triangularis, áreas 44 y 45) y corteza premotora ventral.',
    functionSummary:
      'Eje anatómico principal de la vía dorsal del lenguaje: integra la conversión auditivo-motora (mapeo de sonidos a programas articulatorios), la repetición fonológica, el aprendizaje de nuevo vocabulario y el procesamiento sintáctico complejo.',
    lesionEffects:
      'Afasia de conducción: habla espontánea fluente (con parafasias fonémicas y autocorrección), comprensión relativamente preservada y alteración desproporcionada de la repetición y la denominación. En el modelo contemporáneo, forma parte de una red distribuida y no de un único cable lineal.',
    steps: [
      {
        label: 'Corteza temporal posterior (Wernicke)',
        level: 'Lóbulo temporal',
        detail:
          'Representaciones fonológicas y léxicas en el giro temporal superior/medio posterior.',
        x: 292,
        y: 138,
      },
      {
        label: 'Rama ascendente posterior',
        level: 'Sustancia blanca temporoparietal',
        detail: 'Gira dorsalmente detrás de la cisura de Silvio.',
        x: 274,
        y: 80,
      },
      {
        label: 'Arco perisilviano superior',
        level: 'Lóbulo parietal inferior',
        detail: 'Segmento dorsal junto al giro supramarginal y el fascículo longitudinal superior.',
        x: 196,
        y: 52,
      },
      {
        label: 'Rama frontal descendente',
        level: 'Sustancia blanca frontal',
        detail: 'Conducción bidireccional hacia áreas motoras y premotoras del habla.',
        x: 120,
        y: 78,
      },
      {
        label: 'Giro frontal inferior (Broca)',
        level: 'Lóbulo frontal',
        detail:
          'Pars opercularis/triangularis y corteza premotora ventral (programación articulatoria).',
        x: 86,
        y: 132,
      },
    ],
    atlasQuery: 'Arcuate fasciculus',
    refIds: ['nbk-537247', 'nbk-538496', 'nbk-556132'],
  },
  {
    id: 'reflejo-fotomotor-pupilar',
    name: 'Vía del reflejo fotomotor pupilar',
    group: 'Circuito integrador',
    direction: 'Recíproco',
    origin:
      'Células ganglionares retinianas intrínsecamente fotosensibles (ipRGC, melanopsina) y aferencias de conos/bastones.',
    course:
      'Rama aferente: nervio óptico (II) → quiasma óptico → tracto óptico → brazo del colículo superior (sin pasar por el NGL) → núcleo pretectal olivar → proyección bilateral por la comisura posterior hacia ambos núcleos de Edinger-Westphal. Rama eferente: fibras parasimpáticas preganglionares en el NC III → ganglio ciliar → nervios ciliares cortos → músculo esfínter de la pupila.',
    synapses: [
      'Células ganglionares retinianas → núcleo pretectal olivar (mesencéfalo)',
      'Núcleo pretectal olivar → ambos núcleos de Edinger-Westphal (vía comisura posterior)',
      'Edinger-Westphal → ganglio ciliar (ACh, receptores nicotínicos)',
      'Ganglio ciliar → músculo esfínter pupilar (ACh, receptores muscarínicos M₃)',
    ],
    decussation:
      'Doble decusación parcial: en el quiasma óptico y en la comisura posterior (cada núcleo pretectal excita ambos núcleos de Edinger-Westphal, produciendo respuesta directa y consensual simétrica).',
    destination: 'Músculo esfínter (constrictor) de la pupila de ambos ojos.',
    functionSummary:
      'Regula de forma refleja el diámetro pupilar (miosis) en respuesta a la intensidad luminosa para proteger la retina y optimizar la profundidad de foco.',
    lesionEffects:
      'Lesión aferente (NC II): pupila de Marcus Gunn (defecto pupilar aferente relativo); al iluminar el ojo afectado se pierden tanto el reflejo directo como el consensual, pero ambos responden al iluminar el ojo sano. Lesión eferente (NC III): midriasis fija ipsilateral sin respuesta directa ni consensual.',
    steps: [
      {
        label: 'Retina y nervio óptico (II)',
        level: 'Rama aferente / NC II',
        detail: 'Detecta el incremento de luminosidad y lo conduce hacia el quiasma.',
        x: 92,
        y: 120,
      },
      {
        label: 'Quiasma y tracto óptico',
        level: 'Diencéfalo',
        detail:
          'Las fibras pupilares se separan antes del NGL rumbo al brazo del colículo superior.',
        x: 156,
        y: 168,
      },
      {
        label: 'Núcleo pretectal olivar',
        level: 'Mesencéfalo rostral',
        detail: 'Envía proyecciones bilaterales (directa y cruzada por la comisura posterior).',
        x: 200,
        y: 214,
      },
      {
        label: 'Núcleos de Edinger-Westphal',
        level: 'Mesencéfalo',
        detail:
          'Núcleos parasimpáticos bilaterales accesorios del oculomotor (origen de la respuesta consensual).',
        x: 248,
        y: 186,
      },
      {
        label: 'NC III y ganglio ciliar',
        level: 'Órbita / Rama eferente',
        detail:
          'Fibras preganglionares (superficiales en el NC III) sinaptan en el ganglio ciliar.',
        x: 292,
        y: 142,
      },
      {
        label: 'Esfínter pupilar (miosis)',
        level: 'Iris (bilateral)',
        detail: 'Contracción muscarínica (M₃) directa y consensual.',
        x: 318,
        y: 100,
      },
    ],
    atlasQuery: 'Accessory nucleus of oculomotor nerve',
    refIds: ['nbk-470353', 'nbk-585066', 'openstax-15-1', 'openstax-13-4'],
  },
  {
    id: 'via-oculosimpatica',
    name: 'Vía oculosimpática',
    group: 'Circuito integrador',
    direction: 'Descendente',
    origin:
      'Hipotálamo posterolateral (1.ª neurona central) de una cadena trineuronal simpática completamente ipsilateral.',
    course:
      '1.ª neurona (central): hipotálamo posterolateral → desciende por el tegmento lateral del tronco hasta el centro cilioespinal de Budge-Waller (asta intermediolateral, C8–T2). 2.ª neurona (preganglionar): sale por raíz anterior T1 → rodea el ápex pulmonar y la arteria subclavia → asciende por la cadena simpática cervical hasta el ganglio cervical superior. 3.ª neurona (posganglionar): asciende en el plexo carotídeo interno → seno cavernoso → nervio oftálmico (V1) y nervios ciliares largos → órbita (las fibras sudomotoras faciales siguen la carótida externa).',
    synapses: [
      '1.ª neurona (hipotálamo) → 2.ª neurona en centro cilioespinal (C8–T2)',
      '2.ª neurona → 3.ª neurona en ganglio cervical superior (ACh, nicotínica)',
      '3.ª neurona → músculo dilatador de la pupila, tarsal superior y glándulas sudoríparas (noradrenalina/ACh)',
    ],
    decussation: 'No decusa; todo el trayecto trineuronal es estrictamente ipsilateral.',
    destination:
      'Músculo dilatador de la pupila (α₁), músculo tarsal superior de Müller (elevación palpebral) y glándulas sudoríparas de la hemicara.',
    functionSummary:
      'Produce dilatación pupilar (midriasis) en oscuridad o alerta, mantiene la apertura palpebral basal (junto con el elevador somático del NC III) y regula la sudoración facial.',
    lesionEffects:
      'Síndrome de Horner ipsilateral: ptosis leve, miosis (anisocoria mayor en la oscuridad) y anhidrosis facial (esta última suele respetarse en lesiones posganglionares distales a la bifurcación carotídea). Causas clave: ictus bulbar lateral (1.ª), tumor de Pancoast (2.ª) y disección carotídea (3.ª).',
    steps: [
      {
        label: 'Hipotálamo posterolateral',
        level: 'Diencéfalo (1.ª neurona)',
        detail: 'Origen central de las fibras simpáticas descendentes.',
        x: 138,
        y: 162,
      },
      {
        label: 'Tegmento lateral del tronco',
        level: 'Tronco encefálico',
        detail: 'Descenso ipsilateral (vulnerable en el síndrome bulbar lateral).',
        x: 126,
        y: 282,
      },
      {
        label: 'Centro cilioespinal (C8–T2)',
        level: 'Médula cervicotorácica',
        detail: 'Sinapsis en el asta intermediolateral; inicio de la 2.ª neurona.',
        x: 148,
        y: 382,
      },
      {
        label: 'Ápex pulmonar y cadena simpática',
        level: 'Tórax / Cuello (2.ª neurona)',
        detail: 'Rodea la cúpula pleural en su ascenso hacia el cuello.',
        x: 82,
        y: 326,
      },
      {
        label: 'Ganglio cervical superior',
        level: 'Cuello (3.ª neurona)',
        detail: 'Sinapsis posganglionar; las fibras pupilares rodean la arteria carótida interna.',
        x: 68,
        y: 224,
      },
      {
        label: 'Dilatador pupilar y m. de Müller',
        level: 'Órbita (ipsilateral)',
        detail: 'Media midriasis y elevación palpebral tónica a través del seno cavernoso y V1.',
        x: 80,
        y: 112,
      },
    ],
    atlasQuery: 'Posterior hypothalamus',
    refIds: ['openstax-15-1', 'nbk-470353', 'nbk-585066', 'nbk-544267'],
  },
  {
    id: 'sara',
    name: 'Sistema activador reticular ascendente (SARA)',
    group: 'Circuito integrador',
    direction: 'Ascendente',
    origin:
      'Red de núcleos neuromoduladores y glutamatérgicos del tegmento mesopontino: formación reticular paramediana, núcleos colinérgicos PPT/LDT, locus coeruleus (NA), núcleos del rafe rostrales (5-HT), área tegmental ventral (DA) y núcleo parabraquial.',
    course:
      'Asciende en dos grandes ramas: 1) vía dorsal, desde PPT/LDT y formación reticular hacia los núcleos talámicos intralaminares y de la línea media (que activan la corteza de forma difusa); 2) vía ventral (extratalámica), a través del hipotálamo posterior (núcleo tuberomamilar histaminérgico), hipotálamo lateral (orexinas) y prosencéfalo basal hacia toda la neocorteza.',
    synapses: [
      'Núcleos mesopontinos → núcleos talámicos intralaminares → neocorteza difusa (vía dorsal)',
      'Núcleos mesopontinos → hipotálamo lateral/posterior y prosencéfalo basal → neocorteza (vía ventral)',
    ],
    decussation: 'Proyección bilateral y altamente divergente hacia ambos hemisferios cerebrales.',
    destination:
      'Tálamo inespecífico (intralaminar y reticular), hipotálamo, prosencéfalo basal y corteza cerebral bilateral de forma difusa.',
    functionSummary:
      'Genera y mantiene el nivel de activación cortical (vigilia o arousal) y la reactividad global frente a estímulos; es inhibido activamente por el núcleo preóptico ventrolateral (VLPO) durante el sueño.',
    lesionEffects:
      'Las lesiones bilaterales del tegmento pontomesencefálico rostral, del hipotálamo posterior o de ambos tálamos mediales producen somnolencia grave, estupor o coma (a diferencia de las lesiones hemisféricas unilaterales, que por sí solas no suelen causar coma salvo compresión por efecto de masa).',
    steps: [
      {
        label: 'Tegmento pontomesencefálico',
        level: 'Puente rostral / Mesencéfalo',
        detail: 'Núcleos PPT/LDT, locus coeruleus, rafe rostral y núcleo parabraquial.',
        x: 200,
        y: 266,
      },
      {
        label: 'Formación reticular mesencefálica',
        level: 'Mesencéfalo',
        detail: 'Convergencia de colaterales sensoriales y divergencia en ramas dorsal y ventral.',
        x: 200,
        y: 214,
      },
      {
        label: 'Vía dorsal: tálamo intralaminar',
        level: 'Diencéfalo dorsal',
        detail: 'Sincroniza y activa de forma difusa los circuitos talamocorticales.',
        x: 132,
        y: 148,
      },
      {
        label: 'Vía ventral: hipotálamo y prosencéfalo',
        level: 'Diencéfalo ventral',
        detail: 'Integra histamina (NTM), orexinas y acetilcolina basal.',
        x: 268,
        y: 152,
      },
      {
        label: 'Activación cortical bilateral',
        level: 'Corteza cerebral',
        detail: 'Desincronización EEG (ritmos beta/alfa) y mantenimiento de la vigilia.',
        x: 200,
        y: 52,
      },
    ],
    atlasQuery: 'Pons',
    refIds: ['nbk-513298', 'nbk-526132', 'ninds-sleep', 'openstax-13-2', 'nbk-539894'],
  },
];
