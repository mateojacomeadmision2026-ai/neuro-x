/**
 * Series reales de neurorradiología (RM y TC), guía conceptual de modalidades avanzadas
 * y ejercicios de identificación de secuencias y anatomía seccional.
 *
 * Las rutas en `file` son relativas a `public/` (usar `assetUrl(slice.file)`).
 * Las coordenadas `x` e `y` de los hitos anatómicos están expresadas en porcentaje (0–100)
 * respecto a las dimensiones originales de cada imagen `.webp`.
 */

export interface RadiologyLandmark {
  label: string;
  x: number;
  y: number;
  note: string;
}

export interface RadiologySlice {
  index: number;
  file: string;
  levelLabel: string;
  sourceUrl: string;
  landmarks: RadiologyLandmark[];
}

export type RadiologyModality = 'RM T1' | 'RM T2' | 'RM FLAIR' | 'RM DWI' | 'TC';
export type RadiologyPlane = 'Axial' | 'Sagital' | 'Coronal';

export interface RadiologySeries {
  id: string;
  name: string;
  modality: RadiologyModality;
  plane: RadiologyPlane;
  description: string;
  csfAppearance: string;
  gmAppearance: string;
  wmAppearance: string;
  clinicalUses: string[];
  orientationNote: string;
  license: string;
  author: string;
  sourceUrl: string;
  isReal: true;
  refIds: string[];
  slices: RadiologySlice[];
}

export interface ImagingModalityGuide {
  id: string;
  name: string;
  abbreviation: string;
  isConceptual: true;
  badge: string;
  physicalPrinciple: string;
  whatItShows: string;
  clinicalApplications: string[];
  limitations: string;
  refIds: string[];
}

export interface RadiologyQuizCase {
  id: string;
  title: string;
  category: 'secuencia' | 'localizacion' | 'correlacion';
  seriesId: string;
  sliceFile: string;
  prompt: string;
  highlight?: { x: number; y: number };
  options: string[];
  correctIndex: number;
  explanation: string;
  refIds: string[];
}

export const RADIOLOGY_SERIES: RadiologySeries[] = [
  {
    id: 't1-axial',
    name: 'RM Cerebral T1 Axial',
    modality: 'RM T1',
    plane: 'Axial',
    description:
      'Secuencia anatómica ponderada en T1 en plano axial, ordenada en sentido caudocraneal desde la fosa posterior hasta el vértex. Ofrece una diferenciación nítida entre corteza gris y sustancia blanca para valorar morfología, surcos y arquitectura ventricular.',
    csfAppearance: 'Hipointenso (oscuro/negro)',
    gmAppearance: 'Isointensa a ligeramente hipointensa respecto a la sustancia blanca (gris medio)',
    wmAppearance: 'Hiperintensa respecto a la sustancia gris (gris claro por el contenido lipídico de la mielina)',
    clinicalUses: [
      'Referencia anatómica de base (morfología cortical, cuerpo calloso y línea media)',
      'Detección de grasa (hiperintensa) y sangre subaguda (metahemoglobina)',
      'Evaluación de captación de contraste tras administración de gadolinio (rotura de BHE)',
    ],
    orientationNote:
      'Convención radiológica estándar: el hemisferio izquierdo del paciente se observa a la derecha de la pantalla; la región anterior (frontal) se ubica arriba.',
    license: 'CC BY-SA 4.0',
    author: '511KeV',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:MRI_Brain_T1_Axial_(5).jpg',
    isReal: true,
    refIds: ['openstax-13-2', 'nbk-537247', 'ninds-brain'],
    slices: [
      {
        index: 1,
        file: 'imaging/t1-axial-5.webp',
        levelLabel: 'Fosa posterior y puente (corte inferior)',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:MRI_Brain_T1_Axial_(5).jpg',
        landmarks: [
          {
            label: 'Globo ocular derecho',
            x: 34,
            y: 23,
            note: 'El humor vítreo es hipointenso en T1, rodeado de grasa retrobulbar hiperintensa.',
          },
          {
            label: 'Puente (protuberancia)',
            x: 50,
            y: 53,
            note: 'Relieve ventral redondeado del tronco encefálico con abundantes fibras transversales.',
          },
          {
            label: 'Cuarto ventrículo',
            x: 50,
            y: 63,
            note: 'Cavidad de LCR hipointensa situada entre la cara dorsal del puente y el cerebelo.',
          },
          {
            label: 'Hemisferio cerebeloso izquierdo',
            x: 64,
            y: 71,
            note: 'Ubicado en la fosa posterior; participa en coordinación motora, tono y equilibrio.',
          },
        ],
      },
      {
        index: 2,
        file: 'imaging/t1-axial-1.webp',
        levelLabel: 'Cuerpo de los ventrículos laterales',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:MRI_Brain_T1_Axial_(13).jpg',
        landmarks: [
          {
            label: 'Cisura interhemisférica anterior',
            x: 50,
            y: 26,
            note: 'Separa ambos lóbulos frontales y aloja la hoz del cerebro.',
          },
          {
            label: 'Corteza frontal derecha',
            x: 37,
            y: 29,
            note: 'Banda cortical periférica ligeramente más oscura que la sustancia blanca subyacente.',
          },
          {
            label: 'Corona radiada derecha',
            x: 38,
            y: 50,
            note: 'Abanico de fibras de proyección mielinizadas (señal más clara en T1) laterales al ventrículo.',
          },
          {
            label: 'Ventrículo lateral izquierdo',
            x: 55,
            y: 49,
            note: 'Cuerpo ventricular ocupado por líquido cefalorraquídeo hipointenso.',
          },
        ],
      },
      {
        index: 3,
        file: 'imaging/t1-axial-2.webp',
        levelLabel: 'Centro semioval (nivel supraventricular)',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:MRI_Brain_T1_Axial_(16).jpg',
        landmarks: [
          {
            label: 'Cisura interhemisférica',
            x: 50,
            y: 38,
            note: 'Referencia anatómica para comprobar ausencia de desplazamiento de la línea media.',
          },
          {
            label: 'Centro semioval izquierdo',
            x: 59,
            y: 50,
            note: 'Núcleo continuo de sustancia blanca hemisférica por encima del techo de los ventrículos laterales.',
          },
          {
            label: 'Lóbulo frontal derecho',
            x: 39,
            y: 32,
            note: 'Giros frontales separados por surcos estrechos con LCR hipointenso.',
          },
          {
            label: 'Lóbulo parietal izquierdo',
            x: 61,
            y: 69,
            note: 'Corteza somatosensorial y de asociación multimodal posterior al surco central.',
          },
        ],
      },
      {
        index: 4,
        file: 'imaging/t1-axial-3.webp',
        levelLabel: 'Convexidad alta frontoparietal',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:MRI_Brain_T1_Axial_(19).jpg',
        landmarks: [
          {
            label: 'Región perirolándica derecha',
            x: 42,
            y: 49,
            note: 'Área que integra los giros precentral (motor) y postcentral (somatosensorial).',
          },
          {
            label: 'Giro frontal superior izquierdo',
            x: 57,
            y: 37,
            note: 'Porción dorsal y medial del lóbulo frontal en la convexidad alta.',
          },
          {
            label: 'Cisura interhemisférica',
            x: 50,
            y: 53,
            note: 'Plano sagital medio entre ambos hemisferios en la bóveda craneal.',
          },
        ],
      },
      {
        index: 5,
        file: 'imaging/t1-axial-4.webp',
        levelLabel: 'Vértex craneal (corte superior)',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:MRI_Brain_T1_Axial_(21).jpg',
        landmarks: [
          {
            label: 'Corteza parasagital derecha',
            x: 46,
            y: 50,
            note: 'Territorio habitualmente irrigado por ramas corticales de la arteria cerebral anterior.',
          },
          {
            label: 'Línea media y seno sagital superior',
            x: 50,
            y: 42,
            note: 'Trayecto dorsal del principal colector venoso dural superficial.',
          },
          {
            label: 'Corteza parietal superior izquierda',
            x: 54,
            y: 58,
            note: 'Corte tangencial del extremo más superior del parénquima cerebral.',
          },
        ],
      },
    ],
  },
  {
    id: 't2-axial',
    name: 'RM Cerebral T2 Axial',
    modality: 'RM T2',
    plane: 'Axial',
    description:
      'Secuencia ponderada en T2 en plano axial emparejada por nivel con la serie T1, ordenada de inferior a superior. El agua libre brilla intensamente, por lo que es muy sensible a edema, desmielinización, gliosis e infartos subagudos o crónicos.',
    csfAppearance: 'Hiperintenso (blanco brillante)',
    gmAppearance: 'Ligeramente más brillante que la sustancia blanca (gris medio-claro)',
    wmAppearance: 'Más oscura que la sustancia gris (gris oscuro por menor contenido de agua libre)',
    clinicalUses: [
      'Detección de edema vasogénico y lesiones desmielinizantes',
      'Delimitación de espacios subaracnoideos, cisternas y sistema ventricular',
      'Valoración de vacíos de flujo en arterias intracraneales principales y senos venosos',
    ],
    orientationNote:
      'Convención radiológica estándar (derecha del paciente a la izquierda de la imagen). Compara cada nivel con la serie T1 axial para observar la inversión del contraste LCR/parénquima.',
    license: 'CC BY-SA 4.0',
    author: '511KeV',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:MRI_Brain_T2_Axial_(5).jpg',
    isReal: true,
    refIds: ['openstax-13-2', 'openstax-13-3', 'nbk-499849'],
    slices: [
      {
        index: 1,
        file: 'imaging/t2-axial-5.webp',
        levelLabel: 'Fosa posterior y puente (corte inferior)',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:MRI_Brain_T2_Axial_(5).jpg',
        landmarks: [
          {
            label: 'Globo ocular derecho',
            x: 34,
            y: 23,
            note: 'El humor vítreo aparece intensamente hiperintenso por su alto contenido acuoso.',
          },
          {
            label: 'Cisterna prepontina',
            x: 50,
            y: 46,
            note: 'Espacio subaracnoideo brillante anterior al puente por donde discurre la arteria basilar.',
          },
          {
            label: 'Puente (protuberancia)',
            x: 50,
            y: 53,
            note: 'Parénquima pontino de señal intermedia delimitado por LCR hiperintenso.',
          },
          {
            label: 'Cuarto ventrículo',
            x: 50,
            y: 63,
            note: 'LCR brillante en la línea media dorsal al puente.',
          },
          {
            label: 'Hemisferio cerebeloso izquierdo',
            x: 64,
            y: 71,
            note: 'Las folias cerebelosas destacan por el contraste con el LCR de sus fisuras.',
          },
        ],
      },
      {
        index: 2,
        file: 'imaging/t2-axial-1.webp',
        levelLabel: 'Cuerpo de los ventrículos laterales',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:MRI_Brain_T2_Axial_(13).jpg',
        landmarks: [
          {
            label: 'Ventrículo lateral izquierdo',
            x: 54,
            y: 49,
            note: 'LCR intensamente brillante que permite medir amplitud ventricular con facilidad.',
          },
          {
            label: 'Corona radiada derecha',
            x: 39,
            y: 50,
            note: 'Sustancia blanca relativamente hipointensa respecto a la banda cortical periférica.',
          },
          {
            label: 'Surcos corticales derechos',
            x: 30,
            y: 46,
            note: 'Trazos lineales hiperintensos correspondientes a LCR en el espacio subaracnoideo.',
          },
          {
            label: 'Cisura interhemisférica anterior',
            x: 50,
            y: 26,
            note: 'Línea media nítida con LCR entre ambos lóbulos frontales.',
          },
        ],
      },
      {
        index: 3,
        file: 'imaging/t2-axial-2.webp',
        levelLabel: 'Centro semioval (nivel supraventricular)',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:MRI_Brain_T2_Axial_(16).jpg',
        landmarks: [
          {
            label: 'Centro semioval izquierdo',
            x: 59,
            y: 50,
            note: 'Sustancia blanca profunda de señal oscura homogénea en ausencia de leucoaraiosis.',
          },
          {
            label: 'Surcos frontoparietales',
            x: 68,
            y: 44,
            note: 'El LCR brillante dibuja el patrón de circunvoluciones y surcos.',
          },
          {
            label: 'Cisura interhemisférica',
            x: 50,
            y: 38,
            note: 'Plano de separación medial entre ambos hemisferios cerebrales.',
          },
        ],
      },
      {
        index: 4,
        file: 'imaging/t2-axial-3.webp',
        levelLabel: 'Convexidad alta frontoparietal',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:MRI_Brain_T2_Axial_(19).jpg',
        landmarks: [
          {
            label: 'Región perirolándica derecha',
            x: 42,
            y: 49,
            note: 'Permite localizar la corteza motora y somatosensorial primaria de la convexidad.',
          },
          {
            label: 'Surcos de la convexidad izquierda',
            x: 59,
            y: 46,
            note: 'Espacios subaracnoideos prominentemente hiperintensos en T2.',
          },
          {
            label: 'Lóbulo parietal superior izquierdo',
            x: 58,
            y: 65,
            note: 'Sustancia gris cortical y sustancia blanca subcortical de la región parietal alta.',
          },
        ],
      },
      {
        index: 5,
        file: 'imaging/t2-axial-4.webp',
        levelLabel: 'Vértex craneal (corte superior)',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:MRI_Brain_T2_Axial_(21).jpg',
        landmarks: [
          {
            label: 'Corteza parasagital derecha',
            x: 46,
            y: 50,
            note: 'Zona cortical superior contigua a la tabla interna del cráneo.',
          },
          {
            label: 'Surcos del vértex',
            x: 54,
            y: 53,
            note: 'Fina señal hiperintensa de LCR en el borde cortical superior.',
          },
        ],
      },
    ],
  },
  {
    id: 'flair-axial',
    name: 'RM Cerebral FLAIR Axial',
    modality: 'RM FLAIR',
    plane: 'Axial',
    description:
      'Fluid-Attenuated Inversion Recovery (FLAIR): secuencia ponderada en T2 con un pulso de inversión que suprime selectivamente la señal del LCR libre. Al oscurecer los ventrículos y surcos, resalta las lesiones hiperintensas periventriculares y corticales.',
    csfAppearance: 'Hipointenso (suprimido, oscuro)',
    gmAppearance: 'Ligeramente más brillante que la sustancia blanca (gris medio-claro, similar a T2)',
    wmAppearance: 'Más oscura que la sustancia gris (gris oscuro, clave para distinguirla de T1)',
    clinicalUses: [
      'Detección de placas de esclerosis múltiple periventriculares y yuxtacorticales',
      'Evaluación de edema cortical, gliosis, infartos subagudos y leucoaraiosis',
      'Identificación de ocupación del espacio subaracnoideo (p. ej., exudado o hemorragia)',
    ],
    orientationNote:
      'Serie ordenada en sentido caudocraneal (1 a 5). Clave práctica: en FLAIR el LCR es oscuro como en T1, pero la sustancia blanca es más oscura que la corteza como en T2.',
    license: 'CC BY-SA 4.0',
    author: '511KeV',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Mri_Brain_Flair_Axial_(5).jpg',
    isReal: true,
    refIds: ['nbk-499849', 'nbk-499997', 'nbk-537247'],
    slices: [
      {
        index: 1,
        file: 'imaging/flair-axial-1.webp',
        levelLabel: 'Fosa posterior y puente',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Mri_Brain_Flair_Axial_(5).jpg',
        landmarks: [
          {
            label: 'Globo ocular derecho',
            x: 34,
            y: 23,
            note: 'El líquido intraocular también se atenúa respecto al T2 convencional.',
          },
          {
            label: 'Puente (protuberancia)',
            x: 50,
            y: 53,
            note: 'Estructura central de la fosa posterior; señal homogénea en condiciones normales.',
          },
          {
            label: 'Cuarto ventrículo',
            x: 50,
            y: 63,
            note: 'LCR suprimido (oscuro) gracias al tiempo de inversión de la secuencia FLAIR.',
          },
          {
            label: 'Hemisferio cerebeloso izquierdo',
            x: 64,
            y: 71,
            note: 'Corteza y sustancia blanca cerebelosas separadas de la cisterna magna atenuada.',
          },
        ],
      },
      {
        index: 2,
        file: 'imaging/flair-axial-2.webp',
        levelLabel: 'Mesencéfalo y polos temporales',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Mri_Brain_Flair_Axial_(8).jpg',
        landmarks: [
          {
            label: 'Mesencéfalo',
            x: 50,
            y: 54,
            note: 'Porción rostral del tronco encefálico rodeada por cisternas basales oscuras.',
          },
          {
            label: 'Lóbulo temporal izquierdo',
            x: 67,
            y: 52,
            note: 'Incluye corteza temporal lateral y región mesial (hipocampo/amígdala).',
          },
          {
            label: 'Vermis cerebeloso superior',
            x: 50,
            y: 72,
            note: 'Región medial del cerebelo implicada en postura y equilibrio axial.',
          },
          {
            label: 'Lóbulo frontal basal derecho',
            x: 42,
            y: 35,
            note: 'Región orbitofrontal superior al techo de la órbita.',
          },
        ],
      },
      {
        index: 3,
        file: 'imaging/flair-axial-3.webp',
        levelLabel: 'Ganglios basales y tálamos',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Mri_Brain_Flair_Axial_(11).jpg',
        landmarks: [
          {
            label: 'Asta frontal derecha',
            x: 46,
            y: 39,
            note: 'Cavidad ventricular atenuada; facilita ver lesiones periventriculares adyacentes.',
          },
          {
            label: 'Cabeza del núcleo caudado',
            x: 42,
            y: 42,
            note: 'Núcleo gris profundo que forma la pared lateral del asta frontal.',
          },
          {
            label: 'Núcleo lenticular derecho',
            x: 38,
            y: 50,
            note: 'Integrado por putamen (lateral) y globo pálido (medial).',
          },
          {
            label: 'Cápsula interna derecha',
            x: 42,
            y: 52,
            note: 'Haz compacto de sustancia blanca en forma de V con fibras motoras y sensitivas.',
          },
          {
            label: 'Tálamo izquierdo',
            x: 55,
            y: 58,
            note: 'Principal estación de relevo diencefálico flanqueando el tercer ventrículo.',
          },
          {
            label: 'Cisura de Silvio izquierda',
            x: 71,
            y: 49,
            note: 'Separa el lóbulo frontal/parietal del temporal; alberga la ínsula y ramas M2.',
          },
          {
            label: 'Atrio/asta occipital izquierda',
            x: 59,
            y: 70,
            note: 'Prolongación posterior del ventrículo lateral con LCR suprimido.',
          },
        ],
      },
      {
        index: 4,
        file: 'imaging/flair-axial-4.webp',
        levelLabel: 'Nivel supraventricular bajo y corona radiada',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Mri_Brain_Flair_Axial_(14).jpg',
        landmarks: [
          {
            label: 'Corteza frontal derecha',
            x: 38,
            y: 28,
            note: 'Más clara que la sustancia blanca subyacente, confirmando contraste ponderado en T2.',
          },
          {
            label: 'Corona radiada izquierda',
            x: 61,
            y: 50,
            note: 'Sustancia blanca profunda de señal homogénea donde suelen buscarse microangiopatía o placas.',
          },
          {
            label: 'Techo ventricular derecho',
            x: 45,
            y: 54,
            note: 'Borde superior del cuerpo del ventrículo lateral.',
          },
          {
            label: 'Corteza parietal izquierda',
            x: 63,
            y: 72,
            note: 'Parénquima cortical posterior delimitado por surcos oscuros.',
          },
        ],
      },
      {
        index: 5,
        file: 'imaging/flair-axial-5.webp',
        levelLabel: 'Centro semioval y convexidad alta',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:Mri_Brain_Flair_Axial_(17).jpg',
        landmarks: [
          {
            label: 'Cisura interhemisférica',
            x: 50,
            y: 38,
            note: 'Surco longitudinal superior libre de señal anómala.',
          },
          {
            label: 'Centro semioval izquierdo',
            x: 60,
            y: 50,
            note: 'Amplia región de sustancia blanca subcortical.',
          },
          {
            label: 'Región frontoparietal derecha',
            x: 39,
            y: 47,
            note: 'Nítida demarcación entre banda cortical y fibras en U subcorticales.',
          },
        ],
      },
    ],
  },
  {
    id: 'dwi-axial',
    name: 'RM Cerebral DWI Axial',
    modality: 'RM DWI',
    plane: 'Axial',
    description:
      'Imagen ponderada por difusión (Diffusion-Weighted Imaging, DWI) en plano axial, ordenada caudocranealmente. Mide el movimiento browniano de las moléculas de agua y constituye la secuencia más sensible para detectar edema citotóxico en el infarto isquémico agudo (siempre debe confirmarse en el mapa ADC).',
    csfAppearance: 'Hipointenso (oscuro; las moléculas de agua difunden libremente)',
    gmAppearance: 'Isointensa a ligeramente hiperintensa (resolución espacial menor que T1/T2)',
    wmAppearance: 'Isointensa homogénea (leve anisotropía según orientación de tractos)',
    clinicalUses: [
      'Detección hiperaguda y aguda de ACV isquémico (restricción de la difusión)',
      'Diferenciación entre absceso cerebral (pus restringido) y tumor quístico/necrótico',
      'Evaluación de tumores de alta celularidad y quiste epidermoide',
    ],
    orientationNote:
      'Una señal brillante en DWI puede deberse a restricción verdadera o a efecto «T2 shine-through»; en práctica clínica se interpreta junto con el mapa ADC (hipointenso en restricción real).',
    license: 'CC BY-SA 4.0',
    author: '511KeV',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:MRI_Brain_DWI_Axial_(5).jpg',
    isReal: true,
    refIds: ['nbk-499997', 'nbk-556132', 'nbk-537247'],
    slices: [
      {
        index: 1,
        file: 'imaging/dwi-axial-1.webp',
        levelLabel: 'Fosa posterior y puente',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:MRI_Brain_DWI_Axial_(5).jpg',
        landmarks: [
          {
            label: 'Puente (protuberancia)',
            x: 50,
            y: 52,
            note: 'Parénquima pontino sin áreas focales de restricción.',
          },
          {
            label: 'Cuarto ventrículo',
            x: 50,
            y: 61,
            note: 'Oscuro por libre difusión del líquido cefalorraquídeo.',
          },
          {
            label: 'Hemisferio cerebeloso izquierdo',
            x: 63,
            y: 66,
            note: 'Señal simétrica; cerca de la base craneal son frecuentes artefactos de susceptibilidad.',
          },
        ],
      },
      {
        index: 2,
        file: 'imaging/dwi-axial-2.webp',
        levelLabel: 'Mesencéfalo y lóbulos temporales',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:MRI_Brain_DWI_Axial_(8).jpg',
        landmarks: [
          {
            label: 'Mesencéfalo',
            x: 50,
            y: 52,
            note: 'Región central del tronco superior; rodeada por cisternas oscuras.',
          },
          {
            label: 'Lóbulo temporal izquierdo',
            x: 65,
            y: 52,
            note: 'Señal parenquimatosa simétrica respecto al lado contralateral.',
          },
          {
            label: 'Vermis cerebeloso',
            x: 50,
            y: 68,
            note: 'Porción medial cerebelosa posterior al mesencéfalo.',
          },
        ],
      },
      {
        index: 3,
        file: 'imaging/dwi-axial-3.webp',
        levelLabel: 'Ganglios basales y tálamos',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:MRI_Brain_DWI_Axial_(11).jpg',
        landmarks: [
          {
            label: 'Asta frontal derecha',
            x: 46,
            y: 40,
            note: 'LCR hipointenso por difusión libre del agua.',
          },
          {
            label: 'Ganglios basales derechos',
            x: 38,
            y: 50,
            note: 'Territorio frecuente de infartos lacunares o lenticuloestriados.',
          },
          {
            label: 'Tálamo izquierdo',
            x: 55,
            y: 58,
            note: 'Núcleo diencefálico con señal simétrica y sin restricción focal.',
          },
          {
            label: 'Región perisilviana izquierda',
            x: 70,
            y: 50,
            note: 'Área irrigada por la arteria cerebral media; se compara siempre con el lado opuesto.',
          },
        ],
      },
      {
        index: 4,
        file: 'imaging/dwi-axial-4.webp',
        levelLabel: 'Corona radiada (nivel supraventricular bajo)',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:MRI_Brain_DWI_Axial_(14).jpg',
        landmarks: [
          {
            label: 'Corona radiada derecha',
            x: 39,
            y: 50,
            note: 'Sustancia blanca profunda de señal uniforme.',
          },
          {
            label: 'Corteza frontal derecha',
            x: 40,
            y: 28,
            note: 'Banda cortical ligeramente más brillante de forma fisiológica y simétrica.',
          },
          {
            label: 'Corteza parietal izquierda',
            x: 63,
            y: 70,
            note: 'La asimetría focal intensa sugiere patología aguda.',
          },
        ],
      },
      {
        index: 5,
        file: 'imaging/dwi-axial-5.webp',
        levelLabel: 'Centro semioval (convexidad alta)',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:MRI_Brain_DWI_Axial_(17).jpg',
        landmarks: [
          {
            label: 'Centro semioval izquierdo',
            x: 59,
            y: 50,
            note: 'Sustancia blanca hemisférica superior sin focos hiperintensos asimétricos.',
          },
          {
            label: 'Cisura interhemisférica',
            x: 50,
            y: 40,
            note: 'Línea media que divide ambos hemisferios para comparación bilateral.',
          },
          {
            label: 'Lóbulo parietal superior izquierdo',
            x: 59,
            y: 68,
            note: 'Región cortical dorsal sin artefacto significativo.',
          },
        ],
      },
    ],
  },
  {
    id: 't1-sag',
    name: 'RM Cerebral T1 Sagital',
    modality: 'RM T1',
    plane: 'Sagital',
    description:
      'Serie ponderada en T1 en plano sagital que recorre el encéfalo lateralmente atravesando el plano paramediano cercano a la línea media. Es indispensable para evaluar cuerpo calloso, relaciones anteroposteriores de los lóbulos, tronco encefálico, cerebelo y órbita.',
    csfAppearance: 'Hipointenso (oscuro/negro)',
    gmAppearance: 'Gris medio, ligeramente más oscura que la sustancia blanca',
    wmAppearance: 'Gris claro (p. ej., cuerpo calloso y centro semioval)',
    clinicalUses: [
      'Evaluación morfológica del cuerpo calloso, fórnix y giro del cíngulo',
      'Valoración de la unión craneocervical, amígdalas cerebelosas y tronco encefálico',
      'Estudio de la región selar/hipofisaria y relaciones de la fosa posterior',
    ],
    orientationNote:
      'En todos los cortes la región anterior (rostro/órbita) se orienta hacia la izquierda y la posterior (lóbulo occipital/cerebelo) hacia la derecha.',
    license: 'CC BY-SA 4.0',
    author: '511KeV',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:MRI_Brain_T1_Sag_(5).jpg',
    isReal: true,
    refIds: ['openstax-13-2', 'nbk-537247', 'ninds-brain'],
    slices: [
      {
        index: 1,
        file: 'imaging/t1-sag-5.webp',
        levelLabel: 'Corte parasagital lateral (lado inicial)',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:MRI_Brain_T1_Sag_(5).jpg',
        landmarks: [
          {
            label: 'Lóbulo frontal',
            x: 38,
            y: 36,
            note: 'Porción anterior de la convexidad cerebral, superior a la órbita.',
          },
          {
            label: 'Región perisilviana',
            x: 50,
            y: 48,
            note: 'Zona del surco lateral que delimita los lóbulos frontal/parietal y temporal.',
          },
          {
            label: 'Lóbulo temporal',
            x: 49,
            y: 59,
            note: 'Situado en la fosa craneal media, inferior a la cisura de Silvio.',
          },
          {
            label: 'Hemisferio cerebeloso',
            x: 64,
            y: 72,
            note: 'Debajo de la tienda del cerebelo en la fosa posterior.',
          },
        ],
      },
      {
        index: 2,
        file: 'imaging/t1-sag-1.webp',
        levelLabel: 'Corte paramediano (cercano a línea media)',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:MRI_Brain_T1_Sag_(13).jpg',
        landmarks: [
          {
            label: 'Cuerpo calloso',
            x: 48,
            y: 37,
            note: 'Principal comisura interhemisférica; arco de sustancia blanca claro en T1.',
          },
          {
            label: 'Giro del cíngulo',
            x: 48,
            y: 30,
            note: 'Circunvolución límbica paralela inmediatamente superior al cuerpo calloso.',
          },
          {
            label: 'Lóbulo frontal medial',
            x: 30,
            y: 34,
            note: 'Incluye giro frontal superior medial y áreas motoras suplementarias.',
          },
          {
            label: 'Lóbulo parietal (precúneo)',
            x: 66,
            y: 36,
            note: 'Corteza parietal medial implicada en integración visuoespacial y red por defecto.',
          },
          {
            label: 'Lóbulo occipital',
            x: 78,
            y: 52,
            note: 'Alberga la corteza visual primaria alrededor del surco calcarino.',
          },
          {
            label: 'Tronco encefálico (región pontina)',
            x: 50,
            y: 60,
            note: 'Anterior al cerebelo y posterior al clivus.',
          },
          {
            label: 'Cerebelo',
            x: 66,
            y: 68,
            note: 'Estructura infratentorial con patrón foliado característico.',
          },
        ],
      },
      {
        index: 3,
        file: 'imaging/t1-sag-2.webp',
        levelLabel: 'Corte parasagital medio (plano orbitario)',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:MRI_Brain_T1_Sag_(16).jpg',
        landmarks: [
          {
            label: 'Órbita y grasa retrobulbar',
            x: 26,
            y: 57,
            note: 'La grasa orbitaria es intensamente hiperintensa en T1.',
          },
          {
            label: 'Lóbulo frontal',
            x: 34,
            y: 36,
            note: 'Reposa sobre el techo orbitario en la fosa craneal anterior.',
          },
          {
            label: 'Sustancia blanca profunda',
            x: 52,
            y: 47,
            note: 'Región paraventricular y cápsulo-ganglionar de señal clara en T1.',
          },
          {
            label: 'Lóbulo temporal',
            x: 53,
            y: 62,
            note: 'Recorre la fosa craneal media en dirección anteroposterior.',
          },
          {
            label: 'Hemisferio cerebeloso',
            x: 66,
            y: 72,
            note: 'Porción infratentorial debajo del lóbulo occipital.',
          },
        ],
      },
      {
        index: 4,
        file: 'imaging/t1-sag-3.webp',
        levelLabel: 'Corte parasagital lateral (opérculos)',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:MRI_Brain_T1_Sag_(19).jpg',
        landmarks: [
          {
            label: 'Opérculo frontal',
            x: 41,
            y: 40,
            note: 'Cubre parcialmente la ínsula en la convexidad lateral.',
          },
          {
            label: 'Cisura de Silvio',
            x: 55,
            y: 50,
            note: 'Separa los opérculos frontoparietales del giro temporal superior.',
          },
          {
            label: 'Lóbulo parietal inferior',
            x: 67,
            y: 42,
            note: 'Giros supramarginal y angular en la región posterior perisilviana.',
          },
        ],
      },
      {
        index: 5,
        file: 'imaging/t1-sag-4.webp',
        levelLabel: 'Corte parasagital extremo (convexidad tangencial)',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:MRI_Brain_T1_Sag_(21).jpg',
        landmarks: [
          {
            label: 'Corteza de la convexidad lateral',
            x: 50,
            y: 46,
            note: 'Sección tangencial de los giros más laterales del hemisferio.',
          },
          {
            label: 'Región frontoparietal lateral',
            x: 45,
            y: 37,
            note: 'Rodeada por el hueso temporal/parietal y partes blandas epicraneales.',
          },
        ],
      },
    ],
  },
  {
    id: 't2-cor',
    name: 'RM Cerebral T2 Coronal',
    modality: 'RM T2',
    plane: 'Coronal',
    description:
      'Serie ponderada en T2 en plano coronal ordenada en sentido anteroposterior. Es el plano de elección para comparar la simetría de los hipocampos, valorar el cuerpo calloso en corte transversal, estudiar el tentorio y seguir el descenso del tronco encefálico.',
    csfAppearance: 'Hiperintenso (blanco brillante)',
    gmAppearance: 'Gris medio-claro (más brillante que la sustancia blanca)',
    wmAppearance: 'Gris oscuro (menor proporción de agua libre)',
    clinicalUses: [
      'Evaluación bilateral del hipocampo y lóbulo temporal mesial (epilepsia, deterioro cognitivo)',
      'Medición del ángulo calloso en la sospecha de hidrocefalia normotensiva',
      'Delimitación de estructuras cercanas a la base del cráneo, quiasma y tentorio',
    ],
    orientationNote:
      'Convención radiológica estándar: el lado izquierdo del paciente aparece a la derecha de la pantalla; la región superior (vértex) está arriba.',
    license: 'CC BY-SA 4.0',
    author: '511KeV',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:MRI_Brain_T2_Cor_(5).jpg',
    isReal: true,
    refIds: ['openstax-13-2', 'nbk-499922', 'nbk-560875'],
    slices: [
      {
        index: 1,
        file: 'imaging/t2-cor-1.webp',
        levelLabel: 'Lóbulos frontales anteriores y órbitas',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:MRI_Brain_T2_Cor_(5).jpg',
        landmarks: [
          {
            label: 'Cisura interhemisférica',
            x: 50,
            y: 34,
            note: 'Divide simétricamente ambos lóbulos frontales anteriores.',
          },
          {
            label: 'Lóbulo frontal izquierdo',
            x: 62,
            y: 38,
            note: 'Corteza prefrontal rodeada de surcos con LCR hiperintenso.',
          },
          {
            label: 'Órbita derecha',
            x: 34,
            y: 57,
            note: 'Cavidad orbitaria inmediatamente inferior a la corteza orbitofrontal.',
          },
          {
            label: 'Senos etmoidales y fosa nasal',
            x: 50,
            y: 62,
            note: 'El aire intracavitario produce ausencia de señal (negro).',
          },
        ],
      },
      {
        index: 2,
        file: 'imaging/t2-cor-2.webp',
        levelLabel: 'Astas frontales y polos temporales',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:MRI_Brain_T2_Cor_(8).jpg',
        landmarks: [
          {
            label: 'Cuerpo calloso (porción anterior)',
            x: 50,
            y: 39,
            note: 'Banda comisural oscura que cruza la línea media sobre los ventrículos.',
          },
          {
            label: 'Asta frontal derecha',
            x: 45,
            y: 43,
            note: 'LCR brillante flanqueado lateralmente por la cabeza del núcleo caudado.',
          },
          {
            label: 'Polo temporal izquierdo',
            x: 66,
            y: 57,
            note: 'Extremo anterior del lóbulo temporal en la fosa craneal media.',
          },
          {
            label: 'Seno esfenoidal',
            x: 50,
            y: 62,
            note: 'Cavidad neumática central (negra) bajo la silla turca.',
          },
        ],
      },
      {
        index: 3,
        file: 'imaging/t2-cor-3.webp',
        levelLabel: 'Hipocampos, tálamos anteriores y tronco',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:MRI_Brain_T2_Cor_(11).jpg',
        landmarks: [
          {
            label: 'Cuerpo calloso',
            x: 50,
            y: 37,
            note: 'Su techo forma la referencia del ángulo calloso en este plano.',
          },
          {
            label: 'Cuerpo del ventrículo lateral derecho',
            x: 47,
            y: 41,
            note: 'Cavidad llena de LCR brillante; el septo pelúcido separa ambos lados.',
          },
          {
            label: 'Cisura de Silvio izquierda',
            x: 74,
            y: 50,
            note: 'Hendidura lateral con LCR hiperintenso por encima del lóbulo temporal.',
          },
          {
            label: 'Hipocampo izquierdo',
            x: 60,
            y: 58,
            note: 'Ubicado en el lóbulo temporal mesial; el plano coronal es óptimo para evaluar su volumen.',
          },
          {
            label: 'Puente / tronco encefálico',
            x: 50,
            y: 72,
            note: 'Eje vertical que conecta diencéfalo, puente y bulbo raquídeo.',
          },
        ],
      },
      {
        index: 4,
        file: 'imaging/t2-cor-4.webp',
        levelLabel: 'Tálamos posteriores, tentorio y cerebelo',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:MRI_Brain_T2_Cor_(14).jpg',
        landmarks: [
          {
            label: 'Ventrículo lateral derecho',
            x: 46,
            y: 45,
            note: 'Porción posterior del cuerpo ventricular con LCR brillante.',
          },
          {
            label: 'Tálamo izquierdo',
            x: 56,
            y: 52,
            note: 'Núcleo gris ovoideo profundo junto al tercer ventrículo.',
          },
          {
            label: 'Tienda del cerebelo (derecha)',
            x: 36,
            y: 67,
            note: 'Repliegue dural inclinado que separa compartimentos supratentorial e infratentorial.',
          },
          {
            label: 'Hemisferio cerebeloso izquierdo',
            x: 64,
            y: 77,
            note: 'Situado por debajo del tentorio, lateral al puente.',
          },
        ],
      },
      {
        index: 5,
        file: 'imaging/t2-cor-5.webp',
        levelLabel: 'Región parietooccipital y cerebelo posterior',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:MRI_Brain_T2_Cor_(17).jpg',
        landmarks: [
          {
            label: 'Lóbulo parietal superior derecho',
            x: 38,
            y: 34,
            note: 'Corteza de asociación somatosensorial y espacial posterior.',
          },
          {
            label: 'Asta occipital derecha',
            x: 43,
            y: 55,
            note: 'Prolongación posterior del ventrículo lateral.',
          },
          {
            label: 'Lóbulo occipital izquierdo',
            x: 64,
            y: 52,
            note: 'Situado inmediatamente por encima de la tienda del cerebelo.',
          },
          {
            label: 'Hemisferio cerebeloso izquierdo',
            x: 61,
            y: 74,
            note: 'Porción posterior de la fosa posterior con patrón foliado.',
          },
        ],
      },
    ],
  },
  {
    id: 'ct-axial',
    name: 'TC Cerebral Sin Contraste Axial',
    modality: 'TC',
    plane: 'Axial',
    description:
      'Tomografía computarizada craneal simple en plano axial (ordenada caudocranealmente) con su localizador sagital de referencia integrado a la derecha de cada lámina. Por su rapidez y alta sensibilidad a sangre aguda y hueso, es la prueba de primera línea en urgencias neurológicas.',
    csfAppearance: 'Hipodenso (oscuro; aproximadamente 0–15 UH)',
    gmAppearance: 'Ligeramente más densa que la sustancia blanca (~35–40 UH)',
    wmAppearance: 'Ligeramente más oscura que la corteza (~25–30 UH); hueso intensamente hiperdenso (blanco)',
    clinicalUses: [
      'Descarte inmediato de hemorragia intracraneal antes de reperfusión en ACV agudo',
      'Evaluación urgente de TCE: fracturas craneales, hematoma epidural y subdural',
      'Detección rápida de hidrocefalia aguda, efecto de masa y herniación',
    ],
    orientationNote:
      'Cada archivo muestra el corte axial en la mitad izquierda y una referencia sagital (localizador) en la mitad derecha. Los marcadores se ubican sobre el corte axial izquierdo.',
    license: 'CC0',
    author: 'Mikael Häggström, M.D.',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:CT_of_a_normal_brain,_axial_32.png',
    isReal: true,
    refIds: ['nbk-557861', 'nbk-559173', 'nbk-499997'],
    slices: [
      {
        index: 1,
        file: 'imaging/ct-axial-5.webp',
        levelLabel: 'Base de cráneo y fosa posterior',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:CT_of_a_normal_brain,_axial_32.png',
        landmarks: [
          {
            label: 'Cavidades neumáticas sinusales',
            x: 26,
            y: 35,
            note: 'El aire en los senos paranasales es marcadamente hipodenso (negro, ~−1000 UH).',
          },
          {
            label: 'Peñasco temporal derecho',
            x: 15,
            y: 56,
            note: 'Hueso cortical denso intensamente hiperdenso (blanco); frecuente fuente de artefacto en fosa posterior.',
          },
          {
            label: 'Puente (protuberancia)',
            x: 26,
            y: 54,
            note: 'Porción central del tronco encefálico anterior al cuarto ventrículo.',
          },
          {
            label: 'Hemisferio cerebeloso izquierdo',
            x: 34,
            y: 68,
            note: 'Parénquima infratentorial sin signos de hemorragia ni edema.',
          },
        ],
      },
      {
        index: 2,
        file: 'imaging/ct-axial-4.webp',
        levelLabel: 'Órbitas, mesencéfalo y polos temporales',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:CT_of_a_normal_brain,_axial_26.png',
        landmarks: [
          {
            label: 'Globo ocular derecho',
            x: 18,
            y: 22,
            note: 'Contenido líquido hipodenso delimitado por paredes orbitarias óseas blancas.',
          },
          {
            label: 'Mesencéfalo y cisternas basales',
            x: 27,
            y: 54,
            note: 'La permeabilidad de las cisternas basales es esencial para descartar herniación en TCE.',
          },
          {
            label: 'Lóbulo temporal izquierdo',
            x: 37,
            y: 52,
            note: 'Parénquima temporal en la fosa craneal media.',
          },
          {
            label: 'Cerebelo (vermis)',
            x: 27,
            y: 74,
            note: 'Región posterior infratentorial de densidad homogénea.',
          },
        ],
      },
      {
        index: 3,
        file: 'imaging/ct-axial-3.webp',
        levelLabel: 'Ganglios basales y tálamos',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:CT_of_a_normal_brain,_axial_20.png',
        landmarks: [
          {
            label: 'Tabla ósea craneal',
            x: 12,
            y: 48,
            note: 'Bóveda hiperdensa (blanca); en TC se evalúa continuidad ósea y espacios extraaxiales.',
          },
          {
            label: 'Asta frontal derecha',
            x: 25,
            y: 43,
            note: 'Cavidad ventricular hipodensa simétrica.',
          },
          {
            label: 'Núcleo lenticular derecho',
            x: 19,
            y: 50,
            note: 'Su borramiento precoz constituye un signo temprano de isquemia en territorio de ACM.',
          },
          {
            label: 'Tálamo izquierdo',
            x: 30,
            y: 55,
            note: 'Estructura gris profunda medial a la cápsula interna.',
          },
          {
            label: 'Atrio/asta occipital izquierda',
            x: 34,
            y: 70,
            note: 'Puede contener calcificaciones fisiológicas hiperdensas en el plexo coroideo.',
          },
        ],
      },
      {
        index: 4,
        file: 'imaging/ct-axial-2.webp',
        levelLabel: 'Corona radiada (nivel ventricular superior)',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:CT_of_a_normal_brain,_axial_14.png',
        landmarks: [
          {
            label: 'Hoz del cerebro anterior',
            x: 27,
            y: 26,
            note: 'Referencia de línea media entre ambos lóbulos frontales.',
          },
          {
            label: 'Corona radiada derecha',
            x: 21,
            y: 52,
            note: 'Sustancia blanca ligeramente más hipodensa que la corteza periférica.',
          },
          {
            label: 'Corteza frontal izquierda',
            x: 33,
            y: 30,
            note: 'Diferenciación corticomedular conservada (signo de integridad parenquimatosa).',
          },
          {
            label: 'Corteza parietal izquierda',
            x: 35,
            y: 70,
            note: 'Surcos visibles y simétricos respecto al hemisferio contralateral.',
          },
        ],
      },
      {
        index: 5,
        file: 'imaging/ct-axial-1.webp',
        levelLabel: 'Centro semioval y convexidad alta',
        sourceUrl: 'https://commons.wikimedia.org/wiki/File:CT_of_a_normal_brain,_axial_8.png',
        landmarks: [
          {
            label: 'Cisura interhemisférica',
            x: 28,
            y: 42,
            note: 'Línea media centrada en la bóveda superior.',
          },
          {
            label: 'Centro semioval izquierdo',
            x: 33,
            y: 52,
            note: 'Sustancia blanca superior de densidad uniforme.',
          },
          {
            label: 'Tabla ósea craneal',
            x: 13,
            y: 54,
            note: 'Aparece más gruesa por corte tangencial cerca del vértex.',
          },
        ],
      },
    ],
  },
];

export const IMAGING_MODALITIES_GUIDE: ImagingModalityGuide[] = [
  {
    id: 'adc',
    name: 'Mapa de Coeficiente de Difusión Aparente',
    abbreviation: 'ADC',
    isConceptual: true,
    badge: 'Referencia conceptual (sin serie integrada)',
    physicalPrinciple:
      'Mapa paramétrico calculado a partir de adquisiciones DWI con al menos dos valores de b (habitualmente b=0 y b=1000 s/mm²), expresado en mm²/s para eliminar la contribución de la señal T2 basal.',
    whatItShows:
      'Cuantifica la magnitud real de la difusión del agua: las regiones con restricción verdadera aparecen hipointensas (oscuras), mientras que el efecto «T2 shine-through» permanece iso o hiperintenso.',
    clinicalApplications: [
      'Confirmar restricción verdadera de la difusión en ACV isquémico agudo (DWI brillante + ADC oscuro)',
      'Estimar de manera aproximada la antigüedad del infarto (el ADC tiende a seudonormalizarse alrededor de 7–10 días)',
      'Distinguir edema citotóxico de edema vasogénico',
    ],
    limitations:
      'Depende de la calidad de la DWI subyacente; sensible a artefactos de movimiento y de susceptibilidad magnética cerca de la base del cráneo.',
    refIds: ['nbk-499997', 'nbk-556132'],
  },
  {
    id: 'angiografia',
    name: 'Angiografía Cerebral (Angio-TC, Angio-RM y DSA)',
    abbreviation: 'ATC / ARM / DSA',
    isConceptual: true,
    badge: 'Referencia conceptual (sin serie integrada)',
    physicalPrinciple:
      'Visualiza la luz arterial y venosa intracraneal mediante contraste yodado (Angio-TC), técnicas sensibles al flujo o gadolinio (Angio-RM) o cateterismo selectivo con sustracción digital (DSA).',
    whatItShows:
      'Trayecto del polígono de Willis, arterias cerebrales, circulación colateral, estenosis, oclusiones de gran vaso, aneurismas, malformaciones arteriovenosas y trombosis de senos venosos.',
    clinicalApplications: [
      'Identificar oclusión de gran vaso candidata a trombectomía mecánica en ACV agudo',
      'Descartar aneurisma roto en hemorragia subaracnoidea',
      'Estudiar estenosis carotídea e intracraneal y malformaciones vasculares',
    ],
    limitations:
      'La Angio-TC y la DSA emplean radiación ionizante y contraste yodado; la DSA es el estándar de referencia pero es un procedimiento invasivo. La Angio-RM TOF puede sobreestimar estenosis por turbulencia.',
    refIds: ['nbk-534861', 'nbk-499997', 'nbk-559173'],
  },
  {
    id: 'pet',
    name: 'Tomografía por Emisión de Positrones',
    abbreviation: 'PET',
    isConceptual: true,
    badge: 'Referencia conceptual (sin serie integrada)',
    physicalPrinciple:
      'Detecta pares de fotones gamma emitidos por aniquilación de positrones procedentes de radiofármacos trazadores administrados por vía intravenosa (p. ej., ¹⁸F-FDG para metabolismo glucídico).',
    whatItShows:
      'Distribución regional del metabolismo energético, densidad de receptores específicos o acumulación de proteínas según el trazador seleccionado (no solo anatomía estructural).',
    clinicalApplications: [
      'Apoyo en la evaluación diferencial de trastornos neurocognitivos y demencias',
      'Localización prequirúrgica de focos epileptógenos (hipometabolismo interictal)',
      'Diferenciación entre radionecrosis y recurrencia tumoral',
    ],
    limitations:
      'Menor resolución espacial que la RM, exposición a radiación ionizante, costo elevado y dependencia de un ciclotrón o logística de radiofármacos de vida media corta.',
    refIds: ['nbk-499922', 'nbk-557444', 'nbk-430765'],
  },
  {
    id: 'fmri',
    name: 'Resonancia Magnética Funcional',
    abbreviation: 'fMRI (BOLD)',
    isConceptual: true,
    badge: 'Referencia conceptual (sin serie integrada)',
    physicalPrinciple:
      'Registra el contraste BOLD (dependiente del nivel de oxigenación sanguínea), aprovechando las diferencias magnéticas entre la oxihemoglobina (diamagnética) y la desoxihemoglobina (paramagnética).',
    whatItShows:
      'Cambios hemodinámicos lentos acoplados indirectamente a la actividad sináptica poblacional durante tareas cognitivas o en estado de reposo (conectividad funcional entre redes).',
    clinicalApplications: [
      'Mapeo prequirúrgico aproximado de áreas elocuentes (lenguaje y corteza motora)',
      'Investigación en neurociencia cognitiva y afectiva sobre redes cerebrales a gran escala',
    ],
    limitations:
      'Medida hemodinámica indirecta con resolución temporal de segundos (muy inferior al EEG/MEG). Permite inferencias estadísticas a nivel de grupo, no «lectura mental» ni diagnóstico individual de emociones.',
    refIds: ['nbk-538496', 'nbk-537247', 'ninds-brain'],
  },
  {
    id: 'tractografia',
    name: 'Tractografía por Tensor de Difusión',
    abbreviation: 'DTI',
    isConceptual: true,
    badge: 'Referencia conceptual (sin serie integrada)',
    physicalPrinciple:
      'Modela la difusión anisotrópica del agua en la sustancia blanca: las moléculas difunden con mayor facilidad a lo largo del eje axonal que perpendicularmente a las membranas y vainas de mielina.',
    whatItShows:
      'Reconstrucciones probabilísticas o deterministas de grandes fascículos de sustancia blanca (tracto corticoespinal, fascículo arqueado, radiaciones ópticas y cuerpo calloso).',
    clinicalApplications: [
      'Planificación neuroquirúrgica para visualizar el desplazamiento o infiltración de tractos críticos',
      'Investigación de conectividad estructural en neurodesarrollo y lesiones de sustancia blanca',
    ],
    limitations:
      'Reconstruye trayectorias matemáticas aproximadas, no axones individuales reales; el cruce de fibras y el edema perilesional pueden generar falsos positivos o truncamientos.',
    refIds: ['openstax-13-2', 'nbk-537247', 'nbk-544267'],
  },
];

export const RADIOLOGY_QUIZ_CASES: RadiologyQuizCase[] = [
  {
    id: 'quiz-rad-1',
    title: 'Identificación de secuencia: contraste del LCR',
    category: 'secuencia',
    seriesId: 'flair-axial',
    sliceFile: 'imaging/flair-axial-3.webp',
    prompt:
      'Observa este corte axial cerebral normal: el LCR de los ventrículos laterales aparece oscuro, pero la corteza gris periférica es ligeramente más brillante que la sustancia blanca subyacente. ¿Qué secuencia es?',
    options: [
      'RM ponderada en T1',
      'RM ponderada en T2 convencional',
      'RM FLAIR (T2 con supresión de líquido)',
      'TC cerebral sin contraste',
    ],
    correctIndex: 2,
    explanation:
      'Es la combinación diagnóstica clásica de FLAIR: al igual que en T1, el LCR está suprimido (oscuro), pero el contraste parenquimatoso sigue siendo ponderado en T2 (sustancia gris más brillante que sustancia blanca).',
    refIds: ['nbk-499849', 'nbk-537247'],
  },
  {
    id: 'quiz-rad-2',
    title: 'Diferenciación T1 vs. T2 en fosa posterior',
    category: 'secuencia',
    seriesId: 't2-axial',
    sliceFile: 'imaging/t2-axial-5.webp',
    prompt:
      'En este corte de fosa posterior, tanto el humor vítreo de los globos oculares como el LCR del cuarto ventrículo y de las cisternas aparecen intensamente brillantes. ¿Qué ponderación corresponde?',
    options: [
      'RM ponderada en T1 sin contraste',
      'RM ponderada en T2',
      'RM DWI (difusión)',
      'RM FLAIR',
    ],
    correctIndex: 1,
    explanation:
      'En T2 el agua libre presenta señal marcadamente hiperintensa, por lo que los globos oculares, el cuarto ventrículo y las cisternas basales brillan intensamente.',
    refIds: ['openstax-13-2', 'openstax-13-3'],
  },
  {
    id: 'quiz-rad-3',
    title: 'Urgencia neurovascular: modalidad de imagen',
    category: 'correlacion',
    seriesId: 'ct-axial',
    sliceFile: 'imaging/ct-axial-3.webp',
    prompt:
      'Un paciente acude a urgencias por hemiparesia brusca de 60 minutos. Esta modalidad (corte axial a la izquierda y localizador sagital a la derecha) muestra la tabla ósea craneal intensamente blanca y es la primera prueba solicitada. ¿Cuál es su objetivo inmediato principal?',
    options: [
      'Descartar hemorragia intracraneal aguda',
      'Confirmar la presencia de edema citotóxico con sensibilidad superior a DWI',
      'Visualizar placas desmielinizantes periventriculares crónicas',
      'Cuantificar el metabolismo glucídico cortical',
    ],
    correctIndex: 0,
    explanation:
      'En la TC cerebral simple de urgencia, el objetivo prioritario en el código ictus es descartar rápidamente hemorragia intracraneal antes de considerar terapias de reperfusión.',
    refIds: ['nbk-499997', 'nbk-559173', 'nbk-556132'],
  },
  {
    id: 'quiz-rad-4',
    title: 'Localización en plano coronal',
    category: 'localizacion',
    seriesId: 't2-cor',
    sliceFile: 'imaging/t2-cor-3.webp',
    prompt:
      'En este corte coronal T2 normal, el marcador señala una estructura del lóbulo temporal mesial clave en la consolidación de la memoria episódica y frecuentemente evaluada en demencias y epilepsia temporal. ¿Cuál es?',
    highlight: { x: 60, y: 58 },
    options: [
      'Cabeza del núcleo caudado derecho',
      'Hipocampo izquierdo',
      'Giro del cíngulo izquierdo',
      'Hemisferio cerebeloso izquierdo',
    ],
    correctIndex: 1,
    explanation:
      'Por convención radiológica, el lado derecho de la pantalla corresponde al hemisferio izquierdo del paciente. El plano coronal T2 perpendicular al eje temporal permite inspeccionar el hipocampo con claridad.',
    refIds: ['nbk-499922', 'openstax-13-2'],
  },
  {
    id: 'quiz-rad-5',
    title: 'Anatomía de línea media en plano sagital',
    category: 'localizacion',
    seriesId: 't1-sag',
    sliceFile: 'imaging/t1-sag-1.webp',
    prompt:
      'El marcador en este corte sagital T1 paramediano señala un grueso arco de sustancia blanca que conecta ambos hemisferios cerebrales. ¿Qué estructura es?',
    highlight: { x: 48, y: 37 },
    options: [
      'Tentorio del cerebelo',
      'Cuerpo calloso',
      'Seno sagital superior',
      'Pedúnculo cerebral (mesencéfalo)',
    ],
    correctIndex: 1,
    explanation:
      'El cuerpo calloso es la mayor comisura de sustancia blanca del encéfalo y aparece claramente hiperintenso respecto a la corteza del giro del cíngulo en secuencias ponderadas en T1.',
    refIds: ['openstax-13-2', 'ninds-brain'],
  },
  {
    id: 'quiz-rad-6',
    title: 'Interpretación de la secuencia de difusión',
    category: 'correlacion',
    seriesId: 'dwi-axial',
    sliceFile: 'imaging/dwi-axial-3.webp',
    prompt:
      'Esta secuencia evalúa el movimiento aleatorio de las moléculas de agua y tiene menor resolución anatómica que T1 o T2. Si apareciera un foco marcadamente hiperintenso en un paciente con déficit neurológico agudo, ¿con qué mapa debe corroborarse para confirmar restricción real?',
    options: [
      'Con el mapa ADC (buscando hipointensidad concordante)',
      'Con una radiografía simple de cráneo',
      'Con el contraste de hueso en TC',
      'No requiere confirmación, porque toda hiperintensidad en DWI indica isquemia aguda',
    ],
    correctIndex: 0,
    explanation:
      'Para distinguir restricción verdadera de la difusión de un artefacto por «T2 shine-through», la hiperintensidad en DWI debe acompañarse de hipointensidad en el mapa ADC correspondiente.',
    refIds: ['nbk-499997', 'nbk-556132'],
  },
];
