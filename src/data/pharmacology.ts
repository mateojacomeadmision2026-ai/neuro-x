import type { DrugClassRecord } from '@/types/domain';

/**
 * Síntesis universitaria de 12 clases neurofarmacológicas.
 * Contenido estrictamente educativo: no incluye pautas posológicas personalizadas ni prescripción clínica.
 */
export const DRUG_CLASSES: DrugClassRecord[] = [
  {
    id: 'antiepilepticos',
    name: 'Antiepilépticos',
    examples: [
      'Levetiracetam',
      'Lamotrigina',
      'Carbamazepina',
      'Ácido valproico',
      'Etosuximida',
      'Topiramato',
      'Lacosamida',
    ],
    mechanism:
      'Reducen la hiperexcitabilidad y la sincronización neuronal excesiva mediante bloqueo de canales iónicos dependientes de voltaje, potenciación de la inhibición GABAérgica, atenuación glutamatérgica o modulación de la liberación vesicular sináptica.',
    targets: [
      'Canales de Na+ dependientes de voltaje (inactivación rápida/lenta)',
      'Canales de Ca2+ tipo T talámicos y subunidad α2δ',
      'Receptores GABAA y enzimas de degradación/recaptación de GABA',
      'Proteína vesicular sináptica SV2A',
      'Receptores glutamatérgicos AMPA/NMDA',
    ],
    signalingEffects:
      'Estabilizan la membrana neuronal, prolongan el periodo refractario de descargas repetitivas de alta frecuencia y frenan la propagación de la actividad ictal sin suprimir por completo la transmisión fisiológica normal.',
    pharmacokinetics:
      'Generalmente buena absorción oral; gran variabilidad en metabolismo hepático (CYP450 y glucuronidación) frente a excreción renal predominante (p. ej., levetiracetam). Varios agentes de primera generación muestran cinética no lineal o autoinducción.',
    pharmacodynamics:
      'La eficacia depende del tipo de crisis (ILAE 2025: focal, generalizada o desconocida). Algunos bloqueadores puros de Na+ pueden agravar ausencias o mioclonías, mientras que los de amplio espectro cubren múltiples fenotipos.',
    adverseReactions: [
      'Somnolencia, mareo, ataxia y enlentecimiento cognitivo',
      'Exantemas cutáneos graves (síndrome de Stevens-Johnson con lamotrigina o carbamazepina)',
      'Hepatotoxicidad, trombocitopenia y teratogenicidad (especialmente valproato)',
      'Hiponatremia (carbamazepina/oxcarbazepina) e irritabilidad (levetiracetam)',
    ],
    interactions: [
      'Inductores enzimáticos (carbamazepina, fenitoína) reducen niveles de anticoagulantes y anticonceptivos hormonales',
      'Inhibidores (valproato) elevan concentraciones de lamotrigina y riesgo de exantema',
      'Desplazamiento de unión a proteínas plasmáticas entre fármacos altamente ligados',
    ],
    safetyPrinciples:
      'La elección y titulación son siempre individualizadas según síndrome epiléptico, edad, comorbilidades y potencial gestacional. Nunca suspender de forma abrupta por riesgo de rebote y estado epiléptico.',
    educationalUse:
      'Control preventivo de crisis en epilepsias focales y generalizadas (fármacos anticrisis), además de usos aprobados en migraña, dolor neuropático o trastornos del estado de ánimo.',
    refIds: ['ilae-2025', 'nbk-430765', 'nbk-539894', 'nbk-546639'],
  },
  {
    id: 'antidepresivos',
    name: 'Antidepresivos',
    examples: [
      'Sertralina y fluoxetina (ISRS)',
      'Venlafaxina y duloxetina (IRSN)',
      'Amitriptilina (ATC)',
      'Bupropión (IRND)',
      'Mirtazapina',
      'Tranilcipromina (IMAO)',
    ],
    mechanism:
      'Incrementan la disponibilidad sináptica de monoaminas (serotonina, noradrenalina y, en menor grado, dopamina) al inhibir su recaptación presináptica, modular autorreceptores o bloquear la enzima monoaminooxidasa.',
    targets: [
      'Transportador de serotonina (SERT)',
      'Transportador de noradrenalina (NET) y dopamina (DAT)',
      'Receptores α2-adrenérgicos presinápticos y subtipos 5-HT',
      'Monoaminooxidasa (MAO-A y MAO-B)',
    ],
    signalingEffects:
      'El aumento agudo de monoaminas desencadena adaptaciones lentas (semanas): desensibilización de autorreceptores, activación de cascadas CREB/BDNF y remodelación de la neuroplasticidad en circuitos frontolímbicos.',
    pharmacokinetics:
      'Absorción oral adecuada, metabolismo hepático extenso (CYP2D6, CYP2C19, CYP3A4) y vidas medias variables (desde cortas en venlafaxina hasta muy prolongadas en fluoxetina y su metabolito activo).',
    pharmacodynamics:
      'El efecto terapéutico clínico suele diferirse varias semanas, lo que respalda la hipótesis de plasticidad neuronal y regulación de redes más allá del simple déficit agudo de monoaminas.',
    adverseReactions: [
      'Náuseas, insomnio o somnolencia y disfunción sexual (ISRS/IRSN)',
      'Efectos anticolinérgicos, hipotensión ortostática y cardiotoxicidad (ATC)',
      'Elevación tensional (IRSN) o descenso del umbral convulsivo (bupropión)',
      'Síntomas de discontinuación ante retiro brusco',
    ],
    interactions: [
      'Síndrome serotoninérgico al combinar agentes serotoninérgicos o con IMAO',
      'Crisis hipertensiva con tiramina dietética o simpaticomiméticos en IMAO irreversibles',
      'Mayor riesgo hemorrágico combinado con AINE o anticoagulantes (ISRS)',
    ],
    safetyPrinciples:
      'Requieren valoración médica, seguimiento temprano (incluyendo vigilancia de ideación suicida en jóvenes y descartar trastorno bipolar), periodos de lavado al cambiar desde/hacia IMAO y retiro gradual supervisado.',
    educationalUse:
      'Comprensión de la modulación monoaminérgica y de plasticidad en depresión mayor, trastornos de ansiedad, dolor neuropático (duloxetina, amitriptilina) y profilaxis de migraña.',
    refIds: ['nbk-539894', 'openstax-12-3', 'nbk-538496'],
  },
  {
    id: 'antipsicoticos',
    name: 'Antipsicóticos',
    examples: [
      'Haloperidol (primera generación)',
      'Clorpromazina (primera generación)',
      'Risperidona',
      'Olanzapina',
      'Quetiapina',
      'Aripiprazol',
      'Clozapina',
    ],
    mechanism:
      'Modulan la transmisión dopaminérgica central, principalmente mediante antagonismo (o agonismo parcial en aripiprazol) de receptores D2; los de segunda generación añaden antagonismo relevante 5-HT2A.',
    targets: [
      'Receptores dopaminérgicos D2 (vías mesolímbica y mesocortical)',
      'Receptores serotoninérgicos 5-HT2A y 5-HT1A',
      'Receptores H1, α1-adrenérgicos y muscarínicos M1 (perfil de efectos adversos)',
    ],
    signalingEffects:
      'Atenúan la señalización dopaminérgica hiperactiva en la vía mesolímbica (asociada a síntomas positivos); el antagonismo 5-HT2A facilita la liberación relativa de dopamina en la vía nigroestriatal, reduciendo parte del riesgo extrapiramidal.',
    pharmacokinetics:
      'Alta lipofilia con paso eficiente a través de la barrera hematoencefálica, metabolismo hepático predominante (CYP450) y amplia unión a proteínas; existen formulaciones orales y de liberación prolongada.',
    pharmacodynamics:
      'La respuesta antipsicótica se correlaciona con una ventana de ocupación estriatal de D2; sobrepasarla incrementa síntomas extrapiramidales (vía nigroestriatal) e hiperprolactinemia (vía tuberoinfundibular).',
    adverseReactions: [
      'Síntomas extrapiramidales: distonía aguda, acatisia, parkinsonismo y discinesia tardía',
      'Síndrome metabólico: aumento de peso, hiperglucemia y dislipidemia (atípicos)',
      'Hiperprolactinemia, sedación, hipotensión ortostática y prolongación del intervalo QT',
      'Síndrome neuroléptico maligno y agranulocitosis/miocarditis (clozapina)',
    ],
    interactions: [
      'Adición de prolongación del QT con antiarrítmicos o macrólidos',
      'Potenciación de depresión del SNC con alcohol, opioides o benzodiacepinas',
      'El tabaquismo induce CYP1A2 y reduce niveles de clozapina y olanzapina',
    ],
    safetyPrinciples:
      'Exigen monitorización metabólica, neurológica (discinesia) y electrocardiográfica cuando proceda; clozapina requiere vigilancia hematológica estricta. Precaución extrema en demencia con cuerpos de Lewy por hipersensibilidad grave.',
    educationalUse:
      'Estudio de circuitos dopaminérgicos y serotoninérgicos en trastornos psicóticos, episodios maníacos, agitación aguda y ciertos trastornos de tics o corea.',
    refIds: ['nbk-539894', 'openstax-12-3', 'nbk-557444'],
  },
  {
    id: 'ansioliticos',
    name: 'Ansiolíticos',
    examples: [
      'Lorazepam',
      'Diazepam',
      'Alprazolam',
      'Clonazepam',
      'Buspirona (no benzodiacepínico)',
      'Pregabalina',
    ],
    mechanism:
      'Las benzodiacepinas actúan como moduladores alostéricos positivos del receptor GABAA; la buspirona es agonista parcial 5-HT1A sin acción GABAérgica; la pregabalina modula canales de calcio presinápticos α2δ.',
    targets: [
      'Sitio alostérico benzodiacepínico del receptor GABAA (canal de Cl-)',
      'Receptor serotoninérgico 5-HT1A (buspirona)',
      'Subunidad α2δ de canales de Ca2+ dependientes de voltaje (pregabalina)',
    ],
    signalingEffects:
      'Las benzodiacepinas aumentan la frecuencia de apertura del canal de cloruro únicamente en presencia de GABA endógeno, hiperpolarizando neuronas de la amígdala y circuitos corticolímbicos.',
    pharmacokinetics:
      'Las benzodiacepinas difieren en lipofilia, rapidez de inicio y metabolitos activos; agentes metabolizados solo por glucuronidación (p. ej., lorazepam) son preferidos conceptualmente en disfunción hepática.',
    pharmacodynamics:
      'Producen un espectro ansiolítico, sedante, miorrelajante y anticrisis; la exposición repetida induce tolerancia (especialmente a sedación) y dependencia física.',
    adverseReactions: [
      'Sedación, deterioro psicomotor y amnesia anterógrada',
      'Ataxia, caídas y delirium (especialmente en adultos mayores)',
      'Tolerancia, dependencia y síndrome de abstinencia (ansiedad rebote, crisis)',
      'Mareo y cefalea (buspirona); edema periférico y somnolencia (pregabalina)',
    ],
    interactions: [
      'Depresión respiratoria potencialmente letal al combinarse con opioides o alcohol',
      'Inhibidores de CYP3A4 elevan concentraciones de alprazolam y midazolam',
    ],
    safetyPrinciples:
      'En trastornos de ansiedad crónicos las guías priorizan terapias de primera línea no benzodiacepínicas (psicoterapia, ISRS/IRSN). Las benzodiacepinas se reservan para uso puntual supervisado y retiro escalonado; flumazenilo es su antagonista específico con precauciones estrictas.',
    educationalUse:
      'Análisis de la neurotransmisión GABAérgica y serotoninérgica en ansiedad aguda, ansiedad generalizada y manejo de emergencias convulsivas o abstinencia alcohólica.',
    refIds: ['nbk-539894', 'openstax-12-3', 'nbk-538496'],
  },
  {
    id: 'hipnoticos',
    name: 'Hipnóticos',
    examples: [
      'Zolpidem (fármaco Z)',
      'Eszopiclona y zaleplón (fármacos Z)',
      'Ramelteón (agonista melatoninérgico)',
      'Suvorexant y daridorexant (antagonistas duales de orexina)',
      'Temazepam',
    ],
    mechanism:
      'Facilitan el inicio o mantenimiento del sueño al potenciar selectivamente la inhibición GABAérgica (subunidad α1 en fármacos Z), activar receptores de melatonina o bloquear la señal de vigilia mediada por orexina/hipocretina.',
    targets: [
      'Receptores GABAA (especialmente subunidad α1 en fármacos Z)',
      'Receptores de melatonina MT1 y MT2 del núcleo supraquiasmático',
      'Receptores de orexina OX1R y OX2R (sistema de vigilia hipotalámico)',
    ],
    signalingEffects:
      'Desplazan el equilibrio del interruptor sueño-vigilia (área preóptica ventrolateral frente a núcleos monoaminérgicos/orexinérgicos) disminuyendo la latencia del sueño o los despertares nocturnos.',
    pharmacokinetics:
      'Absorción rápida por vía oral; las vidas medias cortas buscan reducir la somnolencia residual matutina, aunque el metabolismo hepático y la edad prolongan la exposición.',
    pharmacodynamics:
      'Alteran de manera distinta la arquitectura polisomnográfica: los moduladores GABAérgicos tienden a reducir sueño de ondas lentas/REM en mayor grado que los agonistas melatoninérgicos o antagonistas de orexina.',
    adverseReactions: [
      'Somnolencia residual diurna y alteración de la conducción',
      'Conductas complejas del sueño (sonambulismo, amnesia nocturna)',
      'Caídas y fracturas en adultos mayores',
      'Tolerancia, dependencia e insomnio de rebote (moduladores GABAérgicos)',
    ],
    interactions: [
      'Efecto depresor aditivo con alcohol, benzodiacepinas y opioides',
      'Inhibidores o inductores de CYP3A4 modifican niveles de antagonistas de orexina y zolpidem',
      'Fluvoxamina interactúa intensamente con ramelteón (CYP1A2)',
    ],
    safetyPrinciples:
      'La terapia cognitivo-conductual para el insomnio (TCC-I) es la primera línea. Todo hipnótico requiere descartar apnea obstructiva del sueño o causas secundarias, emplearse bajo supervisión médica y evitar la automedicación crónica.',
    educationalUse:
      'Relación entre neurobiología del sueño, ritmo circadiano y farmacología del insomnio o de trastornos de fase del sueño.',
    refIds: ['ninds-sleep', 'nbk-526132', 'nbk-551680', 'nbk-539894'],
  },
  {
    id: 'anestesicos',
    name: 'Anestésicos generales y locales',
    examples: [
      'Propofol',
      'Sevoflurano e isoflurano (inhalatorios)',
      'Ketamina',
      'Etomidato',
      'Lidocaína y bupivacaína (locales tipo amida)',
      'Procaína (local tipo éster)',
    ],
    mechanism:
      'Los anestésicos generales inducen inconsciencia reversible, amnesia y analgesia/inmovilidad modulando GABAA o bloqueando NMDA y canales de K+; los locales bloquean desde el interior los canales de Na+ dependientes de voltaje.',
    targets: [
      'Receptores GABAA (propofol, etomidato, halogenados)',
      'Receptores NMDA (ketamina, óxido nitroso)',
      'Canales de K+ de dos poros (TREK/TASK)',
      'Canales de Na+ dependientes de voltaje (anestésicos locales)',
    ],
    signalingEffects:
      'Los generales desacoplan la integración funcional frontoparietal y talamocortical; los locales impiden la despolarización y propagación del potencial de acción preferentemente en fibras delgadas amielínicas o de disparo frecuente (bloqueo dependiente de uso).',
    pharmacokinetics:
      'Los intravenosos terminan su efecto inicial por redistribución tisular; los inhalatorios dependen de su solubilidad sangre:gas (menor solubilidad = inducción y recuperación más rápidas). Los locales amida se metabolizan en hígado y los ésteres por esterasas plasmáticas.',
    pharmacodynamics:
      'La potencia inhalatoria se compara con la concentración alveolar mínima (CAM). En locales, el pKa respecto al pH tisular determina la fracción no ionizada capaz de cruzar la membrana axonal (menor eficacia en tejido inflamado ácido).',
    adverseReactions: [
      'Depresión respiratoria, hipotensión y bradicardia (generales)',
      'Hipertermia maligna (halogenados en individuos con susceptibilidad en RYR1)',
      'Síntomas disociativos y elevación simpática (ketamina)',
      'Toxicidad sistémica por anestésicos locales: acúfenos, crisis convulsivas y arritmias (bupivacaína)',
    ],
    interactions: [
      'Sinergia depresora con opioides, benzodiacepinas y relajantes neuromusculares',
      'Vasoconstrictores coadministrados con locales reducen absorción sistémica pero exigen cautela cardiovascular',
    ],
    safetyPrinciples:
      'Uso exclusivo en entornos monitorizados por personal capacitado, con soporte inmediato de vía aérea, hemodinamia y antídotos de emergencia (dantroleno en hipertermia maligna, emulsión lipídica en toxicidad sistémica por locales).',
    educationalUse:
      'Modelos clásicos para estudiar el potencial de acción axonal, la neurobiología de la conciencia y el control del dolor procedimental.',
    refIds: ['nbk-546639', 'pmid-12991237', 'nbk-539894', 'openstax-12-3'],
  },
  {
    id: 'analgesicos-centrales',
    name: 'Analgésicos de acción central',
    examples: [
      'Morfina, oxicodona, fentanilo y metadona (opioides)',
      'Tramadol y tapentadol (acción dual)',
      'Buprenorfina (agonista parcial μ)',
      'Gabapentina y pregabalina (neuropático)',
      'Duloxetina y amitriptilina (neuropático)',
    ],
    mechanism:
      'Los opioides activan receptores acoplados a proteína Gi/o (principalmente μ), cerrando canales de Ca2+ presinápticos y abriendo canales de K+ postsinápticos. Los neuromoduladores reducen la liberación excitatoria en el asta dorsal o refuerzan vías descendentes inhibitorias.',
    targets: [
      'Receptores opioides μ (MOR), κ (KOR) y δ (DOR)',
      'Sustancia gris periacueductal y asta dorsal medular',
      'Subunidad α2δ de canales de Ca2+ (gabapentinoides)',
      'Sistemas descendentes noradrenérgico y serotoninérgico',
    ],
    signalingEffects:
      'Disminuyen la liberación de sustancia P y glutamato de aferentes nociceptivas, hiperpolarizan neuronas de proyección espinotalámicas y desinhiben neuronas GABAérgicas en la sustancia gris periacueductal activando la analgesia descendente.',
    pharmacokinetics:
      'Metabolismo hepático extenso (conjugación o CYP450) con metabolitos activos que pueden acumularse en insuficiencia renal (p. ej., morfina-6-glucurónido). Los gabapentinoides se eliminan casi intactos por vía renal.',
    pharmacodynamics:
      'Los opioides producen tolerancia marcada a analgesia y sedación, pero escasa a miosis y estreñimiento; la exposición prolongada conlleva dependencia física y riesgo de hiperalgesia inducida por opioides.',
    adverseReactions: [
      'Depresión respiratoria central, sedación y miosis (opioides)',
      'Estreñimiento persistente, náuseas y prurito',
      'Tolerancia, dependencia física y trastorno por uso de opioides',
      'Mareo, ataxia y somnolencia (gabapentinoides)',
    ],
    interactions: [
      'Riesgo crítico de depresión respiratoria con benzodiacepinas, alcohol o gabapentinoides',
      'Síndrome serotoninérgico con tramadol combinado con ISRS/IMAO',
      'Prolongación del intervalo QT con metadona',
    ],
    safetyPrinciples:
      'Priorizar analgesia multimodal y reservar opioides para indicaciones estrictas bajo vigilancia médica, evaluando riesgo de sobredosis y disponibilidad de naloxona (antagonista opioide competitivo). Nunca emplear en dolor neuropático como primera línea.',
    educationalUse:
      'Comprensión de la modulación ascendente y descendente de la nocicepción, diferenciando dolor nociceptivo de dolor neuropático.',
    refIds: ['nbk-539894', 'nbk-544267', 'nbk-542220', 'openstax-12-3'],
  },
  {
    id: 'antiparkinsonianos',
    name: 'Antiparkinsonianos',
    examples: [
      'Levodopa / carbidopa o benserazida',
      'Pramipexol, ropinirol y rotigotina (agonistas dopaminérgicos)',
      'Selegilina y rasagilina (IMAO-B)',
      'Entacapona y opicapona (inhibidores COMT)',
      'Amantadina',
      'Trihexifenidilo (anticolinérgico)',
    ],
    mechanism:
      'Restauran la señalización dopaminérgica en el cuerpo estriado o reequilibran la actividad colinérgica/glutamatérgica alterada por la degeneración nigroestriatal.',
    targets: [
      'DOPA descarboxilasa periférica (inhibida por carbidopa/benserazida)',
      'Receptores dopaminérgicos D2/D3 estriatales',
      'Enzimas MAO-B y catecol-O-metiltransferasa (COMT)',
      'Receptores NMDA (amantadina) y muscarínicos (anticolinérgicos)',
    ],
    signalingEffects:
      'La levodopa atraviesa la barrera hematoencefálica y se convierte en dopamina, estimulando la vía directa (D1) e inhibiendo la indirecta (D2) de los ganglios basales para facilitar la iniciación del movimiento.',
    pharmacokinetics:
      'Levodopa se absorbe en el intestino delgado mediante transportadores de aminoácidos neutros (compite con comidas ricas en proteínas) y tiene vida media plasmática corta, lo que origina estimulación pulsátil en fases avanzadas.',
    pharmacodynamics:
      'Controlan eficazmente bradicinesia y rigidez (son sintomáticos, no frenan la neurodegeneración). Con la progresión de la pérdida neuronal aparecen fluctuaciones motoras (“wearing-off”) y discinesias.',
    adverseReactions: [
      'Náuseas, hipotensión ortostática y somnolencia',
      'Fluctuaciones motoras y discinesias inducidas por levodopa',
      'Alucinaciones, confusión y trastornos del control de impulsos (agonistas D2/D3)',
      'Deterioro cognitivo y sequedad bucal (anticolinérgicos en mayores)',
    ],
    interactions: [
      'Antipsicóticos y antieméticos antidopaminérgicos (metoclopramida) antagonizan su efecto',
      'Proteínas dietéticas reducen la absorción de levodopa',
      'IMAO-B con ciertos serotoninérgicos o simpaticomiméticos exigen vigilancia',
    ],
    safetyPrinciples:
      'No suspender bruscamente por riesgo de síndrome parkinsonismo-hiperpirexia potencialmente mortal. La selección se ajusta a edad, perfil cognitivo y complicaciones motoras bajo control neurológico.',
    educationalUse:
      'Aplicación directa del circuito de los ganglios basales y de la farmacocinética del transporte a través de la barrera hematoencefálica en la enfermedad de Parkinson.',
    refIds: ['nbk-470193', 'nbk-539894', 'openstax-13-2'],
  },
  {
    id: 'antidemencia',
    name: 'Fármacos utilizados en demencias',
    examples: [
      'Donepezilo, rivastigmina y galantamina (inhibidores de AChE)',
      'Memantina (antagonista NMDA)',
      'Lecanemab y donanemab (anticuerpos monoclonales anti-amiloide)',
    ],
    mechanism:
      'Los inhibidores de acetilcolinesterasa prolongan la acción de la acetilcolina en sinapsis corticales e hipocampales; memantina reduce la entrada tónica excesiva de calcio mediada por NMDA; los anticuerpos anti-amiloide promueven el aclaramiento microglial de placas Aβ.',
    targets: [
      'Acetilcolinesterasa (y butirilcolinesterasa con rivastigmina)',
      'Receptor glutamatérgico NMDA (bloqueo no competitivo de baja afinidad)',
      'Protofibrillas o placas fibrilares de beta-amiloide (anticuerpos monoclonales)',
    ],
    signalingEffects:
      'Compensan parcialmente el déficit colinérgico del núcleo basal de Meynert o mitigan la excitotoxicidad glutamatérgica preservando la señalización fisiológica fásica necesaria para la plasticidad sináptica.',
    pharmacokinetics:
      'Los inhibidores de AChE y memantina tienen buena biodisponibilidad (rivastigmina también transdérmica); los anticuerpos monoclonales se administran por vía intravenosa en centros especializados.',
    pharmacodynamics:
      'Los agentes colinérgicos y memantina ofrecen beneficio sintomático modesto y transitorio en cognición y funcionalidad. Los anticuerpos anti-amiloide enlentecen modestamente la progresión clínica en estadios muy tempranos con amiloide confirmado.',
    adverseReactions: [
      'Náuseas, diarrea, anorexia y bradicardia/bloqueo AV (inhibidores de AChE)',
      'Mareo, cefalea, estreñimiento y confusión leve (memantina)',
      'Anomalías de imagen relacionadas con amiloide —edema (ARIA-E) o microhemorragias (ARIA-H)— y reacciones infusionales (anticuerpos)',
    ],
    interactions: [
      'Fármacos anticolinérgicos antagonizan a los inhibidores de AChE y empeoran la cognición',
      'Betabloqueadores potencian el riesgo de bradicardia con inhibidores de AChE',
      'Anticoagulantes y homocigosis APOE ε4 incrementan riesgo de ARIA hemorrágica',
    ],
    safetyPrinciples:
      'Siempre complementar con intervenciones no farmacológicas y apoyo al cuidador. Las terapias anti-amiloide exigen confirmación de biomarcadores, genotipado APOE, RM seriadas y evaluación especializada estricta de riesgos y beneficios.',
    educationalUse:
      'Ilustración de la hipótesis colinérgica, la excitotoxicidad glutamatérgica y la inmunoterapia en la enfermedad de Alzheimer y demencias relacionadas.',
    refIds: ['nbk-499922', 'nbk-557444', 'nbk-539894'],
  },
  {
    id: 'antimigranosos',
    name: 'Fármacos para migraña',
    examples: [
      'Sumatriptán y rizatriptán (triptanes)',
      'Rimegepant y ubrogepant (gepantes)',
      'Erenumab, fremanezumab y galcanezumab (anticuerpos anti-CGRP)',
      'Lasmiditán (ditán)',
      'Propranolol, topiramato y amitriptilina (preventivos clásicos)',
      'Toxina botulínica tipo A (migraña crónica)',
    ],
    mechanism:
      'Modulan el sistema trigeminovascular bloqueando la señalización del péptido relacionado con el gen de la calcitonina (CGRP), activando receptores 5-HT1B/1D/1F para frenar la inflamación neurogénica o reduciendo la excitabilidad cortical en profilaxis.',
    targets: [
      'Receptores serotoninérgicos 5-HT1B/1D (triptanes) y 5-HT1F (ditanes)',
      'Ligando CGRP o su receptor (gepantes y anticuerpos monoclonales)',
      'Receptores β-adrenérgicos, canales iónicos y vías monoaminérgicas (preventivos)',
    ],
    signalingEffects:
      'Inhiben la liberación de neuropéptidos vasoactivos (CGRP, sustancia P) desde terminales trigeminales meníngeas y disminuyen la transmisión nociceptiva en el núcleo espinal del trigémino.',
    pharmacokinetics:
      'Los tratamientos agudos buscan inicio rápido (oral, intranasal o subcutáneo); los anticuerpos anti-CGRP tienen vidas medias largas (administración mensual o trimestral) y no cruzan ampliamente la barrera hematoencefálica.',
    pharmacodynamics:
      'Se dividen en terapias agudas (abortar la crisis precozmente) y preventivas (reducir frecuencia, intensidad y discapacidad). A diferencia de los triptanes, los gepantes y anticuerpos anti-CGRP no causan vasoconstricción directa.',
    adverseReactions: [
      'Opresión torácica no isquémica, parestesias, rubor y mareo (triptanes)',
      'Cefalea por uso excesivo de medicación (analgésicos y triptanes frecuentes)',
      'Estreñimiento y reacciones en sitio de inyección (anti-CGRP)',
      'Sedación y restricciones temporales de conducción (lasmiditán)',
    ],
    interactions: [
      'Contraindicación de triptanes con derivados ergóticos e historia de cardiopatía isquémica o ictus',
      'Precaución teórica de síndrome serotoninérgico al combinar triptanes con ISRS/IRSN',
      'Los gepantes se ven afectados por inhibidores/inductores fuertes de CYP3A4',
    ],
    safetyPrinciples:
      'Distinguir siempre la terapia aguda de la preventiva y limitar la frecuencia de uso de medicación de rescate para evitar cefalea por abuso. Evaluar riesgo cardiovascular antes de usar triptanes.',
    educationalUse:
      'Integración de la fisiopatología trigeminovascular y de la farmacología dirigida contra neuropéptidos (CGRP) en cefaleas primarias.',
    refIds: ['nbk-560787', 'nbk-539894', 'nbk-470353'],
  },
  {
    id: 'moduladores-neuromusculares',
    name: 'Moduladores neuromusculares',
    examples: [
      'Rocuronio y vecuronio (bloqueadores no despolarizantes)',
      'Succinilcolina (bloqueador despolarizante)',
      'Piridostigmina y neostigmina (inhibidores de AChE)',
      'Sugammadex (reversor encapsulante)',
      'Toxina botulínica tipo A',
      'Baclofeno y tizanidina (espasmolíticos centrales)',
    ],
    mechanism:
      'Interfieren con la transmisión en la placa motora (antagonismo competitivo o despolarización sostenida de receptores nicotínicos, o bloqueo de liberación de acetilcolina) o modulan reflejos espinales en la espasticidad.',
    targets: [
      'Receptor nicotínico muscular (NM) postsináptico',
      'Proteínas SNARE presinápticas (SNAP-25, toxina botulínica)',
      'Acetilcolinesterasa de la hendidura sináptica',
      'Receptores GABAB (baclofeno) y α2 (tizanidina) medulares',
    ],
    signalingEffects:
      'Los bloqueadores neuromusculares interrumpen el potencial de placa terminal causando parálisis flácida reversible sin afectar conciencia ni nocicepción. Los espasmolíticos inhiben interneuronas excitatorias y reflejos de estiramiento en la médula espinal.',
    pharmacokinetics:
      'Los bloqueadores neuromusculares son moléculas cuaternarias altamente polares: no se absorben por vía oral ni atraviesan la barrera hematoencefálica; su terminación depende de eliminación hepática/renal, degradación de Hofmann o colinesterasa plasmática.',
    pharmacodynamics:
      'Succinilcolina provoca fasciculaciones breves seguidas de parálisis rápida; los no despolarizantes se revierten aumentando acetilcolina (neostigmina más antimuscarínico) o encapsulando el fármaco (sugammadex).',
    adverseReactions: [
      'Apnea por parálisis diafragmática (requiere ventilación asistida)',
      'Hiperpotasemia grave e hipertermia maligna (succinilcolina)',
      'Crisis colinérgica: bradicardia, broncorrea, miosis y debilidad (exceso de inhibidores de AChE)',
      'Sedación, debilidad y abstinencia grave tras retiro brusco (baclofeno)',
    ],
    interactions: [
      'Anestésicos inhalatorios y aminoglucósidos potencian el bloqueo no despolarizante',
      'Sugammadex puede reducir temporalmente la eficacia de anticonceptivos hormonales',
    ],
    safetyPrinciples:
      'Los bloqueadores neuromusculares jamás deben administrarse sin sedación/anestesia adecuada y soporte ventilatorio garantizado. Evitar succinilcolina en quemados extensos, denervación o miopatías por riesgo de hiperpotasemia letal.',
    educationalUse:
      'Estudio de la unión neuromuscular, la miastenia grave, el botulismo, la espasticidad y los principios de la parálisis quirúrgica reversible.',
    refIds: ['openstax-12-3', 'openstax-13-4', 'nbk-539894', 'nbk-544267'],
  },
  {
    id: 'farmacos-sna',
    name: 'Fármacos del sistema nervioso autónomo',
    examples: [
      'Adrenalina, noradrenalina y fenilefrina (agonistas adrenérgicos)',
      'Propranolol, metoprolol y prazosina (antagonistas adrenérgicos)',
      'Pilocarpina y betanecol (agonistas colinérgicos)',
      'Atropina, ipratropio y oxibutinina (antimuscarínicos)',
      'Midodrina y clonidina (moduladores α)',
    ],
    mechanism:
      'Imitan o bloquean selectivamente la neurotransmisión simpática (noradrenalina/adrenalina en receptores α y β) o parasimpática (acetilcolina en receptores muscarínicos y nicotínicos ganglionares).',
    targets: [
      'Receptores α1, α2, β1, β2 y β3 adrenérgicos (GPCR)',
      'Receptores muscarínicos M1–M5 (GPCR)',
      'Receptores nicotínicos neuronales ganglionares (NN)',
    ],
    signalingEffects:
      'Modulan vías intracelulares AMPc/PKA (β, α2, M2) o IP3/DAG/Ca2+ (α1, M1, M3) para regular frecuencia cardíaca, tono vascular, diámetro bronquial y pupilar, secreciones, motilidad gastrointestinal y función vesical.',
    pharmacokinetics:
      'Las catecolaminas endógenas se inactivan rápidamente por MAO y COMT (uso parenteral). Las aminas terciarias (atropina, escopolamina) cruzan la barrera hematoencefálica; las cuaternarias (glicopirrolato, ipratropio) actúan periféricamente.',
    pharmacodynamics:
      'La selectividad de subtipo receptor (p. ej., β1 frente a β2) es relativa y puede perderse a concentraciones elevadas; los efectos reflejos barorreceptores modifican la respuesta hemodinámica neta.',
    adverseReactions: [
      'Taquiarritmias, hipertensión e isquemia (simpaticomiméticos)',
      'Bradicardia, fatiga, hipotensión y broncoespasmo en asma (β-bloqueadores no selectivos)',
      'Síndrome anticolinérgico: midriasis, taquicardia, retención urinaria, sequedad y delirium',
      'Bradicardia, broncorrea, miosis y diarrea (agonistas colinérgicos)',
    ],
    interactions: [
      'Betabloqueadores no selectivos enmascaran síntomas adrenérgicos de hipoglucemia (salvo sudoración)',
      'Suma de carga anticolinérgica con antihistamínicos, ATC y antipsicóticos',
      'Retiro brusco de clonidina o betabloqueadores puede causar hipertensión o taquicardia de rebote',
    ],
    safetyPrinciples:
      'Considerar siempre el estado basal cardiopulmonar (asma, bloqueos AV, glaucoma de ángulo cerrado) y la carga anticolinérgica acumulada en adultos mayores. Cualquier empleo terapéutico es individualizado por el clínico.',
    educationalUse:
      'Correlación directa entre anatomía y señalización del sistema nervioso simpático y parasimpático en disautonomía, temblor esencial, migraña y emergencias hemodinámicas.',
    refIds: ['openstax-15-1', 'nbk-539894', 'openstax-12-3'],
  },
];
