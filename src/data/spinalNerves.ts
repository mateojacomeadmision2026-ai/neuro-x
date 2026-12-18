import type { SpinalNerve } from '@/types/domain';

export interface SpinalPlexus {
  id: 'cervical' | 'braquial' | 'lumbar' | 'sacro';
  name: string;
  roots: string;
  summary: string;
  majorNerves: string[];
  clinicalLesion: string;
}

/**
 * Los 31 pares de nervios espinales (8 cervicales, 12 torácicos, 5 lumbares,
 * 5 sacros y 1 coccígeo), con referencias de dermatomas (criterios clave ISNCSCI),
 * miotomas, reflejos osteotendinosos/cutáneos y correlato clínico.
 *
 * Regla de salida vertebral: C1–C7 emergen por encima de su vértebra homónima;
 * C8 emerge entre C7 y T1; T1–Co1 emergen por debajo de su vértebra homónima.
 */
export const SPINAL_NERVES: SpinalNerve[] = [
  // Cervicales (C1–C8)
  {
    code: 'C1',
    region: 'Cervical',
    index: 1,
    plexus: 'Plexo cervical (C1–C4)',
    dermatome:
      'Sin dermatoma cutáneo constante (excluido de los mapas estándar ISNCSCI); aporta sensibilidad articular y meníngea craneocervical.',
    myotome:
      'Músculos suboccipitales, recto anterior y lateral de la cabeza, largo de la cabeza; vía XII/asa cervical: genihioideo y tirohioideo.',
    keyBranches: 'Nervio suboccipital (ramo dorsal), raíz superior del asa cervical (C1–C2), ramos para el genihioideo y tirohioideo.',
    clinicalNote:
      'Emerge entre el hueso occipital y el atlas (C1). Su raíz dorsal suele ser rudimentaria o inconstante; la compresión craneocervical puede provocar cefalea occipitocervical.',
  },
  {
    code: 'C2',
    region: 'Cervical',
    index: 2,
    plexus: 'Plexo cervical (C1–C4)',
    dermatome:
      'Región occipital posterior y cuero cabelludo posterior (punto clave a ≥1 cm lateral a la protuberancia occipital externa); ángulo mandibular parcial.',
    myotome: 'Flexores y extensores cervicales profundos, esplenio y musculatura infrahioidea (asa cervical).',
    keyBranches: 'Nervio occipital mayor (de Arnold, ramo dorsal), occipital menor, auricular mayor (C2–C3), cervical transverso (C2–C3).',
    clinicalNote:
      'La irritación del nervio occipital mayor origina la neuralgia occipital (dolor lancinante en la nuca irradiado hacia el vértex). Las fracturas de odontoides comprometen este nivel.',
  },
  {
    code: 'C3',
    region: 'Cervical',
    index: 3,
    plexus: 'Plexo cervical (C1–C4)',
    dermatome: 'Fosa supraclavicular (línea medioclavicular), cuello anterolateral y región retroauricular inferior.',
    myotome: 'Trapecio (propiocepción y aporte menor), elevador de la escápula, escalenos y contribución al diafragma (C3–C5).',
    keyBranches: 'Auricular mayor, cervical transverso, supraclaviculares (C3–C4), raíz inferior del asa cervical, contribución al nervio frénico.',
    clinicalNote:
      'Una lesión medular completa a nivel C3 o superior compromete gravemente la ventilación espontánea por pérdida de la inervación diafragmática (C3–C5).',
  },
  {
    code: 'C4',
    region: 'Cervical',
    index: 4,
    plexus: 'Plexo cervical (C1–C4)',
    dermatome: 'Parte superior de la articulación acromioclavicular y región superior del hombro y clavícula («en capa»).',
    myotome: 'Diafragma (principal aporte motor frénico), elevación del hombro (trapecio superior y elevador de la escápula).',
    keyBranches: 'Nervio frénico (C3–C5, predominio C4), nervios supraclaviculares, ramos musculares cervicales.',
    clinicalNote:
      'Núcleo principal del nervio frénico («C3, C4 y C5 mantienen vivo al diafragma»). La irritación diafragmática puede referir dolor al hombro homolateral (signo de Kehr) por convergencia sensitiva en C4.',
  },
  {
    code: 'C5',
    region: 'Cervical',
    index: 5,
    plexus: 'Plexo braquial (C5–T1)',
    dermatome: 'Borde lateral (radial) de la fosa antecubital y cara lateral del hombro y brazo.',
    myotome: 'Abducción del hombro (deltoides, supraespinoso), rotación externa (infraespinoso) y flexión del codo (bíceps braquial, braquial anterior — músculo clave ISNCSCI).',
    reflex: 'Bicipital (C5–C6, predominio C5) y braquiorradial (C5–C6)',
    keyBranches: 'Nervio dorsal de la escápula, supraescapular, axilar, musculocutáneo, aporte al torácico largo y al frénico.',
    clinicalNote:
      'La hernia discal C4–C5 comprime la raíz C5 causando dolor en hombro/brazo lateral, debilidad de deltoides y bíceps e hiporreflexia bicipital. Parte de la lesión superior de Erb-Duchenne (C5–C6).',
  },
  {
    code: 'C6',
    region: 'Cervical',
    index: 6,
    plexus: 'Plexo braquial (C5–T1)',
    dermatome: 'Superficie dorsal de la falange proximal del pulgar, cara lateral (radial) del antebrazo y primer dedo.',
    myotome: 'Extensores de muñeca (extensor radial largo y corto del carpo — clave ISNCSCI), braquiorradial, supinador y flexión del codo.',
    reflex: 'Braquiorradial o estilorradial (C5–C6) y bicipital (C5–C6)',
    keyBranches: 'Nervio musculocutáneo, nervio radial (porción lateral), nervio mediano (raíz lateral sensitiva del pulgar), torácico largo.',
    clinicalNote:
      'La hernia discal C5–C6 produce radiculopatía C6 (segunda más frecuente en la columna cervical): parestesias en el pulgar, debilidad para extender la muñeca y disminución del reflejo braquiorradial.',
  },
  {
    code: 'C7',
    region: 'Cervical',
    index: 7,
    plexus: 'Plexo braquial (C5–T1)',
    dermatome: 'Superficie dorsal de la falange proximal del dedo medio y franja central posterior del brazo y antebrazo.',
    myotome: 'Extensores del codo (tríceps braquial — clave ISNCSCI), flexores de muñeca y extensores de los dedos.',
    reflex: 'Tricipital (C7)',
    keyBranches: 'Tronco medio del plexo braquial; nervios radial, mediano, toracodorsal y pectoral lateral/torácico largo.',
    clinicalNote:
      'Es la radiculopatía cervical más frecuente (generalmente por hernia discal C6–C7). Cursa con parestesias en el tercer dedo, debilidad del tríceps y abolición o disminución del reflejo tricipital.',
  },
  {
    code: 'C8',
    region: 'Cervical',
    index: 8,
    plexus: 'Plexo braquial (C5–T1)',
    dermatome: 'Superficie dorsal de la falange proximal del dedo meñique, borde cubital de la mano y antebrazo medial distal.',
    myotome: 'Flexores profundos de los dedos (FDP del dedo medio — clave ISNCSCI) y contribución a músculos intrínsecos de la mano.',
    reflex: 'Flexor de los dedos (C8–T1, inconstante en sanos)',
    keyBranches: 'Tronco inferior del plexo braquial; nervio cubital, raíz medial del nervio mediano y radial (extensores distales).',
    clinicalNote:
      'Emerge entre las vértebras C7 y T1 (por debajo de C7, marcando la transición de la regla de numeración). La hernia C7–T1 afecta C8; su lesión junto a T1 conforma la parálisis de Klumpke.',
  },

  // Torácicos (T1–T12)
  {
    code: 'T1',
    region: 'Torácico',
    index: 9,
    plexus: 'Plexo braquial (C5–T1) y primer nervio intercostal',
    dermatome: 'Borde medial (cubital) de la fosa antecubital (proximal al epicóndilo medial del húmero) y cara medial del brazo distal.',
    myotome: 'Abductores de los dedos (abductor del meñique — clave ISNCSCI) e interóseos/lumbricales de la mano.',
    keyBranches: 'Tronco inferior del plexo braquial (vía cubital y mediano), cutáneo braquial medial, primer nervio intercostal.',
    clinicalNote:
      'Transporta fibras simpáticas preganglionares hacia la cadena simpática cervical y el ganglio estrellado; su lesión (p. ej. tumor de Pancoast o parálisis de Klumpke) causa síndrome de Horner ipsilateral (ptosis, miosis, anhidrosis).',
  },
  {
    code: 'T2',
    region: 'Torácico',
    index: 10,
    plexus: 'Sin plexo (nervio intercostal)',
    dermatome: 'Vértice de la axila y cara posteromedial proximal del brazo (a través del nervio intercostobraquial).',
    myotome: 'Músculos intercostales del 2.º espacio y musculatura paravertebral torácica segmentaria.',
    keyBranches: '2.º nervio intercostal y nervio intercostobraquial (ramo cutáneo lateral).',
    clinicalNote:
      'A partir de T2 los ramos anteriores no forman plexos. La neuralgia intercostobraquial puede aparecer tras linfadenectomía axilar; el dolor isquémico cardíaco puede irradiarse a T1–T2.',
  },
  {
    code: 'T3',
    region: 'Torácico',
    index: 11,
    plexus: 'Sin plexo (nervio intercostal)',
    dermatome: 'Tercer espacio intercostal en la línea medioclavicular (banda torácica superior).',
    myotome: 'Músculos intercostales del 3.º espacio y erectores de la columna segmentarios.',
    keyBranches: '3.º nervio intercostal, ramos cutáneos lateral y anterior, ramos comunicantes simpáticos.',
    clinicalNote:
      'Localización clásica de erupciones vesiculosas unilaterales «en cinturón» por reactivación del virus varicela-zóster (herpes zóster intercostal).',
  },
  {
    code: 'T4',
    region: 'Torácico',
    index: 12,
    plexus: 'Sin plexo (nervio intercostal)',
    dermatome: 'Cuarto espacio intercostal en la línea medioclavicular (referencia anatómica: línea intermamilar / pezones).',
    myotome: 'Músculos intercostales del 4.º espacio y musculatura intrínseca del dorso.',
    keyBranches: '4.º nervio intercostal y ramos simpáticos preganglionares (eferencia cardiopulmonar T1–T5).',
    clinicalNote:
      'Hito clínico esencial para delimitar rápidamente un nivel sensitivo medular torácico superior en mielopatías, traumatismos y bloqueos neuroaxiales.',
  },
  {
    code: 'T5',
    region: 'Torácico',
    index: 13,
    plexus: 'Sin plexo (nervio intercostal)',
    dermatome: 'Quinto espacio intercostal en la línea medioclavicular (entre T4 y T6).',
    myotome: 'Músculos intercostales del 5.º espacio y paravertebrales torácicos.',
    keyBranches: '5.º nervio intercostal; contribuye al origen del nervio esplácnico mayor (T5–T9).',
    clinicalNote:
      'Participa en la eferencia simpática hacia el plexo celíaco; las aferencias viscerales gástricas y hepatobiliares convergen parcialmente en T5–T9.',
  },
  {
    code: 'T6',
    region: 'Torácico',
    index: 14,
    plexus: 'Sin plexo (nervio intercostal)',
    dermatome: 'Sexto espacio intercostal en la línea medioclavicular (referencia anatómica: nivel de la apófisis xifoides).',
    myotome: 'Músculos intercostales del 6.º espacio y musculatura dorsal segmentaria.',
    keyBranches: '6.º nervio intercostal; contribución al nervio esplácnico mayor (T5–T9).',
    clinicalNote:
      'Las lesiones medulares en T6 o por encima predisponen a disreflexia autonómica grave (hipertensión paroxística, bradicardia refleja, cefalea y diaforesis supralesional) ante estímulos nocivos sublesionales como retención urinaria.',
  },
  {
    code: 'T7',
    region: 'Torácico',
    index: 15,
    plexus: 'Sin plexo (nervio toracoabdominal)',
    dermatome: 'Séptimo espacio intercostal (punto medio entre T6 y T8, por debajo del reborde costal).',
    myotome: 'Intercostales inferiores y porción superior de la pared abdominal anterolateral (recto del abdomen, oblicuos).',
    reflex: 'Cutaneoabdominal superior (T7–T9)',
    keyBranches: '7.º nervio intercostal (toracoabdominal) y contribución al nervio esplácnico mayor.',
    clinicalNote:
      'Inicia la transición de los nervios intercostales hacia la inervación mixta toracoabdominal; el segmento medular T7 suele situarse por encima de la apófisis espinosa de la vértebra T7.',
  },
  {
    code: 'T8',
    region: 'Torácico',
    index: 16,
    plexus: 'Sin plexo (nervio toracoabdominal)',
    dermatome: 'Octavo espacio intercostal (punto medio entre T6/xifoides y T10/ombligo).',
    myotome: 'Intercostales inferiores y musculatura abdominal superior (recto y oblicuos).',
    reflex: 'Cutaneoabdominal superior (T7–T9)',
    keyBranches: '8.º nervio toracoabdominal y contribución al nervio esplácnico mayor.',
    clinicalNote:
      'Los reflejos cutaneoabdominales desaparecen del lado ipsilateral en lesiones de la neurona motora superior (vía piramidal) por encima del segmento evaluado.',
  },
  {
    code: 'T9',
    region: 'Torácico',
    index: 17,
    plexus: 'Sin plexo (nervio toracoabdominal)',
    dermatome: 'Noveno espacio intercostal (banda abdominal entre T8 y el ombligo).',
    myotome: 'Intercostales inferiores y musculatura abdominal media-superior.',
    reflex: 'Cutaneoabdominal superior (T7–T9) / medio (T9–T11)',
    keyBranches: '9.º nervio toracoabdominal y última contribución principal al nervio esplácnico mayor.',
    clinicalNote:
      'Junto con T10 y T11, su debilidad asimétrica altera la tracción umbilical durante la contracción abdominal.',
  },
  {
    code: 'T10',
    region: 'Torácico',
    index: 18,
    plexus: 'Sin plexo (nervio toracoabdominal)',
    dermatome: 'Décimo espacio intercostal (referencia anatómica: nivel del ombligo).',
    myotome: 'Intercostales inferiores y musculatura abdominal (recto del abdomen, oblicuos y transverso).',
    reflex: 'Cutaneoabdominal medio (T9–T11)',
    keyBranches: '10.º nervio toracoabdominal; contribuye al nervio esplácnico menor (T10–T11).',
    clinicalNote:
      'Hito clásico de exploración del nivel medular. El dolor visceral inicial de la apendicitis aguda se refiere a la región periumbilical por convergencia de aferencias del intestino medio en T10. En lesiones debajo de T10 el ombligo asciende al flexionar el tronco (signo de Beevor).',
  },
  {
    code: 'T11',
    region: 'Torácico',
    index: 19,
    plexus: 'Sin plexo (nervio toracoabdominal)',
    dermatome: 'Undécimo espacio intercostal (punto medio entre el ombligo y el ligamento inguinal).',
    myotome: 'Intercostales del 11.º espacio y musculatura abdominal inferior.',
    reflex: 'Cutaneoabdominal inferior (T11–T12)',
    keyBranches: '11.º nervio toracoabdominal y contribución al nervio esplácnico menor (T10–T11).',
    clinicalNote:
      'Contribuye al soporte postural del tronco; la conservación hasta T11–T12 mejora notablemente el equilibrio en sedestación y la eficacia de la tos.',
  },
  {
    code: 'T12',
    region: 'Torácico',
    index: 20,
    plexus: 'Sin plexo (nervio subcostal; ramo comunicante ocasional al plexo lumbar)',
    dermatome: 'Punto medio del ligamento inguinal (región suprapúbica e ingle superior).',
    myotome: 'Porción inferior del recto abdominal, piramidal, oblicuo interno/externo, transverso del abdomen y cuadrado lumbar.',
    reflex: 'Cutaneoabdominal inferior (T11–T12)',
    keyBranches: 'Nervio subcostal (inferior a la 12.ª costilla) y nervio esplácnico imo (inferior).',
    clinicalNote:
      'No discurre por un espacio intercostal sino debajo de la 12.ª costilla. Las fracturas de la charnela toracolumbar (T12–L1) pueden dañar el cono medular.',
  },

  // Lumbares (L1–L5)
  {
    code: 'L1',
    region: 'Lumbar',
    index: 21,
    plexus: 'Plexo lumbar (L1–L4)',
    dermatome: 'Región inguinal y tercio proximal anterior del muslo (punto medio entre T12 y L2).',
    myotome: 'Cuadrado lumbar, psoas mayor (contribución superior) y pared abdominal inguinal inferior.',
    reflex: 'Cremastérico (aferencia L1–L2, eferencia L2 vía nervio genitofemoral)',
    keyBranches: 'Nervios iliohipogástrico, ilioinguinal y contribución al genitofemoral (L1–L2).',
    clinicalNote:
      'Aporta fibras simpáticas preganglionares lumbares (T1–L2). El atrapamiento ilioinguinal/iliohipogástrico es causa frecuente de dolor inguinal crónico tras herniorrafia.',
  },
  {
    code: 'L2',
    region: 'Lumbar',
    index: 22,
    plexus: 'Plexo lumbar (L1–L4)',
    dermatome: 'Tercio medio anterior del muslo (en una línea que une el punto medio del ligamento inguinal con el cóndilo femoral medial).',
    myotome: 'Flexores de la cadera (iliopsoas — clave ISNCSCI) y aductores del muslo.',
    reflex: 'Cremastérico (L1–L2) y aductor (L2–L4)',
    keyBranches: 'Nervios genitofemoral, cutáneo femoral lateral (L2–L3), femoral y obturador.',
    clinicalNote:
      'L2 es el último segmento que aporta fibras simpáticas preganglionares en el asta intermediolateral (columna toracolumbar T1–L2). La compresión del cutáneo femoral lateral bajo el ligamento inguinal produce meralgia parestésica.',
  },
  {
    code: 'L3',
    region: 'Lumbar',
    index: 23,
    plexus: 'Plexo lumbar (L1–L4)',
    dermatome: 'Cóndilo femoral medial (por encima de la rodilla) y cara anteromedial distal del muslo.',
    myotome: 'Extensores de la rodilla (cuádriceps femoral — clave ISNCSCI) y aductores de la cadera.',
    reflex: 'Rotuliano o patelar (L2–L4, predominio L4)',
    keyBranches: 'Nervio femoral, nervio obturador y nervio cutáneo femoral lateral.',
    clinicalNote:
      'Por debajo de L1–L2 termina el cono medular en el adulto; por ello las raíces lumbares bajas y sacras forman la cola de caballo dentro del saco dural.',
  },
  {
    code: 'L4',
    region: 'Lumbar',
    index: 24,
    plexus: 'Plexo lumbar (L1–L4) y tronco lumbosacro (L4–L5)',
    dermatome: 'Maléolo medial, cara anteromedial de la pierna y borde medial del pie.',
    myotome: 'Dorsiflexores del tobillo (tibial anterior — clave ISNCSCI), inversión del pie y extensión de la rodilla (cuádriceps).',
    reflex: 'Rotuliano o patelar (L4)',
    keyBranches: 'Nervio femoral (→ nervio safeno), nervio obturador, tronco lumbosacro (hacia nervio ciático y glúteo superior).',
    clinicalNote:
      'La hernia discal posterolateral L3–L4 (o foraminal extrema L4–L5) comprime L4, causando debilidad de la dorsiflexión/cuádriceps, hipoestesia tibial medial e hiporreflexia rotuliana.',
  },
  {
    code: 'L5',
    region: 'Lumbar',
    index: 25,
    plexus: 'Plexo sacro (vía tronco lumbosacro, L4–S4)',
    dermatome: 'Dorso del pie sobre la 3.ª articulación metatarsofalángica, cara anterolateral de la pierna y primer dedo.',
    myotome: 'Extensores largos de los dedos (extensor largo del hallux — clave ISNCSCI), abducción de cadera (glúteo medio), dorsiflexión e inversión/eversión.',
    keyBranches: 'Tronco lumbosacro → nervio ciático (peroneo común y tibial), nervio glúteo superior (L4–S1), glúteo inferior (L5–S2).',
    clinicalNote:
      'Una de las radiculopatías más frecuentes (hernia posterolateral L4–L5). Produce pie caído parcial/estepaje, dificultad para caminar sobre los talones y signo de Trendelenburg (lo que distingue radiculopatía L5 de neuropatía peronea común). No tiene reflejo osteotendinoso estándar fiable.',
  },

  // Sacros (S1–S5)
  {
    code: 'S1',
    region: 'Sacro',
    index: 26,
    plexus: 'Plexo sacro (L4–S4)',
    dermatome: 'Cara lateral del talón (calcáneo), borde lateral del pie, quinto dedo y porción lateral de la planta.',
    myotome: 'Flexores plantares del tobillo (gastrocnemio y sóleo — clave ISNCSCI), eversores (peroneos) y extensión de cadera (glúteo mayor).',
    reflex: 'Aquíleo o calcáneo (S1–S2)',
    keyBranches: 'Nervio ciático (división tibial y peronea común; nervio sural), nervio glúteo inferior, cutáneo femoral posterior.',
    clinicalNote:
      'Comprimida clásicamente por la hernia discal posterolateral L5–S1. Cursa con ciatalgia irradiada al borde lateral del pie, incapacidad para caminar de puntillas y disminución o abolición del reflejo aquíleo.',
  },
  {
    code: 'S2',
    region: 'Sacro',
    index: 27,
    plexus: 'Plexo sacro (L4–S4)',
    dermatome: 'Punto medio de la fosa poplítea y franja vertical posterior del muslo y pierna superior.',
    myotome: 'Isquiotibiales, músculos intrínsecos del pie y contribución al suelo pélvico y esfínteres (S2–S4).',
    reflex: 'Aquíleo (aporte menor, S1–S2) y bulbocavernoso (S2–S4)',
    keyBranches: 'Nervio ciático (tibial), cutáneo femoral posterior, pudendo (S2–S4) y nervios esplácnicos pélvicos parasimpáticos (S2–S4).',
    clinicalNote:
      'Junto con S3 y S4 constituye el flujo parasimpático sacro (micción, defecación y erección) y la inervación somática del nervio pudendo.',
  },
  {
    code: 'S3',
    region: 'Sacro',
    index: 28,
    plexus: 'Plexo sacro (L4–S4)',
    dermatome: 'Tuberosidad isquiática y pliegue infraglúteo medial (anillo concéntrico perineal externo).',
    myotome: 'Elevador del ano, músculos del periné y esfínteres estriados uretral y anal externos (vía nervio pudendo).',
    reflex: 'Bulbocavernoso (S2–S4) y cutaneoanal (S2–S4)',
    keyBranches: 'Nervio pudendo (S2–S4), nervios esplácnicos pélvicos (S2–S4), cutáneo perforante.',
    clinicalNote:
      'Su lesión bilateral dentro del síndrome de cola de caballo produce anestesia «en silla de montar», retención urinaria aguda e incontinencia fecal: urgencia neuroquirúrgica.',
  },
  {
    code: 'S4',
    region: 'Sacro',
    index: 29,
    plexus: 'Plexo sacro (L4–S4) y coccígeo',
    dermatome: 'Región perianal a <1 cm del borde mucocutáneo (evaluada conjuntamente como S4–S5 en ISNCSCI).',
    myotome: 'Esfínter anal externo, elevador del ano y músculo coccígeo (suelo pélvico).',
    reflex: 'Cutaneoanal (S2–S4) y bulbocavernoso (S2–S4)',
    keyBranches: 'Nervio pudendo (S2–S4), nervios esplácnicos pélvicos (S2–S4), ramos para elevador del ano y coccígeo.',
    clinicalNote:
      'La preservación sensitiva o motora en S4–S5 (incluida presión anal profunda y contracción anal voluntaria) define si una lesión medular es incompleta en la escala ISNCSCI/ASIA.',
  },
  {
    code: 'S5',
    region: 'Sacro',
    index: 30,
    plexus: 'Plexo coccígeo (S4–Co1)',
    dermatome: 'Margen mucocutáneo perianal (evaluado junto con S4 como anillo perianal interno).',
    myotome: 'Músculo coccígeo y contribución mínima al elevador del ano y suelo pélvico posterior.',
    reflex: 'Cutaneoanal (contribución distal)',
    keyBranches: 'Nervio anococcígeo (S4–Co1) y ramos perineales pequeños.',
    clinicalNote:
      'Emerge a través del hiato sacro. Junto con S4, es el marcador distal definitivo de preservación sacra en trauma raquimedular y compresión del cono medular.',
  },

  // Coccígeo (Co1)
  {
    code: 'Co1',
    region: 'Coccígeo',
    index: 31,
    plexus: 'Plexo coccígeo (S4–Co1)',
    dermatome: 'Pequeña área cutánea inmediatamente sobre la cara posterior del cóccix y región sacrococcígea distal.',
    myotome: 'Inervación motora mínima (músculo coccígeo / suelo pélvico posterior rudimentario).',
    keyBranches: 'Nervio anococcígeo (formado junto con ramos de S4 y S5).',
    clinicalNote:
      'Emerge por el hiato sacro inferior a S5. Las caídas directas sobre el cóccix o lesiones del plexo coccígeo pueden desencadenar coccigodinia localizada sin déficit motor distal.',
  },
];

/**
 * Los cuatro plexos nerviosos somáticos principales formados por los ramos
 * anteriores (ventrales) de los nervios espinales.
 */
export const PLEXUSES: SpinalPlexus[] = [
  {
    id: 'cervical',
    name: 'Plexo cervical',
    roots: 'C1–C4',
    summary:
      'Situado profundamente al músculo esternocleidomastoideo y anterior a los músculos prevertebrales. Combina un plano superficial puramente sensitivo (que emerge en el punto nervioso del cuello) para piel occipitocervical, auricular y supraclavicular, y un plano profundo motor para los músculos infrahioideos (asa cervical), prevertebrales y el diafragma (nervio frénico).',
    majorNerves: [
      'Nervio frénico (C3–C5, motor del diafragma)',
      'Asa cervical (C1–C3, músculos infrahioideos)',
      'Nervio occipital menor (C2)',
      'Nervio auricular mayor (C2–C3)',
      'Nervio cervical transverso (C2–C3)',
      'Nervios supraclaviculares (C3–C4)',
    ],
    clinicalLesion:
      'La lesión unilateral del nervio frénico causa parálisis y elevación del hemidiafragma ipsilateral (movimiento paradójico en fluoroscopia/ecografía); la lesión bilateral o medular C3–C4 provoca insuficiencia respiratoria aguda. Las cirugías o bloqueos del triángulo cervical posterior pueden producir hipoestesia occipitoauricular y cervical.',
  },
  {
    id: 'braquial',
    name: 'Plexo braquial',
    roots: 'C5–T1',
    summary:
      'Organizado en raíces, troncos (superior C5–C6, medio C7, inferior C8–T1), divisiones anteriores y posteriores, fascículos (lateral, posterior y medial) y ramos terminales. Atraviesa el desfiladero interescalénico y el conducto cervicoaxilar para proveer toda la inervación motora y sensitiva de la extremidad superior (salvo la piel axilar medial T2 y el trapecio).',
    majorNerves: [
      'Nervio musculocutáneo (C5–C7)',
      'Nervio axilar (C5–C6)',
      'Nervio radial (C5–T1)',
      'Nervio mediano (C5–T1)',
      'Nervio cubital / ulnar (C8–T1)',
      'Nervios supraescapular (C5–C6), torácico largo (C5–C7) y toracodorsal (C6–C8)',
    ],
    clinicalLesion:
      'Lesión del tronco superior (Erb-Duchenne, C5–C6): postura en «propina de camarero» (brazo aducido y rotado internamente, antebrazo pronado y extendido). Lesión del tronco inferior (Klumpke, C8–T1): mano en garra total por atrofia intrínseca, a menudo con síndrome de Horner si se afecta T1 proximal. También puede comprimirse en el síndrome del opérculo torácico o inflamarse en la neuralgia amiotrófica (Parsonage-Turner).',
  },
  {
    id: 'lumbar',
    name: 'Plexo lumbar',
    roots: 'L1–L4 (con aporte ocasional de T12)',
    summary:
      'Se forma dentro del espesor del músculo psoas mayor, anterior a las apófisis transversas lumbares. Inerva la pared abdominal inferior, la región inguinogenital, la cara anterior y medial del muslo y la cara medial de la pierna (vía nervio safeno), además de participar en el tronco lumbosacro (L4–L5) que conecta con el plexo sacro.',
    majorNerves: [
      'Nervio femoral (L2–L4; ramo sensitivo terminal: nervio safeno)',
      'Nervio obturador (L2–L4)',
      'Nervio cutáneo femoral lateral (L2–L3)',
      'Nervio genitofemoral (L1–L2)',
      'Nervio iliohipogástrico (L1)',
      'Nervio ilioinguinal (L1)',
    ],
    clinicalLesion:
      'Los hematomas retroperitoneales del psoas, la plexopatía diabética (amiotrofia diabética), tumores pélvicos o cirugías abdominales producen debilidad de flexión de cadera (iliopsoas), extensión de rodilla (cuádriceps) y aducción del muslo, hiporreflexia rotuliana e hipoestesia anteromedial del muslo y pierna medial.',
  },
  {
    id: 'sacro',
    name: 'Plexo sacro',
    roots: 'L4–S4 (tronco lumbosacro L4–L5 + S1–S4)',
    summary:
      'Descansa sobre la cara anterior del músculo piriforme en la pared posterolateral de la pelvis menor. Provee la inervación motora y sensitiva de la región glútea, el compartimento posterior del muslo, toda la pierna y el pie (excepto la franja medial safena), así como el periné y los esfínteres estriados externos.',
    majorNerves: [
      'Nervio ciático (L4–S3; divisiones tibial y peronea común)',
      'Nervio glúteo superior (L4–S1)',
      'Nervio glúteo inferior (L5–S2)',
      'Nervio pudendo (S2–S4)',
      'Nervio cutáneo femoral posterior (S1–S3)',
    ],
    clinicalLesion:
      'Las fracturas pélvicas, neoplasias ginecológicas/colorrectales, radioterapia o compresión intrapélvica provocan debilidad de los músculos glúteos, isquiotibiales y toda la musculatura distal a la rodilla (pie caído y pérdida de flexión plantar), abolición del reflejo aquíleo, hipoestesia posterior/lateral de pierna y pie y, si se comprometen S2–S4 bilateralmente, disfunción esfinteriana y sexual.',
  },
];
