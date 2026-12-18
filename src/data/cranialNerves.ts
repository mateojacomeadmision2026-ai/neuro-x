import type { CranialNerve } from '@/types/domain';

/**
 * Catálogo completo de los doce pares craneales (I–XII) con componentes
 * funcionales, orígenes real y aparente, trayecto, orificios craneales,
 * exploración clínica y correlato lesional.
 */
export const CRANIAL_NERVES: CranialNerve[] = [
  {
    number: 'I',
    order: 1,
    name: 'Nervio olfatorio',
    latin: 'Nervus olfactorius',
    modality: 'Sensitivo',
    components: ['AVE / ASE (aferente sensitivo especial: olfato)'],
    origin:
      'Origen real: neuronas bipolares receptoras del epitelio olfatorio (techo de la cavidad nasal). Origen aparente: cara inferior del bulbo olfatorio (telencéfalo).',
    nuclei: [
      'No posee núcleo en el tronco encefálico; hace sinapsis en el bulbo olfatorio (células mitrales y en penacho)',
      'Proyección cortical primaria: corteza piriforme, amígdala corticomedial y corteza entorrinal (sin relevo talámico previo obligatorio)',
      'Relevo talámico secundario: núcleo mediodorsal del tálamo hacia la corteza orbitofrontal',
    ],
    course:
      'Los axones amielínicos de las neuronas receptoras se agrupan en unos 15–20 filetes olfatorios envueltos por vainas meníngeas, atraviesan la lámina cribosa del etmoides y terminan en los glomérulos del bulbo olfatorio. Desde allí parten el tracto olfatorio y las estrías olfatorias lateral y medial hacia las cortezas olfatorias primarias.',
    foramina: 'Lámina cribosa del hueso etmoides',
    branches: [
      'Filetes olfatorios (fila olfactoria)',
      'Bulbo y tracto olfatorio (continuación central telencefálica)',
      'Estría olfatoria lateral (vía principal hacia la corteza piriforme y amígdala)',
      'Estría olfatoria medial (hacia el área septal y comisura anterior)',
    ],
    territory:
      'Mucosa olfatoria del techo de las fosas nasales, porción superior del tabique nasal y cornete nasal superior.',
    exam: 'Con el paciente con los ojos cerrados, ocluir una narina y presentar por separado aromas familiares no irritantes (café, vainilla, canela, menta) evitando sustancias que estimulen el nervio trigémino (como amoníaco o alcohol). Evaluar detección e identificación bilateral.',
    lesions:
      'Anosmia o hiposmia ipsilateral (o bilateral en procesos rinosinusales o virales). El traumatismo craneoencefálico con cizallamiento de los filetes en la lámina cribosa puede causar anosmia y rinolicuorrea. Los meningiomas del surco olfatorio provocan anosmia ipsilateral, atrofia óptica ipsilateral y papiledema contralateral (síndrome de Foster Kennedy). La hiposmia precoz es un marcador prodrómico frecuente en la enfermedad de Parkinson y en la enfermedad de Alzheimer.',
    atlasQuery: 'Olfactory nerve (I)',
    refIds: ['openstax-13-4', 'nbk-470353', 'nbk-585066', 'nbk-557861', 'nbk-470193'],
  },
  {
    number: 'II',
    order: 2,
    name: 'Nervio óptico',
    latin: 'Nervus opticus',
    modality: 'Sensitivo',
    components: ['ASE (aferente sensitivo especial: visión y aferencia pupilar/circadiana)'],
    origin:
      'Origen real: capa de células ganglionares de la retina. Origen aparente: ángulo anterolateral del quiasma óptico (diencéfalo). Embriológica e histológicamente es un tracto del SNC mielinizado por oligodendrocitos.',
    nuclei: [
      'Cuerpo geniculado lateral del tálamo (relevo principal hacia la corteza visual primaria, V1)',
      'Área pretectal mesencefálica (brazo aferente del reflejo fotomotor)',
      'Colículo superior (orientación visual y movimientos sacádicos reflejos)',
      'Núcleo supraquiasmático del hipotálamo (sincronización circadiana por vía retinohipotalámica)',
    ],
    course:
      'Emerge del globo ocular por el disco óptico, recorre la órbita rodeado por las tres meninges y espacio subaracnoideo (porción intraorbitaria), ingresa al cráneo por el conducto óptico junto con la arteria oftálmica (porción intracanalicular) y converge en el quiasma óptico (porción intracraneal), donde las fibras de la hemirretina nasal se decusan y las temporales permanecen ipsilaterales.',
    foramina: 'Conducto óptico del hueso esfenoides (acompañado por la arteria oftálmica)',
    branches: [
      'Sin ramos periféricos colaterales; se continúa funcionalmente con el quiasma óptico y los tractos ópticos',
      'Fibras retinohipotalámicas, retinopretectales y retinotectales (desprendidas antes del cuerpo geniculado lateral)',
    ],
    territory:
      'Retina ipsilateral (fotorrecepción y procesamiento intrarretiniano transmitido por ~1–1,2 millones de axones ganglionares).',
    exam: 'Explorar agudeza visual (optotipos de Snellen/Rosenbaum con corrección óptica), visión cromática (láminas de Ishihara), campos visuales por confrontación en los cuatro cuadrantes, reflejos pupilares directo y consensuado (maniobra de luz alternante para defecto pupilar aferente relativo) y fondo de ojo (papila óptica y vasos retinianos).',
    lesions:
      'Lesión prequiasmática (nervio óptico): amaurosis monocular ipsilateral, pérdida del reflejo fotomotor directo con consensuado conservado al iluminar el ojo sano y defecto pupilar aferente relativo (pupila de Marcus Gunn). Lesión quiasmática central (adenoma hipofisario): hemianopsia bitemporal. Al poseer mielina oligodendrocítica y vaina subaracnoidea, es susceptible a neuritis óptica en la esclerosis múltiple y a papiledema por hipertensión intracraneal.',
    atlasQuery: 'Optic nerve (II)',
    refIds: ['openstax-13-4', 'nbk-470353', 'nbk-585066', 'nbk-499849', 'nbk-537247'],
  },
  {
    number: 'III',
    order: 3,
    name: 'Nervio oculomotor',
    latin: 'Nervus oculomotorius',
    modality: 'Motor',
    components: [
      'ESG (eferente somático general: musculatura extraocular y elevador del párpado superior)',
      'EVG (eferente visceral general parasimpático preganglionar: miosis y acomodación)',
    ],
    origin:
      'Origen real: complejo nuclear oculomotor (ESG) y núcleo accesorio de Edinger-Westphal (EVG) en el tegmento mesencefálico a nivel del colículo superior. Origen aparente: fosa interpeduncular del mesencéfalo.',
    nuclei: [
      'Complejo nuclear del nervio oculomotor (mesencéfalo, a nivel del colículo superior)',
      'Núcleo accesorio del nervio oculomotor o de Edinger-Westphal (parasimpático preganglionar)',
    ],
    course:
      'Emerge medial al pedúnculo cerebral en la fosa interpeduncular, transcurre en la cisterna interpeduncular entre la arteria cerebral posterior y la arteria cerebelosa superior (junto a la arteria comunicante posterior), atraviesa la duramadre hacia la pared lateral del seno cavernoso y penetra en la órbita por la fisura orbitaria superior dentro del anillo tendinoso común (de Zinn), dividiéndose en ramos superior e inferior. Las fibras parasimpáticas viajan en la periferia dorsomedial del nervio.',
    foramina: 'Fisura orbitaria superior (a través del anillo tendinoso común de Zinn)',
    branches: [
      'División superior: músculos recto superior y elevador del párpado superior',
      'División inferior: músculos recto medial, recto inferior y oblicuo inferior',
      'Raíz parasimpática hacia el ganglio ciliar (nervios ciliares cortos hacia esfínter pupilar y músculo ciliar)',
    ],
    territory:
      'Músculos recto superior, recto inferior, recto medial, oblicuo inferior y elevador del párpado superior; esfínter de la pupila y músculo ciliar (vía ganglio ciliar).',
    exam: 'Inspeccionar hendiduras palpebrales (descartar ptosis), alineación ocular en posición primaria, ducciones y versiones en las seis posiciones cardinales de la mirada (en especial aducción, supraducción e infraducción en abducción), tamaño y simetría pupilar, reflejos fotomotores directo/consensuado y reflejo de acomodación-convergencia.',
    lesions:
      'Parálisis completa: ptosis marcada, ojo desviado «hacia abajo y afuera» (por acción sin oposición del recto lateral [VI] y oblicuo superior [IV]), diplopía binocular y midriasis arreactiva con pérdida de la acomodación. La compresión extrínseca (aneurisma de la arteria comunicante posterior o herniación uncal) daña precozmente las fibras parasimpáticas superficiales causando midriasis; la isquemia microvascular diabética suele respetar inicialmente la pupila.',
    atlasQuery: 'Oculomotor nerve (III)',
    refIds: ['openstax-13-4', 'openstax-15-1', 'nbk-470353', 'nbk-585066', 'nbk-534861'],
  },
  {
    number: 'IV',
    order: 4,
    name: 'Nervio troclear',
    latin: 'Nervus trochlearis',
    modality: 'Motor',
    components: ['ESG (eferente somático general: músculo oblicuo superior)'],
    origin:
      'Origen real: núcleo del nervio troclear en el tegmento mesencefálico caudal, ventral al acueducto cerebral y a nivel del colículo inferior. Origen aparente: cara dorsal del mesencéfalo, inmediatamente inferior al colículo inferior, tras decusarse completamente en el velo medular superior.',
    nuclei: ['Núcleo del nervio troclear (mesencéfalo caudal, a nivel del colículo inferior)'],
    course:
      'Es el par craneal más delgado, el de mayor trayecto intracraneal libre, el único que emerge por la cara dorsal del tronco encefálico y el único cuyas fibras se cruzan totalmente antes de emerger. Rodea lateralmente los pedúnculos cerebrales en la cisterna ambiens bajo el borde libre de la tienda del cerebelo, discurre por la pared lateral del seno cavernoso e ingresa en la órbita por la fisura orbitaria superior por fuera del anillo tendinoso común.',
    foramina: 'Fisura orbitaria superior (por fuera del anillo tendinoso común)',
    branches: ['Ramo terminal único para el músculo oblicuo superior'],
    territory:
      'Músculo oblicuo superior contralateral al núcleo de origen (intorsión, depresión en aducción y ligera abducción del globo ocular).',
    exam: 'Evaluar la depresión ocular con el ojo en aducción (mirar hacia la punta de la nariz), buscar hipertropía del ojo afectado que empeora al mirar hacia el lado contrario y al inclinar la cabeza hacia el hombro ipsilateral (prueba de tres pasos de Parks-Bielschowsky).',
    lesions:
      'Diplopía vertical y torsional que empeora al bajar escaleras o leer; hipertropía ipsilateral e inclinación cefálica compensatoria hacia el hombro contralateral para neutralizar la extorsión. Por su trayecto largo y fino, el traumatismo craneoencefálico cerrado es una causa clásica; también puede afectarse por microangiopatía diabética o compresión en el seno cavernoso.',
    atlasQuery: 'Trochlear nerve (IV)',
    refIds: ['openstax-13-4', 'nbk-470353', 'nbk-585066', 'nbk-557861'],
  },
  {
    number: 'V',
    order: 5,
    name: 'Nervio trigémino',
    latin: 'Nervus trigeminus',
    modality: 'Mixto',
    components: [
      'ASG (aferente somático general: tacto, dolor, temperatura y propiocepción craneofacial)',
      'EVE / branquial (eferente visceral especial: músculos derivados del primer arco faríngeo)',
    ],
    origin:
      'Origen real sensitivo: ganglio trigeminal (de Gasser) para exteroceptores, y núcleo mesencefálico para propiocepción (única neurona sensitiva primaria con soma dentro del SNC). Origen real motor: núcleo motor del trigémino en el puente. Origen aparente: cara anterolateral del puente (raíz sensitiva gruesa y raíz motora fina).',
    nuclei: [
      'Núcleo mesencefálico del trigémino (propiocepción masticatoria y periodontal)',
      'Núcleo sensitivo principal (puente: tacto discriminativo y vibración facial)',
      'Núcleo espinal del trigémino (puente inferior hasta médula cervical C2–C3: dolor y temperatura)',
      'Núcleo motor del trigémino (puente medio: musculatura masticatoria)',
    ],
    course:
      'Emerge de la región anterolateral pontina, cruza el vértice petroso hacia la cavidad trigeminal (cavum de Meckel), donde la raíz sensitiva forma el ganglio trigeminal y se divide en tres ramos: oftálmico (V1), maxilar (V2) y mandibular (V3). V1 y V2 transcurren por la pared lateral del seno cavernoso; la raíz motora pasa inferior al ganglio sin hacer sinapsis y se incorpora exclusivamente a V3.',
    foramina:
      'V1 (oftálmico): fisura orbitaria superior · V2 (maxilar): agujero redondo · V3 (mandibular): agujero oval',
    branches: [
      'V1 — Nervio oftálmico (lagrimal, frontal, nasociliar)',
      'V2 — Nervio maxilar (meníngeo, cigomático, infraorbitario, alveolares superiores, palatinos)',
      'V3 — Nervio mandibular (división anterior motora y bucal; división posterior con auriculotemporal, lingual y alveolar inferior → mentoniano)',
    ],
    territory:
      'Sensibilidad de la piel facial y cuero cabelludo anterior, córnea, conjuntiva, cavidades nasal y oral, dientes, dos tercios anteriores de la lengua (sensibilidad general, no gusto) y mayor parte de la duramadre supratentorial. Motor: masetero, temporal, pterigoideos medial y lateral, milohioideo, vientre anterior del digástrico, tensor del tímpano y tensor del velo del paladar.',
    exam: 'Explorar tacto ligero y dolor/temperatura en las tres divisiones (V1, V2, V3) de forma comparativa; reflejo corneal (aferencia V1, eferencia VII bilateral); palpar contracción de maseteros y temporales al apretar los dientes; observar apertura mandibular (la mandíbula se desvía hacia el lado lesionado por el pterigoideo lateral sano); reflejo maseterino (mentoniano).',
    lesions:
      'Hipoestesia facial en distribución V1–V3 (nótese que el ángulo mandibular es inervado por C2–C3), pérdida del reflejo corneal (riesgo de queratitis neurotrófica), debilidad masticatoria con desviación mandibular ipsilateral. La neuralgia del trigémino cursa con dolor lancinante paroxístico (frecuentemente V2/V3) por compresión neurovascular o desmielinización (esclerosis múltiple). El herpes zóster oftálmico afecta V1.',
    atlasQuery: 'Trigeminal nerve (V)',
    refIds: ['openstax-13-4', 'nbk-470353', 'nbk-585066', 'nbk-499849', 'nbk-542220'],
  },
  {
    number: 'VI',
    order: 6,
    name: 'Nervio abducens',
    latin: 'Nervus abducens',
    modality: 'Motor',
    components: ['ESG (eferente somático general: músculo recto lateral)'],
    origin:
      'Origen real: núcleo del nervio abducens en el tegmento pontino caudal (suelo del cuarto ventrículo, rodeado por la rodilla interna del nervio facial formando el colículo facial). Origen aparente: porción medial del surco bulbopontino.',
    nuclei: ['Núcleo del nervio abducens (puente caudal, prof. al colículo facial)'],
    course:
      'Asciende verticalmente en la cisterna prepontina adyacente al clivus, perfora la duramadre sobre el vértice petroso y pasa por el conducto de Dorello (bajo el ligamento petroesfenoidal). Atraviesa el interior del seno cavernoso situado inmediatamente lateral a la arteria carótida interna (a diferencia de III, IV, V1 y V2, que van en la pared lateral) y entra en la órbita por la fisura orbitaria superior dentro del anillo tendinoso común.',
    foramina: 'Fisura orbitaria superior (a través del anillo tendinoso común de Zinn)',
    branches: ['Ramo terminal único para el músculo recto lateral'],
    territory: 'Músculo recto lateral del ojo (abducción del globo ocular).',
    exam: 'Evaluar la abducción horizontal de cada ojo y buscar esotropía (desviación convergente) o diplopía horizontal que empeora al mirar hacia el lado afectado y a larga distancia.',
    lesions:
      'Lesión periférica: incapacidad para abducir el ojo ipsilateral, esotropía y diplopía horizontal máxima en la mirada lateral ipsilateral. Por su trayecto intradural sobre el borde petroso y dentro del seno cavernoso, es el par craneal más sensible a la hipertensión intracraneal (falso signo localizador, a menudo bilateral) y a la trombosis del seno cavernoso. Una lesión nuclear pontina produce parálisis de la mirada conjugada horizontal ipsilateral (no solo del recto lateral) debido a las interneuronas destinadas al fascículo longitudinal medial.',
    atlasQuery: 'Abducens nerve (VI)',
    refIds: ['openstax-13-4', 'nbk-470353', 'nbk-585066', 'nbk-560875', 'nbk-557861'],
  },
  {
    number: 'VII',
    order: 7,
    name: 'Nervio facial',
    latin: 'Nervus facialis',
    modality: 'Mixto',
    components: [
      'EVE / branquial (músculos de la expresión facial y derivados del segundo arco faríngeo)',
      'EVG (parasimpático preganglionar: glándulas lagrimal, nasales, palatinas, submandibular y sublingual)',
      'AVE (gusto de los dos tercios anteriores de la lengua)',
      'ASG (sensibilidad cutánea de la concha auricular y pared del conducto auditivo externo)',
    ],
    origin:
      'Origen real: núcleo motor del facial, núcleo salivatorio superior (incluyendo porción lagrimal), núcleo del tracto solitario rostral (vía ganglio geniculado) y núcleo espinal del trigémino. Origen aparente: surco bulbopontino lateral (ángulo pontocerebeloso), mediante raíz motora y nervio intermedio (de Wrisberg).',
    nuclei: [
      'Núcleo motor del nervio facial (puente caudal)',
      'Núcleo salivatorio superior (parasimpático preganglionar)',
      'Núcleo del tracto solitario, porción rostral gustativa (bulbo)',
      'Núcleo espinal del trigémino (componente ASG menor)',
    ],
    course:
      'Penetra en el conducto auditivo interno junto con el VIII y la arteria laberíntica, recorre el conducto facial (de Falopio) en el hueso temporal formando la rodilla del ganglio geniculado, emite allí el nervio petroso mayor, el nervio del estapedio y la cuerda del tímpano, y sale del cráneo por el agujero estilomastoideo. Atraviesa la glándula parótida (sin inervarla) y se divide en cinco ramos motores terminales.',
    foramina:
      'Conducto auditivo interno → conducto facial (petroso) → agujero estilomastoideo (ramo motor principal)',
    branches: [
      'Intratemporales: nervio petroso mayor (→ ganglio pterigopalatino), nervio del estapedio, cuerda del tímpano (→ ganglio submandibular y gusto lingual)',
      'Extracraneales iniciales: auricular posterior, ramos digástrico posterior y estilohioideo',
      'Plexo intraparotídeo (motores faciales): temporal, cigomático, bucal, marginal mandibular y cervical',
    ],
    territory:
      'Músculos de la mímica facial, platisma, estapedio, estilohioideo y vientre posterior del digástrico; glándulas lagrimal, nasales, palatinas, submandibular y sublingual; gusto de los 2/3 anteriores de la lengua; sensibilidad de pequeña zona retroauricular/conchal.',
    exam: 'Inspeccionar simetría en reposo (surcos frontales, hendidura palpebral, surco nasolabial). Pedir elevar las cejas, cerrar los ojos con fuerza (resistir apertura), sonreír mostrando dientes, inflar las mejillas y tensar el platisma. En sospecha de lesión intratemporal, evaluar gusto (2/3 anteriores), lagrimeo e hiperacusia.',
    lesions:
      'Parálisis facial periférica (neurona motora inferior, p. ej. parálisis de Bell o síndrome de Ramsay Hunt): debilidad ipsilateral de toda la hemicara (frente y párpado incluidos), lagoftalmos con signo de Bell, y según el nivel intratemporal, hiperacusia, hipogeusia y xeroftalmía. Parálisis facial central (neurona motora superior, p. ej. ictus de ACM): debilidad contralateral limitada a los dos tercios inferiores de la cara, respetando la frente por inervación corticobulbar bilateral.',
    atlasQuery: 'Facial nerve (VII)',
    refIds: ['openstax-13-4', 'openstax-15-1', 'nbk-470353', 'nbk-585066', 'nbk-542220'],
  },
  {
    number: 'VIII',
    order: 8,
    name: 'Nervio vestibulococlear',
    latin: 'Nervus vestibulocochlearis',
    modality: 'Sensitivo',
    components: [
      'ASE (aferente sensitivo especial: audición mediante división coclear; equilibrio y aceleración mediante división vestibular)',
    ],
    origin:
      'Origen real: ganglio espiral de Corti (neuronas bipolares cocleares) y ganglio vestibular de Scarpa (neuronas bipolares vestibulares). Origen aparente: extremo lateral del surco bulbopontino (ángulo pontocerebeloso).',
    nuclei: [
      'Núcleos cocleares dorsal y ventral (unión bulbopontina)',
      'Complejo nuclear vestibular: núcleos superior, inferior, medial y lateral (puente inferior y bulbo superior)',
    ],
    course:
      'Las divisiones vestibular (proveniente de conductos semicirculares, utrículo y sáculo) y coclear (órgano de Corti) se unen en el conducto auditivo interno junto con el nervio facial y la arteria laberíntica, atraviesan la cisterna del ángulo pontocerebeloso y entran en el surco bulbopontino lateral. Nota del atlas 3D: la malla fuente segmenta la división vestibular del VIII par.',
    foramina: 'Conducto auditivo interno del hueso temporal',
    branches: [
      'Nervio vestibular (divisiones superior e inferior hacia crestas ampulares y máculas)',
      'Nervio coclear (hacia el órgano espiral de Corti en la cóclea)',
    ],
    territory:
      'Oído interno: cóclea (transducción auditiva) y laberinto vestibular (conductos semicirculares, utrículo y sáculo).',
    exam: 'Audición: prueba de susurro/chasquido digital y diapasones (512 Hz) con pruebas de Weber (lateralización hacia el oído sano en hipoacusia neurosensorial y hacia el afectado en conductiva) y Rinne (conducción aérea > ósea en normalidad y en hipoacusia neurosensorial). Vestibular: búsqueda de nistagmo espontáneo/provocado, prueba de impulso cefálico (HIT), Romberg y marcha en tándem/Unterberger.',
    lesions:
      'Hipoacusia neurosensorial ipsilateral y acúfenos (tinnitus) por daño coclear; vértigo rotatorio, desequilibrio, náuseas y nistagmo horizontal-torsional con fase rápida hacia el lado sano por daño vestibular periférico. El schwannoma vestibular en el ángulo pontocerebeloso causa hipoacusia unilateral progresiva, acúfenos y, al crecer, compresión del VII, V y cerebelo.',
    atlasQuery: 'Vestibular nerve',
    refIds: ['openstax-13-4', 'nbk-470353', 'nbk-585066'],
  },
  {
    number: 'IX',
    order: 9,
    name: 'Nervio glosofaríngeo',
    latin: 'Nervus glossopharyngeus',
    modality: 'Mixto',
    components: [
      'EVE / branquial (músculo estilofaríngeo, tercer arco faríngeo)',
      'EVG (parasimpático preganglionar: glándula parótida)',
      'AVE (gusto del tercio posterior de la lengua)',
      'AVG (quimio/barorreceptores del cuerpo y seno carotídeo; mucosa faríngea y tercio posterior lingual)',
      'ASG (sensibilidad cutánea auricular menor y oído medio/trompa auditiva)',
    ],
    origin:
      'Origen real: núcleo ambiguo (rostral), núcleo salivatorio inferior, núcleo del tracto solitario y núcleo espinal del trigémino (con ganglios sensitivos superior e inferior/petroso). Origen aparente: parte superior del surco retroolivar del bulbo raquídeo.',
    nuclei: [
      'Núcleo ambiguo, porción rostral (motor branquial)',
      'Núcleo salivatorio inferior (parasimpático preganglionar)',
      'Núcleo del tracto solitario (gusto rostral y aferencia visceral/barorreceptora caudal)',
      'Núcleo espinal del trigémino (componente ASG menor)',
    ],
    course:
      'Emerge por 3–5 raicillas del surco retroolivar bulbar, abandona el cráneo por el compartimento anteromedial del agujero yugular, desciende entre la arteria carótida interna y la vena yugular interna, rodea el músculo estilofaríngeo y penetra en la faringe y la base lingual. Nota del atlas 3D: esta raíz fina no cuenta con malla independiente en el modelo fuente; el enlace enfoca su zona de emergencia en el bulbo raquídeo.',
    foramina: 'Agujero yugular (compartimento anteromedial / pars nervosa)',
    branches: [
      'Nervio timpánico (de Jacobson) → plexo timpánico → nervio petroso menor (→ ganglio ótico → parótida)',
      'Ramo del seno y cuerpo carotídeo (de Hering)',
      'Ramos faríngeos (junto con el X), tonsilares y linguales (1/3 posterior)',
      'Ramo muscular del estilofaríngeo',
    ],
    territory:
      'Músculo estilofaríngeo; glándula parótida (vía ganglio ótico); sensibilidad general y gusto del 1/3 posterior de la lengua; mucosa orofaríngea, amígdala palatina, oído medio y trompa de Eustaquio; seno y cuerpo carotídeo.',
    exam: 'Se explora habitualmente junto con el nervio vago (X): evaluar el reflejo nauseoso estimulando suavemente la pared faríngea posterior o pilares amigdalinos (brazo aferente IX, brazo eferente X), la deglución y, en estudios específicos, la sensibilidad y el gusto del tercio posterior de la lengua.',
    lesions:
      'Las lesiones aisladas son infrecuentes; producen pérdida de la aferencia del reflejo nauseoso ipsilateral, hipoestesia/ageusia del tercio posterior lingual, disfagia leve y disminución de la secreción parotídea. La neuralgia del glosofaríngeo origina dolor paroxístico intenso en faringe, base de la lengua u oído desencadenado por la deglución, ocasionalmente asociado a bradicardia o síncope por estimulación refleja carotídea. Suele lesionarse junto a X y XI en el síndrome del agujero yugular (Vernet).',
    atlasQuery: 'Medulla oblongata',
    refIds: ['openstax-13-4', 'openstax-15-1', 'nbk-470353', 'nbk-585066'],
  },
  {
    number: 'X',
    order: 10,
    name: 'Nervio vago',
    latin: 'Nervus vagus',
    modality: 'Mixto',
    components: [
      'EVE / branquial (musculatura faríngea, palatina y laríngea; arcos faríngeos 4.º y 6.º)',
      'EVG (parasimpático preganglionar: vísceras cervicales, torácicas y abdominales hasta el ángulo esplénico del colon)',
      'AVG (aferencias viscerales de faringe, laringe, arco aórtico y vísceras toracoabdominales)',
      'AVE (gusto de la epiglotis y base faríngea)',
      'ASG (conducto auditivo externo y duramadre de la fosa craneal posterior)',
    ],
    origin:
      'Origen real: núcleo ambiguo (motor branquial y eferencia cardioinhibitoria), núcleo motor dorsal del vago (parasimpático visceral), núcleo del tracto solitario (AVG/AVE) y núcleo espinal del trigémino (ASG), con ganglios superior (yugular) e inferior (nodoso). Origen aparente: surco retroolivar del bulbo raquídeo, inferior al IX.',
    nuclei: [
      'Núcleo ambiguo (bulbo: musculatura palatofaringolaríngea y tono vagal cardíaco)',
      'Núcleo motor dorsal del vago (bulbo: parasimpático toracoabdominal)',
      'Núcleo del tracto solitario (bulbo: aferencias viscerales y gustativas)',
      'Núcleo espinal del trigémino (sensibilidad somática auriculomeníngea)',
    ],
    course:
      'Emerge del surco retroolivar y sale del cráneo por el agujero yugular junto con IX y XI. Desciende por el cuello dentro de la vaina carotídea (entre la vena yugular interna y la arteria carótida), ingresa en el tórax (el laríngeo recurrente derecho rodea la subclavia y el izquierdo el cayado aórtico), forma el plexo esofágico y entra al abdomen a través del hiato esofágico como troncos vagales anterior y posterior.',
    foramina: 'Agujero yugular (rasgado posterior)',
    branches: [
      'Ramos meníngeo y auricular (de Arnold)',
      'Ramos faríngeos (plexo faríngeo) y nervio laríngeo superior (ramos interno sensitivo y externo para el cricotiroideo)',
      'Nervio laríngeo recurrente (todos los músculos laríngeos intrínsecos salvo el cricotiroideo)',
      'Ramos cardíacos, plexo pulmonar, plexo esofágico y ramos gástricos/celíacos',
    ],
    territory:
      'Músculos del paladar blando (excepto tensor del velo del paladar), faringe (excepto estilofaríngeo), palatogloso y laringe; inervación parasimpática y aferencia visceral del corazón, árbol traqueobronquial, tubo digestivo hasta la flexura cólica izquierda, hígado, páncreas y riñones; sensibilidad laringofaríngea y gusto epiglótico.',
    exam: 'Escuchar la calidad de la voz (disfonía o voz bitonal/nasal) y la tos (tos bovina). Inspeccionar el paladar blando y la úvula en reposo y al fonar «aaa» (simetría de elevación del velo). Evaluar el reflejo nauseoso (brazo eferente X) y la seguridad deglutoria.',
    lesions:
      'Lesión unilateral: caída del arco palatino ipsilateral con desviación de la úvula hacia el lado sano al fonar (signo de la cortina), disfagia, disfonía por parálisis de la cuerda vocal ipsilateral y abolición del reflejo nauseoso ipsilateral. La lesión bilateral del laríngeo recurrente puede provocar obstrucción aguda de la vía aérea (estridor). En el síndrome bulbar lateral (Wallenberg) se afecta el núcleo ambiguo causando disartria, disfagia y ronquera.',
    atlasQuery: 'Vagus nerve (X)',
    refIds: ['openstax-13-4', 'openstax-15-1', 'nbk-470353', 'nbk-585066', 'nbk-499997'],
  },
  {
    number: 'XI',
    order: 11,
    name: 'Nervio accesorio',
    latin: 'Nervus accessorius',
    modality: 'Motor',
    components: [
      'ESG / EVE (eferente motor para los músculos esternocleidomastoideo y trapecio; su clasificación exacta como ESG o EVE varía entre fuentes modernas, aunque la mayoría de textos de la TA2 lo considera esencialmente espinal motor)',
    ],
    origin:
      'Origen real: núcleo espinal del nervio accesorio en el asta anterior de los segmentos medulares C1–C5 (ocasionalmente C6). Origen aparente: raicillas laterales de la médula cervical (entre raíces anteriores y posteriores) que ascienden al cráneo. Las fibras denominadas clásicamente «raíz craneal» nacen del núcleo ambiguo caudal y se incorporan funcionalmente al nervio vago.',
    nuclei: [
      'Núcleo espinal del nervio accesorio (médula espinal cervical C1–C5)',
      'Núcleo ambiguo caudal (porción craneal clásicamente asociada, funcionalmente vagal)',
    ],
    course:
      'Las raicillas espinales se fusionan y ascienden por el conducto vertebral ingresando al cráneo a través del foramen magno; luego salen nuevamente por el agujero yugular junto con IX y X. En el cuello desciende profundamente al esternocleidomastoideo, lo inerva, cruza superficialmente el triángulo cervical posterior (donde es vulnerable a cirugía o trauma) y termina en la cara profunda del trapecio.',
    foramina: 'Ingresa por el foramen magno (raíz espinal) y sale por el agujero yugular',
    branches: [
      'Ramos musculares para el esternocleidomastoideo',
      'Ramos musculares para el trapecio (recibe además propiocepción de C3–C4)',
    ],
    territory: 'Músculo esternocleidomastoideo y músculo trapecio ipsilaterales.',
    exam: 'Inspeccionar simetría y trofismo de hombros y cuellos (descartar hombro caído o atrofia). Pedir elevar los hombros contra resistencia (trapecio). Pedir girar la cabeza hacia un lado contra resistencia aplicada en el mentón mientras se palpa el esternocleidomastoideo contralateral (el ECM derecho rota el mentón hacia la izquierda); la flexión cervical bilateral evalúa ambos ECM.',
    lesions:
      'Lesión periférica unilateral: caída del hombro ipsilateral, atrofia del trapecio con escápula alada lateral leve (dificultad para abducir el brazo por encima de 90°) y debilidad al rotar la cabeza hacia el lado contralateral. Es frecuente la lesión iatrogénica durante biopsias ganglionares del triángulo posterior del cuello; si la lesión es en el triángulo posterior (distal al ECM), el ECM permanece preservado.',
    atlasQuery: 'Accessory nerve (XI)',
    refIds: ['openstax-13-4', 'nbk-470353', 'nbk-585066'],
  },
  {
    number: 'XII',
    order: 12,
    name: 'Nervio hipogloso',
    latin: 'Nervus hypoglossus',
    modality: 'Motor',
    components: ['ESG (eferente somático general: musculatura intrínseca y extrínseca de la lengua)'],
    origin:
      'Origen real: núcleo del nervio hipogloso en el tegmento dorsal medial del bulbo raquídeo (trígono del hipogloso en el suelo del cuarto ventrículo). Origen aparente: surco preolivar del bulbo raquídeo, entre la pirámide bulbar y la oliva inferior.',
    nuclei: ['Núcleo del nervio hipogloso (bulbo raquídeo paramediano)'],
    course:
      'Emerge en una hilera de 10–15 raicillas del surco preolivar, atraviesa el conducto del hipogloso en el hueso occipital, desciende medial a la vena yugular interna y la carótida interna, describe un arco hacia adelante sobre la carótida externa por debajo del vientre posterior del digástrico y penetra en el suelo de la boca para ramificarse en la lengua.',
    foramina: 'Conducto del hipogloso (conducto condíleo anterior)',
    branches: [
      'Ramos linguales para todos los músculos intrínsecos de la lengua',
      'Ramos para los músculos extrínsecos geniogloso, hiogloso y estilogloso',
      'Nota: las fibras para el genihioideo, tirohioideo y la raíz superior del asa cervical son en realidad fibras cervicales de C1 que viajan transitoriamente adosadas al XII',
    ],
    territory:
      'Todos los músculos intrínsecos y extrínsecos de la lengua, excepto el palatogloso (inervado por el nervio vago, X).',
    exam: 'Inspeccionar la lengua en reposo dentro de la cavidad oral buscando atrofia, asimetría o fasciculaciones. Pedir protruir la lengua en la línea media (observar desviaciones), moverla rápidamente de lado a lado y empujar contra la cara interna de ambas mejillas contra resistencia.',
    lesions:
      'Lesión periférica o nuclear (neurona motora inferior): desviación de la lengua protruida hacia el lado lesionado (por empuje sin oposición del geniogloso sano), acompañada de hemiatrofia y fasciculaciones crónicas; clásica en el síndrome bulbar medial (Dejerine) y en la esclerosis lateral amiotrófica (afectación bulbar bilateral). Lesión supranuclear (neurona motora superior): desviación leve hacia el lado contralateral sin atrofia ni fasciculaciones.',
    atlasQuery: 'Hypoglossal nerve (XII)',
    refIds: ['openstax-13-4', 'nbk-470353', 'nbk-585066', 'nbk-556151', 'nbk-499997'],
  },
];
