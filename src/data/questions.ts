import type { QuestionRecord } from '@/types/domain';

export const QUESTIONS: QuestionRecord[] = [
  // =========================================================================
  // SELECCIÓN MÚLTIPLE (24)
  // =========================================================================
  {
    id: 'q-mc-01',
    format: 'multiple_choice',
    topic: 'Organización y neuroeje',
    level: 1,
    difficulty: 'basica',
    competency: 'Identificación anatómica',
    prompt: 'Debido a la flexura cefálica humana, ¿a qué dirección anatómica equivale «dorsal» en el lóbulo frontal (prosencéfalo)?',
    options: ['Anterior', 'Superior', 'Posterior', 'Inferior'],
    correctIndex: 1,
    justification:
      'La flexura cefálica (~90°) en la unión mesencefalodiencefálica rota los ejes del neuroeje: en el prosencéfalo, dorsal equivale a superior, ventral a inferior, rostral a anterior y caudal a posterior.',
    distractorNotes:
      '«Anterior» corresponde a rostral; «posterior» equivale a dorsal únicamente en el tronco encefálico y la médula espinal; «inferior» equivale a ventral en el prosencéfalo.',
    refId: 'openstax-12-1',
  },
  {
    id: 'q-mc-02',
    format: 'multiple_choice',
    topic: 'Neurodesarrollo',
    level: 1,
    difficulty: 'basica',
    competency: 'Embriología neural',
    prompt: '¿De qué vesícula encefálica secundaria derivan el puente (protuberancia) y el cerebelo?',
    options: ['Diencéfalo', 'Mesencéfalo', 'Metencéfalo', 'Mielencéfalo'],
    correctIndex: 2,
    justification:
      'El rombencéfalo se divide en la quinta semana en metencéfalo (que origina el puente y el cerebelo) y mielencéfalo (que origina el bulbo raquídeo).',
    distractorNotes:
      'El diencéfalo origina tálamo, hipotálamo y epitálamo; el mesencéfalo no se subdivide; el mielencéfalo forma exclusivamente el bulbo raquídeo.',
    refId: 'openstax-13-2',
  },
  {
    id: 'q-mc-03',
    format: 'multiple_choice',
    topic: 'Histología neural',
    level: 1,
    difficulty: 'basica',
    competency: 'Biología celular',
    prompt: '¿Qué célula glial del sistema nervioso central mieliniza simultáneamente segmentos de varios axones distintos?',
    options: ['Astrocito protoplasmático', 'Célula de Schwann', 'Microglía', 'Oligodendrocito'],
    correctIndex: 3,
    justification:
      'Un único oligodendrocito emite múltiples prolongaciones capaces de formar vainas de mielina alrededor de decenas de segmentos internodales en varios axones del SNC.',
    distractorNotes:
      'La célula de Schwann pertenece al SNP y mieliniza un solo internodo por axón mielinizado; el astrocito y la microglía no forman mielina.',
    refId: 'openstax-12-2',
  },
  {
    id: 'q-mc-04',
    format: 'multiple_choice',
    topic: 'Histología neural',
    level: 1,
    difficulty: 'intermedia',
    competency: 'Biología celular',
    prompt: '¿Cuál de las siguientes estructuras del sistema nervioso deriva de progenitores mieloides del saco vitelino y no del neuroectodermo?',
    options: ['Microglía', 'Células ependimarias', 'Astrocitos fibrosos', 'Células satélite ganglionares'],
    correctIndex: 0,
    justification:
      'La microglía constituye la población de macrófagos residentes del SNC y tiene origen mesodérmico/mieloide (saco vitelino), colonizando el encéfalo en etapas embrionarias tempranas.',
    distractorNotes:
      'Astrocitos, oligodendrocitos y ependimocitos derivan del tubo neural (neuroectodermo); las células satélite derivan de la cresta neural.',
    refId: 'openstax-12-2',
  },
  {
    id: 'q-mc-05',
    format: 'multiple_choice',
    topic: 'Meninges y LCR',
    level: 1,
    difficulty: 'basica',
    competency: 'Anatomía macroscópica',
    prompt: '¿Qué estructura anatómica comunica directamente el tercer ventrículo con el cuarto ventrículo?',
    options: [
      'Agujero interventricular de Monro',
      'Acueducto cerebral (de Silvio)',
      'Agujero medial de Magendie',
      'Agujero lateral de Luschka',
    ],
    correctIndex: 1,
    justification:
      'El acueducto cerebral atraviesa el mesencéfalo uniendo el tercer ventrículo (diencefálico) con el cuarto ventrículo (rombencefálico).',
    distractorNotes:
      'Los agujeros de Monro comunican los ventrículos laterales con el tercer ventrículo; Magendie y Luschka abren el cuarto ventrículo al espacio subaracnoideo.',
    refId: 'openstax-13-3',
  },
  {
    id: 'q-mc-06',
    format: 'multiple_choice',
    topic: 'Meninges y LCR',
    level: 1,
    difficulty: 'intermedia',
    competency: 'Fisiopatología',
    prompt: 'Una estenosis congénita del acueducto mesencefálico dilata los ventrículos laterales y el tercer ventrículo respetando el cuarto. ¿Cómo se clasifica?',
    options: [
      'Hidrocefalia comunicante',
      'Hidrocefalia ex vacuo',
      'Hidrocefalia no comunicante (obstructiva)',
      'Hidrocefalia normotensiva idiopática',
    ],
    correctIndex: 2,
    justification:
      'Se trata de una hidrocefalia no comunicante u obstructiva triventricular, ya que el bloqueo impide el flujo intraventricular antes de alcanzar el espacio subaracnoideo.',
    distractorNotes:
      'La comunicante dilata todos los ventrículos por fallo de reabsorción externa; la ex vacuo es dilatación pasiva compensatoria por atrofia parenquimatosa.',
    refId: 'nbk-560875',
  },
  {
    id: 'q-mc-07',
    format: 'multiple_choice',
    topic: 'Potencial de reposo',
    level: 1,
    difficulty: 'intermedia',
    competency: 'Biofísica neuronal',
    prompt: '¿Qué efecto inmediato produce un aumento agudo de la concentración extracelular de potasio ([K+]ext) sobre el potencial de membrana en reposo?',
    options: [
      'Hiperpolariza la membrana hacia −100 mV',
      'No modifica Vm porque predomina el Na+',
      'Invierte la polaridad hacia +60 mV',
      'Despolariza la membrana hacia valores menos negativos',
    ],
    correctIndex: 3,
    justification:
      'Según las ecuaciones de Nernst y GHK, elevar [K+]ext reduce el gradiente de salida de K+, hace EK menos negativo y despolariza Vm en reposo.',
    distractorNotes:
      'La hiperpolarización ocurriría con hipopotasemia (menor [K+]ext); en reposo la permeabilidad al K+ domina ampliamente sobre el Na+.',
    refId: 'nbk-546639',
  },
  {
    id: 'q-mc-08',
    format: 'multiple_choice',
    topic: 'Potencial de acción',
    level: 2,
    difficulty: 'intermedia',
    competency: 'Biofísica neuronal',
    prompt: '¿Cuál es el mecanismo molecular principal responsable del periodo refractario absoluto del potencial de acción?',
    options: [
      'Inactivación rápida de los canales de Na+ dependientes de voltaje (Nav)',
      'Agotamiento completo de ATP en la bomba Na+/K+-ATPasa',
      'Bloqueo de los canales NMDA por iones Mg2+',
      'Apertura permanente de receptores GABAA',
    ],
    correctIndex: 0,
    justification:
      'Durante la fase final de la despolarización y la mayor parte de la repolarización, la compuerta de inactivación de los canales Nav permanece ocluida (o el canal ya está abierto), impidiendo reabrirlos hasta que la membrana se repolarice.',
    distractorNotes:
      'El ATP no se agota en un PA; los canales NMDA y GABAA son sinápticos y no explican el periodo refractario axonal.',
    refId: 'nbk-546639',
  },
  {
    id: 'q-mc-09',
    format: 'multiple_choice',
    topic: 'Potencial de acción',
    level: 2,
    difficulty: 'avanzada',
    competency: 'Modelado biofísico',
    prompt: 'En el modelo original de Hodgkin y Huxley (1952), ¿en qué preparación biológica y temperatura se formularon las constantes de tasa?',
    options: [
      'Neurona piramidal cortical de rata a 37 °C',
      'Axón gigante de calamar a 6,3 °C',
      'Motoneurona espinal de gato a 25 °C',
      'Nódulo de Ranvier de rana a 20 °C',
    ],
    correctIndex: 1,
    justification:
      'Hodgkin y Huxley emplearon la técnica de pinzamiento de voltaje (voltage clamp) en el axón gigante amielínico del calamar (Loligo) a 6,3 °C.',
    distractorNotes:
      'Al simular neuronas de mamífero a 37 °C deben escalarse las cinéticas mediante un factor térmico Q10 y añadir conductancias adicionales.',
    refId: 'pmid-12991237',
  },
  {
    id: 'q-mc-10',
    format: 'multiple_choice',
    topic: 'Sinapsis',
    level: 2,
    difficulty: 'basica',
    competency: 'Fisiología sináptica',
    prompt: '¿Qué proteína de la membrana vesicular actúa como sensor principal de Ca2+ para disparar la exocitosis sináptica rápida?',
    options: ['Sinapsina I', 'Clatrina', 'Sinaptotagmina', 'Acetilcolinesterasa'],
    correctIndex: 2,
    justification:
      'Al unirse el Ca2+ que ingresa por canales Cav presinápticos, la sinaptotagmina interactúa con los fosfolípidos y el complejo SNARE para desencadenar la fusión vesicular en fracciones de milisegundo.',
    distractorNotes:
      'La clatrina participa en la endocitosis; la sinapsina ancla vesículas al citoesqueleto; la AChE degrada acetilcolina en la hendidura.',
    refId: 'openstax-12-3',
  },
  {
    id: 'q-mc-11',
    format: 'multiple_choice',
    topic: 'Neuroquímica',
    level: 2,
    difficulty: 'intermedia',
    competency: 'Sistemas neuromoduladores',
    prompt: '¿Cuál es el núcleo troncoencefálico que constituye la principal fuente de proyecciones serotoninérgicas (5-HT) hacia el SNC?',
    options: ['Locus coeruleus', 'Núcleo basal de Meynert', 'Sustancia negra pars compacta', 'Núcleos del rafe'],
    correctIndex: 3,
    justification:
      'Los núcleos del rafe, dispuestos a lo largo de la línea media del mesencéfalo, puente y bulbo, sintetizan y proyectan serotonina de forma difusa por encéfalo y médula.',
    distractorNotes:
      'El locus coeruleus produce noradrenalina; el núcleo basal de Meynert produce acetilcolina; la sustancia negra pars compacta produce dopamina.',
    refId: 'nbk-539894',
  },
  {
    id: 'q-mc-12',
    format: 'multiple_choice',
    topic: 'Neuroquímica',
    level: 2,
    difficulty: 'intermedia',
    competency: 'Farmacología molecular',
    prompt: 'Entre los receptores de serotonina, ¿cuál es la única familia de tipo ionotrópico (canal iónico activado por ligando)?',
    options: ['5-HT3', '5-HT1A', '5-HT2A', '5-HT4'],
    correctIndex: 0,
    justification:
      'El receptor 5-HT3 es un canal catiónico pentamérico (superfamilia Cys-loop) permeado por Na+/K+/Ca2+; las demás familias (5-HT1, 2, 4, 5, 6 y 7) son receptores acoplados a proteínas G.',
    distractorNotes:
      '5-HT1A se acopla a Gi/o; 5-HT2A a Gq/11; 5-HT4 a Gs. El bloqueo de 5-HT3 (p. ej., ondansetrón) es una diana antiemética.',
    refId: 'nbk-539894',
  },
  {
    id: 'q-mc-13',
    format: 'multiple_choice',
    topic: 'Plasticidad sináptica',
    level: 2,
    difficulty: 'intermedia',
    competency: 'Neurobiología del aprendizaje',
    prompt: 'Según la regla STDP clásica descrita por Bi y Poo (1998) en neuronas hipocampales, ¿qué ocurre cuando la neurona presináptica dispara 10 ms ANTES que la postsináptica?',
    options: [
      'Depresión a largo plazo (LTD)',
      'Potenciación a largo plazo (LTP)',
      'Inactivación irreversible de receptores AMPA',
      'Conversión de la sinapsis en inhibitoria',
    ],
    correctIndex: 1,
    justification:
      'En la ventana hebbiana de STDP, cuando Δt = t_post − t_pre es positivo (+5 a +20 ms, causal), la coincidencia del glutamato con el potencial de acción retropropagado abre NMDA y genera un pico elevado de Ca2+ que induce LTP.',
    distractorNotes:
      'La LTD se induce cuando el disparo postsináptico precede al presináptico (Δt negativo, ~ −20 a 0 ms).',
    refId: 'pmid-9852584',
  },
  {
    id: 'q-mc-14',
    format: 'multiple_choice',
    topic: 'Corteza cerebral',
    level: 3,
    difficulty: 'intermedia',
    competency: 'Neuroanatomía funcional',
    prompt: '¿Qué capa del isocórtex (neocórtex) recibe preferentemente las aferencias talámicas sensoriales específicas?',
    options: ['Capa I (molecular)', 'Capa III (piramidal externa)', 'Capa IV (granular interna)', 'Capa VI (multiforme)'],
    correctIndex: 2,
    justification:
      'La capa IV (granular interna) es la principal estación de entrada talamocortical feedforward y está especialmente engrosada en las cortezas sensoriales primarias (koniocórtex).',
    distractorNotes:
      'La capa III emite proyecciones asociativas y comisurales; la capa V proyecta a tronco/médula; la capa VI retorna al tálamo.',
    refId: 'nbk-537247',
  },
  {
    id: 'q-mc-15',
    format: 'multiple_choice',
    topic: 'Médula y vías',
    level: 3,
    difficulty: 'basica',
    competency: 'Neuroanatomía de vías',
    prompt: '¿En qué nivel anatómico decusan normalmente las fibras de segundo orden del sistema columna dorsal-lemnisco medial?',
    options: [
      'Comisura blanca anterior de la médula espinal',
      'Puente rostral',
      'Mesencéfalo dorsal',
      'Bulbo raquídeo caudal (fibras arqueadas internas)',
    ],
    correctIndex: 3,
    justification:
      'Tras hacer sinapsis en los núcleos grácil y cuneiforme del bulbo caudal, los axones de segundo orden cruzan la línea media como fibras arqueadas internas para ascender en el lemnisco medial contralateral.',
    distractorNotes:
      'La comisura blanca anterior medular es el sitio de decusación del tracto espinotalámico (dolor y temperatura), no de la columna dorsal.',
    refId: 'nbk-544267',
  },
  {
    id: 'q-mc-16',
    format: 'multiple_choice',
    topic: 'Control motor',
    level: 3,
    difficulty: 'intermedia',
    competency: 'Circuitos subcorticales',
    prompt: '¿Cuál es el efecto neto de la dopamina nigroestriatal sobre la vía directa (D1) y la vía indirecta (D2) de los ganglios basales?',
    options: [
      'Activa la vía directa e inhibe la vía indirecta (facilita el movimiento)',
      'Inhibe la vía directa y activa la vía indirecta (frena el movimiento)',
      'Inhibe ambas vías por igual',
      'Activa exclusivamente el núcleo subtalámico',
    ],
    correctIndex: 0,
    justification:
      'Los receptores D1 (Gs) estimulan la vía directa facilitadora y los receptores D2 (Gi) inhiben la vía indirecta frenadora; ambos efectos convergen para desinhibir el tálamo y facilitar el inicio motor.',
    distractorNotes:
      'En la enfermedad de Parkinson, la falta de dopamina revierte este balance: disminuye la vía directa y se desinhibe la indirecta, causando bradicinesia.',
    refId: 'nbk-470193',
  },
  {
    id: 'q-mc-17',
    format: 'multiple_choice',
    topic: 'Pares craneales',
    level: 3,
    difficulty: 'basica',
    competency: 'Neuroanatomía craneal',
    prompt: '¿Cuál es el único par craneal que emerge por la cara dorsal del tronco encefálico?',
    options: ['Oculomotor (III)', 'Troclear (IV)', 'Abducens (VI)', 'Hipogloso (XII)'],
    correctIndex: 1,
    justification:
      'El nervio troclear (IV) emerge por la cara posterior (dorsal) del mesencéfalo, inmediatamente caudal a los colículos inferiores, se decusa completamente en el velo medular superior y rodea el pedúnculo cerebral hacia el músculo oblicuo superior.',
    distractorNotes:
      'Los pares III, VI y XII emergen todos por la superficie ventral del mesencéfalo, surco bulbopontino y surco preolivar bulbar, respectivamente.',
    refId: 'nbk-470353',
  },
  {
    id: 'q-mc-18',
    format: 'multiple_choice',
    topic: 'Sistema nervioso autónomo',
    level: 3,
    difficulty: 'intermedia',
    competency: 'Fisiología autonómica',
    prompt: '¿Qué neurotransmisor liberan las neuronas posganglionares simpáticas que inervan las glándulas sudoríparas ecrinas?',
    options: [
      'Noradrenalina (receptores α1)',
      'Adrenalina (receptores β2)',
      'Acetilcolina (receptores muscarínicos M3)',
      'Dopamina (receptores D1)',
    ],
    correctIndex: 2,
    justification:
      'Aunque anatómicamente pertenecen a la división simpática, las fibras posganglionares destinadas a las glándulas sudoríparas ecrinas son una excepción colinérgica y actúan sobre receptores muscarínicos M3.',
    distractorNotes:
      'El resto de las fibras posganglionares simpáticas suelen liberar noradrenalina; por ello los fármacos anticolinérgicos (atropina) causan piel seca y caliente (anhidrosis).',
    refId: 'openstax-15-1',
  },
  {
    id: 'q-mc-19',
    format: 'multiple_choice',
    topic: 'Vascularización',
    level: 4,
    difficulty: 'intermedia',
    competency: 'Anatomía vascular',
    prompt: '¿Qué vaso cerebral irriga el lobulillo paracentral y la cara medial de los lóbulos frontal y parietal?',
    options: [
      'Arteria cerebral media (ACM)',
      'Arteria cerebral posterior (ACP)',
      'Arteria cerebelosa posteroinferior (PICA)',
      'Arteria cerebral anterior (ACA)',
    ],
    correctIndex: 3,
    justification:
      'La arteria cerebral anterior discurre sobre el cuerpo calloso irrigando la superficie medial frontal y parietal, donde reside la representación motora y sensitiva del miembro inferior.',
    distractorNotes:
      'La ACM irriga la convexidad lateral (cara y brazo); la ACP irriga el lóbulo occipital; la PICA irriga el bulbo lateral y cerebelo inferior.',
    refId: 'nbk-534861',
  },
  {
    id: 'q-mc-20',
    format: 'multiple_choice',
    topic: 'Sueño y ritmos',
    level: 4,
    difficulty: 'basica',
    competency: 'Fisiología del sueño',
    prompt: '¿En qué fase del sueño NREM son hallazgos electroencefalográficos definitorios los husos del sueño y los complejos K?',
    options: ['N2', 'N1', 'N3', 'REM'],
    correctIndex: 0,
    justification:
      'La fase N2 (~45–55 % del sueño nocturno adulto) se define por la aparición de husos del sueño (11–16 Hz) y complejos K sobre un trazado de fondo theta.',
    distractorNotes:
      'N1 muestra atenuación alfa y ondas agudas del vértex; N3 se define por ≥20 % de ondas lentas delta; REM muestra EEG desincronizado y atonía muscular.',
    refId: 'nbk-526132',
  },
  {
    id: 'q-mc-21',
    format: 'multiple_choice',
    topic: 'Sueño y ritmos',
    level: 4,
    difficulty: 'intermedia',
    competency: 'Cronobiología',
    prompt: 'En el modelo de dos procesos de Borbély (1982), ¿qué estructura encefálica gobierna el proceso C (circadiano)?',
    options: [
      'Área preóptica ventrolateral (VLPO)',
      'Núcleo supraquiasmático (NSQ)',
      'Cuerpo mamilar medial',
      'Núcleo accumbens',
    ],
    correctIndex: 1,
    justification:
      'El núcleo supraquiasmático del hipotálamo anterior es el marcapasos circadiano central, sincronizado por la luz ambiental a través del tracto retinohipotalámico.',
    distractorNotes:
      'El VLPO promueve el inicio del sueño NREM (interactuando con la presión homeostática S); los cuerpos mamilares participan en memoria y el accumbens en motivación.',
    refId: 'pmid-7185792',
  },
  {
    id: 'q-mc-22',
    format: 'multiple_choice',
    topic: 'Memoria y cognición',
    level: 4,
    difficulty: 'intermedia',
    competency: 'Neurociencia cognitiva',
    prompt: 'En el modelo de triple red, ¿qué dos estructuras corticales anclan la red de saliencia (SN)?',
    options: [
      'Hipocampo y corteza visual primaria',
      'Giro precentral y cerebelo lateral',
      'Ínsula anterior y corteza cingulada anterior dorsal',
      'Precúneo y corteza prefrontal ventromedial',
    ],
    correctIndex: 2,
    justification:
      'La ínsula anterior y la corteza cingulada anterior dorsal integran la red de saliencia, encargada de detectar estímulos relevantes y conmutar entre la red por defecto y la red ejecutiva central.',
    distractorNotes:
      'Precúneo/corteza cingulada posterior y corteza prefrontal medial son los nodos centrales de la red por defecto (DMN).',
    refId: 'nbk-538496',
  },
  {
    id: 'q-mc-23',
    format: 'multiple_choice',
    topic: 'Epilepsia',
    level: 5,
    difficulty: 'avanzada',
    competency: 'Clasificación clínica',
    prompt: 'Según la clasificación actualizada de crisis epilépticas de la ILAE 2025, ¿cuáles son las cuatro clases principales de crisis?',
    options: [
      'Simple, compleja, motora y no motora',
      'Gran mal, pequeño mal, parcial y jacksoniana',
      'Provocada, no provocada, febril y refleja',
      'Focal, generalizada, desconocida y no clasificada',
    ],
    correctIndex: 3,
    justification:
      'La actualización ILAE 2025 establece cuatro clases principales (focal, generalizada, desconocida si es focal o generalizada, y no clasificada) que abarcan 21 tipos de crisis.',
    distractorNotes:
      '«Simple/compleja» y «gran mal/pequeño mal» son terminologías históricas abandonadas; «provocada/no provocada» refiere a la circunstancia desencadenante, no a la clase de crisis ILAE.',
    refId: 'ilae-2025',
  },
  {
    id: 'q-mc-24',
    format: 'multiple_choice',
    topic: 'Neurodegeneración',
    level: 5,
    difficulty: 'intermedia',
    competency: 'Neuropatología',
    prompt: '¿Qué hallazgo neuropatológico caracteriza a los cuerpos de Lewy en la enfermedad de Parkinson?',
    options: [
      'Agregados intracitoplasmáticos de α-sinucleína',
      'Placas extracelulares de β-amiloide',
      'Inclusiones intranucleares de huntingtina con poliglutamina',
      'Depósitos de proteína priónica PrPSc',
    ],
    correctIndex: 0,
    justification:
      'La enfermedad de Parkinson es una α-sinucleinopatía caracterizada por pérdida dopaminérgica en la sustancia negra pars compacta e inclusiones neuronales de α-sinucleína (cuerpos de Lewy).',
    distractorNotes:
      'β-amiloide corresponde a la enfermedad de Alzheimer (junto a ovillos de tau); huntingtina a la enfermedad de Huntington; PrPSc a encefalopatías espongiformes.',
    refId: 'nbk-470193',
  },

  // =========================================================================
  // VERDADERO / FALSO (12)
  // =========================================================================
  {
    id: 'q-tf-01',
    format: 'true_false',
    topic: 'Histología neural',
    level: 1,
    difficulty: 'basica',
    competency: 'Revisión de conceptos',
    prompt: 'El nervio óptico (II par craneal) está mielinizado por células de Schwann, al igual que el nervio mediano.',
    options: ['Verdadero', 'Falso'],
    correctIndex: 1,
    justification:
      'Falso. Embriológicamente el nervio óptico es una evaginación del diencéfalo (un tracto del SNC) y está mielinizado por oligodendrocitos, rodeado por las tres meninges y LCR.',
    distractorNotes:
      'Por esta razón la neuritis óptica se asocia a enfermedades desmielinizantes del SNC (como la esclerosis múltiple) y el aumento de la PIC produce papiledema.',
    refId: 'nbk-470353',
  },
  {
    id: 'q-tf-02',
    format: 'true_false',
    topic: 'Potencial de reposo',
    level: 1,
    difficulty: 'intermedia',
    competency: 'Biofísica neuronal',
    prompt: 'La bomba Na+/K+-ATPasa exporta 3 iones Na+ e importa 2 iones K+ por cada molécula de ATP hidrolizada.',
    options: ['Verdadero', 'Falso'],
    correctIndex: 0,
    justification:
      'Verdadero. Esta estequiometría 3:2 hace que la bomba sea ligeramente electrogénica (exporta una carga positiva neta por ciclo) y sostenga los gradientes químicos a largo plazo.',
    distractorNotes:
      'Aunque es electrogénica, su contribución directa al potencial de reposo es solo de unos pocos milivoltios; el valor de −70 mV depende sobre todo de la permeabilidad basal al K+.',
    refId: 'openstax-12-3',
  },
  {
    id: 'q-tf-03',
    format: 'true_false',
    topic: 'Conducción axonal',
    level: 2,
    difficulty: 'basica',
    competency: 'Biofísica neuronal',
    prompt: 'La vaina de mielina acelera la conducción porque aumenta la capacitancia eléctrica y reduce la resistencia de la membrana internodal.',
    options: ['Verdadero', 'Falso'],
    correctIndex: 1,
    justification:
      'Falso. Ocurre exactamente lo contrario: la mielina disminuye drásticamente la capacitancia (cm) al engrosar el aislante y aumenta la resistencia de membrana (rm), elevando la constante de espacio λ.',
    distractorNotes:
      'Aumentar cm obligaría a mover más carga para cambiar el voltaje, lo cual enlentecería (no aceleraría) la propagación.',
    refId: 'nbk-546639',
  },
  {
    id: 'q-tf-04',
    format: 'true_false',
    topic: 'Neuroquímica',
    level: 2,
    difficulty: 'intermedia',
    competency: 'Farmacología sináptica',
    prompt: 'El receptor NMDA requiere simultáneamente la unión de glutamato (más coagonista) y despolarización postsináptica para expulsar el Mg2+ de su poro.',
    options: ['Verdadero', 'Falso'],
    correctIndex: 0,
    justification:
      'Verdadero. Esta doble dependencia convierte al receptor NMDA en un detector de coincidencia molecular esencial para la inducción de LTP y STDP.',
    distractorNotes:
      'A potencial de reposo (−70 mV), aunque el glutamato esté unido, el ion Mg2+ extracelular bloquea el canal.',
    refId: 'nbk-539894',
  },
  {
    id: 'q-tf-05',
    format: 'true_false',
    topic: 'Control motor',
    level: 3,
    difficulty: 'basica',
    competency: 'Localización neurológica',
    prompt: 'Una lesión aislada en el hemisferio cerebeloso derecho produce ataxia y dismetría en las extremidades izquierdas.',
    options: ['Verdadero', 'Falso'],
    correctIndex: 1,
    justification:
      'Falso. Las lesiones hemisféricas cerebelosas causan signos ipsilaterales (en el lado derecho en este caso) debido a una doble decusación de sus vías eferentes y corticoespinales.',
    distractorNotes:
      'La vía dentatorrubrotalámica cruza al tálamo/corteza izquierdos, y el tracto corticoespinal izquierdo vuelve a cruzar en las pirámides hacia el lado derecho.',
    refId: 'nbk-538496',
  },
  {
    id: 'q-tf-06',
    format: 'true_false',
    topic: 'Pares craneales',
    level: 3,
    difficulty: 'intermedia',
    competency: 'Semiología',
    prompt: 'En una parálisis facial central (lesión de neurona motora superior derecha), el paciente conserva la capacidad de arrugar ambos lados de la frente.',
    options: ['Verdadero', 'Falso'],
    correctIndex: 0,
    justification:
      'Verdadero. La porción dorsal del núcleo motor del VII (que inerva el tercio facial superior) recibe inervación corticobulbar bilateral, por lo que una lesión supranuclear unilateral paraliza solo el cuadrante inferior contralateral.',
    distractorNotes:
      'En una parálisis facial periférica (p. ej., parálisis de Bell) se afecta el propio nervio/núcleo y se paraliza toda la hemicara ipsilateral, incluida la frente.',
    refId: 'nbk-585066',
  },
  {
    id: 'q-tf-07',
    format: 'true_false',
    topic: 'Vascularización',
    level: 4,
    difficulty: 'intermedia',
    competency: 'Fisiología de barreras',
    prompt: 'El área postrema carece de barrera hematoencefálica típica para poder detectar toxinas eméticas circulantes en la sangre.',
    options: ['Verdadero', 'Falso'],
    correctIndex: 0,
    justification:
      'Verdadero. El área postrema (piso del cuarto ventrículo) es uno de los órganos circunventriculares provistos de capilares fenestrados, actuando como zona gatillo quimiorreceptora del vómito.',
    distractorNotes:
      'Otros órganos circunventriculares son la eminencia media, el órgano subfornical, la neurohipófisis y la glándula pineal.',
    refId: 'openstax-13-3',
  },
  {
    id: 'q-tf-08',
    format: 'true_false',
    topic: 'EEG',
    level: 4,
    difficulty: 'intermedia',
    competency: 'Electrofisiología clínica',
    prompt: 'La señal del electroencefalograma (EEG) de superficie refleja principalmente la sumación directa de potenciales de acción axonales de la sustancia blanca.',
    options: ['Verdadero', 'Falso'],
    correctIndex: 1,
    justification:
      'Falso. El EEG refleja principalmente la sumación de potenciales postsinápticos (PEPS y PIPS) en las dendritas apicales de neuronas piramidales corticales orientadas en paralelo.',
    distractorNotes:
      'Los potenciales de acción son demasiado rápidos (~1 ms) para sumarse eficazmente y se atenúan drásticamente antes de alcanzar el cuero cabelludo.',
    refId: 'nbk-563295',
  },
  {
    id: 'q-tf-09',
    format: 'true_false',
    topic: 'Sueño',
    level: 4,
    difficulty: 'basica',
    competency: 'Fisiología del sueño',
    prompt: 'Durante el sueño REM fisiológico existe atonía de la mayoría de los músculos esqueléticos, preservándose el diafragma y los músculos extraoculares.',
    options: ['Verdadero', 'Falso'],
    correctIndex: 0,
    justification:
      'Verdadero. Los circuitos REM-on pontinos activan interneuronas inhibitorias glicinérgicas/GABAérgicas espinales que paralizan la musculatura postural para evitar que se actúen los sueños, sin detener la respiración diafragmática.',
    distractorNotes:
      'La pérdida de esta atonía caracteriza al trastorno de conducta del sueño REM (TCSR).',
    refId: 'ninds-sleep',
  },
  {
    id: 'q-tf-10',
    format: 'true_false',
    topic: 'Exploración neurológica',
    level: 5,
    difficulty: 'basica',
    competency: 'Semiología clínica',
    prompt: 'Un signo de Romberg positivo (caída al cerrar los ojos) es la prueba específica de elección para diagnosticar ataxia cerebelosa.',
    options: ['Verdadero', 'Falso'],
    correctIndex: 1,
    justification:
      'Falso. El signo de Romberg evalúa la propiocepción (cordones posteriores/nervios periféricos) y la función vestibular; en la ataxia cerebelosa pura el paciente ya es inestable con los ojos abiertos.',
    distractorNotes:
      'Para la función cerebelosa se utilizan pruebas como dedo-nariz, talón-rodilla, movimientos alternantes rápidos y marcha en tándem.',
    refId: 'nbk-544267',
  },
  {
    id: 'q-tf-11',
    format: 'true_false',
    topic: 'Ictus',
    level: 5,
    difficulty: 'intermedia',
    competency: 'Decisiones diagnósticas',
    prompt: 'Una TC craneal sin contraste completamente normal en la primera hora tras el inicio súbito de hemiparesia descarta un ictus isquémico agudo.',
    options: ['Verdadero', 'Falso'],
    correctIndex: 1,
    justification:
      'Falso. En las primeras horas el ictus isquémico suele ser isodenso (invisible) en la TC sin contraste; el objetivo primordial de la TC urgente es descartar hemorragia intracraneal.',
    distractorNotes:
      'Para detectar isquemia hiperaguda por imagen se requiere RM con secuencia de difusión (DWI/ADC), aunque nunca debe retrasar una trombólisis indicada.',
    refId: 'nbk-499997',
  },
  {
    id: 'q-tf-12',
    format: 'true_false',
    topic: 'Neurodegeneración',
    level: 5,
    difficulty: 'basica',
    competency: 'Criterios clínicos',
    prompt: 'La esclerosis lateral amiotrófica (ELA) se caracteriza por la degeneración combinada de neuronas motoras superiores e inferiores.',
    options: ['Verdadero', 'Falso'],
    correctIndex: 0,
    justification:
      'Verdadero. La ELA combina signos de NMS (hiperreflexia, espasticidad, Babinski) y de NMI (debilidad, atrofia, fasciculaciones), preservando de forma típica la sensibilidad y los esfínteres en fases iniciales.',
    distractorNotes:
      'La coexistencia de hiperreflexia y fasciculaciones en una misma extremidad es un hallazgo clínico altamente sugestivo de ELA.',
    refId: 'nbk-556151',
  },

  // =========================================================================
  // SELECCIÓN MÚLTIPLE CON VARIAS RESPUESTAS (8)
  // =========================================================================
  {
    id: 'q-ms-01',
    format: 'multi_select',
    topic: 'Pares craneales',
    level: 3,
    difficulty: 'basica',
    competency: 'Anatomía autonómica',
    prompt: 'Seleccione los CUATRO pares craneales que transportan fibras eferentes parasimpáticas preganglionares:',
    options: ['Oculomotor (III)', 'Trigémino (V)', 'Facial (VII)', 'Glosofaríngeo (IX)', 'Vago (X)'],
    correctIndices: [0, 2, 3, 4],
    justification:
      'Los únicos cuatro pares craneales con núcleos parasimpáticos (porción craneal del SNA) son III (Edinger-Westphal), VII (salivatorio superior/lagrimal), IX (salivatorio inferior) y X (núcleo dorsal motor del vago).',
    distractorNotes:
      'El trigémino (V) no origina fibras parasimpáticas propias, aunque sus ramas periféricas sirven como «autostop» para que viajen fibras procedentes de VII y IX.',
    refId: 'openstax-15-1',
  },
  {
    id: 'q-ms-02',
    format: 'multi_select',
    topic: 'Control motor',
    level: 3,
    difficulty: 'basica',
    competency: 'Semiología motora',
    prompt: 'Seleccione los hallazgos clásicos de una lesión de neurona motora inferior (NMI):',
    options: [
      'Fasciculaciones musculares',
      'Signo de Babinski',
      'Atrofia muscular marcada',
      'Espasticidad en navaja',
      'Hiporreflexia o arreflexia',
    ],
    correctIndices: [0, 2, 4],
    justification:
      'La denervación muscular por lesión del asta anterior o del axón motor periférico produce flacidez, hiporreflexia/arreflexia, atrofia precoz y fasciculaciones.',
    distractorNotes:
      'El signo de Babinski y la espasticidad son signos característicos de lesión de la neurona motora superior (vía corticoespinal).',
    refId: 'nbk-544267',
  },
  {
    id: 'q-ms-03',
    format: 'multi_select',
    topic: 'Médula y vías',
    level: 3,
    difficulty: 'intermedia',
    competency: 'Fisiología sensorial',
    prompt: '¿Qué modalidades sensitivas ascienden por la vía columna dorsal-lemnisco medial?',
    options: [
      'Propiocepción consciente',
      'Dolor punzante agudo',
      'Sensibilidad vibratoria (palestesia)',
      'Temperatura',
      'Tacto fino discriminativo',
    ],
    correctIndices: [0, 2, 4],
    justification:
      'Los cordones posteriores (fascículos grácil y cuneiforme) conducen propiocepción consciente, vibración y tacto discriminativo (discriminación de dos puntos) por fibras mielinizadas gruesas Aβ.',
    distractorNotes:
      'Dolor y temperatura viajan por el sistema anterolateral (tracto espinotalámico) mediante fibras Aδ y C.',
    refId: 'nbk-544267',
  },
  {
    id: 'q-ms-04',
    format: 'multi_select',
    topic: 'Neuroquímica',
    level: 2,
    difficulty: 'intermedia',
    competency: 'Sistemas de neurotransmisores',
    prompt: '¿Cuáles de los siguientes neurotransmisores son clasificados como catecolaminas derivadas de la tirosina?',
    options: ['Dopamina', 'Serotonina', 'Noradrenalina', 'Adrenalina', 'Histamina'],
    correctIndices: [0, 2, 3],
    justification:
      'La ruta sintética parte de L-tirosina → L-DOPA → dopamina → noradrenalina → adrenalina; las tres últimas poseen anillo catecol.',
    distractorNotes:
      'La serotonina es una indolamina derivada del triptófano; la histamina es una imidazolamina derivada de la histidina.',
    refId: 'nbk-539894',
  },
  {
    id: 'q-ms-05',
    format: 'multi_select',
    topic: 'Vascularización',
    level: 4,
    difficulty: 'intermedia',
    competency: 'Anatomía vascular',
    prompt: '¿Qué estructuras participan directamente en la constitución de la barrera hematoencefálica (unidad neurovascular)?',
    options: [
      'Células endoteliales no fenestradas con uniones estrechas',
      'Oligodendrocitos interfasciculares',
      'Pericitos en la lámina basal',
      'Pies terminales perivasculares de astrocitos',
    ],
    correctIndices: [0, 2, 3],
    justification:
      'La BHE está conformada por el endotelio capilar sellado por uniones estrechas (claudina-5, ocludina), la membrana basal, los pericitos (estabilidad y regulación) y los pies astrocitarios (inducción y mantenimiento).',
    distractorNotes:
      'Los oligodendrocitos mielinizan axones del SNC pero no forman parte de la pared capilar de la BHE.',
    refId: 'openstax-13-3',
  },
  {
    id: 'q-ms-06',
    format: 'multi_select',
    topic: 'Memoria y cognición',
    level: 4,
    difficulty: 'intermedia',
    competency: 'Neurociencia cognitiva',
    prompt: '¿Cuáles de los siguientes tipos de memoria pertenecen al sistema de memoria NO declarativa (implícita)?',
    options: [
      'Memoria procedimental (habilidades motoras)',
      'Memoria episódica autobiográfica',
      'Primado perceptivo (priming)',
      'Condicionamiento clásico simple',
      'Memoria semántica de hechos generales',
    ],
    correctIndices: [0, 2, 3],
    justification:
      'La memoria no declarativa se expresa en la conducta sin recuperación consciente e incluye habilidades procedimentales (estriado/cerebelo), primado (neocórtex), condicionamiento (amígdala/cerebelo) y aprendizaje no asociativo.',
    distractorNotes:
      'Las memorias episódica y semántica conforman la memoria declarativa (explícita), dependiente del lóbulo temporal medial.',
    refId: 'nbk-538496',
  },
  {
    id: 'q-ms-07',
    format: 'multi_select',
    topic: 'Meningitis y LCR',
    level: 5,
    difficulty: 'intermedia',
    competency: 'Interpretación de laboratorio',
    prompt: '¿Qué hallazgos en el análisis del LCR son característicos de una meningitis bacteriana aguda no tratada?',
    options: [
      'Pleocitosis con predominio de neutrófilos',
      'Glucosa en LCR marcadamente disminuida (hipoglucorraquia)',
      'Proteínas elevadas (hiperproteinorraquia)',
      'Glucosa normal y predominio linfocitario puro',
    ],
    correctIndices: [0, 1, 2],
    justification:
      'La meningitis bacteriana típica presenta pleocitosis intensa polimorfonuclear (>1000 células/µL), hipoglucorraquia (<40 mg/dL o razón LCR/suero <0,4), hiperproteinorraquia (>100 mg/dL) y presión de apertura elevada.',
    distractorNotes:
      'La glucosa normal con predominio linfocitario y proteínas normales o levemente altas sugiere típicamente meningitis viral.',
    refId: 'nbk-459360',
  },
  {
    id: 'q-ms-08',
    format: 'multi_select',
    topic: 'Neurodegeneración',
    level: 5,
    difficulty: 'intermedia',
    competency: 'Criterios diagnósticos',
    prompt: '¿Cuáles son las características cardinales motoras de la enfermedad de Parkinson?',
    options: [
      'Bradicinesia',
      'Rigidez (p. ej., en rueda dentada)',
      'Temblor de reposo asimétrico',
      'Fasciculaciones difusas',
      'Inestabilidad postural (fases más avanzadas)',
    ],
    correctIndices: [0, 1, 2, 4],
    justification:
      'La bradicinesia es el rasgo obligatorio, acompañada de rigidez y/o temblor de reposo (4–6 Hz); la inestabilidad postural aparece característicamente conforme avanza la enfermedad.',
    distractorNotes:
      'Las fasciculaciones indican lesión de neurona motora inferior (p. ej., ELA) y no forman parte del parkinsonismo idiopático.',
    refId: 'nbk-470193',
  },

  // =========================================================================
  // ANATOMÍA 3D (6)
  // =========================================================================
  {
    id: 'q-a3d-01',
    format: 'anatomy_3d',
    topic: 'Atlas cortical',
    level: 3,
    difficulty: 'basica',
    competency: 'Identificación espacial 3D',
    atlasTarget: 'Precentral gyrus',
    prompt: 'Observe la estructura resaltada en el modelo 3D, ubicada inmediatamente anterior al surco central. ¿Qué función y área de Brodmann le corresponden?',
    options: [
      'Corteza motora primaria (BA 4)',
      'Corteza somatosensorial primaria (BA 3, 1, 2)',
      'Corteza auditiva primaria (BA 41, 42)',
      'Corteza visual primaria (BA 17)',
    ],
    correctIndex: 0,
    justification:
      'El giro precentral del lóbulo frontal aloja la corteza motora primaria (BA 4), rica en células piramidales gigantes de Betz en la capa V y organizada somatotópicamente.',
    distractorNotes:
      'La corteza somatosensorial primaria está en el giro postcentral (posterior al surco central); la auditiva en los giros de Heschl; la visual en el surco calcarino.',
    refId: 'nbk-537247',
  },
  {
    id: 'q-a3d-02',
    format: 'anatomy_3d',
    topic: 'Sustancia blanca',
    level: 1,
    difficulty: 'basica',
    competency: 'Identificación espacial 3D',
    atlasTarget: 'Corpus callosum',
    prompt: 'La gran lámina arqueada de fibras señalada en la línea media constituye la mayor comisura interhemisférica. ¿Cómo se denomina?',
    options: ['Cápsula interna', 'Cuerpo calloso', 'Fórnix', 'Fascículo arqueado'],
    correctIndex: 1,
    justification:
      'El cuerpo calloso (pico, rodilla, cuerpo y esplenio) contiene ~200 millones de axones mielinizados que integran información entre áreas homotópicas de ambos hemisferios.',
    distractorNotes:
      'La cápsula interna y el fórnix son predominantemente fibras de proyección/límbicas; el fascículo arqueado es un tracto de asociación intrahemisférico.',
    refId: 'openstax-13-2',
  },
  {
    id: 'q-a3d-03',
    format: 'anatomy_3d',
    topic: 'Sistema límbico',
    level: 4,
    difficulty: 'basica',
    competency: 'Identificación espacial 3D',
    atlasTarget: 'Hippocampus',
    prompt: '¿Cuál es la función primordial de la estructura resaltada en el lóbulo temporal medial (en forma de caballito de mar)?',
    options: [
      'Generación del ritmo respiratorio basal',
      'Modulación de reflejos pupilares fotomotores',
      'Consolidación de nuevas memorias declarativas y navegación espacial',
      'Secreción de melatonina en respuesta a la oscuridad',
    ],
    correctIndex: 2,
    justification:
      'El hipocampo es esencial para la codificación y consolidación de memorias episódicas/declarativas y contiene células de lugar que sostienen mapas cognitivos espaciales.',
    distractorNotes:
      'La respiración se genera en el bulbo/puente; el reflejo pupilar en el mesencéfalo; la melatonina se secreta en la glándula pineal.',
    refId: 'nbk-538496',
  },
  {
    id: 'q-a3d-04',
    format: 'anatomy_3d',
    topic: 'Ganglios basales',
    level: 3,
    difficulty: 'intermedia',
    competency: 'Identificación espacial 3D',
    atlasTarget: 'Substantia nigra',
    prompt: '¿Qué estructura mesencefálica ventral, señalada en el modelo 3D, degenera de forma característica en la enfermedad de Parkinson?',
    options: ['Núcleo rojo', 'Colículo superior', 'Núcleo dentado', 'Sustancia negra'],
    correctIndex: 3,
    justification:
      'La pérdida de neuronas dopaminérgicas pigmentadas con neuromelanina en la sustancia negra pars compacta (SNc) deprime la vía nigroestriatal hacia el estriado.',
    distractorNotes:
      'El núcleo rojo participa en vías rubroespinal y cerebelosa; el colículo superior en orientación visual; el núcleo dentado está en el cerebelo.',
    refId: 'nbk-470193',
  },
  {
    id: 'q-a3d-05',
    format: 'anatomy_3d',
    topic: 'Vascularización',
    level: 4,
    difficulty: 'intermedia',
    competency: 'Identificación espacial 3D',
    atlasTarget: 'Basilar artery',
    prompt: 'Identifique el tronco arterial impar resaltado sobre la cara ventral del puente, formado por la confluencia de las dos arterias vertebrales:',
    options: [
      'Arteria basilar',
      'Arteria carótida interna',
      'Arteria comunicante anterior',
      'Arteria cerebral media',
    ],
    correctIndex: 0,
    justification:
      'La arteria basilar asciende por el surco basilar del puente emitiendo ramas pontinas paramedianas/circunferenciales, AICA y ACS, y se bifurca en las dos arterias cerebrales posteriores.',
    distractorNotes:
      'Las arterias carótida interna, comunicante anterior y cerebral media pertenecen a la circulación anterior.',
    refId: 'nbk-534861',
  },
  {
    id: 'q-a3d-06',
    format: 'anatomy_3d',
    topic: 'Sistema visual',
    level: 3,
    difficulty: 'intermedia',
    competency: 'Identificación espacial 3D',
    atlasTarget: 'Calcarine sulcus',
    prompt: '¿Qué corteza sensorial primaria reviste los labios del surco resaltado en la cara medial del lóbulo occipital?',
    options: [
      'Corteza olfatoria primaria',
      'Corteza visual primaria (V1 / BA 17)',
      'Corteza gustativa primaria',
      'Corteza auditiva primaria',
    ],
    correctIndex: 1,
    justification:
      'La corteza visual primaria (corteza estriada, BA 17) bordea el surco calcarino: el labio superior (cuña) representa el campo visual inferior y el labio inferior (giro lingual) el campo visual superior.',
    distractorNotes:
      'La corteza olfatoria está en el uncus/piriforme; la gustativa en la ínsula anterior/opérculo frontal; la auditiva en el giro temporal superior.',
    refId: 'nbk-537247',
  },

  // =========================================================================
  // COMPLETAR ESPACIO (6)
  // =========================================================================
  {
    id: 'q-fb-01',
    format: 'fill_blank',
    topic: 'Conducción axonal',
    level: 2,
    difficulty: 'basica',
    competency: 'Terminología precisa',
    prompt: 'Complete la frase: En un axón mielinizado, el potencial de acción se regenera en interrupciones periódicas de la vaina llamadas nódulos de ________.',
    correctText: ['Ranvier', 'ranvier'],
    justification:
      'Los nódulos de Ranvier concentran altísimas densidades de canales Nav1.6 (anclados por anquirina-G), permitiendo la regeneración activa del potencial de acción durante la conducción saltatoria.',
    distractorNotes:
      'No confundir con los discos intercalares cardíacos ni con los corpúsculos de Nissl (retículo endoplasmático rugoso del soma).',
    refId: 'openstax-12-3',
  },
  {
    id: 'q-fb-02',
    format: 'fill_blank',
    topic: 'Meninges y LCR',
    level: 1,
    difficulty: 'basica',
    competency: 'Terminología precisa',
    prompt: 'Complete la frase: La mayor parte del líquido cefalorraquídeo se secreta activamente en los ventrículos cerebrales por una estructura vascularizada llamada plexo ________.',
    correctText: ['coroideo', 'coroideos', 'Coroideo'],
    justification:
      'Los plexos coroideos (ubicados en los ventrículos laterales, tercero y cuarto) producen aproximadamente 500 mL de LCR al día mediante transporte activo ependimario.',
    distractorNotes:
      'Las granulaciones aracnoideas realizan la función opuesta (reabsorción hacia los senos venosos durales), no la secreción.',
    refId: 'openstax-13-3',
  },
  {
    id: 'q-fb-03',
    format: 'fill_blank',
    topic: 'Neuroquímica',
    level: 2,
    difficulty: 'basica',
    competency: 'Terminología precisa',
    prompt: 'Complete la frase: El principal neurotransmisor excitatorio rápido del sistema nervioso central es el ________.',
    correctText: ['glutamato', 'Glutamato', 'acido glutamico', 'ácido glutámico', 'L-glutamato'],
    justification:
      'El glutamato media la gran mayoría de las sinapsis excitatorias rápidas del SNC mediante receptores ionotrópicos AMPA, kainato y NMDA, además de metabotrópicos mGluR.',
    distractorNotes:
      'El GABA y la glicina son los principales neurotransmisores inhibitorios; la dopamina y la serotonina son neuromoduladores.',
    refId: 'nbk-539894',
  },
  {
    id: 'q-fb-04',
    format: 'fill_blank',
    topic: 'Neuroquímica',
    level: 2,
    difficulty: 'intermedia',
    competency: 'Terminología precisa',
    prompt: 'Complete la frase: En la unión neuromuscular, la enzima que hidroliza rápidamente la acetilcolina para finalizar la señal sináptica es la ________.',
    correctText: ['acetilcolinesterasa', 'Acetilcolinesterasa', 'AChE'],
    justification:
      'La acetilcolinesterasa (AChE) anclada en la lámina basal de la hendidura escinde la acetilcolina en acetato y colina en microsegundos.',
    distractorNotes:
      'La colina acetiltransferasa (ChAT) es la enzima que sintetiza acetilcolina en el terminal presináptico, no la que la degrada.',
    refId: 'nbk-539894',
  },
  {
    id: 'q-fb-05',
    format: 'fill_blank',
    topic: 'Control motor',
    level: 3,
    difficulty: 'intermedia',
    competency: 'Terminología precisa',
    prompt: 'Complete la frase: La única neurona de salida de la corteza cerebelosa (de naturaleza GABAérgica) hacia los núcleos profundos es la célula de ________.',
    correctText: ['Purkinje', 'purkinje'],
    justification:
      'Las células de Purkinje integran miles de entradas de fibras paralelas y una fibra trepadora, proyectando sus axones inhibitorios hacia los núcleos dentado, interpuesto y fastigio.',
    distractorNotes:
      'Las células granulares cerebelosas son excitatorias (glutamatérgicas) y sus axones forman las fibras paralelas dentro de la propia corteza.',
    refId: 'openstax-13-2',
  },
  {
    id: 'q-fb-06',
    format: 'fill_blank',
    topic: 'Sueño y cronobiología',
    level: 4,
    difficulty: 'intermedia',
    competency: 'Terminología precisa',
    prompt: 'Complete la frase: La pérdida selectiva de neuronas productoras de ________ (hipocretina) en el hipotálamo lateral es la causa de la narcolepsia tipo 1.',
    correctText: ['orexina', 'Orexina', 'hipocretina', 'Hipocretina', 'orexina A'],
    justification:
      'La orexina (hipocretina) estabiliza el interruptor de vigilia-sueño; su déficit produce somnolencia diurna irrefrenable, sueño fragmentado y cataplejía.',
    distractorNotes:
      'La melatonina es producida por la glándula pineal como señal de oscuridad, y la adenosina es un neuromodulador homeostático de la presión de sueño.',
    refId: 'ninds-sleep',
  },

  // =========================================================================
  // ORDENAMIENTO SECUENCIAL (6)
  // =========================================================================
  {
    id: 'q-ord-01',
    format: 'ordering',
    topic: 'Potencial de acción',
    level: 2,
    difficulty: 'basica',
    competency: 'Secuenciación fisiológica',
    prompt: 'Ordene cronológicamente los eventos principales de un potencial de acción neuronal:',
    correctOrder: [
      'Potencial de reposo (~ −70 mV) con predominio de conductancia de fuga de K+',
      'Despolarización rápida por apertura de canales Nav al superar el umbral',
      'Inactivación de Nav y apertura retardada de canales Kv (pico ~ +35 mV)',
      'Repolarización por salida neta de K+',
      'Poshiperpolarización transitoria antes de retornar al reposo',
    ],
    justification:
      'La cinética diferencial de las compuertas m (rápida), h (inactivación) y n (activación retardada de K+) impone esta secuencia estricta y unidireccional.',
    distractorNotes:
      'Un error típico es colocar la apertura de Kv antes del pico como causa de la despolarización o invertir la poshiperpolarización con la repolarización.',
    refId: 'nbk-546639',
  },
  {
    id: 'q-ord-02',
    format: 'ordering',
    topic: 'Transmisión sináptica',
    level: 2,
    difficulty: 'basica',
    competency: 'Secuenciación fisiológica',
    prompt: 'Ordene los pasos de la transmisión sináptica química en la zona activa:',
    correctOrder: [
      'Llegada del potencial de acción al botón presináptico',
      'Apertura de canales de Ca2+ dependientes de voltaje y entrada de Ca2+',
      'Unión de Ca2+ a sinaptotagmina y fusión vesicular mediada por SNARE',
      'Difusión del neurotransmisor y unión a receptores postsinápticos',
      'Generación de PEPS o PIPS y terminación por recaptación o degradación',
    ],
    justification:
      'El acoplamiento excitación-secreción depende estrictamente de la entrada presináptica de Ca2+ previa a la exocitosis mediada por SNARE.',
    distractorNotes:
      'No confundir el orden entre la entrada de Ca2+ y la fusión vesicular: sin Ca2+ el complejo SNARE permanece detenido en estado cebado.',
    refId: 'openstax-12-3',
  },
  {
    id: 'q-ord-03',
    format: 'ordering',
    topic: 'Meninges y LCR',
    level: 1,
    difficulty: 'basica',
    competency: 'Secuenciación anatómica',
    prompt: 'Ordene el recorrido fisiológico del líquido cefalorraquídeo desde su formación en los hemisferios hasta su drenaje venoso:',
    correctOrder: [
      'Ventrículos laterales (plexos coroideos)',
      'Agujeros interventriculares de Monro y tercer ventrículo',
      'Acueducto cerebral (de Silvio)',
      'Cuarto ventrículo y agujeros de Luschka y Magendie',
      'Espacio subaracnoideo y granulaciones aracnoideas hacia el seno sagital superior',
    ],
    justification:
      'El LCR circula en dirección rostrocaudal a través del sistema ventricular antes de salir a las cisternas y rodear el encéfalo y la médula.',
    distractorNotes:
      'Intercambiar los agujeros de Monro con los de Luschka/Magendie es el fallo más habitual.',
    refId: 'openstax-13-3',
  },
  {
    id: 'q-ord-04',
    format: 'ordering',
    topic: 'Sistema visual',
    level: 3,
    difficulty: 'intermedia',
    competency: 'Secuenciación de vías',
    prompt: 'Ordene las estructuras de la vía visual consciente desde la retina hasta la corteza primaria:',
    correctOrder: [
      'Nervio óptico (axones de células ganglionares retinianas)',
      'Quiasma óptico (decusación de fibras nasales)',
      'Tracto óptico',
      'Cuerpo geniculado lateral del tálamo',
      'Radiaciones ópticas y corteza visual primaria (V1)',
    ],
    justification:
      'En el quiasma óptico solo cruzan las fibras de las hemirretinas nasales (campo visual temporal); tras el relevo en el CGL talámico, las radiaciones ópticas llegan a V1.',
    distractorNotes:
      'No confundir el cuerpo geniculado lateral (visual) con el medial (auditivo), ni invertir tracto óptico con nervio óptico.',
    refId: 'nbk-470353',
  },
  {
    id: 'q-ord-05',
    format: 'ordering',
    topic: 'Vía corticoespinal',
    level: 3,
    difficulty: 'intermedia',
    competency: 'Secuenciación de vías',
    prompt: 'Ordene en sentido descendente el trayecto del tracto corticoespinal lateral:',
    correctOrder: [
      'Corteza motora (capa V) y corona radiada',
      'Brazo posterior de la cápsula interna',
      'Pie del pedúnculo cerebral (mesencéfalo) y base pontina',
      'Pirámide bulbar y decusación piramidal',
      'Cordón lateral medular y sinapsis en el asta anterior',
    ],
    justification:
      '~85–90 % de las fibras corticoespinales cruzan en la unión bulbomedular (decusación de las pirámides) para controlar la musculatura distal contralateral.',
    distractorNotes:
      'Las fibras corticobulbares pasan por la rodilla de la cápsula interna; las corticoespinales lo hacen por el brazo posterior.',
    refId: 'nbk-544267',
  },
  {
    id: 'q-ord-06',
    format: 'ordering',
    topic: 'Memoria',
    level: 4,
    difficulty: 'avanzada',
    competency: 'Secuenciación de circuitos',
    prompt: 'Ordene las estaciones del circuito trisináptico clásico de la formación hipocampal:',
    correctOrder: [
      'Corteza entorrinal (origen de la vía perforante)',
      'Giro dentado (células granulares)',
      'Sector CA3 (vía de fibras musgosas)',
      'Sector CA1 (vía de colaterales de Schaffer)',
      'Subículo y retorno a la corteza entorrinal',
    ],
    justification:
      'Esta asa unidireccional acopla la separación de patrones en el giro dentado con el completado autoasociativo en CA3 y la comparación/salida en CA1.',
    distractorNotes:
      'Las fibras musgosas conectan giro dentado → CA3, mientras que las colaterales de Schaffer conectan CA3 → CA1 (no al revés).',
    refId: 'pmid-9852584',
  },

  // =========================================================================
  // EMPAREJAMIENTO (6)
  // =========================================================================
  {
    id: 'q-mat-01',
    format: 'matching',
    topic: 'Neuroquímica',
    level: 2,
    difficulty: 'basica',
    competency: 'Asociación anatómico-química',
    prompt: 'Empareje cada núcleo de origen con su neurotransmisor neuromodulador principal:',
    pairs: [
      { left: 'Sustancia negra pars compacta', right: 'Dopamina' },
      { left: 'Locus coeruleus', right: 'Noradrenalina' },
      { left: 'Núcleos del rafe', right: 'Serotonina' },
      { left: 'Núcleo basal de Meynert', right: 'Acetilcolina' },
    ],
    justification:
      'Estos cuatro núcleos representan los sistemas de proyección difusa clásicos que regulan movimiento, alerta, estado de ánimo, sueño y atención.',
    distractorNotes:
      'Recuerde que el área tegmental ventral (ATV) también produce dopamina, mientras el núcleo tuberomamilar hipotalámico produce histamina.',
    refId: 'nbk-539894',
  },
  {
    id: 'q-mat-02',
    format: 'matching',
    topic: 'Pares craneales',
    level: 3,
    difficulty: 'intermedia',
    competency: 'Anatomía craneal',
    prompt: 'Empareje cada par craneal o rama con el orificio de la base del cráneo que atraviesa:',
    pairs: [
      { left: 'Nervio olfatorio (I)', right: 'Lámina cribosa del etmoides' },
      { left: 'Nervio óptico (II)', right: 'Conducto óptico' },
      { left: 'Rama mandibular (V3)', right: 'Agujero oval' },
      { left: 'Nervio vago (X)', right: 'Agujero yugular' },
    ],
    justification:
      'La relación entre pares craneales y forámenes explica los síndromes de la base del cráneo (p. ej., síndrome del agujero yugular afectando IX, X y XI).',
    distractorNotes:
      'V1 pasa por la fisura orbitaria superior y V2 por el agujero redondo; el XII atraviesa su propio conducto del hipogloso.',
    refId: 'nbk-470353',
  },
  {
    id: 'q-mat-03',
    format: 'matching',
    topic: 'Vascularización',
    level: 4,
    difficulty: 'intermedia',
    competency: 'Correlación clínico-vascular',
    prompt: 'Empareje cada arteria cerebral con el déficit clínico más característico tras su oclusión:',
    pairs: [
      { left: 'Arteria cerebral anterior (ACA)', right: 'Debilidad e hipoestesia de pierna contralateral' },
      { left: 'Arteria cerebral media (ACM)', right: 'Hemiparesia faciobraquial contralateral y afasia/negligencia' },
      { left: 'Arteria cerebral posterior (ACP)', right: 'Hemianopsia homónima contralateral con respeto macular' },
      { left: 'Arteria cerebelosa posteroinferior (PICA)', right: 'Síndrome de Wallenberg (disfagia, Horner, ataxia ipsilateral)' },
    ],
    justification:
      'Cada arteria abastece un territorio funcional definido cuya isquemia produce síndromes reconocibles a la cabecera del paciente.',
    distractorNotes:
      'Recuerde que la ACM izquierda (dominante) suele causar afasia, mientras la derecha (no dominante) suele causar heminegligencia izquierda.',
    refId: 'nbk-534861',
  },
  {
    id: 'q-mat-04',
    format: 'matching',
    topic: 'EEG',
    level: 4,
    difficulty: 'basica',
    competency: 'Reconocimiento espectral',
    prompt: 'Empareje cada banda de frecuencia del EEG con su rango aproximado y estado típico en adultos:',
    pairs: [
      { left: 'Delta', right: '<4 Hz · Sueño profundo N3' },
      { left: 'Theta', right: '4–7 Hz · Somnolencia (N1)' },
      { left: 'Alfa', right: '8–12 Hz · Vigilia relajada, ojos cerrados (occipital)' },
      { left: 'Beta', right: '13–30 Hz · Alerta activa y concentración' },
    ],
    justification:
      'La frecuencia dominante del EEG aumenta a medida que se desincroniza la corteza y se eleva el nivel de vigilia y activación cognitiva.',
    distractorNotes:
      'La aparición de ondas delta focales en un adulto despierto es anormal y suele señalar disfunción o lesión estructural subyacente.',
    refId: 'nbk-563295',
  },
  {
    id: 'q-mat-05',
    format: 'matching',
    topic: 'Neurodegeneración',
    level: 5,
    difficulty: 'intermedia',
    competency: 'Neuropatología',
    prompt: 'Empareje cada enfermedad neurodegenerativa con su proteína agregada o sello histopatológico principal:',
    pairs: [
      { left: 'Enfermedad de Alzheimer', right: 'Placas de β-amiloide y ovillos de tau' },
      { left: 'Enfermedad de Parkinson', right: 'Cuerpos de Lewy (α-sinucleína)' },
      { left: 'Enfermedad de Huntington', right: 'Huntingtina (expansión CAG)' },
      { left: 'Esclerosis lateral amiotrófica (esporádica)', right: 'Agregados de TDP-43' },
    ],
    justification:
      'La clasificación molecular moderna de las demencias y trastornos del movimiento se apoya en la proteinopatía predominante y su distribución anatómica.',
    distractorNotes:
      'Una pequeña fracción de casos familiares de ELA se debe a mutaciones en SOD1 o FUS sin patología TDP-43.',
    refId: 'nbk-557444',
  },
  {
    id: 'q-mat-06',
    format: 'matching',
    topic: 'Tálamo',
    level: 3,
    difficulty: 'avanzada',
    competency: 'Anatomía diencefálica',
    prompt: 'Empareje cada núcleo talámico específico con la modalidad de información que releva:',
    pairs: [
      { left: 'Ventral posterolateral (VPL)', right: 'Somatosensibilidad de tronco y extremidades' },
      { left: 'Ventral posteromedial (VPM)', right: 'Somatosensibilidad facial (V) y gusto' },
      { left: 'Cuerpo geniculado lateral (CGL)', right: 'Información visual (hacia V1)' },
      { left: 'Cuerpo geniculado medial (CGM)', right: 'Información auditiva (hacia A1)' },
    ],
    justification:
      'El tálamo es la gran estación de relevo y compuerta de casi todas las modalidades sensoriales hacia la corteza (salvo el olfato directo hacia corteza piriforme).',
    distractorNotes:
      'Regla mnemotécnica clásica: CGL = «luz/lateral» (visión); CGM = «música/medial» (audición).',
    refId: 'openstax-13-2',
  },

  // =========================================================================
  // INTERPRETACIÓN DE GRÁFICAS (6)
  // =========================================================================
  {
    id: 'q-gr-01',
    format: 'graph',
    topic: 'Potencial de acción',
    level: 2,
    difficulty: 'basica',
    competency: 'Lectura de trazados',
    graphType: 'action_potential',
    prompt: 'En la curva del potencial de acción mostrada, ¿qué ocurriría principalmente si se aplicara tetraetilamonio (TEA), un bloqueador selectivo de los canales Kv?',
    options: [
      'Desaparecería completamente la fase de despolarización',
      'Se prolongaría notablemente la fase de repolarización y se atenuaría la poshiperpolarización',
      'El pico subiría hasta +120 mV',
      'La membrana quedaría fija en −95 mV',
    ],
    correctIndex: 1,
    justification:
      'Los canales Kv (rectificadores tardíos) impulsan la salida rápida de K+ durante la repolarización y producen la poshiperpolarización; al bloquearlos, la repolarización se enlentece y depende solo de la inactivación de Nav y la fuga pasiva.',
    distractorNotes:
      'La tetrodotoxina (TTX) es la toxina que bloquea Nav y suprime la fase de despolarización.',
    refId: 'nbk-546639',
  },
  {
    id: 'q-gr-02',
    format: 'graph',
    topic: 'Potencial de acción',
    level: 2,
    difficulty: 'intermedia',
    competency: 'Lectura de trazados',
    graphType: 'action_potential',
    prompt: 'Durante el tramo descendente final por debajo de −70 mV (poshiperpolarización) de la gráfica, ¿en qué periodo se encuentra la neurona y hacia qué equilibrio tiende Vm?',
    options: [
      'Periodo refractario absoluto; tiende hacia ENa',
      'Periodo refractario relativo; tiende hacia EK (~ −90 mV)',
      'Estado de reposo normal; tiende hacia ECa',
      'Umbral constante; tiende hacia 0 mV',
    ],
    correctIndex: 1,
    justification:
      'En la poshiperpolarización muchos canales Nav ya se recuperaron de la inactivación, pero los canales Kv tardan en cerrarse, manteniendo gK alta y acercando Vm a EK; un estímulo más fuerte de lo normal sí puede disparar un nuevo PA (PRR).',
    distractorNotes:
      'Durante la fase ascendente y el pico Vm tiende hacia ENa y el periodo es refractario absoluto.',
    refId: 'pmid-12991237',
  },
  {
    id: 'q-gr-03',
    format: 'graph',
    topic: 'EEG',
    level: 4,
    difficulty: 'basica',
    competency: 'Lectura de trazados',
    graphType: 'eeg_alpha',
    prompt: 'La gráfica muestra un trazado sinusoidal regular de ~10 Hz registrado en electrodos occipitales (O1/O2). ¿En qué condición fisiológica aparece y qué sucede al abrir los ojos?',
    options: [
      'Vigilia relajada con ojos cerrados; se atenúa/bloquea al abrir los ojos',
      'Sueño profundo N3; aumenta su amplitud al abrir los ojos',
      'Coma profundo; permanece sin cambios ante estímulos',
      'Crisis de ausencia; se convierte en ondas delta de 1 Hz',
    ],
    correctIndex: 0,
    justification:
      'El ritmo alfa (8–12 Hz) domina las regiones posteriores en vigilia tranquila con ojos cerrados y experimenta desincronización inmediata al abrir los ojos o realizar cálculo mental (bloqueo de Berger).',
    distractorNotes:
      'La ausencia de reactividad alfa o una asimetría marcada (>50 %) orienta a disfunción cortical posterior.',
    refId: 'nbk-563295',
  },
  {
    id: 'q-gr-04',
    format: 'graph',
    topic: 'EEG y sueño',
    level: 4,
    difficulty: 'basica',
    competency: 'Lectura de trazados',
    graphType: 'eeg_delta',
    prompt: 'Identifique la fase del sueño fisiológico caracterizada por el predominio de estas ondas lentas de alta amplitud y frecuencia <4 Hz:',
    options: ['Sueño REM', 'Vigilia activa', 'N3 (sueño de ondas lentas)', 'N1 (transición)'],
    correctIndex: 2,
    justification:
      'Cuando las ondas delta (0,5–2/4 Hz, >75 µV) ocupan ≥20 % de una época de 30 segundos, se clasifica como sueño N3, el estadio de umbral de despertar más alto.',
    distractorNotes:
      'El sueño REM presenta actividad desincronizada de bajo voltaje y frecuencias mixtas; N3 predomina en el primer tercio de la noche.',
    refId: 'nbk-537023',
  },
  {
    id: 'q-gr-05',
    format: 'graph',
    topic: 'Neurofarmacología',
    level: 5,
    difficulty: 'intermedia',
    competency: 'Farmacodinamia',
    graphType: 'dose_response',
    prompt: 'Al añadir un antagonista competitivo reversible a un agonista pleno en la curva dosis-respuesta logarítmica, ¿cómo se desplaza la curva?',
    options: [
      'Hacia la izquierda sin variar Emáx',
      'Se aplana hacia abajo reduciendo Emáx sin variar CE50',
      'Se invierte por debajo de la línea basal',
      'Hacia la derecha (aumenta CE50 aparente) conservando la misma Emáx',
    ],
    correctIndex: 3,
    justification:
      'El antagonista competitivo reversible compite por el mismo sitio ortostérico: puede superarse aumentando la concentración del agonista, por lo que se mantiene Emáx pero disminuye la potencia aparente (mayor CE50).',
    distractorNotes:
      'La reducción de Emáx es propia de un antagonista no competitivo/irreversible o de un agonista parcial; el desplazamiento a la izquierda ocurre con moduladores alostéricos positivos.',
    refId: 'nbk-539894',
  },
  {
    id: 'q-gr-06',
    format: 'graph',
    topic: 'Neurofarmacología',
    level: 5,
    difficulty: 'avanzada',
    competency: 'Farmacodinamia',
    graphType: 'dose_response',
    prompt: 'En una gráfica dosis-respuesta, el fármaco A tiene menor CE50 que el fármaco B, pero B alcanza una meseta máxima (Emáx) superior a A. ¿Qué conclusión es correcta?',
    options: [
      'A es más potente, pero B es más eficaz',
      'A es más eficaz y más potente que B',
      'B es más potente, pero A es más eficaz',
      'Ambos tienen la misma eficacia y distinta toxicidad',
    ],
    correctIndex: 0,
    justification:
      'La potencia es inversamente proporcional a la CE50 (A necesita menor dosis para su efecto semimáximo); la eficacia corresponde a la altura máxima Emáx (B logra una respuesta techo mayor).',
    distractorNotes:
      'Ninguno de estos dos parámetros determina por sí solo la seguridad clínica, que se mide mediante el índice terapéutico (DT50/DE50).',
    refId: 'nbk-539894',
  },

  // =========================================================================
  // CASOS CLÍNICOS (8)
  // =========================================================================
  {
    id: 'q-cl-01',
    format: 'clinical',
    topic: 'Ictus agudo',
    level: 5,
    difficulty: 'intermedia',
    competency: 'Razonamiento clínico',
    prompt: 'Varón de 68 años con fibrilación auricular acude 50 minutos después del inicio súbito de hemiparesia derecha faciobraquial y afasia no fluente. ¿Cuál es la primera prueba de neuroimagen urgente que debe solicitarse?',
    options: [
      'TC craneal sin contraste',
      'RM cerebral con gadolinio',
      'Electroencefalograma de 24 horas',
      'Punción lumbar diagnóstica',
    ],
    correctIndex: 0,
    justification:
      'Ante un síndrome de ictus agudo (en este caso territorio de la ACM izquierda), la TC craneal sin contraste es la prueba urgente de primera línea para descartar hemorragia intracraneal y valorar elegibilidad para trombólisis IV (junto con glucemia capilar).',
    distractorNotes:
      'La RM puede retrasar el inicio del tratamiento; la punción lumbar no está indicada ante sospecha de ictus isquémico.',
    refId: 'nbk-556132',
  },
  {
    id: 'q-cl-02',
    format: 'clinical',
    topic: 'Traumatismo craneoencefálico',
    level: 5,
    difficulty: 'intermedia',
    competency: 'Razonamiento clínico',
    prompt: 'Un joven de 22 años sufre un traumatismo en la región temporal (pterión) en motocicleta, pierde brevemente la conciencia, se recupera («intervalo lúcido») y 3 horas después cae en estupor con midriasis arreactiva ipsilateral. ¿Cuál es el diagnóstico más probable?',
    options: [
      'Hematoma subdural crónico por rotura de venas puente',
      'Hematoma epidural agudo por lesión de la arteria meníngea media',
      'Infarto lacunar talámico',
      'Meningitis viral aguda',
    ],
    correctIndex: 1,
    justification:
      'La fractura del pterión lesiona la arteria meníngea media originando un hematoma epidural biconvexo de expansión rápida; el intervalo lúcido seguido de deterioro y midriasis ipsilateral sugiere herniación uncal que comprime el III par.',
    distractorNotes:
      'El hematoma subdural crónico afecta sobre todo a ancianos/alcohólicos por venas puente y evoluciona de forma insidiosa en semanas.',
    refId: 'nbk-557861',
  },
  {
    id: 'q-cl-03',
    format: 'clinical',
    topic: 'Enfermedades desmielinizantes',
    level: 5,
    difficulty: 'intermedia',
    competency: 'Razonamiento clínico',
    prompt: 'Mujer de 29 años presenta dolor ocular con pérdida visual unilateral hace 8 meses (recuperada) y ahora consulta por parestesias en piernas que empeoran tras duchas calientes y oftalmoplejía internuclear derecha. ¿Qué entidad sospecha en primer lugar?',
    options: [
      'Esclerosis lateral amiotrófica',
      'Enfermedad de Huntington',
      'Esclerosis múltiple',
      'Neuropatía diabética distal',
    ],
    correctIndex: 2,
    justification:
      'Neuritis óptica previa + síndrome medular y OIN actual demuestran diseminación en espacio y tiempo en el SNC, y el empeoramiento con el calor corresponde al fenómeno de Uhthoff, cuadro clásico de esclerosis múltiple.',
    distractorNotes:
      'La neuropatía diabética afecta al SNP (sin OIN ni neuritis óptica); ELA y Huntington no producen brotes desmielinizantes sensitivos con fenómeno de Uhthoff.',
    refId: 'nbk-499849',
  },
  {
    id: 'q-cl-04',
    format: 'clinical',
    topic: 'Enfermedad de Parkinson',
    level: 5,
    difficulty: 'basica',
    competency: 'Farmacología clínica',
    prompt: '¿Por qué un paciente con enfermedad de Parkinson recibe levodopa combinada con carbidopa en lugar de levodopa sola?',
    options: [
      'La carbidopa destruye los cuerpos de Lewy en la sustancia negra',
      'La carbidopa es un agonista directo de los receptores D2 cerebrales',
      'La carbidopa bloquea los canales de sodio neuronales',
      'La carbidopa inhibe la descarboxilasa periférica sin cruzar la BHE, aumentando la levodopa que llega al encéfalo',
    ],
    correctIndex: 3,
    justification:
      'Sin carbidopa, la mayor parte de la levodopa oral se convierte en dopamina en la periferia (que no cruza la BHE), causando náuseas, arritmias e hipotensión ortostática y reduciendo la fracción disponible para el SNC.',
    distractorNotes:
      'Ningún fármaco disponible actual elimina los cuerpos de Lewy; la carbidopa no tiene efecto agonista dopaminérgico directo.',
    refId: 'nbk-470193',
  },
  {
    id: 'q-cl-05',
    format: 'clinical',
    topic: 'Encefalitis viral',
    level: 5,
    difficulty: 'avanzada',
    competency: 'Razonamiento clínico',
    prompt: 'Paciente de 54 años con fiebre, cefalea, confusión progresiva, alteración conductual y crisis focales de 48 horas de evolución. La RM-FLAIR muestra hiperintensidad asimétrica en el lóbulo temporal medial izquierdo. ¿Cuál es el diagnóstico prioritario a tratar empíricamente?',
    options: [
      'Encefalitis por virus del herpes simple tipo 1 (VHS-1)',
      'Migraña con aura visual',
      'Amnesia global transitoria',
      'Hidrocefalia normotensiva',
    ],
    correctIndex: 0,
    justification:
      'La tríada de fiebre, encefalopatía (alteración mental/conductual) y crisis focales con tropismo por el lóbulo temporal medial/ínsula es característica de la encefalitis herpética (VHS-1), que requiere aciclovir intravenoso empírico inmediato.',
    distractorNotes:
      'A diferencia de la meningitis pura, la encefalitis cursa con disfunción parenquimatosa (confusión, focalidad, crisis).',
    refId: 'nbk-470162',
  },
  {
    id: 'q-cl-06',
    format: 'clinical',
    topic: 'Cefaleas',
    level: 5,
    difficulty: 'intermedia',
    competency: 'Razonamiento clínico',
    prompt: 'Mujer de 46 años consulta por cefalea holocraneal de inicio explosivo («en trueno», intensidad máxima en segundos), rigidez de nuca y vómitos tras hacer ejercicio. ¿Qué patología debe descartarse de inmediato?',
    options: [
      'Cefalea tensional episódica',
      'Hemorragia subaracnoidea (ruptura aneurismática)',
      'Neuralgia del trigémino',
      'Enfermedad de Alzheimer precoz',
    ],
    correctIndex: 1,
    justification:
      'La cefalea en trueno acompañada de meningismo es la presentación cardinal de la hemorragia subaracnoidea (HSA); exige TC craneal urgente y, si es negativa con alta sospecha, punción lumbar (xantocromía) o angio-TC.',
    distractorNotes:
      'La cefalea tensional es opresiva y gradual; la neuralgia del trigémino produce descargas lancinantes faciales breves en territorio V2/V3.',
    refId: 'nbk-559173',
  },
  {
    id: 'q-cl-07',
    format: 'clinical',
    topic: 'Migraña',
    level: 5,
    difficulty: 'intermedia',
    competency: 'Fisiopatología y clínica',
    prompt: 'Varón de 26 años describe episodios recurrentes de escotoma centelleante en zigzag de 25 minutos seguidos de cefalea hemicraneal pulsátil de 12 horas con fotofobia, fonofobia y náuseas. ¿Qué fenómeno cortical explica el aura visual?',
    options: [
      'Embolia cálcica de la arteria oftálmica',
      'Bloqueo completo de la unión neuromuscular',
      'Depresión cortical propagada (onda lenta de despolarización y supresión)',
      'Compresión del nervio troclear por la tienda del cerebelo',
    ],
    correctIndex: 2,
    justification:
      'El aura migrañosa se relaciona con la depresión cortical propagada (spreading depression), una onda lenta (~3 mm/min) de despolarización neuronal/glial seguida de inhibición que recorre la corteza occipital.',
    distractorNotes:
      'El aura típica es reversible, dura entre 5 y 60 minutos y evoluciona gradualmente, a diferencia del déficit súbito de un AIT.',
    refId: 'nbk-560787',
  },
  {
    id: 'q-cl-08',
    format: 'clinical',
    topic: 'Neuropatías periféricas',
    level: 5,
    difficulty: 'intermedia',
    competency: 'Razonamiento clínico',
    prompt: 'Dos semanas después de una gastroenteritis, un hombre de 38 años desarrolla debilidad ascendente simétrica progresiva de piernas a brazos y arreflexia global. El LCR muestra proteínas elevadas con recuento celular normal (disociación albuminocitológica). ¿Cuál es el diagnóstico?',
    options: [
      'Enfermedad de Parkinson',
      'Meningitis bacteriana',
      'Síndrome de Brown-Séquard',
      'Síndrome de Guillain-Barré (polirradiculoneuropatía desmielinizante aguda)',
    ],
    correctIndex: 3,
    justification:
      'El síndrome de Guillain-Barré es una neuropatía autoinmune aguda posinfecciosa (frecuentemente tras Campylobacter jejuni) con parálisis flácida ascendente, arreflexia y disociación albuminocitológica en LCR; exige vigilancia respiratoria estrecha.',
    distractorNotes:
      'La meningitis bacteriana cursa con pleocitosis intensa (no recuento celular normal); Brown-Séquard es asimétrico y medular.',
    refId: 'nbk-542220',
  },

  // =========================================================================
  // LOCALIZACIÓN DE LESIONES (6)
  // =========================================================================
  {
    id: 'q-les-01',
    format: 'lesion',
    topic: 'Ganglios basales',
    level: 5,
    difficulty: 'avanzada',
    competency: 'Diagnóstico topográfico',
    atlasTarget: 'Subthalamic nucleus',
    prompt: 'Un paciente hipertenso desarrolla bruscamente movimientos involuntarios violentos, amplios y de lanzamiento en el brazo y la pierna izquierdos (hemibalismo). ¿Qué estructura se ha infartado con mayor probabilidad?',
    options: [
      'Núcleo subtalámico derecho',
      'Hemisferio cerebeloso izquierdo',
      'Sustancia negra izquierda',
      'Cuerpo calloso anterior',
    ],
    correctIndex: 0,
    justification:
      'La lesión del núcleo subtalámico contralateral (derecho) suprime su entrada excitatoria hacia el GPi/SNr, desinhibiendo en exceso al tálamo motor y desencadenando hemibalismo izquierdo.',
    distractorNotes:
      'Las lesiones cerebelosas causan ataxia ipsilateral; las de sustancia negra causan parkinsonismo hipocinético.',
    refId: 'nbk-538496',
  },
  {
    id: 'q-les-02',
    format: 'lesion',
    topic: 'Tronco encefálico',
    level: 5,
    difficulty: 'avanzada',
    competency: 'Diagnóstico topográfico',
    atlasTarget: 'Medulla oblongata',
    prompt: 'Paciente con inicio súbito de disfagia, disfonía, vértigo, síndrome de Horner derecho, ataxia derecha, pérdida de dolor/temperatura en hemicara derecha y en hemicuerpo izquierdo, con fuerza conservada. ¿Dónde está la lesión?',
    options: [
      'Bulbo raquídeo medial izquierdo',
      'Bulbo raquídeo lateral derecho (síndrome de Wallenberg)',
      'Pie del pedúnculo cerebral derecho',
      'Brazo posterior de la cápsula interna izquierda',
    ],
    correctIndex: 1,
    justification:
      'El síndrome bulbar lateral (PICA/arteria vertebral derecha) lesiona núcleo ambiguo (disfagia/disfonía), núcleos vestibulares (vértigo), vía simpática (Horner), pedúnculo cerebeloso inferior (ataxia), núcleo espinal del V (cara ipsilateral) y tracto espinotalámico (cuerpo contralateral), respetando la pirámide bulbar medial.',
    distractorNotes:
      'El síndrome bulbar medial afectaría el XII ipsilateral y causaría hemiparesia contralateral por lesión piramidal.',
    refId: 'nbk-499997',
  },
  {
    id: 'q-les-03',
    format: 'lesion',
    topic: 'Vía visual',
    level: 3,
    difficulty: 'intermedia',
    competency: 'Diagnóstico topográfico',
    atlasTarget: 'Optic chiasm',
    prompt: 'La campimetría de un paciente con un macroadenoma hipofisario muestra pérdida de ambas mitades externas del campo visual (hemianopsia bitemporal). ¿Qué estructura está comprimida?',
    options: [
      'Nervio óptico derecho',
      'Tracto óptico izquierdo',
      'Quiasma óptico (fibras decusantes)',
      'Corteza calcarina izquierda',
    ],
    correctIndex: 2,
    justification:
      'La hipófisis yace inmediatamente inferior al quiasma óptico; su expansión comprime las fibras de las hemirretinas nasales que cruzan en el centro del quiasma, suprimiendo el campo visual temporal bilateral.',
    distractorNotes:
      'El nervio óptico causa ceguera monocular; el tracto óptico y V1 causan hemianopsia homónima contralateral.',
    refId: 'nbk-470353',
  },
  {
    id: 'q-les-04',
    format: 'lesion',
    topic: 'Lenguaje y afasias',
    level: 4,
    difficulty: 'intermedia',
    competency: 'Diagnóstico topográfico',
    atlasTarget: 'Arcuate fasciculus',
    prompt: 'Tras un pequeño infarto parietal izquierdo, una paciente habla con fluidez y comprende instrucciones complejas, pero es incapaz de repetir frases cortas y comete frecuentes parafasias fonémicas. ¿Qué estructura está afectada?',
    options: [
      'Área de Broca aislada (BA 44/45)',
      'Área visual primaria (BA 17)',
      'Polo frontal bilateral',
      'Fascículo arqueado / región supramarginal (afasia de conducción)',
    ],
    correctIndex: 3,
    justification:
      'La afasia de conducción desconecta las áreas perisilvianas posteriores (comprensión/fonología) de las anteriores (producción) por daño del fascículo arqueado o del giro supramarginal, afectando desproporcionadamente la repetición.',
    distractorNotes:
      'La afasia de Broca es no fluente; la de Wernicke altera gravemente la comprensión; las afasias transcorticales preservan la repetición.',
    refId: 'nbk-538496',
  },
  {
    id: 'q-les-05',
    format: 'lesion',
    topic: 'Médula espinal',
    level: 3,
    difficulty: 'avanzada',
    competency: 'Diagnóstico topográfico',
    prompt: 'Tras una herida punzante dorsal a nivel T8, un paciente presenta debilidad espástica y pérdida de vibración en la pierna DERECHA, junto con pérdida de dolor y temperatura en la pierna IZQUIERDA (desde ~T10 hacia abajo). ¿Qué lesión tiene?',
    options: [
      'Hemisección medular derecha a nivel T8 (síndrome de Brown-Séquard)',
      'Sección medular completa a nivel T8',
      'Lesión aislada de los cordones posteriores',
      'Infarto de la arteria espinal anterior bilateral',
    ],
    correctIndex: 0,
    justification:
      'El tracto corticoespinal y la columna dorsal ya cruzaron/no han cruzado respecto a la médula, por lo que producen déficits ipsilaterales (derechos); el espinotalámico ya cruzó 1–2 segmentos debajo, produciendo pérdida termoalgésica contralateral (izquierda).',
    distractorNotes:
      'La sección completa produce parálisis y anestesia bilaterales; el infarto de la arteria espinal anterior preserva los cordones posteriores (vibración/propiocepción).',
    refId: 'nbk-560721',
  },
  {
    id: 'q-les-06',
    format: 'lesion',
    topic: 'Ganglios basales',
    level: 5,
    difficulty: 'intermedia',
    competency: 'Diagnóstico topográfico',
    atlasTarget: 'Caudate nucleus',
    prompt: 'La RM de un varón de 42 años con corea progresiva, cambios psiquiátricos, deterioro cognitivo y padre fallecido con síntomas similares muestra dilatación de las astas frontales («en alas de mariposa»). ¿Qué núcleo presenta atrofia más precoz y prominente?',
    options: ['Núcleo dentado', 'Cabeza del núcleo caudado', 'Oliva inferior', 'Colículo inferior'],
    correctIndex: 1,
    justification:
      'La enfermedad de Huntington (expansión CAG autosómica dominante en HTT) causa degeneración preferente de las neuronas espinosas medias GABAérgicas del estriado, especialmente la cabeza del núcleo caudado, produciendo hidrocefalia ex vacuo de las astas frontales.',
    distractorNotes:
      'En el Alzheimer la atrofia más precoz es hipocampal/temporal medial; en la ataxia espinocerebelosa predomina la atrofia cerebelosa.',
    refId: 'nbk-559166',
  },

  // =========================================================================
  // ANÁLISIS DE NEUROIMAGEN (4)
  // =========================================================================
  {
    id: 'q-img-01',
    format: 'image',
    topic: 'Neurorradiología',
    level: 5,
    difficulty: 'basica',
    competency: 'Interpretación de imagen',
    imageRef: 'imaging/t1-axial-3.webp',
    prompt: 'Observe este corte axial alto de la convexidad cerebral. El líquido cefalorraquídeo en los surcos se ve oscuro (hipointenso) y la grasa subcutánea es brillante (hiperintensa), con la sustancia blanca ligeramente más clara que la corteza gris. ¿Qué secuencia de RM es?',
    options: ['RM ponderada en T1', 'RM ponderada en T2', 'RM ponderada en difusión (DWI)', 'Tomografía computarizada (TC)'],
    correctIndex: 0,
    justification:
      'En T1 (TR y TE cortos), el LCR tiene señal baja (negro), la grasa subcutánea brilla (hiperintensa) y la sustancia blanca aparece más clara que la sustancia gris por su contenido lipídico/mielínico.',
    distractorNotes:
      'En T2 el LCR de los surcos sería intensamente brillante; en TC la cortical ósea sería intensamente blanca hiperdensa.',
    refId: 'openstax-13-2',
  },
  {
    id: 'q-img-02',
    format: 'image',
    topic: 'Neurorradiología',
    level: 5,
    difficulty: 'basica',
    competency: 'Interpretación de imagen',
    imageRef: 'imaging/t2-axial-3.webp',
    prompt: 'En este mismo nivel axial de la convexidad, el LCR que rellena los surcos corticales es intensamente brillante (hiperintenso) y la sustancia gris cortical se observa más clara que la sustancia blanca. ¿Qué secuencia de RM corresponde?',
    options: ['RM ponderada en T1', 'RM ponderada en T2', 'RM FLAIR', 'TC sin contraste'],
    correctIndex: 1,
    justification:
      'La RM ponderada en T2 (TR y TE largos) muestra el agua libre y el LCR de color blanco brillante (hiperintenso) e invierte el contraste parenquimatoso respecto a T1 (sustancia gris más clara que blanca).',
    distractorNotes:
      'En FLAIR y T1 el LCR aparece oscuro; la secuencia T2 es especialmente útil para visualizar edema, inflamación y líquido.',
    refId: 'nbk-499849',
  },
  {
    id: 'q-img-03',
    format: 'image',
    topic: 'Neurorradiología',
    level: 5,
    difficulty: 'intermedia',
    competency: 'Interpretación de imagen',
    imageRef: 'imaging/flair-axial-3.webp',
    prompt: 'Observe este corte axial a nivel de los ventrículos laterales: el LCR ventricular y sulcal ha sido suprimido (oscuro), mientras el parénquima conserva un contraste tipo T2 (corteza gris ligeramente más clara que la sustancia blanca). ¿Qué secuencia de RM es y para qué destaca?',
    options: [
      'T1 simple; detectar fracturas lineales',
      'Angio-TC; evaluar la bifurcación carotídea',
      'FLAIR; resaltar placas desmielinizantes y edema periventricular o cortical',
      'T2 convencional; realzar el LCR ventricular',
    ],
    correctIndex: 2,
    justification:
      'FLAIR (Fluid-Attenuated Inversion Recovery) anula la señal brillante del LCR libre manteniendo la sensibilidad T2, lo que permite distinguir fácilmente lesiones hiperintensas adyacentes a los ventrículos (como las de esclerosis múltiple) o la corteza.',
    distractorNotes:
      'No confundir con T1: en T1 la sustancia blanca es más clara que la gris y el edema se ve hipointenso, no hiperintenso.',
    refId: 'nbk-499849',
  },
  {
    id: 'q-img-04',
    format: 'image',
    topic: 'Neurorradiología',
    level: 5,
    difficulty: 'basica',
    competency: 'Interpretación de imagen',
    imageRef: 'imaging/ct-axial-3.webp',
    prompt: 'Examine esta imagen axial a nivel de los ganglios basales y senos frontales: la calota ósea es intensamente blanca, el aire del seno frontal es negro y el LCR ventricular es oscuro. ¿Qué modalidad de estudio y terminología radiológica son correctas?',
    options: [
      'RM T1 · hueso hiperintenso',
      'RM T2 · seno frontal hiperintenso',
      'RM DWI · calota hipointensa',
      'TC craneal sin contraste · hueso hiperdenso y LCR hipodenso',
    ],
    correctIndex: 3,
    justification:
      'Es una tomografía computarizada (TC) sin contraste (nótese además el localizador sagital). En TC se emplea el término «densidad» (unidades Hounsfield): hueso hiperdenso, sangre aguda hiperdensa, LCR y aire hipodensos.',
    distractorNotes:
      'En RM el hueso cortical compacto carece de protones móviles y se ve negro (vacío de señal), y además se emplea el término «intensidad», no «densidad».',
    refId: 'nbk-559173',
  },

  // =========================================================================
  // CÁLCULO CUANTITATIVO (4)
  // =========================================================================
  {
    id: 'q-calc-01',
    format: 'calculation',
    topic: 'Biofísica · Nernst',
    level: 2,
    difficulty: 'avanzada',
    competency: 'Cálculo biofísico',
    prompt: 'A 37 °C (usando Ex = (61,5 / z) · log10([X]ext / [X]int)), calcule el potencial de equilibrio del K+ (z = +1) si [K+]ext = 5 mM y [K+]int = 150 mM. Ingrese el resultado en mV con signo negativo (redondeado a un decimal; use log10(1/30) ≈ −1,477).',
    numericAnswer: { value: -90.8, tolerance: 2, unit: 'mV' },
    justification:
      'EK = (61,5 / +1) · log10(5 / 150) = 61,5 · log10(0,0333) = 61,5 · (−1,477) ≈ −90,8 mV (cercano a −90 mV usando constante 61 mV).',
    distractorNotes:
      'Invertir la fracción ([int]/[ext]) produce erróneamente +90,8 mV; usar logaritmo natural (ln) en lugar de log10 sin cambiar la constante a RT/F = 26,7 mV también altera el resultado.',
    refId: 'nbk-546639',
  },
  {
    id: 'q-calc-02',
    format: 'calculation',
    topic: 'Exploración · Glasgow',
    level: 5,
    difficulty: 'basica',
    competency: 'Cálculo clínico',
    prompt: 'Un paciente politraumatizado abre los ojos únicamente cuando se le habla en voz alta, emite sonidos incomprensibles y retira la extremidad ante un estímulo doloroso. Calcule su puntuación total en la escala de coma de Glasgow (GCS).',
    numericAnswer: { value: 9, tolerance: 0, unit: 'puntos' },
    justification:
      'Apertura ocular a la voz = O3; respuesta verbal con sonidos incomprensibles = V2; respuesta motora con retirada ante el dolor = M4. Suma total: 3 + 2 + 4 = 9 puntos.',
    distractorNotes:
      'No confundir «palabras» (V3) con «sonidos» (V2), ni «retirada» (M4) con «flexión anormal» (M3) o «localiza» (M5).',
    refId: 'nbk-513298',
  },
  {
    id: 'q-calc-03',
    format: 'calculation',
    topic: 'Conducción nerviosa',
    level: 2,
    difficulty: 'intermedia',
    competency: 'Cálculo neurofisiológico',
    prompt: 'En un estudio de conducción motora del nervio mediano, se estimula en la muñeca (latencia distal = 3,0 ms) y en el codo (latencia proximal = 7,0 ms). La distancia entre ambos puntos es de 24 cm (0,24 m). Calcule la velocidad de conducción nerviosa en m/s.',
    numericAnswer: { value: 60, tolerance: 1, unit: 'm/s' },
    justification:
      'Diferencia de latencia Δt = 7,0 − 3,0 = 4,0 ms = 0,004 s. Velocidad v = Δx / Δt = 0,24 m / 0,004 s = 60 m/s (valor fisiológico normal para fibras mielinizadas motoras del mediano).',
    distractorNotes:
      'Dividir entre la latencia proximal total (7 ms) es un error porque incluye el retardo sináptico neuromuscular y la conducción en el segmento terminal; siempre debe restarse la latencia distal.',
    refId: 'openstax-12-3',
  },
  {
    id: 'q-calc-04',
    format: 'calculation',
    topic: 'Hemodinamia cerebral',
    level: 5,
    difficulty: 'intermedia',
    competency: 'Cálculo clínico',
    prompt: 'Un paciente con traumatismo craneoencefálico tiene una presión arterial de 120/75 mmHg y una presión intracraneal (PIC) monitorizada de 18 mmHg. Calcule la presión de perfusión cerebral (PPC = PAM − PIC) en mmHg, usando PAM = PAD + (PAS − PAD)/3.',
    numericAnswer: { value: 72, tolerance: 1, unit: 'mmHg' },
    justification:
      'Primero se calcula la presión arterial media: PAM = 75 + (120 − 75)/3 = 75 + 15 = 90 mmHg. Luego PPC = PAM − PIC = 90 − 18 = 72 mmHg (dentro del objetivo habitual de 60–70+ mmHg).',
    distractorNotes:
      'Calcular PAM como el promedio simple (PAS + PAD)/2 = 97,5 mmHg sobreestima la PPC porque la diástole dura aproximadamente dos tercios del ciclo cardíaco en reposo.',
    refId: 'nbk-557861',
  },
];
