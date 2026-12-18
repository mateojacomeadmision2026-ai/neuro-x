import type { LessonRecord } from '@/types/domain';

export interface AcademyLevelMeta {
  level: 1 | 2 | 3 | 4 | 5;
  title: string;
  description: string;
}

export const ACADEMY_LEVELS: AcademyLevelMeta[] = [
  {
    level: 1,
    title: 'Nivel 1 · Fundamentos estructurales y celulares',
    description:
      'Organización anatómica general, neurodesarrollo embrionario, histología neural, potencial de reposo y protección meníngea y ventricular.',
  },
  {
    level: 2,
    title: 'Nivel 2 · Excitabilidad, sinapsis y neuroquímica',
    description:
      'Biofísica del potencial de acción, conducción axonal saltatoria, transmisión sináptica, sistemas de neurotransmisores y plasticidad dependiente de actividad.',
  },
  {
    level: 3,
    title: 'Nivel 3 · Neuroanatomía funcional y sistemas',
    description:
      'Corteza cerebral, médula espinal y vías somatosensoriales, jerarquía motora, tronco encefálico, pares craneales y control autonómico.',
  },
  {
    level: 4,
    title: 'Nivel 4 · Circulación, ritmos cerebrales y cognición',
    description:
      'Irrigación encefálica y barrera hematoencefálica, electroencefalografía, regulación del sueño, sistemas de memoria y redes cognitivo-afectivas.',
  },
  {
    level: 5,
    title: 'Nivel 5 · Neurología clínica, imagen y farmacología',
    description:
      'Exploración neurológica y diagnóstico topográfico, neurorradiología estructural, ictus, epilepsia según ILAE 2025, neurodegeneración y neurofarmacología.',
  },
];

export const LESSONS: LessonRecord[] = [
  // -------------------------------------------------------------------------
  // NIVEL 1
  // -------------------------------------------------------------------------
  {
    id: 'les-1-01',
    level: 1,
    order: 1,
    title: 'Organización jerárquica del sistema nervioso',
    durationMin: 18,
    objectives: [
      'Distinguir las divisiones anatómicas (SNC y SNP) y funcionales (somática y autonómica) del sistema nervioso.',
      'Aplicar los ejes direccionales del neuroeje y los planos de corte anatómicos en encéfalo y médula espinal.',
      'Diferenciar sustancia gris y sustancia blanca en términos de composición celular y distribución topográfica.',
    ],
    prerequisites: [],
    depths: {
      sencilla: {
        intro:
          'El sistema nervioso funciona como una red de coordinación que percibe el entorno, integra la información y genera respuestas precisas en milisegundos.',
        explanation: [
          'Para estudiarlo se divide en dos grandes bloques: el sistema nervioso central (SNC), formado por el encéfalo y la médula espinal dentro del cráneo y la columna, y el sistema nervioso periférico (SNP), compuesto por los nervios y ganglios que conectan ese centro con la piel, los músculos y los órganos.',
          'Desde el punto de vista de lo que hace, el SNP separa el control voluntario de los músculos (división somática) del ajuste automático de la frecuencia cardíaca, la digestión o la respiración (división autonómica).',
        ],
        example:
          'Al tocar una taza caliente, los nervios periféricos envían la alerta a la médula y al encéfalo, y estos devuelven la orden de retirar la mano casi al instante.',
        application:
          'Conocer esta división permite distinguir por qué una lesión en un nervio de la muñeca afecta solo a la mano, mientras que una lesión en la médula compromete niveles inferiores completos.',
      },
      universitaria: {
        intro:
          'La neuroanatomía organiza el sistema nervioso según criterios embriológicos, topográficos y funcionales que determinan tanto el procesamiento de señales como el patrón de los déficits clínicos.',
        explanation: [
          'El SNC comprende encéfalo (telencéfalo, diencéfalo, tronco encefálico y cerebelo) y médula espinal; en él los somas se agrupan en corteza o núcleos (sustancia gris) y los axones mielinizados en tractos, fascículos o comisuras (sustancia blanca). En el SNP, las agrupaciones equivalentes son los ganglios y los nervios (12 pares craneales y 31 pares espinales).',
          'Debido a la flexura cefálica humana de ~90° en la unión mesencefalodiencefálica, el eje rostral-caudal y dorsal-ventral cambia de orientación: en el tronco y la médula «dorsal» equivale a posterior, mientras que en el prosencéfalo «dorsal» equivale a superior y «rostral» a anterior.',
          'Los planos estándar son axial (horizontal), coronal (frontal) y sagital (mediosagital y parasagital), indispensables para orientar cortes histológicos y estudios de neuroimagen.',
        ],
        example:
          'En un corte coronal del telencéfalo, el cuerpo calloso se ubica ventral a la corteza cingulada y dorsal a los ventrículos laterales; en la médula, el asta dorsal se sitúa en posición posterior.',
        application:
          'Al describir un hallazgo en resonancia magnética o en una disección, precisar la relación respecto al neuroeje evita confusiones entre corteza frontal anterior y tronco encefálico anterior.',
      },
      avanzada: {
        intro:
          'La organización del sistema nervioso combina procesamiento paralelo distribuido con segregación jerárquica, conservada filogenéticamente y modulada por la alometría del neocórtex humano.',
        explanation: [
          'Las fronteras estrictas entre SNC y SNP se definen en la zona de transición de Obersteiner-Redlich (zona de entrada/salida radicular), donde los astrocitos y la mielina oligodendrocítica ceden paso a células de Schwann y lámina basal continua; el nervio óptico (II) constituye en realidad un tracto del SNC mielinizado por oligodendrocitos.',
          'El modelo prosomérico (Puelles-Rubenstein) sustituye la lectura puramente columnar del neuroeje por un eje longitudinal curvo definido por la placa del suelo y genes homeóticos, revelando que el hipotálamo es rostral y no meramente ventral al diencéfalo.',
          'Desde la teoría de grafos, la arquitectura global adopta una topología de mundo pequeño con núcleo de «club rico» (rich-club) de nodos de alto grado —como ínsula anterior, precúneo y tálamo— que equilibran costo metabólico de cableado y eficiencia de integración.',
        ],
        example:
          'La diferente susceptibilidad del nervio óptico (esclerosis múltiple) frente al nervio ciático (síndrome de Guillain-Barré) deriva directamente de la estirpe glial mielinizante en cada compartimento.',
        application:
          'En planificación neuroquirúrgica y tractografía probabilística, interpretar correctamente el eje curvo del neuroeje y la jerarquía cortico-subcortical optimiza la preservación de nodos integradores críticos.',
      },
    },
    terminology: [
      { term: 'Neuroeje', meaning: 'Línea longitudinal imaginaria que recorre la médula espinal y el encéfalo y se angula ~90° en la unión mesencefalodiencefálica.' },
      { term: 'Sustancia gris', meaning: 'Tejido nervioso rico en somas neuronales, dendritas, sinapsis y glía; forma corteza, núcleos y láminas espinales.' },
      { term: 'Sustancia blanca', meaning: 'Conjunto de haces axonales predominante o parcialmente mielinizados que enlazan regiones grises.' },
      { term: 'Decusación', meaning: 'Cruce anatómico de un tracto nervioso a través de la línea media hacia el lado contralateral.' },
    ],
    visualCaption: 'Esquema de los ejes direccionales del neuroeje humano y los tres planos ortogonales de corte.',
    visualType: 'cortex',
    relatedModules: ['atlas', 'deep-anatomy', 'pns'],
    commonMistakes: [
      'Asumir que «dorsal» siempre significa «posterior» en el encéfalo humano sin corregir por la flexura cefálica.',
      'Clasificar el nervio óptico (II) como nervio periférico típico, cuando embriológica e histológicamente es un tracto del SNC.',
      'Confundir ganglio (SNP, con la excepción histórica de los ganglios basales) con núcleo (SNC).',
    ],
    summary: [
      'El SNC (encéfalo y médula) procesa e integra; el SNP (nervios y ganglios) comunica con la periferia.',
      'La flexura cefálica rota ~90° las equivalencias entre dorsal/ventral y superior/inferior en el prosencéfalo.',
      'Corteza/núcleos (SNC) y ganglios (SNP) concentran somas; tractos y nervios conducen axones.',
    ],
    retrievalQuestions: [
      {
        prompt: '¿Qué dirección equivale a «dorsal» en el lóbulo parietal y cuál en la médula espinal torácica?',
        answer: 'En el lóbulo parietal equivale a superior; en la médula espinal torácica equivale a posterior.',
      },
      {
        prompt: '¿Cómo se denomina una agrupación de somas neuronales en el SNC frente al SNP?',
        answer: 'Núcleo (o corteza si es laminar) en el SNC; ganglio en el SNP.',
      },
    ],
    evidence: 'consolidada',
    refIds: ['openstax-12-1', 'ninds-brain'],
  },
  {
    id: 'les-1-02',
    level: 1,
    order: 2,
    title: 'Neurodesarrollo: del tubo neural a las vesículas encefálicas',
    durationMin: 20,
    objectives: [
      'Describir la secuencia de neurulación primaria y el origen de la cresta neural.',
      'Relacionar las tres vesículas primarias y cinco secundarias con sus derivados anatómicos y cavidades ventriculares.',
      'Identificar los hitos celulares de proliferación, migración, sinaptogénesis y poda sináptica.',
    ],
    prerequisites: ['Organización jerárquica del sistema nervioso'],
    depths: {
      sencilla: {
        intro:
          'Durante las primeras semanas del embarazo, una lámina plana de células en la espalda del embrión se pliega como una hoja de papel para formar un tubo que originará todo el cerebro y la médula.',
        explanation: [
          'Ese «tubo neural» se cierra hacia el final del primer mes. Su parte delantera se ensancha formando burbujas (vesículas) que darán lugar a los hemisferios cerebrales, el cerebelo y el tronco, mientras la parte trasera se alarga para formar la médula espinal.',
          'Al cerrarse el tubo, un grupo de células del borde se desprende —la cresta neural— y viaja por todo el cuerpo para fabricar la mayoría de los nervios periféricos.',
        ],
        example:
          'Si el cierre inferior del tubo neural no se completa a tiempo, aparece la espina bífida; por eso el ácido fólico en etapas muy tempranas es clave.',
        application:
          'Entender que el cerebro madura de atrás hacia adelante explica por qué la coordinación motora y visual se consolidan mucho antes que el autocontrol prefrontal.',
      },
      universitaria: {
        intro:
          'El neuroectodermo dorsal sufre neurulación primaria entre los días embrionarios 18 y 28 bajo inducción de la notocorda, estableciendo el plano arquitectónico del SNC y el sistema ventricular.',
        explanation: [
          'El cierre comienza en la región cervical y progresa bidireccionalmente: el neuroporo anterior cierra alrededor del día 25 (su fallo causa anencefalia) y el posterior alrededor del día 28 (mielomeningocele). La cresta neural deriva de los bordes de los pliegues neurales y genera ganglios sensitivos de la raíz dorsal, ganglios autonómicos, células de Schwann, melanocitos y médula suprarrenal.',
          'En la 4.ª semana surgen tres vesículas primarias: prosencéfalo, mesencéfalo y rombencéfalo. En la 5.ª semana pasan a cinco secundarias: telencéfalo (hemisferios, ventrículos laterales), diencéfalo (tálamo, hipotálamo, epitálamo, tercer ventrículo), mesencéfalo (acueducto de Silvio), metencéfalo (puente y cerebelo, parte superior del cuarto ventrículo) y mielencéfalo (bulbo raquídeo, parte inferior del cuarto ventrículo).',
          'En el tubo neural, el surco limitante separa la placa alar (dorsal, sensitiva) de la placa basal (ventral, motora).',
        ],
        example:
          'La expansión del cuarto ventrículo en el rombencéfalo desplaza lateralmente las placas alares, de modo que en el tronco los núcleos sensitivos de los pares craneales quedan laterales y los motores mediales.',
        application:
          'La regla alar-basal permite deducir la topografía de los núcleos de pares craneales sin memorización mecánica al analizar síndromes del tronco encefálico.',
      },
      avanzada: {
        intro:
          'El patrón dorsoventral y anteroposterior del neuroectodermo emerge de redes reguladoras génicas activadas por gradientes ortogonales de morfógenos y procesos de migración cortical dentro-fuera.',
        explanation: [
          'La notocorda inhibe BMP-4 mediante nogina, cordina y folistatina para inducir placa neural. Luego, gradientes opuestos de Sonic hedgehog (Shh, ventral, desde notocorda y placa del suelo) y BMP/Wnt (dorsal, desde placa del techo) regulan factores de transcripción de clase I y II (Pax6, Nkx2.2, Olig2) que especifican dominios progenitores motores e interneuronales.',
          'La identidad segmentaria del rombencéfalo se codifica por combinaciones colineales de genes HOX en los rombómeros, mientras la frontera mesencéfalo-rombencéfalo (organizador ístmico) secreta FGF8 y Wnt1 para especificar el cerebelo.',
          'En la neocorticogénesis, los neuroblastos glutamatérgicos nacen en la zona ventricular/subventricular y migran radialmente guiados por glía radial y señalización reelina (células de Cajal-Retzius) en gradiente «de dentro hacia afuera» (capas VI a II); las interneuronas GABAérgicas migran tangencialmente desde las eminencias ganglionares medial y caudal.',
        ],
        example:
          'Las mutaciones en LIS1 o DCX alteran la migración radial dependiente de microtúbulos y producen lisencefalia, mientras que defectos en Shh originan holoprosencefalia.',
        application:
          'Correlacionar displasias corticales focales con fases específicas de proliferación o migración sustenta la evaluación prequirúrgica de epilepsias farmacorresistentes.',
      },
    },
    terminology: [
      { term: 'Neurulación', meaning: 'Proceso embrionario de plegamiento de la placa neural para formar el tubo neural.' },
      { term: 'Cresta neural', meaning: 'Población celular multipotente migratoria que origina ganglios del SNP, células de Schwann y derivados craneofaciales.' },
      { term: 'Placa alar y basal', meaning: 'Regiones dorsal (sensitiva) y ventral (motora) del tubo neural separadas por el surco limitante.' },
      { term: 'Poda sináptica', meaning: 'Eliminación selectiva dependiente de actividad y mediada por microglía de sinapsis redundantes durante la maduración.' },
    ],
    visualCaption: 'Diferenciación de las tres vesículas primarias en cinco secundarias y sus cavidades ventriculares derivadas.',
    visualType: 'cortex',
    relatedModules: ['neurodevelopment', 'atlas', 'csf'],
    commonMistakes: [
      'Ubicar al cerebelo como derivado del mielencéfalo; en realidad procede de los labios rómbicos del metencéfalo.',
      'Suponer que la poda sináptica refleja daño neuronal; es un refinamiento fisiológico indispensable de los circuitos.',
      'Atribuir el origen de la microglía al neuroectodermo; procede de progenitores mieloides del saco vitelino (mesodermo).',
    ],
    summary: [
      'El tubo neural cierra en los días ~25 (anterior) y ~28 (posterior) y origina todo el SNC y sus ventrículos.',
      'Telencéfalo, diencéfalo, mesencéfalo, metencéfalo y mielencéfalo son las cinco vesículas secundarias.',
      'La cresta neural genera la mayoría del SNP; la placa alar es sensitiva y la basal es motora.',
    ],
    retrievalQuestions: [
      {
        prompt: '¿De qué vesícula secundaria derivan el puente y el cerebelo?',
        answer: 'Del metencéfalo (derivado a su vez del rombencéfalo).',
      },
      {
        prompt: '¿Qué estructura separa las placas alar y basal del tubo neural?',
        answer: 'El surco limitante.',
      },
    ],
    evidence: 'consolidada',
    refIds: ['openstax-13-2', 'ninds-brain'],
  },
  {
    id: 'les-1-03',
    level: 1,
    order: 3,
    title: 'Histología neural: neuronas y neuroglía',
    durationMin: 18,
    objectives: [
      'Identificar los compartimentos subcelulares de la neurona y sus clases morfológicas y funcionales.',
      'Comparar los cuatro tipos gliales del SNC y los dos del SNP según origen, morfología y función.',
      'Explicar el transporte axonal anterógrado y retrógrado y el papel de la neuroglía en la homeostasis sináptica.',
    ],
    prerequisites: ['Organización jerárquica del sistema nervioso'],
    depths: {
      sencilla: {
        intro:
          'El cerebro no está hecho solo de neuronas: casi la mitad de sus células son glía, un equipo de soporte que alimenta, aísla, limpia y defiende a las neuronas.',
        explanation: [
          'La neurona típica tiene un cuerpo celular (soma), ramas cortas que reciben mensajes (dendritas) y una prolongación larga que los envía (axón).',
          'Las células gliales reparten tareas clave: unas envuelven los axones con mielina para acelerar los impulsos (oligodendrocitos en el SNC y células de Schwann en el SNP), otras nutren y equilibran el entorno (astrocitos), otras patrullan como sistema inmune (microglía) y otras tapizan las cavidades de líquido (ependimocitos).',
        ],
        example:
          'La mielina actúa de forma similar al recubrimiento plástico de un cable eléctrico, evitando pérdidas y haciendo que la señal viaje mucho más rápido.',
        application:
          'Muchas enfermedades neurológicas dañan primero a la glía —como la pérdida de mielina en la esclerosis múltiple— y solo después degeneran los axones.',
      },
      universitaria: {
        intro:
          'El tejido nervioso es un ecosistema altamente polarizado donde las neuronas ejecutan señalización rápida y la neuroglía sostiene el equilibrio iónico, metabólico, inmunitario y estructural.',
        explanation: [
          'Morfológicamente, las neuronas se clasifican en multipolares (motoneuronas, piramidales; las más abundantes en SNC), bipolares (retina, mucosa olfatoria, ganglio vestibular/coclear) y pseudounipolares (ganglios de la raíz dorsal). En el soma destacan los cuerpos de Nissl (retículo endoplasmático rugoso), ausentes en el cono axonal.',
          'En el SNC: los astrocitos (marcador GFAP) amortiguan el K+ extracelular, recaptan glutamato (EAAT1/2), participan en la barrera hematoencefálica con sus pies terminales y forman cicatriz glial; los oligodendrocitos mielinizan múltiples segmentos internodales de varios axones simultáneamente; la microglía (origen mesodérmico) realiza vigilancia inmunitaria y fagocitosis; las células ependimarias revisten ventrículos y conducto central.',
          'En el SNP: cada célula de Schwann mieliniza un único segmento internodal de un axón (o envuelve varios axones amielínicos en haces de Remak), y las células satélite rodean los somas en los ganglios.',
        ],
        example:
          'El transporte axonal rápido anterógrado (soma → terminal, ~400 mm/día) utiliza cinesinas para llevar vesículas sinápticas y mitocondrias; el retrógrado (~200 mm/día) emplea dineína citoplasmática.',
        application:
          'La capacidad de regeneración periférica tras una axonotmesis depende de las bandas de Büngner que forman las células de Schwann, ausentes en el SNC.',
      },
      avanzada: {
        intro:
          'La noción clásica de glía como mero soporte pasivo ha sido reemplazada por el concepto de sinapsis tripartita y acoplamiento neuro-glio-vascular dinámico.',
        explanation: [
          'Los astrocitos expresan canales rectificadores entrantes Kir4.1 y acuaporina-4 (AQP4) polarizada en sus pies perivasculares, redistribuyendo espacialmente el K+ a través de uniones comunicantes (conexinas Cx43/Cx30). Además, la lanzadera astrocito-neurona de lactato (ANLS) y el ciclo glutamato-glutamina acoplan la actividad glutamatérgica con la glucólisis.',
          'La microglía modula la densidad sináptica mediante la vía clásica del complemento (etiquetado C1q/C3 y receptor microglial CR3) y transita por estados transcripcionales asociados a enfermedad (DAM) en la neurodegeneración.',
          'El transporte axonal retrógrado mediado por dineína-dinactina es aprovechado por factores neurotróficos (NGF/TrkA en endosomas de señalización) y, patológicamente, por virus neurotropos (herpes simple, rabia) y la toxina tetánica.',
        ],
        example:
          'Los autoanticuerpos anti-AQP4 en la neuromielitis óptica destruyen selectivamente astrocitos perivasculares, produciendo astrocitopatía severa distinta de la desmielinización primaria de la esclerosis múltiple.',
        application:
          'La inhibición de proteínas asociadas a la mielina del SNC (Nogo-A, MAG, OMgp) y proteoglicanos de condroitín sulfato de la cicatriz glial es un blanco experimental clave en lesión medular.',
      },
    },
    terminology: [
      { term: 'Cuerpos de Nissl', meaning: 'Agregados de retículo endoplasmático rugoso y ribosomas en soma y dendritas, reflejo de alta síntesis proteica.' },
      { term: 'Cinesina y dineína', meaning: 'Proteínas motoras dependientes de ATP que impulsan el transporte axonal anterógrado y retrógrado, respectivamente.' },
      { term: 'Sinapsis tripartita', meaning: 'Unidad funcional integrada por terminal presináptico, elemento postsináptico y prolongación perisináptica astrocitaria.' },
      { term: 'Oligodendrocito', meaning: 'Célula glial del SNC capaz de formar vainas de mielina en múltiples axones simultáneamente.' },
    ],
    visualCaption: 'Ultraestructura de la neurona multipolar y relación de astrocitos, oligodendrocitos, microglía y células de Schwann.',
    visualType: 'synapse',
    relatedModules: ['histology', 'neuron-lab', 'neuropathology'],
    commonMistakes: [
      'Creer que hay diez veces más células gliales que neuronas; conteos modernos por fraccionador isotrópico muestran una razón cercana a 1:1 en el encéfalo humano global.',
      'Confundir cinesina (anterógrado) con dineína (retrógrado).',
      'Pensar que una célula de Schwann mieliniza muchos axones a la vez (eso ocurre en haces amielínicos, no en los mielinizados).',
    ],
    summary: [
      'Las neuronas integran y transmiten información mediante soma, dendritas y axón polarizado por microtúbulos.',
      'Oligodendrocitos (SNC) y células de Schwann (SNP) sintetizan la mielina con distinta geometría y capacidad regenerativa.',
      'Astrocitos, microglía y ependimocitos mantienen homeostasis iónica, metabólica, inmunitaria y de barrera.',
    ],
    retrievalQuestions: [
      {
        prompt: '¿Qué diferencia estructural clave existe entre la mielinización por oligodendrocitos y por células de Schwann?',
        answer: 'Un oligodendrocito mieliniza segmentos de varios axones del SNC; una célula de Schwann mieliniza un solo internodo de un único axón mielinizado del SNP.',
      },
      {
        prompt: '¿Qué proteína motora dirige el transporte axonal retrógrado rápido?',
        answer: 'La dineína citoplasmática (asociada a dinactina).',
      },
    ],
    evidence: 'consolidada',
    refIds: ['openstax-12-2', 'ninds-brain'],
  },
  {
    id: 'les-1-04',
    level: 1,
    order: 4,
    title: 'Biofísica de la membrana en reposo: Nernst y Goldman',
    durationMin: 24,
    objectives: [
      'Explicar el origen del potencial de membrana en reposo (~ −70 mV) a partir de gradientes iónicos y permeabilidad selectiva.',
      'Calcular el potencial de equilibrio de un ion mediante la ecuación de Nernst a 37 °C.',
      'Interpretar el efecto de variaciones en el K+ extracelular usando la ecuación de Goldman-Hodgkin-Katz (GHK).',
    ],
    prerequisites: ['Histología neural: neuronas y neuroglía'],
    depths: {
      sencilla: {
        intro:
          'Incluso cuando no está enviando ningún mensaje, una neurona funciona como una pequeña batería cargada: su interior es ligeramente negativo respecto al exterior.',
        explanation: [
          'Esto sucede porque los iones (partículas con carga eléctrica) están repartidos de forma desigual: hay mucho potasio (K+) dentro y mucho sodio (Na+) fuera. Una bomba molecular (Na+/K+-ATPasa) gasta energía para mantener esa diferencia.',
          'En reposo, la membrana deja escapar con facilidad el K+ hacia afuera. Al salir cargas positivas, el interior queda cargado negativamente (alrededor de −70 milivoltios) hasta que la atracción eléctrica frena nuevas salidas netas.',
        ],
        example:
          'Si sube demasiado el potasio en la sangre (hiperpotasemia), al K+ le cuesta más salir de la neurona y la batería se descarga parcialmente, volviéndola inestable.',
        application:
          'Comprender el reposo explica por qué la falta de oxígeno —que frena la producción de ATP— colapsa rápidamente la actividad eléctrica cerebral.',
      },
      universitaria: {
        intro:
          'El potencial de membrana en reposo (Vm ≈ −65 a −75 mV) resulta del equilibrio dinámico entre el gradiente químico y el gradiente eléctrico de los iones permeantes, con predominio de la conductancia de fuga de K+.',
        explanation: [
          'Para un único ion a 37 °C (310 K), la ecuación de Nernst es Ex = (61,5 / z) · log10([X]ext / [X]int) en mV. Con concentraciones típicas, EK ≈ −90 mV, ENa ≈ +60 mV y ECl ≈ −70 a −75 mV.',
          'Como en reposo la membrana es mucho más permeable a K+ que a Na+ (relación PK : PNa : PCl ≈ 1 : 0,04 : 0,45), la ecuación de Goldman-Hodgkin-Katz (GHK) sitúa Vm cerca de EK, pero ligeramente desplazado hacia valores menos negativos por la pequeña entrada tónica de Na+.',
          'La bomba Na+/K+-ATPasa exporta 3 Na+ e importa 2 K+ por cada ATP hidrolizado: su contribución electrogénica directa es pequeña (~ −3 a −6 mV), pero es esencial para sostener los gradientes de concentración a largo plazo.',
        ],
        example:
          'Si [K+]ext = 4 mM y [K+]int = 140 mM a 37 °C, EK = 61,5 · log10(4/140) ≈ −95 mV. Si [K+]ext duplica a 8 mM, EK pasa a ~ −76 mV, despolarizando la membrana.',
        application:
          'En una membrana con Vm = −70 mV y ECl = −75 mV, abrir canales de Cl− (GABAA) produce una hiperpolarización leve y un potente cortocircuito eléctrico (inhibición por shunt).',
      },
      avanzada: {
        intro:
          'En condiciones de estado estacionario (corriente neta total nula, pero flujos individuales no nulos), la membrana neuronal se modela como un circuito RC paralelo con ramas de conductancia en serie con baterías de Nernst.',
        explanation: [
          'Mientras la ecuación de GHK asume un campo eléctrico constante en una membrana homogénea, la ecuación de conductancia de cuerdas —Vm = Σ(gi·Ei) / Σgi— prescinde de ese supuesto y deriva directamente de la ley de Ohm cuando ΣIi = 0. La fuga basal de K+ está mediada principalmente por canales de doble dominio de poro (K2P, como TASK y TREK) regulados por pH, anestésicos volátiles y tensión mecánica.',
          'La hiperpolarización en el reposo depende también de cotransportadores electroneutros de Cl−: NKCC1 (predominante en neuronas inmaduras) acumula Cl− intracelular haciendo que GABA sea despolarizante, mientras KCC2 (neuronas maduras) extruye Cl− y vuelve a GABA hiperpolarizante.',
          'El número de iones necesarios para generar −70 mV a través de una bicapa de capacitancia específica Cm ≈ 1 µF/cm² es una fracción ínfima (~10⁻⁵) del reservorio intracelular; sin embargo, en espinas dendríticas y microdominios de bajo volumen, las concentraciones locales pueden variar apreciablemente.',
        ],
        example:
          'La expresión reducida de KCC2 en el asta dorsal tras lesión nerviosa o en tejido epiléptico desplaza ECl positivamente, debilitando la inhibición GABAérgica y promoviendo hiperexcitabilidad.',
        application:
          'En registros de patch-clamp, omitir la corrección del potencial de unión líquida (LJP) o emplear pipetas con Cl− elevado distorsiona artificialmente el valor medido de Vm y la polaridad de las corrientes GABAérgicas.',
      },
    },
    terminology: [
      { term: 'Ecuación de Nernst', meaning: 'Fórmula termodinámica que calcula el potencial de equilibrio eléctrico de un ion aislado según su gradiente y valencia.' },
      { term: 'Ecuación de GHK', meaning: 'Expresión que estima Vm ponderando las concentraciones y permeabilidades relativas de K+, Na+ y Cl−.' },
      { term: 'Fuerza electromotriz (driving force)', meaning: 'Diferencia (Vm − Ex) que determina el sentido y la magnitud de la corriente neta de un ion al abrirse su canal.' },
      { term: 'Na+/K+-ATPasa', meaning: 'Bomba electrogénica primaria que extruye 3 Na+ e introduce 2 K+ por molécula de ATP consumida.' },
    ],
    visualCaption: 'Gradientes iónicos transmembrana, canales de fuga de K+ y bomba Na+/K+-ATPasa en estado de reposo.',
    visualType: 'membrane',
    relatedModules: ['electrophysiology', 'neuron-lab'],
    commonMistakes: [
      'Creer que el potencial de reposo se debe sobre todo a la electrogenicidad directa de la bomba Na+/K+-ATPasa y no a la difusión de K+.',
      'Suponer que la electroneutralidad macroscópica de la célula se pierde; la separación de cargas ocurre únicamente en una capa nanométrica adyacente a la membrana.',
      'Olvidar invertir la razón [Cl−]int / [Cl−]ext en GHK debido a la valencia negativa (z = −1) del cloruro.',
    ],
    summary: [
      'Vm en reposo (~ −70 mV) se aproxima a EK por la alta permeabilidad basal al K+.',
      'Nernst predice el equilibrio de un ion; GHK integra múltiples iones ponderados por su permeabilidad.',
      'La bomba Na+/K+-ATPasa sostiene los gradientes químicos; la hiperpotasemia despolariza la membrana.',
    ],
    retrievalQuestions: [
      {
        prompt: '¿Qué ocurre con el potencial de reposo si aumenta abruptamente [K+] extracelular?',
        answer: 'EK se vuelve menos negativo y la membrana se despolariza.',
      },
      {
        prompt: '¿Cuál es la estequiometría de la bomba Na+/K+-ATPasa por cada ATP?',
        answer: 'Salen 3 iones Na+ y entran 2 iones K+.',
      },
    ],
    evidence: 'consolidada',
    refIds: ['openstax-12-3', 'nbk-546639'],
  },
  {
    id: 'les-1-05',
    level: 1,
    order: 5,
    title: 'Meninges, sistema ventricular y líquido cefalorraquídeo',
    durationMin: 18,
    objectives: [
      'Describir las tres capas meníngeas y los espacios reales y virtuales asociados a hemorragias intracraneales.',
      'Trazar el recorrido anatómico del líquido cefalorraquídeo (LCR) desde su producción hasta su reabsorción.',
      'Diferenciar la hidrocefalia comunicante de la no comunicante (obstructiva).',
    ],
    prerequisites: ['Neurodesarrollo: del tubo neural a las vesículas encefálicas'],
    depths: {
      sencilla: {
        intro:
          'El encéfalo, blando y delicado, flota dentro del cráneo envuelto en tres membranas protectoras y un líquido claro que amortigua golpes y retira desechos.',
        explanation: [
          'De afuera hacia adentro, las meninges son duramadre (resistente como cuero), aracnoides (aspecto de telaraña) y piamadre (película fina pegada al cerebro).',
          'Por debajo de la aracnoides y dentro de cuatro cavidades internas llamadas ventrículos circula el líquido cefalorraquídeo (LCR), que se produce y renueva continuamente varias veces al día.',
        ],
        example:
          'Gracias a la flotabilidad en el LCR, un cerebro de ~1,4 kg ejerce un peso efectivo de apenas ~50 g sobre la base del cráneo.',
        application:
          'Si el drenaje del LCR se bloquea, el líquido se acumula y aumenta la presión dentro del cráneo (hidrocefalia).',
      },
      universitaria: {
        intro:
          'El compartimento meníngeo-ventricular ofrece soporte mecánico, estabilidad química y drenaje volumétrico dentro de la cavidad craneal rígida gobernada por la doctrina de Monro-Kellie.',
        explanation: [
          'La duramadre craneal posee dos hojas (perióstica y meníngea) que se separan para alojar los senos venosos durales y forman repliegues como la hoz del cerebro y la tienda del cerebelo. El espacio epidural es virtual (hematoma arterial, típicamente arteria meníngea media); el subdural es potencial (venas puente); el subaracnoideo es real y contiene LCR y grandes arterias.',
          'El LCR (~150 mL de volumen total; producción ~500 mL/día, ~0,35 mL/min) se secreta principalmente en los plexos coroideos. Fluye: ventrículos laterales → agujeros interventriculares de Monro → tercer ventrículo → acueducto cerebral de Silvio → cuarto ventrículo → agujeros laterales de Luschka y medial de Magendie → espacio subaracnoideo y cisternas → reabsorción hacia el seno sagital superior vía granulaciones aracnoideas.',
          'En la hidrocefalia no comunicante la obstrucción es intraventricular (p. ej., estenosis del acueducto); en la comunicante el flujo sale al espacio subaracnoideo pero falla la reabsorción o existe obstrucción extraventricular.',
        ],
        example:
          'En una punción lumbar se accede a la cisterna lumbar (L3-L4 o L4-L5), por debajo del cono medular (L1-L2 en adultos), para evitar lesionar la médula espinal.',
        application:
          'La relación normal glucosa LCR/suero es ~0,6 y las proteínas <45 mg/dL; en la meningitis bacteriana la glucosa cae marcadamente, suben las proteínas y predominan neutrófilos.',
      },
      avanzada: {
        intro:
          'El modelo clásico de flujo en masa unidireccional del LCR se complementa hoy con evidencias de intercambio perivascular glinfático y drenaje linfático dural.',
        explanation: [
          'La doctrina de Monro-Kellie establece que la suma de volúmenes de parénquima (~80 %), sangre (~10 %) y LCR (~10 %) es constante en el cráneo cerrado. La curva de elastancia intracraneal es exponencial: tras agotar la compensación espacial, pequeños incrementos de volumen disparan la presión intracraneal (PIC) y reducen la presión de perfusión cerebral (PPC = PAM − PIC).',
          'En los plexos coroideos, la secreción activa depende de la Na+/K+-ATPasa en la membrana apical (orientación inversa al epitelio renal), cotransportadores NKCC1 y canales AQP1, junto con anhidrasa carbónica que genera HCO3−.',
          'Estudios de imagen in vivo sugieren que, además de las vellosidades aracnoideas, el LCR drena hacia vasos linfáticos meníngeos adyacentes a los senos durales y a través de la lámina cribosa hacia ganglios cervicales profundos; el sistema glinfático mediado por AQP4 astrocitaria incrementa su intercambio durante el sueño de ondas lentas (evidencia en consolidación en humanos).',
        ],
        example:
          'En la hidrocefalia normotensiva (tríada de Hakim-Adams: apraxia de la marcha, deterioro cognitivo e incontinencia urinaria), la ventriculomegalia es desproporcionada respecto a la atrofia sulcal (DESH) con presión de apertura normal.',
        application:
          'La tercera ventriculostomía endoscópica resuelve hidrocefalias obstructivas por estenosis acueductal al derivar LCR del tercer ventrículo a la cisterna interpeduncular sin válvula permanente.',
      },
    },
    terminology: [
      { term: 'Plexo coroideo', meaning: 'Estructura ependimovascular intraventricular responsable de la mayor parte de la secreción activa de LCR.' },
      { term: 'Acueducto cerebral', meaning: 'Conducto mesencefálico estrecho que comunica el tercer y el cuarto ventrículo; sitio frecuente de obstrucción.' },
      { term: 'Granulaciones aracnoideas', meaning: 'Proyecciones de la aracnoides hacia los senos venosos durales que actúan como válvulas de drenaje de LCR dependientes de presión.' },
      { term: 'Doctrina de Monro-Kellie', meaning: 'Principio que señala que el volumen total intracraneal (encéfalo + sangre + LCR) permanece constante dentro del cráneo rígido.' },
    ],
    visualCaption: 'Trayecto anatómico del LCR desde los plexos coroideos hasta las granulaciones aracnoideas y relación de las tres meninges.',
    visualType: 'vascular',
    relatedModules: ['csf', 'atlas', 'vascular'],
    commonMistakes: [
      'Confundir los agujeros de Monro (ventrículos laterales → III) con Luschka y Magendie (IV → espacio subaracnoideo).',
      'Creer que el LCR normal contiene abundantes células o proteínas; es cristalino («agua de roca») y normalmente tiene ≤5 leucocitos/µL.',
      'Realizar punción lumbar a nivel L1 pensando que la médula termina en el sacro; en el adulto termina en L1-L2.',
    ],
    summary: [
      'Duramadre, aracnoides y piamadre protegen al SNC; el LCR ocupa ventrículos y espacio subaracnoideo.',
      'Se producen ~500 mL/día para un volumen circulante de ~150 mL (recambio ~3 veces/día).',
      'La hidrocefalia obstructiva bloquea el sistema intraventricular; la comunicante afecta el espacio subaracnoideo o su reabsorción.',
    ],
    retrievalQuestions: [
      {
        prompt: 'Enumere en orden los conductos y aberturas que atraviesa el LCR desde los ventrículos laterales hasta el espacio subaracnoideo.',
        answer: 'Ventrículos laterales → agujeros de Monro → tercer ventrículo → acueducto de Silvio → cuarto ventrículo → agujeros de Luschka y Magendie → espacio subaracnoideo.',
      },
      {
        prompt: '¿Qué diferencia a la hidrocefalia comunicante de la no comunicante?',
        answer: 'En la no comunicante el bloqueo está dentro del sistema ventricular (p. ej., acueducto); en la comunicante los ventrículos comunican con el espacio subaracnoideo, pero falla la circulación externa o la reabsorción.',
      },
    ],
    evidence: 'consolidada',
    refIds: ['openstax-13-3', 'nbk-560875', 'nbk-459360'],
  },

  // -------------------------------------------------------------------------
  // NIVEL 2
  // -------------------------------------------------------------------------
  {
    id: 'les-2-01',
    level: 2,
    order: 6,
    title: 'El potencial de acción y el modelo de Hodgkin-Huxley',
    durationMin: 26,
    objectives: [
      'Secuenciar las fases del potencial de acción y las conductancias iónicas de Na+ y K+ subyacentes.',
      'Distinguir los periodos refractarios absoluto y relativo y su base molecular en los canales de Na+ dependientes de voltaje.',
      'Explicar la ley del todo o nada y las variables de compuerta (m, h, n) de Hodgkin y Huxley.',
    ],
    prerequisites: ['Biofísica de la membrana en reposo: Nernst y Goldman'],
    depths: {
      sencilla: {
        intro:
          'El potencial de acción es el «impulso eléctrico» estándar con el que las neuronas envían señales a larga distancia sin que el mensaje pierda fuerza.',
        explanation: [
          'Si un estímulo es lo bastante fuerte para cruzar un umbral, se abren de golpe puertas para el sodio (Na+). El Na+ entra y el interior pasa de negativo a positivo en menos de un milisegundo.',
          'Enseguida esas puertas de sodio se bloquean y se abren puertas de potasio (K+), que sale rápidamente y devuelve el interior a su voltaje negativo de reposo. Si el estímulo no llega al umbral, el impulso simplemente no ocurre (todo o nada).',
        ],
        example:
          'Disparar una neurona se parece a presionar el interruptor de una luz o derribar una ficha de dominó: o supera el punto crítico y produce un impulso completo, o no dispara.',
        application:
          'El cerebro no codifica un sonido más fuerte con impulsos más altos, sino con más impulsos por segundo (frecuencia de disparo).',
      },
      universitaria: {
        intro:
          'El potencial de acción (PA) es una inversión transitoria y regenerativa del potencial de membrana de ~1–2 ms, originada típicamente en el segmento inicial del axón por su alta densidad de canales Nav.',
        explanation: [
          'Al alcanzar el umbral (~ −55 mV), la retroalimentación positiva de apertura rápida de canales Nav despolariza la membrana hacia ENa (alcanzando ~ +30 a +40 mV; no llega a +60 mV porque la inactivación de Na+ y la activación de K+ comienzan antes).',
          'La repolarización ocurre por dos procesos concurrentes: inactivación rápida de canales Nav y apertura retardada de canales Kv (rectificadores tardíos). Como Kv cierra lentamente, Vm cae brevemente por debajo del reposo hacia EK (poshiperpolarización o periodo de infradescarga).',
          'Durante el periodo refractario absoluto (PRA) es imposible generar otro PA porque la mayoría de los canales Nav están abiertos o inactivados. Durante el periodo refractario relativo (PRR) parte de los Nav ya se recuperaron, pero la elevada gK y los Nav aún inactivados exigen un estímulo supraumbral.',
        ],
        example:
          'La tetrodotoxina (TTX) bloquea el poro externo de los canales Nav e impide la fase ascendente; el tetraetilamonio (TEA) bloquea los Kv y prolonga notablemente la repolarización.',
        application:
          'Los anestésicos locales (como lidocaína) bloquean los canales Nav desde el lado intracelular, con mayor afinidad por su estado abierto/inactivado (bloqueo dependiente de uso), impidiendo la transmisión nociceptiva.',
      },
      avanzada: {
        intro:
          'Formulado en 1952 en el axón gigante de calamar a 6,3 °C mediante pinzamiento de voltaje (voltage clamp), el modelo de Hodgkin-Huxley cuantificó la excitabilidad mediante un sistema de cuatro ecuaciones diferenciales ordinarias.',
        explanation: [
          'La corriente total de membrana se expresa como I = Cm(dV/dt) + ḡNa·m³h·(V − ENa) + ḡK·n⁴·(V − EK) + gL·(V − EL). Aquí m (activación rápida de Na+), h (inactivación lenta de Na+) y n (activación retardada de K+) son probabilidades adimensionales de compuerta en [0, 1] cuyas tasas α(V) y β(V) obedecen cinéticas de primer orden dependientes del voltaje.',
          'Estructuralmente, la subunidad α de Nav posee cuatro dominios homólogos (DI–DIV) con seis segmentos transmembrana (S1–S6): S4 actúa como sensor de voltaje por sus residuos cargados positivamente (arginina/lisina cada tres posiciones), mientras el lazo intracelular DIII–DIV (motivo IFM) actúa como compuerta de inactivación rápida (modelo de bola y cadena / bisagra).',
          'En neuronas corticales de mamífero, la existencia de múltiples familias adicionales de canales (HCN/Ih, Nav1.1/1.2/1.6, Kv1/Kv3/Kv7, BK/SK) produce perfiles de disparo diversos (rápido, en ráfagas, adaptativo) que exceden la dinámica original de dos conductancias activas.',
        ],
        example:
          'Las mutaciones de pérdida de función en SCN1A (Nav1.1, expresado preferentemente en interneuronas GABAérgicas parvalbúmina+) causan síndrome de Dravet por desinhibición de red.',
        application:
          'La acomodación ante rampas de despolarización lentas —como en la hiperpotasemia crónica— refleja la caída progresiva de la variable h (inactivación en estado estacionario) antes de alcanzar el pico de m³.',
      },
    },
    terminology: [
      { term: 'Umbral de excitación', meaning: 'Voltaje crítico en el que la corriente entrante de Na+ supera a las corrientes salientes de fuga y K+, volviendo la despolarización autorregenerativa.' },
      { term: 'Inactivación de Nav', meaning: 'Oclusión rápida del poro del canal de Na+ a pesar de persistir la despolarización; requiere repolarización para recuperarse.' },
      { term: 'Periodo refractario absoluto', meaning: 'Intervalo en el que ningún estímulo, por intenso que sea, puede disparar un nuevo PA.' },
      { term: 'Segmento inicial del axón', meaning: 'Región amielínica proximal enriquecida en canales Nav (anclados por anquirina-G) con el umbral más bajo de la neurona.' },
    ],
    visualCaption: 'Curva temporal del potencial de acción junto a las conductancias transitorias gNa y gK y los periodos refractarios.',
    visualType: 'membrane',
    relatedModules: ['electrophysiology', 'neuron-lab'],
    commonMistakes: [
      'Confundir el estado «cerrado» (en reposo, listo para abrirse) con el estado «inactivado» (bloqueado, refractario) del canal Nav.',
      'Pensar que la bomba Na+/K+-ATPasa produce la repolarización del PA; esta se debe a la inactivación de Nav y la salida de K+ por Kv.',
      'Suponer que el modelo de Hodgkin-Huxley se parametrizó a 37 °C en neuronas humanas; se obtuvo en axón gigante de calamar a 6,3 °C.',
    ],
    summary: [
      'La despolarización depende de la entrada rápida de Na+ (Nav); la repolarización, de la inactivación de Nav y salida de K+ (Kv).',
      'La inactivación de Nav explica el periodo refractario absoluto y la propagación ortodrómica unidireccional.',
      'Hodgkin y Huxley modelaron gNa = ḡNa·m³h y gK = ḡK·n⁴ con cinéticas dependientes del voltaje.',
    ],
    retrievalQuestions: [
      {
        prompt: '¿Por qué un potencial de acción no viaja normalmente hacia atrás por el segmento que acaba de atravesar?',
        answer: 'Porque la membrana inmediatamente previa se encuentra en periodo refractario absoluto por inactivación de sus canales Nav.',
      },
      {
        prompt: '¿Qué representan las variables m, h y n en el modelo de Hodgkin-Huxley?',
        answer: 'm es la compuerta de activación de Na+, h la de inactivación de Na+ y n la de activación de K+.',
      },
    ],
    evidence: 'consolidada',
    refIds: ['nbk-546639', 'pmid-12991237'],
  },
  {
    id: 'les-2-02',
    level: 2,
    order: 7,
    title: 'Propagación axonal, mielina y conducción saltatoria',
    durationMin: 20,
    objectives: [
      'Explicar la teoría del cable mediante la constante de espacio (λ) y la constante de tiempo (τ).',
      'Comparar la propagación continua en axones amielínicos con la conducción saltatoria en axones mielinizados.',
      'Relacionar la clasificación de fibras nerviosas periféricas con su diámetro, mielinización y velocidad de conducción.',
    ],
    prerequisites: ['El potencial de acción y el modelo de Hodgkin-Huxley'],
    depths: {
      sencilla: {
        intro:
          'Una vez que nace el impulso eléctrico, debe recorrer axones que en el cuerpo humano pueden medir más de un metro, desde la espalda baja hasta los dedos del pie.',
        explanation: [
          'En un axón desnudo, el impulso tiene que renovarse paso a paso en cada pequeño tramo, lo cual es lento y gasta mucha energía. En un axón cubierto de mielina, el impulso se regenera solo en unos huecos estrechos llamados nódulos de Ranvier.',
          'Al parecer que «salta» de un nódulo al siguiente (conducción saltatoria), la señal puede superar los 100 m/s ocupando mucho menos espacio y consumiendo menos ATP.',
        ],
        example:
          'Cuando la mielina se daña en el nervio óptico (neuritis óptica), las señales llegan retrasadas y desincronizadas, causando visión borrosa o pérdida de contraste.',
        application:
          'La conducción saltatoria permite reflejos rápidos sin necesidad de tener nervios tan gruesos como una manguera.',
      },
      universitaria: {
        intro:
          'La velocidad de propagación del potencial de acción depende de las propiedades pasivas de cable del axón: resistencia de membrana (rm), resistencia axial interna (ri) y capacitancia de membrana (cm).',
        explanation: [
          'La constante de espacio λ = √(rm / ri) indica la distancia a la que un cambio de voltaje pasivo cae al 37 % (1/e) de su valor inicial. La constante de tiempo τ = rm · cm marca el tiempo necesario para alcanzar el 63 % del voltaje final.',
          'Dos estrategias evolutivas aceleran la conducción: aumentar el diámetro axonal (reduce ri ∝ 1/r², elevando v ∝ √r en fibras amielínicas) o envolver el axón en mielina (incrementa rm, reduce drásticamente cm y aumenta λ, con v proporcional al diámetro en fibras mielinizadas).',
          'En los nódulos de Ranvier (1–2 µm) se concentran densamente los canales Nav (~1000/µm²); los internodos (0,2–2 mm) carecen prácticamente de Nav y transmiten la corriente pasivamente a gran velocidad.',
        ],
        example:
          'Las fibras motoras Aα (12–20 µm, mielinizadas) conducen a 70–120 m/s; las fibras nociceptivas C (0,4–1,2 µm, amielínicas) lo hacen a 0,5–2 m/s, explicando el «primer dolor» agudo (Aδ) y el «segundo dolor» sordo (C).',
        application:
          'En los estudios de conducción nerviosa (electroneurografía), las neuropatías desmielinizantes enlentecen la velocidad y prolongan latencias, mientras las axonales reducen sobre todo la amplitud del potencial compuesto.',
      },
      avanzada: {
        intro:
          'La eficiencia saltatoria reposa en la microarquitectura altamente compartimentada del complejo nodo-paranodo-yuxtaparanodo y en una relación geométrica óptima entre axón y vaina (razón g).',
        explanation: [
          'El dominio nodal agrupa Nav1.6, neurofascina-186, NrCAM y βIV-espectrina unidos a anquirina-G. El paranodo sella la mielina al axolema mediante complejos axogliales Caspr/contactina-neurofascina-155, impidiendo corrientes de cortocircuito submiélinicas. El yuxtaparanodo confina canales Kv1.1/Kv1.2 junto a Caspr2 para estabilizar el potencial internodal.',
          'La razón g (diámetro axonal interno / diámetro externo de la fibra) óptima en el SNC oscila en ~0,6–0,77, maximizando la velocidad para un diámetro total dado. La mielina no es un aislante inerte: estudios de plasticidad adaptativa muestran que la actividad neuronal modula el grosor de la vaina para sincronizar tiempos de llegada en circuitos distribuidos.',
          'En la desmielinización aguda, el factor de seguridad cae por aumento de cm y caída de rm, generando dispersión temporal y bloqueo de conducción (empeorado por el calor, fenómeno de Uhthoff, debido a la aceleración de la inactivación de Nav).',
        ],
        example:
          'Tras la desmielinización en la esclerosis múltiple, la redistribución difusa de Nav1.2/Nav1.6 en el segmento desnudo puede restaurar conducción continua lenta, pero eleva la demanda energética y la sobrecarga axonal de Na+/Ca2+ vía intercambiador NCX.',
        application:
          'La dalfampridina (4-aminopiridina), bloqueador de canales Kv expuestos, prolonga la duración del PA para aumentar el factor de seguridad y mejorar la velocidad de la marcha en algunos pacientes con esclerosis múltiple.',
      },
    },
    terminology: [
      { term: 'Constante de espacio (λ)', meaning: 'Distancia a la que una despolarización pasiva se atenúa al 37 %; aumenta con mayor diámetro y con mielinización.' },
      { term: 'Constante de tiempo (τ)', meaning: 'Producto rm·cm que caracteriza la rapidez con la que se carga o descarga la membrana; gobierna la sumación temporal.' },
      { term: 'Nódulo de Ranvier', meaning: 'Interrupción periódica de la vaina de mielina altamente enriquecida en canales Nav para regenerar el PA.' },
      { term: 'Fenómeno de Uhthoff', meaning: 'Empeoramiento reversible de síntomas neurológicos por elevación térmica en vías desmielinizadas.' },
    ],
    visualCaption: 'Comparación de circuitos locales en conducción continua frente a conducción saltatoria entre nódulos de Ranvier.',
    visualType: 'membrane',
    relatedModules: ['electrophysiology', 'pns', 'neuropathology'],
    commonMistakes: [
      'Creer que el voltaje salta literalmente por el aire fuera del axón; en realidad la corriente eléctrica viaja pasivamente por el interior del axoplasma y se regenera en el siguiente nódulo.',
      'Pensar que la mielina aumenta la capacitancia; en realidad la disminuye drásticamente al incrementar el espesor del dieléctrico.',
      'Confundir el efecto de la desmielinización (baja velocidad) con la degeneración axonal pura (baja amplitud, velocidad relativamente preservada).',
    ],
    summary: [
      'La mielina eleva rm y reduce cm, aumentando λ y permitiendo la conducción saltatoria rápida y económica.',
      'Las fibras Aα/Aβ mielinizadas conducen decenas de metros por segundo; las fibras C amielínicas, <2 m/s.',
      'La pérdida de mielina desorganiza la compartimentación nodal y provoca enlentecimiento o bloqueo de conducción.',
    ],
    retrievalQuestions: [
      {
        prompt: '¿Cómo modifica la mielina la resistencia (rm) y la capacitancia (cm) de la membrana internodal?',
        answer: 'Aumenta drásticamente rm y disminuye drásticamente cm.',
      },
      {
        prompt: '¿Por qué el calor empeora transitoriamente los síntomas en una vía desmielinizada (fenómeno de Uhthoff)?',
        answer: 'Porque acelera la inactivación de los canales Nav, acortando el PA y reduciendo el factor de seguridad por debajo del umbral necesario para excitar el siguiente nódulo.',
      },
    ],
    evidence: 'consolidada',
    refIds: ['openstax-12-3', 'nbk-546639', 'nbk-499849'],
  },
  {
    id: 'les-2-03',
    level: 2,
    order: 8,
    title: 'Transmisión sináptica eléctrica y química',
    durationMin: 22,
    objectives: [
      'Comparar estructura, velocidad, direccionalidad y plasticidad de las sinapsis eléctricas y químicas.',
      'Describir los pasos de la exocitosis vesicular dependiente de Ca2+ y la maquinaria SNARE.',
      'Explicar los potenciales postsinápticos excitatorios (PEPS), inhibitorios (PIPS) y la sumación espacial y temporal.',
    ],
    prerequisites: ['El potencial de acción y el modelo de Hodgkin-Huxley'],
    depths: {
      sencilla: {
        intro:
          'Las sinapsis son los puntos de encuentro donde una neurona pasa su mensaje a otra, a un músculo o a una glándula.',
        explanation: [
          'En la sinapsis eléctrica, dos células se conectan por pequeños túneles que dejan pasar la corriente directamente y casi sin retraso. En la sinapsis química —la más común en humanos— existe un espacio diminuto llamado hendidura sináptica.',
          'Al llegar un impulso eléctrico a la sinapsis química, la neurona libera moléculas mensajeras (neurotransmisores) que cruzan ese espacio y encajan en receptores de la neurona siguiente, empujándola a activarse o a frenarse.',
        ],
        example:
          'Una neurona recibe miles de votos a favor (excitación) y en contra (inhibición) a la vez; solo si la suma neta supera el umbral dispara su propio impulso.',
        application:
          'La gran mayoría de los medicamentos psiquiátricos y neurológicos actúan modificando algún paso de la sinapsis química.',
      },
      universitaria: {
        intro:
          'Mientras las sinapsis eléctricas sincronizan poblaciones con retardo prácticamente nulo, las sinapsis químicas permiten amplificación, inversión de signo (inhibición) y plasticidad computacional.',
        explanation: [
          'Las sinapsis eléctricas están formadas por uniones comunicantes (dos conexones acoplados, cada uno con seis conexinas, como Cx36 en interneuronas) con separación de ~3,5 nm y conducción habitualmente bidireccional.',
          'En la sinapsis química (hendidura ~20–40 nm, retardo ~0,3–1 ms): 1) el PA despolariza el botón terminal; 2) se abren canales de Ca2+ dependientes de voltaje (Cav); 3) el Ca2+ entra y se une a sinaptotagmina; 4) el complejo SNARE (sinaptobrevina/VAMP, sintaxina, SNAP-25) fusiona la vesícula en la zona activa; 5) el neurotransmisor difunde y activa receptores postsinápticos; 6) la señal termina por recaptación, degradación enzimática o difusión.',
          'Los PEPS despolarizan la membrana acercándola al umbral; los PIPS la hiperpolarizan o la sujetan mediante inhibición por cortocircuito. La neurona integra estas señales graduadas por sumación temporal (pulsos sucesivos en la misma sinapsis, favorecida por τ alta) y sumación espacial (entradas simultáneas en distintas sinapsis, favorecida por λ alta).',
        ],
        example:
          'En la unión neuromuscular, un único potencial de acción libera decenas a cientos de cuantos de acetilcolina, generando un potencial de placa motora que siempre supera el umbral (alto margen de seguridad).',
        application:
          'Las toxinas botulínica y tetánica son metaloproteasas de zinc que escinden proteínas SNARE, bloqueando la exocitosis vesicular (en la unión neuromuscular o en interneuronas inhibitorias espinales, respectivamente).',
      },
      avanzada: {
        intro:
          'La liberación sináptica es cuántica, probabilística y altamente no lineal respecto al calcio: la respuesta se describe mediante el análisis binomial de Katz (m = n · p · q).',
        explanation: [
          'Los canales Cav2.1 (P/Q) y Cav2.2 (N) se acoplan a escala nanométrica con el complejo de cebado (Munc13, Munc18, RIM, RIM-BP) en la zona activa. La sinaptotagmina-1 requiere la unión cooperativa de varios iones Ca2+ en sus dominios C2A/C2B para desplazar la complexina y catalizar el cierre completo en cremallera del haz de cuatro hélices SNARE (liberación ∝ [Ca2+]³,⁵–⁴).',
          'Los potenciales postsinápticos en miniatura (mEPSP) reflejan la fusión espontánea de un único cuanto (vesícula). La plasticidad a corto plazo —facilitación por Ca2+ residual, potenciación postetánica y depresión por agotamiento del reservorio fácilmente liberable (RRP)— dota a la sinapsis de propiedades de filtro pasa-altos o pasa-bajos.',
          'En las dendritas, los PIPS perisomáticos (GABAérgicos de células en cesta) regulan la ganancia y el tiempo de disparo, mientras que la inhibición dendrítica distal (células Martinotti) frena espigas locales de NMDA y Ca2+. El reciclaje vesicular combina endocitosis ultrarrápida, mediada por clatrina/dinamina y, en debate cuantitativo, «kiss-and-run».',
        ],
        example:
          'En el síndrome miasténico de Lambert-Eaton, autoanticuerpos contra Cav2.1 presinápticos reducen la probabilidad de liberación p; la estimulación repetitiva de alta frecuencia acumula Ca2+ y produce facilitación incremental.',
        application:
          'El análisis de la razón de pulsos pareados (PPR) en electrofisiología permite inferir si un cambio en la eficacia sináptica es presináptico (cambio en p) o postsináptico (cambio en q).',
      },
    },
    terminology: [
      { term: 'Complejo SNARE', meaning: 'Ensamblaje proteico (sinaptobrevina, sintaxina, SNAP-25) que impulsa la fusión de la membrana vesicular con la membrana presináptica.' },
      { term: 'Sinaptotagmina', meaning: 'Proteína vesicular sensora de Ca2+ que dispara la exocitosis sincrónica rápida.' },
      { term: 'PEPS / PIPS', meaning: 'Cambios graduados del potencial postsináptico que aumentan (excitatorio) o disminuyen (inhibitorio) la probabilidad de disparo.' },
      { term: 'Sumación espacial y temporal', meaning: 'Integración de potenciales sinápticos procedentes de múltiples sitios simultáneos o de disparos repetidos en el mismo sitio.' },
    ],
    visualCaption: 'Ciclo de la vesícula sináptica en la zona activa y sumación de PEPS y PIPS en el segmento inicial del axón.',
    visualType: 'synapse',
    relatedModules: ['synapse', 'neuron-lab', 'neurochemistry'],
    commonMistakes: [
      'Confundir el ion que dispara la exocitosis: es el Ca2+ (por Cav), no el Na+ del potencial de acción.',
      'Creer que un PIPS siempre debe hiperpolarizar la membrana; la inhibición por shunt puede ocurrir con Vm = ECl sin cambio de voltaje.',
      'Pensar que el efecto excitatorio o inhibitorio reside en la molécula del neurotransmisor; depende del receptor postsináptico y de los canales que acopla.',
    ],
    summary: [
      'Las sinapsis eléctricas usan conexinas para transmisión instantánea; las químicas usan neurotransmisores con mayor versatilidad.',
      'La entrada presináptica de Ca2+ activa la sinaptotagmina y la fusión mediada por proteínas SNARE.',
      'PEPS y PIPS son respuestas graduadas que se integran por sumación temporal y espacial antes de alcanzar el umbral.',
    ],
    retrievalQuestions: [
      {
        prompt: '¿Qué proteína actúa como sensor principal de Ca2+ para la exocitosis sináptica rápida?',
        answer: 'La sinaptotagmina (principalmente sinaptotagmina-1).',
      },
      {
        prompt: '¿Cuál de los tres mecanismos de terminación predomina para finalizar la acción del glutamato en la hendidura?',
        answer: 'La recaptación activa, principalmente por transportadores EAAT1/EAAT2 en los astrocitos perisinápticos.',
      },
    ],
    evidence: 'consolidada',
    refIds: ['openstax-12-3', 'nbk-539894'],
  },
  {
    id: 'les-2-04',
    level: 2,
    order: 9,
    title: 'Sistemas de neurotransmisores y receptores',
    durationMin: 24,
    objectives: [
      'Clasificar los principales neurotransmisores según su naturaleza química (aminoácidos, monoaminas, acetilcolina, péptidos y gases).',
      'Diferenciar los mecanismos y escalas temporales de los receptores ionotrópicos y metabotrópicos (GPCR).',
      'Localizar los núcleos de origen y funciones principales de las vías colinérgica, dopaminérgica, noradrenérgica y serotoninérgica.',
    ],
    prerequisites: ['Transmisión sináptica eléctrica y química'],
    depths: {
      sencilla: {
        intro:
          'El cerebro utiliza decenas de mensajeros químicos diferentes. Mientras algunos actúan como el acelerador y el freno rápidos, otros ajustan el «tono» general de atención, ánimo o motivación.',
        explanation: [
          'El glutamato es el principal acelerador (excitatorio) y el GABA el principal freno (inhibitorio) del encéfalo. La dopamina, la serotonina, la noradrenalina y la acetilcolina modulan grandes regiones a la vez.',
          'Los receptores ionotrópicos son cerraduras que forman parte de la propia puerta (abren al instante); los metabotrópicos activan una cadena interna de mensajeros, por lo que actúan más despacio pero su efecto dura más.',
        ],
        example:
          'Un mismo neurotransmisor puede tener efectos distintos: la acetilcolina contrae el músculo esquelético, pero frena los latidos del corazón porque allí encaja en un receptor diferente.',
        application:
          'Restaurar el equilibrio de un sistema —como aportar levodopa en el párkinson— alivia los síntomas motores derivados de la falta de dopamina.',
      },
      universitaria: {
        intro:
          'El efecto fisiológico de un neurotransmisor viene determinado por el receptor acoplado: canales activados por ligando (ionotrópicos, ms) o receptores acoplados a proteínas G (metabotrópicos, cientos de ms a minutos).',
        explanation: [
          'Aminoácidos: glutamato (principal excitador del SNC; receptores AMPA, kainato, NMDA y mGluR), GABA (principal inhibidor encefálico; GABAA ionotrópico de Cl−, GABAB metabotrópico Gi) y glicina (principal inhibidor en médula espinal y tronco; canal de Cl−).',
          'Acetilcolina (ACh): sintetizada por ChAT y degradada por acetilcolinesterasa (AChE); actúa en receptores nicotínicos (ionotrópicos catiónicos) y muscarínicos (M1–M5). En el SNC destaca el núcleo basal de Meynert (atención y memoria).',
          'Monoaminas neuromoduladoras: dopamina (vías nigroestriatal desde sustancia negra pars compacta, mesolímbica y mesocortical desde ATV, tuberoinfundibular desde núcleo arcuato; receptores D1-like Gs y D2-like Gi), noradrenalina (locus coeruleus; α1 Gq, α2 Gi, β Gs) y serotonina (núcleos del rafe; 5-HT3 ionotrópico, el resto GPCR).',
        ],
        example:
          'En la vía nigroestriatal, la dopamina excita la vía directa (D1) e inhibe la vía indirecta (D2), facilitando en conjunto la iniciación del movimiento.',
        application:
          'Los receptores NMDA requieren glutamato, coagonista (glicina o D-serina) y despolarización previa para expulsar el tapón de Mg2+ de su poro, permitiendo la entrada de Ca2+.',
      },
      avanzada: {
        intro:
          'La señalización neuroquímica abarca desde transmisión sináptica rápida «punto a punto» hasta transmisión por volumen, cotransmisión y señalización retrógrada lipídica o gaseosa.',
        explanation: [
          'En los receptores AMPA, la edición postranscripcional del ARN de la subunidad GluA2 (sitio Q/R) introduce una arginina positiva que vuelve al canal impermeable al Ca2+; los receptores AMPA carentes de GluA2 participan en plasticidad específica y excitotoxicidad. Los NMDA son heterotetrámeros (dos GluN1 obligatorias y dos GluN2A–D/GluN3) cuya transición evolutiva de GluN2B a GluN2A acelera la cinética de decaimiento.',
          'Las proteínas G heterotriméricas se acoplan a vías canónicas —Gs activa adenilil ciclasa/AMPc/PKA; Gi/o la inhibe, abre canales GIRK y cierra Cav; Gq/11 activa PLCβ/IP3-DAG/PKC— pero también exhiben agonismo sesgado hacia β-arrestina y señalización endosomal.',
          'Mensajeros no convencionales incluyen endocannabinoides (anandamida, 2-AG), sintetizados a demanda en la postsinapsis y liberados retrógradamente hacia receptores CB1 presinápticos (suprimiendo la liberación en DSI/DSE), y óxido nítrico (NO), gas difusible sintetizado por nNOS que activa la guanilil ciclasa soluble.',
        ],
        example:
          'En la isquemia cerebral aguda, el fallo energético invierte los transportadores de glutamato; la sobreactivación sostenida de NMDA extrasinápticos (ricos en GluN2B) produce sobrecarga de Ca2+, activación de calpaínas/nNOS y muerte excitotóxica.',
        application:
          'Las benzodiazepinas son moduladores alostéricos positivos de GABAA (unión en la interfaz α/γ, aumentando la frecuencia de apertura), mientras que los barbitúricos prolongan la duración de apertura y a dosis altas pueden abrir el canal directamente.',
      },
    },
    terminology: [
      { term: 'Receptor ionotrópico', meaning: 'Complejo multimérico que integra sitio de unión al ligando y poro iónico; media respuestas rápidas de milisegundos.' },
      { term: 'Receptor metabotrópico', meaning: 'Receptor de siete dominios transmembrana acoplado a proteína G que modula canales o enzimas vía segundos mensajeros.' },
      { term: 'Detector de coincidencia NMDA', meaning: 'Receptor ionotrópico de glutamato que exige simultáneamente ligando y despolarización postsináptica para liberar su bloqueo por Mg2+.' },
      { term: 'Transmisión por volumen', meaning: 'Difusión extrasináptica de neuromoduladores que actúan sobre receptores situados a micrómetros del sitio de liberación.' },
    ],
    visualCaption: 'Comparación de receptores ionotrópicos y metabotrópicos y mapa de núcleos monoaminérgicos y colinérgicos.',
    visualType: 'synapse',
    relatedModules: ['neurochemistry', 'neuropharmacology', 'synapse'],
    commonMistakes: [
      'Reducir la dopamina únicamente a «molécula del placer»; codifica fundamentalmente error de predicción de recompensa, saliencia motivacional y control motor.',
      'Pensar que todos los receptores de serotonina son metabotrópicos; el subtipo 5-HT3 es un canal catiónico ionotrópico.',
      'Creer que las benzodiazepinas son agonistas ortostéricos de GABA; requieren GABA endógeno para incrementar la conductancia (moduladores alostéricos positivos).',
    ],
    summary: [
      'Glutamato (excitación) y GABA/glicina (inhibición) sostienen la transmisión rápida; ACh y monoaminas neuromodulan redes.',
      'Los núcleos clave de origen son: Meynert (ACh), SNc y ATV (DA), locus coeruleus (NA) y rafe (5-HT).',
      'Los receptores ionotrópicos son rápidos y directos; los metabotrópicos (Gs, Gi, Gq) son más lentos y duraderos.',
    ],
    retrievalQuestions: [
      {
        prompt: '¿Qué núcleo del tronco encefálico es la fuente principal de noradrenalina cortical?',
        answer: 'El locus coeruleus (en el puente dorsal).',
      },
      {
        prompt: '¿Qué dos condiciones simultáneas necesita un receptor NMDA para conducir Ca2+ y Na+?',
        answer: 'Unión de glutamato (más coagonista glicina/D-serina) y despolarización postsináptica que expulse el ion Mg2+ del poro.',
      },
    ],
    evidence: 'consolidada',
    refIds: ['nbk-539894', 'openstax-15-1'],
  },
  {
    id: 'les-2-05',
    level: 2,
    order: 10,
    title: 'Plasticidad sináptica: LTP, LTD y regla STDP',
    durationMin: 24,
    objectives: [
      'Explicar el postulado de Hebb y las propiedades de cooperatividad, asociatividad y especificidad de la LTP.',
      'Contrastar las cascadas de señalización de LTP temprana, LTP tardía y LTD dependientes de NMDA.',
      'Describir la plasticidad dependiente del tiempo de disparo (STDP) según Bi y Poo (1998).',
    ],
    prerequisites: ['Sistemas de neurotransmisores y receptores'],
    depths: {
      sencilla: {
        intro:
          'El cerebro no es un circuito soldado para siempre: cada vez que aprendes algo, las conexiones entre neuronas cambian de fuerza para guardar esa experiencia.',
        explanation: [
          'Cuando dos neuronas se activan juntas de forma repetida y coordinada, su conexión se vuelve más eficiente (potenciación a largo plazo o LTP). Si se activan de forma débil o descoordinada, la conexión se debilita (depresión a largo plazo o LTD).',
          'Además importa el orden exacto: si la neurona emisora dispara justo antes de que responda la receptora, el vínculo se refuerza; si llega justo después, se debilita.',
        ],
        example:
          'Practicar una escala en el piano repetidamente refuerza las sinapsis motoras correctas y debilita las erróneas, volviendo el movimiento fluido y automático.',
        application:
          'El aprendizaje espaciado y la práctica activa aprovechan los mecanismos celulares que estabilizan las memorias en proteínas nuevas.',
      },
      universitaria: {
        intro:
          'La plasticidad sináptica de largo plazo —estudiada clásicamente en la sinapsis colateral de Schaffer–CA1 del hipocampo— constituye el principal correlato celular del aprendizaje y la memoria.',
        explanation: [
          'La LTP dependiente de NMDA requiere un flujo rápido y elevado de Ca2+ postsináptico. Este activa CaMKII, que promueve la fosforilación e inserción de nuevos receptores AMPA en la densidad postsináptica (LTP temprana, 1–3 h, independiente de síntesis proteica).',
          'La LTP tardía (horas a meses) exige activación de PKA/MAPK, fosforilación del factor de transcripción CREB, síntesis de nuevas proteínas (BDNF, proteínas estructurales) y crecimiento de espinas dendríticas.',
          'La LTD ocurre ante estimulación de baja frecuencia (~1 Hz) que genera una elevación moderada y prolongada de Ca2+; esto activa fosfatasas (calcineurina/PP1) que desfosforilan e internalizan receptores AMPA por endocitosis.',
          'En la regla STDP (Bi y Poo, 1998), una diferencia temporal Δt = t_post − t_pre positiva (~ +5 a +20 ms, pre antes que post) induce LTP, mientras que Δt negativa (~ −20 a 0 ms, post antes que pre) induce LTD.',
        ],
        example:
          'Las «sinapsis silenciosas» contienen solo receptores NMDA y no responden en reposo; tras la inducción de LTP, reclutan receptores AMPA y se vuelven funcionales.',
        application:
          'El bloqueo de receptores NMDA (p. ej., con APV) impide la inducción de LTP y el aprendizaje espacial en el laberinto acuático de Morris, sin borrar memorias ya consolidadas.',
      },
      avanzada: {
        intro:
          'Para evitar la saturación descontrolada de pesos sinápticos inherente a la plasticidad hebbiana pura, las redes biológicas combinan reglas de coincidencia temporal con mecanismos homeostáticos y metaplasticidad.',
        explanation: [
          'La especificidad de la LTP tardía pese a la transcripción somática se explica mediante la hipótesis de etiquetado y captura sináptica (Frey y Morris): una estimulación débil coloca una «etiqueta» local en la sinapsis que puede capturar proteínas relacionadas con la plasticidad (PRP) sintetizadas tras un estímulo fuerte concurrente en otra entrada de la misma neurona.',
          'La CaMKII forma un holoenzima dodecamérico capaz de autofosforilarse en Thr286, manteniendo actividad autónoma tras el descenso del Ca2+; no obstante, la persistencia de muy largo plazo requiere remodelación del citoesqueleto de actina y consolidación estructural mediada por complejos CaMKII-GluN2B y PKMζ (con debate sobre redundancia de isoformas).',
          'El escalado sináptico homeostático (Turrigiano) ajusta multiplicativamente todos los pesos de una neurona durante horas o días para mantener una tasa de disparo objetivo preservando los pesos relativos. A su vez, la teoría BCM (Bienenstock-Cooper-Munro) postula un umbral deslizante θM entre LTD y LTP en función del historial de actividad.',
        ],
        example:
          'La ventana temporal asimétrica de STDP descrita en neuronas piramidales hipocampales en cultivo no es universal: en células tipo Purkinje del cerebelo o ciertas interneuronas corticales la curva es anti-hebbiana.',
        application:
          'La estimulación magnética transcraneal repetitiva (EMTr) y la estimulación asociativa pareada (PAS) explotan principios análogos a LTP/LTD y STDP para modular la excitabilidad cortical en rehabilitación neurológica.',
      },
    },
    terminology: [
      { term: 'LTP (potenciación a largo plazo)', meaning: 'Aumento persistente de la eficacia sináptica inducido por patrones de actividad de alta frecuencia o coincidencia temporal.' },
      { term: 'LTD (depresión a largo plazo)', meaning: 'Reducción persistente de la eficacia sináptica inducida por entradas de baja frecuencia o desfase temporal post-antes-de-pre.' },
      { term: 'STDP', meaning: 'Plasticidad dependiente del tiempo de disparo en la que el signo y la magnitud del cambio dependen de Δt = t_post − t_pre.' },
      { term: 'Escalado sináptico', meaning: 'Plasticidad homeostática que ajusta de forma global la ganancia sináptica para estabilizar la frecuencia de disparo neuronal.' },
    ],
    visualCaption: 'Ventana temporal asimétrica de STDP y tráfico de receptores AMPA durante LTP y LTD.',
    visualType: 'network',
    relatedModules: ['neural-networks', 'memory', 'synapse'],
    commonMistakes: [
      'Considerar que la LTD es «mala» o sinónimo de olvido patológico; es esencial para afinar circuitos, borrar interferencias y evitar saturación.',
      'Invertir el signo de STDP: en la regla hebbiana canónica, pre-antes-de-post (causal) potencia; post-antes-de-pre (acausal) deprime.',
      'Asumir que la LTP temprana requiere síntesis de nuevas proteínas; solo la fase tardía depende de transcripción y traducción.',
    ],
    summary: [
      'Un pico alto y breve de Ca2+ activa CaMKII e inserta AMPA (LTP); uno moderado y prolongado activa fosfatasas e internaliza AMPA (LTD).',
      'La LTP tardía exige CREB, síntesis proteica y remodelación estructural de espinas dendríticas.',
      'La STDP ajusta la fuerza sináptica según el orden de disparo en una ventana de milisegundos; la homeostasis evita la saturación.',
    ],
    retrievalQuestions: [
      {
        prompt: '¿Qué diferencia la dinámica del Ca2+ y las enzimas efectoras entre LTP y LTD?',
        answer: 'La LTP se induce por un aumento alto y rápido de Ca2+ que activa cinasas (CaMKII); la LTD, por un aumento moderado y sostenido que activa fosfatasas (calcineurina/PP1).',
      },
      {
        prompt: 'Según Bi y Poo (1998), ¿qué ocurre si la neurona presináptica dispara 10 ms después de la postsináptica?',
        answer: 'Se induce depresión a largo plazo (LTD), ya que Δt = t_post − t_pre = −10 ms es negativo.',
      },
    ],
    evidence: 'consolidada',
    refIds: ['pmid-9852584', 'nbk-539894'],
  },

  // -------------------------------------------------------------------------
  // NIVEL 3
  // -------------------------------------------------------------------------
  {
    id: 'les-3-01',
    level: 3,
    order: 11,
    title: 'Corteza cerebral: citoarquitectura, lóbulos y áreas funcionales',
    durationMin: 22,
    objectives: [
      'Identificar los límites anatómicos y funciones generales de los lóbulos frontal, parietal, temporal, occipital, insular y límbico.',
      'Describir las seis capas del neocórtex (isocórtex) y la diferencia entre corteza agranular y granular.',
      'Ubicar las áreas primarias y de asociación clave en el mapa de Brodmann.',
    ],
    prerequisites: ['Organización jerárquica del sistema nervioso'],
    depths: {
      sencilla: {
        intro:
          'La corteza cerebral es la capa externa y arrugada de los hemisferios: sus pliegues permiten encajar una superficie enorme —casi del tamaño de una servilleta grande— dentro del cráneo.',
        explanation: [
          'Cada lóbulo se especializa en grandes tareas: el occipital procesa la visión, el temporal la audición y la memoria, el parietal el tacto y el espacio, el frontal el movimiento voluntario y la planificación, y la ínsula (oculta en profundidad) el gusto y las sensaciones internas del cuerpo.',
          'Aunque ciertas zonas son clave para una función, ninguna trabaja aislada: las tareas complejas requieren colaboración entre varios lóbulos a la vez.',
        ],
        example:
          'Al leer esta frase, tu lóbulo occipital reconoce las letras, el temporal y parietal asocian su sonido y significado, y el frontal coordina los movimientos oculares y la comprensión.',
        application:
          'Los pliegues (giros) y hendiduras (surcos) sirven como puntos de referencia para localizar funciones y lesiones en las imágenes cerebrales.',
      },
      universitaria: {
        intro:
          'El neocórtex humano (~2–4 mm de espesor, ~2200–2400 cm² de superficie plegada) se organiza en seis capas horizontales y columnas funcionales verticales, subdivididas por Brodmann en 52 áreas citoarquitectónicas.',
        explanation: [
          'Capas del isocórtex: I molecular (axones y dendritas apicales), II granular externa (conexiones corticocorticales), III piramidal externa (eferencias asociativas y comisurales), IV granular interna (principal receptora de aferencias talámicas específicas), V piramidal interna (eferencias subcorticales, tronco y médula; células de Betz en M1) y VI multiforme (eferencias corticotalámicas).',
          'La corteza motora primaria (giro precentral, BA 4) es agranular (capa IV mínima, capa V muy gruesa); la corteza somatosensorial primaria (giro postcentral, BA 3,1,2) y la visual primaria (surco calcarino, BA 17, con la estría de Gennari) son granulares (koniocórtex, capa IV prominente).',
          'Áreas clave: Broca (BA 44/45, giro frontal inferior, hemisferio dominante), Wernicke (BA 22, giro temporal superior posterior), auditiva primaria (giros transversos de Heschl, BA 41/42), campo ocular frontal (BA 8) y corteza prefrontal dorsolateral (BA 9/46).',
        ],
        example:
          'El homúnculo motor y sensitivo muestra una representación desproporcionada de la mano, los labios y la lengua en la convexidad lateral, y de la pierna y el pie en la cara medial (lobulillo paracentral).',
        application:
          'Una lesión del lobulillo paracentral (territorio de la arteria cerebral anterior) produce debilidad e hipoestesia predominantes en el miembro inferior contralateral.',
      },
      avanzada: {
        intro:
          'La parcelación multimodal moderna (como el atlas del Human Connectome Project, 180 áreas por hemisferio) demuestra que los límites corticales combinan citoarquitectura, mieloarquitectura, conectividad funcional y retinotopía/somatotopía.',
        explanation: [
          'A diferencia del isocórtex hexalaminar, el alocórtex incluye el paleocórtex (corteza piriforme olfatoria, 3 capas) y el arquicórtex (formación hipocampal, 3 capas), conectados mediante el mesocórtex transicional (corteza cingulada, insular anterior, parahipocampal).',
          'En el microcircuito cortical canónico, las aferencias talámicas feedforward terminan en la capa IV, se proyectan a capas II/III, luego a V/VI y retornan al tálamo (VI) o a estructuras subcorticales (V). En contraste, las conexiones corticales feedback (top-down) evitan la capa IV y terminan en capas I y VI, base anatómica del procesamiento predictivo.',
          'La microarquitectura inhibidora cortical se agrupa en tres clases principales no solapantes de interneuronas GABAérgicas: parvalbúmina (PV+, perisomáticas, descarga rápida, generan ritmo gamma), somatostatina (SST+, dendríticas distales) y 5-HT3aR/VIP+ (que desinhiben neuronas piramidales al inhibir a las SST+).',
        ],
        example:
          'En la corteza visual primaria (V1), las columnas de dominancia ocular (capa IVC) y de orientación se organizan en hipercolumnas tipo molinillo (pinwheels) junto a «blobs» ricos en citocromo oxidasa dedicados al color.',
        application:
          'La neuroimagen de ultraalto campo (RM 7T laminar) permite diferenciar la actividad de entrada feedforward en capas medias frente a las señales de modulación contextual en capas superficiales y profundas.',
      },
    },
    terminology: [
      { term: 'Isocórtex (neocórtex)', meaning: 'Corteza cerebral de seis capas que constituye ~90 % de la superficie cortical humana.' },
      { term: 'Áreas de Brodmann', meaning: 'Sistema clásico de parcelación cortical basado en diferencias histológicas de grosor y densidad celular laminar.' },
      { term: 'Surco central (de Rolando)', meaning: 'Límite anatómico principal entre el giro precentral (frontal, motor) y el giro postcentral (parietal, somatosensorial).' },
      { term: 'Estría de Gennari', meaning: 'Banda visible de fibras mielinizadas en la capa IVB de la corteza visual primaria (corteza estriada, BA 17).' },
    ],
    visualCaption: 'Esquema laminar de las seis capas del neocórtex y principales lóbulos y áreas funcionales de Brodmann.',
    visualType: 'cortex',
    relatedModules: ['atlas', 'sensory', 'motor'],
    commonMistakes: [
      'Creer que el cerebro tiene un «hemisferio izquierdo puramente lógico y derecho puramente creativo»; aunque existe lateralización real (como el lenguaje), ambos hemisferios colaboran en todas las funciones complejas.',
      'Confundir las capas de entrada y salida: IV recibe del tálamo, V proyecta a tronco/médula, VI retorna al tálamo.',
      'Olvidar la representación medial de la pierna en el lobulillo paracentral al localizar un infarto cortical.',
    ],
    summary: [
      'El neocórtex posee seis capas con especialidad de entrada (IV), asociación (II/III) y salida (V subcortical, VI talámica).',
      'Los surcos central, lateral (Silvio) y parietooccipital delimitan los lóbulos principales; la ínsula yace en la profundidad silviana.',
      'Las cortezas primarias presentan mapas topográficos (homúnculo, retinotopía, tonotopía) que proyectan a áreas de asociación unimodales y multimodales.',
    ],
    retrievalQuestions: [
      {
        prompt: '¿Qué capa cortical recibe la mayoría de las aferencias talámicas específicas y cuál origina el tracto corticoespinal?',
        answer: 'La capa IV (granular interna) recibe las aferencias talámicas específicas; la capa V (piramidal interna) origina el tracto corticoespinal.',
      },
      {
        prompt: '¿En qué región cortical se representan el miembro inferior y la región perineal?',
        answer: 'En el lobulillo paracentral, en la cara medial del hemisferio (continuación medial de los giros precentral y postcentral).',
      },
    ],
    evidence: 'consolidada',
    refIds: ['nbk-537247', 'nbk-538496'],
  },
  {
    id: 'les-3-02',
    level: 3,
    order: 12,
    title: 'Médula espinal y vías ascendentes somatosensoriales',
    durationMin: 24,
    objectives: [
      'Describir la anatomía transversal de la médula espinal y la organización en láminas de Rexed y cordones.',
      'Contrastar origen, relevos, nivel de decusación y modalidades del sistema columna dorsal-lemnisco medial y del sistema anterolateral.',
      'Predecir el patrón de déficit sensitivo y motor en una hemisección medular (síndrome de Brown-Séquard).',
    ],
    prerequisites: ['Corteza cerebral: citoarquitectura, lóbulos y áreas funcionales'],
    depths: {
      sencilla: {
        intro:
          'La médula espinal es la autopista bidireccional que conecta el encéfalo con el tronco y las extremidades, y además resuelve reflejos rápidos sin esperar permiso del cerebro.',
        explanation: [
          'En su interior la sustancia gris tiene forma de mariposa (o H), rodeada por fuera de sustancia blanca. La parte trasera (dorsal) recibe información sensitiva y la parte delantera (ventral) envía órdenes motoras a los músculos.',
          'Las sensaciones viajan por dos carriles separados: uno rápido y fino para el tacto preciso, la vibración y saber dónde están tus articulaciones; otro más lento para el dolor y la temperatura.',
        ],
        example:
          'Con los ojos cerrados puedes distinguir una moneda de una llave en el bolsillo gracias a la vía del tacto fino y la propiocepción.',
        application:
          'Como el carril del dolor cruza al lado opuesto casi al entrar en la médula y el del tacto fino cruza arriba en el tronco, un daño en la mitad derecha de la médula produce pérdidas opuestas en cada pierna.',
      },
      universitaria: {
        intro:
          'La médula espinal (31 segmentos: 8 C, 12 T, 5 L, 5 S, 1 Co; cono medular en L1-L2) organiza su sustancia gris en 10 láminas de Rexed (I–VI asta dorsal, VII zona intermedia/asta lateral T1-L2 simpática, VIII–IX asta ventral, X comisura gris) y tres cordones blancos.',
        explanation: [
          'Vía columna dorsal-lemnisco medial (CDLM; tacto discriminativo, vibración, propiocepción consciente): 1.ª neurona en ganglio de la raíz dorsal (GRD) asciende ipsilateralmente por el fascículo grácil (T7 e inferior, medial) o cuneiforme (T6 y superior, lateral); 2.ª neurona en núcleos grácil/cuneiforme del bulbo caudal, decusa como fibras arqueadas internas formando el lemnisco medial contralateral; 3.ª neurona en núcleo ventral posterolateral (VPL) del tálamo → giro postcentral (S1).',
          'Sistema anterolateral / espinotalámico (SAL; dolor, temperatura, tacto grosero): 1.ª neurona en GRD sube/baja 1–2 segmentos (tracto de Lissauer) y hace sinapsis en el asta dorsal (láminas I, II, IV–V); 2.ª neurona decusa por la comisura blanca anterior y asciende contralateralmente en el cordón anterolateral; 3.ª neurona en VPL (dolor discriminativo) y núcleos intralaminares/mediales (componente afectivo) → S1, ínsula y cíngulo anterior.',
          'Las vías espinocerebelosas (posterior y cuneocerebelosa: ipsilaterales; anterior: doble cruce) llevan propiocepción inconsciente al cerebelo.',
        ],
        example:
          'En el síndrome de Brown-Séquard (hemisección derecha a nivel T10) por debajo de la lesión hay: parálisis espástica derecha (corticoespinal), pérdida de vibración/propiocepción derecha (CDLM) y pérdida de dolor/temperatura izquierda (SAL, ~1–2 niveles por debajo).',
        application:
          'En la siringomielia cervical central, la cavidad expandida daña selectivamente la comisura blanca anterior, causando pérdida bilateral en «capa» de dolor y temperatura en hombros y brazos con tacto fino preservado.',
      },
      avanzada: {
        intro:
          'La transmisión somatosensorial espinal está sujeta a una intensa modulación sináptica en el asta dorsal, somatotopía laminar estricta y control descendente desde el tronco encefálico.',
        explanation: [
          'Las fibras nociceptivas Aδ y C proyectan a las láminas I y II (sustancia gelatinosa de Rolando) y a neuronas de rango dinámico amplio (WDR) en la lámina V. La teoría de la compuerta (Melzack y Wall) explica cómo las aferencias mecanorreceptoras Aβ colaterales excitan interneuronas inhibitorias (GABA/glicina) que atenúan el paso nociceptivo hacia las neuronas de proyección.',
          'El sistema analgésico descendente parte de la sustancia gris periacueductal (SGPA) mesencefálica, releva en el núcleo magno del rafe (serotoninérgico) y la médula ventromedial rostral (células ON y OFF), y desciende por el funículo dorsolateral (junto con vías noradrenérgicas del locus coeruleus) para inhibir la transmisión en el asta dorsal mediante opioides endógenos y receptores α2/5-HT.',
          'En el cordón anterolateral la somatotopía coloca las fibras sacras en posición lateral/superficial y las cervicales en posición medial/profunda (lo contrario que en los cordones posteriores, donde las sacras son mediales en el fascículo grácil y las cervicales laterales en el cuneiforme).',
        ],
        example:
          'La sensibilización central del asta dorsal (fenómeno «wind-up» dependiente de NMDA y sustancia P) reduce el umbral de las neuronas WDR, generando alodinia e hiperalgesia secundaria en el dolor neuropático.',
        application:
          'En tumores extramedulares que comprimen el cordón anterolateral desde afuera, los déficits termoalgésicos suelen iniciar en los dermatomas sacros (laterales); en lesiones intramedulares a menudo hay preservación sacra.',
      },
    },
    terminology: [
      { term: 'Fascículos grácil y cuneiforme', meaning: 'Haces del cordón posterior que transportan propiocepción y tacto fino de miembros inferiores (medial) y superiores (lateral), respectivamente.' },
      { term: 'Comisura blanca anterior', meaning: 'Banda ventral al conducto central por donde decusan los axones de segundo orden del tracto espinotalámico.' },
      { term: 'Núcleo VPL talámico', meaning: 'Estación de relevo del tálamo para las vías somatosensoriales del tronco y las extremidades (CDLM y SAL).' },
      { term: 'Síndrome de Brown-Séquard', meaning: 'Patrón clásico de hemisección medular con pérdida motora y propioceptiva ipsilateral y termoalgésica contralateral.' },
    ],
    visualCaption: 'Corte transversal medular y trayecto comparado de las vías columna dorsal-lemnisco medial y espinotalámica.',
    visualType: 'pathway',
    relatedModules: ['spinal-cord', 'pathways', 'sensory'],
    commonMistakes: [
      'Invertir el nivel de decusación: CDLM cruza en el bulbo caudal; SAL cruza en la propia médula espinal (1–2 segmentos arriba de su entrada).',
      'Confundir el núcleo VPL (cuerpo) con el VPM (cara, vía trigeminotalámica).',
      'Olvidar la somatotopía: en CDLM las piernas son mediales (grácil); en SAL y corticoespinal lateral las fibras sacras son laterales.',
    ],
    summary: [
      'CDLM (tacto fino, vibración, propiocepción) asciende ipsilateralmente y decusa en el bulbo caudal hacia el lemnisco medial.',
      'SAL (dolor y temperatura) decusa casi de inmediato en la comisura blanca anterior y asciende contralateralmente.',
      'La hemisección medular (Brown-Séquard) y la lesión central (siringomielia) se deducen directamente de estos cruces.',
    ],
    retrievalQuestions: [
      {
        prompt: '¿Dónde decusan las fibras del tracto espinotalámico y dónde las de la vía columna dorsal-lemnisco medial?',
        answer: 'El espinotalámico decusa en la médula espinal (comisura blanca anterior, 1–2 niveles arriba); la vía CDLM decusa en el bulbo caudal (fibras arqueadas internas).',
      },
      {
        prompt: '¿Por qué la deficiencia de vitamina B12 (degeneración combinada subaguda) produce ataxia sensitiva y pérdida de vibración?',
        answer: 'Porque daña predominantemente los cordones posteriores (CDLM), además de los tractos corticoespinales laterales.',
      },
    ],
    evidence: 'consolidada',
    refIds: ['nbk-544267', 'openstax-13-2', 'nbk-560721'],
  },
  {
    id: 'les-3-03',
    level: 3,
    order: 13,
    title: 'Control motor: vía corticoespinal, ganglios basales y cerebelo',
    durationMin: 26,
    objectives: [
      'Trazar la vía corticoespinal y distinguir los signos de lesión de neurona motora superior (NMS) e inferior (NMI).',
      'Explicar el balance entre las vías directa e indirecta de los ganglios basales y su modulación dopaminérgica.',
      'Describir las divisiones funcionales del cerebelo y la semiología de las lesiones cerebelosas.',
    ],
    prerequisites: ['Médula espinal y vías ascendentes somatosensoriales'],
    depths: {
      sencilla: {
        intro:
          'Mover un brazo con precisión requiere tres socios trabajando en equipo: la corteza da la orden, los ganglios basales eligen y facilitan el movimiento adecuado, y el cerebelo corrige la puntería en tiempo real.',
        explanation: [
          'La orden voluntaria baja desde la corteza motora hasta la médula (vía piramidal o corticoespinal) y se cruza en la base del encéfalo, de modo que el hemisferio izquierdo controla el lado derecho del cuerpo.',
          'Ni los ganglios basales ni el cerebelo causan parálisis cuando fallan: los ganglios basales alteran la facilidad para iniciar o frenar movimientos (p. ej., lentitud en el párkinson), y el cerebelo provoca torpeza e inestabilidad (ataxia).',
        ],
        example:
          'Al alcanzar un vaso, la corteza envía la señal, los ganglios basales arrancan el gesto suavemente y el cerebelo compara lo que hiciste con lo que querías hacer para que no derribes el vaso.',
        application:
          'A diferencia de la corteza cerebral, un daño en el hemisferio cerebeloso derecho produce descoordinación en el mismo lado derecho.',
      },
      universitaria: {
        intro:
          'El sistema motor se organiza en una jerarquía paralela integrada por cortezas motoras, tractos descendentes (piramidales y extrapiramidales), motoneuronas espinales/bulbares y dos grandes bucles moduladores: ganglios basales y cerebelo.',
        explanation: [
          'Tracto corticoespinal: nace en la capa V (M1 ~30–40 %, corteza premotora/suplementaria y somatosensorial), desciende por la corona radiada, brazo posterior de la cápsula interna, pie peduncular mesencefálico, base pontina y pirámides bulbares. ~85–90 % decusa en las pirámides (corticoespinal lateral, musculatura distal) y ~10–15 % sigue ipsilateral (corticoespinal anterior, musculatura axial).',
          'Lesión de NMS: paresia, espasticidad (en «navaja»), hiperreflexia, clonus y signo de Babinski, sin atrofia marcada ni fasciculaciones. Lesión de NMI (asta anterior/nervio): paresia, flacidez/hipotonía, hiporreflexia/arreflexia, atrofia precoz y fasciculaciones.',
          'Ganglios basales (bucle clásico): la vía directa (corteza → estriado D1 [−] → GPi/SNr [−] → tálamo VA/VL [+] → corteza) desinhibe el tálamo y facilita el movimiento. La vía indirecta (corteza → estriado D2 [−] → GPe [−] → NST [+] → GPi/SNr [−] → tálamo) frena el movimiento. La dopamina de la SNc activa D1 e inhibe D2.',
          'Cerebelo: vestibulocerebelo (floculonodular; equilibrio y reflejos oculomotores), espinocerebelo (vermis/zona intermedia; postura y marcha) y cerebrocerebelo (hemisferios; planificación y coordinación fina). Las lesiones causan signos ipsilaterales (ataxia, dismetría, disdiadococinesia, temblor intencional, nistagmo) por doble cruce (pedúnculo cerebeloso superior → tálamo VL contralateral → corticoespinal vuelve a cruzar).',
        ],
        example:
          'Una lesión vascular del núcleo subtalámico (NST) reduce la excitación sobre el GPi, desinhibe el tálamo y genera hemibalismo contralateral.',
        application:
          'La esclerosis lateral amiotrófica (ELA) se caracteriza precisamente por la combinación simultánea de signos de NMS y NMI en la misma región corporal, respetando habitualmente la sensibilidad.',
      },
      avanzada: {
        intro:
          'El modelo canónico de tasas de disparo de Albin-DeLong se amplía hoy con la vía hiperdirecta, la dinámica oscilatoria en banda beta y la coactivación sinérgica de vías directa e indirecta.',
        explanation: [
          'La vía hiperdirecta (corteza frontal → NST [+] → GPi/SNr [−] → tálamo) proporciona un freno global ultrarrápido que suprime programas motores competidores antes de que la vía directa seleccione la acción deseada. Registros de fotometría in vivo muestran que ambas vías se activan de forma concurrente al iniciar un movimiento, operando como selección centro-periferia más que como un interruptor binario.',
          'En la enfermedad de Parkinson, la depleción dopaminérgica incrementa la sincronización oscilatoria patológica en banda beta (13–30 Hz) a lo largo del bucle corteza-NST-GPi; tanto la levodopa como la estimulación cerebral profunda (ECP) del NST o GPi suprimen esa sincronía beta y alivian la bradicinesia.',
          'En el cerebelo, las fibras paralelas (células granulares, entrada de fibras musgosas pontinas/espinales) excitan masivamente a las células de Purkinje (única salida cortical, GABAérgica hacia núcleos profundos: fastigio, interpuesto y dentado), mientras una única fibra trepadora (desde la oliva inferior contralateral) transmite una señal de «error motor» (espiga compleja) que induce LTD en las fibras paralelas coactivas, implementando modelos internos directos e inversos.',
        ],
        example:
          'El tracto corticoespinal se origina en menos de la mitad en M1 (BA 4) y las células gigantes de Betz representan solo ~2–3 % de sus fibras; las proyecciones cortico-motoneuronales monosinápticas (CM) son exclusivas de primates y sustentan la destreza digital independiente.',
        application:
          'El bucle del triángulo de Guillain-Mollaret (núcleo dentado → núcleo rojo contralateral → oliva inferior contralateral → núcleo dentado) explica la aparición de mioclono palatino y degeneración olivar hipertrófica cuando se interrumpe.',
      },
    },
    terminology: [
      { term: 'Neurona motora superior (NMS)', meaning: 'Neurona cortical (p. ej., corticoespinal) que modula las motoneuronas del tronco y el asta anterior medular.' },
      { term: 'Neurona motora inferior (NMI)', meaning: 'Motoneurona α del asta anterior o núcleo motor craneal cuyo axón inerva directamente las fibras musculares.' },
      { term: 'Signo de Babinski', meaning: 'Extensión dorsal del primer dedo del pie con apertura en abanico de los restantes al estimular la planta; indica disfunción piramidal (NMS).' },
      { term: 'Célula de Purkinje', meaning: 'Neurona GABAérgica de gran árbol dendrítico que constituye la única vía de salida de la corteza cerebelosa hacia los núcleos profundos.' },
    ],
    visualCaption: 'Trayecto del tracto corticoespinal y diagramas funcionales de los ganglios basales (vías directa/indirecta) y el cerebelo.',
    visualType: 'pathway',
    relatedModules: ['motor', 'deep-anatomy', 'pathways'],
    commonMistakes: [
      'Creer que el 100 % del tracto corticoespinal nace en las células de Betz de M1; solo representan una mínima fracción.',
      'Esperar ataxia contralateral tras una lesión del hemisferio cerebeloso; los signos cerebelosos son ipsilaterales por doble decusación.',
      'Atribuir fasciculaciones y arreflexia a una lesión de NMS; son hallazgos cardinales de NMI.',
    ],
    summary: [
      'NMS (espasticidad, hiperreflexia, Babinski) frente a NMI (flacidez, arreflexia, atrofia, fasciculaciones) es el eje del diagnóstico motor.',
      'En los ganglios basales, la vía directa (D1) facilita y la indirecta (D2) inhibe el movimiento; el NST es el único núcleo intrínseco glutamatérgico.',
      'El cerebelo coordina la precisión motora mediante aprendizaje por error y produce signos ipsilaterales al lesionarse.',
    ],
    retrievalQuestions: [
      {
        prompt: '¿Por qué una lesión en el hemisferio cerebeloso izquierdo produce dismetría en la mano izquierda?',
        answer: 'Por un doble cruce: el cerebelo proyecta al tálamo y corteza motora derechos (vía pedúnculo cerebeloso superior), y el tracto corticoespinal derecho vuelve a cruzar en las pirámides hacia el lado izquierdo.',
      },
      {
        prompt: '¿Cuál es el único núcleo intrínseco excitatorio (glutamatérgico) del circuito clásico de los ganglios basales?',
        answer: 'El núcleo subtalámico (NST); el estriado, GPe, GPi y SNr son GABAérgicos.',
      },
    ],
    evidence: 'consolidada',
    refIds: ['nbk-538496', 'nbk-470193', 'nbk-544267'],
  },
  {
    id: 'les-3-04',
    level: 3,
    order: 14,
    title: 'Tronco encefálico y los doce pares craneales',
    durationMin: 26,
    objectives: [
      'Asociar cada uno de los 12 pares craneales con su nivel de origen, orificio de salida craneal y modalidades funcionales.',
      'Aplicar la regla de localización de los núcleos craneales en el mesencéfalo, puente y bulbo raquídeo.',
      'Diferenciar los síndromes cruzados del tronco encefálico y la parálisis facial central frente a la periférica.',
    ],
    prerequisites: ['Neurodesarrollo: del tubo neural a las vesículas encefálicas'],
    depths: {
      sencilla: {
        intro:
          'El tronco encefálico une el cerebro con la médula y controla funciones vitales como respirar y mantener la presión arterial; además es el puerto de salida de los nervios de la cabeza y el cuello.',
        explanation: [
          'Los 12 pares craneales gestionan los sentidos especiales (olfato, vista, audición, equilibrio y gusto), los movimientos de los ojos, la cara, la lengua y la deglución, e incluso gran parte de los órganos internos a través del nervio vago (X).',
          'Como por el tronco pasan tanto los cables que suben y bajan al cuerpo como los nervios locales de la cara, una lesión pequeña allí suele causar síntomas en un lado de la cara y en el lado contrario del cuerpo.',
        ],
        example:
          'Si el nervio facial (VII) se inflama al salir del cráneo (parálisis de Bell), se paraliza toda la mitad de la cara: no se puede arrugar la frente, cerrar bien el ojo ni sonreír de ese lado.',
        application:
          'Evaluar los reflejos pupilar y corneal permite comprobar rápidamente la integridad del tronco encefálico en urgencias.',
      },
      universitaria: {
        intro:
          'El tronco (mesencéfalo, puente y bulbo) aloja tractos largos, formación reticular, centros cardiorrespiratorios y los núcleos de los pares craneales III–XII (I y II son prolongaciones del prosencéfalo).',
        explanation: [
          'Distribución práctica (regla 2-2-4-4): prosencéfalo I (olfatorio, lámina cribosa) y II (óptico, conducto óptico); mesencéfalo III (oculomotor, fisura orbitaria superior; incluye Edinger-Westphal parasimpático) y IV (troclear, único que emerge dorsalmente y se cruza completo); puente V (trigémino: V1 FOS, V2 redondo, V3 oval), VI (abducens, recto lateral), VII (facial, CAI → estilomastoideo; mímica, 2/3 ant. lengua gusto, salivación/lagrimeo) y VIII (vestibulococlear, CAI); bulbo IX (glosofaríngeo, agujero yugular), X (vago, agujero yugular), XI (accesorio, agujero yugular; raíz espinal C1-C5) y XII (hipogloso, conducto del hipogloso).',
          'Los cuatro pares con componente parasimpático son III, VII, IX y X. Los núcleos motores somáticos puros que se disponen en la línea media son III, IV, VI y XII (divisores de 12 excepto 1 y 2).',
          'Parálisis facial central (supranuclear, NMS): respeta la frente por inervación cortical bilateral de la porción superior del núcleo facial; cae solo el cuadrante inferior contralateral. Parálisis facial periférica (NMI, VII): paraliza toda la hemicara ipsilateral (frente y boca).',
        ],
        example:
          'En la parálisis del III par por compresión aneurismática de la arteria comunicante posterior, las fibras parasimpáticas superficiales se comprimen pronto: hay ptosis, ojo «abajo y afuera» y midriasis arreactiva.',
        application:
          'Los reflejos de tronco integran pares distintos: fotomotor (II aferente → III eferente), corneal (V1 aferente → VII eferente), nauseoso (IX aferente → X eferente).',
      },
      avanzada: {
        intro:
          'La regla de los 4 de Gates (adaptada en neuroanatomía clínica) sintetiza la correspondencia entre topografía vascular del tronco (arterias paramedianas vs. circunferenciales) y síndromes alternos.',
        explanation: [
          'En la línea media (irrigación paramediana: basilar/espinal anterior) residen cuatro estructuras: vía motora (corticoespinal), lemnisco medial, fascículo longitudinal medial (FLM) y núcleos motores III, IV, VI y XII. En la región lateral (PICA, AICA, ACS) residen: vía espinocerebelosa, tracto espinotalámico, núcleo/tracto espinal del V y vía simpática descendente (su lesión causa síndrome de Horner ipsilateral: ptosis, miosis, anhidrosis).',
          'Ejemplos de síndromes alternos: Weber (pie peduncular mesencefálico: III ipsilateral + hemiparesia contralateral), Millard-Gubler (puente ventral: VI y VII ipsilaterales + hemiparesia contralateral), Wallenberg / bulbar lateral (PICA/vertebral: vértigo, disfagia/disfonía por núcleo ambiguo, Horner, ataxia ipsilateral, pérdida termoalgésica facial ipsilateral y corporal contralateral; respeta la fuerza corticoespinal y la lengua) y Déjerine / bulbar medial (espinal anterior: XII ipsilateral con desviación hacia la lesión + hemiparesia y pérdida propioceptiva contralaterales).',
          'En el control de la mirada conjugada horizontal, la formación reticular pontina paramediana (FRPP) activa el núcleo del VI ipsilateral (recto lateral) y envía interneuronas que cruzan por el FLM contralateral al subnúcleo del recto medial del III; una lesión del FLM causa oftalmoplejía internuclear (OIN).',
        ],
        example:
          'En una OIN derecha (frecuente en esclerosis múltiple), al intentar mirar a la izquierda el ojo derecho no aduce y el ojo izquierdo presenta nistagmo abductivo, pero la convergencia suele estar preservada.',
        application:
          'Una lesión isquémica diabética del III par afecta los vasa nervorum centrales y suele respetar las fibras pupilares periféricas, a diferencia de la compresión extrínseca por un aneurisma de ACoP o herniación uncal.',
      },
    },
    terminology: [
      { term: 'Síndrome alterno (cruzado)', meaning: 'Lesión del tronco encefálico que produce déficit de par craneal ipsilateral y déficit de tracto largo (motor o sensitivo) contralateral.' },
      { term: 'Síndrome de Horner', meaning: 'Tríada de ptosis leve, miosis y anhidrosis facial ipsilaterales por interrupción de la vía simpática oculosimpática.' },
      { term: 'Oftalmoplejía internuclear', meaning: 'Fallo de la aducción ipsilateral en la mirada horizontal por lesión del fascículo longitudinal medial (FLM), con nistagmo en el ojo abductor.' },
      { term: 'Núcleo ambiguo', meaning: 'Columna motora branquial bulbar (IX y X) que inerva músculos de faringe, laringe y paladar blando.' },
    ],
    visualCaption: 'Cara ventral del tronco encefálico con emergencia de los 12 pares craneales y división medial-lateral.',
    visualType: 'pathway',
    relatedModules: ['cranial-nerves', 'lesion-lab', 'neuro-exam'],
    commonMistakes: [
      'Confundir el lado al que se desvía la lengua en la lesión del XII: al protruir, la lengua apunta hacia el lado de la lesión (debilidad del geniogloso ipsilateral) en lesiones de NMI.',
      'Olvidar que el IV par (troclear) es el único que emerge por la cara dorsal del tronco y se decusa antes de salir.',
      'Esperar pérdida de fuerza en extremidades en el síndrome de Wallenberg (bulbar lateral); las pirámides bulbares son mediales y se respetan.',
    ],
    summary: [
      'Los pares III–XII emergen del tronco: III–IV mesencéfalo, V–VIII puente, IX–XII bulbo; solo III, VII, IX y X llevan parasimpático.',
      'La parálisis facial central respeta la frente; la periférica paraliza toda la hemicara ipsilateral.',
      'Lesiones mediales afectan corticoespinal, lemnisco medial, FLM y III/IV/VI/XII; las laterales afectan espinotalámico, espinocerebeloso, V espinal y simpático.',
    ],
    retrievalQuestions: [
      {
        prompt: '¿Cómo se distingue en la exploración clínica una parálisis facial central de una periférica?',
        answer: 'La central (NMS) respeta la musculatura frontal superior y paraliza solo la mitad inferior contralateral; la periférica (NMI) paraliza toda la hemicara ipsilateral, incluida la frente.',
      },
      {
        prompt: '¿Qué pares craneales actúan como vía aferente y eferente del reflejo corneal?',
        answer: 'Aferente: rama oftálmica del trigémino (V1); eferente: nervio facial (VII, bilateral).',
      },
    ],
    evidence: 'consolidada',
    refIds: ['nbk-470353', 'nbk-585066', 'openstax-13-4'],
  },
  {
    id: 'les-3-05',
    level: 3,
    order: 15,
    title: 'Sistema nervioso autónomo y regulación hipotalámica',
    durationMin: 20,
    objectives: [
      'Comparar la anatomía pre/posganglionar y neuroquímica de las divisiones simpática y parasimpática.',
      'Describir el papel del sistema nervioso entérico y de los reflejos viscerales (barorreceptor).',
      'Identificar los principales núcleos hipotalámicos y su integración homeostática y neuroendocrina.',
    ],
    prerequisites: ['Sistemas de neurotransmisores y receptores'],
    depths: {
      sencilla: {
        intro:
          'Sin que tengas que pensarlo, el sistema nervioso autónomo (SNA) ajusta el ritmo cardíaco, la presión arterial, la temperatura, el tamaño de la pupila y la digestión segundo a segundo.',
        explanation: [
          'Tiene dos ramas principales que se equilibran: el simpático prepara al organismo para la acción y el estrés (acelera el corazón, dilata pupilas y bronquios), y el parasimpático favorece el descanso, la digestión y el ahorro de energía (frena el corazón, activa el intestino).',
          'Por encima de ambos está el hipotálamo, un pequeño «termostato maestro» en la base del cerebro que también gobierna la sed, el hambre, el sueño y la hipófisis.',
        ],
        example:
          'Al levantarte rápido de la cama, los sensores de presión de tus arterias activan al simpático en segundos para contraer los vasos y evitar que te marees.',
        application:
          'Una tercera rama, el sistema nervioso entérico, forma una densa red en la pared del tubo digestivo capaz de coordinar la motilidad intestinal de forma semiautónoma.',
      },
      universitaria: {
        intro:
          'El SNA emplea una cadena eferente de dos neuronas (preganglionar mielinizada B en el SNC y posganglionar amielínica C en un ganglio periférico) que inerva músculo liso, cardíaco y glándulas.',
        explanation: [
          'División simpática (toracolumbar, T1–L2, columna intermediolateral): fibras preganglionares cortas hacia ganglios paravertebrales (cadena simpática) o prevertebrales (celíaco, mesentéricos); fibras posganglionares largas. Neurotransmisor preganglionar: ACh (nicotínico N2); posganglionar: noradrenalina (receptores α/β), con dos excepciones clave: las glándulas sudoríparas ecrinas (ACh muscarínica M3) y la médula suprarrenal (actúa como ganglio modificado que libera adrenalina/noradrenalina a sangre).',
          'División parasimpática (craneosacra: pares III, VII, IX, X y segmentos S2–S4): fibras preganglionares largas hacia ganglios terminales/intramurales cercanos al órgano; posganglionares cortas. Ambos relevos usan ACh (nicotínico en ganglio; muscarínico M1–M3 en órgano efector). El nervio vago (X) aporta ~75 % del flujo parasimpático.',
          'Hipotálamo: supraquiasmático (reloj circadiano), supraóptico y paraventricular (ADH y oxitocina hacia neurohipófisis; CRH/TRH), preóptico/anterior (pérdida de calor, sueño VLPO), posterior (conservación de calor), lateral (hambre, orexina) y ventromedial (saciedad).',
        ],
        example:
          'En la pupila, el simpático (α1) contrae el músculo radial dilatador (midriasis); el parasimpático (M3, vía III par) contrae el esfínter del iris (miosis).',
        application:
          'Los bloqueadores β1 (p. ej., metoprolol) reducen la frecuencia y contractilidad cardíacas minimizando la broncoconstricción mediada por β2.',
      },
      avanzada: {
        intro:
          'La regulación autonómica moderna se entiende como una red autonómica central (CAN) que integra interocepción, homeostasis predictiva (alostasis) y eje hipotálamo-hipófisis-adrenal (HPA).',
        explanation: [
          'Las aferencias viscerales de IX y X convergen en el núcleo del tracto solitario (NTS) bulbar. En el barorreflejo arterial, la distensión del seno carotídeo excita al NTS, que: 1) activa el núcleo ambiguo (eferencia vagal bradicardizante) y 2) excita el bulbo ventrolateral caudal (BVLC, GABAérgico), el cual inhibe al bulbo ventrolateral rostral (BVLR, excitatorio premotor simpático hacia T1–L2), descendiendo la resistencia vascular periférica.',
          'En la transmisión autonómica existe cotransmisión no adrenérgica no colinérgica (NANC): los terminales simpáticos coliberan ATP y neuropéptido Y (NPY), y los parasimpáticos VIP y óxido nítrico (clave en la relajación del músculo liso y la vasodilatación eréctil).',
          'En el hipotálamo, el núcleo arcuato integra señales metabólicas (leptina, insulina, grelina) mediante poblaciones antagónicas: neuronas POMC/CART (anorexigénicas, vía α-MSH en MC4R) y AgRP/NPY (orexigénicas). En lesión medular por encima de T6, la pérdida de control inhibitorio supraspinal produce disreflexia autonómica ante estímulos viscerales distales (crisis hipertensiva grave con bradicardia refleja vagal).',
        ],
        example:
          'La intoxicación por organofosforados inhibe irreversiblemente la AChE, causando crisis colinérgica muscarínica (miosis, broncorrea, bradicardia, diaforesis) y nicotínica (fasciculaciones, parálisis).',
        application:
          'La atropina bloquea exclusivamente los receptores muscarínicos (revierte broncorrea y bradicardia), pero no antagoniza los efectos nicotínicos en la placa motora.',
      },
    },
    terminology: [
      { term: 'Origen toracolumbar / craneosacro', meaning: 'Distribución anatómica de las neuronas preganglionares simpáticas (T1–L2) y parasimpáticas (III, VII, IX, X y S2–S4).' },
      { term: 'Sistema nervioso entérico', meaning: 'Red neuronal intrínseca gastrointestinal (plexos mientérico de Auerbach y submucoso de Meissner) que regula motilidad y secreción.' },
      { term: 'Núcleo del tracto solitario', meaning: 'Principal estación bulbar de integración de aferencias viscerales (barorreceptoras, quimiorreceptoras y gustativas).' },
      { term: 'Hipotálamo', meaning: 'Región diencefálica integradora de la homeostasis autonómica, termorregulación, balance energético, ritmos y función endocrina.' },
    ],
    visualCaption: 'Comparación de las cadenas eferentes simpática y parasimpática, sus neurotransmisores y núcleos hipotalámicos.',
    visualType: 'network',
    relatedModules: ['ans', 'neuroendocrinology', 'pns'],
    commonMistakes: [
      'Afirmar que todas las fibras posganglionares simpáticas liberan noradrenalina; las que inervan glándulas sudoríparas ecrinas son colinérgicas (M3).',
      'Asumir que simpático y parasimpático siempre son antagonistas; en muchos órganos actúan en sinergia (p. ej., erección parasimpática y eyaculación simpática) o existe inervación única (la mayoría de las arteriolas solo reciben simpático).',
      'Confundir el tipo de receptor en los ganglios autónomos: en ambas divisiones es nicotínico, no muscarínico.',
    ],
    summary: [
      'El SNA emplea dos neuronas eferentes; todas las preganglionares son colinérgicas (nicotínicas).',
      'Simpático = toracolumbar (T1–L2), preganglionar corta, NA posganglionar (salvo sudoración ACh); parasimpático = craneosacro, preganglionar larga, ACh muscarínica.',
      'El hipotálamo y el NTS coordinan la homeostasis visceral, térmica, metabólica, circadiana y neuroendocrina.',
    ],
    retrievalQuestions: [
      {
        prompt: '¿Qué neurotransmisor y qué tipo de receptor actúan en las glándulas sudoríparas ecrinas inervadas por el simpático?',
        answer: 'Acetilcolina sobre receptores muscarínicos (M3).',
      },
      {
        prompt: '¿Por qué la disreflexia autonómica ocurre en lesiones medulares a nivel T6 o superior?',
        answer: 'Porque desconecta el control inhibitorio supraspinal sobre el lecho simpático esplácnico (T5–T9), permitiendo vasoconstricción refleja masiva y crisis hipertensiva.',
      },
    ],
    evidence: 'consolidada',
    refIds: ['openstax-15-1', 'openstax-13-4'],
  },

  // -------------------------------------------------------------------------
  // NIVEL 4
  // -------------------------------------------------------------------------
  {
    id: 'les-4-01',
    level: 4,
    order: 16,
    title: 'Vascularización encefálica: polígono de Willis y BHE',
    durationMin: 22,
    objectives: [
      'Describir los sistemas carotídeo interno y vertebrobasilar y los componentes del polígono de Willis.',
      'Delimitar los territorios corticales y profundos de las arterias cerebrales anterior, media y posterior.',
      'Explicar la estructura y función de la barrera hematoencefálica (BHE) y el drenaje venoso dural.',
    ],
    prerequisites: ['Corteza cerebral: citoarquitectura, lóbulos y áreas funcionales'],
    depths: {
      sencilla: {
        intro:
          'Aunque el cerebro representa solo el 2 % del peso corporal, consume alrededor del 20 % del oxígeno y la glucosa en reposo, y no tolera quedarse sin sangre más de unos pocos minutos.',
        explanation: [
          'La sangre llega por cuatro grandes arterias del cuello (dos carótidas adelante y dos vertebrales atrás) que se unen en la base del cráneo formando un anillo de seguridad llamado polígono de Willis.',
          'Además, los capilares cerebrales tienen paredes ultracerradas (barrera hematoencefálica) que funcionan como una aduana estricta: dejan pasar oxígeno y glucosa, pero bloquean toxinas y muchos fármacos.',
        ],
        example:
          'Si una de las grandes arterias se estrecha lentamente, el anillo del polígono de Willis puede desviar sangre desde las otras para proteger al tejido.',
        application:
          'Conocer qué arteria alimenta cada zona del cerebro permite deducir qué vaso se tapó simplemente observando los síntomas del paciente.',
      },
      universitaria: {
        intro:
          'El flujo sanguíneo cerebral normal (~50 mL/100 g/min; ~15 % del gasto cardíaco) se mantiene estable mediante autorregulación miogénica y metabólica entre PAM de ~60 y 150 mmHg, abastecido por dos circulaciones anastomosadas.',
        explanation: [
          'El polígono de Willis enlaza la circulación anterior (arterias carótidas internas, ACA derecha/izquierda y arteria comunicante anterior) con la posterior (arterias vertebrales → arteria basilar → ACP derecha/izquierda) a través de las arterias comunicantes posteriores. La ACM continúa a la carótida interna pero clásicamente no forma parte del anillo cerrado.',
          'Territorios: ACA (cara medial frontal y parietal → pierna/pie contralateral, lobulillo paracentral); ACM (convexidad lateral frontal, parietal y temporal, áreas de Broca/Wernicke, y por ramas lenticuloestriadas cápsula interna y ganglios basales → cara y brazo contralaterales); ACP (lóbulo occipital, temporal inferior y tálamo → hemianopsia homónima contralateral con frecuente respeto macular).',
          'La BHE (unidad neurovascular) comprende células endoteliales no fenestradas con uniones estrechas (claudina-5, ocludina, ZO-1), lámina basal, pericitos y pies terminales astrocitarios. Carecen de BHE los órganos circunventriculares (área postrema, eminencia media, órgano subfornical, neurohipófisis, pineal).',
          'El drenaje venoso confluye en senos durales carentes de válvulas (sagital superior, inferior, recto → confluencia de Herófilo → transversos → sigmoideos → venas yugulares internas; y seno cavernoso).',
        ],
        example:
          'Un aneurisma sacular suele localizarse en bifurcaciones del polígono de Willis (más frecuente en la arteria comunicante anterior, seguido de comunicante posterior y bifurcación de ACM).',
        application:
          'La levodopa atraviesa la BHE mediante el transportador de aminoácidos neutros LAT1; se coadministra con carbidopa (que no cruza la BHE) para evitar su conversión periférica en dopamina.',
      },
      avanzada: {
        intro:
          'Un polígono de Willis anatómicamente completo y simétrico solo existe en ~20–50 % de la población; la suficiencia colateral (Willis y anastomosis leptomeníngeas piales) condiciona decisivamente la supervivencia de la penumbra isquémica.',
        explanation: [
          'La autorregulación cerebral responde a cambios de presión transmural y a metabolitos locales (especialmente PaCO2: la hipercapnia induce marcada vasodilatación por acidosis del espacio perivascular, y la hipocapnia vasoconstricción). En hipertensión crónica, la curva de autorregulación se desplaza hacia la derecha.',
          'A nivel molecular, la BHE restringe la difusión paracelular y combina captación selectiva mediada por transportadores (GLUT1 para glucosa, LAT1 para aminoácidos, MCT1 para lactato/cuerpos cetónicos) con bombas de eflujo dependientes de ATP en la membrana luminal —P-glucoproteína (ABCB1) y BCRP (ABCG2)— que expulsan xenobióticos lipofílicos.',
          'El seno cavernoso alberga la porción cavernosa de la carótida interna y el VI par (en su interior), y en su pared lateral a los pares III, IV, V1 y V2; su trombosis o fístula carótido-cavernosa provoca oftalmoplejía dolorosa, quemosis y proptosis.',
        ],
        example:
          'El respeto macular en el infarto de ACP se atribuye a la doble irrigación del polo occipital (ACP y ramas terminales de ACM) y a la extensa representación cortical de la fóvea.',
        application:
          'Los infartos en zonas limítrofes (watershed, entre ACA/ACM o ACM/ACP) son característicos de hipoperfusión sistémica grave o estenosis carotídea crítica, no de embolia distal aislada.',
      },
    },
    terminology: [
      { term: 'Polígono de Willis', meaning: 'Anillo arterial anastomótico en la base encefálica que conecta la circulación carotídea anterior y la vertebrobasilar posterior.' },
      { term: 'Arterias lenticuloestriadas', meaning: 'Ramas perforantes profundas de la ACM (M1) que irrigan la cápsula interna y los ganglios basales; vulnerables a infartos lacunares e hipertensión.' },
      { term: 'Barrera hematoencefálica', meaning: 'Interfaz endotelial selectiva con uniones estrechas, pericitos y astrocitos que regula el intercambio entre sangre y parénquima del SNC.' },
      { term: 'Órganos circunventriculares', meaning: 'Estructuras periventriculares de la línea media con capilares fenestrados (sin BHE) dedicadas a quimiorrecepción y secreción neuroendocrina.' },
    ],
    visualCaption: 'Polígono de Willis, territorios arteriales ACA/ACM/ACP y estructura celular de la barrera hematoencefálica.',
    visualType: 'vascular',
    relatedModules: ['vascular', 'atlas', 'neuropharmacology'],
    commonMistakes: [
      'Invertir los territorios de ACA y ACM: la ACA irriga la pierna (medial) y la ACM irriga cara, brazo y lenguaje (lateral).',
      'Creer que el seno cavernoso contiene a todos los nervios en su pared lateral; el VI par viaja libre dentro del seno junto a la carótida interna.',
      'Suponer que el área postrema tiene BHE intacta; carece de ella para detectar toxinas circulantes y disparar el reflejo del vómito.',
    ],
    summary: [
      'El polígono de Willis conecta los sistemas carotídeo interno y vertebrobasilar mediante las comunicantes anterior y posteriores.',
      'ACA = pierna medial; ACM = cara/brazo/lenguaje y perforantes profundas; ACP = corteza visual occipital y tálamo.',
      'La BHE (uniones estrechas endoteliales + bombas de eflujo) protege el SNC; está ausente en los órganos circunventriculares.',
    ],
    retrievalQuestions: [
      {
        prompt: '¿Qué arteria irriga la mayor parte de la cara lateral del hemisferio (incluidas las áreas de Broca y Wernicke)?',
        answer: 'La arteria cerebral media (ACM).',
      },
      {
        prompt: '¿Cuál es el sustrato anatómico principal que impide el paso paracelular en la barrera hematoencefálica?',
        answer: 'Las uniones estrechas (tight junctions: claudina-5, ocludina) entre las células endoteliales capilares no fenestradas.',
      },
    ],
    evidence: 'consolidada',
    refIds: ['nbk-534861', 'openstax-13-3'],
  },
  {
    id: 'les-4-02',
    level: 4,
    order: 17,
    title: 'Electroencefalografía: génesis cortical y ritmos fisiológicos',
    durationMin: 22,
    objectives: [
      'Explicar el origen biofísico de la señal del EEG a partir de potenciales postsinápticos sincronizados.',
      'Clasificar las cinco bandas de frecuencia clásicas (delta, theta, alfa, beta y gamma) y sus estados conductuales.',
      'Describir el sistema internacional 10-20 y distinguir los conceptos básicos de montajes y grafoelementos del sueño.',
    ],
    prerequisites: ['Transmisión sináptica eléctrica y química'],
    depths: {
      sencilla: {
        intro:
          'El electroencefalograma (EEG) registra de forma indolora la actividad eléctrica colectiva de millones de neuronas mediante pequeños electrodos colocados sobre el cuero cabelludo.',
        explanation: [
          'Un EEG no escucha el disparo aislado de una neurona, sino el murmullo sincronizado de grandes grupos trabajando al unísono, como oír el aplauso rítmico de un estadio desde fuera.',
          'Cuando estás alerta y concentrado las ondas son rápidas y pequeñas; al cerrar los ojos relajado aparece el ritmo alfa; y al quedarte profundamente dormido las ondas se vuelven lentas y grandes.',
        ],
        example:
          'Al pedirle a alguien que abra los ojos o haga una resta mental, el ritmo alfa occipital desaparece de inmediato y se sustituye por actividad beta rápida.',
        application:
          'El EEG tiene una precisión temporal de milisegundos, lo que lo hace irremplazable para diagnosticar crisis epilépticas y estudiar el sueño.',
      },
      universitaria: {
        intro:
          'La señal de EEG de superficie (10–100 µV) se origina principalmente en la sumación espacial y temporal de potenciales postsinápticos (PEPS/PIPS) en las dendritas apicales de neuronas piramidales corticales orientadas en paralelo y perpendicularmente a la superficie craneal.',
        explanation: [
          'Bandas clásicas: delta (<4 Hz; sueño profundo N3, patológica en vigilia adulta), theta (4–7 Hz; somnolencia N1, infancia), alfa (8–12/13 Hz; vigilia tranquila con ojos cerrados en regiones occipitales, reactiva a la apertura ocular), beta (13–30 Hz; alerta activa, cognición, regiones frontocentrales, aumentada por benzodiazepinas) y gamma (>30 Hz; procesamiento sensorial y cognitivo local).',
          'En el sistema internacional 10-20, la letra indica el lóbulo (Fp, F, C, P, O, T) y el número la lateralidad: impares a la izquierda, pares a la derecha y «z» en la línea media.',
          'Grafoelementos normales del sueño: ondas agudas del vértex (N1), husos del sueño (11–16 Hz) y complejos K (N2), ondas lentas delta (N3) y ondas en dientes de sierra (REM).',
        ],
        example:
          'Los potenciales de acción axonales apenas contribuyen al EEG de superficie porque son demasiado breves (~1 ms) para sumarse sincrónicamente y se atenúan rápidamente con la distancia; en cambio los PSP duran decenas de milisegundos.',
        application:
          'En el EEG se cumple por convención clínica que una deflexión hacia arriba indica negatividad relativa en la entrada 1 (G1) respecto a la entrada 2 (G2).',
      },
      avanzada: {
        intro:
          'La interpretación cuantitativa del EEG enfrenta el problema inverso electromagnético (mal planteado): múltiples configuraciones intracraneales de dipolos pueden producir el mismo mapa topográfico en el cuero cabelludo.',
        explanation: [
          'Para detectar una espiga interictal en electrodos de superficie se requiere la activación sincrónica de un área cortical estimada en ~6–10 cm² (o hasta ~10–20 cm² según la geometría giral). Además, el cráneo actúa como un filtro espacial pasa-bajos por su baja conductividad, atenuando drásticamente las frecuencias gamma y difuminando las fuentes.',
          'Los dipolos radiales (en la corona de los giros) son mejor captados por el EEG, mientras que la magnetoencefalografía (MEG) es selectivamente sensible a dipolos tangenciales (en las paredes de los surcos) y prácticamente transparente a la conductividad del cráneo.',
          'La generación del ritmo alfa y de los husos del sueño involucra circuitos talamocorticales reverberantes gobernados por el núcleo reticular talámico (GABAérgico) y canales de Ca2+ tipo T (Cav3) que permiten la descarga en ráfagas postinhibitorias. El análisis espectral y de acoplamiento fase-amplitud (p. ej., theta-gamma en hipocampo) cuantifica la coordinación entre escalas.',
        ],
        example:
          'La epilepsia de ausencia típica muestra descargas generalizadas sincrónicas de punta-onda a 3 Hz, generadas por oscilaciones patológicas talamocorticales sensibles a etosuximida (bloqueador de canales Ca2+ tipo T).',
        application:
          'Un EEG interictal de rutina normal no descarta epilepsia (sensibilidad de un primer registro ~30–55 %); la privación de sueño, la hiperventilación, la fotoestimulación y el video-EEG prolongado elevan su rendimiento diagnóstico.',
      },
    },
    terminology: [
      { term: 'Potencial postsináptico (PSP)', meaning: 'Cambio graduado y prolongado de voltaje dendrítico cuya sumación sincronizada genera la señal del EEG.' },
      { term: 'Sistema 10-20', meaning: 'Estándar internacional de colocación de electrodos basado en porcentajes de distancia entre referencias craneales (nasión, inión, preauriculares).' },
      { term: 'Ritmo alfa', meaning: 'Actividad sinusoidal posterior de 8–12 Hz en vigilia relajada con ojos cerrados que se atenúa al abrir los ojos (bloqueo de Berger).' },
      { term: 'Problema inverso', meaning: 'Incertidumbre matemática al estimar las fuentes intracraneales exactas a partir de registros limitados en el cuero cabelludo.' },
    ],
    visualCaption: 'Ejemplos de ondas delta, theta, alfa y beta junto a la colocación de electrodos del sistema 10-20.',
    visualType: 'sleep',
    relatedModules: ['eeg-master', 'sleep-lab', 'neuropathology'],
    commonMistakes: [
      'Creer que el EEG registra directamente potenciales de acción; refleja principalmente PSP sincronizados en neuronas piramidales.',
      'Confundir la numeración 10-20: los electrodos izquierdos son impares (F3, C3, O1) y los derechos son pares (F4, C4, O2).',
      'Descartar epilepsia por un único EEG normal realizado fuera de una crisis.',
    ],
    summary: [
      'El EEG mide PSP sincronizados de poblaciones de neuronas piramidales con resolución de milisegundos y baja resolución espacial.',
      'Las bandas principales son delta (<4 Hz), theta (4–7), alfa (8–12/13), beta (13–30) y gamma (>30).',
      'El sistema 10-20 usa impares a la izquierda, pares a la derecha y «z» en la línea media.',
    ],
    retrievalQuestions: [
      {
        prompt: '¿Qué evento bioeléctrico neuronal genera mayoritariamente la señal del EEG de superficie?',
        answer: 'La sumación de potenciales postsinápticos (PEPS y PIPS) en las dendritas apicales de neuronas piramidales orientadas en paralelo.',
      },
      {
        prompt: '¿En qué hemisferio se ubica el electrodo O1 y qué ritmo domina allí en vigilia tranquila con ojos cerrados?',
        answer: 'En el hemisferio izquierdo (lóbulo occipital); domina el ritmo alfa (8–12/13 Hz).',
      },
    ],
    evidence: 'consolidada',
    refIds: ['nbk-563295', 'nbk-537023'],
  },
  {
    id: 'les-4-03',
    level: 4,
    order: 18,
    title: 'Arquitectura y regulación del sueño: modelo de dos procesos',
    durationMin: 22,
    objectives: [
      'Describir las fases del sueño NREM (N1, N2, N3) y REM y su distribución cíclica nocturna (~90 min).',
      'Explicar el modelo de dos procesos de Borbély (proceso S homeostático y proceso C circadiano).',
      'Identificar los circuitos neuronales que regulan la vigilia, el sueño NREM y la atonía muscular del sueño REM.',
    ],
    prerequisites: ['Electroencefalografía: génesis cortical y ritmos fisiológicos'],
    depths: {
      sencilla: {
        intro:
          'Dormir no es «apagar» el cerebro: es un estado activo y muy organizado por el que el encéfalo pasa cada noche en varios ciclos para consolidar memorias y reparar el organismo.',
        explanation: [
          'El sueño alterna entre sueño sin movimientos oculares rápidos (NREM, que va de ligero N1 y N2 a profundo N3) y sueño REM, donde ocurren los sueños más vívidos y el cerebro está casi tan activo como despierto, mientras los músculos del cuerpo permanecen temporalmente paralizados.',
          'Las ganas de dormir dependen de dos relojes: cuántas horas llevas despierto (presión de sueño) y tu reloj biológico interno de 24 horas, sincronizado por la luz del día.',
        ],
        example:
          'La cafeína no elimina el cansancio real: bloquea temporalmente los sensores cerebrales de adenosina, una sustancia que se acumula mientras estás despierto.',
        application:
          'En la primera mitad de la noche predomina el sueño profundo reparador (N3); en la segunda mitad, los periodos REM se vuelven cada vez más largos.',
      },
      universitaria: {
        intro:
          'Según la clasificación AASM, el sueño humano adulto se organiza en 4–6 ciclos ultradianos de ~90–110 minutos compuestos por N1, N2, N3 (sueño de ondas lentas) y REM.',
        explanation: [
          'Proporciones típicas en el adulto joven: N1 (~5 %, transición, atenuación alfa y aparición theta), N2 (~45–55 %, husos del sueño y complejos K), N3 (~15–25 %, ≥20 % de ondas lentas delta <4 Hz de alta amplitud >75 µV) y REM (~20–25 %, EEG desincronizado de bajo voltaje, movimientos oculares rápidos, atonía muscular esquelética salvo diafragma y músculos extraoculares).',
          'Modelo de dos procesos de Borbély (1982): el proceso S (homeostático) aumenta exponencialmente durante la vigilia (correlacionado con acumulación extracelular de adenosina) y decae durante el sueño (reflejado en la potencia delta en N3). El proceso C (circadiano) oscila con periodo ~24 h gobernado por el núcleo supraquiasmático (NSQ) del hipotálamo, independientemente de cuánto se haya dormido.',
          'La luz azul (~480 nm) activa células ganglionares retinianas intrínsecamente fotosensibles (ipRGC con melanopsina), que proyectan por el tracto retinohipotalámico al NSQ; este inhibe la secreción de melatonina por la glándula pineal durante el día.',
        ],
        example:
          'Tras una noche sin dormir, el proceso S es muy alto, pero a las 10:00 de la mañana el impulso promotor de vigilia del proceso C hace que la persona se sienta paradójicamente algo más despierta que a las 4:00 a. m.',
        application:
          'La narcolepsia tipo 1 se debe a la pérdida de neuronas productoras de orexina (hipocretina) en el hipotálamo lateral, inestabilizando las transiciones vigilia-sueño y provocando intrusión de atonía REM en vigilia (cataplejía).',
      },
      avanzada: {
        intro:
          'La transición rápida y estable entre vigilia y sueño se modela como un interruptor biestable «flip-flop» de inhibición mutua entre núcleos promotores de vigilia y el área preóptica ventrolateral (VLPO).',
        explanation: [
          'El sistema activador ascendente comprende una rama colinérgica (núcleos pedunculopontino y tegmental laterodorsal, PPT/LDT, que excitan el tálamo) y una rama monoaminérgica/histaminérgica (locus coeruleus NA, rafe 5-HT, núcleo tuberomamilar histamina, sustancia gris periacueductal ventral DA). El VLPO (GABA/galanina) inhibe a estos núcleos durante el sueño NREM; las neuronas orexinérgicas estabilizan el estado despierto evitando oscilaciones bruscas.',
          'El sueño REM opera bajo otro interruptor flip-flop pontino-mesencefálico: las neuronas REM-on (núcleo sublaterodorsal/subcoeruleus, glutamatérgicas y colinérgicas) activan interneuronas inhibitorias glicinérgicas/GABAérgicas en la médula ventromedial y el asta anterior espinal para producir atonía REM; simultáneamente, las neuronas aminérgicas (NA, 5-HT, histamina) quedan silentes.',
          'El reloj molecular del NSQ consiste en un bucle transcripcional-traduccional negativo de ~24 h: CLOCK:BMAL1 activa la transcripción de PER1–3 y CRY1–2, cuyos complejos se acumulan y reprimen a CLOCK:BMAL1. En el sueño NREM, la consolidación activa de sistemas acopla las oscilaciones lentas corticales (<1 Hz), los husos talámicos y las ondas en rizo (sharp-wave ripples, 150–250 Hz) hipocampales.',
        ],
        example:
          'El trastorno de conducta del sueño REM (TCSR) —donde se pierde la atonía y el paciente «actúa» sus sueños— constituye un marcador prodrómico de alto riesgo para sinucleinopatías (Parkinson, demencia con cuerpos de Lewy, atrofia multisistémica).',
        application:
          'En la privación selectiva de sueño, el envejecimiento normal reduce primero el porcentaje de N3 y adelanta la fase circadiana, lo cual debe diferenciarse del insomnio patológico.',
      },
    },
    terminology: [
      { term: 'Proceso S y Proceso C', meaning: 'Componentes homeostático (presión acumulada de sueño) y circadiano (reloj interno de ~24 h) del modelo de Borbély.' },
      { term: 'Núcleo supraquiasmático', meaning: 'Marcapasos circadiano principal ubicado en el hipotálamo anterior, sincronizado por la luz vía tracto retinohipotalámico.' },
      { term: 'Orexina (hipocretina)', meaning: 'Neuropéptido del hipotálamo lateral que estabiliza la vigilia e impide transiciones inapropiadas al sueño REM.' },
      { term: 'Hipnograma', meaning: 'Representación gráfica de la sucesión temporal de vigilia y fases N1, N2, N3 y REM a lo largo de la noche.' },
    ],
    visualCaption: 'Curvas de los procesos S y C de Borbély e hipnograma típico de una noche de sueño de 8 horas.',
    visualType: 'sleep',
    relatedModules: ['sleep-lab', 'eeg-master', 'neuroendocrinology'],
    commonMistakes: [
      'Creer que el sueño REM es el más «profundo» en términos de ondas lentas; ese es N3, mientras que REM tiene un EEG similar a la vigilia (sueño paradójico).',
      'Pensar que la melatonina es un hipnótico sedante directo como una benzodiazepina; es principalmente una señal cronobiótica que indica oscuridad biológica.',
      'Suponer que solo soñamos en fase REM; los sueños más vívidos y narrativos ocurren en REM, pero también hay ensoñación (más fragmentaria) en NREM.',
    ],
    summary: [
      'Cada ciclo nocturno (~90 min) recorre N1, N2, N3 y REM; N3 domina al inicio de la noche y REM al final.',
      'El modelo de Borbély explica la somnolencia por la interacción entre el proceso S (adenosina) y el proceso C (NSQ).',
      'El VLPO promueve NREM, la orexina estabiliza la vigilia y el tronco pontino ejecuta la atonía del sueño REM.',
    ],
    retrievalQuestions: [
      {
        prompt: '¿Qué dos grafoelementos del EEG definen la fase N2 del sueño?',
        answer: 'Los husos del sueño (11–16 Hz) y los complejos K.',
      },
      {
        prompt: '¿Qué molécula cerebral aumenta durante la vigilia prolongada como correlato del proceso S y cuyos receptores antagoniza la cafeína?',
        answer: 'La adenosina (receptores A1/A2A).',
      },
    ],
    evidence: 'consolidada',
    refIds: ['pmid-7185792', 'nbk-526132', 'ninds-sleep'],
  },
  {
    id: 'les-4-04',
    level: 4,
    order: 19,
    title: 'Sistemas de memoria: hipocampo, consolidación y amnesia',
    durationMin: 22,
    objectives: [
      'Clasificar los sistemas de memoria: sensorial, de trabajo, declarativa (episódica/semántica) y no declarativa.',
      'Describir el circuito trisináptico hipocampal y el circuito de Papez en la consolidación de memoria declarativa.',
      'Contrastar amnesia anterógrada y retrógrada y los hallazgos clásicos del paciente H. M. y el síndrome de Korsakoff.',
    ],
    prerequisites: ['Plasticidad sináptica: LTP, LTD y regla STDP'],
    depths: {
      sencilla: {
        intro:
          'No existe un único «disco duro» en el cerebro: recordar qué desayunaste ayer, saber qué es un volcán y montar en bicicleta usan circuitos cerebrales distintos.',
        explanation: [
          'La memoria de trabajo mantiene datos unos segundos mientras los manipulas (como un número de teléfono). La memoria a largo plazo se divide en explícita o consciente (hechos y recuerdos personales) e implícita o inconsciente (habilidades motoras, hábitos y reflejos condicionados).',
          'El hipocampo, en la profundidad del lóbulo temporal, actúa como un «bibliotecario» indispensable para archivar recuerdos nuevos en la corteza cerebral, aunque no guarda allí los recuerdos muy antiguos.',
        ],
        example:
          'Una persona con daño en ambos hipocampos puede olvidar una conversación ocurrida hace cinco minutos, pero conservar intacta su infancia y seguir mejorando al practicar un puzle nuevo.',
        application:
          'Dormir bien y recuperar activamente la información (autoevaluarse) fortalecen la transferencia de recuerdos desde el almacenamiento temporal al permanente.',
      },
      universitaria: {
        intro:
          'La taxonomía neuropsicológica de Squire disocia la memoria en declarativa (explícita, dependiente del lóbulo temporal medial y diencéfalo) y no declarativa (implícita, dependiente de ganglios basales, cerebelo, amígdala y neocórtex).',
        explanation: [
          'Memoria de trabajo (modelo de Baddeley): ejecutivo central (corteza prefrontal dorsolateral), bucle fonológico (áreas perisilvianas izquierdas), agenda visoespacial (corteza parietooccipital) y retén episódico.',
          'Lóbulo temporal medial (hipocampo, giro dentado, subículo y cortezas entorrinal, perirrinal y parahipocampal): el circuito trisináptico clásico conecta corteza entorrinal → (vía perforante) → giro dentado → (fibras musgosas) → CA3 → (colaterales de Schaffer) → CA1 → subículo/entorrinal. Además integra el circuito de Papez (hipocampo → fórnix → cuerpos mamilares → tracto mamilotalámico → núcleo anterior del tálamo → giro cingulado → corteza entorrinal).',
          'Memoria no declarativa: procedimental/hábitos (estriado y cerebelo), primado o priming (neocórtex), condicionamiento emocional (amígdala) y condicionamiento motor de parpadeo (cerebelo).',
        ],
        example:
          'Tras la lobectomía temporal medial bilateral (paciente H. M.), desarrolló amnesia anterógrada grave (incapacidad de formar nuevas memorias declarativas) y amnesia retrógrada graduada, preservando memoria de trabajo, inteligencia y aprendizaje motor (dibujo en espejo).',
        application:
          'En el síndrome de Korsakoff (déficit de tiamina/B1), la lesión de los cuerpos mamilares y del núcleo dorsomedial del tálamo provoca amnesia anterógrada/retrógrada y confabulación.',
      },
      avanzada: {
        intro:
          'La teoría estándar de consolidación de sistemas y la teoría de huellas múltiples (MTT) debaten si los recuerdos episódicos remotos llegan a independizarse por completo del hipocampo o solo los semantizados.',
        explanation: [
          'El hipocampo ejecuta dos operaciones computacionales complementarias: separación de patrones (en el giro dentado, mediante codificación dispersa para distinguir episodios similares) y completado de patrones (en la red recurrente autoasociativa de CA3, reconstruyendo un recuerdo íntegro a partir de una clave parcial).',
          'En la navegación espacial y mapas cognitivos intervienen células de lugar (CA1/CA3, O’Keefe), células de red o grid cells (corteza entorrinal medial, Moser), células de dirección de la cabeza y células de borde; hoy se propone que este código geométrico también organiza relaciones conceptuales y sociales.',
          'Al reactivarse una memoria consolidada, puede entrar en un estado lábil de reconsolidación que exige nueva síntesis proteica para estabilizarse, abriendo una ventana de actualización —o de atenuación farmacológica experimental en memorias traumáticas—. En la enfermedad de Alzheimer, los ovillos neurofibrilares de tau (estadios de Braak I–II) invaden primero la corteza transentorrinal y entorrinal antes de destruir el hipocampo y el neocórtex.',
        ],
        example:
          'La amnesia global transitoria produce pérdida súbita y reversible (<24 h) de memoria anterógrada con preguntas repetitivas, asociada en ocasiones a focos puntiformes de restricción en DWI en el sector CA1 hipocampal.',
        application:
          'Las técnicas de engramas (etiquetado optogenético con c-Fos en roedores) demuestran que en la amnesia temprana algunos recuerdos pueden no haberse borrado, sino haberse vuelto temporalmente inaccesibles.',
      },
    },
    terminology: [
      { term: 'Circuito trisináptico', meaning: 'Flujo principal de información en el hipocampo: corteza entorrinal → giro dentado → CA3 → CA1.' },
      { term: 'Amnesia anterógrada', meaning: 'Incapacidad para codificar y consolidar nuevos recuerdos declarativos después del evento lesional.' },
      { term: 'Memoria declarativa', meaning: 'Memoria accesible conscientemente que engloba hechos (semántica) y vivencias situadas en tiempo y espacio (episódica).' },
      { term: 'Separación de patrones', meaning: 'Proceso atribuido al giro dentado que ortogonaliza entradas similares para reducir la interferencia entre recuerdos.' },
    ],
    visualCaption: 'Taxonomía de los sistemas de memoria y circuito trisináptico del hipocampo.',
    visualType: 'network',
    relatedModules: ['memory', 'cognition', 'deep-anatomy'],
    commonMistakes: [
      'Confundir amnesia anterógrada (no recordar lo nuevo tras la lesión) con retrógrada (no recordar lo previo a la lesión).',
      'Pensar que el daño hipocampal borra la memoria de trabajo o el aprendizaje de habilidades motoras; ambos dependen de otros circuitos.',
      'Olvidar que el alcoholismo crónico causa Korsakoff indirectamente por déficit de tiamina (B1), no solo por toxicidad etanólica directa.',
    ],
    summary: [
      'La memoria declarativa depende del lóbulo temporal medial y diencéfalo; la procedimental, de ganglios basales y cerebelo.',
      'El circuito trisináptico (entorrinal → GD → CA3 → CA1) y el de Papez sustentan la consolidación episódica.',
      'El hipocampo es esencial para consolidar nuevos recuerdos y formar mapas espaciales y cognitivos.',
    ],
    retrievalQuestions: [
      {
        prompt: 'Enumere en orden las estaciones del circuito trisináptico hipocampal.',
        answer: 'Corteza entorrinal → giro dentado (vía perforante) → CA3 (fibras musgosas) → CA1 (colaterales de Schaffer).',
      },
      {
        prompt: '¿Qué dos estructuras diencefálicas están clásicamente dañadas en el síndrome de Wernicke-Korsakoff?',
        answer: 'Los cuerpos mamilares y el núcleo dorsomedial del tálamo.',
      },
    ],
    evidence: 'consolidada',
    refIds: ['nbk-538496', 'nbk-499922', 'pmid-9852584'],
  },
  {
    id: 'les-4-05',
    level: 4,
    order: 20,
    title: 'Redes a gran escala, funciones ejecutivas y emoción',
    durationMin: 24,
    objectives: [
      'Describir el modelo de triple red (red por defecto, red de saliencia y red ejecutiva central).',
      'Relacionar las subdivisiones de la corteza prefrontal con los circuitos frontoestriatales cognitivos y afectivos.',
      'Explicar los circuitos de la emoción, la valoración de amenaza (amígdala) y el lenguaje (doble vía dorsal y ventral).',
    ],
    prerequisites: ['Corteza cerebral: citoarquitectura, lóbulos y áreas funcionales'],
    depths: {
      sencilla: {
        intro:
          'Pensar, concentrarse, decidir, sentir miedo o empatizar no depende de «un botón» único, sino de redes extensas que se encienden y se turnan según lo que estés haciendo.',
        explanation: [
          'Cuando miras por la ventana soñando despierto o recordando tu pasado se activa la red por defecto. Cuando necesitas resolver un problema complejo toma el mando la red ejecutiva. Entre ambas actúa la red de saliencia como un director de tráfico que detecta lo importante y cambia de modo.',
          'Las emociones no son el enemigo de la razón: la amígdala detecta rápidamente peligros o sucesos relevantes, y la corteza prefrontal ayuda a ponerlos en contexto y regular la reacción.',
        ],
        example:
          'Si oyes un frenazo brusco mientras lees, la red de saliencia desactiva tu concentración en el texto y reorienta tu atención hacia la calle en una fracción de segundo.',
        application:
          'Las lesiones en la parte baja del lóbulo frontal (orbitofrontal) pueden dejar intacta la inteligencia en un test, pero deteriorar gravemente el juicio social y el control de impulsos.',
      },
      universitaria: {
        intro:
          'La neurociencia cognitiva contemporánea integra la especialización regional con la dinámica de redes distribuidas a gran escala identificadas mediante neuroimagen funcional y tractografía.',
        explanation: [
          'Modelo de triple red (Menon): 1) Red por defecto (DMN: corteza prefrontal medial, corteza cingulada posterior/precúneo, lóbulo parietal inferior) —activa en pensamiento autorreferencial, memoria autobiográfica y teoría de la mente—; 2) Red ejecutiva central (CEN/FPN: CPF dorsolateral, corteza parietal posterior) —memoria de trabajo, control atencional y flexibilidad—; 3) Red de saliencia (SN: ínsula anterior, corteza cingulada anterior dorsal) —detecta estímulos internos/externos relevantes y conmuta entre DMN y CEN.',
          'Tres síndromes prefrontales clásicos: dorsolateral (disejecutivo: fallo de planificación y memoria de trabajo), orbitofrontal (desinhibición social, impulsividad, alteración de la toma de decisiones valorativa) y cingulado anterior medial (abulia, apatía extrema, mutismo acinético).',
          'Emoción y sistema límbico: la amígdala (complejo basolateral recibe entradas sensoriales; núcleo central proyecta a hipotálamo, SGPA y tronco para respuestas autonómicas y congelamiento) es regulada inhibidoramente por la corteza prefrontal ventromedial (extinción del miedo).',
          'Lenguaje (modelo de doble corriente de Hickok-Poeppel): vía dorsal (fascículo arqueado/SLF, interfaz sensoriomotora y producción fonológica) y vía ventral (fascículos uncinado/IFOF, mapeo sonido-significado semántico).',
        ],
        example:
          'La lesión de la corteza orbitofrontal afecta el aprendizaje por inversión de contingencias: el paciente persiste en elegir opciones que antes premiaban y ahora castigan.',
        application:
          'La afasia de Broca (no fluente, repetición alterada, comprensión relativamente preservada) se contrasta con la de Wernicke (fluente pero sin sentido, mala comprensión y repetición) y la de conducción (lesión del fascículo arqueado: mala repetición con fluidez y comprensión preservadas).',
      },
      avanzada: {
        intro:
          'El debate entre teorías de emociones básicas (circuitos subcorticales discretos) y el construccionismo psicológico (emoción construida por predicción interoceptiva y categorización conceptual) define la neurociencia afectiva actual.',
        explanation: [
          'La corteza cingulada anterior y la ínsula anterior albergan neuronas de von Economo (células fusiformes de capa V), enriquecidas en humanos y algunos mamíferos sociales, presuntamente implicadas en la transmisión rápida de señales interoceptivas y de valoración social.',
          'Los circuitos frontoestriatales paralelos (Alexander-DeLong-Strick) conectan cada territorio prefrontal con una región específica del estriado (CPFdl → caudado dorsolateral; COF → caudado ventromedial; CCA → estriado ventral/núcleo accumbens), proyectando luego a pálido/SNr y tálamo mediodorsal/ventral anterior. En el núcleo accumbens, la señal dopaminérgica fásica del ATV codifica el error de predicción de recompensa (RPE = recompensa obtenida − esperada), base biológica del aprendizaje por refuerzo.',
          'En neurociencia de la extinción del miedo, la extinción no borra la huella original en la amígdala, sino que crea una nueva memoria inhibitoria dependiente de la corteza infralímbica/CPFvm que activa neuronas intercaladas GABAérgicas (ITC) de la amígdala para suprimir el núcleo central; por ello el miedo puede reaparecer espontáneamente o por cambio de contexto.',
        ],
        example:
          'La hipótesis del marcador somático (Damasio) propone que las señales corporales aprendidas en la CPFvm e ínsula sesgan rápidamente decisiones bajo incertidumbre; aunque influyente, sus predicciones específicas en la Iowa Gambling Task siguen sujetas a revisión crítica.',
        application:
          'La modulación de la red de saliencia y de la conectividad CPFdl–cíngulo subgenual (área 25 de Brodmann) orienta la diana de la EMTr y la estimulación cerebral profunda en depresión resistente.',
      },
    },
    terminology: [
      { term: 'Red por defecto (DMN)', meaning: 'Red de largo alcance (CPFm, CCP/precúneo) activa durante el reposo despierto, la introspección y la proyección futura.' },
      { term: 'Red de saliencia', meaning: 'Red anclada en la ínsula anterior y el cíngulo anterior dorsal que detecta relevancia y regula el cambio entre DMN y red ejecutiva.' },
      { term: 'Amígdala', meaning: 'Complejo nuclear temporal medial clave para la detección de saliencia afectiva, condicionamiento del miedo y modulación de la memoria emocional.' },
      { term: 'Fascículo arqueado', meaning: 'Tracto de asociación dorsal que interconecta regiones perisilvianas temporales posteriores y frontales inferiores en el lenguaje.' },
    ],
    visualCaption: 'Nodos principales de la red por defecto (DMN), saliencia (SN) y ejecutiva (CEN), junto a las subdivisiones prefrontales.',
    visualType: 'network',
    relatedModules: ['mind-x', 'cognition', 'neural-networks'],
    commonMistakes: [
      'Llamar a la amígdala «el único centro del miedo»; responde también a estímulos positivos relevantes, ambigüedad y novedad.',
      'Equiparar el «sistema límbico» a un «cerebro reptiliano/mamífero» evolutivamente separado (teoría del cerebro triuno); ese modelo está obsoleto porque los vertebrados comparten planes cerebrales integrados.',
      'Reducir el lenguaje exclusivamente a Broca y Wernicke; la comprensión y producción involucran redes bilaterales dorsales y ventrales.',
    ],
    summary: [
      'DMN (autorreferencial), CEN (control ejecutivo) y SN (detección y conmutación) forman la arquitectura de triple red.',
      'Las lesiones prefrontales producen perfiles distintos: dorsolateral (disejecutivo), orbitofrontal (desinhibición) y medial (apatía/abulia).',
      'La amígdala y la CPFvm regulan el aprendizaje y la extinción del miedo; el lenguaje opera por vías dorsal (fonológica) y ventral (semántica).',
    ],
    retrievalQuestions: [
      {
        prompt: '¿Qué dos estructuras forman el núcleo de la red de saliencia y cuál es su función respecto a DMN y CEN?',
        answer: 'La ínsula anterior y la corteza cingulada anterior dorsal; detectan estímulos relevantes y facilitan el cambio dinámico entre DMN y CEN.',
      },
      {
        prompt: '¿Qué hallazgo del lenguaje distingue a la afasia de conducción de las afasias de Broca y Wernicke?',
        answer: 'Repetición marcadamente alterada con fluidez y comprensión relativamente preservadas.',
      },
    ],
    evidence: 'observacional',
    refIds: ['nbk-537247', 'nbk-538496', 'ninds-brain'],
  },

  // -------------------------------------------------------------------------
  // NIVEL 5
  // -------------------------------------------------------------------------
  {
    id: 'les-5-01',
    level: 5,
    order: 21,
    title: 'Exploración neurológica sistemática y localización de lesiones',
    durationMin: 24,
    objectives: [
      'Ejecutar la secuencia ordenada de las seis áreas de la exploración neurológica estándar.',
      'Calcular e interpretar la escala de coma de Glasgow (GCS) y la escala de fuerza muscular MRC (0–5).',
      'Aplicar el razonamiento neurológico en dos pasos: primero localización anatómica («¿dónde?») y después etiología («¿qué es?»).',
    ],
    prerequisites: ['Tronco encefálico y los doce pares craneales', 'Control motor: vía corticoespinal, ganglios basales y cerebelo'],
    depths: {
      sencilla: {
        intro:
          'Antes de pedir una resonancia o un escáner, el neurólogo explora con unas pocas herramientas sencillas —linterna, martillo de reflejos y diapasón— para descubrir en qué parte exacta del sistema nervioso está el problema.',
        explanation: [
          'La exploración revisa ordenadamente seis bloques: estado mental y lenguaje, pares craneales, fuerza y tono muscular, reflejos, sensibilidad y coordinación/marcha.',
          'Primero se busca «dónde» está la lesión comparando los síntomas del lado derecho e izquierdo; luego se pregunta «qué» la causó observando lo rápido que apareció (minutos suele sugerir un vaso sanguíneo; años, una enfermedad degenerativa).',
        ],
        example:
          'Un simple golpe con el martillo en la rodilla comprueba todo un circuito eléctrico entre el músculo, la médula lumbar y el nervio femoral en menos de un segundo.',
        application:
          'La escala de coma de Glasgow resume en un número del 3 al 15 el nivel de conciencia según ojos, habla y movimiento.',
      },
      universitaria: {
        intro:
          'El método neurológico clásico separa el diagnóstico sindrómico, el topográfico (anatomía) y el etiológico (perfil temporal: agudo/vascular, subagudo/inflamatorio-infeccioso, crónico/degenerativo-neoplásico).',
        explanation: [
          'Escala de coma de Glasgow (GCS, rango 3–15; nunca 0): respuesta ocular O (1–4: ninguna, presión, voz, espontánea), verbal V (1–5: ninguna, sonidos, palabras, confusa, orientada) y motora M (1–6: ninguna, extensión anormal, flexión anormal, retirada normal, localiza, obedece órdenes). Siempre se reportan sus tres componentes (p. ej., O3V4M5 = 12). Un GCS ≤8 indica coma y suele exigir protección de la vía aérea.',
          'Fuerza MRC: 0 sin contracción, 1 fasciculación/esbozo sin movimiento, 2 movimiento eliminando gravedad, 3 contra gravedad, 4 contra resistencia moderada, 5 fuerza normal. Reflejos osteotendinosos clave: C5–C6 (bicipital/braquiorradial), C7 (tricipital), L3–L4 (rotuliano), S1 (aquíleo).',
          'Reglas de localización: déficit motor + sensitivo + afasia/negligencia → corteza; hemiparesia pura densa (cara=brazo=pierna) → cápsula interna o puente; par craneal ipsilateral + tracto largo contralateral → tronco; nivel sensitivo en el tronco + alteración esfinteriana → médula; distribución en «guante y calcetín» → polineuropatía; fatigabilidad fluctuante sin déficit sensitivo → unión neuromuscular.',
        ],
        example:
          'En la prueba de Romberg, el paciente se mantiene estable con los ojos abiertos pero oscila o cae al cerrarlos: indica ataxia sensitiva (propioceptiva o vestibular), no ataxia cerebelosa pura (en la que cae incluso con ojos abiertos).',
        application:
          'La escala NIHSS (0–42 puntos) cuantifica la gravedad del ictus agudo de forma reproducible: 0 sin síntomas, 1–4 leve, 5–15 moderado, 16–20 moderado-grave y 21–42 grave.',
      },
      avanzada: {
        intro:
          'La exploración de cabecera debe integrarse con pruebas de alta especificidad bayesiana en escenarios críticos, como el síndrome vestibular agudo, el paciente en coma y las lesiones funcionales.',
        explanation: [
          'En el síndrome vestibular agudo continuo (vértigo, náuseas, nistagmo espontáneo, intolerancia cefálica), el protocolo HINTS (Head-Impulse, Nystagmus, Test-of-Skew) ejecutado por clínicos entrenados supera a la RM-DWI inicial (<48 h) para detectar ictus de fosa posterior: un impulso cefálico normal, nistagmo que cambia de dirección con la mirada o desviación vertical ocular (skew) apuntan a origen central (acrónimo INFARCT).',
          'En el paciente en coma, los reflejos de tronco permiten escalonar la integridad rostrocaudal: fotomotor (mesencéfalo II–III), corneal (puente V–VII), oculocefálico/oculovestibular calórico (puente-mesencéfalo VIII–FLM–III/VI; agua fría produce fase lenta hacia el oído irrigado y fase rápida correctora cortical hacia el opuesto: COWS) y tusígeno/nauseoso (bulbo IX–X).',
          'La escala FOUR (Full Outline of UnResponsiveness) complementa a la GCS en pacientes intubados al sustituir la subescala verbal por reflejos de tronco y patrón respiratorio. Asimismo, los signos positivos de incongruencia (signo de Hoover en paresia de pierna, arrastre del temblor) permiten diagnosticar trastornos neurológicos funcionales por inclusión y no solo por exclusión.',
        ],
        example:
          'La postura de decorticación (flexión de miembros superiores, extensión de inferiores) localiza lesión por encima del núcleo rojo; la de descerebración (extensión de las cuatro extremidades) indica lesión más caudal, por debajo del núcleo rojo (peor pronóstico).',
        application:
          'Antes de declarar muerte encefálica por criterios neurológicos es obligatorio excluir factores confusores reversibles (sedantes, hipotermia, choque, alteraciones metabólicas graves) y confirmar coma profundo, ausencia de todos los reflejos de tronco y prueba de apnea positiva.',
      },
    },
    terminology: [
      { term: 'Escala de coma de Glasgow', meaning: 'Instrumento estandarizado (3–15 puntos) que evalúa el nivel de conciencia mediante apertura ocular, respuesta verbal y respuesta motora.' },
      { term: 'Signo de Romberg', meaning: 'Pérdida del equilibrio al cerrar los ojos estando de pie con los pies juntos; positivo en déficits propioceptivos o vestibulares.' },
      { term: 'Escala MRC', meaning: 'Gradación clínica de la fuerza muscular de 0 (ausencia de contracción) a 5 (fuerza máxima normal).' },
      { term: 'Dermatoma / Miotoma', meaning: 'Territorio cutáneo inervado sensitivamente o grupo muscular inervado motoramente por una única raíz nerviosa espinal.' },
    ],
    visualCaption: 'Árbol de decisión diagnóstica topográfica y componentes de la escala de coma de Glasgow.',
    visualType: 'clinical',
    relatedModules: ['neuro-exam', 'neuro-clinic', 'lesion-lab'],
    commonMistakes: [
      'Asignar puntuación 0 en la escala de coma de Glasgow; el mínimo posible es 3 (O1V1M1).',
      'Interpretar el signo de Romberg positivo como prueba de lesión cerebelosa; evalúa propiamente la columna dorsal/propiocepción (y sistema vestibular).',
      'Omitir los signos corticales (afasia, heminegligencia, hemianopsia) al diferenciar un infarto cortical de uno lacunar capsular.',
    ],
    summary: [
      'Primero localizar «dónde» (anatomía), luego determinar «qué» (perfil temporal y etiología).',
      'La GCS puntúa O(1–4) + V(1–5) + M(1–6) = 3–15; reportar siempre los subpuntajes individuales.',
      'El perfil de signos motores, sensitivos, pares craneales y corticales discrimina corteza, cápsula, tronco, médula, nervio y músculo.',
    ],
    retrievalQuestions: [
      {
        prompt: 'Un paciente abre los ojos solo ante presión firme, emite palabras inapropiadas y localiza el dolor. ¿Cuál es su GCS?',
        answer: 'O2 + V3 + M5 = 10/15.',
      },
      {
        prompt: '¿Qué raíces medulares evalúan los reflejos bicipital, rotuliano y aquíleo?',
        answer: 'Bicipital: C5–C6; rotuliano: L3–L4 (predominio L4); aquíleo: S1.',
      },
    ],
    evidence: 'consolidada',
    refIds: ['nbk-513298', 'nbk-585066', 'nbk-560721', 'nbk-556132'],
  },
  {
    id: 'les-5-02',
    level: 5,
    order: 22,
    title: 'Fundamentos de neurorradiología: TC y secuencias de RM',
    durationMin: 24,
    objectives: [
      'Aplicar correctamente la terminología radiológica: densidad en TC e intensidad de señal en RM.',
      'Identificar las secuencias T1, T2, FLAIR y DWI comparando el aspecto del LCR, la sustancia gris, la sustancia blanca y la grasa.',
      'Reconocer la apariencia clásica de hematomas intracraneales, isquemia aguda y placas desmielinizantes.',
    ],
    prerequisites: ['Meninges, sistema ventricular y líquido cefalorraquídeo'],
    depths: {
      sencilla: {
        intro:
          'La tomografía computarizada (TC) y la resonancia magnética (RM) permiten mirar dentro del cráneo sin abrirlo, cada una usando un principio físico distinto y destacando tejidos diferentes.',
        explanation: [
          'La TC usa rayos X y es rapidísima (segundos): muestra el hueso y la sangre fresca de color blanco brillante, por lo que es el primer estudio ante un golpe en la cabeza o sospecha de derrame cerebral.',
          'La RM usa imanes y ondas de radio (sin radiación) y ofrece un detalle extraordinario del tejido blando. Cambiando sus «modos» (secuencias) podemos hacer que el líquido cerebral se vea oscuro (T1 y FLAIR) o brillante (T2).',
        ],
        example:
          'Un truco rápido en RM: si el líquido dentro de los ventrículos brilla como agua blanca, es T2; si está oscuro y la grasa bajo la piel brilla, es T1.',
        application:
          'La secuencia DWI detecta un infarto cerebral isquémico apenas minutos después de producirse, horas antes de que aparezca en una TC normal.',
      },
      universitaria: {
        intro:
          'En TC se habla de hipodenso, isodenso e hiperdenso según unidades Hounsfield (UH: aire −1000, grasa −100 a −50, agua/LCR 0–15, sustancia blanca ~25–30, sustancia gris ~35–40, sangre aguda ~55–80, hueso/calcio +400 a +1000). En RM se habla de hipointenso, isointenso e hiperintenso.',
        explanation: [
          'T1 (TE y TR cortos): LCR hipointenso (negro), grasa hiperintensa (blanca), sustancia blanca más clara que la gris (contraste anatómico). Con gadolinio realza áreas con ruptura de BHE.',
          'T2 (TE y TR largos): LCR hiperintenso (blanco), edema/inflamación/patología hiperintensos, sustancia gris más clara que la blanca (inverso a T1). Excelente para detectar lesiones y anatomía de fosa posterior.',
          'FLAIR (Fluid-Attenuated Inversion Recovery): es esencialmente un T2 en el que se anula (oscurece) la señal del LCR libre, haciendo que las lesiones hiperintensas periventriculares y corticales (p. ej., placas de esclerosis múltiple, «dedos de Dawson») destaquen sin quedar tapadas por el brillo ventricular.',
          'DWI (difusión) + mapa ADC: mide el movimiento browniano del agua. El edema citotóxico del infarto agudo restringe la difusión → hiperintenso en DWI e hipointenso en ADC (restricción verdadera).',
        ],
        example:
          'En TC axial, un hematoma epidural tiene forma biconvexa (lenticular) y NO cruza suturas craneales (sí cruza la hoz/tienda); un hematoma subdural tiene forma de semiluna (cóncavo-convexo), cruza suturas y NO cruza la línea media/repliegues durales.',
        application:
          'Por convención radiológica en cortes axiales y coronales, miramos al paciente desde los pies o de frente: el lado izquierdo de la imagen corresponde al hemisferio DERECHO del paciente.',
      },
      avanzada: {
        intro:
          'La física de RM explota la relajación longitudinal (T1, espín-red), transversal (T2, espín-espín) y el desfase por inhomogeneidades magnéticas (T2*), permitiendo contrastes sensibles a microestructura y susceptibilidad paramagnética.',
        explanation: [
          'Una señal hiperintensa en DWI puede deberse a restricción real o a «efecto T2» (T2 shine-through) en lesiones con T2 muy largo; siempre debe confirmarse con el mapa ADC (hipointenso = restricción real; normal/alto = T2 shine-through). También restringen difusión los abscesos piógenos (pus viscoso), tumores hipercelulares (linfoma, meduloblastoma) y la enfermedad de Creutzfeldt-Jakob.',
          'La evolución temporal de la hemorragia intraparenquimatosa en RM refleja el estado de oxidación del hierro de la hemoglobina y la integridad de la membrana eritrocitaria: hiperaguda (oxihemoglobina: T1 iso, T2 hiper), aguda (desoxihemoglobina: T1 iso, T2 hipo), subaguda temprana (metahemoglobina intracelular: T1 hiper, T2 hipo), subaguda tardía (metahemoglobina extracelular: T1 hiper, T2 hiper) y crónica (hemosiderina: anillo hipointenso en T1/T2).',
          'Las secuencias de susceptibilidad (GRE-T2* y SWI) detectan microhemorragias (angiopatía amiloide cerebral lobar vs. hipertensiva profunda), hierro y calcificaciones (el mapa de fase diferencia calcio diamagnético de sangre paramagnética). En ictus con hora de inicio desconocida («del despertar»), el desajuste DWI-positivo / FLAIR-negativo sugiere un tiempo de evolución inferior a ~4,5 horas.',
        ],
        example:
          'La presencia de hiperintensidad sulcal en FLAIR indica reemplazo del LCR por sangre (hemorragia subaracnoidea), pus (meningitis), células tumorales o flujo lento en vasos colaterales (signo de la hiedra).',
        application:
          'En la TC de ictus isquémico agudo, la puntuación ASPECTS (0–10) evalúa diez regiones del territorio de la ACM para cuantificar cambios isquémicos precoces (borramiento insular, pérdida de diferenciación sustancia gris-blanca, hipodensidad lenticular).',
      },
    },
    terminology: [
      { term: 'Unidades Hounsfield (UH)', meaning: 'Escala cuantitativa de atenuación de rayos X en TC calibrada con agua = 0 UH y aire = −1000 UH.' },
      { term: 'FLAIR', meaning: 'Secuencia de RM ponderada en T2 con pulso de inversión que suprime la señal brillante del LCR libre.' },
      { term: 'DWI / ADC', meaning: 'Imagen ponderada en difusión y mapa de coeficiente de difusión aparente; el edema citotóxico es brillante en DWI y oscuro en ADC.' },
      { term: 'Convención radiológica', meaning: 'Estándar de visualización en el que el lado derecho del paciente se representa en el margen izquierdo de la imagen.' },
    ],
    visualCaption: 'Comparación de contrastes del LCR y parénquima en TC axial, RM T1, T2, FLAIR y DWI.',
    visualType: 'clinical',
    relatedModules: ['neuroradiology', 'vascular', 'neuropathology'],
    commonMistakes: [
      'Usar «hiperdenso» para describir una RM o «hiperintenso» para describir una TC.',
      'Confundir FLAIR con T1 solo porque el LCR es negro: en FLAIR la sustancia gris es más clara que la blanca y las placas/edema son brillantes; en T1 la sustancia blanca es más clara que la gris y el edema es oscuro.',
      'Diagnosticar isquemia aguda solo con DWI sin confirmar hipointensidad en el mapa ADC.',
    ],
    summary: [
      'TC (densidad en UH) es la primera línea en urgencias para descartar hemorragia aguda y fracturas.',
      'T1: LCR oscuro, SB > SG (anatomía). T2: LCR brillante, SG > SB. FLAIR: T2 con LCR suprimido. DWI/ADC: edema citotóxico precoz.',
      'Epidural = biconvexo, no cruza suturas; subdural = semiluna, cruza suturas.',
    ],
    retrievalQuestions: [
      {
        prompt: '¿Cómo se diferencia un corte cerebral RM T1 de un FLAIR si en ambos el LCR ventricular se ve oscuro?',
        answer: 'Por el contraste gris-blanco y la patología: en T1 la sustancia blanca es más brillante que la gris; en FLAIR la sustancia gris es más brillante que la blanca (contraste tipo T2) y el edema/placas brillan.',
      },
      {
        prompt: '¿Qué combinación en DWI y mapa ADC confirma una restricción verdadera de la difusión en un ictus isquémico agudo?',
        answer: 'Hiperintensidad (brillante) en DWI acompañada de hipointensidad (oscura) en el mapa ADC.',
      },
    ],
    evidence: 'consolidada',
    refIds: ['nbk-499997', 'nbk-499849', 'nbk-559173', 'nbk-557861'],
  },
  {
    id: 'les-5-03',
    level: 5,
    order: 23,
    title: 'Enfermedad cerebrovascular: ictus isquémico y hemorrágico',
    durationMin: 24,
    objectives: [
      'Diferenciar los mecanismos fisiopatológicos del ictus isquémico (~80–85 %) y hemorrágico (~15–20 %).',
      'Explicar los conceptos de núcleo isquémico (core) y zona de penumbra salvable.',
      'Resumir los principios de reconocimiento precoz, neuroimagen inicial y reperfusión en el ictus agudo.',
    ],
    prerequisites: ['Vascularización encefálica: polígono de Willis y BHE', 'Fundamentos de neurorradiología: TC y secuencias de RM'],
    depths: {
      sencilla: {
        intro:
          'Un ictus (o accidente cerebrovascular) ocurre cuando se interrumpe bruscamente el riego sanguíneo de una parte del cerebro, ya sea por un tapón o por la rotura de un vaso.',
        explanation: [
          'En el ictus isquémico (el más común, ~85 %) un coágulo bloquea una arteria. En el hemorrágico (~15 %) una arteria se rompe y la sangre se derrama dentro del cerebro o a su alrededor.',
          'Alrededor de la zona que muere primero existe un anillo de tejido «aturdido» pero aún vivo (penumbra). Cada minuto cuenta: restaurar la circulación a tiempo puede salvar millones de neuronas.',
        ],
        example:
          'La regla de alerta rápida busca asimetría brusca en la cara, debilidad repentina de un brazo y dificultad súbita para hablar: ante cualquiera de ellos, acudir de inmediato a urgencias.',
        application:
          'No se puede administrar un medicamento para disolver coágulos antes de hacer una TC, porque si el ictus fuera hemorrágico empeoraría el sangrado.',
      },
      universitaria: {
        intro:
          'El ictus es una emergencia tiempo-dependiente caracterizada por un déficit neurológico focal de inicio súbito atribuible a lesión vascular aguda. El ataque isquémico transitorio (AIT) es un episodio breve sin infarto en neuroimagen.',
        explanation: [
          'Ictus isquémico (~85 %; clasificación TOAST): aterotrombótico de gran vaso, cardioembólico (p. ej., fibrilación auricular), enfermedad de pequeño vaso (infartos lacunares <15 mm en cápsula interna, tálamo, puente, ganglios basales por lipohialinosis hipertensiva), otras causas (disección arterial, trombofilias) y criptogénico/indeterminado.',
          'Cuando el flujo sanguíneo cerebral cae por debajo de ~20 mL/100 g/min cesa la función eléctrica (déficit clínico), pero la integridad de membrana se conserva: es la penumbra isquémica. Por debajo de ~10–12 mL/100 g/min falla la Na+/K+-ATPasa, ocurre despolarización anóxica, entrada de Ca2+ y edema citotóxico irreversible (núcleo/core del infarto).',
          'Síndrome de ACM (el más frecuente): hemiparesia e hipoestesia contralaterales de predominio faciobraquial, hemianopsia homónima contralateral, desviación conjugada de la mirada hacia la lesión (si afecta campo ocular frontal); hemisferio dominante → afasia; no dominante → heminegligencia.',
          'Ictus hemorrágico (~15 %): hemorragia intracerebral (HIC; principal causa: hipertensión crónica que rompe microaneurismas de Charcot-Bouchard en putamen, tálamo, puente y cerebelo; en ancianos, angiopatía amiloide cerebral produce HIC lobares) y hemorragia subaracnoidea (HSA; ruptura de aneurisma sacular → cefalea «en trueno», «la peor de la vida»).',
        ],
        example:
          'En un infarto lacunar puro del brazo posterior de la cápsula interna aparece hemiparesia motora pura proporcional (cara, brazo y pierna) sin afasia ni pérdida sensitiva.',
        application:
          'Tras descartar hemorragia con TC sin contraste y verificar glucemia (la hipoglucemia simula ictus), las terapias de reperfusión en el ictus isquémico incluyen trombólisis intravenosa (alteplasa o tenecteplasa dentro de la ventana estándar de ≤4,5 h) y trombectomía mecánica endovascular en oclusión de gran vaso.',
      },
      avanzada: {
        intro:
          'El paradigma moderno de reperfusión ha evolucionado de ventanas exclusivamente temporales a ventanas «tisulares» guiadas por neuroimagen de perfusión (TC-perfusión / RM-perfusión) y colateralidad.',
        explanation: [
          'La cascada isquémica integra fallo bioenergético en segundos, excitotoxicidad glutamatérgica mediada por NMDA/Ca2+, estrés oxidativo y nitrosativo (peroxinitrito), despolarizaciones periinfarto propagadas (spreading depolarizations) que agotan la penumbra, apoptosis mitocondrial e infiltración inflamatoria mediada por metaloproteinasas (MMP-9) que abren la BHE y predisponen a transformación hemorrágica.',
          'La trombectomía mecánica está respaldada en oclusión proximal de circulación anterior (ACI distal, M1) hasta las 6 horas de inicio, y en pacientes seleccionados con discordancia clínica-core o penumbra salvable (criterios DAWN/DEFUSE-3) hasta las 24 horas; ensayos recientes también demuestran beneficio en núcleos isquémicos extensos seleccionados.',
          'En la HSA aneurismática, las complicaciones tardías críticas incluyen resangrado (pico en primeras 24 h), hidrocefalia aguda y vasoespasmo/isquemia cerebral tardía (pico entre los días 4 y 14, prevenible parcialmente con nimodipino oral). En la HIC, las guías priorizan el control controlado de la presión arterial sistólica y la reversión rápida de anticoagulantes.',
        ],
        example:
          'El infarto maligno de la ACM (en pacientes jóvenes con edema citotóxico masivo) alcanza mortalidad de ~80 % con manejo conservador; la craniectomía descompresiva precoz (<48 h) reduce drásticamente la mortalidad, aunque con riesgo de discapacidad residual que debe discutirse éticamente.',
        application:
          'En la prevención secundaria del ictus isquémico no cardioembólico predominan antiagregación, estatinas de alta intensidad y control tensional; en la fibrilación auricular no valvular, la anticoagulación oral (preferentemente ACOD) supera ampliamente a la aspirina.',
      },
    },
    terminology: [
      { term: 'Penumbra isquémica', meaning: 'Tejido cerebral hipoperfundido, eléctricamente silente pero estructuralmente viable y potencialmente rescatable si se restablece el flujo.' },
      { term: 'Infarto lacunar', meaning: 'Pequeño infarto profundo (<15 mm) causado por oclusión de una única arteria perforante, típicamente por hipertensión crónica.' },
      { term: 'Excitotoxicidad', meaning: 'Muerte neuronal provocada por liberación excesiva de glutamato y entrada descontrolada de Ca2+ intracelular.' },
      { term: 'Trombectomía mecánica', meaning: 'Extracción endovascular directa de un trombo en una arteria cerebral proximal mediante catéter (stent-retriever o aspiración).' },
    ],
    visualCaption: 'Umbrales de flujo sanguíneo cerebral para penumbra y núcleo isquémico, y ruta inicial de atención del ictus.',
    visualType: 'vascular',
    relatedModules: ['neuropathology', 'vascular', 'neuro-clinic'],
    commonMistakes: [
      'Asumir que una TC cerebral inicial normal descarta un ictus isquémico; la TC suele ser normal en las primeras horas y su objetivo primario es descartar hemorragia.',
      'Confundir el lado de desviación ocular en una lesión destructiva cortical (los ojos «miran» hacia la lesión hemisférica) frente a una lesión irritativa/epiléptica (miran hacia el lado contrario).',
      'Olvidar medir la glucemia capilar de inmediato; la hipoglucemia es el simulador (stroke mimic) más fácil de detectar y revertir.',
    ],
    summary: [
      '~85 % de los ictus son isquémicos (core irreversible vs. penumbra rescatable); ~15 % son hemorrágicos (HIC y HSA).',
      'La TC sin contraste urgente y la glucemia son obligatorias antes de cualquier terapia trombolítica.',
      'La reperfusión precoz (trombólisis IV y trombectomía mecánica) salva la penumbra y reduce la discapacidad.',
    ],
    retrievalQuestions: [
      {
        prompt: '¿Qué diferencia fisiológica separa la penumbra isquémica del núcleo (core) del infarto?',
        answer: 'En la penumbra (~12–20 mL/100 g/min) se pierde la función eléctrica pero se conserva la integridad de membrana y es salvable; en el core (<10–12 mL/100 g/min) hay fallo iónico irreversible y muerte celular.',
      },
      {
        prompt: '¿Cuál es el propósito inmediato principal de solicitar una TC craneal sin contraste ante una sospecha de ictus agudo?',
        answer: 'Descartar hemorragia intracraneal (y otros simuladores como tumores) antes de decidir tratamiento trombolítico o antitrombótico.',
      },
    ],
    evidence: 'consolidada',
    refIds: ['nbk-499997', 'nbk-556132', 'nbk-559173'],
  },
  {
    id: 'les-5-04',
    level: 5,
    order: 24,
    title: 'Epilepsias y actualización de la clasificación ILAE 2025',
    durationMin: 22,
    objectives: [
      'Distinguir entre crisis epiléptica (sintomática aguda o no provocada), epilepsia y estado epiléptico.',
      'Aplicar la clasificación actualizada de crisis epilépticas de la ILAE 2025 (cuatro clases principales y 21 tipos).',
      'Explicar los mecanismos de hiperexcitabilidad/hipersincronía y las medidas seguras de primeros auxilios.',
    ],
    prerequisites: ['Electroencefalografía: génesis cortical y ritmos fisiológicos'],
    depths: {
      sencilla: {
        intro:
          'Una crisis epiléptica es una «tormenta eléctrica» temporal causada por descargas excesivas y simultáneas de un grupo de neuronas; sus síntomas dependen de en qué parte del cerebro ocurra.',
        explanation: [
          'Tener una sola crisis (por ejemplo, por fiebre alta en un niño o por bajada grave de azúcar) no significa tener epilepsia. La epilepsia es la tendencia crónica del cerebro a repetir crisis espontáneas.',
          'Algunas crisis empiezan en un área localizada (focales) y pueden causar solo una sensación rara, hormigueo o sacudida de una mano; otras involucran ambos lados desde el inicio (generalizadas), como las ausencias breves o las convulsiones tónico-clónicas.',
        ],
        example:
          'Durante una crisis tónico-clónica generalizada, lo correcto es proteger la cabeza, colocar a la persona de costado cuando cese la sacudida, tomar el tiempo y NUNCA meter objetos en la boca ni sujetarla a la fuerza.',
        application:
          'No todas las crisis epilépticas son convulsiones con caídas: un niño que se queda con la mirada perdida 10 segundos varias veces al día puede estar teniendo crisis de ausencia.',
      },
      universitaria: {
        intro:
          'Una crisis epiléptica es la aparición transitoria de signos o síntomas debidos a actividad neuronal cerebral anormal excesiva o sincrónica. La epilepsia se diagnostica por ≥2 crisis no provocadas separadas por >24 h, 1 crisis no provocada con riesgo de recurrencia ≥60 % a 10 años, o diagnóstico de un síndrome epiléptico.',
        explanation: [
          'Clasificación ILAE 2025 (actualización de 2017): establece cuatro clases principales —focal, generalizada, de inicio desconocido (desconocida si es focal o generalizada) y no clasificada— que agrupan 21 tipos de crisis, con una versión básica y una expandida en secuencia cronológica de semiología.',
          'En las crisis focales y desconocidas, la ILAE 2025 utiliza la conciencia (evaluada operativamente mediante percepción/awareness y capacidad de respuesta/responsiveness) como clasificador: preservada (FPC) o alterada (FIC), reemplazando el uso exclusivo de «awareness». Además, el descriptor «observable» distingue crisis con manifestaciones observables de las no observables (en lugar de separar siempre «inicio motor» vs. «no motor»), y las «mioclónico-tónico-clónicas» o «epileptic negative myoclonus» se integran con mayor precisión.',
          'Las crisis sintomáticas agudas (provocadas por hipoglucemia, hiponatremia, traumatismo reciente, abstinencia alcohólica o meningitis) NO cuentan para diagnosticar epilepsia crónica. El estado epiléptico convulsivo es una emergencia definida operativamente cuando una crisis tónico-clónica dura ≥5 min (riesgo de no ceder espontáneamente; daño neuronal relevante tras ~30 min).',
        ],
        example:
          'La epilepsia del lóbulo temporal mesial (frecuentemente asociada a esclerosis hipocampal) suele manifestarse con crisis focales precedidas por aura epigástrica ascendente, déjà vu o miedo súbito, seguidas de automatismos oroalimentarios y confusión posictal.',
        application:
          'Un error frecuente es confundir epilepsia focal con síncope vasovagal o crisis funcionales/disociativas (no epilépticas); el síncope suele tener pródromo vegetativo, recuperación rápida sin confusión prolongada y desencadenante ortostático.',
      },
      avanzada: {
        intro:
          'La ictogénesis refleja la ruptura transitoria del equilibrio excitación/inhibición (E/I) y el paso de redes corticales o talamocorticales a un estado de oscilación hipersincrónica autosostenida.',
        explanation: [
          'El correlato intracelular de la espiga interictal es el desplazamiento despolarizante paroxístico (PDS): una despolarización gigante y sostenida (20–40 mV, 50–200 ms) coronada por una ráfaga de PA, iniciada por corrientes AMPA/NMDA y sostenida por Cav, seguida de una hiperpolarización protectora (GABAA/GABAB y canales K+ activados por Ca2+). Cuando falla el «anillo inhibidor» circundante (surround inhibition), la descarga se propaga y emerge la crisis clínica.',
          'Las seis categorías etiológicas de la ILAE (estructural, genética, infecciosa, metabólica, inmune y desconocida) guían el tratamiento de precisión: p. ej., evitar bloqueadores de canales de sodio en el síndrome de Dravet (pérdida de función SCN1A) o en epilepsia mioclónica juvenil (donde pueden agravar mioclonías y ausencias), y emplear inmunoterapia en encefalitis autoinmunes (anti-LGI1, anti-NMDAR).',
          'En el estado epiléptico prolongado, la internalización acelerada de receptores GABAA sinápticos y la externalización de receptores NMDA/AMPA explican la pérdida progresiva de eficacia de las benzodiazepinas de primera línea (lorazepam, midazolam, diazepam) y la transición al estado epiléptico refractario.',
        ],
        example:
          'En la clasificación ILAE 2025, las ausencias se desglosan como típicas, atípicas, mioclónicas y con mioclonías palpebrales; además, las crisis de ausencia típica muestran complejos punta-onda generalizados a ~3 Hz precipitados por hiperventilación.',
        application:
          'Aproximadamente un tercio de las personas con epilepsia no logra control tras dos fármacos anticrisis adecuados (epilepsia farmacorresistente) y debe evaluarse tempranamente para cirugía resectiva, neuromodulación (VNS, RNS, DBS talámico anterior) o terapia cetogénica.',
      },
    },
    terminology: [
      { term: 'Crisis epiléptica', meaning: 'Evento clínico transitorio causado por actividad neuronal cerebral anormal excesiva o hipersincrónica.' },
      { term: 'Estado epiléptico', meaning: 'Emergencia neurológica por fallo de los mecanismos que terminan una crisis (t1 = 5 min en crisis tónico-clónicas generalizadas).' },
      { term: 'Clasificación ILAE 2025', meaning: 'Marco actualizado de la Liga Internacional contra la Epilepsia con cuatro clases principales (focal, generalizada, desconocida, no clasificada) y 21 tipos de crisis.' },
      { term: 'Desplazamiento despolarizante paroxístico', meaning: 'Despolarización neuronal gigante y prolongada que constituye el correlato celular de la espiga interictal.' },
    ],
    visualCaption: 'Cuatro clases principales de crisis según ILAE 2025 y progresión de la actividad ictal en el EEG.',
    visualType: 'clinical',
    relatedModules: ['neuropathology', 'eeg-master', 'neuropharmacology'],
    commonMistakes: [
      'Introducir objetos en la boca durante una convulsión «para evitar que se trague la lengua»; es anatómicamente imposible y provoca lesiones dentales u obstrucción aérea.',
      'Diagnosticar epilepsia tras una única crisis sintomática aguda por hipoglucemia o traumatismo.',
      'Usar los términos obsoletos «gran mal» o «pequeño mal» en lugar de crisis tónico-clónica generalizada y crisis de ausencia.',
    ],
    summary: [
      'La epilepsia requiere predisposición persistente a crisis no provocadas, no un evento provocado aislado.',
      'La ILAE 2025 organiza 21 tipos de crisis en 4 clases: focal, generalizada, desconocida y no clasificada, usando la conciencia y manifestaciones observables.',
      'El estado epiléptico convulsivo (≥5 min) es una emergencia médica; los primeros auxilios priorizan proteger la cabeza y no introducir nada en la boca.',
    ],
    retrievalQuestions: [
      {
        prompt: '¿Cuáles son las cuatro clases principales de crisis en la clasificación actualizada ILAE 2025?',
        answer: 'Focal, generalizada, desconocida (si es focal o generalizada) y no clasificada.',
      },
      {
        prompt: '¿Por qué las benzodiazepinas pierden eficacia si un estado epiléptico se prolonga sin tratamiento?',
        answer: 'Por tráfico receptorial dependiente de actividad: se internalizan receptores GABAA inhibitorios y se externalizan receptores glutamatérgicos NMDA/AMPA excitatorios.',
      },
    ],
    evidence: 'consolidada',
    refIds: ['ilae-2025', 'nbk-430765', 'nbk-563295'],
  },
  {
    id: 'les-5-05',
    level: 5,
    order: 25,
    title: 'Neurodegeneración, neuroinflamación y neurofarmacología',
    durationMin: 26,
    objectives: [
      'Comparar las proteinopatías subyacentes de las enfermedades de Alzheimer, Parkinson, Huntington y ELA.',
      'Describir la fisiopatología desmielinizante de la esclerosis múltiple (diseminación en espacio y tiempo).',
      'Relacionar las principales clases de fármacos del SNC con sus dianas moleculares y principios de seguridad.',
    ],
    prerequisites: ['Sistemas de neurotransmisores y receptores', 'Vascularización encefálica: polígono de Willis y BHE'],
    depths: {
      sencilla: {
        intro:
          'Las enfermedades neurodegenerativas aparecen cuando proteínas mal plegadas se acumulan lentamente y van dañando grupos específicos de neuronas; en contraste, las neuroinflamatorias ocurren cuando el propio sistema inmune ataca al tejido nervioso.',
        explanation: [
          'En el alzhéimer se afecta primero la memoria; en el párkinson se pierden neuronas de dopamina causando lentitud, rigidez y temblor en reposo; en el huntington aparecen movimientos involuntarios bruscos (corea); y en la esclerosis múltiple las defensas dañan la mielina en distintas zonas y momentos.',
          'Los fármacos neurológicos buscan aliviar síntomas compensando mensajeros químicos o frenar el ataque inmunitario; su gran reto es cruzar la barrera hematoencefálica y evitar efectos secundarios en otras regiones del cerebro.',
        ],
        example:
          'La levodopa se transforma en dopamina dentro del cerebro para compensar la pérdida en el párkinson, y los inhibidores de acetilcolinesterasa ayudan a conservar acetilcolina en el alzhéimer.',
        application:
          'En el ámbito académico es fundamental recordar que los fármacos del SNC tienen múltiples interacciones y deben ajustarse siempre bajo supervisión médica especializada.',
      },
      universitaria: {
        intro:
          'Cada gran síndrome neurodegenerativo muestra vulnerabilidad neuronal selectiva asociada a agregados proteicos característicos, mientras que la farmacología del SNC modula canales iónicos, receptores, enzimas y transportadores.',
        explanation: [
          'Enfermedad de Alzheimer (causa más común de demencia): placas extracelulares de β-amiloide (Aβ42) y ovillos neurofibrilares intracelulares de proteína tau hiperfosforilada; atrofia hipocampal/temporoparietal y déficit colinérgico (núcleo basal de Meynert). Tratamiento sintomático: inhibidores de AChE (donepezilo, rivastigmina, galantamina) y memantina (antagonista no competitivo NMDA de baja afinidad).',
          'Enfermedad de Parkinson: pérdida de neuronas dopaminérgicas de la sustancia negra pars compacta con cuerpos de Lewy (α-sinucleína). Tríada/tétrada motora: bradicinesia (obligatoria), rigidez en rueda dentada, temblor de reposo (4–6 Hz, «cuenta monedas») e inestabilidad postural. Terapia: levodopa/carbidopa, agonistas dopaminérgicos (pramipexol), inhibidores MAO-B (rasagilina) y COMT (entacapona).',
          'Huntington (autosómica dominante, expansión de tripletes CAG en el gen HTT, cromosoma 4, con fenómeno de anticipación): atrofia del núcleo caudado (pérdida de neuronas espinosas medias GABAérgicas) → corea, deterioro cognitivo y síntomas psiquiátricos. ELA: degeneración de NMS y NMI (agregados de TDP-43 en ~97 %). Esclerosis múltiple: desmielinización inflamatoria mediada por linfocitos T/B en SNC (placas periventriculares, yuxtacorticales, infratentoriales, medulares; bandas oligoclonales en LCR).',
          'Principios farmacológicos: un fármaco requiere lipofilicidad moderada y bajo peso molecular (o transporte específico) para cruzar la BHE. Potencia (CE50/DE50 baja) ≠ eficacia (Emáx alta). Un agonista inverso reduce la actividad constitutiva basal; un antagonista competitivo desplaza la curva dosis-respuesta a la derecha sin reducir Emáx.',
        ],
        example:
          'En la migraña, los triptanes son agonistas 5-HT1B/1D (inhiben la liberación de CGRP y producen vasoconstricción craneal), mientras los gepantes y anticuerpos monoclonales bloquean directamente la vía del CGRP.',
        application:
          'La tolerancia (necesidad de mayor dosis), la dependencia física (síndrome de abstinencia al suspender) y el trastorno por uso de sustancias son fenómenos farmacológicos distintos que nunca deben confundirse.',
      },
      avanzada: {
        intro:
          'Las enfermedades neurodegenerativas comparten mecanismos convergentes de propagación proteica tipo prión (seeding transináptico), fallo proteostático (autofagia-lisosoma/ubiquitina-proteasoma), disfunción mitocondrial y neuroinflamación glial crónica.',
        explanation: [
          'En la enfermedad de Alzheimer, la hipótesis de la cascada amiloide sitúa la acumulación de Aβ42 (escisión secuencial de APP por β-secretasa BACE1 y γ-secretasa/presenilina) décadas antes del deterioro clínico, seguida de la propagación de tau y neurodegeneración (marco biológico ATN). Los anticuerpos monoclonales antiamiloide (p. ej., lecanemab, donanemab) ralentizan modestamente el declive cognitivo en fases tempranas, pero conllevan riesgo de anomalías de imagen relacionadas con amiloide (ARIA-E edema y ARIA-H hemorragia), mayor en homocigotos APOE ε4.',
          'En el Parkinson, las fluctuaciones motoras («wearing-off») y discinesias inducidas por levodopa derivan de la estimulación pulsátil no fisiológica de receptores D1/D2 en un estriado que ha perdido su capacidad amortiguadora presináptica. En la EM, la depleción de linfocitos B CD20+ (ocrelizumab, ofatumumab) y el secuestro linfocitario mediante moduladores S1P (fingolimod) han demostrado alta eficacia en la reducción de brotes, confirmando el papel central de las células B como presentadoras de antígeno.',
          'En farmacocinética del SNC, la concentración libre en líquido intersticial cerebral (Cu,cerebro) —no la concentración plasmática total— determina la ocupación del receptor (fórmula de Hill), modulada por bombas de eflujo como P-gp. Además, el índice terapéutico (DT50/DE50) estrecho de fármacos como litio, carbamazepina o fenitoína exige vigilancia farmacocinética estricta y atención a interacciones CYP450.',
        ],
        example:
          'La administración de antipsicóticos típicos (antagonistas D2 potentes como haloperidol) puede desencadenar parkinsonismo farmacológico, acatisia, distonía aguda, discinesia tardía e hiperprolactinemia (bloqueo tuberoinfundibular), evidenciando el costo de modular una sola vía en todo el encéfalo.',
        application:
          'Los biomarcadores fluidos emergentes —cadena ligera de neurofilamentos (NfL) como marcador pan-axonal, y tau fosforilada plasmática (p-tau217) y ensayos de amplificación de semillas de α-sinucleína (SAA) en LCR— están transformando el diagnóstico biológico precoz.',
      },
    },
    terminology: [
      { term: 'Cuerpos de Lewy', meaning: 'Inclusiones eosinofílicas intracitoplasmáticas ricas en α-sinucleína características de la enfermedad de Parkinson y la demencia con cuerpos de Lewy.' },
      { term: 'Bandas oligoclonales', meaning: 'Inmunoglobulinas IgG presentes en LCR y ausentes en suero, indicativas de síntesis intratecal en enfermedades como la esclerosis múltiple.' },
      { term: 'Potencia vs. Eficacia', meaning: 'La potencia refleja la dosis necesaria para lograr el 50 % del efecto (CE50); la eficacia refleja la respuesta máxima alcanzable (Emáx).' },
      { term: 'Anticipación genética', meaning: 'Inicio más temprano y mayor gravedad en generaciones sucesivas por expansión de repeticiones de trinucleótidos (p. ej., CAG en Huntington).' },
    ],
    visualCaption: 'Comparación de proteinopatías neurodegenerativas y curvas dosis-respuesta de agonistas y antagonistas.',
    visualType: 'clinical',
    relatedModules: ['neuropathology', 'neuropharmacology', 'neuro-clinic'],
    commonMistakes: [
      'Creer que el temblor es obligatorio para diagnosticar Parkinson; el criterio motor esencial obligatorio es la bradicinesia.',
      'Confundir el antagonismo competitivo (desplaza la curva a la derecha, mantiene Emáx) con el no competitivo (reduce Emáx).',
      'Asumir que los fármacos de mayor potencia siempre son clínicamente «más fuertes» o mejores; un fármaco menos potente pero con igual Emáx y mejor perfil de seguridad puede ser preferible.',
    ],
    summary: [
      'Alzheimer (Aβ + tau), Parkinson (α-sinucleína), Huntington (huntingtina/CAG) y ELA (TDP-43, NMS+NMI) son proteinopatías selectivas.',
      'La esclerosis múltiple es una enfermedad inflamatoria desmielinizante del SNC con diseminación en espacio y tiempo.',
      'La neurofarmacología equilibra paso por la BHE, afinidad/potencia/eficacia, selectividad de vía y margen de seguridad.',
    ],
    retrievalQuestions: [
      {
        prompt: '¿Por qué se administra carbidopa junto con levodopa en el tratamiento de la enfermedad de Parkinson?',
        answer: 'Porque la carbidopa inhibe la DOPA-descarboxilasa periférica sin cruzar la BHE, evitando la conversión prematura de levodopa en dopamina en sangre (reduce náuseas/hipotensión y aumenta la fracción que llega al SNC).',
      },
      {
        prompt: '¿Qué efecto tiene un antagonista competitivo reversible sobre la CE50 y la Emáx de un agonista pleno?',
        answer: 'Aumenta la CE50 aparente (desplaza la curva hacia la derecha) y mantiene sin cambios la Emáx.',
      },
    ],
    evidence: 'consolidada',
    refIds: ['nbk-499922', 'nbk-470193', 'nbk-499849', 'nbk-559166', 'nbk-556151', 'nbk-539894'],
  },
];
