import type { ClinicalCase } from '@/types/domain';

/**
 * Hospital Virtual NEURO X: 15 casos clínicos ficticios y originales con ramificación diagnóstica
 * (3 por nivel de dificultad: principiante, intermedia, universitaria, avanzada e integración).
 *
 * Aviso académico: todos los pacientes y datos son completamente ficticios y tienen propósito
 * exclusivamente educativo; no sustituyen protocolos clínicos locales ni atención médica real.
 * En el manejo y en el razonamiento se incluyen alternativas `aceptable` además de `optima`
 * cuando existen opciones clínicamente válidas.
 */
export const CLINICAL_CASES: ClinicalCase[] = [
  // ── PRINCIPIANTE (3) ────────────────────────────────────────────────────────
  {
    id: 'caso-bell',
    title: 'Asimetría facial aguda en una docente',
    difficulty: 'principiante',
    specialty: 'Neurología general · Pares craneales',
    patient: {
      name: 'Camila Mendoza',
      age: 34,
      sex: 'Femenino',
      occupation: 'Docente de primaria',
    },
    chiefComplaint: '«Me levanté con la mitad derecha de la cara caída y no puedo cerrar bien el ojo».',
    history:
      'Hace 24 horas notó leve molestia retroauricular derecha y sensación de sabor metálico. Esta mañana advirtió incapacidad para arrugar la frente derecha, cierre incompleto del párpado derecho con lagrimeo, derrame de líquido por la comisura labial y mayor sensibilidad a sonidos cotidianos en el oído derecho. Niega debilidad en extremidades, diplopía, disartria grave, vértigo o cefalea súbita.',
    antecedents: [
      'Sin antecedentes crónicos relevantes ni hipertensión',
      'Infección respiratoria superior leve hace 2 semanas',
      'Sin traumatismos ni cirugías recientes; no embarazada',
    ],
    symptoms: [
      'Debilidad facial derecha completa (frente y tercio inferior)',
      'Lagoftalmos derecho y lagrimeo',
      'Disgeusia leve',
      'Hiperacusia derecha',
      'Dolor retroauricular leve',
    ],
    examFindings: [
      { area: 'Signos vitales', finding: 'TA 116/72 mmHg, FC 74 lpm, T° 36,6 °C, SatO₂ 99 %' },
      { area: 'Estado mental', finding: 'Alerta, orientada, lenguaje fluente y coherente' },
      {
        area: 'Par craneal VII',
        finding:
          'Borramiento de arrugas frontales derechas, lagoftalmos con fenómeno de Bell, borramiento del surco nasogeniano y desviación de comisura hacia la izquierda',
        abnormal: true,
      },
      { area: 'Otros pares craneales', finding: 'II, III, IV, V (sensibilidad facial íntegra), VI, VIII, IX–XII normales' },
      { area: 'Otoscopia', finding: 'Conducto auditivo externo y membrana timpánica normales, sin vesículas' },
      { area: 'Motor, sensibilidad y coordinación', finding: 'Fuerza 5/5 simétrica en las 4 extremidades; sensibilidad y reflejos normales; marcha normal' },
    ],
    studies: [
      {
        id: 'bell-s1',
        name: 'Evaluación otoscópica y cribado de pares craneales completos',
        costTime: 'Inmediato · Bajo',
        result: 'Descarta vesículas (síndrome de Ramsay Hunt), otitis media y afectación de pares vecinos o tronco.',
        essential: true,
      },
      {
        id: 'bell-s2',
        name: 'Prueba de embarazo en orina y glucemia capilar',
        costTime: '10 min · Bajo',
        result: 'Prueba de embarazo negativa; glucemia 92 mg/dL.',
        essential: true,
      },
      {
        id: 'bell-s3',
        name: 'RM encefálica con contraste urgente',
        costTime: '60 min · Alto',
        result: 'Sin lesiones isquémicas ni masas; leve realce fisiológico/inespecífico del segmento geniculado del VII derecho.',
        essential: false,
      },
      {
        id: 'bell-s4',
        name: 'Punción lumbar',
        costTime: '45 min · Invasivo',
        result: 'No indicada en presentación típica sin signos meníngeos ni fiebre.',
        essential: false,
      },
    ],
    evolution:
      'Con tratamiento antiinflamatorio precoz y protección ocular estricta, la paciente mostró recuperación progresiva a partir de la tercera semana y función facial prácticamente completa a los 2 meses.',
    hypotheses: [
      {
        id: 'bell-h1',
        label: 'Parálisis facial periférica idiopática (parálisis de Bell)',
        quality: 'optima',
        points: 30,
        feedback:
          'Correcto. El inicio agudo con afectación de toda la hemicara (incluida la frente), sin vesículas óticas ni otros déficits neurológicos, es clásico de la parálisis de Bell.',
      },
      {
        id: 'bell-h2',
        label: 'Parálisis facial periférica secundaria a reactivación viral sin exantema (zoster sine herpete)',
        quality: 'aceptable',
        points: 25,
        feedback:
          'Diagnóstico diferencial razonable (especialmente si el dolor retroauricular es intenso); no obstante, sin vesículas ni afectación del VIII par, la hipótesis inicial estándar es parálisis de Bell.',
      },
      {
        id: 'bell-h3',
        label: 'ACV isquémico cortical izquierdo',
        quality: 'suboptima',
        points: 10,
        feedback:
          'Una lesión cortical (neurona motora superior) suele respetar la frente por la inervación corticobulbar bilateral y acompañarse de otros déficits (brazo o lenguaje).',
      },
      {
        id: 'bell-h4',
        label: 'Miastenia grave ocular',
        quality: 'inadecuada',
        points: 0,
        feedback:
          'La miastenia provoca ptosis (dificultad para abrir el párpado) y diplopía fluctuantes, no lagoftalmos agudo ni hiperacusia o disgeusia.',
      },
    ],
    localizationOptions: [
      {
        id: 'bell-l1',
        label: 'Nervio facial derecho (VII), proximal a la emergencia del nervio del estapedio y la cuerda del tímpano',
        quality: 'optima',
        points: 30,
        feedback:
          'Exacto. La combinación de parálisis facial completa, hiperacusia (estapedio) y disgeusia (cuerda del tímpano) sitúa la lesión en el trayecto intrapetroso del VII derecho.',
      },
      {
        id: 'bell-l2',
        label: 'Neurona motora inferior del nervio facial derecho (trayecto periférico)',
        quality: 'aceptable',
        points: 25,
        feedback:
          'Correcto en cuanto a patrón de NMI y lateralidad; puede afinarse más notando la hiperacusia y la disgeusia (segmento intrapetroso proximal).',
      },
      {
        id: 'bell-l3',
        label: 'Corteza motora primaria izquierda (giro precentral)',
        quality: 'suboptima',
        points: 10,
        feedback:
          'La lesión supranuclear izquierda afectaría predominantemente los dos tercios inferiores derechos, preservando la frente.',
      },
      {
        id: 'bell-l4',
        label: 'Nervio trigémino derecho (V)',
        quality: 'inadecuada',
        points: 0,
        feedback:
          'El V par inerva la sensibilidad facial y los músculos de la masticación, no los músculos de la expresión facial.',
      },
    ],
    managementOptions: [
      {
        id: 'bell-m1',
        label: 'Ciclo corto temprano de corticoides orales (dentro de las primeras 72 h) + protección ocular estricta (lágrimas artificiales, ungüento y oclusión nocturna)',
        quality: 'optima',
        points: 30,
        feedback:
          'Óptimo. Los corticoides precoces mejoran la probabilidad de recuperación completa y el cuidado ocular previene úlceras corneales por exposición.',
      },
      {
        id: 'bell-m2',
        label: 'Corticoides orales precoces + protección ocular + valorar antiviral adyuvante según gravedad y protocolo local',
        quality: 'aceptable',
        points: 25,
        feedback:
          'Alternativa clínicamente aceptable en parálisis moderada-grave o grave; los antivirales nunca sustituyen al corticoide en monoterapia.',
      },
      {
        id: 'bell-m3',
        label: 'Solo antivirales orales sin corticoides',
        quality: 'suboptima',
        points: 10,
        feedback:
          'La monoterapia antiviral no ha demostrado beneficio equivalente al de los corticoides sistémicos precoces.',
      },
      {
        id: 'bell-m4',
        label: 'Activar trombólisis intravenosa de inmediato',
        quality: 'inadecuada',
        points: 0,
        feedback:
          'No existe síndrome de ictus; trombolizar una parálisis periférica expone a riesgo hemorrágico innecesario.',
      },
    ],
    differentials: [
      'Síndrome de Ramsay Hunt (herpes zóster ótico)',
      'ACV pontino o cortical',
      'Tumor parotídeo o del ángulo pontocerebeloso (inicio gradual)',
      'Otitis media aguda complicada',
      'Neuropatía facial asociada a infección (p. ej., Lyme en áreas endémicas)',
    ],
    objectives: [
      'Diferenciar parálisis facial central (NMS) de periférica (NMI) mediante la exploración de la frente.',
      'Correlacionar hiperacusia y disgeusia con las ramas del nervio facial (VII).',
      'Priorizar la protección ocular y el inicio temprano de corticoides sin abusar de neuroimagen en casos típicos.',
    ],
    finalExplanation:
      'La parálisis de Bell es la causa más frecuente de parálisis facial periférica aguda unilateral. La preservación o afectación del tercio superior facial (frente) permite distinguir de forma rápida la lesión supranuclear (central) de la nuclear/infranuclear (periférica). El diagnóstico es clínico en casos típicos y exige siempre revisar el conducto auditivo y descartar otros déficits de tronco.',
    atlasQuery: 'Facial nerve (VII)',
    refIds: ['nbk-470353', 'nbk-585066', 'openstax-13-4'],
  },
  {
    id: 'caso-migrana-aura',
    title: 'Destellos en zigzag seguidos de cefalea pulsátil',
    difficulty: 'principiante',
    specialty: 'Cefaleas',
    patient: {
      name: 'Diego Paredes',
      age: 26,
      sex: 'Masculino',
      occupation: 'Diseñador gráfico',
    },
    chiefComplaint: '«Primero vi líneas brillantes en arco y luego empezó un dolor punzante en el lado izquierdo de la cabeza».',
    history:
      'Desde hace 3 años presenta 1–2 episodios mensuales estereotipados. Comienzan con un pequeño punto brillante en el hemicampo visual derecho que se expande gradualmente en forma de zigzag durante 25 minutos y desaparece por completo. A los 10 minutos inicia cefalea hemicraneal izquierda pulsátil de intensidad moderada-alta, que empeora al subir escaleras, con náuseas, fotofobia y fonofobia. Dura entre 6 y 10 horas si no se trata. Sueño irregular y saltos de comidas suelen precederlo.',
    antecedents: [
      'Madre con antecedente de migraña',
      'Sin fiebre, pérdida de peso, inmunosupresión ni traumatismo',
      'Exploración previa siempre normal entre episodios',
    ],
    symptoms: [
      'Escotoma centelleante progresivo bilateral (hemicampo derecho) de 25 min',
      'Cefalea hemicraneal izquierda pulsátil',
      'Fotofobia y fonofobia',
      'Náuseas sin vómitos incoercibles',
      'Agravamiento con actividad física rutinaria',
    ],
    examFindings: [
      { area: 'Signos vitales', finding: 'TA 118/74 mmHg, FC 72 lpm, T° 36,5 °C' },
      { area: 'General', finding: 'Incomodidad ante la luz de la consulta, estado de alerta preservado' },
      { area: 'Fondo de ojo', finding: 'Papilas ópticas de bordes nítidos, sin papiledema ni hemorragias' },
      { area: 'Campos visuales y pares craneales', finding: 'Campimetría por confrontación normal tras resolverse el aura; pares II–XII íntegros' },
      { area: 'Signos meníngeos y motor', finding: 'Sin rigidez de nuca; fuerza 5/5, sensibilidad, reflejos y coordinación normales' },
    ],
    studies: [
      {
        id: 'mig-s1',
        name: 'Cribado estructurado de signos de alarma (SNOOP)',
        costTime: 'Inmediato · Bajo',
        result: 'Negativo: inicio no en trueno, patrón estable de 3 años, sin fiebre ni focalidad persistente.',
        essential: true,
      },
      {
        id: 'mig-s2',
        name: 'Diario de cefaleas y factores desencadenantes',
        costTime: 'Seguimiento · Bajo',
        result: 'Confirma 1–2 crisis/mes, relación con privación de sueño y ayuno prolongado.',
        essential: true,
      },
      {
        id: 'mig-s3',
        name: 'TC craneal urgente',
        costTime: '30 min · Moderado',
        result: 'No recomendada de rutina en migraña típica con exploración neurológica normal y sin banderas rojas.',
        essential: false,
      },
      {
        id: 'mig-s4',
        name: 'EEG de superficie',
        costTime: '45 min · Moderado',
        result: 'Normal; no está indicado salvo sospecha clínica de crisis occipitales (habitualmente de segundos a pocos minutos).',
        essential: false,
      },
    ],
    evolution:
      'Con tratamiento abortivo temprano y regularización del sueño e hidratación, la duración y discapacidad de los episodios disminuyeron notablemente.',
    hypotheses: [
      {
        id: 'mig-h1',
        label: 'Migraña con aura visual típica',
        quality: 'optima',
        points: 30,
        feedback:
          'Correcto. Aura visual completamente reversible que progresa durante 5–60 minutos seguida de cefalea hemicraneal pulsátil con fotofobia, fonofobia y náuseas.',
      },
      {
        id: 'mig-h2',
        label: 'Cefalea primaria de tipo migrañoso (requiriendo confirmar ausencia de signos atípicos)',
        quality: 'aceptable',
        points: 25,
        feedback:
          'Enfoque razonable y seguro; los datos ya cumplen criterios clásicos de migraña con aura visual.',
      },
      {
        id: 'mig-h3',
        label: 'Accidente isquémico transitorio (AIT) occipital',
        quality: 'suboptima',
        points: 10,
        feedback:
          'El AIT suele causar síntomas negativos (pérdida de visión) de instauración máxima súbita en segundos, no progresión gradual de fenómenos positivos en zigzag durante 25 min en crisis recurrentes de 3 años.',
      },
      {
        id: 'mig-h4',
        label: 'Hemorragia subaracnoidea aneurismática',
        quality: 'inadecuada',
        points: 0,
        feedback:
          'La HSA debuta con cefalea en trueno (intensidad máxima en <1 min) y no con episodios estereotipados de 3 años de evolución.',
      },
    ],
    localizationOptions: [
      {
        id: 'mig-l1',
        label: 'Corteza visual (occipital) izquierda y sistema trigeminovascular',
        quality: 'optima',
        points: 30,
        feedback:
          'Exacto. La depresión cortical propagada en la corteza occipital izquierda explica el aura en el hemicampo visual derecho, seguida de activación del sistema trigeminovascular.',
      },
      {
        id: 'mig-l2',
        label: 'Sistema trigeminovascular y tronco encefálico',
        quality: 'aceptable',
        points: 25,
        feedback:
          'Acertado para la fase de cefalea; añadir la corteza occipital izquierda completa la explicación del aura hemicampal derecha.',
      },
      {
        id: 'mig-l3',
        label: 'Retina exclusiva del ojo derecho',
        quality: 'suboptima',
        points: 10,
        feedback:
          'Un defecto homónimo en ambos ojos (hemicampo derecho) indica origen retroquiasmático/cortical, no monocular retiniano.',
      },
      {
        id: 'mig-l4',
        label: 'Nervio oculomotor izquierdo (III)',
        quality: 'inadecuada',
        points: 0,
        feedback:
          'El III par controla motilidad ocular y pupila, no la percepción de escotomas centelleantes.',
      },
    ],
    managementOptions: [
      {
        id: 'mig-m1',
        label: 'Tratamiento agudo temprano con AINE o triptán (según tolerancia y protocolo, evitando abuso de analgésicos), medidas ambientales y registro de desencadenantes',
        quality: 'optima',
        points: 30,
        feedback:
          'Óptimo. Tratar al inicio de la fase de cefalea mejora la eficacia; con 1–2 días/mes no es obligatorio iniciar profilaxis diaria si la respuesta aguda es buena.',
      },
      {
        id: 'mig-m2',
        label: 'AINE combinado con antiemético en caso de náuseas + educación en higiene del sueño e hidratación',
        quality: 'aceptable',
        points: 25,
        feedback:
          'Excelente alternativa válida de primera línea en crisis leves a moderadas.',
      },
      {
        id: 'mig-m3',
        label: 'Opioides diarios como terapia habitual de la migraña',
        quality: 'inadecuada',
        points: 0,
        feedback:
          'Los opioides se desaconsejan por baja eficacia comparativa, riesgo de dependencia y alto riesgo de cefalea por abuso de medicación.',
      },
      {
        id: 'mig-m4',
        label: 'Solicitar TC de control en cada episodio futuro',
        quality: 'suboptima',
        points: 10,
        feedback:
          'Expone innecesariamente a radiación sin aportar beneficio cuando el patrón es estable y la exploración normal.',
      },
    ],
    differentials: [
      'Accidente isquémico transitorio (AIT)',
      'Crisis epiléptica focal occipital',
      'Cefalea tensional',
      'Migraña retiniana (monocular)',
    ],
    objectives: [
      'Reconocer la evolución gradual de síntomas visuales positivos del aura migrañosa (depresión cortical propagada).',
      'Distinguir el aura migrañosa del AIT y de las banderas rojas de cefalea secundaria.',
      'Evitar neuroimagen innecesaria y abuso de analgésicos/opioides.',
    ],
    finalExplanation:
      'El aura visual migrañosa se relaciona con la depresión cortical propagada que avanza lentamente por la corteza occipital (de ahí la evolución gradual de 5–60 min), seguida de la activación nociceptiva del sistema trigeminovascular (incluyendo neuropéptidos como CGRP). La ausencia de signos de alarma permite un diagnóstico clínico seguro.',
    atlasQuery: 'Calcarine sulcus',
    refIds: ['nbk-560787', 'nbk-537247', 'nbk-538496'],
  },
  {
    id: 'caso-tunel-carpiano',
    title: 'Hormigueo nocturno en la mano dominante',
    difficulty: 'principiante',
    specialty: 'Sistema nervioso periférico',
    patient: {
      name: 'Sofía Cevallos',
      age: 47,
      sex: 'Femenino',
      occupation: 'Digitadora y costurera',
    },
    chiefComplaint: '«Me despierto en la madrugada con la mano derecha dormida y tengo que sacudirla».',
    history:
      'Desde hace 6 meses refiere parestesias y adormecimiento en el pulgar, índice, dedo medio y borde radial del anular de la mano derecha, más intensos por la noche y al sostener el teléfono o conducir. El meñique nunca se afecta. Nota cierta torpeza al abotonar camisas. Niega dolor cervical irradiado, debilidad en el hombro o síntomas en los pies.',
    antecedents: [
      'Hipotiroidismo leve controlado con levotiroxina',
      'IMC 29 kg/m²',
      'Trabajo manual repetitivo con flexoextensión de muñeca desde hace 12 años',
    ],
    symptoms: [
      'Parestesias nocturnas en dedos 1.°, 2.°, 3.° y mitad radial del 4.° (alivio al sacudir: signo de Flick)',
      'Respeto completo del 5.° dedo y de la palma proximal',
      'Leve torpeza fina al hacer pinza',
    ],
    examFindings: [
      {
        area: 'Sensibilidad mano derecha',
        finding: 'Hipoestesia al tacto en cara palmar de dedos 1–3 y borde radial del 4.°; eminencia tenar y 5.° dedo normales',
        abnormal: true,
      },
      {
        area: 'Fuerza muscular',
        finding: 'Abductor corto del pulgar 4/5 derecho; flexores profundos, pronador redondo, interóseos y extremidad superior proximal 5/5',
        abnormal: true,
      },
      { area: 'Inspección', finding: 'Sin atrofia tenar marcada ni fasciculaciones' },
      {
        area: 'Maniobras de provocación',
        finding: 'Signo de Phalen y signo de Tinel positivos sobre el túnel carpiano derecho',
        abnormal: true,
      },
      { area: 'Columna cervical y reflejos', finding: 'Maniobra de Spurling negativa; reflejos bicipital, braquiorradial y tricipital 2+ simétricos' },
    ],
    studies: [
      {
        id: 'stc-s1',
        name: 'Estudios de conducción nerviosa (ECN) y EMG de miembro superior',
        costTime: '45 min · Moderado',
        result: 'Prolongación de latencia distal sensitiva y leve motora del nervio mediano derecho a través de la muñeca; cubital normal.',
        essential: true,
      },
      {
        id: 'stc-s2',
        name: 'TSH y glucemia/HbA1c de control',
        costTime: '1 día · Bajo',
        result: 'TSH 2,4 mUI/L (eutiroidea); HbA1c 5,5 %.',
        essential: true,
      },
      {
        id: 'stc-s3',
        name: 'Ecografía del túnel carpiano',
        costTime: '20 min · Moderado',
        result: 'Aumento leve del área transversal del nervio mediano a la entrada del túnel (alternativa diagnóstica válida).',
        essential: false,
      },
      {
        id: 'stc-s4',
        name: 'RM encefálica',
        costTime: '60 min · Alto',
        result: 'No indicada; el patrón sensitivo y motor es estrictamente de nervio periférico distal.',
        essential: false,
      },
    ],
    evolution:
      'El uso constante de férula nocturna neutra y ajustes ergonómicos redujo notablemente los despertares en 8 semanas; quedó en seguimiento para valorar infiltración o liberación quirúrgica si progresara la debilidad.',
    hypotheses: [
      {
        id: 'stc-h1',
        label: 'Síndrome del túnel carpiano (neuropatía compresiva del mediano en la muñeca)',
        quality: 'optima',
        points: 30,
        feedback:
          'Correcto. Distribución clásica sensitiva, respeto del meñique y de la eminencia tenar, signo de Flick y leve debilidad del abductor corto del pulgar.',
      },
      {
        id: 'stc-h2',
        label: 'Mononeuropatía distal del nervio mediano (leve a moderada)',
        quality: 'aceptable',
        points: 25,
        feedback:
          'Anatómicamente correcto; la confirmación del atrapamiento en el retináculo flexor precisa el diagnóstico de síndrome del túnel carpiano.',
      },
      {
        id: 'stc-h3',
        label: 'Radiculopatía cervical C6 derecha',
        quality: 'suboptima',
        points: 10,
        feedback:
          'La radiculopatía C6 suele cursar con dolor cervical irradiado, Spurling positivo, afectación proximal y disminución del reflejo braquiorradial, ausentes aquí.',
      },
      {
        id: 'stc-h4',
        label: 'Neuropatía cubital en el codo',
        quality: 'inadecuada',
        points: 0,
        feedback:
          'El nervio cubital inerva el 5.° dedo, la mitad cubital del 4.° y los músculos interóseos, todos preservados en este caso.',
      },
    ],
    localizationOptions: [
      {
        id: 'stc-l1',
        label: 'Nervio mediano derecho a nivel del túnel carpiano (distal a la rama cutánea palmar)',
        quality: 'optima',
        points: 30,
        feedback:
          'Exacto. La rama cutánea palmar nace proximal al túnel carpiano y cruza superficial al retináculo flexor, explicando por qué la piel sobre la eminencia tenar está preservada.',
      },
      {
        id: 'stc-l2',
        label: 'Nervio mediano derecho en la muñeca',
        quality: 'aceptable',
        points: 25,
        feedback:
          'Correcto. Recordar el respeto de la rama cutánea palmar ayuda a distinguirlo de compresiones más proximales.',
      },
      {
        id: 'stc-l3',
        label: 'Nervio mediano en el antebrazo (músculo pronador redondo)',
        quality: 'suboptima',
        points: 10,
        feedback:
          'Una compresión proximal debilitaría también el pronador redondo y alteraría la sensibilidad de la eminencia tenar.',
      },
      {
        id: 'stc-l4',
        label: 'Tronco inferior del plexo braquial (C8–T1)',
        quality: 'inadecuada',
        points: 0,
        feedback:
          'Afectaría la sensibilidad del borde medial de la mano/antebrazo y músculos intrínsecos cubitales.',
      },
    ],
    managementOptions: [
      {
        id: 'stc-m1',
        label: 'Férula de muñeca en posición neutra nocturna, ergonomía laboral y reevaluación clínica periódica',
        quality: 'optima',
        points: 30,
        feedback:
          'Óptimo como manejo inicial conservador en síndrome leve a moderado sin atrofia tenar ni denervación grave.',
      },
      {
        id: 'stc-m2',
        label: 'Férula nocturna neutra + considerar infiltración local de corticoide guiada si los síntomas persisten o limitan el descanso',
        quality: 'aceptable',
        points: 25,
        feedback:
          'Alternativa válida y respaldada cuando las medidas mecánicas solas no bastan en casos moderados.',
      },
      {
        id: 'stc-m3',
        label: 'Inmovilización estricta en flexión máxima de muñeca',
        quality: 'inadecuada',
        points: 0,
        feedback:
          'La flexión mantenida aumenta drásticamente la presión dentro del túnel carpiano y empeora la compresión nerviosa.',
      },
      {
        id: 'stc-m4',
        label: 'Tracción cervical inmediata',
        quality: 'suboptima',
        points: 10,
        feedback:
          'No trata el sitio real de compresión en la muñeca.',
      },
    ],
    differentials: [
      'Radiculopatía cervical C6–C7',
      'Síndrome del pronador redondo',
      'Neuropatía cubital',
      'Polineuropatía periférica incipiente',
      'Rizartrosis del pulgar',
    ],
    objectives: [
      'Reconocer la anatomía sensitiva y motora del nervio mediano distal y el respeto de la rama cutánea palmar.',
      'Diferenciar atrapamiento periférico distal de radiculopatía cervical.',
      'Seleccionar manejo conservador escalonado en casos leves-moderados.',
    ],
    finalExplanation:
      'El síndrome del túnel carpiano es la neuropatía por atrapamiento más común. El signo clave de localización en la muñeca es la preservación sensitiva de la eminencia tenar (rama cutánea palmar superficial al túnel) junto a la preservación de los músculos del antebrazo inervados por el mediano.',
    refIds: ['nbk-542220', 'openstax-13-4'],
  },

  // ── INTERMEDIA (3) ──────────────────────────────────────────────────────────
  {
    id: 'caso-parkinson',
    title: 'Lentitud motora y temblor asimétrico de reposo',
    difficulty: 'intermedia',
    specialty: 'Trastornos del movimiento',
    patient: {
      name: 'Ernesto Salgado',
      age: 66,
      sex: 'Masculino',
      occupation: 'Relojero jubilado',
    },
    chiefComplaint: '«La mano izquierda me tiembla cuando veo televisión y ahora me tardo el doble en abotonarme».',
    history:
      'Evolución insidiosa de 14 meses con temblor fino en la mano izquierda que aparece en reposo y se atenúa al alcanzar objetos. Refiere letra progresivamente más pequeña (micrografía), rigidez en el hombro izquierdo y leve disminución del braceo izquierdo al caminar. Su esposa comenta que desde hace 4 años percibe menos los olores y en ocasiones se mueve y habla durante sueños vívidos. Niega caídas, mareos ortostáticos graves, alucinaciones tempranas o uso de antipsicóticos/metoclopramida.',
    antecedents: [
      'Dislipidemia leve tratada con atorvastatina',
      'No toma antipsicóticos, valproato ni antagonistas dopaminérgicos antieméticos',
      'Estreñimiento leve crónico',
    ],
    symptoms: [
      'Temblor de reposo asimétrico en mano izquierda',
      'Lentitud para tareas finas y micrografía',
      'Rigidez izquierda',
      'Síntomas no motores prodrómicos: hiposmia, estreñimiento y conducta compatible con trastorno del sueño REM',
    ],
    examFindings: [
      { area: 'Estado mental', finding: 'Alerta, orientado, cognición global conservada (MoCA 28/30)' },
      { area: 'Expresión facial y habla', finding: 'Leve hipomimia; voz ligeramente hipofónica', abnormal: true },
      { area: 'Oculomotricidad', finding: 'Movimientos verticales y horizontales completos, sin parálisis de la mirada vertical' },
      {
        area: 'Temblor',
        finding: 'Temblor de reposo de ~4–6 Hz en «cuenta monedas» en mano izquierda; desaparece momentáneamente al iniciar movimiento',
        abnormal: true,
      },
      {
        area: 'Bradicinesia',
        finding: 'Enlentecimiento con decremento progresivo de amplitud en pinza digital y pronosupinación izquierda',
        abnormal: true,
      },
      { area: 'Tono', finding: 'Rigidez en «rueda dentada» en muñeca izquierda, aumentada con maniobra de Froment', abnormal: true },
      { area: 'Marcha y estabilidad', finding: 'Reducción del braceo izquierdo; prueba de retropulsión (pull test) normal', abnormal: true },
    ],
    studies: [
      {
        id: 'pk-s1',
        name: 'Revisión farmacológica exhaustiva y criterios clínicos de parkinsonismo',
        costTime: 'Inmediato · Bajo',
        result: 'Descarta parkinsonismo inducido por fármacos; cumple bradicinesia + temblor de reposo + rigidez asimétricos sin banderas rojas.',
        essential: true,
      },
      {
        id: 'pk-s2',
        name: 'RM encefálica estructural (no urgente, opcional para descartar lesiones secundarias)',
        costTime: '60 min · Alto',
        result: 'Sin infartos estratégicos, hidrocefalia ni atrofia mesencefálica/pontina atípica (compatible con EP idiopática).',
        essential: false,
      },
      {
        id: 'pk-s3',
        name: 'Ensayo terapéutico dopaminérgico supervisado (seguimiento)',
        costTime: 'Semanas · Bajo',
        result: 'Mejoría clara y sostenida de bradicinesia y rigidez (criterio de apoyo clínico).',
        essential: true,
      },
      {
        id: 'pk-s4',
        name: 'Punción lumbar',
        costTime: '45 min · Invasivo',
        result: 'No indicada en la evaluación inicial típica de la enfermedad de Parkinson.',
        essential: false,
      },
    ],
    evolution:
      'Tras iniciar ejercicio aeróbico estructurado y terapia dopaminérgica en dosis bajas tituladas por neurología, recuperó fluidez en actividades cotidianas y mantiene independencia funcional.',
    hypotheses: [
      {
        id: 'pk-h1',
        label: 'Enfermedad de Parkinson idiopática en estadio inicial',
        quality: 'optima',
        points: 30,
        feedback:
          'Correcto. Bradicinesia con decremento (requisito esencial) más temblor de reposo y rigidez asimétricos, hiposmia prodrómica y ausencia de banderas rojas atípicas.',
      },
      {
        id: 'pk-h2',
        label: 'Síndrome parkinsoniano asimétrico (con enfermedad de Parkinson como primera posibilidad)',
        quality: 'aceptable',
        points: 25,
        feedback:
          'Razonamiento sindrómico riguroso; la respuesta dopaminérgica y la evolución confirmarán la probabilidad clínica.',
      },
      {
        id: 'pk-h3',
        label: 'Temblor esencial',
        quality: 'suboptima',
        points: 10,
        feedback:
          'El temblor esencial es predominantemente de acción/postural y bilateral, y no cursa con bradicinesia ni rigidez en rueda dentada.',
      },
      {
        id: 'pk-h4',
        label: 'Parálisis supranuclear progresiva (PSP)',
        quality: 'inadecuada',
        points: 0,
        feedback:
          'La PSP presenta inestabilidad postural con caídas precoces y parálisis de la mirada vertical, ambos ausentes en este paciente.',
      },
    ],
    localizationOptions: [
      {
        id: 'pk-l1',
        label: 'Vía nigroestriada (sustancia negra pars compacta derecha predominantemente) y ganglios basales',
        quality: 'optima',
        points: 30,
        feedback:
          'Exacto. Debido al control motor contralateral, los síntomas iniciales en el hemicuerpo izquierdo reflejan mayor degeneración dopaminérgica en la sustancia negra pars compacta derecha.',
      },
      {
        id: 'pk-l2',
        label: 'Sustancia negra pars compacta y cuerpo estriado (sin especificar lado)',
        quality: 'aceptable',
        points: 25,
        feedback:
          'Correcto en circuito; especificar predominio derecho (contralateral) demuestra precisión neuroanatómica.',
      },
      {
        id: 'pk-l3',
        label: 'Hemisferio cerebeloso izquierdo',
        quality: 'suboptima',
        points: 10,
        feedback:
          'El cerebelo causa temblor de intención y ataxia, no temblor de reposo con bradicinesia y rigidez.',
      },
      {
        id: 'pk-l4',
        label: 'Asta anterior de la médula cervical',
        quality: 'inadecuada',
        points: 0,
        feedback:
          'Causaría debilidad flácida, atrofia y fasciculaciones, no parkinsonismo.',
      },
    ],
    managementOptions: [
      {
        id: 'pk-m1',
        label: 'Iniciar plan de ejercicio físico regular, educación y terapia sintomática dopaminérgica individualizada (p. ej., levodopa/carbidopa o inhibidor MAO-B según impacto funcional) con seguimiento neurológico',
        quality: 'optima',
        points: 30,
        feedback:
          'Óptimo. Combina intervención no farmacológica clave (ejercicio) con inicio individualizado cuando los síntomas interfieren con la calidad de vida.',
      },
      {
        id: 'pk-m2',
        label: 'Programa estructurado de ejercicio/fisioterapia y seguimiento estrecho, valorando iniciar inhibidor MAO-B o levodopa/carbidopa según preferencia del paciente',
        quality: 'aceptable',
        points: 25,
        feedback:
          'Alternativa plenamente válida en estadio inicial con interferencia leve, siempre con toma de decisiones compartida.',
      },
      {
        id: 'pk-m3',
        label: 'Prescribir haloperidol para suprimir el temblor',
        quality: 'inadecuada',
        points: 0,
        feedback:
          'Los bloqueadores D₂ agravan severamente el parkinsonismo y están contraindicados en la enfermedad de Parkinson.',
      },
      {
        id: 'pk-m4',
        label: 'Indicar estimulación cerebral profunda de inmediato antes de probar fármacos',
        quality: 'suboptima',
        points: 10,
        feedback:
          'La cirugía funcional se reserva para estadios seleccionados con respuesta previa a levodopa y fluctuaciones motoras o temblor refractario.',
      },
    ],
    differentials: [
      'Parkinsonismo inducido por fármacos',
      'Temblor esencial',
      'Atrofia multisistémica (AMS)',
      'Parálisis supranuclear progresiva (PSP)',
      'Parkinsonismo vascular',
    ],
    objectives: [
      'Identificar la bradicinesia con decremento como signo obligatorio del parkinsonismo.',
      'Reconocer la lateralidad contralateral de la degeneración nigroestriada y los síntomas no motores prodrómicos.',
      'Descartar causas secundarias (fármacos) y banderas rojas de parkinsonismos atípicos.',
    ],
    finalExplanation:
      'En la enfermedad de Parkinson, la pérdida progresiva de neuronas dopaminérgicas en la sustancia negra pars compacta desequilibra las vías directa e indirecta de los ganglios basales, aumentando la inhibición talámica sobre la corteza motora. El diagnóstico es clínico y la RM estructural se utiliza solo para excluir causas secundarias cuando hay duda.',
    atlasQuery: 'Substantia nigra',
    refIds: ['nbk-470193', 'nbk-539894', 'openstax-13-2'],
  },
  {
    id: 'caso-meningitis',
    title: 'Fiebre alta, cefalea intensa y rigidez de nuca',
    difficulty: 'intermedia',
    specialty: 'Urgencias neurológicas · Neuroinfección',
    patient: {
      name: 'Valeria Quintero',
      age: 21,
      sex: 'Femenino',
      occupation: 'Estudiante universitaria (residencia estudiantil)',
    },
    chiefComplaint: '«Tiene fiebre muy alta desde anoche, un dolor de cabeza insoportable y le duele doblar el cuello».',
    history:
      'Acude a urgencias acompañada por su compañera de residencia tras 18 horas de fiebre de hasta 39,2 °C, escalofríos, cefalea holocraneal intensa, náuseas, dos vómitos y marcada fotofobia. En las últimas 4 horas se ha mostrado más somnolienta, aunque despierta fácilmente al llamado y responde correctamente. Niega crisis epilépticas previas, inmunosupresión conocida o debilidad focal.',
    antecedents: [
      'Vive en residencia universitaria compartida',
      'Inmunocompetente; sin antecedentes de neoplasia ni enfermedad del SNC',
      'Esquema vacunal incompleto en la adolescencia (sin refuerzo meningocócico)',
    ],
    symptoms: [
      'Fiebre 39,2 °C',
      'Cefalea holocraneal intensa y fotofobia',
      'Rigidez de nuca',
      'Somnolencia leve',
      'Vómitos',
    ],
    examFindings: [
      { area: 'Signos vitales', finding: 'TA 104/66 mmHg, FC 112 lpm, FR 20 rpm, T° 39,2 °C, SatO₂ 98 %', abnormal: true },
      { area: 'Estado mental', finding: 'GCS 14 (O3 V5 M6): abre ojos al llamado, orientada, somnolienta', abnormal: true },
      { area: 'Piel', finding: 'Piel caliente; dos petequias pequeñas en tobillo izquierdo que no desaparecen a la vitropresión', abnormal: true },
      { area: 'Signos meníngeos', finding: 'Rigidez de nuca franca; signos de Kernig y Brudzinski positivos', abnormal: true },
      { area: 'Fondo de ojo y focalidad', finding: 'Sin papiledema; pupilas isocóricas reactivas; pares craneales, fuerza y reflejos simétricos' },
    ],
    studies: [
      {
        id: 'men-s1',
        name: 'Hemocultivos (2 sets) y analítica urgente (incluida glucemia y coagulación)',
        costTime: '10 min extracción · Bajo',
        result: 'Leucocitos 19 800/µL (88 % neutrófilos), PCR muy elevada, glucemia 110 mg/dL, plaquetas y coagulación normales. Hemocultivos en proceso.',
        essential: true,
      },
      {
        id: 'men-s2',
        name: 'Punción lumbar (análisis de LCR, tinción de Gram, cultivo y PCR)',
        costTime: '30–45 min · Invasivo',
        result:
          'LCR turbio, presión de apertura 29 cmH₂O, 1 450 células/µL (92 % PMN), proteínas 210 mg/dL, glucosa 26 mg/dL (relación LCR/suero 0,24). Gram: diplococos gramnegativos.',
        essential: true,
      },
      {
        id: 'men-s3',
        name: 'TC craneal antes de la punción lumbar',
        costTime: '40 min · Moderado',
        result: 'No obligatoria aquí (sin inmunosupresión, sin papiledema, sin déficit focal, sin crisis recientes, GCS 14). Si se realizara, jamás debe retrasar el antibiótico.',
        essential: false,
      },
    ],
    evolution:
      'La paciente recibió aislamiento por gotas, dexametasona y antibióticos empíricos intravenosos en la primera hora tras la toma de hemocultivos, con evolución clínica favorable en UCI/hospitalización y quimioprofilaxis a contactos estrechos.',
    hypotheses: [
      {
        id: 'men-h1',
        label: 'Meningitis bacteriana aguda (alta sospecha de Neisseria meningitidis)',
        quality: 'optima',
        points: 30,
        feedback:
          'Correcto. Fiebre, rigidez de nuca, somnolencia, contexto de residencia y petequias son altamente sugestivos de meningitis bacteriana (meningocócica).',
      },
      {
        id: 'men-h2',
        label: 'Meningitis bacteriana aguda de origen comunitario (a confirmar por LCR)',
        quality: 'aceptable',
        points: 25,
        feedback:
          'Correcto. Hasta confirmar el patógeno, el manejo empírico debe cubrir también Streptococcus pneumoniae.',
      },
      {
        id: 'men-h3',
        label: 'Meningitis viral leve autolimitada',
        quality: 'suboptima',
        points: 10,
        feedback:
          'Las petequias, el LCR con predominio PMN e hipoglucorraquia marcada apuntan a etiología bacteriana; asumir causa viral sería peligroso.',
      },
      {
        id: 'men-h4',
        label: 'Migraña severa',
        quality: 'inadecuada',
        points: 0,
        feedback:
          'La fiebre alta, rigidez de nuca, taquicardia, somnolencia y petequias son banderas rojas inequívocas de infección grave.',
      },
    ],
    localizationOptions: [
      {
        id: 'men-l1',
        label: 'Leptomeninges (piamadre y aracnoides) y espacio subaracnoideo',
        quality: 'optima',
        points: 30,
        feedback:
          'Exacto. La inflamación purulenta del espacio subaracnoideo y las leptomeninges explica el síndrome meníngeo y el perfil del LCR.',
      },
      {
        id: 'men-l2',
        label: 'Meninges y compartimento del líquido cefalorraquídeo',
        quality: 'aceptable',
        points: 25,
        feedback:
          'Correcto en términos generales; precisar leptomeninges y espacio subaracnoideo añade rigor anatómico.',
      },
      {
        id: 'men-l3',
        label: 'Espacio epidural craneal exclusivamente',
        quality: 'suboptima',
        points: 10,
        feedback:
          'La meningitis compromete el espacio subaracnoideo, no el epidural.',
      },
      {
        id: 'men-l4',
        label: 'Nervios periféricos distales',
        quality: 'inadecuada',
        points: 0,
        feedback:
          'No explica fiebre con rigidez de nuca, alteración del estado mental ni pleocitosis en LCR.',
      },
    ],
    managementOptions: [
      {
        id: 'men-m1',
        label: 'Estabilización, aislamiento por gotas, hemocultivos y punción lumbar inmediata seguida sin demora de antibioticoterapia empírica IV + dexametasona (y si la PL se retrasa, iniciar antibiótico antes de la PL)',
        quality: 'optima',
        points: 30,
        feedback:
          'Óptimo. El principio cardinal es no retrasar nunca la terapia antimicrobiana empírica más allá de la primera hora.',
      },
      {
        id: 'men-m2',
        label: 'Tomar hemocultivos e iniciar de inmediato dexametasona y antibióticos empíricos IV, completando la PL enseguida si se prevé cualquier retraso logístico',
        quality: 'aceptable',
        points: 25,
        feedback:
          'Conducta segura y clínicamente válida cuando existe riesgo de demora o inestabilidad (aunque idealmente la PL se realiza pronto para preservar el rendimiento del cultivo).',
      },
      {
        id: 'men-m3',
        label: 'Esperar 24 horas el resultado de los cultivos antes de iniciar antibióticos',
        quality: 'inadecuada',
        points: 0,
        feedback:
          'El retraso en iniciar antibióticos incrementa drásticamente la mortalidad y las secuelas neurológicas.',
      },
      {
        id: 'men-m4',
        label: 'Realizar TC y esperar lectura formal diferida antes de iniciar cualquier fármaco',
        quality: 'suboptima',
        points: 10,
        feedback:
          'Aun cuando se indicara TC por banderas rojas, los antibióticos deben administrarse tras los hemocultivos sin esperar la imagen.',
      },
    ],
    differentials: [
      'Meningitis viral (enterovirus)',
      'Encefalitis viral aguda (VHS-1)',
      'Hemorragia subaracnoidea',
      'Absceso cerebral',
    ],
    objectives: [
      'Interpretar el perfil clásico de LCR bacteriano (PMN, proteínas altas, hipoglucorraquia).',
      'Conocer las indicaciones de TC previa a punción lumbar (y cuándo no es necesaria).',
      'Aplicar la regla crítica de no retrasar antibióticos empíricos y dexametasona ni el aislamiento por gotas.',
    ],
    finalExplanation:
      'La meningitis bacteriana aguda es una emergencia médica tiempo-dependiente. El signo de petequias orienta a meningococo y exige precauciones por gotas y profilaxis a contactos. El tratamiento empírico se inicia de inmediato (cubriendo S. pneumoniae y N. meningitidis en adultos jóvenes) y luego se ajusta según microbiología.',
    atlasQuery: 'Falx cerebri',
    refIds: ['nbk-459360', 'nbk-513298', 'openstax-13-3'],
  },
  {
    id: 'caso-ausencias',
    title: 'Breves «desconexiones» en un escolar',
    difficulty: 'intermedia',
    specialty: 'Epilepsia · Neurología pediátrica',
    patient: {
      name: 'Mateo Villacís',
      age: 8,
      sex: 'Masculino',
      occupation: 'Estudiante de 3.° de básica',
    },
    chiefComplaint: '«La profesora dice que se queda mirando al vacío varios segundos muchas veces al día y no contesta».',
    history:
      'Desde hace 3 meses presenta de 10 a 15 episodios diarios de inicio y final completamente bruscos, de unos 8–12 segundos de duración. Interrumpe lo que está diciendo o escribiendo, fija la mirada con un parpadeo rítmico sutil y retoma inmediatamente la frase donde la dejó, sin recordar lo ocurrido ni mostrar confusión ni sueño posterior. No ha tenido caídas, sacudidas generalizadas ni aura previa. Desarrollo psicomotor normal.',
    antecedents: [
      'Embarazo, parto y hitos del desarrollo normales',
      'Tía materna con antecedente de epilepsia benigna en la infancia',
      'Sin traumatismo craneal ni meningitis previa',
    ],
    symptoms: [
      'Episodios breves (8–12 s) y frecuentes de detención conductual y falta de respuesta',
      'Inicio y fin súbitos sin confusión posictal',
      'Leve parpadeo rítmico durante los episodios',
      'Descenso reciente del rendimiento escolar por interrupciones',
    ],
    examFindings: [
      { area: 'Exploración neurológica basal', finding: 'Completamente normal (pares craneales, motor, coordinación y lenguaje)' },
      {
        area: 'Prueba de hiperventilación (soplar un molinete 3 min)',
        finding:
          'Al minuto 2 detiene súbitamente el soplido, fija la mirada con parpadeo de ~3/s durante 10 segundos y no responde a su nombre; recupera el contacto instantáneamente sin recordar la palabra dicha',
        abnormal: true,
      },
    ],
    studies: [
      {
        id: 'aus-s1',
        name: 'Electroencefalograma (EEG) de vigilia con hiperventilación y fotoestimulación',
        costTime: '45 min · Moderado',
        result:
          'Actividad de fondo normal; múltiples descargas generalizadas, bilaterales, síncronas y simétricas de punta-onda a 3 Hz de 9–12 s, evocadas por hiperventilación.',
        essential: true,
      },
      {
        id: 'aus-s2',
        name: 'RM encefálica urgente',
        costTime: '60 min · Alto',
        result: 'No suele ser necesaria en epilepsia de ausencia infantil típica con EEG clásico y examen neurológico normal (se reserva para hallazgos atípicos o refractariedad).',
        essential: false,
      },
      {
        id: 'aus-s3',
        name: 'Panel de neuroimagen con contraste y punción lumbar',
        costTime: '90 min · Invasivo',
        result: 'No indicados; no existe fiebre ni sospecha de encefalopatía aguda.',
        essential: false,
      },
    ],
    evolution:
      'Tras iniciar etosuximida con seguimiento neuropediátrico y orientación escolar, las crisis desaparecieron en pocas semanas y su desempeño académico se recuperó.',
    hypotheses: [
      {
        id: 'aus-h1',
        label: 'Crisis generalizadas de ausencia típica (epilepsia de ausencia infantil)',
        quality: 'optima',
        points: 30,
        feedback:
          'Correcto. Episodios breves de inicio/fin abruptos sin estado posictal, múltiples al día, inducibles por hiperventilación y con patrón EEG de punta-onda generalizada de 3 Hz.',
      },
      {
        id: 'aus-h2',
        label: 'Epilepsia generalizada genética de la infancia (con crisis de ausencia)',
        quality: 'aceptable',
        points: 25,
        feedback:
          'Clasificación coherente con el marco ILAE; precisar epilepsia de ausencia infantil ajusta la selección terapéutica.',
      },
      {
        id: 'aus-h3',
        label: 'Crisis focal con alteración de la conciencia (lóbulo temporal)',
        quality: 'suboptima',
        points: 10,
        feedback:
          'Las crisis focales temporales suelen durar más (1–2 min), presentar aura, automatismos complejos y confusión posictal.',
      },
      {
        id: 'aus-h4',
        label: 'Ensoñación diurna / TDAH aislado',
        quality: 'inadecuada',
        points: 0,
        feedback:
          'La distracción del TDAH se interrumpe al tocar o llamar al niño, no se induce por hiperventilación ni produce punta-onda generalizada a 3 Hz.',
      },
    ],
    localizationOptions: [
      {
        id: 'aus-l1',
        label: 'Circuitos talamocorticales bilaterales (oscilación sincrónica difusa)',
        quality: 'optima',
        points: 30,
        feedback:
          'Exacto. Las crisis de ausencia típicas surgen de la sincronización patológica en bucles recíprocos entre el tálamo (canales de Ca²⁺ tipo T en el núcleo reticular talámico) y la corteza bilateral.',
      },
      {
        id: 'aus-l2',
        label: 'Red cerebral generalizada bilateral (sin foco único)',
        quality: 'aceptable',
        points: 25,
        feedback:
          'Correcto según la clasificación ILAE; destacar la participación talamocortical añade precisión fisiopatológica.',
      },
      {
        id: 'aus-l3',
        label: 'Hipocampo derecho exclusivamente',
        quality: 'suboptima',
        points: 10,
        feedback:
          'Un origen hipocampal unilateral correspondería a una crisis focal del lóbulo temporal mesial.',
      },
      {
        id: 'aus-l4',
        label: 'Cerebelo anterior',
        quality: 'inadecuada',
        points: 0,
        feedback:
          'El cerebelo no genera descargas corticales de punta-onda a 3 Hz ni desconexión súbita de la conciencia.',
      },
    ],
    managementOptions: [
      {
        id: 'aus-m1',
        label: 'Etosuximida como primera elección en ausencias típicas aisladas + educación familiar/escolar y medidas de seguridad (p. ej., supervisión en natación)',
        quality: 'optima',
        points: 30,
        feedback:
          'Óptimo. La etosuximida bloquea canales de Ca²⁺ tipo T talámicos y ofrece la mejor relación eficacia/tolerabilidad en ausencias puras sin crisis tonicoclónicas.',
      },
      {
        id: 'aus-m2',
        label: 'Ácido valproico o lamotrigina como alternativas de primera línea (especialmente si coexistieran crisis tonicoclónicas o intolerancia, siguiendo guías pediátricas)',
        quality: 'aceptable',
        points: 25,
        feedback:
          'Alternativas válidas; el valproico es muy eficaz aunque con mayor perfil de efectos atencionales/metabólicos (y estrictas restricciones en edad fértil), y lamotrigina tiene algo menor eficacia inicial pero buena tolerabilidad.',
      },
      {
        id: 'aus-m3',
        label: 'Carbamazepina o fenitoína',
        quality: 'inadecuada',
        points: 0,
        feedback:
          '¡Trampa clásica! Los bloqueadores de canales de Na⁺ de espectro estrecho (carbamazepina, oxcarbazepina, fenitoína) pueden empeorar las crisis de ausencia.',
      },
      {
        id: 'aus-m4',
        label: 'Observación sin tratamiento ni medidas de seguridad',
        quality: 'suboptima',
        points: 10,
        feedback:
          'Las ausencias frecuentes interfieren con el aprendizaje y conllevan riesgo de accidentes (agua, tráfico).',
      },
    ],
    differentials: [
      'Crisis focal con alteración de la conciencia',
      'Trastorno por déficit de atención e hiperactividad (TDAH) / ensoñación',
      'Ausencias atípicas (punta-onda lenta <2,5 Hz)',
    ],
    objectives: [
      'Distinguir crisis de ausencia típica de crisis focales y de distracción conductual.',
      'Reconocer la hiperventilación como provocador y el patrón EEG punta-onda generalizada de 3 Hz.',
      'Evitar fármacos bloqueadores de Na⁺ de espectro estrecho que agravan las ausencias.',
    ],
    finalExplanation:
      'En la epilepsia de ausencia infantil, la hiperexcitabilidad rítmica del circuito talamocortical (con participación central de canales de Ca²⁺ tipo T) genera complejos generalizados de punta-onda a 3 Hz. De acuerdo con la clasificación actualizada de la ILAE (2025), se encuadra dentro de las crisis generalizadas. Tiene un pronóstico globalmente favorable con tratamiento adecuado.',
    atlasQuery: 'Anterior nuclei of thalamus',
    refIds: ['ilae-2025', 'nbk-430765', 'nbk-563295'],
  },

  // ── UNIVERSITARIA (2 de 3 aquí) ─────────────────────────────────────────────
  {
    id: 'caso-acv-acm',
    title: 'Afasia brusca y hemiparesia derecha en código ictus',
    difficulty: 'universitaria',
    specialty: 'Neurovascular · Urgencias',
    patient: {
      name: 'Roberto Zambrano',
      age: 69,
      sex: 'Masculino',
      occupation: 'Contador jubilado',
    },
    chiefComplaint: '«De repente dejó de poder hablar bien y se le cayó la taza de la mano derecha hace 95 minutos».',
    history:
      'Su esposa refiere que a las 08:00 (última vez visto bien) desayunaba normalmente. A las 08:15 presentó dificultad súbita para articular y emitir frases, desviación de la comisura labial hacia la izquierda y debilidad severa del brazo derecho con menor compromiso de la pierna derecha. Llega a urgencias a las 09:50 (95 minutos de evolución). Diestro.',
    antecedents: [
      'Hipertensión arterial crónica de 12 años',
      'Fibrilación auricular paroxística diagnosticada hace 1 año; suspendió la anticoagulación por cuenta propia hace 3 meses',
      'Sin cirugías, sangrados recientes ni ACV previo',
    ],
    symptoms: [
      'Afasia motora no fluente de inicio brusco',
      'Debilidad faciobraquial derecha grave',
      'Debilidad crural derecha leve',
      'Desviación leve de la mirada conjugada hacia la izquierda',
    ],
    examFindings: [
      { area: 'Signos vitales', finding: 'TA 168/92 mmHg, FC 98 lpm (irregularmente irregular), T° 36,6 °C, SatO₂ 97 %', abnormal: true },
      { area: 'Glucemia capilar inmediata', finding: '124 mg/dL (descarta hipoglucemia simuladora)' },
      {
        area: 'Lenguaje',
        finding: 'Habla telegráfica, esforzada, escasas palabras («casa... bien»), repetición alterada; comprende órdenes simples y de 2 pasos (afasia de Broca)',
        abnormal: true,
      },
      {
        area: 'Oculomotricidad y cara',
        finding: 'Preferencia de mirada a la izquierda; parálisis facial central derecha (frente preservada)',
        abnormal: true,
      },
      {
        area: 'Motor derecho',
        finding: 'Brazo derecho 1/5, pierna derecha 4/5; hiperreflexia aún no establecida; reflejo plantar derecho extensor (Babinski)',
        abnormal: true,
      },
      { area: 'Escala NIHSS', finding: '11 puntos (déficit moderado incapacitante)', abnormal: true },
    ],
    studies: [
      {
        id: 'acv-s1',
        name: 'TC craneal simple (sin contraste) inmediata',
        costTime: '10 min · Moderado',
        result: 'Ausencia de hemorragia intracraneal; discreto borramiento insular izquierdo (ASPECTS 9).',
        essential: true,
      },
      {
        id: 'acv-s2',
        name: 'Angio-TC de vasos supraaórticos y polígono de Willis',
        costTime: '15 min · Moderado',
        result: 'Oclusión de la división superior (M2 proximal) de la arteria cerebral media izquierda con buenas colaterales.',
        essential: true,
      },
      {
        id: 'acv-s3',
        name: 'ECG de 12 derivaciones, hemograma, coagulación y troponina',
        costTime: '15 min · Bajo',
        result: 'Fibrilación auricular; INR 1,02, plaquetas 230 000/µL (no retrasar la trombólisis esperando coagulación si no toma anticoagulantes actuales).',
        essential: true,
      },
      {
        id: 'acv-s4',
        name: 'RM cerebral completa con espectroscopía antes de decidir tratamiento',
        costTime: '70 min · Alto',
        result: 'No indicada si retrasa la reperfusión en ventana estándar tras TC simple sin hemorragia.',
        essential: false,
      },
    ],
    evolution:
      'Tras verificar ausencia de contraindicaciones y TA <185/110 mmHg, recibió trombólisis intravenosa dentro de la ventana de 4,5 horas y evaluación neurointervencionista, con recuperación parcial importante a las 48 horas y posterior planificación de anticoagulación secundaria.',
    hypotheses: [
      {
        id: 'acv-h1',
        label: 'ACV isquémico agudo cardioembólico en territorio de ACM izquierda',
        quality: 'optima',
        points: 30,
        feedback:
          'Correcto. Inicio súbito, FA no anticoagulada, afasia de Broca + hemiparesia faciobraquial derecha y TC simple sin hemorragia.',
      },
      {
        id: 'acv-h2',
        label: 'ACV isquémico agudo hemisférico izquierdo en ventana de reperfusión',
        quality: 'aceptable',
        points: 25,
        feedback:
          'Diagnóstico operativo correcto; identificar la FA orienta la etiología cardioembólica y el perfil motor/afásico señala la ACM izquierda.',
      },
      {
        id: 'acv-h3',
        label: 'Hemorragia intraparenquimatosa izquierda',
        quality: 'suboptima',
        points: 10,
        feedback:
          'Clínicamente es indistinguible sin neuroimagen, pero la TC simple urgente ya descartó sangre aguda.',
      },
      {
        id: 'acv-h4',
        label: 'ACV en territorio de arteria cerebral anterior izquierda',
        quality: 'inadecuada',
        points: 0,
        feedback:
          'La ACA afecta predominantemente la pierna contralateral y suele asociar abulia, no hemiparesia faciobraquial con afasia de Broca.',
      },
    ],
    localizationOptions: [
      {
        id: 'acv-l1',
        label: 'Arteria cerebral media (ACM) izquierda, división superior (hemisferio dominante)',
        quality: 'optima',
        points: 30,
        feedback:
          'Exacto. Irriga el giro frontal inferior (área de Broca), los campos oculares frontales (la mirada «mira» a la lesión destructiva) y la porción lateral del giro precentral (cara y brazo).',
      },
      {
        id: 'acv-l2',
        label: 'Territorio cortical de la ACM izquierda',
        quality: 'aceptable',
        points: 25,
        feedback:
          'Correcto; precisar división superior explica la conservación relativa de la comprensión.',
      },
      {
        id: 'acv-l3',
        label: 'División inferior de la ACM izquierda',
        quality: 'suboptima',
        points: 10,
        feedback:
          'La división inferior produce típicamente afasia fluente de Wernicke (comprensión alterada) con mínima hemiparesia.',
      },
      {
        id: 'acv-l4',
        label: 'Arteria cerebral posterior izquierda',
        quality: 'inadecuada',
        points: 0,
        feedback:
          'Causaría hemianopsia homónima derecha y, en ocasiones, alexia sin agrafia.',
      },
    ],
    managementOptions: [
      {
        id: 'acv-m1',
        label: 'Activar trombólisis IV dentro de la ventana de 4,5 h (TA <185/110 mmHg, sin contraindicaciones) y coordinar valoración urgente de trombectomía mecánica según hallazgo de Angio-TC',
        quality: 'optima',
        points: 30,
        feedback:
          'Óptimo. La combinación de trombólisis temprana y valoración neurointervencionista rápida (en oclusión proximal accesible) maximiza la recuperación funcional.',
      },
      {
        id: 'acv-m2',
        label: 'Iniciar trombólisis IV urgente e ingresar a unidad de ictus con vigilancia neurológica estrecha (manteniendo TA ≤180/105 mmHg postratamiento)',
        quality: 'aceptable',
        points: 25,
        feedback:
          'Manejo sólido y válido, especialmente si la oclusión distal/M2 no cumple criterios locales de trombectomía mecánica.',
      },
      {
        id: 'acv-m3',
        label: 'Descender bruscamente la TA a 110/70 mmHg antes de la TC y esperar 24 h',
        quality: 'inadecuada',
        points: 0,
        feedback:
          'La hipotensión brusca compromete la perfusión de la penumbra isquémica dependiente de colaterales, y esperar pierde la ventana de reperfusión.',
      },
      {
        id: 'acv-m4',
        label: 'Administrar aspirina y heparina plena de inmediato sin valorar reperfusión',
        quality: 'suboptima',
        points: 10,
        feedback:
          'La anticoagulación plena inmediata no sustituye la reperfusión y aumenta el riesgo hemorrágico; la aspirina se difiere 24 h tras trombólisis.',
      },
    ],
    differentials: [
      'Hemorragia intraparenquimatosa',
      'Hipoglucemia aguda',
      'Parálisis posictal de Todd',
      'Migraña hemipléjica',
    ],
    objectives: [
      'Diferenciar el síndrome de división superior de la ACM izquierda (afasia de Broca + déficit faciobraquial) de ACA y división inferior.',
      'Aplicar la secuencia prioritaria del código ictus: hora de última vez visto bien, glucemia, NIHSS y TC simple urgente.',
      'Comprender las metas de presión arterial para proteger la penumbra isquémica.',
    ],
    finalExplanation:
      '«Tiempo es cerebro»: en un ACV isquémico de la división superior de la ACM izquierda se compromete el área motora del lenguaje (Broca) y la representación lateral del homúnculo motor (cara y brazo). La TC simple urgente descarta hemorragia; el objetivo en urgencias es rescatar la penumbra isquémica viable.',
    atlasQuery: 'Middle cerebral artery (M1-segment)',
    refIds: ['nbk-556132', 'nbk-499997', 'nbk-534861'],
  },
  {
    id: 'caso-em-neuritis',
    title: 'Visión borrosa dolorosa unilateral en una adulta joven',
    difficulty: 'universitaria',
    specialty: 'Enfermedades desmielinizantes',
    patient: {
      name: 'Lucía Herrera',
      age: 29,
      sex: 'Femenino',
      occupation: 'Arquitecta',
    },
    chiefComplaint: '«Desde hace cuatro días veo nublado y los colores apagados con el ojo izquierdo, y me duele al moverlo».',
    history:
      'Presenta disminución progresiva de la agudeza visual del ojo izquierdo en 4 días, con sensación de que el color rojo se ve «grisáceo» y dolor retroocular que empeora con la abducción y elevación ocular. Al interrogar antecedentes, recuerda un episodio hace 11 meses de hormigueo y adormecimiento en la pierna derecha durante 2 semanas que cedió espontáneamente. Refiere también mayor fatiga y ligera visión más borrosa tras duchas muy calientes (fenómeno de Uhthoff).',
    antecedents: [
      'Episodio sensitivo subagudo en miembro inferior derecho hace 11 meses (sin estudio previo)',
      'Sin fiebre, artralgias, úlceras orales ni enfermedades autoinmunes conocidas',
    ],
    symptoms: [
      'Pérdida visual subaguda monocular izquierda',
      'Discromatopsia (desaturación del rojo)',
      'Dolor ocular al movimiento',
      'Antecedente sensitivo previo en otro territorio',
      'Empeoramiento transitorio con el calor (Uhthoff)',
    ],
    examFindings: [
      { area: 'Agudeza visual', finding: 'Ojo derecho 20/20; ojo izquierdo 20/100', abnormal: true },
      { area: 'Visión cromática (Ishihara)', finding: 'OD 14/14; OI 4/14 (desaturación marcada del rojo)', abnormal: true },
      {
        area: 'Pupilas',
        finding: 'Isocóricas; defecto pupilar aferente relativo (pupila de Marcus Gunn) positivo en ojo izquierdo',
        abnormal: true,
      },
      { area: 'Fondo de ojo', finding: 'Papila izquierda de aspecto normal («el paciente no ve nada y el médico no ve nada»)' },
      { area: 'Motilidad ocular y resto', finding: 'Ducciones completas (dolorosas en OI); leve hiperreflexia rotuliana derecha 3+' },
    ],
    studies: [
      {
        id: 'em-s1',
        name: 'RM encefálica, de órbitas y médula cervical con y sin gadolinio',
        costTime: '75 min · Alto',
        result:
          'Hiperintensidad y realce del nervio óptico izquierdo retrobulbar. Cinco lesiones ovoides hiperintensas en T2/FLAIR periventriculares («dedos de Dawson»), una yuxtacortical frontal derecha con realce en anillo incompleto al gadolinio y una lesión cervical C4 dorsal antigua.',
        essential: true,
      },
      {
        id: 'em-s2',
        name: 'Analítica diferencial (vitamina B₁₂, VIH, sífilis, perfil autoinmune; anti-AQP4/MOG según criterio)',
        costTime: '2–5 días · Moderado',
        result: 'Descarta simuladores infecciosos, carenciales y trastorno del espectro neuromielitis óptica (anti-AQP4 negativo).',
        essential: true,
      },
      {
        id: 'em-s3',
        name: 'Punción lumbar (bandas oligoclonales)',
        costTime: '45 min · Invasivo',
        result: 'Bandas oligoclonales IgG positivas exclusivas en LCR (apoya síntesis intratecal).',
        essential: false,
      },
    ],
    evolution:
      'Recibió un ciclo corto de metilprednisolona en pulsos con recuperación significativa de la agudeza visual en semanas, e inició seguimiento en unidad de desmielinizantes para terapia modificadora de la enfermedad.',
    hypotheses: [
      {
        id: 'em-h1',
        label: 'Esclerosis múltiple remitente-recurrente (debut diagnóstico con neuritis óptica retrobulbar izquierda)',
        quality: 'optima',
        points: 30,
        feedback:
          'Correcto. Demuestra diseminación en espacio (periventricular, yuxtacortical, medular) y en tiempo (lesiones captantes y no captantes simultáneas, además del brote previo).',
      },
      {
        id: 'em-h2',
        label: 'Neuritis óptica inflamatoria desmielinizante (sospecha alta de enfermedad desmielinizante del SNC)',
        quality: 'aceptable',
        points: 25,
        feedback:
          'Acertado antes de revisar la RM; al integrar los hallazgos radiológicos se cumplen criterios de esclerosis múltiple remitente-recurrente.',
      },
      {
        id: 'em-h3',
        label: 'Neuropatía óptica isquémica anterior arterítica',
        quality: 'suboptima',
        points: 10,
        feedback:
          'Suele ocurrir en mayores de 50–60 años, con inicio brusco indoloro y edema pálido de papila.',
      },
      {
        id: 'em-h4',
        label: 'Conjuntivitis alérgica',
        quality: 'inadecuada',
        points: 0,
        feedback:
          'No produce pérdida grave de agudeza visual, discromatopsia ni defecto pupilar aferente relativo.',
      },
    ],
    localizationOptions: [
      {
        id: 'em-l1',
        label: 'Nervio óptico izquierdo (retrobulbar, II par) + múltiples focos de sustancia blanca del SNC',
        quality: 'optima',
        points: 30,
        feedback:
          'Exacto. El DPAR izquierdo confirma lesión prequiasmática aferente; el fondo de ojo normal indica compromiso retrobulbar; la RM muestra lesiones multifocales del SNC.',
      },
      {
        id: 'em-l2',
        label: 'Nervio óptico izquierdo (prequiasmático)',
        quality: 'aceptable',
        points: 25,
        feedback:
          'Correcto para el brote actual; recordar que la EM es una patología desmielinizante multifocal del SNC.',
      },
      {
        id: 'em-l3',
        label: 'Quiasma óptico central',
        quality: 'suboptima',
        points: 10,
        feedback:
          'Una lesión quiasmática produciría hemianopsia bitemporal, no pérdida monocular con DPAR marcado.',
      },
      {
        id: 'em-l4',
        label: 'Nervio oculomotor izquierdo (III)',
        quality: 'inadecuada',
        points: 0,
        feedback:
          'El III par causa defecto eferente (midriasis, ptosis, diplopía), no DPAR ni pérdida visual.',
      },
    ],
    managementOptions: [
      {
        id: 'em-m1',
        label: 'Pulso corto de corticoides en dosis altas (p. ej., metilprednisolona IV o equivalente oral de alta dosis) para acelerar recuperación + derivación para terapia modificadora de la enfermedad',
        quality: 'optima',
        points: 30,
        feedback:
          'Óptimo. Los pulsos aceleran la recuperación funcional del brote y la terapia modificadora reduce brotes futuros y acumulación de discapacidad.',
      },
      {
        id: 'em-m2',
        label: 'Pulso de metilprednisolona IV en el brote agudo y estudio completo antes de definir la terapia modificadora a largo plazo',
        quality: 'aceptable',
        points: 25,
        feedback:
          'Válido y prudente mientras se completan serologías pretratamiento y se discuten opciones con la paciente.',
      },
      {
        id: 'em-m3',
        label: 'Prednisona oral a dosis bajas en monoterapia',
        quality: 'inadecuada',
        points: 0,
        feedback:
          'La prednisona oral a dosis bajas en monoterapia se ha asociado a mayor tasa de recurrencia de neuritis óptica y debe evitarse.',
      },
      {
        id: 'em-m4',
        label: 'Antibiótico tópico ocular y alta sin estudio',
        quality: 'suboptima',
        points: 10,
        feedback:
          'Ignora un signo neurológico central (DPAR) y el diagnóstico de enfermedad desmielinizante.',
      },
    ],
    differentials: [
      'Trastorno del espectro de neuromielitis óptica (AQP4)',
      'Enfermedad asociada a anticuerpos MOG (MOGAD)',
      'Neurosarcoidosis o vasculitis del SNC',
      'Neuropatía óptica isquémica o compresiva',
    ],
    objectives: [
      'Reconocer la tríada clínica de la neuritis óptica (pérdida visual/discromatopsia, dolor al movimiento y DPAR).',
      'Entender el concepto de diseminación en espacio y tiempo en RM (FLAIR y gadolinio).',
      'Diferenciar el manejo del brote agudo de la prevención a largo plazo con terapias modificadoras.',
    ],
    finalExplanation:
      'La esclerosis múltiple es una enfermedad inflamatoria, desmielinizante y neurodegenerativa inmunomediada del SNC (mielina de oligodendrocitos, incluido el II par). El fenómeno de Uhthoff se explica porque el aumento de temperatura dificulta la conducción saltatoria en axones desmielinizados.',
    atlasQuery: 'Optic nerve (II)',
    refIds: ['nbk-499849', 'nbk-470353', 'nbk-585066'],
  },
  {
    id: 'caso-polineuropatia-dm',
    title: 'Ardor plantar y pérdida de vibración en «calcetín»',
    difficulty: 'universitaria',
    specialty: 'Sistema nervioso periférico · Neurología metabólica',
    patient: {
      name: 'Carmen Morales',
      age: 61,
      sex: 'Femenino',
      occupation: 'Comerciante',
    },
    chiefComplaint: '«Siento como si caminara sobre algodón y en las noches me arden mucho las plantas de los pies».',
    history:
      'Evolución progresiva y simétrica durante 18 meses de hormigueo y dolor quemante en ambos dedos de los pies, que ascendió lentamente hasta los tobillos. El ardor empeora en reposo nocturno con el roce de las sábanas (alodinia). Hace 3 semanas notó una pequeña ampolla indolora en la planta del pie derecho. Niega debilidad brusca, dolor lumbar irradiado, incontinencia de esfínteres o síntomas en las manos.',
    antecedents: [
      'Diabetes mellitus tipo 2 de 14 años de evolución con control glucémico irregular',
      'Hipertensión arterial y dislipidemia',
      'No consume alcohol en exceso ni recibe quimioterapia; metformina desde hace 6 años',
    ],
    symptoms: [
      'Parestesias y dolor urente simétrico distal en pies y tobillos («en calcetín»)',
      'Hipoestesia plantar con riesgo de lesiones indoloras',
      'Alodinia nocturna',
      'Sin síntomas esfinterianos ni nivel sensitivo en tronco',
    ],
    examFindings: [
      { area: 'Inspección de pies', finding: 'Piel seca, callosidad metatarsiana derecha; pulsos pedios presentes y simétricos' },
      {
        area: 'Sensibilidad multimodal',
        finding:
          'Disminución simétrica de vibración (diapasón 128 Hz), sensibilidad termoalgésica y prueba del monofilamento de 10 g hasta los maléolos; rodillas y manos normales',
        abnormal: true,
      },
      { area: 'Reflejos osteotendinosos', finding: 'Aquíleos ausentes (0) bilateralmente; rotulianos 2+ simétricos; plantares flexores', abnormal: true },
      { area: 'Fuerza muscular', finding: 'Leve debilidad (4+/5) en extensores de dedos de los pies; proximal 5/5 simétrica' },
      { area: 'Marcha y Romberg', finding: 'Marcha estable con ojos abiertos; discreta inestabilidad al cerrar ojos' },
    ],
    studies: [
      {
        id: 'pnd-s1',
        name: 'HbA1c, glucemia, función renal y perfil lipídico',
        costTime: '1 día · Bajo',
        result: 'HbA1c 9,1 % (control subóptimo); glucemia en ayunas 196 mg/dL; TFGe 72 mL/min.',
        essential: true,
      },
      {
        id: 'pnd-s2',
        name: 'Cribado de causas tratables alternativas (vitamina B₁₂, TSH, hemograma, electroforesis de proteínas)',
        costTime: '2 días · Bajo-Moderado',
        result: 'TSH normal; vitamina B₁₂ limítrofe-normal (360 pg/mL; importante vigilar por uso crónico de metformina); sin pico monoclonal.',
        essential: true,
      },
      {
        id: 'pnd-s3',
        name: 'Estudios de conducción nerviosa (ECN)',
        costTime: '45 min · Moderado',
        result: 'No obligatorios en presentación diabética típica simétrica; de hacerse, muestran polineuropatía axonal sensitivomotora distal.',
        essential: false,
      },
    ],
    evolution:
      'Con intensificación progresiva del control metabólico, terapia de primera línea para dolor neuropático y educación diaria de cuidado del pie, disminuyó el ardor nocturno y se previnieron úlceras.',
    hypotheses: [
      {
        id: 'pnd-h1',
        label: 'Polineuropatía sensitivomotora diabética distal simétrica (dependiente de longitud)',
        quality: 'optima',
        points: 30,
        feedback:
          'Correcto. Patrón insidioso, simétrico, en «calcetín», con afectación de fibras finas (ardor/termoalgesia) y gruesas (vibración/arreflexia aquílea) en paciente con DM2 mal controlada.',
      },
      {
        id: 'pnd-h2',
        label: 'Polineuropatía periférica distal simétrica (etiología diabética probable, descartando déficit de B₁₂ asociado)',
        quality: 'aceptable',
        points: 25,
        feedback:
          'Excelente razonamiento prudente: en DM2 tratada con metformina es un diagnóstico de exclusión y siempre debe revisarse la vitamina B₁₂.',
      },
      {
        id: 'pnd-h3',
        label: 'Síndrome de Guillain-Barré',
        quality: 'suboptima',
        points: 10,
        feedback:
          'El SGB evoluciona en días a semanas (agudo) con debilidad ascendente prominente y arreflexia global, no en 18 meses con predominio sensitivo distal.',
      },
      {
        id: 'pnd-h4',
        label: 'Síndrome de cola de caballo',
        quality: 'inadecuada',
        points: 0,
        feedback:
          'La cola de caballo cursa con anestesia en silla de montar, dolor radicular severo y disfunción vesical/esfinteriana, todos ausentes.',
      },
    ],
    localizationOptions: [
      {
        id: 'pnd-l1',
        label: 'Axones periféricos más largos (fibras finas y gruesas), afectación simétrica dependiente de longitud',
        quality: 'optima',
        points: 30,
        feedback:
          'Exacto. Los axones más largos (extremidades inferiores) son los más vulnerables al daño metabólico y microvascular; por ello el déficit comienza en los pies y solo después alcanza las manos («guante»).',
      },
      {
        id: 'pnd-l2',
        label: 'Nervios periféricos distales bilaterales',
        quality: 'aceptable',
        points: 25,
        feedback:
          'Correcto; añadir el concepto «dependiente de longitud» explica el gradiente distal-proximal.',
      },
      {
        id: 'pnd-l3',
        label: 'Médula espinal torácica',
        quality: 'suboptima',
        points: 10,
        feedback:
          'Produciría nivel sensitivo en el tronco, signos de NMS (hiperreflexia, Babinski) y afectación esfinteriana.',
      },
      {
        id: 'pnd-l4',
        label: 'Unión neuromuscular',
        quality: 'inadecuada',
        points: 0,
        feedback:
          'No causa pérdida sensitiva ni arreflexia aquílea.',
      },
    ],
    managementOptions: [
      {
        id: 'pnd-m1',
        label: 'Optimización gradual del control glucémico y factores cardiovasculares + cuidado preventivo diario del pie + modulador del dolor neuropático de primera línea (p. ej., duloxetina o pregabalina/gabapentina) según perfil',
        quality: 'optima',
        points: 30,
        feedback:
          'Óptimo. Aborda progresión, prevención de pie diabético y alivio sintomático; además se descartan causas coexistentes como déficit de B₁₂.',
      },
      {
        id: 'pnd-m2',
        label: 'Control glucémico gradual + educación del pie + antidepresivo tricíclico (p. ej., amitriptilina si no hay contraindicación cardíaca/anticolinérgica) o duloxetina',
        quality: 'aceptable',
        points: 25,
        feedback:
          'Alternativa válida de primera línea; los tricíclicos exigen cautela especial en mayores de 60 años por efectos anticolinérgicos y ortostatismo.',
      },
      {
        id: 'pnd-m3',
        label: 'Iniciar opioides potentes diarios como primera elección',
        quality: 'inadecuada',
        points: 0,
        feedback:
          'Los opioides se desaconsejan como primera línea por escaso beneficio sostenido en dolor neuropático y alto riesgo de dependencia y efectos adversos.',
      },
      {
        id: 'pnd-m4',
        label: 'Reducir bruscamente la HbA1c en pocos días con insulina agresiva',
        quality: 'suboptima',
        points: 10,
        feedback:
          'Un descenso demasiado rápido de la HbA1c puede paradójicamente precipitar neuritis inducida por tratamiento y empeorar la retinopatía.',
      },
    ],
    differentials: [
      'Déficit de vitamina B₁₂ (asociado a metformina)',
      'Neuropatía alcohólica',
      'Neuropatía asociada a gammapatía monoclonal',
      'Hipotiroidismo',
      'Neuropatía urémica',
    ],
    objectives: [
      'Reconocer el patrón dependiente de longitud («calcetín») y distinguir compromiso de fibras finas y gruesas.',
      'Recordar la necesidad de descartar causas tratables coexistentes (especialmente vitamina B₁₂ en usuarios de metformina).',
      'Integrar control metabólico gradual, cuidado del pie y fármacos de primera línea para dolor neuropático.',
    ],
    finalExplanation:
      'La hiperglucemia crónica, el estrés oxidativo y la microangiopatía de los vasa nervorum dañan preferentemente los axones periféricos más largos. La arreflexia aquílea y la hipoestesia en monofilamento identifican alto riesgo de ulceración plantar indolora.',
    refIds: ['nbk-542220', 'openstax-13-4', 'nbk-544267'],
  },

  // ── AVANZADA (3) ────────────────────────────────────────────────────────────
  {
    id: 'caso-guillain-barre',
    title: 'Debilidad ascendente progresiva y arreflexia global',
    difficulty: 'avanzada',
    specialty: 'Urgencias neuromusculares',
    patient: {
      name: 'Javier Ortiz',
      age: 38,
      sex: 'Masculino',
      occupation: 'Ingeniero civil',
    },
    chiefComplaint: '«Hace cinco días empecé a tropezar y hoy ya casi no puedo levantarme ni subir las manos».',
    history:
      'Hace 2 semanas padeció un cuadro de diarrea acuosa y febrícula autolimitado durante 4 días. Hace 5 días notó hormigueo leve en los dedos de los pies seguido de debilidad simétrica en ambas piernas que progresó hacia los muslos y, desde ayer, a los brazos. Hoy refiere leve sensación de falta de aire al hablar en frases largas y dolor lumbar sordo. Niega fiebre actual, nivel sensitivo en el tronco o retención urinaria.',
    antecedents: [
      'Gastroenteritis aguda hace 14 días',
      'Sin enfermedades previas ni consumo de fármacos',
    ],
    symptoms: [
      'Debilidad simétrica ascendente progresiva en 5 días',
      'Parestesias distales leves',
      'Disnea leve con esfuerzo vocal (signo de alarma respiratorio)',
      'Sin fiebre ni disfunción esfinteriana',
    ],
    examFindings: [
      { area: 'Signos vitales', finding: 'TA fluctuante (148/90 a 112/68 mmHg), FC 106 lpm, FR 22 rpm, T° 36,7 °C, SatO₂ 97 %', abnormal: true },
      { area: 'Pares craneales', finding: 'Leve diparesia facial bilateral (dificultad para inflar mejillas); deglución preservada pero vigilada', abnormal: true },
      { area: 'Fuerza muscular', finding: 'MMII 2/5 proximal y distal; MMSS 4/5; flexores del cuello 3+/5', abnormal: true },
      { area: 'Reflejos osteotendinosos', finding: 'Arreflexia global (0 en aquíleos, rotulianos, bicipitales y tricipitales); plantares mudos', abnormal: true },
      { area: 'Sensibilidad', finding: 'Mínima hipoestesia distal al tacto; sin nivel sensitivo en el tronco' },
      { area: 'Pruebas respiratorias a pie de cama', finding: 'Capacidad vital forzada (CVF) 22 mL/kg (descendiendo); cuenta en una sola respiración: 17', abnormal: true },
    ],
    studies: [
      {
        id: 'sgb-s1',
        name: 'Monitorización seriada de mecánica respiratoria (CVF, NIF/PIM) y telemetría cardíaca',
        costTime: 'Inmediato · Bajo',
        result: 'CVF en límite inferior (alerta si <20 mL/kg, «regla 20/30/40»); labilidad autonómica en telemetría.',
        essential: true,
      },
      {
        id: 'sgb-s2',
        name: 'Electrolitos séricos urgentes (K⁺, Mg²⁺, PO₄³⁻) y gasometría si procede',
        costTime: '20 min · Bajo',
        result: 'K⁺ 4,2 mEq/L, Mg²⁺ normal (descarta parálisis hipopotasémica).',
        essential: true,
      },
      {
        id: 'sgb-s3',
        name: 'Punción lumbar (análisis de LCR)',
        costTime: '45 min · Invasivo',
        result: 'Disociación albúmino-citológica: proteínas 138 mg/dL, leucocitos 3 células/µL, glucosa normal. (Nota: en la 1.ª semana las proteínas pueden ser aún normales y no descartan el diagnóstico).',
        essential: true,
      },
      {
        id: 'sgb-s4',
        name: 'Estudios de conducción nerviosa (ECN)',
        costTime: '45 min · Moderado',
        result: 'Prolongación de latencias distales y ausencia de ondas F, compatible con polirradiculoneuropatía desmielinizante inflamatoria aguda (AIDP).',
        essential: false,
      },
    ],
    evolution:
      'Ingresado en unidad de cuidados monitorizados/UCI, recibió inmunoglobulina intravenosa (IGIV) con vigilancia estrecha de la CVF y la presión arterial. La progresión se estabilizó al día 10 y logró recuperación motora progresiva con rehabilitación.',
    hypotheses: [
      {
        id: 'sgb-h1',
        label: 'Síndrome de Guillain-Barré (polirradiculoneuropatía desmielinizante inflamatoria aguda, AIDP)',
        quality: 'optima',
        points: 30,
        feedback:
          'Correcto. Antecedente posinfeccioso (frecuentemente Campylobacter jejuni), parálisis flácida ascendente simétrica con arreflexia global, diparesia facial, disautonomía y disociación albúmino-citológica.',
      },
      {
        id: 'sgb-h2',
        label: 'Polirradiculoneuropatía aguda posinfecciosa inmunomediada',
        quality: 'aceptable',
        points: 25,
        feedback:
          'Correcto en marco fisiopatológico; corresponde al síndrome de Guillain-Barré.',
      },
      {
        id: 'sgb-h3',
        label: 'Mielitis transversa aguda',
        quality: 'suboptima',
        points: 10,
        feedback:
          'La mielitis suele cursar con nivel sensitivo definido en el tronco, disfunción vesical temprana y, en LCR, pleocitosis; además no explica diparesia facial.',
      },
      {
        id: 'sgb-h4',
        label: 'Miastenia grave',
        quality: 'inadecuada',
        points: 0,
        feedback:
          'La miastenia preserva los reflejos osteotendinosos, no causa parestesias ni disociación albúmino-citológica.',
      },
    ],
    localizationOptions: [
      {
        id: 'sgb-l1',
        label: 'Raíces nerviosas y nervios periféricos (mielina de células de Schwann / axones periféricos)',
        quality: 'optima',
        points: 30,
        feedback:
          'Exacto. El mimetismo molecular posinfeccioso dirige una respuesta inmune contra las vainas de mielina (o gangliósidos axonales) de las raíces y nervios periféricos, aboliendo los reflejos.',
      },
      {
        id: 'sgb-l2',
        label: 'Sistema nervioso periférico difuso (neurona motora inferior)',
        quality: 'aceptable',
        points: 25,
        feedback:
          'Correcto; precisar raíces y mielina periférica explica la elevación proteica del LCR y la ausencia precoz de ondas F.',
      },
      {
        id: 'sgb-l3',
        label: 'Oligodendrocitos de la sustancia blanca cerebral',
        quality: 'suboptima',
        points: 10,
        feedback:
          'Eso corresponde al SNC (como la EM), no al SNP (células de Schwann).',
      },
      {
        id: 'sgb-l4',
        label: 'Asta anterior aislada con preservación sensitiva',
        quality: 'inadecuada',
        points: 0,
        feedback:
          'Aunque produce parálisis flácida, no explica las parestesias ni la disautonomía típica ni el patrón desmielinizante.',
      },
    ],
    managementOptions: [
      {
        id: 'sgb-m1',
        label: 'Ingreso a unidad con capacidad de UCI, monitorización frecuente de CVF/NIF y ECG (telemetría), e iniciar inmunoglobulina intravenosa (IGIV) temprana',
        quality: 'optima',
        points: 30,
        feedback:
          'Óptimo. La prioridad vital es anticipar la insuficiencia respiratoria (la pulsioximetría cae tarde; se vigila CVF/NIF) y la disautonomía, junto con terapia inmunomoduladora eficaz.',
      },
      {
        id: 'sgb-m2',
        label: 'Ingreso monitorizado (CVF/NIF/telemetría) e iniciar plasmaféresis temprana como alternativa de eficacia equivalente a la IGIV',
        quality: 'aceptable',
        points: 25,
        feedback:
          'Alternativa plenamente válida con eficacia equivalente a la IGIV; no debe combinarse rutinariamente plasmaféresis seguida de IGIV.',
      },
      {
        id: 'sgb-m3',
        label: 'Administrar corticoides sistémicos en monoterapia',
        quality: 'inadecuada',
        points: 0,
        feedback:
          'Los corticoides solos NO son eficaces en el síndrome de Guillain-Barré (diferencia clave frente a la EM y la CIDP).',
      },
      {
        id: 'sgb-m4',
        label: 'Alta domiciliaria con seguimiento en 1 semana porque la SatO₂ actual es 97 %',
        quality: 'inadecuada',
        points: 0,
        feedback:
          'Error grave: la hipoxemia aparece muy tarde en el fallo neuromuscular respiratorio; el paciente está progresando y tiene CVF limítrofe.',
      },
    ],
    differentials: [
      'Mielitis transversa aguda / compresión medular en shock medular',
      'Botulismo (debilidad descendente, midriasis)',
      'Miastenia grave',
      'Parálisis hipopotasémica periódica',
      'Miopatía o polineuropatía del paciente crítico',
    ],
    objectives: [
      'Reconocer la tríada clínica de SGB (debilidad ascendente simétrica, arreflexia y antecedente posinfeccioso) y la disociación albúmino-citológica.',
      'Aplicar la vigilancia de mecánica respiratoria (CVF/NIF, «regla 20/30/40») sin confiarse en la SatO₂.',
      'Saber que IGIV y plasmaféresis tienen eficacia equivalente y que los corticoides en monoterapia no sirven en SGB.',
    ],
    finalExplanation:
      'El síndrome de Guillain-Barré es la causa más frecuente de parálisis flácida aguda. Las dos principales causas de mortalidad aguda son la insuficiencia respiratoria neuromuscular y las arritmias/labilidad autonómica. Recuerda: en caso de intubación, evitar succinilcolina por riesgo de hiperpotasemia grave.',
    refIds: ['nbk-542220', 'openstax-13-4', 'nbk-544267'],
  },
  {
    id: 'caso-hematoma-epidural',
    title: 'Deterioro brusco tras intervalo lúcido en un ciclista',
    difficulty: 'avanzada',
    specialty: 'Neurotrauma · Urgencias neuroquirúrgicas',
    patient: {
      name: 'Andrés Castillo',
      age: 24,
      sex: 'Masculino',
      occupation: 'Ciclista aficionado',
    },
    chiefComplaint: '«Se golpeó la sien derecha al caer de la bicicleta, habló bien un rato y ahora casi no despierta».',
    history:
      'Hace 2 horas sufrió caída en bicicleta sin casco, golpeándose la región temporoparietal derecha. Perdió la conciencia brevemente (~1 minuto), se incorporó orientado y conversando (intervalo lúcido de ~90 minutos). Posteriormente presentó cefalea progresiva intensa, tres vómitos en proyectil y deterioro rápido del nivel de conciencia en ambulancia.',
    antecedents: [
      'Sano previamente; sin anticoagulantes ni discrasias sanguíneas',
      'Traumatismo craneoencefálico cerrado de alta energía sin casco',
    ],
    symptoms: [
      'Pérdida breve de conciencia inicial seguida de intervalo lúcido',
      'Cefalea progresiva y vómitos',
      'Deterioro rápido del estado de conciencia',
      'Asimetría pupilar de reciente aparición',
    ],
    examFindings: [
      { area: 'Signos vitales', finding: 'TA 168/94 mmHg, FC 52 lpm (bradicardia), FR 12 rpm irregular (tríada de Cushing incipiente), SatO₂ 95 %', abnormal: true },
      { area: 'Escala de coma de Glasgow', finding: 'GCS 9 (O2 V2 M5): abre ojos al dolor, sonidos incomprensibles, localiza dolor con mano derecha', abnormal: true },
      { area: 'Cráneo', finding: 'Hematoma subgaleal en región temporal derecha (pterion); sin otorraquia', abnormal: true },
      { area: 'Pupilas', finding: 'Anisocoria marcada: pupila derecha 6 mm fija arreactiva; pupila izquierda 3 mm reactiva', abnormal: true },
      { area: 'Motor', finding: 'Hemiparesia izquierda (2/5); reflejo plantar izquierdo extensor', abnormal: true },
    ],
    studies: [
      {
        id: 'hed-s1',
        name: 'TC craneal simple (sin contraste) inmediata (prioridad absoluta tras ABCDE)',
        costTime: '10 min · Moderado',
        result:
          'Colección extraaxial hiperdensa de morfología biconvexa (lenticular) temporoparietal derecha de 24 mm de espesor que no cruza líneas de sutura, fractura lineal del hueso temporal derecho, borramiento de cisternas basales y desviación de línea media de 11 mm hacia la izquierda.',
        essential: true,
      },
      {
        id: 'hed-s2',
        name: 'Grupo sanguíneo, pruebas cruzadas, hemograma, coagulación y glucemia',
        costTime: '15 min · Bajo',
        result: 'Glucemia 134 mg/dL, hemoglobina 14,1 g/dL, INR 1,0, plaquetas 250 000/µL.',
        essential: true,
      },
      {
        id: 'hed-s3',
        name: 'Punción lumbar para medir presión de apertura',
        costTime: '45 min · Invasivo',
        result: 'ABSOLUTAMENTE CONTRAINDICADA ante sospecha de masa intracraneal o herniación.',
        essential: false,
      },
    ],
    evolution:
      'Tras manejo inmediato de vía aérea, medidas antiedema osmóticas puente y craneotomía descompresiva/evacuación quirúrgica urgente del hematoma epidural, el paciente recuperó progresivamente el nivel de conciencia sin secuelas motoras mayores.',
    hypotheses: [
      {
        id: 'hed-h1',
        label: 'Hematoma epidural agudo derecho con herniación uncal incipiente',
        quality: 'optima',
        points: 30,
        feedback:
          'Correcto. Trauma en pterion, intervalo lúcido, GCS en caída, anisocoria ipsilateral (III par derecho), hemiparesia contralateral, tríada de Cushing y lesión biconvexa hiperdensa en TC.',
      },
      {
        id: 'hed-h2',
        label: 'Hematoma intracraneal traumático agudo con síndrome de hipertensión intracraneal y herniación',
        quality: 'aceptable',
        points: 25,
        feedback:
          'Razonamiento de emergencia válido antes de la TC; la morfología biconvexa que respeta suturas confirma el compartimento epidural.',
      },
      {
        id: 'hed-h3',
        label: 'Hematoma subdural crónico',
        quality: 'suboptima',
        points: 10,
        feedback:
          'El hematoma subdural crónico es hipodenso, en semiluna (cóncavo-convexo), cruza suturas y suele presentarse de forma subaguda en adultos mayores.',
      },
      {
        id: 'hed-h4',
        label: 'Conmoción cerebral leve',
        quality: 'inadecuada',
        points: 0,
        feedback:
          'La anisocoria arreactiva, GCS 9 y tríada de Cushing indican emergencia neuroquirúrgica vital.',
      },
    ],
    localizationOptions: [
      {
        id: 'hed-l1',
        label: 'Espacio epidural temporoparietal derecho (rotura de la arteria meníngea media) comprimiendo el III par derecho y pedúnculo cerebral',
        quality: 'optima',
        points: 30,
        feedback:
          'Exacto. Entre la tabla interna ósea y la duramadre; la sangre arterial a alta presión expande la colección biconvexa y empuja el uncus temporal derecho sobre el III par ipsilateral (midriasis) y el tracto corticoespinal (hemiparesia izquierda).',
      },
      {
        id: 'hed-l2',
        label: 'Espacio epidural derecho con herniación transtentorial',
        quality: 'aceptable',
        points: 25,
        feedback:
          'Correcto; recordar la arteria meníngea media en la región del pterion explica la rápida expansión.',
      },
      {
        id: 'hed-l3',
        label: 'Espacio subdural derecho (venas puente corticales)',
        quality: 'suboptima',
        points: 10,
        feedback:
          'Corresponde al hematoma subdural (forma de semiluna que sí cruza suturas pero no la hoz).',
      },
      {
        id: 'hed-l4',
        label: 'Fosa posterior infratentorial izquierda',
        quality: 'inadecuada',
        points: 0,
        feedback:
          'No explica la fractura temporal derecha, la midriasis derecha ni la colección supratentorial.',
      },
    ],
    managementOptions: [
      {
        id: 'hed-m1',
        label: 'ABCDE con protección de vía aérea (y columna cervical), elevación cefálica 30°, evitar hipoxia/hipotensión, terapia hiperosmolar puente (manitol o solución salina hipertónica) y evacuación neuroquirúrgica urgente',
        quality: 'optima',
        points: 30,
        feedback:
          'Óptimo. La cirugía descompresiva/evacuación inmediata salva la vida y la función neurológica; la terapia hiperosmolar gana tiempo sin retrasar el quirófano.',
      },
      {
        id: 'hed-m2',
        label: 'Estabilización ABCDE, aviso inmediato a neurocirugía para evacuación urgente, solución salina hipertónica puente e hiperventilación leve solo transitoria si hernia inminente',
        quality: 'aceptable',
        points: 25,
        feedback:
          'Manejo de rescate válido; recordar que la hiperventilación solo se usa brevemente como puente porque la vasoconstricción excesiva puede inducir isquemia.',
      },
      {
        id: 'hed-m3',
        label: 'Observación en sala general y repetir TC en 24 horas',
        quality: 'inadecuada',
        points: 0,
        feedback:
          'Con signos de herniación, espesor >15 mm y desviación >5 mm, el manejo expectante es potencialmente letal.',
      },
      {
        id: 'hed-m4',
        label: 'Administrar corticoides en dosis altas y realizar punción lumbar',
        quality: 'inadecuada',
        points: 0,
        feedback:
          'Los corticoides están contraindicados en TCE agudo y la punción lumbar precipitaría una herniación fatal.',
      },
    ],
    differentials: [
      'Hematoma subdural agudo',
      'Hemorragia intraparenquimatosa traumática / contusión',
      'Hemorragia subaracnoidea traumática',
      'Lesión axonal difusa',
    ],
    objectives: [
      'Reconocer los signos de herniación uncal (midriasis ipsilateral arreactiva + hemiparesia contralateral) y la tríada de Cushing.',
      'Diferenciar en TC simple el hematoma epidural (biconvexo, arterial, no cruza suturas) del subdural (semiluna, venoso).',
      'Priorizar la evacuación neuroquirúrgica urgente y las medidas puente de control de la PIC.',
    ],
    finalExplanation:
      'El hematoma epidural agudo suele producirse por laceración de la arteria meníngea media tras fractura del hueso temporal (pterion). La adherencia firme de la duramadre a las suturas craneales le confiere su clásica forma biconvexa. Aunque el intervalo lúcido es emblemático, no aparece en todos los pacientes.',
    atlasQuery: 'Tentorium cerebelli',
    refIds: ['nbk-557861', 'nbk-513298', 'nbk-559173'],
  },
  {
    id: 'caso-miastenia',
    title: 'Ptosis y visión doble fluctuantes que empeoran por la tarde',
    difficulty: 'avanzada',
    specialty: 'Enfermedades neuromusculares · Unión neuromuscular',
    patient: {
      name: 'Patricia Naranjo',
      age: 42,
      sex: 'Femenino',
      occupation: 'Abogada',
    },
    chiefComplaint: '«Por la mañana estoy bien, pero al atardecer se me cae el párpado derecho, veo doble y se me cansa la mandíbula».',
    history:
      'Desde hace 3 meses nota caída asimétrica del párpado derecho (y ocasionalmente del izquierdo) junto con diplopía binocular que desaparece al tapar cualquiera de los dos ojos. Los síntomas son mínimos al despertar y empeoran claramente tras leer, conducir o al final del día. En las últimas 2 semanas añade voz ligeramente nasal durante audiencias largas y fatiga al masticar alimentos firmes. Niega dolor ocular, parestesias o disnea en reposo.',
    antecedents: [
      'Tiroiditis autoinmune leve',
      'Sin fiebre, dolor ni traumatismo',
    ],
    symptoms: [
      'Ptosis asimétrica fluctuante y fatigable',
      'Diplopía binocular fatigable',
      'Disfonía nasal y fatiga masticatoria (compromiso bulbar)',
      'Respeto sensitivo completo',
    ],
    examFindings: [
      {
        area: 'Párpados y oculomotricidad',
        finding:
          'Ptosis derecha leve que empeora marcadamente tras mantener la mirada hacia arriba 45 s; leve limitación asimétrica de aducción que no corresponde a un solo par craneal',
        abnormal: true,
      },
      { area: 'Pupilas', finding: 'Isocóricas de 3 mm y normorreactivas (pupilas respetadas)' },
      { area: 'Prueba del hielo (ice pack test)', finding: 'Tras aplicar bolsa fría 2 min sobre el párpado derecho, la hendidura palpebral mejora >2 mm', abnormal: true },
      { area: 'Voz y motor', finding: 'Voz ligeramente nasal al contar hasta 50; abducción de hombros 5/5 (4+/5 tras repetición)', abnormal: true },
      { area: 'Reflejos y sensibilidad', finding: 'Reflejos osteotendinosos 2+ simétricos; sensibilidad íntegra' },
    ],
    studies: [
      {
        id: 'mg-s1',
        name: 'Anticuerpos séricos anti-receptor de acetilcolina (anti-AChR) y anti-MuSK (si negativos)',
        costTime: '3–7 días · Moderado',
        result: 'Anti-AChR positivos a título elevado.',
        essential: true,
      },
      {
        id: 'mg-s2',
        name: 'TC de tórax con contraste',
        costTime: '30 min · Moderado',
        result: 'Hiperplasia tímica sin masa invasiva (obligatoria en todo paciente diagnosticado para descartar timoma).',
        essential: true,
      },
      {
        id: 'mg-s3',
        name: 'Estimulación nerviosa repetitiva (3 Hz) / EMG de fibra única',
        costTime: '45 min · Moderado',
        result: 'Respuesta decremental >10 % en la amplitud del potencial motor compuesto (típica de miastenia grave).',
        essential: false,
      },
      {
        id: 'mg-s4',
        name: 'RM encefálica con angio-RM urgente',
        costTime: '60 min · Alto',
        result: 'Opcional solo si existiera duda de lesión de tronco o compresión del III par (las pupilas intactas y la fatigabilidad fluctuante alejan aneurisma).',
        essential: false,
      },
    ],
    evolution:
      'Inició piridostigmina sintomática y valoración inmunomoduladora por neurología, con marcada mejoría de la ptosis y la fatiga bulbar; recibió listado de fármacos que pueden empeorar la transmisión neuromuscular.',
    hypotheses: [
      {
        id: 'mg-h1',
        label: 'Miastenia grave generalizada (presentación oculobulbar, anti-AChR positiva)',
        quality: 'optima',
        points: 30,
        feedback:
          'Correcto. Debilidad fatigable y fluctuante oculobulbar, pupilas preservadas, reflejos normales, prueba del hielo positiva y anti-AChR positivos.',
      },
      {
        id: 'mg-h2',
        label: 'Trastorno autoinmune de la unión neuromuscular (sospecha principal de miastenia grave)',
        quality: 'aceptable',
        points: 25,
        feedback:
          'Correcto; el compromiso masticatorio y la voz nasal indican forma generalizada/bulbar, no puramente ocular.',
      },
      {
        id: 'mg-h3',
        label: 'Síndrome miasténico de Lambert-Eaton',
        quality: 'suboptima',
        points: 10,
        feedback:
          'En Lambert-Eaton predomina la debilidad proximal de piernas que mejora con el ejercicio breve, acompañada de hiporreflexia y disautonomía (boca seca).',
      },
      {
        id: 'mg-h4',
        label: 'Parálisis compresiva del III par por aneurisma',
        quality: 'inadecuada',
        points: 0,
        feedback:
          'La compresión del III par suele cursar con midriasis arreactiva ipsilateral (fibras parasimpáticas superficiales), y no con voz nasal fluctuante ni fatigabilidad masticatoria.',
      },
    ],
    localizationOptions: [
      {
        id: 'mg-l1',
        label: 'Membrana postsináptica de la unión neuromuscular (receptores nicotínicos de acetilcolina)',
        quality: 'optima',
        points: 30,
        feedback:
          'Exacto. Los autoanticuerpos bloquean, entrecruzan y destruyen receptores nicotínicos postsinápticos (con activación del complemento), reduciendo el margen de seguridad de la placa motora.',
      },
      {
        id: 'mg-l2',
        label: 'Unión neuromuscular (sin precisar pre o postsináptica)',
        quality: 'aceptable',
        points: 25,
        feedback:
          'Correcto en nivel; precisar componente postsináptico la distingue del síndrome de Lambert-Eaton (presináptico, canales de Ca²⁺).',
      },
      {
        id: 'mg-l3',
        label: 'Nervio oculomotor derecho exclusivamente',
        quality: 'suboptima',
        points: 10,
        feedback:
          'No explica la fatiga masticatoria, la voz nasal ni el respeto pupilar con patrón cambiante.',
      },
      {
        id: 'mg-l4',
        label: 'Médula espinal cervical',
        quality: 'inadecuada',
        points: 0,
        feedback:
          'No explica ptosis ni diplopía ni disfonía bulbar.',
      },
    ],
    managementOptions: [
      {
        id: 'mg-m1',
        label: 'Iniciar piridostigmina (inhibidor de acetilcolinesterasa), solicitar TC de tórax, educar sobre fármacos a evitar y signos de crisis miasténica, y planificar inmunoterapia supervisada si persisten síntomas',
        quality: 'optima',
        points: 30,
        feedback:
          'Óptimo. La piridostigmina aumenta la disponibilidad de ACh en la hendidura; el compromiso bulbar exige además vigilar deglución/respiración y valorar inmunosupresión/timectomía según protocolo.',
      },
      {
        id: 'mg-m2',
        label: 'Iniciar piridostigmina + valoración de inmunoterapia (corticoides iniciados con cautela escalonada y/o ahorradores) + discusión de timectomía en paciente <50 años anti-AChR positiva',
        quality: 'aceptable',
        points: 25,
        feedback:
          'Excelente enfoque integral; en miastenia generalizada anti-AChR positiva, los corticoides a dosis altas iniciales se introducen con precaución por riesgo de empeoramiento transitorio.',
      },
      {
        id: 'mg-m3',
        label: 'Prescribir aminoglucósidos y fluoroquinolonas profilácticos',
        quality: 'inadecuada',
        points: 0,
        feedback:
          'Los aminoglucósidos, fluoroquinolonas y macrólidos (entre otros) pueden precipitar una crisis miasténica grave.',
      },
      {
        id: 'mg-m4',
        label: 'Omitir el estudio del timo porque la paciente no tiene tos',
        quality: 'suboptima',
        points: 10,
        feedback:
          'Todos los pacientes con miastenia grave deben evaluarse con TC de tórax para descartar timoma (presente en ~10–15 %) o hiperplasia tímica.',
      },
    ],
    differentials: [
      'Síndrome de Lambert-Eaton',
      'Botulismo',
      'Oftalmopatía tiroidea',
      'Lesión de tronco encefálico / esclerosis múltiple',
      'Miopatía mitocondrial (oftalmoplejía externa progresiva)',
    ],
    objectives: [
      'Reconocer la fatigabilidad fluctuante oculobulbar con respeto pupilar, reflejo y sensitivo.',
      'Comprender el mecanismo postsináptico (anti-AChR) y el fundamento de la prueba del hielo (el frío inhibe la acetilcolinesterasa).',
      'Incluir el cribado de timoma y la prevención de fármacos precipitantes de crisis miasténica.',
    ],
    finalExplanation:
      'La miastenia grave es el prototipo de enfermedad autoinmune postsináptica de la unión neuromuscular. La prueba del hielo mejora la ptosis porque el enfriamiento reduce localmente la actividad de la acetilcolinesterasa. Las crisis miasténicas (con fallo respiratorio) requieren UCI e IGIV o plasmaféresis urgentes.',
    atlasQuery: 'Nucleus of oculomotor nerve',
    refIds: ['nbk-539894', 'nbk-470353', 'openstax-13-4'],
  },

  // ── INTEGRACIÓN (3) ─────────────────────────────────────────────────────────
  {
    id: 'caso-wernicke',
    title: 'Confusión, diplopía y ataxia en paciente desnutrido',
    difficulty: 'integracion',
    specialty: 'Neurología metabólica · Urgencias',
    patient: {
      name: 'Héctor Benítez',
      age: 54,
      sex: 'Masculino',
      occupation: 'Mecánico',
    },
    chiefComplaint: '«Lleva días casi sin comer, ahora está desorientado, no puede mantenerse en pie y mira desviado».',
    history:
      'Traído por su hermano tras 3 semanas de ingesta alimentaria muy escasa y vómitos intermitentes, en contexto de consumo elevado crónico de alcohol. Desde hace 48 horas presenta confusión progresiva, somnolencia y apatía, dificultad severa para caminar sin ayuda y queja de visión doble horizontal. Niega fiebre, traumatismo craneal conocido o cefalea en trueno.',
    antecedents: [
      'Consumo crónico elevado de alcohol desde hace más de 15 años',
      'Pérdida ponderal marcada y desnutrición reciente',
      'Sin diabetes ni anticoagulación',
    ],
    symptoms: [
      'Confusión aguda y desorientación (encefalopatía)',
      'Diplopía horizontal y alteración ocular (oftalmoparesia)',
      'Inestabilidad severa de la marcha (ataxia troncal)',
    ],
    examFindings: [
      { area: 'Signos vitales', finding: 'TA 108/68 mmHg, FC 96 lpm, T° 36,1 °C, SatO₂ 97 %' },
      { area: 'Glucemia capilar', finding: '64 mg/dL (limítrofe-baja)', abnormal: true },
      { area: 'Estado mental', finding: 'Desorientado en tiempo y lugar, inatento, apático; sin agitación severa ni temblor grueso de abstinencia', abnormal: true },
      { area: 'Oculomotricidad', finding: 'Nistagmo horizontal bilateral y limitación bilateral asimétrica a la abducción ocular (paresia de VI par)', abnormal: true },
      { area: 'Marcha y coordinación', finding: 'Ataxia troncal severa de base ancha; incapaz de caminar sin soporte bilateral', abnormal: true },
      { area: 'Signos meníngeos y motor', finding: 'Sin rigidez de nuca; fuerza 5/5 en las 4 extremidades' },
    ],
    studies: [
      {
        id: 'wer-s1',
        name: 'Laboratorio urgente (glucemia, electrolitos incluyendo Mg²⁺, función hepática, amonio, hemograma, gasometría)',
        costTime: '20 min · Bajo',
        result: 'Hipomagnesemia leve (Mg²⁺ 1,3 mg/dL), VCM elevado, amonio normal-limítrofe, sodio 136 mEq/L. (No esperar niveles de tiamina para tratar).',
        essential: true,
      },
      {
        id: 'wer-s2',
        name: 'TC craneal simple (para descartar hematoma subdural oculto o lesión estructural)',
        costTime: '15 min · Moderado',
        result: 'Sin hemorragia ni efecto de masa; leve atrofia cortical y vermiana.',
        essential: true,
      },
      {
        id: 'wer-s3',
        name: 'RM encefálica con FLAIR/DWI (si duda diagnóstica, sin retrasar el tratamiento)',
        costTime: '60 min · Alto',
        result: 'Hiperintensidades simétricas en FLAIR/T2 en cuerpos mamilares, tálamos mediales y sustancia gris periacueductal.',
        essential: false,
      },
    ],
    evolution:
      'Tras recibir tiamina intravenosa en dosis altas antes de la glucosa y reposición de magnesio, la oftalmoparesia mejoró en las primeras 48 horas y la confusión cedió progresivamente; se previno la evolución a síndrome de Korsakoff irreversible.',
    hypotheses: [
      {
        id: 'wer-h1',
        label: 'Encefalopatía de Wernicke aguda (déficit de tiamina / vitamina B₁)',
        quality: 'optima',
        points: 30,
        feedback:
          'Correcto. Presenta la tríada clásica completa (encefalopatía, oftalmoparesia/nistagmo y ataxia) en contexto de desnutrición y alcoholismo. Recordar que la tríada completa solo ocurre en una minoría: ante la sospecha se trata siempre.',
      },
      {
        id: 'wer-h2',
        label: 'Encefalopatía carencial/metabólica aguda (primera sospecha: Wernicke)',
        quality: 'aceptable',
        points: 25,
        feedback:
          'Enfoque seguro siempre que conduzca a la administración empírica inmediata de tiamina IV.',
      },
      {
        id: 'wer-h3',
        label: 'Encefalopatía hepática aislada',
        quality: 'suboptima',
        points: 10,
        feedback:
          'No explica la parálisis bilateral del VI par ni el nistagmo marcado ni la ataxia predominante.',
      },
      {
        id: 'wer-h4',
        label: 'Delirium tremens',
        quality: 'inadecuada',
        points: 0,
        feedback:
          'El delirium tremens cursa con hiperactividad autonómica intensa, agitación, alucinaciones y temblor grueso, y además no excluye administrar tiamina profiláctica.',
      },
    ],
    localizationOptions: [
      {
        id: 'wer-l1',
        label: 'Estructuras periventriculares de la línea media: cuerpos mamilares, tálamos dorsomediales, sustancia gris periacueductal, núcleos oculomotores y vermis cerebeloso',
        quality: 'optima',
        points: 30,
        feedback:
          'Exacto. Son regiones de altísima demanda metabólica oxidativa dependientes de tiamina (cofactor de transcetolasa, piruvato deshidrogenasa y α-cetoglutarato deshidrogenasa).',
      },
      {
        id: 'wer-l2',
        label: 'Cuerpos mamilares, tálamo medial y cerebelo (vermis)',
        quality: 'aceptable',
        points: 25,
        feedback:
          'Correcto; añadir sustancia gris periacueductal y núcleos del tronco (VI) completa la correlación con la oftalmoparesia.',
      },
      {
        id: 'wer-l3',
        label: 'Corteza occipital bilateral',
        quality: 'suboptima',
        points: 10,
        feedback:
          'Produciría ceguera cortical, no oftalmoparesia ni ataxia.',
      },
      {
        id: 'wer-l4',
        label: 'Nervios periféricos distales exclusivamente',
        quality: 'inadecuada',
        points: 0,
        feedback:
          'No explica confusión aguda ni parálisis bilateral del VI par.',
      },
    ],
    managementOptions: [
      {
        id: 'wer-m1',
        label: 'Administrar tiamina intravenosa en dosis altas de inmediato ANTES de infundir soluciones glucosadas, reponer magnesio (cofactor esencial) e hidratar cuidadosamente',
        quality: 'optima',
        points: 30,
        feedback:
          'Óptimo. La glucosa sin tiamina agota las reservas mínimas de B₁ como cofactor enzimático y precipita necrosis neuronal aguda. El magnesio es cofactor indispensable para las enzimas dependientes de tiamina.',
      },
      {
        id: 'wer-m2',
        label: 'Si la glucemia descendiera a hipoglucemia grave sintomática, no retrasar la glucosa, pero administrar tiamina IV en dosis altas de forma simultánea/inmediatamente previa + reponer magnesio',
        quality: 'aceptable',
        points: 25,
        feedback:
          'Matiz clínico avanzado y correcto: en hipoglucemia crítica nunca se deja sufrir neuroglucopenia letal, pero aquí la glucemia es 64 mg/dL, lo que permite infundir tiamina IV justo antes de la dextrosa.',
      },
      {
        id: 'wer-m3',
        label: 'Administrar primero un bolo abundante de dextrosa IV y dejar tiamina oral para el día siguiente',
        quality: 'inadecuada',
        points: 0,
        feedback:
          'Error clásico grave: infundir glucosa sin tiamina puede empeorar irreversiblemente la encefalopatía de Wernicke, y la absorción oral de tiamina está muy reducida en desnutrición/alcoholismo.',
      },
      {
        id: 'wer-m4',
        label: 'Esperar la confirmación de la RM y los niveles séricos de tiamina antes de tratar',
        quality: 'suboptima',
        points: 10,
        feedback:
          'El diagnóstico es clínico y la tiamina IV es segura y barata; esperar expone al paciente a daño irreversible (Korsakoff) o muerte.',
      },
    ],
    differentials: [
      'Hematoma subdural crónico/agudo',
      'Hipoglucemia aguda',
      'Encefalopatía hepática',
      'ACV de circulación posterior (tronco/cerebelo)',
      'Intoxicación o abstinencia alcohólica',
    ],
    objectives: [
      'Reconocer la tríada de Wernicke (y saber que también ocurre en hiperémesis gravídica, cirugía bariátrica o desnutrición no alcohólica).',
      'Recordar la regla de oro de administrar tiamina IV en dosis altas antes de la glucosa y corregir el magnesio.',
      'Correlacionar los signos clínicos con cuerpos mamilares, tálamos dorsomediales, PAG y vermis cerebeloso.',
    ],
    finalExplanation:
      'La encefalopatía de Wernicke es una emergencia neuro-metabólica reversible si se trata pronto; no tratada evoluciona al síndrome de Korsakoff (amnesia anterógrada/retrógrada severa con confabulación). El déficit de B₁ también debe sospecharse en vómitos persistentes, cirugía bariátrica o ayuno prolongado.',
    atlasQuery: 'Mamillary body',
    refIds: ['nbk-538496', 'nbk-585066', 'openstax-13-2'],
  },
  {
    id: 'caso-brown-sequard',
    title: 'Déficit motor ipsilateral y pérdida termoalgésica contralateral',
    difficulty: 'integracion',
    specialty: 'Médula espinal · Neuroanatomía aplicada',
    patient: {
      name: 'Gabriel Roldán',
      age: 31,
      sex: 'Masculino',
      occupation: 'Trabajador de la construcción',
    },
    chiefComplaint: '«No puedo mover la pierna izquierda, y en la pierna derecha no siento si algo está frío o me pincha».',
    history:
      'Evaluado 3 días después de una herida penetrante dorsal por varilla metálica a la izquierda de la línea media interescapular (nivel T6), ya estabilizado hemodinámicamente. Al explorar en detalle se objetiva parálisis completa de la pierna izquierda, pérdida del sentido de posición y vibración en la pierna izquierda, y pérdida de sensibilidad al dolor y la temperatura en la pierna derecha y hemicuerpo inferior derecho por debajo de T8.',
    antecedents: [
      'Traumatismo penetrante torácico dorsal paravertebral izquierdo hace 3 días',
      'Sin fracturas en extremidades ni TCE',
    ],
    symptoms: [
      'Parálisis de miembro inferior izquierdo',
      'Pérdida de propiocepción y vibración izquierda',
      'Pérdida de dolor y temperatura derecha',
      'Brazos completamente normales',
    ],
    examFindings: [
      { area: 'Estado mental y pares craneales', finding: 'Completamente normales' },
      { area: 'Miembros superiores', finding: 'Fuerza 5/5, sensibilidad y reflejos normales bilateralmente' },
      {
        area: 'Motor miembros inferiores',
        finding: 'Miembro inferior izquierdo 0/5; miembro inferior derecho 5/5; reflejo plantar izquierdo extensor (Babinski) emergente',
        abnormal: true,
      },
      {
        area: 'Sensibilidad propioceptiva y vibratoria',
        finding: 'Abolida en miembro inferior y tronco izquierdo por debajo de T6; conservada en el lado derecho',
        abnormal: true,
      },
      {
        area: 'Sensibilidad termoalgésica (pinchazo y frío)',
        finding: 'Conservada en el lado izquierdo; abolida en hemicuerpo derecho por debajo de T8 (2 dermatomas inferior a T6)',
        abnormal: true,
      },
      { area: 'Nivel sensitivo ipsilateral en banda', finding: 'Fina banda de anestesia completa (todas las modalidades) en dermatoma T6 izquierdo', abnormal: true },
    ],
    studies: [
      {
        id: 'bs-s1',
        name: 'RM de columna torácica urgente (tras descartar cuerpo extraño metálico ferromagnético con TC)',
        costTime: '45 min · Alto',
        result: 'Lesión focal/edema confinado a la hemimédula izquierda a nivel T6, sin hematoma compresivo extenso residual.',
        essential: true,
      },
      {
        id: 'bs-s2',
        name: 'TC de columna torácica y tórax',
        costTime: '15 min · Moderado',
        result: 'Descarta fragmentos metálicos retenidos, hemotórax/neumotórax e inestabilidad ósea grave.',
        essential: true,
      },
      {
        id: 'bs-s3',
        name: 'Escala neurológica ASIA/ISNCSCI y valoración vesical (residuo posmiccional)',
        costTime: '20 min · Bajo',
        result: 'Lesión medular incompleta torácica T6 (documentación basal clave para pronóstico y rehabilitación).',
        essential: true,
      },
    ],
    evolution:
      'Con estabilización vertebral, prevención de complicaciones (tromboprofilaxis, cuidado cutáneo y vesical) y neurorrehabilitación intensiva, el paciente logró recuperación funcional parcial de la marcha (el síndrome de Brown-Séquard tiene mejor pronóstico relativo que otros síndromes medulares incompletos).',
    hypotheses: [
      {
        id: 'bs-h1',
        label: 'Síndrome de Brown-Séquard (hemisección medular izquierda en T6)',
        quality: 'optima',
        points: 30,
        feedback:
          'Correcto. Demuestra la disociación clásica basada en los distintos niveles de decusación de los tractos medulares.',
      },
      {
        id: 'bs-h2',
        label: 'Lesión medular traumática incompleta lateralizada izquierda',
        quality: 'aceptable',
        points: 25,
        feedback:
          'Correcto; el patrón cruzado de modalidades define el síndrome de Brown-Séquard.',
      },
      {
        id: 'bs-h3',
        label: 'Síndrome de la arteria espinal anterior',
        quality: 'suboptima',
        points: 10,
        feedback:
          'Causa parálisis y pérdida termoalgésica bilaterales con preservación de los cordones posteriores (vibración/propiocepción), no un patrón hemimedular.',
      },
      {
        id: 'bs-h4',
        label: 'Síndrome medular central',
        quality: 'inadecuada',
        points: 0,
        feedback:
          'Afecta típicamente más a los brazos que a las piernas tras hiperextensión cervical.',
      },
    ],
    localizationOptions: [
      {
        id: 'bs-l1',
        label: 'Hemimédula torácica izquierda a nivel T6 (corticoespinal lateral, cordón posterior y espinotalámico izquierdos)',
        quality: 'optima',
        points: 30,
        feedback:
          'Exacto. El corticoespinal ya cruzó en el bulbo (→ parálisis izquierda); el cordón posterior aún no cruzó (→ propiocepción izquierda perdida); el espinotalámico cruzó 1–2 segmentos arriba de su entrada (→ termoalgesia derecha perdida desde T8).',
      },
      {
        id: 'bs-l2',
        label: 'Mitad izquierda de la médula espinal torácica',
        quality: 'aceptable',
        points: 25,
        feedback:
          'Correcto en lado y región; recordar que el nivel real es el de los déficits ipsilaterales (T6), no el del déficit termoalgésico contralateral (T8).',
      },
      {
        id: 'bs-l3',
        label: 'Hemimédula torácica derecha a nivel T8',
        quality: 'suboptima',
        points: 10,
        feedback:
          '¡Confusión clásica de lateralidad! La parálisis y la pérdida propioceptiva siempre señalan el lado de la lesión (izquierdo) y el nivel (T6).',
      },
      {
        id: 'bs-l4',
        label: 'Hemisferio cerebral derecho',
        quality: 'inadecuada',
        points: 0,
        feedback:
          'No causaría nivel sensitivo en el tronco T6 ni pérdida disociada de modalidades en lados opuestos.',
      },
    ],
    managementOptions: [
      {
        id: 'bs-m1',
        label: 'Inmovilización/estabilización vertebral, TC previa para descartar metal antes de RM, valoración neuroquirúrgica, mantenimiento de perfusión medular, profilaxis de complicaciones y rehabilitación precoz',
        quality: 'optima',
        points: 30,
        feedback:
          'Óptimo. Destaca además la seguridad crítica de verificar ausencia de restos ferromagnéticos antes de realizar una RM en trauma penetrante.',
      },
      {
        id: 'bs-m2',
        label: 'Estabilización ATLS, evitar hipotensión e hipoxia, TC urgente, antibiótico/profilaxis antitetánica según herida penetrante y consulta temprana a neurocirugía/rehabilitación',
        quality: 'aceptable',
        points: 25,
        feedback:
          'Manejo excelente y completo en contexto de trauma penetrante (la profilaxis antitetánica y el manejo de la herida son igualmente importantes).',
      },
      {
        id: 'bs-m3',
        label: 'Llevar directamente a RM sin comprobar restos metálicos',
        quality: 'inadecuada',
        points: 0,
        feedback:
          'Un fragmento metálico ferromagnético dentro del canal medular puede desplazarse en el campo magnético y agravar catastróficamente la lesión.',
      },
      {
        id: 'bs-m4',
        label: 'Administrar dosis masivas rutinarias de metilprednisolona en lesión penetrante',
        quality: 'inadecuada',
        points: 0,
        feedback:
          'Los corticoides en dosis altas no se recomiendan en lesiones medulares penetrantes por falta de beneficio y mayor riesgo infeccioso/hemorrágico.',
      },
    ],
    differentials: [
      'Síndrome de la arteria espinal anterior',
      'Compresión medular lateral (tumor, hernia discal torácica, hematoma epidural espinal)',
      'Mielitis desmielinizante lateralizada',
    ],
    objectives: [
      'Integrar los puntos de decusación de los tres grandes tractos largos: corticoespinal lateral, cordones posteriores y espinotalámico.',
      'Identificar la lateralidad (ipsilateral a la parálisis) y el nivel (ipsilateral, 1–2 segmentos por encima del nivel termoalgésico contralateral).',
      'Aplicar seguridad radiológica (descartar metal antes de RM) y manejo integral de la lesión medular.',
    ],
    finalExplanation:
      'El síndrome de Brown-Séquard es la prueba maestra de neuroanatomía medular: el fascículo corticoespinal y los cordones posteriores producen déficits ipsilaterales por debajo de la lesión, mientras que el tracto espinotalámico (que asciende 1–2 niveles por el tracto de Lissauer y decusa en la comisura blanca anterior) produce pérdida termoalgésica contralateral 1–2 dermatomas por debajo.',
    atlasQuery: 'Corticospinal tract',
    refIds: ['nbk-560721', 'nbk-544267', 'openstax-13-2'],
  },
  {
    id: 'caso-hidrocefalia-normotensiva',
    title: 'Marcha «magnética», olvidos e incontinencia en una adulta mayor',
    difficulty: 'integracion',
    specialty: 'Dinámica del LCR · Neurología cognitiva',
    patient: {
      name: 'Teresa Maldonado',
      age: 74,
      sex: 'Femenino',
      occupation: 'Bibliotecaria jubilada',
    },
    chiefComplaint: '«Camina como si tuviera los pies pegados al suelo, se le escapa la orina y está más lenta para pensar».',
    history:
      'Evolución progresiva de 11 meses. El primer síntoma fue dificultad creciente para caminar: pasos muy cortos, base ancha, escasa elevación de los pies y giros en múltiples pasos («en bloque»), con dos caídas recientes. Hace 5 meses apareció urgencia urinaria seguida de episodios de incontinencia. En los últimos 3 meses su familia nota enlentecimiento del pensamiento, apatía y dificultad para organizar cuentas, aunque el reconocimiento y el lenguaje se conservan relativamente bien.',
    antecedents: [
      'Hipertensión leve bien controlada',
      'Sin hemorragia subaracnoidea ni meningitis previa conocida',
      'Sin temblor de reposo ni uso de antipsicóticos',
    ],
    symptoms: [
      'Trastorno de la marcha precoz y predominante («apraxia de la marcha» o marcha magnética)',
      'Urgencia e incontinencia urinaria',
      'Enlentecimiento cognitivo y disfunción ejecutiva (perfil subcortical)',
    ],
    examFindings: [
      { area: 'Cognición', finding: 'MoCA 22/30: fallos en atención, fluidez y planificación; reconocimiento con pistas preservado; lenguaje sin afasia', abnormal: true },
      { area: 'Marcha', finding: 'Base ancha, pasos cortos arrastrados («pies pegados al suelo»), dificultad al iniciar y giros en 6 pasos; braceo conservado', abnormal: true },
      { area: 'Motor en decúbito', finding: 'Fuerza 5/5 en piernas y capacidad normal para simular pedalear acostada (clásico de apraxia de la marcha)' },
      { area: 'Signos parkinsonianos', finding: 'Sin temblor de reposo ni rigidez en rueda dentada en miembros superiores' },
      { area: 'Pares craneales y fondo de ojo', finding: 'Sin papiledema; oculomotricidad vertical conservada' },
    ],
    studies: [
      {
        id: 'hnt-s1',
        name: 'RM encefálica estructural (cortes axiales y coronales)',
        costTime: '60 min · Alto',
        result:
          'Ventriculomegalia comunicante desproporcionada al grado de atrofia cortical (índice de Evans 0,36; normal <0,30), surcos estrechados en la convexidad alta con cisuras de Silvio amplias (DESH), ángulo calloso agudo (<90°) y acueducto permeable con vacío de flujo prominente.',
        essential: true,
      },
      {
        id: 'hnt-s2',
        name: 'Prueba de punción lumbar evacuadora (tap test) con evaluación cuantificada de la marcha',
        costTime: '60 min + control · Invasivo',
        result:
          'Presión de apertura normal (14 cmH₂O), LCR citobioquímico normal. Tras extraer ~35 mL, mejora de forma objetiva y transitoria la velocidad de marcha en la prueba cronometrada (Timed Up and Go) durante las siguientes 24 h.',
        essential: true,
      },
      {
        id: 'hnt-s3',
        name: 'Analítica de causas reversibles de deterioro cognitivo (TSH, vitamina B₁₂)',
        costTime: '1 día · Bajo',
        result: 'TSH y vitamina B₁₂ dentro de rangos normales.',
        essential: true,
      },
    ],
    evolution:
      'Dada la concordancia clínica, radiológica y la respuesta positiva a la PL evacuadora, se derivó a neurocirugía para colocación de derivación ventriculoperitoneal (DVP) programable, logrando mejoría notable de la marcha y de la continencia urinaria.',
    hypotheses: [
      {
        id: 'hnt-h1',
        label: 'Hidrocefalia normotensiva idiopática (síndrome de Hakim-Adams)',
        quality: 'optima',
        points: 30,
        feedback:
          'Correcto. Tríada de Hakim-Adams con marcha magnética como síntoma inicial/predominante, ventriculomegalia desproporcionada (Evans 0,36), presión de apertura normal y respuesta positiva al tap test.',
      },
      {
        id: 'hnt-h2',
        label: 'Hidrocefalia crónica del adulto comunicante (a confirmar respuesta a evacuación de LCR)',
        quality: 'aceptable',
        points: 25,
        feedback:
          'Denominación equivalente muy rigurosa en la práctica clínica.',
      },
      {
        id: 'hnt-h3',
        label: 'Enfermedad de Alzheimer típica',
        quality: 'suboptima',
        points: 10,
        feedback:
          'El Alzheimer debuta con amnesia episódica precoz y presenta ventriculomegalia «ex vacuo» proporcional a surcos muy ensanchados y atrofia hipocampal, sin marcha magnética precoz ni incontinencia temprana.',
      },
      {
        id: 'hnt-h4',
        label: 'Enfermedad de Parkinson idiopática',
        quality: 'inadecuada',
        points: 0,
        feedback:
          'El Parkinson presenta base estrecha, pérdida del braceo, bradicinesia/rigidez en brazos y temblor de reposo; aquí la base es ancha, el braceo se conserva y los brazos están libres.',
      },
    ],
    localizationOptions: [
      {
        id: 'hnt-l1',
        label: 'Sistema ventricular comunicante dilatado comprimiendo/estirando fibras frontoestriatales y corticoespinales periventriculares (piernas y control vesical)',
        quality: 'optima',
        points: 30,
        feedback:
          'Exacto. La dilatación ventricular crónica afecta las fibras de la corona radiada periventricular que descienden hacia los miembros inferiores y los circuitos frontales de micción y función ejecutiva.',
      },
      {
        id: 'hnt-l2',
        label: 'Sistema ventricular cerebral (hidrocefalia comunicante por alteración de la reabsorción/dinámica del LCR)',
        quality: 'aceptable',
        points: 25,
        feedback:
          'Correcto; precisar el estiramiento de las fibras periventriculares frontales explica la tríada clínica.',
      },
      {
        id: 'hnt-l3',
        label: 'Estenosis obstructiva completa del acueducto de Silvio',
        quality: 'suboptima',
        points: 10,
        feedback:
          'Produciría hidrocefalia obstructiva/no comunicante (aquí el acueducto es permeable).',
      },
      {
        id: 'hnt-l4',
        label: 'Corteza temporal mesial exclusivamente (atrofia ex vacuo)',
        quality: 'inadecuada',
        points: 0,
        feedback:
          'La RM demuestra ventriculomegalia desproporcionada con surcos de la convexidad alta estrechados, no atrofia ex vacuo difusa.',
      },
    ],
    managementOptions: [
      {
        id: 'hnt-m1',
        label: 'Derivación a neurocirugía para valorar colocación de derivación ventriculoperitoneal (DVP) con válvula programable, fisioterapia de marcha y seguimiento conjunto',
        quality: 'optima',
        points: 30,
        feedback:
          'Óptimo. Es una de las causas potencialmente reversibles de trastorno de la marcha y deterioro cognitivo; la marcha es el síntoma que mejor responde.',
      },
      {
        id: 'hnt-m2',
        label: 'Confirmar ausencia de comorbilidades neurodegenerativas mayores y discutir en comité multidisciplinario la DVP programable frente a riesgo quirúrgico y preferencias familiares',
        quality: 'aceptable',
        points: 25,
        feedback:
          'Enfoque geriátrico y neuroquirúrgico muy prudente; siempre se ponderan riesgos como hematoma subdural por sobredrenaje.',
      },
      {
        id: 'hnt-m3',
        label: 'Tratar exclusivamente con levodopa a dosis altas',
        quality: 'suboptima',
        points: 10,
        feedback:
          'La hidrocefalia normotensiva no responde de forma significativa a la levodopa.',
      },
      {
        id: 'hnt-m4',
        label: 'Diagnosticar demencia irreversible sin valorar opciones ni rehabilitación',
        quality: 'inadecuada',
        points: 0,
        feedback:
          'Privaría a la paciente de evaluar un cuadro parcialmente tratable con impacto directo en autonomía y caídas.',
      },
    ],
    differentials: [
      'Enfermedad de Alzheimer (ventriculomegalia ex vacuo)',
      'Demencia vascular / enfermedad de pequeño vaso',
      'Enfermedad de Parkinson o parkinsonismo atípico (PSP)',
      'Mielopatía cervical compresiva',
      'Déficit de vitamina B₁₂ o hipotiroidismo',
    ],
    objectives: [
      'Reconocer la tríada de Hakim-Adams y el predominio precoz de la marcha magnética de base ancha.',
      'Distinguir hidrocefalia normotensiva (Evans ≥0,30, surcos altos apretados, ángulo calloso agudo) de atrofia ex vacuo.',
      'Comprender el papel predictor de la punción lumbar evacuadora (tap test) y de la derivación ventriculoperitoneal.',
    ],
    finalExplanation:
      'La hidrocefalia normotensiva idiopática es un ejemplo paradigmático de correlación anatomoclínica entre dinámica del LCR y vías periventriculares. Identificarla a tiempo es clave porque la marcha —y en menor grado la continencia y la cognición— pueden mejorar tras la derivación de LCR en pacientes bien seleccionados.',
    atlasQuery: 'Lateral ventricle',
    refIds: ['nbk-560875', 'nbk-557444', 'openstax-13-3'],
  },
];
