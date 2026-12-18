import type { PathologyRecord } from '@/types/domain';

export const PATHOLOGIES_PART_1: PathologyRecord[] = [
  // === NEURODEGENERATIVAS (9) ===
  {
    id: 'alzheimer',
    name: 'Enfermedad de Alzheimer',
    category: 'Neurodegenerativas',
    definition:
      'Trastorno neurodegenerativo progresivo caracterizado por placas extracelulares de beta-amiloide y ovillos neurofibrilares intracelulares de proteína tau hiperfosforilada, con deterioro cognitivo gradual.',
    classification:
      'Esporádica de inicio tardío (>65 años) o familiar autosómica dominante de inicio precoz; estadificación clínica continua (preclínica, deterioro cognitivo leve y demencia).',
    epidemiology:
      'Causa más frecuente de demencia a nivel mundial (60–70 % de los casos); prevalencia que aumenta exponencialmente tras los 65 años.',
    etiology:
      'Interacción multifactorial entre envejecimiento, susceptibilidad genética (alelo APOE ε4) y factores ambientales; formas hereditarias ligadas a APP, PSEN1 y PSEN2.',
    riskFactors: [
      'Edad avanzada',
      'Alelo APOE ε4 y antecedentes familiares',
      'Hipertensión, diabetes y dislipidemia en la mediana edad',
      'Baja reserva cognitiva, hipoacusia e inactividad física',
    ],
    pathophysiology:
      'Acumulación de péptido Aβ42 y propagación sináptica de tau hiperfosforilada desde la corteza entorrinal e hipocampo hacia neocorteza asociativa, con pérdida sináptica, neuroinflamación y déficit colinérgico del núcleo basal de Meynert.',
    affectedAnatomy: [
      'Corteza entorrinal e hipocampo',
      'Amígdala y lóbulo temporal medial',
      'Corteza asociativa temporoparietal y prefrontal',
      'Núcleo basal de Meynert',
    ],
    atlasQuery: 'Hippocampus',
    manifestations: [
      'Amnesia episódica anterógrada progresiva',
      'Afasia anómica y empobrecimiento léxico',
      'Apraxia constructiva y desorientación visuoespacial',
      'Disfunción ejecutiva y síntomas conductuales tardíos',
    ],
    diagnostics:
      'Evaluación neuropsicológica estandarizada, cribado de causas reversibles (TSH, vitamina B12), RM encefálica (atrofia hipocampal y temporoparietal) y biomarcadores en LCR o PET (Aβ42/40 y tau fosforilada) según criterios vigentes.',
    differentials: [
      'Demencia vascular',
      'Demencia con cuerpos de Lewy',
      'Demencia frontotemporal',
      'Pseudodemencia depresiva',
    ],
    managementPrinciples:
      'Abordaje multidisciplinario: estimulación cognitiva, ejercicio regular, control de factores vasculares y apoyo a cuidadores. Las opciones farmacológicas sintomáticas (inhibidores de acetilcolinesterasa o antagonistas NMDA) o terapias dirigidas contra amiloide en estadios seleccionados se individualizan siempre bajo criterio especializado.',
    complications: [
      'Pérdida de autonomía funcional y caídas',
      'Disfagia, desnutrición y neumonía por aspiración',
      'Delirium intercurrente e inmovilidad',
    ],
    prognosis:
      'Curso crónico e irreversible con mediana de supervivencia habitual de 4 a 10 años desde el diagnóstico, modulada por edad y comorbilidades.',
    academicCase:
      'Paciente de 74 años con dos años de olvidos repetitivos de eventos recientes, extravío de objetos y dificultad para nominar palabras. La RM muestra atrofia temporomedial bilateral con preservación motora inicial.',
    evidence: 'consolidada',
    refIds: ['nbk-499922', 'nbk-557444', 'nbk-538496'],
    reviewedAt: '2026-12-18',
    relatedModules: ['memory', 'neuropathology', 'neuropharmacology', 'cognition'],
  },
  {
    id: 'parkinson',
    name: 'Enfermedad de Parkinson',
    category: 'Neurodegenerativas',
    definition:
      'Sinucleinopatía neurodegenerativa crónica definida por degeneración dopaminérgica nigroestriatal, que origina bradicinesia acompañada de temblor de reposo o rigidez y múltiples síntomas no motores.',
    classification:
      'Fenotipos clínicos predominantes: tremórico, rígido-acinético e inestabilidad postural con trastorno de la marcha; formas idiopáticas y monogénicas.',
    epidemiology:
      'Segunda enfermedad neurodegenerativa más prevalente; afecta cerca del 1 % de la población mayor de 60 años, con ligero predominio masculino.',
    etiology:
      'Idiopática en la mayoría de los casos; 10–15 % presenta variantes genéticas (LRRK2, GBA1, SNCA, PRKN, PINK1) en interacción con envejecimiento y estrés oxidativo.',
    riskFactors: [
      'Edad avanzada y sexo masculino',
      'Exposición ocupacional a pesticidas o solventes',
      'Antecedentes familiares de parkinsonismo',
      'Trastorno de conducta del sueño REM e hiposmia prodrómicos',
    ],
    pathophysiology:
      'Agregación intraneuronal de alfa-sinucleína mal plegada (cuerpos de Lewy) con pérdida de neuronas dopaminérgicas en la sustancia negra pars compacta; la depleción de dopamina estriatal desbalancea las vías directa e indirecta de los ganglios basales, aumentando la inhibición talamocortical.',
    affectedAnatomy: [
      'Sustancia negra pars compacta',
      'Cuerpo estriado (putamen y caudado)',
      'Locus coeruleus y núcleo dorsal del vago',
      'Bulbo olfatorio y circuitos corticoestriatotalámicos',
    ],
    atlasQuery: 'Substantia nigra',
    manifestations: [
      'Bradicinesia con decremento de amplitud y velocidad',
      'Temblor de reposo asimétrico de 4–6 Hz',
      'Rigidez en rueda dentada e hipomimia',
      'Inestabilidad postural, hiposmia, estreñimiento y disautonomía',
    ],
    diagnostics:
      'Diagnóstico clínico basado en criterios MDS (bradicinesia más rigidez o temblor de reposo, inicio asimétrico y respuesta dopaminérgica clara). La RM descarta causas secundarias; el DaT-SPECT ayuda en casos dudosos.',
    differentials: [
      'Atrofia multisistémica y parálisis supranuclear progresiva',
      'Temblor esencial',
      'Parkinsonismo inducido por fármacos antidopaminérgicos',
      'Hidrocefalia normotensiva',
    ],
    managementPrinciples:
      'Rehabilitación motora, logopedia, ejercicio aeróbico y manejo de síntomas no motores. La terapia dopaminérgica (precursores de dopamina, agonistas o inhibidores enzimáticos) y la estimulación cerebral profunda en fluctuaciones refractarias se definen según perfil individual por neurología.',
    complications: [
      'Fluctuaciones motoras y discinesias tardías',
      'Caídas recurrentes, congelación de la marcha y fracturas',
      'Demencia asociada a Parkinson, psicosis y disfagia',
    ],
    prognosis:
      'Progresión lenta durante décadas; la esperanza de vida se aproxima a la general en etapas bien controladas, pero la discapacidad motora y cognitiva aumenta en fases avanzadas.',
    academicCase:
      'Varón de 64 años con temblor de reposo en mano derecha, micrografía y bradicinesia asimétrica tras años de hiposmia y sueños vívidos actuados. Sin signos piramidales ni disautonomía precoz.',
    evidence: 'consolidada',
    refIds: ['nbk-470193', 'nbk-539894', 'openstax-13-2'],
    reviewedAt: '2026-12-18',
    relatedModules: ['motor', 'deep-anatomy', 'neuropharmacology', 'neurochemistry'],
  },
  {
    id: 'demencia-cuerpos-lewy',
    name: 'Demencia con cuerpos de Lewy',
    category: 'Neurodegenerativas',
    definition:
      'Sinucleinopatía cortical y subcortical que combina deterioro cognitivo progresivo con fluctuaciones atencionales, alucinaciones visuales recurrentes, parkinsonismo y trastorno de conducta del sueño REM.',
    classification:
      'Demencia con cuerpos de Lewy probable o posible; por convención clínica, la demencia precede o aparece dentro del primer año del parkinsonismo (regla del año).',
    epidemiology:
      'Representa alrededor del 10–15 % de las demencias neurodegenerativas en adultos mayores, con inicio habitual entre 60 y 80 años.',
    etiology:
      'Depósito difuso de alfa-sinucleína (cuerpos y neuritas de Lewy) con frecuente copatología amiloide; variantes en GBA1, APOE y SNCA confieren riesgo.',
    riskFactors: [
      'Edad superior a 60 años',
      'Trastorno de conducta del sueño REM idiopático',
      'Variantes de riesgo en GBA1 y APOE ε4',
      'Sexo masculino',
    ],
    pathophysiology:
      'Disfunción simultánea de neuronas corticales, dopaminérgicas nigroestriatales y colinérgicas del prosencéfalo basal, provocando marcada vulnerabilidad visuoespacial, inestabilidad atencional e hipersensibilidad a bloqueadores D2.',
    affectedAnatomy: [
      'Neocorteza asociativa occipitoparietal y frontal',
      'Sustancia negra y núcleos colinérgicos basales',
      'Sistema límbico y tronco encefálico',
      'Ganglios autónomos periféricos',
    ],
    atlasQuery: 'Substantia nigra',
    manifestations: [
      'Fluctuaciones marcadas de alerta y cognición',
      'Alucinaciones visuales bien formadas y recurrentes',
      'Parkinsonismo espontáneo simétrico o axial',
      'Déficit visuoespacial y disautonomía (hipotensión ortostática)',
    ],
    diagnostics:
      'Criterios de consenso (demencia más características nucleares) apoyados por biomarcadores indicativos: DaT-SPECT estriatal reducido, polisomnografía con REM sin atonía o gammagrafía cardíaca con MIBG alterada.',
    differentials: [
      'Enfermedad de Alzheimer',
      'Demencia asociada a enfermedad de Parkinson',
      'Delirium metabólico o tóxico',
      'Demencia vascular subcortical',
    ],
    managementPrinciples:
      'Estrategia integral centrada en seguridad, medidas no farmacológicas y precaución estricta frente a antipsicóticos típicos por riesgo de reacciones graves de hipersensibilidad. Los inhibidores de acetilcolinesterasa y ajustes antiparkinsonianos prudentes se valoran individualmente.',
    complications: [
      'Hipersensibilidad grave a neurolépticos',
      'Síncopes por hipotensión ortostática y caídas',
      'Psicosis refractaria y aspiración bronquial',
    ],
    prognosis:
      'Evolución progresiva generalmente algo más rápida que en el Alzheimer típico, con supervivencia media estimada de 5 a 8 años desde el inicio sintomático.',
    academicCase:
      'Paciente de 72 años con episodios alternantes de lucidez y somnolencia, alucinaciones de personas silenciosas, rigidez bilateral y déficit al copiar pentágonos. Presentó empeoramiento motor severo tras un antipsicótico de primera generación.',
    evidence: 'consolidada',
    refIds: ['nbk-557444', 'nbk-470193', 'nbk-538496'],
    reviewedAt: '2026-12-18',
    relatedModules: ['cognition', 'motor', 'sleep-lab', 'neuropathology'],
  },
  {
    id: 'demencia-frontotemporal',
    name: 'Demencia frontotemporal',
    category: 'Neurodegenerativas',
    definition:
      'Grupo heterogéneo de neurodegeneraciones por degeneración lobar frontotemporal que comprometen precozmente la conducta social, las funciones ejecutivas o el lenguaje.',
    classification:
      'Variante conductual (vcDFT) y afasias progresivas primarias no fluente/agramatical y semántica; subtipos moleculares TDP-43, tau y FUS.',
    epidemiology:
      'Segunda causa más común de demencia neurodegenerativa en menores de 65 años, con pico de presentación entre 45 y 65 años.',
    etiology:
      'Hasta 30–40 % muestra agregación familiar; las mutaciones más frecuentes afectan a C9orf72 (vinculada también a ELA), GRN y MAPT.',
    riskFactors: [
      'Historia familiar de DFT o ELA',
      'Mutaciones en C9orf72, MAPT o GRN',
      'Edad entre quinta y séptima décadas',
    ],
    pathophysiology:
      'Atrofia selectiva de las neuronas de von Economo y redes de saliencia frontoinsulares o circuitos perisilvianos del lenguaje, mediada por inclusiones proteicas anómalas de tau, TDP-43 o FUS.',
    affectedAnatomy: [
      'Corteza prefrontal ventromedial y dorsolateral',
      'Ínsula anterior y corteza cingulada anterior',
      'Polos temporales anteriores',
      'Cuerpo estriado anterior',
    ],
    atlasQuery: 'Insula',
    manifestations: [
      'Desinhibición social, apatía y pérdida temprana de empatía',
      'Conductas perseverativas e hiperoralidad',
      'Disfunción ejecutiva con memoria episódica inicialmente relativa',
      'Agramatismo o pérdida del conocimiento semántico en variantes afásicas',
    ],
    diagnostics:
      'Evaluación neuropsicológica y conductual, RM cerebral (atrofia focal frontal o temporal anterior, a menudo asimétrica), PET-FDG (hipometabolismo frontotemporal) y asesoramiento genético en casos familiares.',
    differentials: [
      'Enfermedad de Alzheimer variante frontal',
      'Trastornos psiquiátricos primarios (bipolaridad, depresión, esquizofrenia tardía)',
      'Parálisis supranuclear progresiva y degeneración corticobasal',
      'Lesiones frontales ocupantes de espacio',
    ],
    managementPrinciples:
      'No existen terapias modificadoras universales; el manejo prioriza estructuración conductual, terapia del lenguaje, protección patrimonial/familiar y apoyo psicosocial. Cualquier modulador serotoninérgico o conductual requiere indicación individualizada; los inhibidores de colinesterasa suelen carecer de beneficio.',
    complications: [
      'Conductas de riesgo e incapacidad laboral precoz',
      'Solapamiento con enfermedad de motoneurona (DFT-ELA)',
      'Disfagia, mutismo y neumonía aspirativa',
    ],
    prognosis:
      'Progresión constante con supervivencia media de 6 a 10 años; sensiblemente menor cuando coexiste ELA.',
    academicCase:
      'Mujer de 56 años con cambios progresivos de personalidad, comentarios inapropiados, apatía, ingesta compulsiva de dulces y rigidez mental, conservando orientación temporal. La RM evidencia atrofia frontoinsular bilateral.',
    evidence: 'consolidada',
    refIds: ['nbk-557444', 'nbk-537247', 'nbk-538496'],
    reviewedAt: '2026-12-18',
    relatedModules: ['cognition', 'mind-x', 'neuropathology', 'neuroradiology'],
  },
  {
    id: 'ela',
    name: 'Esclerosis lateral amiotrófica (ELA)',
    category: 'Neurodegenerativas',
    definition:
      'Enfermedad neurodegenerativa progresiva y letal que afecta de forma combinada a las motoneuronas superiores (corteza motora) e inferiores (tronco encefálico y asta anterior medular).',
    classification:
      'Inicio espinal (extremidades, ~70 %) o bulbar (~30 %); esporádica (~90 %) frente a familiar (~10 %).',
    epidemiology:
      'Incidencia global aproximada de 1,5–2,5 casos por 100 000 habitantes/año, más frecuente entre 55 y 75 años y en varones.',
    etiology:
      'Mayormente esporádica de origen multifactorial; en formas familiares destacan expansiones en C9orf72 y mutaciones en SOD1, TARDBP y FUS.',
    riskFactors: [
      'Edad entre sexta y octava décadas',
      'Antecedente familiar de ELA o demencia frontotemporal',
      'Sexo masculino y tabaquismo',
      'Variantes patogénicas en C9orf72, SOD1, TARDBP o FUS',
    ],
    pathophysiology:
      'Degeneración axonal y neuronal por agregación citoplasmática de TDP-43 (en la mayoría de casos), excitotoxicidad glutamatérgica, disfunción mitocondrial y transporte axonal alterado, con preservación típica de motoneuronas oculomotoras y del núcleo de Onuf.',
    affectedAnatomy: [
      'Giro precentral (corteza motora primaria)',
      'Tracto corticoespinal lateral y corticobulbar',
      'Núcleos motores bulbares (IX, X, XII)',
      'Asta anterior de la médula espinal',
    ],
    atlasQuery: 'Corticospinal tract',
    manifestations: [
      'Debilidad asimétrica progresiva sin déficit sensitivo primario',
      'Atrofia muscular, fasciculaciones y calambres (motoneurona inferior)',
      'Espasticidad, hiperreflexia y signo de Babinski (motoneurona superior)',
      'Disartria, disfagia, sialorrea y debilidad respiratoria',
    ],
    diagnostics:
      'Clínica según criterios Gold Coast/El Escorial respaldada por electromiografía (denervación activa y reinervación crónica en múltiples regiones) y RM para excluir mielopatía compresiva u otras causas tratables.',
    differentials: [
      'Mielopatía cervical espondilótica',
      'Neuropatía motora multifocal',
      'Miastenia grave bulbar',
      'Enfermedad de Kennedy (atrofia muscular espinobulbar)',
    ],
    managementPrinciples:
      'Unidades multidisciplinarias centradas en ventilación no invasiva oportuna, soporte nutricional (gastrostomía cuando proceda), fisioterapia, comunicación aumentativa y cuidados paliativos tempranos. Fármacos neuroprotectores aprobados (como inhibidores de glutamato o terapias génicas específicas) se evalúan según indicación especializada.',
    complications: [
      'Insuficiencia respiratoria hipercápnica progresiva',
      'Desnutrición, disfagia grave y aspiración',
      'Trombosis venosa por inmovilidad y contracturas',
    ],
    prognosis:
      'Supervivencia mediana de 3 a 5 años desde el inicio, usualmente limitada por falla ventilatoria; el inicio bulbar conlleva curso más rápido.',
    academicCase:
      'Varón de 59 años con debilidad progresiva en mano izquierda y atrofia tenar, fasciculaciones en lengua e hiperreflexia rotuliana bilateral con sensibilidad íntegra. La EMG confirma denervación aguda difusa.',
    evidence: 'consolidada',
    refIds: ['nbk-556151', 'nbk-544267', 'openstax-13-2'],
    reviewedAt: '2026-12-18',
    relatedModules: ['motor', 'spinal-cord', 'pathways', 'neuropathology'],
  },
  {
    id: 'huntington',
    name: 'Enfermedad de Huntington',
    category: 'Neurodegenerativas',
    definition:
      'Trastorno neurodegenerativo hereditario autosómico dominante caracterizado por la tríada de movimientos involuntarios (corea), deterioro cognitivo progresivo y alteraciones psiquiátricas.',
    classification:
      'Forma clásica del adulto (30–50 años) y forma juvenil o de Westphal (<20 años, predominio rígido-acinético); penetrancia completa con ≥40 repeticiones CAG.',
    epidemiology:
      'Prevalencia aproximada de 5–10 por 100 000 en poblaciones de ascendencia europea; menor en Asia y África.',
    etiology:
      'Expansión anormal del trinucleótido CAG en el gen HTT (cromosoma 4p16.3), que codifica la proteína huntingtina mutada con cola de poliglutamina.',
    riskFactors: [
      'Progenitor portador de alelo HTT expandido (50 % de riesgo de herencia)',
      'Mayor número de repeticiones CAG (inicio más temprano)',
      'Transmisión paterna (fenómeno de anticipación genética)',
    ],
    pathophysiology:
      'La huntingtina mutada forma agregados tóxicos que destruyen preferentemente neuronas espinosas medianas GABAérgicas de la vía indirecta en el estriado (caudado y putamen), liberando movimientos involuntarios por desinhibición talamocortical.',
    affectedAnatomy: [
      'Núcleo caudado y putamen (cuerpo estriado)',
      'Globo pálido externo',
      'Corteza prefrontal y motora',
      'Ventrículos laterales (dilatación ex vacuo)',
    ],
    atlasQuery: 'Caudate nucleus',
    manifestations: [
      'Corea progresiva, impersistencia motora y disartria',
      'Distonía, bradicinesia y rigidez en fases tardías o juveniles',
      'Disfunción ejecutiva y enlentecimiento psicomotor',
      'Depresión, irritabilidad, impulsividad y riesgo suicida',
    ],
    diagnostics:
      'Prueba genética molecular que cuantifica repeticiones CAG en HTT (≥40 confirmatorio; 36–39 penetrancia reducida), complementada con RM encefálica que revela atrofia bilateral de la cabeza del caudado.',
    differentials: [
      'Corea de Sydenham',
      'Discinesia tardía por neurolépticos',
      'Neuroacantocitosis y enfermedad de Wilson',
      'Enfermedades tipo Huntington (HDL1–4)',
    ],
    managementPrinciples:
      'No existe curación; el cuidado incluye asesoramiento genético, apoyo psiquiátrico, logopedia, nutrición hipercalórica y rehabilitación. Los moduladores de corea (inhibidores VMAT2 o antagonistas dopaminérgicos) y psicofármacos se seleccionan según balance beneficio-riesgo.',
    complications: [
      'Caídas graves, caquexia y disfagia',
      'Neumonía por aspiración y sepsis',
      'Depresión mayor y conducta suicida',
    ],
    prognosis:
      'Progresión inexorable durante 15 a 20 años tras el inicio motor en la forma del adulto; más rápida en la variante juvenil.',
    academicCase:
      'Hombre de 42 años con movimientos arrítmicos en dedos y cara, irritabilidad progresiva y deterioro laboral; su padre falleció con cuadro similar a los 55 años. La RM muestra aplanamiento del borde lateral de las astas frontales por atrofia caudada.',
    evidence: 'consolidada',
    refIds: ['nbk-559166', 'nbk-539894', 'openstax-13-2'],
    reviewedAt: '2026-12-18',
    relatedModules: ['deep-anatomy', 'motor', 'neurochemistry', 'neuropathology'],
  },
  {
    id: 'atrofia-multisistemica',
    name: 'Atrofia multisistémica (AMS)',
    category: 'Neurodegenerativas',
    definition:
      'Sinucleinopatía neurodegenerativa esporádica de rápida progresión que combina disfunción autonómica severa con parkinsonismo poco respondedor a levodopa y/o ataxia cerebelosa.',
    classification:
      'AMS-P (predominio parkinsoniano) y AMS-C (predominio cerebeloso); previamente descrita como síndromes de Shy-Drager, degeneración estriatonígrica y atrofia olivopontocerebelosa.',
    epidemiology:
      'Incidencia aproximada de 0,6–3 por 100 000 habitantes/año en mayores de 50 años; inicio típico entre 55 y 60 años sin claro predominio sexual.',
    etiology:
      'Esporádica y de causa primaria desconocida, vinculada a agregación anormal de alfa-sinucleína principalmente dentro de oligodendrocitos.',
    riskFactors: [
      'Edad en sexta década de la vida',
      'Trastorno de conducta del sueño REM previo',
      'Disfunción autonómica aislada temprana',
    ],
    pathophysiology:
      'Inclusiones citoplasmáticas gliales de alfa-sinucleína en oligodendrocitos (cuerpos de Papp-Lantos) que inducen degeneración secundaria de circuitos estriatonígricos, olivopontocerebelosos y núcleos autonómicos (columna intermediolateral y núcleo de Onuf).',
    affectedAnatomy: [
      'Putamen y sustancia negra',
      'Puente y pedúnculos cerebelosos medios',
      'Cerebelo y oliva inferior',
      'Columna intermediolateral medular',
    ],
    atlasQuery: 'Pons',
    manifestations: [
      'Hipotensión ortostática neurogénica grave e incontinencia urinaria precoz',
      'Parkinsonismo simétrico con escasa o transitoria respuesta dopaminérgica',
      'Ataxia de la marcha, dismetría y disartria escandida (AMS-C)',
      'Estridor laríngeo inspiratorio, anterocolis y signos piramidales',
    ],
    diagnostics:
      'Criterios clínicos MDS basados en disautonomía más parkinsonismo o ataxia. La RM encefálica puede exhibir el signo de la cruz pontina (“hot cross bun”), atrofia cerebelosa o ribete hiperintenso putaminal.',
    differentials: [
      'Enfermedad de Parkinson idiopática',
      'Parálisis supranuclear progresiva',
      'Ataxias espinocerebelosas hereditarias',
      'Fallo autonómico puro',
    ],
    managementPrinciples:
      'Soporte multidisciplinario dirigido a síntomas: medidas no farmacológicas para hipotensión ortostática (hidratación, compresión), manejo vesical, evaluación del sueño por estridor y rehabilitación. Las opciones presoras o dopaminérgicas de prueba se individualizan por especialista.',
    complications: [
      'Estridor laríngeo nocturno y muerte súbita durante el sueño',
      'Síncopes, caídas e infecciones urinarias recurrentes',
      'Disfagia severa y neumonía aspirativa',
    ],
    prognosis:
      'Progresión más acelerada que el Parkinson, con mediana de supervivencia habitual de 6 a 10 años desde el inicio sintomático.',
    academicCase:
      'Paciente de 58 años con ataxia progresiva, incontinencia urinaria temprana, mareo marcado al incorporarse y estridor nocturno. La RM cerebral revela atrofia pontocerebelosa y signo de la cruz en T2.',
    evidence: 'consolidada',
    refIds: ['nbk-470193', 'openstax-15-1', 'openstax-13-2'],
    reviewedAt: '2026-12-18',
    relatedModules: ['ans', 'motor', 'deep-anatomy', 'neuropathology'],
  },
  {
    id: 'paralisis-supranuclear-progresiva',
    name: 'Parálisis supranuclear progresiva (PSP)',
    category: 'Neurodegenerativas',
    definition:
      'Taupatía primaria de cuatro repeticiones (4R) que se manifiesta como parkinsonismo atípico con inestabilidad postural temprana, caídas hacia atrás y parálisis de la mirada vertical supranuclear.',
    classification:
      'Fenotipo clásico (síndrome de Richardson) y variantes (PSP-parkinsonismo, PSP con acinesia pura y congelación de la marcha, PSP corticobasal y PSP frontal).',
    epidemiology:
      'Prevalencia estimada de 5–7 por 100 000 habitantes; suele debutar alrededor de los 60–65 años.',
    etiology:
      'Mayormente esporádica; se asocia al haplotipo H1 del gen MAPT y raramente a mutaciones directas en MAPT.',
    riskFactors: [
      'Edad superior a 60 años',
      'Haplotipo H1 del gen MAPT',
      'Estrés oxidativo y factores ambientales en estudio',
    ],
    pathophysiology:
      'Acumulación neuronal y glial (astrocitos en penacho y ovillos globosos) de isoformas tau 4R que provocan atrofia marcada del tegmento mesencefálico, núcleo subtalámico, globo pálido interno y corteza frontal.',
    affectedAnatomy: [
      'Mesencéfalo y colículos superiores',
      'Globo pálido interno y núcleo subtalámico',
      'Núcleo dentado del cerebelo',
      'Corteza frontal y pedúnculos cerebelosos superiores',
    ],
    atlasQuery: 'Midbrain',
    manifestations: [
      'Caídas precoces no provocadas (frecuentemente hacia atrás)',
      'Parálisis supranuclear de la mirada vertical (inicialmente hacia abajo)',
      'Rigidez axial, retrocolis y expresión de asombro con retracción palpebral',
      'Disartria, disfagia temprana y disfunción ejecutiva frontal',
    ],
    diagnostics:
      'Criterios clínicos MDS-PSP basados en disfunción oculomotora, inestabilidad postural, acinesia y disfunción cognitiva. La RM sagital puede mostrar atrofia mesencefálica (“signo del colibrí”).',
    differentials: [
      'Enfermedad de Parkinson',
      'Degeneración corticobasal',
      'Atrofia multisistémica',
      'Hidrocefalia normotensiva y parkinsonismo vascular',
    ],
    managementPrinciples:
      'Rehabilitación intensiva de equilibrio y marcha, ayudas técnicas, adaptación ocular/prismas, evaluación precoz de la deglución y apoyo neuropsicológico. Las intervenciones farmacológicas (ensayo dopaminérgico o toxina botulínica para blefaroespasmo) se individualizan con beneficio sintomático limitado.',
    complications: [
      'Fracturas por caídas recurrentes',
      'Neumonía por aspiración por disfagia severa',
      'Inmovilidad y úlceras por presión',
    ],
    prognosis:
      'Curso progresivo con dependencia funcional en pocos años y supervivencia mediana cercana a 6–8 años desde el debut.',
    academicCase:
      'Varón de 67 años con múltiples caídas hacia atrás en el último año, dificultad para leer o bajar escaleras por limitación de la mirada vertical inferior (que cede con la maniobra oculocefálica) y rigidez axial. La RM sagital exhibe signo del colibrí.',
    evidence: 'consolidada',
    refIds: ['nbk-470193', 'nbk-470353', 'openstax-13-2'],
    reviewedAt: '2026-12-18',
    relatedModules: ['motor', 'cranial-nerves', 'neuro-exam', 'neuropathology'],
  },
  {
    id: 'degeneracion-corticobasal',
    name: 'Degeneración corticobasal (DCB)',
    category: 'Neurodegenerativas',
    definition:
      'Taupatía 4R rara y marcadamente asimétrica que cursa clásicamente con síndrome corticobasal: signos extrapiramidales unilaterales combinados con disfunción cortical parietofrontal.',
    classification:
      'Fenotipos clínicos asociados a patología DCB: síndrome corticobasal clásico, síndrome frontal conductual-espacial, afasia progresiva no fluente y síndrome tipo PSP.',
    epidemiology:
      'Prevalencia estimada de 1–5 por 100 000 habitantes; inicio habitual entre 60 y 70 años.',
    etiology:
      'Predominantemente esporádica, asociada al haplotipo H1 de MAPT; el diagnóstico definitivo de DCB es neuropatológico.',
    riskFactors: [
      'Edad mayor de 60 años',
      'Haplotipo H1 del gen MAPT',
      'Variabilidad genética en estudio',
    ],
    pathophysiology:
      'Depósito asimétrico de proteína tau 4R en neuronas (neuronas balonizadas acromáticas) y astrocitos (placas astrocíticas), afectando corteza frontoparietal, sustancia blanca subcortical y ganglios basales.',
    affectedAnatomy: [
      'Corteza frontoparietal asimétrica',
      'Ganglios basales (sustancia negra y estriado)',
      'Tálamo y cuerpo calloso',
      'Pedúnculo cerebral ipsilateral',
    ],
    atlasQuery: 'Superior parietal lobule',
    manifestations: [
      'Rigidez, acinesia y distonía focal marcadamente asimétricas',
      'Apraxia ideomotora unilateral y mioclonías reflejas',
      'Fenómeno del miembro ajeno (“alien limb”)',
      'Pérdida sensitiva cortical (agrafestesia, astereognosia)',
    ],
    diagnostics:
      'Diagnóstico clínico de síndrome corticobasal respaldado por RM (atrofia cortical frontoparietal asimétrica) y PET-FDG (hipometabolismo asimétrico), descartando causas miméticas (como Alzheimer atípico o enfermedad priónica).',
    differentials: [
      'Enfermedad de Alzheimer de presentación corticobasal',
      'Parálisis supranuclear progresiva',
      'Degeneración lobar frontotemporal (TDP-43)',
      'Enfermedad de Creutzfeldt-Jakob',
    ],
    managementPrinciples:
      'Terapia ocupacional, fisioterapia, logopedia y soporte familiar. Las opciones sintomáticas para distonía, mioclonías o rigidez son de eficacia parcial y requieren manejo neurológico individualizado.',
    complications: [
      'Pérdida funcional completa de una extremidad y contracturas',
      'Disfagia, desnutrición y aspiración',
      'Infecciones intercurrentes e inmovilidad',
    ],
    prognosis:
      'Evolución progresiva e incapacitante con mediana de supervivencia de 6 a 8 años desde el inicio.',
    academicCase:
      'Mujer de 65 años con torpeza progresiva en brazo izquierdo, postura distónica fija, incapacidad para imitar gestos con esa mano y sensación de que la extremidad realiza movimientos autónomos. La RM muestra atrofia frontoparietal derecha.',
    evidence: 'consolidada',
    refIds: ['nbk-470193', 'nbk-537247', 'nbk-538496'],
    reviewedAt: '2026-12-18',
    relatedModules: ['motor', 'sensory', 'lesion-lab', 'neuropathology'],
  },

  // === VASCULARES (9) ===
  {
    id: 'acv-isquemico-acm',
    name: 'ACV isquémico de la arteria cerebral media (ACM)',
    category: 'Vasculares',
    definition:
      'Infarto cerebral agudo por oclusión trombótica o embólica de la ACM o sus ramas, que compromete la mayor parte de la convexidad lateral hemisférica y estructuras profundas lenticuloestriadas.',
    classification:
      'Territorio total (M1), división superior (frontoparietal), división inferior (temporoparietal) y ramas profundas lenticuloestriadas; estratificación etiológica TOAST y clínica NIHSS.',
    epidemiology:
      'Territorio vascular más frecuentemente afectado en el ictus isquémico (hasta 50–60 % de los casos).',
    etiology:
      'Cardioembolia (fibrilación auricular), aterotrombosis de gran vaso (carótida interna o M1), disección arterial o estados protrombóticos.',
    riskFactors: [
      'Hipertensión arterial crónica',
      'Fibrilación auricular y cardiopatía estructural',
      'Diabetes mellitus, dislipidemia y tabaquismo',
      'Estenosis carotídea aterosclerótica',
    ],
    pathophysiology:
      'La caída crítica del flujo sanguíneo cerebral genera un núcleo isquémico irreversible rodeado por una penumbra salvable; el fallo de ATP desencadena despolarización, excitotoxicidad por glutamato, sobrecarga de calcio y edema citotóxico.',
    affectedAnatomy: [
      'Corteza motora y sensitiva lateral (cara y miembro superior)',
      'Áreas de Broca y Wernicke (hemisferio dominante)',
      'Corteza parietal no dominante y radiaciones ópticas',
      'Putamen y brazo posterior de la cápsula interna (ramas M1)',
    ],
    atlasQuery: 'Middle cerebral artery',
    manifestations: [
      'Hemiparesia e hipoestesia contralaterales de predominio faciobraquial',
      'Afasia (Broca, Wernicke o global) en hemisferio dominante',
      'Heminegligencia contralateral en hemisferio no dominante',
      'Desviación oculocefálica conjugada hacia la lesión y hemianopsia homónima',
    ],
    diagnostics:
      'TC craneal sin contraste urgente para descartar hemorragia, escala NIHSS, angio-TC para identificar oclusión de gran vaso y RM/perfusión en ventanas extendidas. Estudio etiológico cardíaco y carotídeo posterior.',
    differentials: [
      'Hemorragia intracerebral',
      'Hipoglucemia aguda',
      'Migraña hemipléjica y parálisis posictal de Todd',
      'Tumor cerebral con sangrado',
    ],
    managementPrinciples:
      'Emergencia tiempo-dependiente (“tiempo es cerebro”): activación de código ictus, estabilización hemodinámica y glucémica, y valoración urgente de trombólisis intravenosa o trombectomía mecánica según ventanas e imagen. Prevención secundaria y rehabilitación temprana.',
    complications: [
      'Infarto maligno de ACM con edema y herniación transtentorial',
      'Transformación hemorrágica',
      'Disfagia, neumonía, espasticidad y epilepsia posictus',
    ],
    prognosis:
      'Depende de la rapidez de reperfusión, volumen del núcleo isquémico, circulación colateral y NIHSS inicial; causa principal de discapacidad adquirida en adultos.',
    academicCase:
      'Paciente de 70 años con fibrilación auricular que presenta súbitamente hemiplejia derecha de predominio faciobraquial, afasia global y desviación ocular a la izquierda (NIHSS 18). La TC inicial descarta hemorragia y muestra signo de la ACM hiperdensa izquierda.',
    evidence: 'consolidada',
    refIds: ['nbk-556132', 'nbk-499997', 'nbk-534861'],
    reviewedAt: '2026-12-18',
    relatedModules: ['vascular', 'lesion-lab', 'neuroradiology', 'neuro-clinic'],
  },
  {
    id: 'acv-isquemico-aca',
    name: 'ACV isquémico de la arteria cerebral anterior (ACA)',
    category: 'Vasculares',
    definition:
      'Infarto cerebral por oclusión de la ACA (segmentos A1 o A2), que irriga la cara medial de los lóbulos frontal y parietal y la mayor parte del cuerpo calloso.',
    classification:
      'Afectación precomunicante (A1, a menudo compensada por la arteria comunicante anterior) o poscomunicante (A2, pericallosa y callosomarginal).',
    epidemiology:
      'Infrecuente en forma aislada; representa menos del 3 % de todos los ictus isquémicos.',
    etiology:
      'Embolia cardioembólica o arterio-arterial, aterosclerosis local, vasoespasmo tras hemorragia subaracnoidea o disección.',
    riskFactors: [
      'Hipertensión arterial y aterosclerosis',
      'Fibrilación auricular',
      'Vasoespasmo por rotura aneurismática de comunicante anterior',
      'Diabetes mellitus y tabaquismo',
    ],
    pathophysiology:
      'Interrupción del flujo hacia el lobulillo paracentral, área motora suplementaria, corteza prefrontal medial y rodilla/cuerpo del cuerpo calloso, generando isquemia del homúnculo del miembro inferior y circuitos motivacionales.',
    affectedAnatomy: [
      'Lobulillo paracentral (corteza motora y sensitiva del miembro inferior)',
      'Corteza prefrontal medial y cíngulo anterior',
      'Área motora suplementaria',
      'Dos tercios anteriores del cuerpo calloso',
    ],
    atlasQuery: 'Anterior cerebral artery',
    manifestations: [
      'Hemiparesia e hipoestesia contralaterales de predominio crural',
      'Abulia, apatía y mutismo acinético (en infartos bilaterales)',
      'Incontinencia urinaria por lesión del lobulillo paracentral',
      'Reflejos de liberación frontal (prensión) y apraxia de la marcha',
    ],
    diagnostics:
      'TC craneal sin contraste urgente para excluir hemorragia, angio-TC y RM con difusión (DWI) que delimita con alta sensibilidad la isquemia cortical medial.',
    differentials: [
      'Mielopatía aguda compresiva (en presentaciones crurales bilaterales)',
      'Trombosis del seno sagital superior',
      'Meningioma parasagital',
      'Infarto de arteria cerebral media',
    ],
    managementPrinciples:
      'Manejo agudo de ictus isquémico (estabilización, valoración de reperfusión dentro de criterios vigentes), prevención secundaria vascular y rehabilitación motora y neuroconductual.',
    complications: [
      'Síndrome de desconexión callosa (apraxia ideomotora izquierda)',
      'Incontinencia persistente e infecciones urinarias',
      'Dependencia por abulia severa y caídas',
    ],
    prognosis:
      'Generalmente más favorable que los infartos extensos de ACM en mortalidad, aunque la recuperación motora crural y la apatía pueden limitar la independencia.',
    academicCase:
      'Varón de 66 años hipertenso con debilidad aguda de la pierna izquierda, leve pérdida sensitiva distal, apatía marcada y pérdida de control esfinteriano. La RM-DWI confirma infarto en la cara medial frontoparietal derecha.',
    evidence: 'consolidada',
    refIds: ['nbk-499997', 'nbk-534861', 'nbk-537247'],
    reviewedAt: '2026-12-18',
    relatedModules: ['vascular', 'lesion-lab', 'motor', 'neuroradiology'],
  },
  {
    id: 'acv-isquemico-acp',
    name: 'ACV isquémico de la arteria cerebral posterior (ACP)',
    category: 'Vasculares',
    definition:
      'Infarto isquémico de la circulación posterior debido a oclusión de la ACP, que irriga el lóbulo occipital, la cara inferomedial temporal, el tálamo posterior y parte del mesencéfalo.',
    classification:
      'Ramas corticales superficiales (occipital/temporal) y ramas perforantes profundas (talamoperforantes y talamogeniculadas).',
    epidemiology:
      'Corresponde aproximadamente al 5–10 % de los accidentes cerebrovasculares isquémicos.',
    etiology:
      'Cardioembolia, embolia arterio-arterial desde el sistema vertebrobasilar y aterosclerosis intracraneal; raramente infarto migratorio o disección vertebral.',
    riskFactors: [
      'Hipertensión arterial y diabetes mellitus',
      'Cardiopatía embolígena (fibrilación auricular)',
      'Aterosclerosis vertebrobasilar y tabaquismo',
      'Disección de arteria vertebral',
    ],
    pathophysiology:
      'La oclusión compromete la corteza visual primaria (calcarina), frecuentemente preservando la mácula por irrigación colateral de la ACM; la afectación del esplenio calloso izquierdo u occipital produce síndromes de desconexión visual.',
    affectedAnatomy: [
      'Corteza calcarina (lóbulo occipital)',
      'Lóbulo temporal inferomedial e hipocampo posterior',
      'Esplenio del cuerpo calloso',
      'Tálamo posterior y pedúnculo cerebral (ramas perforantes)',
    ],
    atlasQuery: 'Posterior cerebral artery',
    manifestations: [
      'Hemianopsia homónima contralateral con respeto macular frecuente',
      'Alexia sin agrafia (lesión occipital izquierda y esplenio calloso)',
      'Agnosia visual, prosopagnosia o ceguera cortical (bilateral)',
      'Déficit de memoria (temporal medial) o síndrome talámico doloroso',
    ],
    diagnostics:
      'TC sin contraste urgente, angio-TC vertebrobasilar y RM cerebral con difusión (de elección en fosa posterior y territorio occipital por menor artefacto).',
    differentials: [
      'Aura migrañosa visual prolongada',
      'Hemorragia lobar occipital',
      'Síndrome de encefalopatía posterior reversible (PRES)',
      'Crisis focales occipitales',
    ],
    managementPrinciples:
      'Protocolo de ictus agudo con evaluación de terapias de reperfusión en casos elegibles, control de factores de riesgo cerebrovascular, prevención secundaria y rehabilitación visual compensatoria.',
    complications: [
      'Dolor neuropático central post-ictus (síndrome de Déjerine-Roussy)',
      'Ceguera cortical (síndrome de Anton si cursa con anosognosia)',
      'Limitación para conducción y caídas',
    ],
    prognosis:
      'Mortalidad menor que la oclusión basilar; los defectos campimétricos suelen mejorar parcialmente en los primeros meses.',
    academicCase:
      'Paciente de 68 años con pérdida súbita del hemicampo visual derecho e incapacidad para leer palabras escritas, aunque logra escribir oraciones coherentes al dictado. La RM-DWI muestra infarto occipital izquierdo con extensión al esplenio calloso.',
    evidence: 'consolidada',
    refIds: ['nbk-499997', 'nbk-534861', 'nbk-538496'],
    reviewedAt: '2026-12-18',
    relatedModules: ['vascular', 'sensory', 'lesion-lab', 'neuroradiology'],
  },
  {
    id: 'infarto-lacunar',
    name: 'Infarto lacunar',
    category: 'Vasculares',
    definition:
      'Infarto subcortical pequeño (<15–20 mm de diámetro) secundario a oclusión de una única arteria perforante profunda, caracterizado por ausencia de signos corticales.',
    classification:
      'Síndromes lacunares clásicos: motor puro, sensitivo puro, sensitivomotor, disartria-mano torpe y hemiparesia atáxica.',
    epidemiology:
      'Representa cerca del 20–25 % de todos los accidentes cerebrovasculares isquémicos.',
    etiology:
      'Enfermedad de pequeño vaso cerebral por lipohialinosis y necrosis fibrinoide inducidas por hipertensión crónica, o microateromatosis en el origen de la perforante.',
    riskFactors: [
      'Hipertensión arterial crónica mal controlada',
      'Diabetes mellitus',
      'Edad avanzada y tabaquismo',
      'Arteriopatías hereditarias (CADASIL)',
    ],
    pathophysiology:
      'El estrechamiento arteriolar progresivo de vasos terminales sin colaterales (lenticuloestriadas, talamoperforantes o paramedianas pontinas) provoca isquemia focal en haces compactos de sustancia blanca o núcleos profundos.',
    affectedAnatomy: [
      'Brazo posterior de la cápsula interna',
      'Corona radiada y núcleo ventral posterolateral del tálamo',
      'Base del puente',
      'Ganglios basales (putamen y caudado)',
    ],
    atlasQuery: 'Lateral striate branches',
    manifestations: [
      'Hemiparesia motora pura proporcional sin afasia ni negligencia',
      'Hipoestesia sensitiva pura contralateral (lesión talámica)',
      'Hemiparesia atáxica (puente o cápsula interna)',
      'Disartria-mano torpe con déficit motor leve',
    ],
    diagnostics:
      'TC inicial para descartar hemorragia (frecuentemente normal en fase hiperaguda) y RM-DWI para confirmar la lesión profunda aguda y valorar carga crónica de enfermedad de pequeño vaso.',
    differentials: [
      'Hemorragia hipertensiva pequeña',
      'Infarto cortical embólico pequeño',
      'Placa desmielinizante aguda',
      'Espacios perivasculares dilatados de Virchow-Robin',
    ],
    managementPrinciples:
      'Elegibilidad para reperfusión aguda si produce déficit incapacitante y cumple criterios; prevención secundaria enfocada en control estricto pero progresivo de presión arterial, glucemia, lípidos y terapia antitrombótica guiada por guías.',
    complications: [
      'Recurrencia de infartos y estado lacunar',
      'Deterioro cognitivo y demencia vascular subcortical',
      'Parálisis pseudobulbar y trastorno de la marcha',
    ],
    prognosis:
      'Mejor pronóstico funcional a corto plazo que los infartos de gran vaso, pero alto riesgo acumulado de recurrencia y deterioro cognitivo sin control tensional.',
    academicCase:
      'Varón de 62 años con hipertensión de larga data que inicia debilidad proporcionada en cara, brazo y pierna derechos sin alteración sensitiva, visual ni del lenguaje. La RM-DWI detecta un foco isquémico de 8 mm en el brazo posterior de la cápsula interna izquierda.',
    evidence: 'consolidada',
    refIds: ['nbk-499997', 'nbk-534861', 'openstax-13-3'],
    reviewedAt: '2026-12-18',
    relatedModules: ['vascular', 'pathways', 'lesion-lab', 'neuroradiology'],
  },
  {
    id: 'ataque-isquemico-transitorio',
    name: 'Ataque isquémico transitorio (AIT)',
    category: 'Vasculares',
    definition:
      'Episodio breve de disfunción neurológica focal causado por isquemia cerebral, medular o retiniana sin evidencia de infarto tisular agudo en la neuroimagen.',
    classification:
      'Según territorio (carotídeo/hemisférico, retiniano como amaurosis fugaz o vertebrobasilar) y estratificación de riesgo temprano (escala ABCD2 como apoyo, no excluyente).',
    epidemiology:
      'Incidencia aproximada de 0,5–1 por 1000 habitantes/año; precede aproximadamente al 15–20 % de los ictus isquémicos.',
    etiology:
      'Mismos mecanismos que el ictus isquémico: microembolia arterio-arterial desde placa carotídea, cardioembolia, enfermedad de pequeño vaso o hipoperfusión en estenosis crítica.',
    riskFactors: [
      'Hipertensión arterial y diabetes mellitus',
      'Estenosis carotídea y fibrilación auricular',
      'Dislipidemia y tabaquismo',
      'AIT previo o enfermedad coronaria',
    ],
    pathophysiology:
      'Reducción temporal del flujo sanguíneo cerebral que suspende la actividad eléctrica neuronal sin alcanzar el umbral irreversible de necrosis; la recanalización espontánea restaura la función.',
    affectedAnatomy: [
      'Territorio carotídeo (ACM y arteria oftálmica)',
      'Territorio vertebrobasilar',
      'Polígono de Willis',
      'Arterias perforantes profundas',
    ],
    atlasQuery: 'Internal carotid artery',
    manifestations: [
      'Hemiparesia o hipoestesia unilateral transitoria (minutos a <1 h)',
      'Afasia o disartria súbita completamente reversible',
      'Amaurosis fugaz (pérdida visual monocular en cortina)',
      'Vértigo con diplopía o ataxia en territorio posterior',
    ],
    diagnostics:
      'Evaluación urgente (equivalente a urgencia neurovascular): RM-DWI preferida para confirmar ausencia de infarto agudo, imagen vascular carotídea/intracraneal, ECG/Holter y analítica metabólica.',
    differentials: [
      'Ictus isquémico menor (con DWI positiva)',
      'Aura migrañosa (progresión gradual en minutos)',
      'Crisis epiléptica focal transitoria',
      'Hipoglucemia o síncope vasovagal',
    ],
    managementPrinciples:
      'No se debe diferir el estudio por la resolución sintomática. Se indica prevención secundaria rápida (terapia antiagregante o anticoagulante según etiología, control de lípidos y presión arterial) y valoración de revascularización carotídea en estenosis sintomática significativa.',
    complications: [
      'Ictus isquémico establecido (máximo riesgo en las primeras 48 horas a 7 días)',
      'Infarto de miocardio concomitante',
      'Eventos embólicos recurrentes',
    ],
    prognosis:
      'La intervención temprana en clínicas rápidas de AIT reduce drásticamente el riesgo de ictus a 90 días.',
    academicCase:
      'Mujer de 60 años con episodio de 15 minutos de pérdida visual monocular izquierda acompañada de parestesias en mano derecha, con exploración completamente normal al llegar a urgencias. La ecografía Doppler identifica estenosis carotídea interna izquierda severa.',
    evidence: 'consolidada',
    refIds: ['nbk-499997', 'nbk-534861', 'openstax-13-3'],
    reviewedAt: '2026-12-18',
    relatedModules: ['vascular', 'neuro-clinic', 'neuropathology'],
  },
  {
    id: 'hemorragia-intracerebral',
    name: 'Hemorragia intracerebral',
    category: 'Vasculares',
    definition:
      'Extravasación aguda de sangre directamente en el parénquima encefálico por rotura de un vaso cerebral, con formación de hematoma y lesión tisular secundaria.',
    classification:
      'Primaria (hipertensiva profunda o angiopatía amiloide cerebral lobar) y secundaria (malformaciones vasculares, anticoagulación, tumores, vasculitis o trombosis venosa).',
    epidemiology:
      'Representa el 10–15 % de todos los ictus, pero concentra una proporción desproporcionadamente alta de mortalidad y discapacidad.',
    etiology:
      'Rotura de arterias perforantes debilitadas por hipertensión (putamen, tálamo, puente, cerebelo) o de vasos corticales/leptomeníngeos en angiopatía amiloide cerebral en ancianos.',
    riskFactors: [
      'Hipertensión arterial crónica (factor principal)',
      'Uso de anticoagulantes y consumo excesivo de alcohol',
      'Angiopatía amiloide cerebral y edad avanzada',
      'Malformaciones vasculares y simpatomiméticos',
    ],
    pathophysiology:
      'El efecto de masa del hematoma eleva la presión intracraneal y destruye parénquima; la expansión temprana y los productos de degradación sanguínea inducen inflamación, ruptura de la barrera hematoencefálica y edema perihematoma.',
    affectedAnatomy: [
      'Putamen y cápsula interna (localización más frecuente)',
      'Tálamo y sustancia blanca lobar',
      'Puente y hemisferios cerebelosos',
      'Sistema ventricular (extensión intraventricular)',
    ],
    atlasQuery: 'Putamen',
    manifestations: [
      'Déficit neurológico focal súbito que progresa en minutos u horas',
      'Cefalea intensa, náuseas y vómitos',
      'Deterioro del nivel de conciencia (hipertensión intracraneal)',
      'Signos específicos según sitio (ataxia y compresión troncoencefálica si es cerebelosa)',
    ],
    diagnostics:
      'TC craneal sin contraste urgente (hiperdensidad parenquimatosa inmediata), angio-TC para descartar causas estructurales o signo de extravasación (“spot sign”), y perfil de coagulación completo.',
    differentials: [
      'ACV isquémico agudo',
      'Hemorragia subaracnoidea con hematoma asociado',
      'Transformación hemorrágica de infarto o tumor',
      'Trombosis venosa cerebral hemorrágica',
    ],
    managementPrinciples:
      'Emergencia neurológica en unidad de cuidados intensivos/ictus: protección de vía aérea, control cuidadoso y protocolizado de la presión arterial, reversión rápida de anticoagulación si existe, manejo de presión intracraneal y valoración neuroquirúrgica urgente en hemorragias cerebelosas con compresión o hidrocefalia.',
    complications: [
      'Expansión del hematoma en las primeras 24 horas',
      'Hemorragia intraventricular e hidrocefalia aguda',
      'Herniación cerebral y crisis epilépticas agudas',
    ],
    prognosis:
      'Mortalidad a 30 días elevada (30–50 %), determinada por volumen del hematoma, puntuación de Glasgow inicial, edad, localización infratentorial y extensión intraventricular.',
    academicCase:
      'Hombre de 69 años hipertenso con cefalea súbita, vómitos, hemiplejia izquierda progresiva y somnolencia (Glasgow 11). La TC sin contraste evidencia una colección hiperdensa en el putamen derecho con edema incipiente.',
    evidence: 'consolidada',
    refIds: ['nbk-559173', 'nbk-513298', 'openstax-13-3'],
    reviewedAt: '2026-12-18',
    relatedModules: ['vascular', 'neuroradiology', 'neuro-clinic', 'neuropathology'],
  },
  {
    id: 'hemorragia-subaracnoidea',
    name: 'Hemorragia subaracnoidea (HSA)',
    category: 'Vasculares',
    definition:
      'Presencia aguda de sangre en el espacio subaracnoideo (entre piamadre y aracnoides), donde circula el líquido cefalorraquídeo, habitualmente por rotura de un aneurisma sacular.',
    classification:
      'Traumática (la más común en general) o espontánea/no traumática (85 % aneurismática, 10 % perimesencefálica no aneurismática); graduación clínica de Hunt-Hess/WFNS y radiológica de Fisher modificada.',
    epidemiology:
      'La HSA aneurismática supone ~5 % de todos los ictus, con pico entre 40 y 60 años y leve predominio femenino.',
    etiology:
      'Rotura de aneurismas saculares en bifurcaciones del polígono de Willis (comunicante anterior, comunicante posterior, bifurcación de ACM); menos frecuente por MAV o disección.',
    riskFactors: [
      'Tabaquismo e hipertensión arterial',
      'Historia familiar de aneurismas intracraneales',
      'Poliquistosis renal autosómica dominante y trastornos del tejido conectivo',
      'Consumo excesivo de alcohol o simpaticomiméticos',
    ],
    pathophysiology:
      'La sangre arterial irrumpe a alta presión en las cisternas basales, elevando bruscamente la presión intracraneal y reduciendo la perfusión cerebral; la oxihemoglobina induce irritación meníngea y vasoespasmo arterial tardío.',
    affectedAnatomy: [
      'Espacio subaracnoideo y cisternas basales',
      'Arteria comunicante anterior y polígono de Willis',
      'Arteria comunicante posterior (cercana al PC III)',
      'Sistema ventricular y vellosidades aracnoideas',
    ],
    atlasQuery: 'Anterior communicating artery',
    manifestations: [
      'Cefalea en trueno de inicio hiperagudo (“la peor de la vida”)',
      'Rigidez de nuca, fotofobia, náuseas y vómitos',
      'Pérdida transitoria de conciencia o confusión',
      'Parálisis del PC III (aneurisma de comunicante posterior)',
    ],
    diagnostics:
      'TC craneal sin contraste urgente (sensibilidad >95 % en las primeras 6 horas). Si es negativa con alta sospecha, punción lumbar buscando xantocromía. Angio-TC o angiografía cerebral digital para localizar el aneurisma.',
    differentials: [
      'Meningitis aguda',
      'Síndrome de vasoconstricción cerebral reversible',
      'Trombosis de senos venosos cerebrales',
      'Disección arterial cervical y apoplejía hipofisaria',
    ],
    managementPrinciples:
      'Urgencia neurocrítica: estabilización, control tensional hasta asegurar el aneurisma, exclusión temprana mediante embolización endovascular o clipaje quirúrgico, prevención de isquemia cerebral tardía y monitorización con Doppler transcraneal.',
    complications: [
      'Resangrado (mayor riesgo en las primeras 24–72 horas)',
      'Vasoespasmo e isquemia cerebral tardía (días 3–14)',
      'Hidrocefalia aguda o crónica e hiponatremia (SIADH o síndrome pierde-sal)',
    ],
    prognosis:
      'Alta morbimortalidad (mortalidad acumulada cercana al 25–40 %); la gravedad neurológica inicial y la prevención del resangrado y vasoespasmo determinan la evolución.',
    academicCase:
      'Mujer de 48 años fumadora con cefalea explosiva durante un esfuerzo, seguida de vómitos, fotofobia y rigidez nucal. La TC craneal revela sangre hiperdensa en las cisternas supraselares y cisuras de Silvio.',
    evidence: 'consolidada',
    refIds: ['nbk-559173', 'nbk-534861', 'openstax-13-3'],
    reviewedAt: '2026-12-18',
    relatedModules: ['vascular', 'csf', 'neuroradiology', 'neuro-clinic'],
  },
  {
    id: 'trombosis-senos-venosos',
    name: 'Trombosis de senos venosos cerebrales',
    category: 'Vasculares',
    definition:
      'Oclusión trombótica de los senos venosos durales o de las venas cerebrales corticales/profundas, que dificulta el drenaje venoso y la reabsorción del líquido cefalorraquídeo.',
    classification:
      'Aguda, subaguda o crónica; según localización (seno sagital superior, transverso/sigmoideo, recto o cavernoso) y etiología (séptica o aséptica).',
    epidemiology:
      'Representa 0,5–1 % de todos los ictus; afecta predominantemente a adultos jóvenes (<50 años) y mujeres en edad fértil.',
    etiology:
      'Estados protrombóticos hereditarios o adquiridos, embarazo/puerperio, anticonceptivos con estrógenos, neoplasias, deshidratación grave o infecciones parameníngeas (otitis, sinusitis).',
    riskFactors: [
      'Embarazo, puerperio y anticoncepción hormonal combinada',
      'Trombofilias (factor V Leiden, déficit de proteína C/S, síndrome antifosfolípido)',
      'Infecciones craneofaciales (mastoiditis, sinusitis)',
      'Cáncer activo, deshidratación y traumatismo craneal',
    ],
    pathophysiology:
      'La obstrucción del drenaje eleva la presión venosa y capilar, originando edema vasogénico, congestión parenquimatosa e infartos venosos con alta tendencia hemorrágica; además reduce la absorción de LCR en las granulaciones aracnoideas.',
    affectedAnatomy: [
      'Seno sagital superior',
      'Senos transverso y sigmoideo',
      'Seno cavernoso (cercano a PC III, IV, V1/V2 y VI)',
      'Venas cerebrales internas y parénquima parasagital',
    ],
    atlasQuery: 'Superior sagittal sinus',
    manifestations: [
      'Cefalea subaguda progresiva (síntoma más frecuente) con signos de hipertensión intracraneal',
      'Papiledema y diplopía (parálisis del PC VI)',
      'Crisis epilépticas focales o bilaterales',
      'Déficits focales que no respetan territorios arteriales clásicos',
    ],
    diagnostics:
      'Venografía por RM o por TC (estándares diagnósticos). La TC simple puede mostrar el signo del cordón o del triángulo denso; la TC con contraste el signo del delta vacío en el seno sagital superior.',
    differentials: [
      'Hipertensión intracraneal idiopática',
      'Hemorragia subaracnoidea',
      'ACV isquémico arterial y absceso cerebral',
      'Meningitis aguda o subaguda',
    ],
    managementPrinciples:
      'Anticoagulación sistémica terapéutica (incluso ante infarto venoso hemorrágico, tras valoración médica), tratamiento de la causa subyacente (antibióticos en formas sépticas), control de crisis epilépticas y de la hipertensión intracraneal.',
    complications: [
      'Infarto venoso hemorrágico y edema cerebral severo',
      'Pérdida visual por papiledema persistente',
      'Estado epiléptico y tromboembolismo pulmonar',
    ],
    prognosis:
      'Generalmente favorable con diagnóstico y tratamiento oportunos (~80 % logra independencia funcional); peor en coma inicial, afectación del sistema venoso profundo o neoplasia.',
    academicCase:
      'Mujer de 29 años en posparto con cefalea progresiva de cinco días, papiledema bilateral y una crisis focal en pierna derecha seguida de paresia. La angio-RM venosa confirma defecto de repleción en el seno sagital superior.',
    evidence: 'consolidada',
    refIds: ['openstax-13-3', 'nbk-499997', 'nbk-559173'],
    reviewedAt: '2026-12-18',
    relatedModules: ['vascular', 'csf', 'neuroradiology', 'neuropathology'],
  },
  {
    id: 'malformacion-arteriovenosa',
    name: 'Malformación arteriovenosa cerebral (MAV)',
    category: 'Vasculares',
    definition:
      'Anomalía vascular consistente en un ovillo (nido) de conexiones directas entre arterias y venas cerebrales sin red capilar intermedia de amortiguación.',
    classification:
      'Estratificación quirúrgica de Spetzler-Martin (tamaño del nido, drenaje venoso profundo y elocuencia del parénquima adyacente).',
    epidemiology:
      'Prevalencia estimada de 10–18 por 100 000 adultos; suele diagnosticarse entre los 20 y 40 años.',
    etiology:
      'Mayormente esporádica de desarrollo congénito/postnatal temprano con mutaciones somáticas en la vía RAS/MAPK (como KRAS); un subgrupo se asocia a telangiectasia hemorrágica hereditaria.',
    riskFactors: [
      'Telangiectasia hemorrágica hereditaria (Rendu-Osler-Weber)',
      'Hemorragia previa (principal predictor de resangrado)',
      'Drenaje venoso profundo exclusivo o aneurisma intranidal',
    ],
    pathophysiology:
      'La ausencia de lecho capilar genera derivaciones de alto flujo y baja resistencia que someten a las venas de drenaje a hipertensión arterializada, predisponiendo a rotura, gliosis epileptógena o fenómeno de robo vascular.',
    affectedAnatomy: [
      'Parénquima supratentorial (lóbulo parietal, frontal o temporal)',
      'Arterias nutricias piales (frecuentemente ACM)',
      'Venas de drenaje corticales o profundas',
      'Fosa posterior (menor frecuencia)',
    ],
    atlasQuery: 'Middle cerebral artery',
    manifestations: [
      'Hemorragia intracerebral o subaracnoidea en adultos jóvenes (~50 % de debut)',
      'Crisis epilépticas focales recurrentes',
      'Cefalea focal persistente de carácter pulsátil',
      'Déficits neurológicos focales progresivos por robo o efecto de masa',
    ],
    diagnostics:
      'RM cerebral (vacíos de flujo serpiginosos en “bolsa de gusanos”), angio-TC y angiografía cerebral por sustracción digital (estándar de referencia para arquitectura vascular y aneurismas asociados).',
    differentials: [
      'Cavernoma cerebral (malformación de bajo flujo)',
      'Fístula arteriovenosa dural',
      'Anomalía venosa del desarrollo',
      'Tumor cerebral hipervascular',
    ],
    managementPrinciples:
      'Decisión multidisciplinaria comparando riesgo natural de rotura frente a riesgo intervencionista: en MAV no rotas suele valorarse manejo conservador/seguimiento; en MAV rotas o de alto riesgo se combinan microcirugía, embolización endovascular o radiocirugía estereotáctica.',
    complications: [
      'Hemorragia intraparenquimatosa o intraventricular',
      'Epilepsia farmacorresistente',
      'Déficits focales residuales e hidrocefalia',
    ],
    prognosis:
      'Riesgo anual aproximado de sangrado de 2–4 % en MAV no rotas (mayor tras una hemorragia previa); la obliteración completa elimina el riesgo de rotura.',
    academicCase:
      'Joven de 26 años sin hipertensión que acude por una crisis focal motora izquierda y cefalea previa recurrente. La RM demuestra múltiples vacíos de flujo en el lóbulo parietal derecho compatibles con un nido arteriovenoso.',
    evidence: 'consolidada',
    refIds: ['nbk-559173', 'openstax-13-3', 'nbk-534861'],
    reviewedAt: '2026-12-18',
    relatedModules: ['vascular', 'neuroradiology', 'neuropathology'],
  },

  // === EPILEPSIAS (7) ===
  {
    id: 'epilepsia-lobulo-temporal-mesial',
    name: 'Epilepsia del lóbulo temporal mesial',
    category: 'Epilepsias',
    definition:
      'Síndrome epiléptico focal caracterizado por crisis originadas en el hipocampo, la amígdala o el giro parahipocampal, asociado con frecuencia a esclerosis hipocampal.',
    classification:
      'Según ILAE 2025 (4 clases: focal, generalizada, desconocida y no clasificada), cursa con crisis focales con conciencia preservada (auras) o con conciencia alterada, con o sin evolución a tónico-clónica bilateral.',
    epidemiology:
      'Forma más frecuente de epilepsia focal refractaria en adolescentes y adultos jóvenes.',
    etiology:
      'Esclerosis hipocampal (frecuentemente asociada a antecedente de crisis febriles prolongadas), displasias corticales, cavernomas o tumores neurogliales de bajo grado.',
    riskFactors: [
      'Crisis febriles complejas o prolongadas en la infancia',
      'Infecciones del SNC previas (meningitis/encefalitis)',
      'Traumatismo craneoencefálico y predisposición genética',
    ],
    pathophysiology:
      'Pérdida neuronal selectiva en sectores CA1 y CA3/hilio del hipocampo acompañada de gliosis y brotación aberrante de fibras musgosas, generando circuitos reverberantes hiperexcitables y desbalance glutamato/GABA.',
    affectedAnatomy: [
      'Hipocampo (sectores CA1, CA3 y giro dentado)',
      'Complejo amigdalino',
      'Corteza entorrinal y parahipocampal',
      'Lóbulo temporal anterior',
    ],
    atlasQuery: 'Hippocampus',
    manifestations: [
      'Aura epigástrica ascendente, déjà vu, miedo súbito o alucinaciones olfatorias',
      'Detención conductual con conciencia alterada (1–2 minutos)',
      'Automatismos oroalimentarios y manuales ipsilaterales con postura distónica contralateral',
      'Confusión posictal y disfasia si afecta hemisferio dominante',
    ],
    diagnostics:
      'Video-EEG (puntas o actividad theta rítmica temporal anterior), RM con protocolo de epilepsia (atrofia e hiperintensidad hipocampal en FLAIR) y evaluación neuropsicológica de memoria.',
    differentials: [
      'Crisis de pánico o síncope',
      'Crisis funcionales disociativas (psicógenas no epilépticas)',
      'Epilepsia del lóbulo frontal o insular',
      'Aura migrañosa',
    ],
    managementPrinciples:
      'Fármacos anticrisis de primera línea para epilepsia focal seleccionados de forma individualizada. Ante farmacorresistencia documentada, la evaluación prequirúrgica (lobectomía temporal anterior o amigdalohipocampectomía selectiva) logra altas tasas de libertad de crisis.',
    complications: [
      'Epilepsia farmacorresistente',
      'Déficit de memoria episódica y comorbilidad depresiva/ansiosa',
      'Estado epiléptico y riesgo de SUDEP',
    ],
    prognosis:
      'Una proporción importante resulta resistente a fármacos, pero responde favorablemente a cirugía resectiva en candidatos bien seleccionados.',
    academicCase:
      'Adulto de 28 años con antecedente de crisis febril prolongada a los 2 años que presenta episodios de sensación ascendente epigástrica seguidos de mirada fija, chupeteo y confusión breve. La RM en FLAIR revela hipocampo izquierdo atrófico e hiperintenso.',
    evidence: 'consolidada',
    refIds: ['ilae-2025', 'nbk-430765', 'nbk-563295'],
    reviewedAt: '2026-12-18',
    relatedModules: ['eeg-master', 'memory', 'neuropharmacology', 'neuropathology'],
  },
  {
    id: 'epilepsia-ausencias-infantil',
    name: 'Epilepsia de ausencias infantil',
    category: 'Epilepsias',
    definition:
      'Síndrome epiléptico generalizado genético de la niñez caracterizado por crisis de ausencia típicas muy frecuentes, breves y de inicio y fin abruptos.',
    classification:
      'En la clasificación ILAE 2025 corresponde a la clase generalizada, grupo de crisis de ausencia típicas (con alteración de la conciencia breve).',
    epidemiology:
      'Inicia habitualmente entre los 4 y 10 años; constituye ~10–17 % de las epilepsias pediátricas, con leve predominio femenino.',
    etiology:
      'Origen genético poligénico complejo; alteraciones en canales de calcio tipo T y receptores GABAA participan en la susceptibilidad.',
    riskFactors: [
      'Antecedentes familiares de epilepsia generalizada genética',
      'Edad escolar temprana',
      'Privación de sueño e hiperventilación como desencadenantes de crisis',
    ],
    pathophysiology:
      'Oscilaciones sincrónicas anómalas en el circuito talamocortical mediadas por canales de calcio tipo T en neuronas talámicas reticulares y proyecciones corticales, suspendiendo brevemente la conciencia sin pérdida del tono postural.',
    affectedAnatomy: [
      'Circuito talamocortical bilateral',
      'Núcleo reticular talámico',
      'Corteza frontal y parietal difusa',
    ],
    atlasQuery: 'Anterior nuclei of thalamus',
    manifestations: [
      'Desconexión súbita de la conciencia (5–15 segundos) decenas de veces al día',
      'Mirada fija y parpadeo sutil sin caída',
      'Reanudación inmediata de la actividad sin confusión posictal',
      'Fácil provocación mediante hiperventilación',
    ],
    diagnostics:
      'Electroencefalograma interictal/ictal que demuestra descargas generalizadas, simétricas y sincrónicas de punta-onda a 3 Hz con fondo normal; la neuroimagen suele ser innecesaria en cuadros típicos.',
    differentials: [
      'Crisis focales con conciencia alterada (más prolongadas y con posictal)',
      'Ensimismamiento o trastorno por déficit de atención',
      'Síndrome de deficiencia de GLUT1 (inicio <4 años)',
      'Epilepsia de ausencias juvenil',
    ],
    managementPrinciples:
      'Fármacos anticrisis dirigidos a ausencias (como moduladores de canales de calcio tipo T o de amplio espectro) bajo supervisión pediátrica; evitar bloqueadores puros de sodio que pueden agravar las ausencias. Educación escolar y seguridad en el agua.',
    complications: [
      'Dificultades atencionales y bajo rendimiento escolar',
      'Accidentes por breves desconexiones',
      'Evolución infrecuente a crisis tónico-clónicas generalizadas',
    ],
    prognosis:
      'Muy favorable: remisión espontánea en alrededor del 60–70 % de los niños al llegar a la adolescencia.',
    academicCase:
      'Niña de 7 años con episodios diarios de 10 segundos en los que detiene la lectura, parpadea suavemente y retoma la frase sin recordar la pausa. Durante la hiperventilación, el EEG registra punta-onda generalizada a 3 Hz.',
    evidence: 'consolidada',
    refIds: ['ilae-2025', 'nbk-430765', 'nbk-563295'],
    reviewedAt: '2026-12-18',
    relatedModules: ['eeg-master', 'deep-anatomy', 'neuropharmacology', 'neuropathology'],
  },
  {
    id: 'epilepsia-mioclonica-juvenil',
    name: 'Epilepsia mioclónica juvenil',
    category: 'Epilepsias',
    definition:
      'Epilepsia generalizada genética de inicio en la adolescencia caracterizada por sacudidas mioclónicas bilaterales al despertar, acompañadas frecuentemente de crisis tónico-clónicas generalizadas y ocasionales ausencias.',
    classification:
      'Según ILAE 2025, pertenece a la clase generalizada (combina crisis tónico-clónicas generalizadas, otras crisis generalizadas —mioclónicas— y, en un tercio, ausencias).',
    epidemiology:
      'Representa el 5–10 % de todas las epilepsias; debuta típicamente entre los 12 y 18 años.',
    etiology:
      'Herencia poligénica compleja con alta predisposición familiar; solo una minoría presenta variantes monogénicas (p. ej. GABRA1, EFHC1 en estudio).',
    riskFactors: [
      'Historia familiar de epilepsia generalizada',
      'Privación de sueño',
      'Consumo de alcohol y estimulación luminosa intermitente',
    ],
    pathophysiology:
      'Hiperexcitabilidad difusa de redes frontotalámicas y corticosubcorticales, particularmente vulnerable durante la transición sueño-vigilia y ante fotostimulación.',
    affectedAnatomy: [
      'Redes talamocorticales frontales',
      'Corteza motora bilateral',
      'Núcleos talámicos',
    ],
    atlasQuery: 'Superior frontal gyrus',
    manifestations: [
      'Sacudidas mioclónicas breves en miembros superiores al despertar (caída de objetos)',
      'Crisis tónico-clónicas generalizadas desencadenadas por desvelo',
      'Ausencias breves en ~30 % de los casos',
      'Fotosensibilidad y desarrollo neurológico e intelectual normal',
    ],
    diagnostics:
      'EEG con descargas generalizadas de polipunta-onda rápida (3,5–6 Hz), frecuentemente activadas por fotoestimulación intermitente y privación de sueño; RM estructural normal.',
    differentials: [
      'Epilepsia de ausencias juvenil',
      'Epilepsias mioclónicas progresivas (cursan con deterioro cognitivo/ataxia)',
      'Crisis focales frontales',
      'Síncope convulsivo',
    ],
    managementPrinciples:
      'Higiene estricta del sueño, moderación de alcohol y fármacos anticrisis de amplio espectro; en personas con capacidad gestacional se priorizan alternativas seguras frente a teratógenos. Evitar bloqueadores puros de sodio que pueden empeorar mioclonías.',
    complications: [
      'Lesiones secundarias a crisis tónico-clónicas',
      'Recaída elevada si se suspende el tratamiento abruptamente',
      'Impacto psicosocial y riesgo teratogénico de ciertos fármacos no ajustados',
    ],
    prognosis:
      'Buen control de crisis con terapia adecuada (~80 %), aunque suele requerir mantenimiento prolongado por alta tasa de recurrencia tras retiro.',
    academicCase:
      'Adolescente de 16 años que presenta su primera crisis tónico-clónica generalizada tras una noche sin dormir; refiere meses previos de “saltos” matutinos en los brazos que le hacían derramar el desayuno. El EEG muestra polipunta-onda generalizada a 4 Hz.',
    evidence: 'consolidada',
    refIds: ['ilae-2025', 'nbk-430765', 'nbk-563295'],
    reviewedAt: '2026-12-18',
    relatedModules: ['eeg-master', 'sleep-lab', 'neuropharmacology', 'neuropathology'],
  },
  {
    id: 'epilepsia-lobulo-frontal',
    name: 'Epilepsia del lóbulo frontal',
    category: 'Epilepsias',
    definition:
      'Epilepsia focal originada en circuitos motores, premotores o prefrontales, caracterizada por crisis muy breves, estereotipadas, frecuentemente nocturnas y con intensa semiología motora.',
    classification:
      'Según ILAE 2025, corresponde a la clase focal (con conciencia preservada o alterada y manifestaciones observables prominentes, como hipercinéticas o tónicas asimétricas) con rápida posible evolución bilateral.',
    epidemiology:
      'Segunda epilepsia focal más común tras la temporal (20–30 % de las epilepsias focales).',
    etiology:
      'Displasia cortical focal, traumatismos previos, tumores gliales, malformaciones vasculares o formas genéticas (epilepsia hipermotora relacionada con el sueño, genes CHRNA4/DEPDC5).',
    riskFactors: [
      'Malformaciones del desarrollo cortical (displasia cortical focal)',
      'Traumatismo craneoencefálico previo',
      'Lesiones estructurales frontales o mutaciones familiares',
    ],
    pathophysiology:
      'Descargas paroxísticas de propagación veloz a través de extensas conexiones fronto-subcorticales y transcallosas, lo que dificulta a veces la localización en EEG de superficie.',
    affectedAnatomy: [
      'Área motora suplementaria',
      'Corteza prefrontal dorsolateral y orbitofrontal',
      'Giro precentral y cíngulo anterior',
    ],
    atlasQuery: 'Middle frontal gyrus',
    manifestations: [
      'Crisis breves (<30–60 s) agrupadas en racimos durante el sueño NREM',
      'Movimientos hipercinéticos (pedaleo, braceo) y vocalizaciones',
      'Postura tónica asimétrica (“del esgrimista”) en área motora suplementaria',
      'Inicio y recuperación rápidos con mínimo o nulo estado posictal',
    ],
    diagnostics:
      'Video-EEG nocturno (el EEG interictal puede ser normal o con artefacto muscular) y RM de alta resolución buscando displasias corticales focales; PET o estereo-EEG en candidatos quirúrgicos.',
    differentials: [
      'Parasomnias NREM (terrores nocturnos, sonambulismo)',
      'Trastorno de conducta del sueño REM',
      'Crisis funcionales disociativas',
      'Epilepsia del lóbulo temporal',
    ],
    managementPrinciples:
      'Fármacos anticrisis para epilepsia focal individualizados por especialista y evaluación quirúrgica temprana cuando existe una lesión resecable y farmacorresistencia.',
    complications: [
      'Fragmentación crónica del sueño y somnolencia diurna',
      'Estado epiléptico motor o no convulsivo',
      'Traumatismos por movimientos bruscos',
    ],
    prognosis:
      'Variable según la etiología; excelente tras resección completa de una displasia cortical bien delimitada, pero menor en formas no lesionales.',
    academicCase:
      'Varón de 21 años con hasta seis episodios nocturnos breves de 40 segundos consistentes en grito repentino, pedaleo vigoroso y postura tónica asimétrica, despertando orientado de inmediato. La RM detecta displasia cortical focal frontal derecha.',
    evidence: 'consolidada',
    refIds: ['ilae-2025', 'nbk-430765', 'nbk-563295'],
    reviewedAt: '2026-12-18',
    relatedModules: ['eeg-master', 'sleep-lab', 'motor', 'neuropathology'],
  },
  {
    id: 'estado-epileptico',
    name: 'Estado epiléptico',
    category: 'Epilepsias',
    definition:
      'Emergencia neurológica resultante del fallo de los mecanismos de terminación de una crisis o de la iniciación de mecanismos que generan crisis anormalmente prolongadas con riesgo de lesión neuronal.',
    classification:
      'Según tiempos operativos ILAE: en estado tónico-clónico, t1 = 5 min (iniciar tratamiento) y t2 = 30 min (riesgo de secuela). Con síntomas motores prominentes (convulsivo) o sin ellos (no convulsivo).',
    epidemiology:
      'Incidencia aproximada de 10–40 por 100 000 habitantes/año, con distribución bimodal (lactantes y adultos mayores).',
    etiology:
      'Niveles subterapéuticos o suspensión de fármacos anticrisis, ictus, infecciones del SNC, traumatismo, hipoxia, alteraciones metabólicas graves o epilepsia previa.',
    riskFactors: [
      'Epilepsia con mala adherencia terapéutica',
      'Lesión cerebral aguda (ictus, trauma, encefalitis)',
      'Abstinencia alcohólica o tóxicos',
      'Edades extremas de la vida',
    ],
    pathophysiology:
      'La actividad ictal sostenida induce internalización de receptores GABAA inhibitorios y externalización de receptores NMDA/AMPA excitatorios, haciendo la crisis progresivamente refractaria y causando excitotoxicidad, acidosis e hipertermia.',
    affectedAnatomy: [
      'Redes corticales y talamocorticales difusas',
      'Hipocampo (alta vulnerabilidad excitotóxica)',
      'Cerebelo y ganglios basales',
    ],
    atlasQuery: 'Hippocampus',
    manifestations: [
      'Actividad convulsiva continua >5 min o crisis repetidas sin recuperación basal',
      'En formas no convulsivas: coma inexplicado, confusión fluctuante o automatismos sutiles',
      'Taquicardia, hipertensión inicial, fiebre y acidosis láctica',
      'Compromiso respiratorio y disfunción autonómica tardía',
    ],
    diagnostics:
      'Clínico en el estado convulsivo (no retrasar el tratamiento por estudios); glucemia capilar inmediata, analítica, toxicología, neuroimagen urgente y EEG continuo indispensable para diagnosticar estado no convulsivo.',
    differentials: [
      'Estado funcional disociativo (pseudostatus)',
      'Encefalopatía tóxico-metabólica',
      'Rigidez de descerebración o escalofríos intensos',
      'Síndrome neuroléptico maligno',
    ],
    managementPrinciples:
      'Emergencia médica escalonada según protocolos hospitalarios: asegurar vía aérea, respiración y circulación; corregir hipoglucemia/tiamina si procede; terapia de primera línea (benzodiacepinas), segunda línea (anticrisis intravenosos) y tercera línea (anestésicos en UCI con EEG) en casos refractarios, tratando la causa subyacente.',
    complications: [
      'Lesión neuronal permanente y epilepsia crónica',
      'Rabdomiólisis, acidosis metabólica, hipoxia y neumonía aspirativa',
      'Edema cerebral, arritmias y muerte',
    ],
    prognosis:
      'Mortalidad global del 15–20 % en adultos (menor en niños), determinada principalmente por la etiología subyacente, la edad y la rapidez del control ictal.',
    academicCase:
      'Paciente de 52 años con epilepsia que suspendió su medicación e ingresa tras 12 minutos de sacudidas tónico-clónicas continuas con cianosis perioral e hipertermia. Se activa protocolo de emergencia con soporte ventilatorio y tratamiento escalonado urgente.',
    evidence: 'consolidada',
    refIds: ['ilae-2025', 'nbk-430765', 'nbk-563295'],
    reviewedAt: '2026-12-18',
    relatedModules: ['eeg-master', 'neuropharmacology', 'neuro-clinic', 'neuropathology'],
  },
  {
    id: 'sindrome-west',
    name: 'Síndrome de West (espasmos epilépticos)',
    category: 'Epilepsias',
    definition:
      'Encefalopatía epiléptica y del desarrollo del lactante definida por la tríada clásica de espasmos epilépticos infantiles, patrón EEG de hipsarritmia y detención o regresión del neurodesarrollo.',
    classification:
      'Según ILAE 2025, los espasmos epilépticos pueden pertenecer a las clases focal, generalizada o desconocida; hoy englobado en el espectro del síndrome de espasmos epilépticos infantiles (IESS).',
    epidemiology:
      'Incidencia de 2–4 por 10 000 nacidos vivos; debut típico entre los 3 y 12 meses (pico a los 4–7 meses).',
    etiology:
      'Causas estructurales/adquiridas (encefalopatía hipóxico-isquémica, malformaciones corticales), genéticas (esclerosis tuberosa, trisomía 21) o metabólicas; un subgrupo permanece sin etiología identificada.',
    riskFactors: [
      'Esclerosis tuberosa (TSC1/TSC2)',
      'Asfixia perinatal o hemorragia intraventricular',
      'Malformaciones del desarrollo cortical y cromosomopatías',
      'Infecciones congénitas o meningitis neonatal',
    ],
    pathophysiology:
      'Interacción alterada entre corteza cerebral inmadura y redes del tronco encefálico durante una ventana crítica de maduración sináptica, desorganizando el desarrollo cognitivo.',
    affectedAnatomy: [
      'Corteza cerebral inmadura difusa',
      'Redes troncoencefálicas y talamocorticales',
      'Túberes corticales (en esclerosis tuberosa)',
    ],
    atlasQuery: 'Pons',
    manifestations: [
      'Espasmos breves en flexión, extensión o mixtos (“en salaam”) agrupados en salvas al despertar',
      'Llanto posterior frecuente (puede confundirse con cólico)',
      'Pérdida de sonrisa social, contacto visual o sostén cefálico',
      'Hitos del desarrollo estancados o en regresión',
    ],
    diagnostics:
      'Video-EEG prolongado que documenta los espasmos y la hipsarritmia (actividad caótica de alto voltaje, multifocal y asíncrona), RM cerebral y estudio genético/metabólico dirigido.',
    differentials: [
      'Cólico del lactante y reflujo gastroesofágico (síndrome de Sandifer)',
      'Mioclonías benignas de la lactancia (EEG normal)',
      'Sobresalto exagerado (hiperekplexia)',
    ],
    managementPrinciples:
      'Urgencia neuropediátrica para limitar la encefalopatía: inicio rápido de terapias hormonales (ACTH/corticoides) o vigabatrina (preferida en esclerosis tuberosa) bajo estricta supervisión especializada, más estimulación temprana y manejo etiológico.',
    complications: [
      'Discapacidad intelectual y trastorno del espectro autista',
      'Evolución hacia síndrome de Lennox-Gastaut u otras epilepsias refractarias',
      'Efectos adversos de la terapia que exigen vigilancia clínica',
    ],
    prognosis:
      'El retraso diagnóstico empeora el pronóstico cognitivo; los casos de etiología desconocida con control rápido tienen mejor desenlace neuroevolutivo.',
    academicCase:
      'Lactante de 6 meses con salvas diarias de flexión súbita de tronco y extensión de brazos justo al despertar, acompañadas de pérdida del contacto visual y manchas hipocrómicas cutáneas. El EEG muestra hipsarritmia.',
    evidence: 'consolidada',
    refIds: ['ilae-2025', 'nbk-430765', 'nbk-563295'],
    reviewedAt: '2026-12-18',
    relatedModules: ['eeg-master', 'neurodevelopment', 'neuropathology'],
  },
  {
    id: 'crisis-febriles',
    name: 'Crisis febriles (diferencial educativo)',
    category: 'Epilepsias',
    definition:
      'Crisis convulsivas provocadas por fiebre (≥38 °C) en niños de 6 meses a 5 años sin infección del SNC, desequilibrio metabólico agudo ni antecedente de crisis afebriles; NO constituyen epilepsia por sí mismas.',
    classification:
      'Simples (generalizadas, <15 minutos, únicas en 24 horas) o complejas (focales, ≥15 minutos o recurrentes en 24 horas). En ILAE 2025 se distinguen de la epilepsia como crisis sintomáticas agudas/provocadas.',
    epidemiology:
      'Afectan al 2–5 % de los niños menores de 5 años; pico de incidencia alrededor de los 18 meses.',
    etiology:
      'Respuesta del cerebro inmaduro a la elevación térmica en infecciones sistémicas habitualmente virales (p. ej. virus herpes humano 6, influenza), modulada por susceptibilidad genética.',
    riskFactors: [
      'Edad entre 6 meses y 5 años',
      'Antecedente familiar de crisis febriles',
      'Temperatura máxima alcanzada e infecciones virales frecuentes',
      'Retraso del neurodesarrollo (para formas complejas)',
    ],
    pathophysiology:
      'La hipertermia e interleucinas proinflamatorias (IL-1β) alteran temporalmente la excitabilidad neuronal, la alcalosis respiratoria inducida por fiebre y la función de canales iónicos en un encéfalo en desarrollo.',
    affectedAnatomy: [
      'Redes corticales inmaduras (sin lesión estructural)',
      'Hipotálamo (termorregulación)',
      'Hipocampo (vulnerable solo en estado febril prolongado)',
    ],
    atlasQuery: 'Anterior hypothalamus',
    manifestations: [
      'Crisis tónico-clónica generalizada breve durante pico febril (simple)',
      'Somnolencia posictal corta con recuperación neurológica completa',
      'Signos focales o duración prolongada en formas complejas',
      'Ausencia de signos meníngeos o alteración persistente del sensorio',
    ],
    diagnostics:
      'Esencialmente clínico tras descartar infección del SNC (meningitis/encefalitis). En crisis febriles simples en niños vacunados y con buen estado general no se recomiendan EEG ni neuroimagen de rutina; se busca el foco febril.',
    differentials: [
      'Meningitis bacteriana o viral y encefalitis',
      'Epilepsia genética con crisis febriles plus (GEFS+) y síndrome de Dravet',
      'Escalofríos febriles intensos',
      'Crisis por desequilibrio electrolítico o hipoglucemia',
    ],
    managementPrinciples:
      'Medidas de seguridad durante el episodio, tratamiento de la causa febril y educación tranquilizadora a la familia. Los antipiréticos mejoran el confort pero no previenen la recurrencia; no se indica profilaxis anticrisis crónica en crisis simples. Crisis >5 min requieren atención urgente.',
    complications: [
      'Recurrencia de crisis febriles (~30 %)',
      'Estado epiléptico febril (infrecuente)',
      'Ligero incremento del riesgo de epilepsia posterior (1–2 % en simples; mayor en complejas)',
    ],
    prognosis:
      'Excelente en las crisis febriles simples: desarrollo cognitivo y mortalidad equiparables a la población general.',
    academicCase:
      'Niño de 20 meses con fiebre de 39,4 °C por infección respiratoria viral que presenta una sacudida generalizada de 2 minutos y recupera alerta normal en 20 minutos, sin rigidez nucal ni petequias. Se diagnostica crisis febril simple.',
    evidence: 'consolidada',
    refIds: ['ilae-2025', 'nbk-430765', 'nbk-459360'],
    reviewedAt: '2026-12-18',
    relatedModules: ['eeg-master', 'neurodevelopment', 'neuropathology'],
  },

  // === CEFALEAS (6) ===
  {
    id: 'migrana-sin-aura',
    name: 'Migraña sin aura',
    category: 'Cefaleas',
    definition:
      'Cefalea primaria neurovascular recurrente caracterizada por crisis de 4 a 72 horas de dolor típicamente unilateral y pulsátil, intensidad moderada a grave, acompañada de náuseas, fotofobia y fonofobia.',
    classification:
      'Episódica (<15 días de cefalea/mes) o crónica (≥15 días/mes durante >3 meses, con ≥8 días con rasgos migrañosos) según criterios ICHD-3.',
    epidemiology:
      'Afecta aproximadamente al 12–15 % de la población adulta; es tres veces más prevalente en mujeres y constituye la forma más común de migraña (~75–80 %).',
    etiology:
      'Trastorno neurobiológico poligénico con hiperexcitabilidad cortical y susceptibilidad modulada por hormonas, sueño y estrés ambiental.',
    riskFactors: [
      'Antecedentes familiares de migraña y sexo femenino',
      'Cambios hormonales (menstruación)',
      'Privación o exceso de sueño, ayuno y estrés',
      'Uso frecuente de analgésicos de rescate (cronificación)',
    ],
    pathophysiology:
      'Disfunción de redes hipotalámicas y del tronco encefálico que activa el sistema trigeminovascular, liberando CGRP, sustancia P y neurocinina A sobre vasos meníngeos; esto genera inflamación neurogénica y sensibilización periférica y central.',
    affectedAnatomy: [
      'Sistema trigeminovascular y ganglio del trigémino',
      'Núcleo espinal del trigémino (complejo trigeminocervical)',
      'Hipotálamo y tronco encefálico',
      'Tálamo y corteza somatosensorial',
    ],
    atlasQuery: 'Trigeminal nerve',
    manifestations: [
      'Cefalea unilateral o bilateral pulsátil de 4–72 horas',
      'Empeoramiento con actividad física rutinaria',
      'Náuseas, vómitos, fotofobia y fonofobia',
      'Fase prodrómica (bostezos, fatiga, rigidez cervical) y posdrómica',
    ],
    diagnostics:
      'Diagnóstico clínico basado en ICHD-3 (≥5 ataques que cumplan criterios sin causa secundaria). La neuroimagen no se indica de rutina salvo presencia de señales de alarma (SNOOP10: inicio en trueno, fiebre, focalidad, papiledema o >50 años).',
    differentials: [
      'Cefalea tensional',
      'Cefalea en racimos y otras trigeminoautonómicas',
      'Cefalea por uso excesivo de medicación',
      'Cefaleas secundarias (hemorragia subaracnoidea, meningitis, masa)',
    ],
    managementPrinciples:
      'Educación, diario de cefaleas, control de desencadenantes y separación entre terapia aguda (AINE, triptanes, gepantes) y preventiva (betabloqueadores, topiramato, amitriptilina, anticuerpos anti-CGRP) cuando existe alta frecuencia o discapacidad, evitando sobreuso analgésico.',
    complications: [
      'Transformación en migraña crónica',
      'Cefalea por uso excesivo de medicación',
      'Estado migrañoso (>72 horas) y discapacidad laboral',
    ],
    prognosis:
      'Benigna en términos vitales pero altamente discapacitante; suele disminuir en frecuencia tras la menopausia o con manejo preventivo adecuado.',
    academicCase:
      'Mujer de 31 años con episodios mensuales de 24 horas de dolor hemicraneal pulsátil intenso, náuseas y fotofobia que empeoran al subir escaleras y la obligan a reposar a oscuras. Exploración neurológica y fondo de ojo normales.',
    evidence: 'consolidada',
    refIds: ['nbk-560787', 'nbk-470353', 'nbk-539894'],
    reviewedAt: '2026-12-18',
    relatedModules: ['cranial-nerves', 'neuropharmacology', 'neuropathology'],
  },
  {
    id: 'migrana-con-aura',
    name: 'Migraña con aura',
    category: 'Cefaleas',
    definition:
      'Subtipo de migraña en el que la cefalea va precedida o acompañada por síntomas neurológicos focales transitorios y completamente reversibles que progresan gradualmente durante 5 a 60 minutos.',
    classification:
      'Migraña con aura típica (visual, sensitiva o del lenguaje), migraña con aura del tronco encefálico, migraña hemipléjica (familiar o esporádica) y migraña retiniana.',
    epidemiology:
      'Representa aproximadamente el 20–30 % de las personas con migraña.',
    etiology:
      'Base poligénica similar a la migraña sin aura; la migraña hemipléjica familiar es un ejemplo clásico de canalopatía autosómica dominante (CACNA1A, ATP1A2, SCN1A).',
    riskFactors: [
      'Antecedentes familiares de migraña',
      'Sexo femenino',
      'Tabaquismo y estrógenos exógenos (potencian riesgo vascular adicional)',
    ],
    pathophysiology:
      'El aura se explica por la depresión cortical propagada: una onda lenta (2–5 mm/min) de despolarización neuronal y glial seguida de supresión transitoria de la actividad bioeléctrica, habitualmente originada en la corteza occipital, que puede activar aferentes trigeminales meníngeas.',
    affectedAnatomy: [
      'Corteza visual occipital (depresión propagada)',
      'Corteza somatosensorial y áreas del lenguaje',
      'Sistema trigeminovascular',
    ],
    atlasQuery: 'Occipital pole',
    manifestations: [
      'Aura visual (>90 %): espectros de fortificación, escotomas centelleantes o fotopsias',
      'Aura sensitiva: parestesias progresivas en mano y región perioral',
      'Aura del lenguaje: disfasia transitoria reversible',
      'Cefalea migrañosa posterior en los 60 minutos siguientes (o aura sin cefalea)',
    ],
    diagnostics:
      'Clínico según ICHD-3 (≥2 crisis con propagación gradual ≥5 min y duración de 5–60 min por síntoma). Solicitar neuroimagen si el aura es atípica, súbita, siempre fija en el mismo lado o motora sin antecedente familiar.',
    differentials: [
      'Ataque isquémico transitorio o ACV de ACP (inicio súbito y síntomas negativos)',
      'Crisis epilépticas focales occipitales (duración de segundos a pocos minutos)',
      'Malformación arteriovenosa occipital',
      'Desprendimiento de retina',
    ],
    managementPrinciples:
      'Mismos principios agudos y preventivos que la migraña sin aura, añadiendo asesoramiento sobre riesgo vascular (cese tabáquico y evitar anticonceptivos combinados con estrógenos por incremento relativo del riesgo de ictus isquémico).',
    complications: [
      'Infarto migrañoso (raro, aura >60 min con isquemia en neuroimagen)',
      'Aura persistente sin infarto',
      'Leve aumento del riesgo relativo de ictus isquémico en mujeres fumadoras',
    ],
    prognosis:
      'Los síntomas del aura son completamente reversibles; el control de factores vasculares y profilaxis reduce morbilidad.',
    academicCase:
      'Estudiante de 24 años que percibe líneas luminosas en zigzag expandiéndose en su campo visual derecho durante 20 minutos, seguidas de cefalea pulsátil frontotemporal izquierda con fotofobia durante 12 horas.',
    evidence: 'consolidada',
    refIds: ['nbk-560787', 'nbk-537247', 'nbk-499997'],
    reviewedAt: '2026-12-18',
    relatedModules: ['sensory', 'vascular', 'neuropharmacology', 'neuropathology'],
  },
  {
    id: 'cefalea-tensional',
    name: 'Cefalea tensional',
    category: 'Cefaleas',
    definition:
      'Cefalea primaria más frecuente, caracterizada por dolor bilateral, opresivo o constrictivo (“en banda”), de intensidad leve a moderada, que no se agrava con la actividad física rutinaria ni cursa con vómitos.',
    classification:
      'Episódica infrecuente (<1 día/mes), episódica frecuente (1–14 días/mes) y crónica (≥15 días/mes durante >3 meses), con o sin sensibilidad pericraneal.',
    epidemiology:
      'Prevalencia a lo largo de la vida superior al 30–70 % de la población general; pico en adultos jóvenes y mediana edad.',
    etiology:
      'Multifactorial: mecanismos nociceptivos miofasciales pericraneales en formas episódicas y sensibilización central en formas crónicas.',
    riskFactors: [
      'Estrés psicosocial y ansiedad',
      'Fatiga, falta de sueño y sobrecarga postural cervical',
      'Disfunción temporomandibular',
      'Uso excesivo de analgésicos simples',
    ],
    pathophysiology:
      'Aumento de impulsos nociceptivos desde músculos pericraneales y cervicales; en la forma crónica se añade disminución de la modulación inhibitoria descendente del dolor en el tronco encefálico y sensibilización de neuronas trigeminocervicales.',
    affectedAnatomy: [
      'Musculatura pericraneal y suboccipital',
      'Núcleo espinal del trigémino y raíces C1–C3',
      'Vías moduladoras descendentes del dolor',
    ],
    atlasQuery: 'Medulla oblongata',
    manifestations: [
      'Dolor bilateral difuso, opresivo y no pulsátil',
      'Intensidad leve a moderada (no impide actividades básicas)',
      'Sin náuseas ni vómitos; a lo sumo fotofobia o fonofobia aislada',
      'Hipersensibilidad a la palpación pericraneal',
    ],
    diagnostics:
      'Clínico por criterios ICHD-3 tras excluir signos de alarma y cefalea secundaria; la exploración neurológica es estrictamente normal.',
    differentials: [
      'Migraña leve sin aura',
      'Cefalea por uso excesivo de medicación',
      'Cefalea cervicogénica y disfunción temporomandibular',
      'Hipertensión intracraneal o lesión ocupante (si cambia de patrón)',
    ],
    managementPrinciples:
      'Priorizar medidas no farmacológicas (ergonomía, manejo del estrés, fisioterapia cervical, ejercicio regular). El uso puntual de analgésicos simples debe limitarse para prevenir cronificación; en formas crónicas incapacitantes el médico valora profilaxis (p. ej., amitriptilina).',
    complications: [
      'Cronificación y reducción de productividad',
      'Cefalea por sobreuso de analgésicos',
      'Comorbilidad con insomnio y ansiedad',
    ],
    prognosis:
      'Muy favorable en la mayoría de los casos episódicos; la forma crónica suele mejorar con intervención multimodal.',
    academicCase:
      'Estudiante de 22 años que tras semanas de exámenes presenta dolor bilateral opresivo “como una cinta apretada” de intensidad moderada cada tarde, sin náuseas ni empeoramiento al caminar, con exploración normal.',
    evidence: 'consolidada',
    refIds: ['nbk-560787', 'nbk-539894', 'openstax-13-4'],
    reviewedAt: '2026-12-18',
    relatedModules: ['cranial-nerves', 'neuropathology'],
  },
  {
    id: 'cefalea-en-racimos',
    name: 'Cefalea en racimos',
    category: 'Cefaleas',
    definition:
      'Cefalea trigeminoautonómica primaria caracterizada por ataques extremadamente intensos de dolor estrictamente unilateral orbitario o temporal, de 15 a 180 minutos, acompañados de síntomas autonómicos craneales ipsilaterales e inquietud.',
    classification:
      'Episódica (periodos activos de semanas a meses alternados con remisiones ≥3 meses) o crónica (ataques durante ≥1 año sin remisiones prolongadas).',
    epidemiology:
      'Prevalencia cercana al 0,1 %; clásica predilección masculina (3:1), con inicio habitual entre los 20 y 40 años.',
    etiology:
      'Origen neurobiológico central con fuerte periodicidad circadiana y circanual; el hipotálamo posterior desempeña un papel generador clave.',
    riskFactors: [
      'Sexo masculino y tabaquismo intenso',
      'Alcohol como potente desencadenante durante los racimos',
      'Antecedente familiar de cefalea en racimos',
    ],
    pathophysiology:
      'Activación del hipotálamo posterior que desencadena el reflejo trigeminoautonómico (vía aferente del PC V y eferente parasimpática del PC VII/ganglio esfenopalatino), con liberación de CGRP y VIP.',
    affectedAnatomy: [
      'Hipotálamo posterior (regulación circadiana)',
      'Primera rama del nervio trigémino (V1)',
      'Núcleo salivatorio superior y ganglio esfenopalatino',
      'Seno cavernoso y fibras simpáticas pericarotídeas',
    ],
    atlasQuery: 'Posterior hypothalamus',
    manifestations: [
      'Dolor excruciante unilateral orbitario, supraorbitario o temporal (15–180 min)',
      'Lagrimeo, inyección conjuntival, congestión nasal o rinorrea ipsilaterales',
      'Síndrome de Horner parcial (ptosis y miosis) y sudoración facial',
      'Inquietud o agitación motora marcada y horario nocturno repetitivo',
    ],
    diagnostics:
      'Clínico según ICHD-3 (≥5 ataques, hasta 8 por día). Se recomienda RM encefálica con atención a región selar/hipofisaria y seno cavernoso para excluir causas secundarias.',
    differentials: [
      'Hemicránea paroxística y SUNCT/SUNA',
      'Neuralgia del trigémino (duración de segundos)',
      'Disección carotídea interna y tumores selares',
      'Glaucoma agudo de ángulo cerrado',
    ],
    managementPrinciples:
      'Manejo especializado: terapia aguda de acción ultrarrápida (oxígeno de alto flujo o triptanes parenterales/intranasales), terapia puente transitoria (corticoides o bloqueo del nervio occipital) y profilaxis de mantenimiento (p. ej., verapamilo con control ECG). Evitar alcohol en los periodos activos.',
    complications: [
      'Privación grave de sueño y deterioro funcional severo',
      'Depresión y riesgo elevado de ideación suicida durante los brotes',
      'Evolución a forma crónica refractaria',
    ],
    prognosis:
      'Trastorno recurrente durante años, aunque la mayoría responde al tratamiento preventivo bien estructurado y tiende a atenuarse con la edad avanzada.',
    academicCase:
      'Varón de 35 años fumador que despierta cada madrugada a la misma hora con dolor perforante insoportable detrás del ojo derecho durante 45 minutos, lagrimeo, rinorrea y ptosis derechas, caminando inquieto por la habitación.',
    evidence: 'consolidada',
    refIds: ['nbk-560787', 'nbk-470353', 'openstax-15-1'],
    reviewedAt: '2026-12-18',
    relatedModules: ['cranial-nerves', 'ans', 'deep-anatomy', 'neuropathology'],
  },
  {
    id: 'hemicranea-paroxistica',
    name: 'Hemicránea paroxística',
    category: 'Cefaleas',
    definition:
      'Cefalea trigeminoautonómica rara definida por ataques intensos, estrictamente unilaterales y más breves y frecuentes que la cefalea en racimos (2–30 minutos, >5 veces al día), con respuesta preventiva absoluta a la indometacina.',
    classification:
      'Episódica (remisiones ≥3 meses) o crónica (la más común, ~80 % de los casos).',
    epidemiology:
      'Prevalencia muy baja (~1 por 50 000); sin claro predominio sexual o ligero predominio femenino, inicio habitual entre 30 y 40 años.',
    etiology:
      'Idiopática en la mayoría de los casos; raramente secundaria a lesiones hipofisarias o del seno cavernoso.',
    riskFactors: [
      'Movimientos cervicales en un pequeño porcentaje (desencadenante mecánico)',
      'Ausencia de factores ambientales clásicos claros',
    ],
    pathophysiology:
      'Comparte con otras cefaleas trigeminoautonómicas la activación del hipotálamo posterior y del reflejo trigeminoautonómico con liberación de CGRP y VIP.',
    affectedAnatomy: [
      'Hipotálamo posterior',
      'Nervio trigémino (V1) y complejo trigeminocervical',
      'Vía parasimpática craneal (ganglio esfenopalatino)',
    ],
    atlasQuery: 'Posterior hypothalamus',
    manifestations: [
      'Dolor punzante unilateral orbitario o temporal de 2 a 30 minutos',
      'Alta frecuencia diaria (>5 episodios/día, a menudo 10–20)',
      'Lagrimeo, inyección conjuntival, rinorrea o edema palpebral ipsilaterales',
      'Respuesta completa diagnóstica a indometacina',
    ],
    diagnostics:
      'Criterios ICHD-3 incluyendo ≥20 ataques y respuesta completa a una prueba terapéutica supervisada con indometacina; RM cerebral obligatoria para descartar lesiones selares o vasculares.',
    differentials: [
      'Cefalea en racimos (ataques más largos y menos frecuentes)',
      'SUNCT/SUNA (ataques de segundos, sin respuesta a indometacina)',
      'Hemicránea continua (dolor basal continuo)',
      'Neuralgia del trigémino',
    ],
    managementPrinciples:
      'La indometacina supervisada por neurología es el tratamiento de referencia (siempre valorando gastroprotección y función renal); en casos de intolerancia se exploran alternativas como inhibidores selectivos COX-2 o topiramato.',
    complications: [
      'Efectos adversos gastrointestinales o renales por uso crónico de AINE',
      'Retraso diagnóstico por confusión con cefalea en racimos o neuralgia',
    ],
    prognosis:
      'Excelente control del dolor una vez identificado el cuadro y establecida la tolerancia al tratamiento; suele requerir seguimiento a largo plazo en la forma crónica.',
    academicCase:
      'Mujer de 38 años con 12 episodios diarios de 15 minutos de dolor orbitario izquierdo severo, lagrimeo y congestión nasal ipsilateral, sin respuesta a oxígeno de alto flujo. RM normal; resolución total tras prueba con indometacina.',
    evidence: 'consolidada',
    refIds: ['nbk-560787', 'nbk-470353', 'openstax-15-1'],
    reviewedAt: '2026-12-18',
    relatedModules: ['cranial-nerves', 'ans', 'neuropathology'],
  },
  {
    id: 'neuralgia-trigemino',
    name: 'Neuralgia del trigémino',
    category: 'Cefaleas',
    definition:
      'Dolor neuropático facial paroxístico, lancinante y tipo descarga eléctrica, de segundos de duración, estrictamente confinado a una o más ramas del nervio trigémino (PC V), típicamente V2 o V3.',
    classification:
      'Clásica (compresión neurovascular con alteración morfológica de la raíz), secundaria (esclerosis múltiple, schwannoma) e idiopática.',
    epidemiology:
      'Incidencia aproximada de 4–13 por 100 000 habitantes/año; más frecuente en mujeres y mayores de 50 años.',
    etiology:
      'Compresión pulsátil de la zona de entrada de la raíz trigeminal en el puente, habitualmente por un asa de la arteria cerebelosa superior; en jóvenes sospechar esclerosis múltiple.',
    riskFactors: [
      'Edad superior a 50 años',
      'Esclerosis múltiple (placa desmielinizante pontina)',
      'Tumores del ángulo pontocerebeloso',
      'Variantes anatómicas de compresión neurovascular',
    ],
    pathophysiology:
      'La compresión o inflamación provoca desmielinización focal en la transición mielina central-periférica (zona de Obersteiner-Redlich), generando transmisión efáptica entre fibras táctiles Aβ y nociceptivas Aδ/C y descargas ectópicas.',
    affectedAnatomy: [
      'Nervio trigémino (ramas V2 maxilar y V3 mandibular principalmente)',
      'Zona de entrada de la raíz en el puente',
      'Arteria cerebelosa superior y ángulo pontocerebeloso',
    ],
    atlasQuery: 'Trigeminal nerve',
    manifestations: [
      'Dolor fulgurante como descarga eléctrica de segundos a <2 minutos',
      'Distribución unilateral en V2 o V3 (raramente V1 aislada)',
      'Desencadenado por estímulos táctiles inocuos (cepillarse, masticar, brisa, hablar)',
      'Periodos refractarios breves; examen sensitivo usualmente normal en la forma clásica',
    ],
    diagnostics:
      'Clínico por criterios ICHD-3. RM encefálica con secuencias de alta resolución del tronco encefálico para descartar esclerosis múltiple o tumores y evaluar contacto neurovascular.',
    differentials: [
      'Patología odontológica o disfunción temporomandibular',
      'Neuralgia posherpética',
      'SUNCT/SUNA y cefalea en racimos',
      'Neuralgia del glosofaríngeo',
    ],
    managementPrinciples:
      'Los analgésicos comunes son ineficaces. Los estabilizadores de membrana de canales de sodio (carbamazepina u oxcarbazepina) son la primera línea bajo control médico (vigilando sodio y perfil hematológico). En casos refractarios, descompresión microvascular o técnicas percutáneas/radiocirugía.',
    complications: [
      'Evitación de comer o hablar con pérdida de peso y deshidratación',
      'Higiene oral deficiente, ansiedad y depresión',
      'Recidiva o efectos adversos de la farmacoterapia',
    ],
    prognosis:
      'Alterna remisiones y recaídas; la mayoría logra buen control farmacológico inicial y la descompresión microvascular ofrece alivio prolongado en candidatos apropiados.',
    academicCase:
      'Mujer de 61 años con descargas eléctricas faciales derechas de 5 segundos en mejilla y mandíbula desencadenadas al lavarse la cara o masticar, con sensibilidad facial y reflejo corneal conservados. La RM muestra contacto de la arteria cerebelosa superior sobre el PC V.',
    evidence: 'consolidada',
    refIds: ['nbk-470353', 'nbk-585066', 'nbk-546639'],
    reviewedAt: '2026-12-18',
    relatedModules: ['cranial-nerves', 'neuro-exam', 'neuropharmacology', 'neuropathology'],
  },

  // === DESMIELINIZANTES (6) ===
  {
    id: 'em-remitente-recurrente',
    name: 'Esclerosis múltiple remitente-recurrente (EMRR)',
    category: 'Desmielinizantes',
    definition:
      'Enfermedad inflamatoria crónica y autoinmune desmielinizante del SNC caracterizada por brotes claramente definidos de disfunción neurológica seguidos de recuperación total o parcial, sin progresión independiente entre recaídas.',
    classification:
      'Fenotipo inicial en ~85 % de los pacientes con EM; complementado por el síndrome clínico aislado (SCA) y categorizado como activa/inactiva según brotes o actividad en RM.',
    epidemiology:
      'Principal causa no traumática de discapacidad neurológica en adultos jóvenes; debut típico entre 20 y 40 años, relación mujer:varón aproximada de 3:1.',
    etiology:
      'Interacción entre predisposición genética (HLA-DRB1*15:01) y factores ambientales (infección previa por virus de Epstein-Barr, baja exposición solar/vitamina D, tabaquismo).',
    riskFactors: [
      'Infección previa por virus de Epstein-Barr (mononucleosis)',
      'Alelo HLA-DRB1*15:01 y sexo femenino',
      'Niveles bajos de vitamina D y mayor latitud geográfica',
      'Tabaquismo y obesidad en la adolescencia',
    ],
    pathophysiology:
      'Linfocitos T autorreactivos y linfocitos B atraviesan la barrera hematoencefálica y destruyen vainas de mielina y oligodendrocitos, provocando placas perivenulares inflamatorias con bloqueo o enlentecimiento de la conducción saltatoria y daño axonal variable.',
    affectedAnatomy: [
      'Sustancia blanca periventricular y cuerpo calloso',
      'Nervio óptico y sustancia blanca yuxtacortical',
      'Tronco encefálico (fascículo longitudinal medial) y cerebelo',
      'Médula espinal cervical y torácica',
    ],
    atlasQuery: 'Corpus callosum',
    manifestations: [
      'Neuritis óptica unilateral (dolor ocular al mover, discromatopsia, pérdida visual subaguda)',
      'Oftalmoplejía internuclear y diplopía',
      'Parestesias asimétricas, signo de Lhermitte y debilidad piramidal',
      'Fatiga crónica y fenómeno de Uhthoff (empeoramiento con calor)',
    ],
    diagnostics:
      'Criterios de McDonald que demuestran diseminación en el espacio y en el tiempo mediante RM con contraste (lesiones periventriculares en “dedos de Dawson”, yuxtacorticales, infratentoriales y medulares) y bandas oligoclonales en LCR.',
    differentials: [
      'NMOSD (anti-AQP4) y MOGAD (anti-MOG)',
      'Vasculitis del SNC y neurosarcoidosis',
      'Enfermedad de pequeño vaso cerebral y migraña',
      'Déficit de vitamina B12 y neuroinfecciones',
    ],
    managementPrinciples:
      'Abordaje en tres ejes: manejo de brotes agudos incapacitantes (corticoides a corto plazo o plasmaféresis), inicio oportuno de terapias modificadoras de la enfermedad (inmunomoduladores o anticuerpos monoclonales seleccionados según actividad) y rehabilitación integral.',
    complications: [
      'Acumulación de discapacidad y espasticidad',
      'Conversión tardía a esclerosis múltiple secundaria progresiva',
      'Disfunción vesical, dolor neuropático y depresión',
    ],
    prognosis:
      'Muy variable, notablemente mejorada con las terapias modificadoras modernas; esperanza de vida cercana a la población general.',
    academicCase:
      'Mujer de 27 años con pérdida visual subaguda dolorosa en ojo derecho; un año antes tuvo parestesias transitorias en pierna izquierda. La RM muestra lesiones ovoides periventriculares perpendiculares al cuerpo calloso y el LCR presenta bandas oligoclonales.',
    evidence: 'consolidada',
    refIds: ['nbk-499849', 'openstax-12-2', 'nbk-544267'],
    reviewedAt: '2026-12-18',
    relatedModules: ['histology', 'neuroradiology', 'neuro-clinic', 'neuropathology'],
  },
  {
    id: 'em-progresiva',
    name: 'Esclerosis múltiple progresiva (EMPP y EMSP)',
    category: 'Desmielinizantes',
    definition:
      'Formas evolutivas de esclerosis múltiple caracterizadas por acumulación gradual y sostenida de discapacidad neurológica independiente de brotes (PIRA), desde el inicio (primaria progresiva) o tras una fase remitente-recurrente (secundaria progresiva).',
    classification:
      'EM primaria progresiva (EMPP, ~10–15 % al inicio) y EM secundaria progresiva (EMSP), cada una subclasificada según presencia o ausencia de actividad inflamatoria y progresión.',
    epidemiology:
      'La EMPP suele debutar más tarde que la EMRR (~40 años) y afecta por igual a hombres y mujeres.',
    etiology:
      'Mismo trasfondo inmunogenético que la EMRR, con transición fisiopatológica hacia inflamación compartimentalizada crónica y neurodegeneración difusa.',
    riskFactors: [
      'Edad mayor al inicio de la EM',
      'Alta carga lesional medular o atrofia cerebral temprana',
      'Tabaquismo y menor recuperación tras brotes iniciales',
    ],
    pathophysiology:
      'Predomina la inflamación crónica detrás de una barrera hematoencefálica relativamente intacta (activación microglial en el borde de lesiones latentes, agregados linfoides meníngeos), estrés oxidativo, disfunción mitocondrial y pérdida axonal difusa.',
    affectedAnatomy: [
      'Médula espinal (atrofia y lesiones crónicas)',
      'Corteza cerebral (lesiones subpiales)',
      'Sustancia blanca de apariencia normal',
      'Cerebelo y tronco encefálico',
    ],
    atlasQuery: 'Corpus callosum',
    manifestations: [
      'Paraparesia espástica lentamente progresiva (presentación típica de EMPP)',
      'Trastorno de la marcha, fatiga severa y ataxia',
      'Vejiga neurogénica, estreñimiento y disfunción sexual',
      'Enlentecimiento de la velocidad de procesamiento cognitivo',
    ],
    diagnostics:
      'Progresión documentada de la discapacidad durante ≥1 año independiente de recaídas (escala EDSS), junto con criterios de RM cerebral/medular y bandas oligoclonales en LCR en EMPP.',
    differentials: [
      'Mielopatía cervical espondilótica',
      'Paraparesia espástica hereditaria',
      'Mielopatía por HTLV-1 o déficit de cobre/B12',
      'Adrenomieloneuropatía',
    ],
    managementPrinciples:
      'Rehabilitación neurológica intensiva, manejo sintomático de espasticidad, vejiga y fatiga, y terapias modificadoras aprobadas específicamente para EMPP o EMSP activa (p. ej., agentes depletores de células B o moduladores S1P) evaluadas individualmente.',
    complications: [
      'Pérdida de deambulación independiente y dependencia de ayudas técnicas',
      'Infecciones urinarias recurrentes y úlceras por presión',
      'Deterioro cognitivo y neumonía aspirativa tardía',
    ],
    prognosis:
      'Menos sensible a la inmunoterapia antiinflamatoria que la EMRR; requiere enfoque sostenido en preservación funcional y calidad de vida.',
    academicCase:
      'Varón de 45 años con rigidez y debilidad progresiva en ambas piernas durante 18 meses sin brotes agudos previos, hiperreflexia, Babinski bilateral y urgencia miccional. La RM medular y cerebral confirma lesiones desmielinizantes y el LCR es positivo para bandas oligoclonales.',
    evidence: 'consolidada',
    refIds: ['nbk-499849', 'openstax-12-2', 'nbk-544267'],
    reviewedAt: '2026-12-18',
    relatedModules: ['spinal-cord', 'motor', 'neuroradiology', 'neuropathology'],
  },
  {
    id: 'nmosd',
    name: 'Trastorno del espectro de neuromielitis óptica (NMOSD)',
    category: 'Desmielinizantes',
    definition:
      'Enfermedad inflamatoria autoinmune grave del SNC —principalmente una astrocitopatía— caracterizada por brotes severos de neuritis óptica, mielitis transversa longitudinalmente extensa y síndromes troncoencefálicos.',
    classification:
      'NMOSD con anticuerpos anti-acuaporina-4 (AQP4-IgG) positivos (~70–80 %) y seronegativo; entidad distinta de la esclerosis múltiple.',
    epidemiology:
      'Prevalencia de 1–4 por 100 000; fuerte predominio femenino (hasta 9:1 en AQP4+), mayor incidencia relativa en poblaciones afrodescendientes, asiáticas y latinoamericanas.',
    etiology:
      'Autoinmunidad humoral mediada por autoanticuerpos IgG1 dirigidos contra el canal de agua acuaporina-4 expresado en los pies terminales astrocíticos.',
    riskFactors: [
      'Sexo femenino',
      'Coexistencia de otras enfermedades autoinmunes (lupus, Sjögren, miastenia grave)',
      'Predisposición genética HLA específica',
    ],
    pathophysiology:
      'La unión de AQP4-IgG a astrocitos activa la cascada clásica del complemento (MAC), causando necrosis astrocítica, ruptura intensa de barrera hematoencefálica, infiltrado granulocítico y desmielinización/pérdida axonal secundaria severa.',
    affectedAnatomy: [
      'Nervios ópticos y quiasma óptico',
      'Médula espinal (≥3 segmentos vertebrales continuos)',
      'Área postrema del bulbo raquídeo',
      'Diencéfalo y regiones periependimarias',
    ],
    atlasQuery: 'Optic chiasm',
    manifestations: [
      'Neuritis óptica grave, frecuentemente bilateral o quiasmática',
      'Mielitis transversa longitudinalmente extensa (paraplejia/tetraplejia)',
      'Síndrome del área postrema: hipo, náuseas y vómitos intratables',
      'Narcolepsia sintomática o SIADH por lesiones diencefálicas',
    ],
    diagnostics:
      'Detección sérica de AQP4-IgG mediante ensayo basado en células y RM cerebral/medular (lesión medular ≥3 segmentos, afectación quiasmática o del área postrema; ausencia típica de dedos de Dawson y bandas oligoclonales raras).',
    differentials: [
      'Esclerosis múltiple (crucial diferenciar por respuesta opuesta a varios fármacos)',
      'MOGAD',
      'Neurosarcoidosis y mielitis lúpica',
      'Isquemia medular',
    ],
    managementPrinciples:
      'Tratamiento agresivo de recaídas (corticoides intravenosos y plasmaféresis temprana) e inmunosupresión preventiva a largo plazo (anticuerpos contra complemento, receptor IL-6 o CD19/CD20). Evitar varios fármacos de EM (como interferón beta o natalizumab) que pueden agravar NMOSD.',
    complications: [
      'Ceguera monocular o bilateral residual',
      'Paraplejia permanente e insuficiencia respiratoria por mielitis cervical alta',
      'Discapacidad acumulada por recuperación incompleta de brotes',
    ],
    prognosis:
      'La discapacidad deriva casi exclusivamente de los brotes; la prevención eficaz con terapias biológicas específicas ha transformado drásticamente el pronóstico.',
    academicCase:
      'Mujer de 36 años que inicia con vómitos e hipo incoercibles durante dos semanas seguidos de paraparesia aguda grave y pérdida visual bilateral. La RM medular revela lesión hiperintensa de C2 a C6 y la serología resulta positiva para AQP4-IgG.',
    evidence: 'consolidada',
    refIds: ['nbk-499849', 'openstax-12-2', 'nbk-544267'],
    reviewedAt: '2026-12-18',
    relatedModules: ['spinal-cord', 'cranial-nerves', 'histology', 'neuropathology'],
  },
  {
    id: 'mogad',
    name: 'Enfermedad asociada a anticuerpos anti-MOG (MOGAD)',
    category: 'Desmielinizantes',
    definition:
      'Trastorno inflamatorio desmielinizante autoinmune del SNC distinto de la EM y del NMOSD, mediado por autoanticuerpos IgG contra la glucoproteína de mielina de oligodendrocitos (MOG).',
    classification:
      'Curso monofásico o recidivante; fenotipos dependientes de la edad (ADEM predominante en niños; neuritis óptica y mielitis en adultos).',
    epidemiology:
      'Incidencia aproximada de 1,6–3,4 por millón/año; afecta por igual a ambos sexos y es relativamente más frecuente en población pediátrica.',
    etiology:
      'Respuesta autoinmune humoral dirigida contra la proteína MOG en la superficie externa de la mielina del SNC, frecuentemente tras infecciones virales.',
    riskFactors: [
      'Infección respiratoria o gastrointestinal previa (desencadenante)',
      'Edad pediátrica (para fenotipo ADEM)',
      'Persistencia de títulos elevados de MOG-IgG (riesgo de recaída)',
    ],
    pathophysiology:
      'A diferencia del NMOSD, la lesión primaria es la desmielinización perivenosa y confluente de oligodendrocitos con preservación relativa de los astrocitos y menor necrosis tisular, favoreciendo una mejor recuperación funcional.',
    affectedAnatomy: [
      'Nervio óptico anterior (con edema papilar y afectación perineural)',
      'Médula espinal (incluido cono medular)',
      'Sustancia blanca y gris profunda en niños (ADEM)',
      'Corteza cerebral (encefalitis cortical FLAIR)',
    ],
    atlasQuery: 'Optic nerve',
    manifestations: [
      'Neuritis óptica bilateral frecuente con edema marcado del disco óptico',
      'Mielitis transversa (a menudo afectando el cono medular con disfunción esfinteriana)',
      'Encefalopatía aguda diseminada en niños (fiebre, somnolencia, focalidad)',
      'Crisis epilépticas en encefalitis cortical',
    ],
    diagnostics:
      'Detección sérica de MOG-IgG mediante ensayo basado en células vivas junto con fenotipo clínico-radiológico compatible (realce perineural del nervio óptico, signo de la H en sustancia gris medular) y exclusión de EM/NMOSD.',
    differentials: [
      'Esclerosis múltiple',
      'NMOSD (AQP4-IgG positivo)',
      'ADEM seronegativa y meningoencefalitis infecciosa',
      'Papiledema por hipertensión intracraneal',
    ],
    managementPrinciples:
      'Respuesta habitualmente rápida a corticoides en brotes agudos (con descenso lento para evitar recaída precoz); plasmaféresis o inmunoglobulinas si hay mala respuesta. La inmunosupresión crónica suele reservarse para casos recidivantes.',
    complications: [
      'Disfunción vesical o sexual residual si compromete cono medular',
      'Recaídas frecuentes (en ~40–50 % de los pacientes)',
      'Déficit visual o epilepsia secundaria en una minoría',
    ],
    prognosis:
      'Recuperación de la agudeza visual y función motora significativamente mejor que en NMOSD AQP4+.',
    academicCase:
      'Niño de 10 años con somnolencia, ataxia y pérdida visual bilateral con intenso edema de papila tras un cuadro viral. La RM muestra lesiones mal definidas en sustancia blanca y tálamos, y el suero resulta positivo para MOG-IgG.',
    evidence: 'consolidada',
    refIds: ['nbk-499849', 'openstax-12-2', 'nbk-470353'],
    reviewedAt: '2026-12-18',
    relatedModules: ['cranial-nerves', 'histology', 'neuropathology'],
  },
  {
    id: 'adem',
    name: 'Encefalomielitis aguda diseminada (ADEM)',
    category: 'Desmielinizantes',
    definition:
      'Trastorno inflamatorio desmielinizante multifocal y habitualmente monofásico del SNC que debuta con encefalopatía aguda días o semanas después de una infección o, muy raramente, de una inmunización.',
    classification:
      'ADEM monofásica clásica (la mayoría) y ADEM multifásica (un segundo evento ≥3 meses después); una fracción importante se asocia a anticuerpos MOG-IgG.',
    epidemiology:
      'Predomina en niños menores de 10 años, con incidencia estimada de 0,2–0,6 por 100 000/año y ligera preferencia estacional invernal.',
    etiology:
      'Reacción inmunitaria posinfecciosa (mimetismo molecular tras infecciones virales respiratorias o exantemáticas).',
    riskFactors: [
      'Edad pediátrica',
      'Infección viral o bacteriana reciente (1–4 semanas previas)',
      'Presencia de anticuerpos anti-MOG',
    ],
    pathophysiology:
      'Inflamación perivenosa difusa con infiltración linfocítica y macrofágica que genera “manguitos” de desmielinización aguda en sustancia blanca y núcleos grises profundos, todas en un mismo estadio evolutivo.',
    affectedAnatomy: [
      'Sustancia blanca subcortical y profunda bilateral asimétrica',
      'Tálamos y ganglios basales',
      'Tronco encefálico, cerebelo y médula espinal',
    ],
    atlasQuery: 'Anterior nuclei of thalamus',
    manifestations: [
      'Encefalopatía aguda (irritabilidad, confusión, somnolencia o coma)',
      'Déficits neurológicos multifocales simultáneos (hemiparesia, ataxia, parálisis craneales)',
      'Fiebre, cefalea, vómitos y meningismo',
      'Crisis epilépticas y neuritis óptica bilateral',
    ],
    diagnostics:
      'Exclusión urgente de meningoencefalitis infecciosa mediante punción lumbar (pleocitosis linfocítica leve, PCR virales negativas). La RM muestra lesiones grandes, difusas, bilaterales y mal delimitadas en sustancia blanca y sustancia gris profunda, sin lesiones previas crónicas.',
    differentials: [
      'Encefalitis viral (VHS, enterovirus) y meningitis bacteriana',
      'Primer brote de esclerosis múltiple pediátrica',
      'Encefalitis autoinmune (anti-NMDA)',
      'NMOSD y vasculitis del SNC',
    ],
    managementPrinciples:
      'Cubrir empíricamente infección mientras se descarta, junto con soporte hospitalario e inmunoterapia aguda de primera línea (corticoides intravenosos; inmunoglobulinas o plasmaféresis en refractarios). Determinar MOG-IgG y AQP4-IgG.',
    complications: [
      'Edema cerebral severo e hipertensión intracraneal',
      'Compromiso respiratorio y estado epiléptico',
      'Secuelas cognitivas, conductuales o epilepsia en una minoría',
    ],
    prognosis:
      'Generalmente favorable: 60–80 % de los niños logra recuperación neurológica completa o casi completa en meses.',
    academicCase:
      'Escolar de 6 años que dos semanas después de una faringitis viral desarrolla letargo, ataxia, hemiparesia derecha y fiebre baja. Los cultivos y PCR de LCR son negativos; la RM evidencia lesiones algodonosas bilaterales en sustancia blanca y tálamos.',
    evidence: 'consolidada',
    refIds: ['nbk-499849', 'nbk-470162', 'openstax-12-2'],
    reviewedAt: '2026-12-18',
    relatedModules: ['neuroradiology', 'neurodevelopment', 'neuropathology'],
  },
  {
    id: 'mielitis-transversa-aguda',
    name: 'Mielitis transversa aguda',
    category: 'Desmielinizantes',
    definition:
      'Síndrome inflamatorio focal de la médula espinal que produce disfunción motora, sensitiva y autonómica bilateral aguda o subaguda por debajo de un nivel medular definido, tras excluir compresión extrínseca.',
    classification:
      'Parcial o completa; de segmento corto (<3 vértebras, típica de EM) o longitudinalmente extensa (≥3 vértebras, típica de NMOSD/MOGAD); idiopática o secundaria.',
    epidemiology:
      'Incidencia de 1–8 nuevos casos por millón/año; picos bimodales entre 10–19 y 30–39 años.',
    etiology:
      'Enfermedades desmielinizantes (EM, NMOSD, MOGAD), posinfecciosa, autoinmune sistémica (lupus, Sjögren, sarcoidosis), paraneoplásica o idiopática.',
    riskFactors: [
      'Infecciones virales recientes',
      'Esclerosis múltiple o enfermedades autoinmunes sistémicas',
      'Seropositividad para AQP4-IgG o MOG-IgG',
    ],
    pathophysiology:
      'Infiltración inflamatoria perivascular y desmielinización/lesión axonal en un segmento de la médula espinal que interrumpe tractos ascendentes (espinotalámico, cordones posteriores), descendentes (corticoespinal) y autonómicos.',
    affectedAnatomy: [
      'Segmento torácico (más frecuente) o cervical de la médula espinal',
      'Tractos corticoespinales y espinotalámicos',
      'Cordones posteriores y vías vesicales descendentes',
    ],
    manifestations: [
      'Nivel sensitivo bien definido en tronco o extremidades',
      'Paraparesia o tetraparesia progresiva (alcanza nadir entre 4 h y 21 días)',
      'Retención urinaria, incontinencia e íleo/estreñimiento',
      'Dolor dorsal radicular o sensación de banda constrictiva',
    ],
    diagnostics:
      'RM de columna urgente con contraste para descartar compresión medular (tumor, absceso, hernia) y confirmar señal intramedular hiperintensa en T2. Punción lumbar (pleocitosis/Índice IgG), RM cerebral y panel AQP4/MOG.',
    differentials: [
      'Compresión medular aguda (emergencia quirúrgica)',
      'Infarto de la arteria espinal anterior (nadir <4 h)',
      'Síndrome de Guillain-Barré (sin nivel sensitivo ni signos piramidales)',
      'Fístula arteriovenosa dural espinal y déficit de B12',
    ],
    managementPrinciples:
      'Tras excluir compresión, iniciar inmunoterapia antiinflamatoria aguda (corticoides intravenosos; plasmaféresis si es severa o refractaria), manejo vesical e intestinal, profilaxis tromboembólica y rehabilitación precoz.',
    complications: [
      'Paraplejia o tetraplejia residual',
      'Insuficiencia respiratoria (lesiones C3–C5)',
      'Espasticidad, dolor neuropático, infecciones urinarias y trombosis venosa',
    ],
    prognosis:
      'Aproximadamente un tercio se recupera bien, un tercio queda con discapacidad moderada y un tercio con secuelas graves; el inicio hiperagudo y el choque medular predicen peor evolución.',
    academicCase:
      'Adulto de 34 años con dolor interescapular, retención urinaria aguda, paraparesia progresiva en 48 horas e hipoestesia por debajo del nivel T6. La RM torácica descarta compresión y muestra realce intramedular focal en T5–T6.',
    evidence: 'consolidada',
    refIds: ['nbk-544267', 'nbk-560721', 'nbk-499849'],
    reviewedAt: '2026-12-18',
    relatedModules: ['spinal-cord', 'pathways', 'neuro-exam', 'neuropathology'],
  },

  // === NEUROMUSCULARES (6) ===
  {
    id: 'miastenia-grave',
    name: 'Miastenia grave',
    category: 'Neuromusculares',
    definition:
      'Trastorno autoinmune postsináptico de la unión neuromuscular caracterizado por debilidad muscular esquelética fluctuante y fatigabilidad que empeora con el uso repetido y mejora con el reposo.',
    classification:
      'Ocular pura o generalizada; de inicio temprano (<50 años, hiperplasia tímica) o tardío; según anticuerpos: anti-AChR (~85 %), anti-MuSK (~5–8 %), anti-LRP4 o seronegativa.',
    epidemiology:
      'Prevalencia de 15–30 por 100 000 habitantes; predomina en mujeres jóvenes y varones mayores.',
    etiology:
      'Autoanticuerpos contra el receptor nicotínico de acetilcolina (AChR) o proteínas estabilizadoras de la placa motora (MuSK, LRP4), frecuentemente vinculados a alteraciones del timo.',
    riskFactors: [
      'Hiperplasia tímica o timoma (10–15 %)',
      'Otras enfermedades autoinmunes (tiroiditis, artritis reumatoide)',
      'Infecciones, cirugía o fármacos desencadenantes (aminoglucósidos, fluoroquinolonas, magnesio)',
    ],
    pathophysiology:
      'Los anticuerpos anti-AChR bloquean el receptor, aceleran su internalización y activan el complemento destruyendo los pliegues postsinápticos, lo que reduce el margen de seguridad de la transmisión neuromuscular.',
    affectedAnatomy: [
      'Membrana postsináptica de la unión neuromuscular',
      'Músculos extraoculares y elevador del párpado',
      'Musculatura bulbar, facial, proximal y diafragma',
      'Timo (hiperplasia o timoma)',
    ],
    manifestations: [
      'Ptosis asimétrica y diplopía fluctuantes (peores al final del día)',
      'Disartria nasal, disfagia y debilidad masticatoria',
      'Debilidad proximal de extremidades y flexores cervicales',
      'Sensibilidad, pupilas y reflejos osteotendinosos completamente normales',
    ],
    diagnostics:
      'Autoanticuerpos séricos (anti-AChR, anti-MuSK), prueba de la bolsa de hielo, estimulación nerviosa repetitiva (respuesta decremental >10 %), EMG de fibra única y TC de tórax obligatoria para evaluar el timo.',
    differentials: [
      'Síndrome miasténico de Lambert-Eaton',
      'Botulismo',
      'Esclerosis lateral amiotrófica bulbar y oftalmoplejía tiroidea',
      'Síndrome de Miller Fisher (variante de Guillain-Barré)',
    ],
    managementPrinciples:
      'Sintomáticos (inhibidores de acetilcolinesterasa como piridostigmina), inmunosupresión o biológicos dirigidos (anti-FcRn, anti-complemento) y timectomía en timoma o miastenia generalizada AChR+ seleccionada. La crisis miasténica es emergencia en UCI tratada con plasmaféresis o inmunoglobulinas y soporte ventilatorio.',
    complications: [
      'Crisis miasténica con insuficiencia respiratoria aguda',
      'Neumonía por aspiración',
      'Crisis colinérgica por exceso de inhibidores de acetilcolinesterasa',
    ],
    prognosis:
      'Con tratamiento moderno, la mayoría alcanza control adecuado o remisión farmacológica y una expectativa de vida casi normal.',
    academicCase:
      'Mujer de 29 años con caída del párpado izquierdo y visión doble vespertina que mejoran tras dormir o aplicar frío local, junto con voz nasal al leer en voz alta. Reflejos y pupilas normales; anti-AChR elevados.',
    evidence: 'consolidada',
    refIds: ['openstax-12-3', 'openstax-13-4', 'nbk-539894'],
    reviewedAt: '2026-12-18',
    relatedModules: ['synapse', 'pns', 'neuropharmacology', 'neuropathology'],
  },
  {
    id: 'lambert-eaton',
    name: 'Síndrome miasténico de Lambert-Eaton',
    category: 'Neuromusculares',
    definition:
      'Trastorno autoinmune presináptico de la unión neuromuscular que produce debilidad muscular proximal progresiva, hiporreflexia y disautonomía, frecuentemente como síndrome paraneoplásico.',
    classification:
      'Paraneoplásico (50–60 %, asociado casi siempre a carcinoma pulmonar de células pequeñas) y no paraneoplásico/autoinmune.',
    epidemiology:
      'Prevalencia rara (~3 por millón); suele aparecer en mayores de 50 años, especialmente en varones fumadores en la forma paraneoplásica.',
    etiology:
      'Autoanticuerpos IgG contra canales de calcio dependientes de voltaje tipo P/Q (VGCC) de la terminal nerviosa presináptica.',
    riskFactors: [
      'Tabaquismo intenso y cáncer pulmonar de células pequeñas',
      'Otras enfermedades autoinmunes (en la forma no tumoral)',
    ],
    pathophysiology:
      'El bloqueo de canales VGCC tipo P/Q impide la entrada normal de calcio ante el potencial de acción, reduciendo la exocitosis vesicular de acetilcolina tanto en la placa motora como en sinapsis autonómicas; el ejercicio breve acumula calcio y facilita temporalmente la liberación.',
    affectedAnatomy: [
      'Terminal axonal presináptica de la unión neuromuscular',
      'Sinapsis autonómicas colinérgicas',
      'Musculatura proximal (cintura pélvica y escapular)',
    ],
    manifestations: [
      'Debilidad proximal de miembros inferiores que puede mejorar transitoriamente tras ejercicio',
      'Hiporreflexia o arreflexia con facilitación posejercicio',
      'Disfunción autonómica: boca seca, estreñimiento, hipotensión ortostática',
      'Menor afectación ocular inicial que en la miastenia grave',
    ],
    diagnostics:
      'Anticuerpos anti-VGCC tipo P/Q, estimulación nerviosa repetitiva a alta frecuencia o posejercicio con respuesta incremental característica (>60–100 %), y búsqueda exhaustiva y seriada de neoplasia pulmonar (TC/PET).',
    differentials: [
      'Miastenia grave (sin disautonomía, reflejos normales, empeora con ejercicio)',
      'Miopatías inflamatorias (polimiositis)',
      'Botulismo y polineuropatías',
    ],
    managementPrinciples:
      'La prioridad absoluta es identificar y tratar el tumor subyacente (puede mejorar significativamente el síndrome). A nivel sintomático se emplean bloqueadores de canales de potasio (amifampridina) e inmunoterapia si persiste discapacidad, bajo guía especializada.',
    complications: [
      'Progresión de la neoplasia pulmonar subyacente',
      'Insuficiencia respiratoria (menos frecuente que en miastenia)',
      'Caídas y disautonomía severa',
    ],
    prognosis:
      'En la forma paraneoplásica depende del pronóstico oncológico; en la autoinmune la supervivencia es cercana a la normal con tratamiento.',
    academicCase:
      'Varón de 63 años fumador con debilidad progresiva en muslos para levantarse de la silla, sequedad bucal intensa y arreflexia rotuliana que reaparece brevemente tras contraer el cuádriceps. La estimulación de alta frecuencia muestra marcado incremento.',
    evidence: 'consolidada',
    refIds: ['openstax-12-3', 'openstax-13-4', 'nbk-539894'],
    reviewedAt: '2026-12-18',
    relatedModules: ['synapse', 'pns', 'ans', 'neuropathology'],
  },
  {
    id: 'distrofia-duchenne',
    name: 'Distrofia muscular de Duchenne',
    category: 'Neuromusculares',
    definition:
      'Miopatía hereditaria grave recesiva ligada al cromosoma X causada por ausencia de distrofina funcional, que origina degeneración muscular progresiva desde la primera infancia.',
    classification:
      'Espectro de distrofinopatías: Duchenne (ausencia de distrofina, grave) y Becker (distrofina parcialmente funcional, curso más leve y tardío).',
    epidemiology:
      'Incidencia aproximada de 1 por cada 3500–5000 varones recién nacidos vivos.',
    etiology:
      'Mutaciones (frecuentemente deleciones fuera del marco de lectura) en el gen DMD (Xp21.2); alrededor de un tercio ocurre de novo.',
    riskFactors: [
      'Sexo masculino y madre portadora',
      'Antecedente familiar de distrofinopatía',
    ],
    pathophysiology:
      'La distrofina ancla el citoesqueleto de actina al complejo glucoproteico del sarcolema y la matriz extracelular; su ausencia produce fragilidad mecánica durante la contracción, entrada excesiva de calcio, necrosis de miofibrillas y reemplazo por tejido fibroadiposo.',
    affectedAnatomy: [
      'Músculo esquelético (cintura pélvica, escapular y pantorrillas)',
      'Miocardio (miocardiopatía dilatada)',
      'Diafragma y musculatura intercostal',
    ],
    manifestations: [
      'Retraso motor, caídas frecuentes y marcha anadeante entre los 2 y 5 años',
      'Signo de Gowers (trepar sobre los propios muslos para incorporarse)',
      'Seudohipertrofia de pantorrillas (infiltración fibroadiposa)',
      'Escoliosis, miocardiopatía dilatada y dificultad de aprendizaje variable',
    ],
    diagnostics:
      'Creatina cinasa (CK) sérica marcadamente elevada (10–100 veces lo normal) y confirmación mediante prueba genética molecular del gen DMD (evitando biopsia muscular en la mayoría de casos).',
    differentials: [
      'Distrofia muscular de Becker',
      'Atrofia muscular espinal tipo 3',
      'Distrofias de cinturas (LGMD) y miopatías inflamatorias',
    ],
    managementPrinciples:
      'Cuidado multidisciplinario: fisioterapia, prevención de contracturas, vigilancia cardiológica y respiratoria periódica (ventilación no invasiva), corticoides prolongados supervisados para preservar la marcha y terapias moleculares emergentes (salto de exón o terapia génica) según mutación y guías vigentes.',
    complications: [
      'Pérdida de la marcha hacia los 10–13 años sin soporte óptimo',
      'Insuficiencia respiratoria restrictiva y escoliosis severa',
      'Miocardiopatía dilatada, insuficiencia cardíaca y arritmias',
    ],
    prognosis:
      'Aunque sigue siendo limitante, el cuidado cardiopulmonar y los corticoides han extendido la supervivencia media hacia la tercera o cuarta década de la vida.',
    academicCase:
      'Niño de 4 años con dificultad para correr y subir escaleras, pantorrillas voluminosas y maniobra de Gowers positiva al levantarse del suelo. La CK sérica supera 15 000 U/L y el estudio genético confirma deleción en DMD.',
    evidence: 'consolidada',
    refIds: ['openstax-13-4', 'openstax-12-1', 'ninds-brain'],
    reviewedAt: '2026-12-18',
    relatedModules: ['motor', 'pns', 'neuropathology'],
  },
  {
    id: 'distrofia-miotonica-1',
    name: 'Distrofia miotónica tipo 1',
    category: 'Neuromusculares',
    definition:
      'Enfermedad multisistémica autosómica dominante (enfermedad de Steinert) que combina debilidad muscular distal y facial progresiva con miotonía (dificultad para relajar el músculo tras la contracción).',
    classification:
      'Congénita (más grave, transmisión materna habitual), infantil, clásica del adulto y leve/tardía, según el tamaño de la expansión CTG.',
    epidemiology:
      'Distrofia muscular más prevalente en adultos (~1 por 8000 a 20 000 habitantes).',
    etiology:
      'Expansión inestable del trinucleótido CTG (>50 repeticiones) en la región 3’ no traducida del gen DMPK (cromosoma 19q13.3).',
    riskFactors: [
      'Progenitor afectado (herencia autosómica dominante con anticipación)',
      'Mayor longitud de repeticiones CTG',
      'Transmisión materna (para la forma congénita severa)',
    ],
    pathophysiology:
      'Mecanismo de toxicidad por ARN: el ARN mensajero mutado forma focos nucleares que secuestran proteínas reguladoras del empalme alternativo (como MBNL1), alterando el procesamiento de canales de cloruro musculares (CLCN1, causando miotonía), receptores de insulina y canales cardíacos.',
    affectedAnatomy: [
      'Musculatura distal (antebrazos, manos, dorsiflexores del pie)',
      'Músculos faciales, temporales, esternocleidomastoideos y faríngeos',
      'Sistema de conducción cardíaca y cristalino',
      'SNC (somnolencia, sustancia blanca) y sistema endocrino',
    ],
    manifestations: [
      'Miotonía de prensión (dificultad para soltar la mano) y de percusión',
      'Debilidad facial (“facies miopática” en hacha), ptosis y calvicie frontal precoz',
      'Debilidad distal (pie caído) y disfagia',
      'Cataratas precoces, bloqueos cardíacos/arritmias, resistencia a insulina e hipersomnia',
    ],
    diagnostics:
      'Prueba genética molecular cuantificando repeticiones CTG en DMPK; la EMG evidencia descargas miotónicas características (“sonido de avión en picada”).',
    differentials: [
      'Distrofia miotónica tipo 2 (predominio proximal, gen CNBP)',
      'Miotonía congénita (canalopatía sin afectación multisistémica)',
      'Distrofia facioescapulohumeral',
    ],
    managementPrinciples:
      'Vigilancia periódica estricta de ECG/Holter y ecocardiograma (alto riesgo de muerte súbita), control oftalmológico, respiratorio, endocrino y asesoramiento genético. Rehabilitación, órtesis y cautela especial ante anestesia y sedantes.',
    complications: [
      'Bloqueo auriculoventricular completo, arritmias y muerte súbita cardíaca',
      'Insuficiencia respiratoria e hipoventilación nocturna',
      'Complicaciones anestésicas, cataratas e infertilidad',
    ],
    prognosis:
      'La esperanza de vida se reduce principalmente por eventos cardíacos y respiratorios; el seguimiento cardiológico preventivo mejora la supervivencia.',
    academicCase:
      'Varón de 33 años con ptosis bilateral, atrofia temporal, calvicie frontal y dificultad para abrir la mano tras saludar; presenta además cataratas incipientes y bloqueo AV de primer grado. La prueba genética confirma expansión CTG en DMPK.',
    evidence: 'consolidada',
    refIds: ['openstax-13-4', 'nbk-546639', 'ninds-brain'],
    reviewedAt: '2026-12-18',
    relatedModules: ['motor', 'pns', 'electrophysiology', 'neuropathology'],
  },
  {
    id: 'atrofia-muscular-espinal',
    name: 'Atrofia muscular espinal (AME)',
    category: 'Neuromusculares',
    definition:
      'Enfermedad neurodegenerativa hereditaria autosómica recesiva caracterizada por degeneración selectiva de las motoneuronas alfa del asta anterior medular, produciendo debilidad proximal simétrica y atrofia.',
    classification:
      'Tipos 0 a 4 según edad de inicio e hito motor máximo alcanzado (tipo 1 o Werdnig-Hoffmann: nunca se sienta; tipo 2: se sienta; tipo 3 o Kugelberg-Welander: camina; tipo 4: inicio adulto).',
    epidemiology:
      'Incidencia aproximada de 1 por cada 6000–10 000 nacidos vivos; frecuencia de portadores cercana a 1 en 40–50.',
    etiology:
      'Deleción o mutación homocigota del gen SMN1 (cromosoma 5q13); la gravedad se atenúa inversamente según el número de copias del gen parálogo SMN2.',
    riskFactors: [
      'Ambos progenitores portadores de variante en SMN1 (25 % de riesgo)',
      'Bajo número de copias de SMN2 (fenotipo más grave)',
    ],
    pathophysiology:
      'La deficiencia de la proteína SMN (esencial para ensamblar ribonucleoproteínas nucleares y el empalme de ARN) provoca muerte progresiva de motoneuronas inferiores con preservación de la sensibilidad y la cognición.',
    affectedAnatomy: [
      'Motoneuronas alfa del asta anterior de la médula espinal',
      'Núcleos motores bulbares inferiores (en tipos graves)',
      'Musculatura esquelética proximal e intercostal',
    ],
    manifestations: [
      'Hipotonía marcada (“lactante flácido”) y debilidad proximal simétrica (piernas > brazos)',
      'Arreflexia osteotendinosa y fasciculaciones linguales',
      'Respiración paradójica en campana (diafragma relativamente preservado vs. intercostales)',
      'Sensibilidad e inteligencia completamente normales',
    ],
    diagnostics:
      'Estudio genético molecular que demuestra ausencia/mutación de SMN1 y cuantifica copias de SMN2 (incluido progresivamente en cribado neonatal en numerosos países).',
    differentials: [
      'Miopatías congénitas y distrofia miotónica congénita',
      'Botulismo infantil',
      'Esclerosis lateral amiotrófica (en adultos)',
      'Síndrome de Prader-Willi',
    ],
    managementPrinciples:
      'El diagnóstico y tratamiento tempranos (idealmente presintomáticos) son decisivos. Existen terapias modificadoras aprobadas que aumentan la proteína SMN (oligonucleótidos antisentido, moduladores orales de empalme o terapia génica), combinadas con soporte respiratorio, nutricional y ortopédico multidisciplinario.',
    complications: [
      'Insuficiencia respiratoria e infecciones pulmonares recurrentes',
      'Disfagia, aspiración y desnutrición',
      'Escoliosis severa y contracturas articulares',
    ],
    prognosis:
      'Históricamente la AME tipo 1 era letal antes de los 2 años; las terapias modificadoras modernas han incrementado notablemente la supervivencia y los hitos motores.',
    academicCase:
      'Lactante de 3 meses alerta y con buena sonrisa social, pero con hipotonía severa en postura de “rana”, ausencia de reflejos, fasciculaciones en lengua y respiración abdominal. El análisis molecular confirma deleción homocigota en SMN1.',
    evidence: 'consolidada',
    refIds: ['nbk-544267', 'openstax-13-2', 'openstax-13-4'],
    reviewedAt: '2026-12-18',
    relatedModules: ['spinal-cord', 'motor', 'neurodevelopment', 'neuropathology'],
  },
  {
    id: 'botulismo',
    name: 'Botulismo',
    category: 'Neuromusculares',
    definition:
      'Intoxicación neuroparalítica aguda potencialmente mortal causada por las neurotoxinas de Clostridium botulinum, que bloquean de forma presináptica la liberación de acetilcolina y originan parálisis flácida descendente.',
    classification:
      'Alimentario (toxina preformada), del lactante (colonización intestinal, clásicamente asociada a miel), por heridas, iatrogénico e inhalatorio.',
    epidemiology:
      'Infrecuente pero de notificación obligatoria por riesgo de brotes y necesidad de tratamiento inmediato.',
    etiology:
      'Exotoxinas proteicas (serotipos A, B, E y F en humanos) producidas por el bacilo grampositivo anaerobio formador de esporas Clostridium botulinum.',
    riskFactors: [
      'Consumo de conservas caseras mal esterilizadas (baja acidez)',
      'Ingesta de miel en menores de 12 meses (botulismo infantil)',
      'Heridas contaminadas o inyección de drogas ilícitas',
    ],
    pathophysiology:
      'La toxina escinde proteolíticamente proteínas del complejo SNARE (SNAP-25, sinaptobrevina o sintaxina) en terminales colinérgicas periféricas, impidiendo la fusión vesicular y liberación de acetilcolina en placas motoras y fibras autonómicas.',
    affectedAnatomy: [
      'Terminales presinápticas colinérgicas neuromusculares',
      'Nervios craneales bulbares y oculomotores',
      'Sinapsis parasimpáticas y simpáticas preganglionares',
    ],
    manifestations: [
      'Parálisis flácida aguda, simétrica y descendente con paciente afebril y consciente',
      'Afectación craneal precoz: diplopía, ptosis, midriasis arreactiva, disartria y disfagia',
      'Síntomas autonómicos: boca seca, estreñimiento, íleo y retención urinaria',
      'Debilidad respiratoria progresiva; sensibilidad conservada',
    ],
    diagnostics:
      'Sospecha clínica urgente (nunca esperar confirmación para tratar). Confirmación mediante detección de toxina o cultivo en suero, heces o alimento sospechoso; electrodiagnóstico muestra potenciales bajos y facilitación a alta frecuencia.',
    differentials: [
      'Síndrome de Guillain-Barré (típica parálisis ascendente y alteración sensitiva) y Miller Fisher',
      'Miastenia grave (sin midriasis fija ni íleo)',
      'Intoxicación por organofosforados o saxitoxina',
      'Ictus de tronco encefálico',
    ],
    managementPrinciples:
      'Emergencia médica: monitorización respiratoria estrecha y ventilación mecánica precoz si es necesaria, y administración inmediata de antitoxina botulínica específica (o inmunoglobulina humana en lactantes) para neutralizar toxina circulante. Desbridamiento en botulismo de heridas.',
    complications: [
      'Insuficiencia respiratoria aguda y muerte sin soporte ventilatorio',
      'Neumonía asociada a ventilación e íleo prolongado',
      'Trombosis venosa y fatiga persistente',
    ],
    prognosis:
      'La mortalidad se ha reducido a <5–10 % con soporte intensivo oportuno; la recuperación completa requiere semanas o meses mientras brotan nuevas terminales axonales.',
    academicCase:
      'Dos adultos acuden 24 horas después de compartir conservas caseras con visión borrosa, pupilas dilatadas poco reactivas, ptosis, disfagia y debilidad progresiva en brazos, estando afebriles y alertas con sensibilidad normal.',
    evidence: 'consolidada',
    refIds: ['openstax-12-3', 'openstax-13-4', 'nbk-539894'],
    reviewedAt: '2026-12-18',
    relatedModules: ['synapse', 'pns', 'cranial-nerves', 'neuropathology'],
  },

  // === NEUROPATÍAS (7) ===
  {
    id: 'polineuropatia-diabetica',
    name: 'Polineuropatía diabética',
    category: 'Neuropatías',
    definition:
      'Daño nervioso periférico crónico y heterogéneo atribuible a diabetes mellitus, cuya presentación más frecuente es una polineuropatía sensitivomotora distal, simétrica y dependiente de la longitud (“en guante y calcetín”).',
    classification:
      'Polineuropatía simétrica distal (más común), neuropatía autonómica diabética, mononeuropatías (p. ej., PC III respetando pupila) y radiculoplexopatía (amiotrofia diabética).',
    epidemiology:
      'Causa más frecuente de polineuropatía en el mundo; afecta hasta al 30–50 % de las personas con diabetes de larga evolución.',
    etiology:
      'Hiperglucemia crónica y disfunción metabólica/microvascular asociada a diabetes tipos 1 y 2.',
    riskFactors: [
      'Duración de la diabetes y mal control glucémico (HbA1c elevada)',
      'Hipertensión arterial, dislipidemia y obesidad',
      'Tabaquismo y consumo de alcohol',
    ],
    pathophysiology:
      'La hiperglucemia induce estrés oxidativo, acumulación de sorbitol (vía de los polioles), productos finales de glicación avanzada y microangiopatía de los vasa nervorum, dañando primero los axones más largos (fibras finas dolorosas y luego gruesas).',
    affectedAnatomy: [
      'Nervios periféricos distales (miembros inferiores antes que superiores)',
      'Fibras nociceptivas Aδ/C y propioceptivas Aα/Aβ',
      'Fibras autonómicas periféricas',
    ],
    manifestations: [
      'Parestesias, ardor u hormigueo distal en pies (“en calcetín”)',
      'Hipoestesia termoalgésica y vibratoria progresiva',
      'Arreflexia aquílea y debilidad distal tardía',
      'Disautonomía: hipotensión ortostática, gastroparesia y anhidrosis',
    ],
    diagnostics:
      'Clínico mediante examen sensitivo (monofilamento, diapasón, reflejos) en paciente diabético, excluyendo otras causas (déficit de B12, hipotiroidismo, alcohol, gammapatía). Estudios de conducción nerviosa solo en cuadros atípicos o asimétricos.',
    differentials: [
      'Polineuropatía alcohólica o por déficit de vitamina B12',
      'CIDP y neuropatías vasculíticas',
      'Neuropatía urémica o por fármacos neurotóxicos',
      'Enfermedad de Charcot-Marie-Tooth',
    ],
    managementPrinciples:
      'No existe reversión completa del daño axonal; la prevención se centra en control glucémico óptimo, manejo de riesgo cardiovascular y cuidado diario exhaustivo de los pies. Para dolor neuropático se consideran neuromoduladores (duloxetina, pregabalina/gabapentina o tricíclicos) bajo prescripción individual.',
    complications: [
      'Úlceras plantares indoloras e infecciones graves (pie diabético)',
      'Neuroartropatía de Charcot y amputaciones',
      'Caídas por pérdida propioceptiva y arritmias autonómicas',
    ],
    prognosis:
      'Crónica y progresiva si persiste hiperglucemia; el control metabólico temprano frena su evolución y previene amputaciones.',
    academicCase:
      'Paciente de 58 años con diabetes tipo 2 de 14 años de evolución que refiere ardor nocturno y adormecimiento en ambos pies. Al examen presenta pérdida de sensibilidad al monofilamento, hipopalestesia distal y ausencia de reflejos aquíleos.',
    evidence: 'consolidada',
    refIds: ['nbk-542220', 'openstax-13-4', 'openstax-15-1'],
    reviewedAt: '2026-12-18',
    relatedModules: ['pns', 'sensory', 'ans', 'neuropathology'],
  },
  {
    id: 'guillain-barre',
    name: 'Síndrome de Guillain-Barré',
    category: 'Neuropatías',
    definition:
      'Polirradiculoneuropatía inflamatoria aguda, autoinmune y habitualmente posinfecciosa que provoca debilidad muscular progresiva rápidamente ascendente acompañada de hiporreflexia o arreflexia.',
    classification:
      'AIDP (desmielinizante, más común en Occidente), AMAN (axonal motora pura), AMSAN (axonal sensitivomotora) y síndrome de Miller Fisher (oftalmoplejía, ataxia, arreflexia).',
    epidemiology:
      'Incidencia de 1–2 por 100 000 habitantes/año; primera causa mundial de parálisis flácida aguda desde la reducción de la poliomielitis.',
    etiology:
      'Respuesta autoinmune por mimetismo molecular 1–4 semanas tras una infección (Campylobacter jejuni es el agente más clásico; también CMV, VEB, Mycoplasma y Zika).',
    riskFactors: [
      'Gastroenteritis reciente por Campylobacter jejuni',
      'Infección respiratoria viral o bacteriana previa',
      'Cirugía reciente y mayor edad',
    ],
    pathophysiology:
      'Anticuerpos y macrófagos atacan gangliósidos y proteínas de la mielina (AIDP) o del axolema/nodos de Ranvier (AMAN/AMSAN) en raíces nerviosas y nervios periféricos, produciendo bloqueo de conducción.',
    affectedAnatomy: [
      'Raíces espinales anteriores y posteriores',
      'Nervios periféricos motores, sensitivos y autonómicos',
      'Nervios craneales (especialmente facial y bulbares)',
    ],
    manifestations: [
      'Debilidad flácida simétrica ascendente (alcanza nadir en ≤4 semanas)',
      'Hiporreflexia o arreflexia osteotendinosa precoz',
      'Parestesias distales y dolor lumbar o radicular intenso',
      'Diplejía facial, disautonomía (arritmias, labilidad tensional) y fallo respiratorio',
    ],
    diagnostics:
      'Clínico apoyado por punción lumbar (disociación albúmino-citológica: proteínas elevadas con recuento celular normal tras la primera semana) y estudios de conducción nerviosa/EMG; anticuerpos anti-GQ1b en Miller Fisher.',
    differentials: [
      'Mielitis transversa aguda y compresión medular',
      'Botulismo y crisis miasténica',
      'Polineuropatía del paciente crítico y parálisis hipopotasémica',
      'CIDP de inicio agudo',
    ],
    managementPrinciples:
      'Emergencia hospitalaria con monitorización estrecha de la capacidad vital forzada y del ritmo cardíaco. Inmunoterapia de primera línea con inmunoglobulina intravenosa o plasmaféresis (equivalentes en eficacia); los corticoides orales/IV NO son eficaces. Rehabilitación temprana.',
    complications: [
      'Insuficiencia respiratoria que requiere ventilación mecánica (~20–30 %)',
      'Arritmias letales e inestabilidad autonómica',
      'Trombosis venosa profunda, neumonía y dolor neuropático persistente',
    ],
    prognosis:
      'Mortalidad del 3–7 %; alrededor del 80 % recupera la marcha independiente en 6–12 meses, aunque la fatiga o debilidad residual pueden persistir.',
    academicCase:
      'Adulto de 41 años que dos semanas después de una diarrea febril presenta hormigueo en pies y debilidad progresiva bilateral que asciende a muslos y brazos en 5 días, con arreflexia global. El LCR muestra proteínas elevadas y 2 leucocitos/μL.',
    evidence: 'consolidada',
    refIds: ['nbk-542220', 'openstax-12-2', 'openstax-13-4'],
    reviewedAt: '2026-12-18',
    relatedModules: ['pns', 'motor', 'neuro-clinic', 'neuropathology'],
  },
  {
    id: 'cidp',
    name: 'Polineuropatía desmielinizante inflamatoria crónica (CIDP)',
    category: 'Neuropatías',
    definition:
      'Neuropatía autoinmune desmielinizante adquirida y crónica de raíces y nervios periféricos que produce debilidad proximal y distal progresiva o recurrente durante más de 8 semanas.',
    classification:
      'CIDP típica (simétrica sensitivomotora proximal y distal) y variantes (distal, multifocal/síndrome de Lewis-Sumner, motora o sensitiva).',
    epidemiology:
      'Prevalencia estimada de 1–9 por 100 000 adultos; ligeramente más común en varones y mayores de 40 años.',
    etiology:
      'Inmunomediada (celular y humoral) contra antígenos de la mielina periférica; se asocia ocasionalmente a gammapatías monoclonales o diabetes.',
    riskFactors: [
      'Edad adulta media o avanzada',
      'Gammapatía monoclonal de significado incierto (descartar POEMS)',
      'Infecciones o enfermedad autoinmune previa (asociación menor que en SGB)',
    ],
    pathophysiology:
      'Ataque inflamatorio crónico que induce ciclos repetidos de desmielinización segmentaria y remielinización (aspecto histológico en “bulbo de cebolla”), con bloqueo de conducción y pérdida axonal secundaria si no se trata.',
    affectedAnatomy: [
      'Raíces nerviosas espinales y plexos',
      'Nervios periféricos mielinizados proximales y distales',
    ],
    manifestations: [
      'Debilidad simétrica tanto proximal como distal progresando >8 semanas',
      'Arreflexia o hiporreflexia generalizada',
      'Parestesias, ataxia sensitiva y pérdida vibratoria/propioceptiva',
      'Curso lentamente progresivo o en brotes con remisiones parciales',
    ],
    diagnostics:
      'Estudios de conducción nerviosa que demuestran desmielinización (enlentecimiento marcado, latencias prolongadas, bloqueo de conducción), disociación albúmino-citológica en LCR y RM de plexos (engrosamiento/realce). Excluir nodopatías autoinmunes y gammapatías.',
    differentials: [
      'Síndrome de Guillain-Barré (evolución ≤4 semanas)',
      'Polineuropatía diabética avanzada',
      'Enfermedad de Charcot-Marie-Tooth tipo 1',
      'Síndrome POEMS y amiloidosis',
    ],
    managementPrinciples:
      'Neuropatía potencialmente tratable: terapias de primera línea incluyen corticoides, inmunoglobulinas (IV o subcutáneas) o plasmaféresis, seguidas de mantenimiento individualizado y fisioterapia para evitar daño axonal permanente.',
    complications: [
      'Pérdida de marcha y discapacidad crónica',
      'Efectos adversos de inmunoterapia prolongada',
      'Ataxia severa y caídas',
    ],
    prognosis:
      'La mayoría mejora o se estabiliza con inmunoterapia, aunque muchos requieren tratamiento de mantenimiento prolongado.',
    academicCase:
      'Hombre de 52 años con 4 meses de dificultad progresiva para subir escaleras y abotonar camisas, marcha inestable y arreflexia global. La conducción nerviosa evidencia bloqueo de conducción y el LCR muestra hiperproteinorraquia sin pleocitosis.',
    evidence: 'consolidada',
    refIds: ['nbk-542220', 'openstax-12-2', 'openstax-13-4'],
    reviewedAt: '2026-12-18',
    relatedModules: ['pns', 'histology', 'neuropathology'],
  },
  {
    id: 'charcot-marie-tooth',
    name: 'Enfermedad de Charcot-Marie-Tooth',
    category: 'Neuropatías',
    definition:
      'Grupo genéticamente heterogéneo de polineuropatías hereditarias sensitivomotoras lentamente progresivas caracterizadas por debilidad y atrofia distal de extremidades y deformidades del pie.',
    classification:
      'CMT1 (desmielinizante autosómica dominante; CMT1A es la más común), CMT2 (axonal), CMTX (ligada al X) y CMT4 (autosómica recesiva).',
    epidemiology:
      'Neuropatía hereditaria más frecuente (~1 por cada 2500 personas).',
    etiology:
      'Más de 100 genes descritos; la duplicación del gen PMP22 (proteína de mielina periférica 22) en el cromosoma 17p11.2 causa ~70 % de los casos de CMT1.',
    riskFactors: [
      'Historia familiar de neuropatía hereditaria',
      'Exposición a fármacos neurotóxicos (p. ej., vincristina), que precipitan empeoramiento grave',
    ],
    pathophysiology:
      'La sobreexpresión o mutación de proteínas estructurales de la célula de Schwann o del axón produce desmielinización/remielinización crónica o degeneración axonal dependiente de la longitud.',
    affectedAnatomy: [
      'Nervios periféricos motores y sensitivos de extremidades',
      'Células de Schwann (CMT1) o axones largos (CMT2)',
      'Musculatura peronea e intrínseca de pies y manos',
    ],
    manifestations: [
      'Pie cavo (arco plantar elevado), dedos en martillo y esguinces frecuentes',
      'Debilidad distal con pie caído y marcha en estepaje',
      'Atrofia de pantorrillas (“piernas en botella de champán invertida”)',
      'Hipoestesia distal leve, hiporreflexia y debilidad intrínseca de manos tardía',
    ],
    diagnostics:
      'Historia familiar, estudios de conducción nerviosa (enlentecimiento uniforme sin bloqueo en CMT1 vs. amplitudes bajas en CMT2) y confirmación mediante pruebas genéticas dirigidas (duplicación PMP22 primero).',
    differentials: [
      'CIDP (adquirida, asimétrica en electrodiagnóstico)',
      'Ataxia de Friedreich (cursa con ataxia cerebelosa y miocardiopatía)',
      'Polineuropatía diabética o carencial',
      'Neuropatía hereditaria con parálisis por presión (deleción PMP22)',
    ],
    managementPrinciples:
      'No existe terapia génica curativa generalizada; el enfoque incluye fisioterapia, órtesis tobillo-pie, calzado adaptado, cirugía ortopédica reconstructiva en deformidades severas, asesoramiento genético y evitación estricta de fármacos neurotóxicos.',
    complications: [
      'Deformidades esqueléticas progresivas y úlceras por presión',
      'Caídas frecuentes y dolor musculoesquelético',
      'Compromiso respiratorio ocasional en subtipos graves',
    ],
    prognosis:
      'Progresión muy lenta; la mayoría conserva la capacidad de caminar con ayudas y tiene una esperanza de vida normal.',
    academicCase:
      'Joven de 19 años con pies cavos bilaterales, dedos en martillo, dificultad para caminar de talones y atrofia distal de piernas; su madre tiene hallazgos similares. Las velocidades de conducción motoras están uniformemente reducidas y se confirma duplicación de PMP22.',
    evidence: 'consolidada',
    refIds: ['nbk-542220', 'openstax-12-2', 'openstax-13-4'],
    reviewedAt: '2026-12-18',
    relatedModules: ['pns', 'motor', 'neuropathology'],
  },
  {
    id: 'sindrome-tunel-carpiano',
    name: 'Síndrome del túnel carpiano',
    category: 'Neuropatías',
    definition:
      'Mononeuropatía por atrapamiento del nervio mediano a su paso por el túnel carpiano en la muñeca, debajo del retináculo flexor (ligamento transverso del carpo).',
    classification:
      'Leve (síntomas sensitivos intermitentes), moderado (déficit sensitivo persistente) o grave (debilidad y atrofia de la eminencia tenar).',
    epidemiology:
      'Neuropatía compresiva más frecuente del ser humano (prevalencia de 3–5 % en adultos); tres veces más común en mujeres.',
    etiology:
      'Aumento de la presión dentro del canal osteofibroso inextensible por tenosinovitis, retención de líquidos, movimientos repetitivos o enfermedades sistémicas.',
    riskFactors: [
      'Embarazo y obesidad',
      'Diabetes mellitus, hipotiroidismo y artritis reumatoide',
      'Actividades manuales repetitivas o exposición a vibración',
      'Fracturas previas de muñeca y amiloidosis',
    ],
    pathophysiology:
      'La compresión mecánica produce isquemia venosa intraneural, edema y desmielinización focal del nervio mediano; si es prolongada, evoluciona a degeneración axonal de fibras motoras y sensitivas.',
    affectedAnatomy: [
      'Nervio mediano en la muñeca',
      'Túnel carpiano y retináculo flexor',
      'Territorio palmar de los 3,5 dedos radiales',
      'Músculos de la eminencia tenar',
    ],
    manifestations: [
      'Parestesias y dolor nocturno en pulgar, índice, medio y mitad radial del anular',
      'Alivio al sacudir la mano (signo de Flick)',
      'Preservación de la sensibilidad de la palma proximal (rama cutánea palmar superficial)',
      'Debilidad de abducción del pulgar y atrofia tenar en estadios avanzados',
    ],
    diagnostics:
      'Clínico apoyado por maniobras provocadoras (Phalen y Tinel), estudios de conducción nerviosa (latencia distal prolongada del mediano) para confirmar y graduar gravedad, y ecografía del nervio mediano.',
    differentials: [
      'Radiculopatía cervical C6–C7',
      'Atrapamiento proximal del nervio mediano (síndrome del pronador)',
      'Neuropatía cubital (afecta 4.º y 5.º dedos)',
      'Polineuropatía periférica y tenosinovitis de De Quervain',
    ],
    managementPrinciples:
      'En casos leves o moderados, férula nocturna en posición neutra, ergonomía y valoración de infiltración local con corticoide. En formas graves, con pérdida axonal o refractarias, descompresión quirúrgica del ligamento transverso del carpo.',
    complications: [
      'Atrofia tenar irreversible y pérdida de destreza fina',
      'Hipoestesia crónica y dolor persistente',
    ],
    prognosis:
      'Excelente cuando se trata antes de la denervación axonal; la descompresión quirúrgica ofrece alivio duradero en la gran mayoría.',
    academicCase:
      'Trabajadora de 44 años que despierta por hormigueo en los tres primeros dedos de la mano derecha y siente alivio al agitarla. Presenta signo de Phalen positivo y conducción sensitiva enlentecida del nervio mediano a nivel del carpo.',
    evidence: 'consolidada',
    refIds: ['nbk-542220', 'openstax-13-4', 'nbk-544267'],
    reviewedAt: '2026-12-18',
    relatedModules: ['pns', 'sensory', 'neuro-exam', 'neuropathology'],
  },
  {
    id: 'paralisis-bell',
    name: 'Parálisis de Bell',
    category: 'Neuropatías',
    definition:
      'Parálisis facial periférica aguda e idiopática por afectación de la motoneurona inferior del nervio facial (PC VII), que compromete toda una hemicara (incluida la frente).',
    classification:
      'Completa o incompleta; graduación de gravedad funcional mediante la escala de House-Brackmann (grados I a VI).',
    epidemiology:
      'Causa más común de parálisis facial periférica (60–75 %); incidencia de 15–30 por 100 000 habitantes/año.',
    etiology:
      'Idiopática, fuertemente asociada a inflamación y reactivación probable del virus del herpes simple tipo 1 en el ganglio geniculado.',
    riskFactors: [
      'Embarazo (especialmente tercer trimestre y puerperio)',
      'Diabetes mellitus e hipertensión',
      'Infección respiratoria viral reciente',
    ],
    pathophysiology:
      'El edema inflamatorio del PC VII dentro del estrecho conducto facial óseo del hueso temporal produce compresión, isquemia y bloqueo de conducción (neuropraxia) o daño axonal.',
    affectedAnatomy: [
      'Nervio facial (PC VII) en su trayecto intrapetroso',
      'Ganglio geniculado y cuerda del tímpano',
      'Musculatura de la expresión facial ipsilateral (superior e inferior)',
    ],
    atlasQuery: 'Facial nerve',
    manifestations: [
      'Debilidad unilateral aguda (<72 h) de toda la hemicara, borrando arrugas frontales',
      'Incapacidad para cerrar el ojo (lagoftalmos) y fenómeno de Bell',
      'Desviación de la comisura labial hacia el lado sano',
      'Hiperacusia, alteración del gusto en los 2/3 anteriores de la lengua o epífora',
    ],
    diagnostics:
      'Diagnóstico de exclusión clínico tras descartar parálisis central (que respeta la frente), vesículas óticas (síndrome de Ramsay Hunt), otitis, tumores parotídeos o enfermedad de Lyme. Neuroimagen solo si el curso es atípico o no mejora.',
    differentials: [
      'ACV hemisférico (parálisis facial central: respeta la frente)',
      'Síndrome de Ramsay Hunt (herpes zóster ótico con vesículas y vértigo)',
      'Enfermedad de Lyme, sarcoidosis o schwannoma vestibular',
      'Síndrome de Guillain-Barré (si es bilateral)',
    ],
    managementPrinciples:
      'Protección ocular estricta e inmediata (lágrimas artificiales, ungüento y oclusión nocturna) para evitar úlcera corneal. Corticoides orales de inicio precoz (idealmente en las primeras 72 horas) bajo indicación médica mejoran la recuperación completa.',
    complications: [
      'Queratitis por exposición y úlcera corneal',
      'Recuperación incompleta con contractura facial',
      'Sincinesias por reinervación aberrante (“lágrimas de cocodrilo”)',
    ],
    prognosis:
      'Muy favorable: alrededor del 70–85 % recupera la función facial completa o casi completa en semanas a 3–6 meses.',
    academicCase:
      'Adulto de 32 años que nota asimetría facial derecha progresiva en 24 horas: no puede arrugar la frente ni cerrar completamente el ojo derecho, con pérdida parcial del gusto ipsilateral. Sin vesículas en conducto auditivo ni otros déficits neurológicos.',
    evidence: 'consolidada',
    refIds: ['nbk-470353', 'nbk-585066', 'nbk-542220'],
    reviewedAt: '2026-12-18',
    relatedModules: ['cranial-nerves', 'neuro-exam', 'pns', 'neuropathology'],
  },
  {
    id: 'noia',
    name: 'Neuropatía óptica isquémica anterior (NOIA)',
    category: 'Neuropatías',
    definition:
      'Infarto agudo de la porción anterior (cabeza) del nervio óptico por hipoperfusión de las arterias ciliares posteriores cortas, manifestado como pérdida visual monocular súbita e indolora con edema de papila.',
    classification:
      'No arterítica (NOIA-NA, ~90–95 %) y arterítica (NOIA-A, ~5–10 %, secundaria clásicamente a arteritis de células gigantes).',
    epidemiology:
      'Causa más frecuente de neuropatía óptica aguda en mayores de 50 años; la forma arterítica aumenta con la edad (>70 años) y en mujeres.',
    etiology:
      'En NOIA-NA: hipoperfusión transitoria sobre un disco óptico anatómicamente estrecho (“disco de riesgo”). En NOIA-A: vasculitis granulomatosa trombosante de las arterias ciliares (arteritis de la temporal).',
    riskFactors: [
      'NOIA-NA: hipertensión, diabetes, apnea obstructiva del sueño, hipotensión nocturna y disco óptico pequeño',
      'NOIA-A: edad >50 años, arteritis de células gigantes y polimialgia reumática',
    ],
    pathophysiology:
      'La oclusión o hipoperfusión de las arterias ciliares posteriores cortas causa isquemia del cabezal del nervio óptico, edema axonal que agrava la compresión en el canal escleral y pérdida irreversible de células ganglionares retinianas.',
    affectedAnatomy: [
      'Cabeza del nervio óptico (PC II)',
      'Arterias ciliares posteriores cortas (ramas de la oftálmica)',
      'Arteria temporal superficial (en arteritis de células gigantes)',
    ],
    atlasQuery: 'Optic nerve',
    manifestations: [
      'Pérdida visual monocular aguda e indolora (a menudo al despertar)',
      'Defecto campimétrico altitudinal inferior típico',
      'Defecto pupilar aferente relativo (pupila de Marcus Gunn) y edema papilar',
      'En NOIA-A: cefalea temporal, claudicación mandibular, sensibilidad del cuero cabelludo y fiebre',
    ],
    diagnostics:
      'Evaluación urgente de VSG, PCR y hemograma en todo mayor de 50 años para descartar arteritis de células gigantes. Fondo de ojo, campimetría y ecografía/biopsia de arteria temporal si se sospecha NOIA-A.',
    differentials: [
      'Neuritis óptica inflamatoria (dolor ocular al mover, adultos más jóvenes)',
      'Oclusión de arteria o vena central de la retina',
      'Compresión del nervio óptico y papiledema bilateral',
      'Neuropatía óptica hereditaria de Leber',
    ],
    managementPrinciples:
      'En sospecha de NOIA-A es emergencia oftalmológica: iniciar corticoides sistémicos de inmediato (sin esperar la biopsia) para proteger el ojo contralateral. En NOIA-NA no existe tratamiento agudo probado; se optimizan factores vasculares, apnea del sueño y se evita hipotensión nocturna.',
    complications: [
      'Pérdida visual irreversible y atrofia óptica',
      'Afectación del ojo contralateral (alta y rápida en NOIA-A no tratada; ~15 % a 5 años en NOIA-NA)',
    ],
    prognosis:
      'La pérdida visual suele ser grave y permanente en la forma arterítica; en la NOIA-NA puede observarse mejoría modesta en una minoría, con atrofia papilar posterior.',
    academicCase:
      'Mujer de 73 años con pérdida visual súbita en ojo izquierdo tras semanas de cefalea temporal, dolor al masticar y fatiga. Presenta defecto pupilar aferente relativo, papila pálida edematosa y VSG/PCR muy elevadas.',
    evidence: 'consolidada',
    refIds: ['nbk-470353', 'nbk-585066', 'openstax-13-3'],
    reviewedAt: '2026-12-18',
    relatedModules: ['cranial-nerves', 'vascular', 'sensory', 'neuropathology'],
  },
];
