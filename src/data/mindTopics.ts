import type { MindTopic } from '@/types/domain';

/**
 * Módulo Mind X: 31 temas de neurociencia afectiva, social y cognitiva.
 *
 * Enfoque epistemológico:
 * - Modelos de redes distribuidas y dinámicas; rechazo explícito del reduccionismo neuroquímico
 *   (ninguna molécula ni región aislada «produce» una experiencia humana compleja).
 * - Los hallazgos de neuroimagen y biomarcadores describen asociaciones probabilísticas a nivel
 *   de grupo y NO permiten predecir, diagnosticar ni «leer» estados mentales individuales.
 */
export const MIND_TOPICS: MindTopic[] = [
  // ── 1. Vínculo y afecto (10) ────────────────────────────────────────────────
  {
    id: 'amor-romantico',
    title: 'Amor romántico',
    cluster: 'Vínculo y afecto',
    definition:
      'Estado afectivo-motivacional complejo y prolongado que integra deseo de cercanía, valoración selectiva de la pareja, apego, reciprocidad cognitiva y significados culturales e históricos.',
    networks: [
      'Área tegmental ventral (ATV) y núcleo accumbens (sistemas motivacionales)',
      'Núcleo caudado y pálido ventral',
      'Ínsula anterior y corteza cingulada anterior (red de saliencia)',
      'Corteza prefrontal ventromedial (valoración subjetiva y significado)',
      'Red de mentalización (unión temporoparietal y corteza prefrontal medial)',
    ],
    mechanisms:
      'En fases iniciales suele observarse elevada coactivación en circuitos corticoestriatales de saliencia e incentivo junto con atención focalizada hacia la pareja y modulación de la evaluación crítica. Con el tiempo, la relación tiende a incorporar en mayor medida redes vinculadas al apego, la regulación emocional compartida y la memoria autobiográfica.',
    neurotransmitters:
      'Participan en interacción dinámica sistemas dopaminérgicos (saliencia y motivación), noradrenérgicos (activación y atención), serotoninérgicos (modulación afectiva y cognitiva) y neuropéptidos como oxitocina y vasopresina. Ninguno actúa de forma aislada ni «causa» el amor romántico por sí solo.',
    contextInfluence:
      'Las normas culturales, el idioma, las expectativas sociales, los acuerdos de pareja y las condiciones socioeconómicas moldean profundamente cómo se conceptualiza, expresa y sostiene el amor.',
    experienceInfluence:
      'La historia de apego, relaciones previas, traumas, autoestima y aprendizaje emocional modifican la intensidad, la seguridad percibida y la interpretación de las conductas de la pareja.',
    evidenceSummary:
      'Estudios transversales de neuroimagen funcional (fMRI) en humanos —principalmente mostrando fotografías de la pareja— y modelos comparativos en mamíferos monógamos describen patrones de coactivación en redes de recompensa y vinculación, con amplia variabilidad según la duración del vínculo.',
    evidence: 'observacional',
    limitations:
      'Muestras frecuentemente pequeñas, jóvenes y culturalmente poco diversas; fuerte riesgo de inferencia inversa (asumir que activar el estriado equivale a «amor»). Una fMRI no puede verificar si una persona está enamorada ni predecir la duración de una relación.',
    myths: [
      {
        myth: 'El amor es simplemente «una descarga de dopamina y oxitocina» que se puede medir en sangre.',
        reality:
          'Los neurotransmisores y neuropéptidos son moduladores dependientes del contexto dentro de redes distribuidas; no explican ni sustituyen las dimensiones psicológicas, narrativas y relacionales.',
      },
      {
        myth: 'Un escáner cerebral permite detectar con certeza el «amor verdadero» o predecir una ruptura individual.',
        reality:
          'La neuroimagen muestra promedios estadísticos de grupo con alto solapamiento frente a otras formas de apego o motivación; carece de validez predictiva o diagnóstica individual.',
      },
    ],
    applications:
      'Comprender la interacción entre motivación, apego y contexto evita explicaciones deterministas, favorece la psicoeducación relacional y ayuda a diferenciar afecto saludable de conductas de control o dependencia.',
    refIds: ['nbk-537247', 'nbk-538496', 'nbk-539894', 'openstax-13-2'],
  },
  {
    id: 'atraccion',
    title: 'Atracción',
    cluster: 'Vínculo y afecto',
    definition:
      'Orientación atencional, evaluativa y motivacional hacia otra persona que puede abarcar componentes estéticos, afectivos, intelectuales, románticos o sexuales, altamente dependientes del contexto.',
    networks: [
      'Corteza visual de asociación y giro fusiforme (procesamiento facial y corporal)',
      'Corteza orbitofrontal y prefrontal ventromedial (valoración estética y preferencia)',
      'Estriado ventral y ATV (saliencia de incentivo)',
      'Amígdala e ínsula (relevancia afectiva y respuesta autonómica)',
    ],
    mechanisms:
      'Integra rápidamente señales multisensoriales (visuales, auditivas, gestuales y verbales) con memorias previas y expectativas. La corteza orbitofrontal pondera el valor subjetivo en función del estado interno y el entorno, coordinando la orientación atencional y la activación autonómica.',
    neurotransmitters:
      'Intervienen catecolaminas (dopamina y noradrenalina en atención y saliencia), hormonas sexuales que modulan la receptividad motivacional a nivel poblacional, y sistemas opioides endógenos y serotoninérgicos. Sus efectos varían ampliamente entre individuos y situaciones.',
    contextInfluence:
      'La proximidad, la reciprocidad percibida, el estado emocional previo, los estándares estéticos culturales y la seguridad del entorno transforman radicalmente la evaluación inicial.',
    experienceInfluence:
      'La familiaridad, la historia afectiva, la afinidad de valores y las interacciones conversacionales pueden potenciar o revertir en minutos una primera impresión perceptiva.',
    evidenceSummary:
      'La evidencia combina psicología experimental, psicofisiología y estudios de fMRI ante rostros, voces o descripciones. La valoración subjetiva se asocia con redes de preferencia general, no con un módulo exclusivo de atracción.',
    evidence: 'observacional',
    limitations:
      'Gran parte de la literatura usa estímulos estáticos en laboratorio (fotografías), omitiendo la reciprocidad y el humor reales. Los estudios sobre supuestas feromonas humanas deterministas presentan evidencia muy débil e inconsistente.',
    myths: [
      {
        myth: 'Existen feromonas humanas comerciales que inducen atracción automática e inconsciente.',
        reality:
          'A diferencia de muchos roedores, el ser humano carece de un órgano vomeronasal funcional demostrado para respuestas automáticas; la evidencia de feromonas comerciales es sumamente débil.',
      },
      {
        myth: 'La atracción está fijada de forma rígida por la genética o la simetría facial.',
        reality:
          'La cultura, la personalidad percibida, la reciprocidad y el aprendizaje personal tienen un peso decisivo y modifican las preferencias a lo largo de la vida.',
      },
    ],
    applications:
      'Útil para estudiar toma de decisiones sociales, sesgos de primera impresión (efecto halo) y comunicación interpersonal sin recurrir a afirmaciones pseudocientíficas.',
    refIds: ['nbk-538496', 'nbk-539894', 'openstax-15-1', 'ninds-brain'],
  },
  {
    id: 'apego',
    title: 'Apego',
    cluster: 'Vínculo y afecto',
    definition:
      'Sistema conductual, afectivo y relacional que promueve la búsqueda y el mantenimiento de proximidad con figuras significativas percibidas como base segura y fuente de regulación ante la amenaza o el malestar.',
    networks: [
      'Hipotálamo y circuitos neuroendocrinos (eje HPA y secreción de neuropéptidos)',
      'Amígdala y corteza prefrontal ventromedial (seguridad y amortiguación de amenaza)',
      'Hipocampo (memoria contextual y modelos internos de relación)',
      'Ínsula anterior y corteza cingulada anterior (interocepción y saliencia social)',
      'Estriado ventral y pálido ventral (valoración del vínculo)',
    ],
    mechanisms:
      'El apego acopla señales de proximidad y previsibilidad con la regulación autonómica y del estrés (corregulación). A través de la experiencia repetida se consolidan representaciones predictivas sobre la disponibilidad ajena y el propio valor, susceptibles de reorganización a lo largo de la vida.',
    neurotransmitters:
      'Se han estudiado oxitocina, vasopresina, opioides endógenos, dopamina y glucocorticoides (cortisol). La oxitocina no actúa como «pegamento universal»: amplifica la saliencia de señales sociales según la historia personal y la percepción de seguridad.',
    contextInfluence:
      'La estabilidad económica, las redes de apoyo comunitario, los patrones culturales de crianza y la conducta actual de la pareja influyen directamente en la seguridad vincular.',
    experienceInfluence:
      'Las interacciones tempranas con cuidadores son relevantes, pero la plasticidad neural y nuevas relaciones seguras o procesos terapéuticos permiten modificar patrones de apego en la adultez.',
    evidenceSummary:
      'Cuenta con amplia base en psicología del desarrollo, neurobiología animal comparada y estudios observacionales en humanos sobre reactividad fisiológica ante separación y apoyo social.',
    evidence: 'observacional',
    limitations:
      'Extrapolar directamente resultados de roedores (como topillos) a relaciones humanas ignora el lenguaje, la cultura y la complejidad cognitiva. Las categorías de apego son constructos dimensionales y plásticos, no etiquetas biológicas fijas.',
    myths: [
      {
        myth: 'El estilo de apego de la infancia queda grabado de forma irreversible en el cerebro adulto.',
        reality:
          'Los patrones de apego son continuos, dependen en parte de cada relación específica y pueden evolucionar mediante experiencias vinculares seguras y aprendizaje emocional.',
      },
      {
        myth: 'Administrar oxitocina intranasal garantiza confianza y apego seguro.',
        reality:
          'Los ensayos muestran efectos pequeños, muy dependientes del contexto e incluso un aumento de la desconfianza o la defensa en entornos percibidos como amenazantes.',
      },
    ],
    applications:
      'Fundamenta intervenciones preventivas en crianza, apoyo psicosocial, psicoterapia relacional y estrategias de cuidado en salud infantil y adulta.',
    refIds: ['nbk-537247', 'nbk-539894', 'openstax-13-2', 'openstax-15-1'],
  },
  {
    id: 'vinculos-sociales',
    title: 'Vínculos sociales',
    cluster: 'Vínculo y afecto',
    definition:
      'Relaciones interpersonales recíprocas y sostenidas —familia, amistad, comunidad y pertenencia grupal— que proveen apoyo instrumental, regulación afectiva, identidad y cooperación.',
    networks: [
      'Red por defecto y de mentalización (corteza prefrontal medial, unión temporoparietal, precúneo)',
      'Red de saliencia (ínsula anterior y corteza cingulada anterior)',
      'Surco temporal superior (procesamiento de claves biológicas y comunicativas)',
      'Sistemas corticoestriatales y circuitos de regulación autonómica vagal',
    ],
    mechanisms:
      'La interacción cooperativa coordina inferencia de estados mentales (teoría de la mente), sincronía conductual y amortiguación fisiológica frente al estrés. Las redes distribuidas permiten predecir intenciones, mantener reputación y calibrar la confianza según la historia compartida.',
    neurotransmitters:
      'Participan sistemas opioides endógenos, dopaminérgicos, serotoninérgicos, oxitocinérgicos y el equilibrio simpático-parasimpático. Su acción depende del significado social de cada encuentro, no de un único químico de «sociabilidad».',
    contextInfluence:
      'La estructura urbana, la cohesión comunitaria, las condiciones laborales, la tecnología de comunicación y las normas de inclusión determinan la disponibilidad y calidad de los lazos.',
    experienceInfluence:
      'Las habilidades comunicativas, experiencias de pertenencia o discriminación, duelos y transiciones vitales (migración, jubilación) reconfiguran la red social y la confianza interpersonal.',
    evidenceSummary:
      'Metaanálisis epidemiológicos muestran asociaciones sólidas entre integración social y mejor salud general y cardiovascular; la neurociencia social documenta redes distribuidas de mentalización y amortiguación del estrés.',
    evidence: 'observacional',
    limitations:
      'Muchas asociaciones entre apoyo social y salud son bidireccionales (la enfermedad crónica también reduce la participación social). No existe una medida neural capaz de cuantificar la calidad de una amistad.',
    myths: [
      {
        myth: 'Existe un único «centro del cerebro social» o un número exacto de amigos idéntico para todos.',
        reality:
          'La cognición social recluta múltiples redes generales (atención, memoria, lenguaje, valoración), y la necesidad de contacto varía ampliamente entre personas y etapas vitales.',
      },
      {
        myth: 'La cantidad de contactos digitales equivale biológicamente a apoyo social real.',
        reality:
          'El factor más consistentemente asociado al bienestar es la calidad percibida de la reciprocidad y la confianza, independientemente de que el canal sea presencial o híbrido.',
      },
    ],
    applications:
      'Orienta políticas de salud pública, diseño de entornos educativos y comunitarios, rehabilitación neurológica con soporte familiar y prevención del aislamiento.',
    refIds: ['nbk-538496', 'nbk-539894', 'openstax-15-1', 'ninds-brain'],
  },
  {
    id: 'rupturas-sentimentales',
    title: 'Rupturas sentimentales',
    cluster: 'Vínculo y afecto',
    definition:
      'Proceso de disolución de un vínculo afectivo de pareja que implica pérdida de apego, reorganización de rutinas e identidad, malestar emocional intenso y adaptación progresiva.',
    networks: [
      'Corteza cingulada anterior dorsal e ínsula anterior (distrés y saliencia)',
      'Estriado ventral y ATV (persistencia de señales de apego y expectativa)',
      'Corteza prefrontal dorsolateral y ventromedial (regulación y reevaluación)',
      'Hipocampo y red por defecto (recuerdos autobiográficos y rumiación)',
    ],
    mechanisms:
      'La ausencia abrupta de una figura de apego genera un desajuste persistente entre las predicciones aprendidas y la realidad (error de predicción afectivo), acompañado de activación del eje del estrés, pensamientos intrusivos y demanda sostenida de regulación cognitiva para reconstruir esquemas cotidianos.',
    neurotransmitters:
      'Se observa reajuste transitorio de sistemas de estrés (cortisol y noradrenalina), circuitos catecolaminérgicos motivacionales y moduladores serotoninérgicos y opioides. Describir una ruptura como «abstinencia química idéntica a una droga» es una metáfora simplificadora.',
    contextInfluence:
      'Quién inicia la separación, la existencia de apoyo social, la estabilidad económica y habitacional, y los mensajes culturales sobre el desamor modulan la intensidad y duración del malestar.',
    experienceInfluence:
      'La duración del vínculo, las estrategias previas de afrontamiento, la exposición repetida a recordatorios (p. ej., redes sociales) y la historia de pérdidas influyen en la trayectoria de recuperación.',
    evidenceSummary:
      'Estudios de fMRI de pequeño tamaño y literatura amplia en psicología clínica documentan activación de redes de saliencia, dolor afectivo y motivación ante recordatorios de la expareja, con descenso progresivo en la mayoría de las personas.',
    evidence: 'observacional',
    limitations:
      'La similitud de ciertas áreas activadas con el dolor físico o el deseo compulsivo refleja redes compartidas de saliencia y valoración, no mecanismos idénticos. No permite predecir quién desarrollará un cuadro depresivo.',
    myths: [
      {
        myth: 'El cerebro procesa una ruptura de manera literalmente idéntica a la adicción a opioides o cocaína.',
        reality:
          'Existen solapamientos parciales en redes de motivación y saliencia, pero las diferencias farmacológicas, conductuales y clínicas con un trastorno por consumo son sustanciales.',
      },
      {
        myth: 'El sufrimiento tras una ruptura dura exactamente un porcentaje fijo del tiempo de la relación.',
        reality:
          'No existe ninguna fórmula universal; las trayectorias de adaptación son heterogéneas y dependen del contexto y del apoyo disponible.',
      },
    ],
    applications:
      'Permite normalizar el malestar agudo, promover hábitos de descanso y apoyo social, reducir la rumiación y detectar cuándo conviene acompañamiento profesional.',
    refIds: ['nbk-537247', 'nbk-538496', 'nbk-539894', 'openstax-15-1'],
  },
  {
    id: 'duelo',
    title: 'Duelo',
    cluster: 'Vínculo y afecto',
    definition:
      'Respuesta natural, multifacética y culturalmente situada ante la pérdida definitiva de un ser querido (o de un vínculo u objeto significativo), que combina anhelo, tristeza, rememoración y reorganización vital.',
    networks: [
      'Red por defecto (corteza cingulada posterior, precúneo, corteza prefrontal medial)',
      'Hipocampo y amígdala (memoria episódica y carga emocional)',
      'Corteza cingulada anterior e ínsula (angustia y procesamiento interoceptivo)',
      'Núcleo accumbens (asociado al anhelo en algunos estudios observacionales)',
      'Corteza prefrontal lateral (regulación y flexibilidad adaptativa)',
    ],
    mechanisms:
      'Desde modelos actuales de aprendizaje predictivo, el duelo requiere actualizar lentamente un modelo interno profundamente consolidado que asume la presencia continua de la persona fallecida. Este proceso alterna momentos de confrontación con la pérdida y fases de restauración cotidiana.',
    neurotransmitters:
      'Involucra ejes neuroendocrinos del estrés (cortisol), activación autonómica (con cambios en variabilidad de la frecuencia cardíaca y sueño) y redes moduladoras afectivas. El duelo agudo no es un «desequilibrio químico» patológico, sino una respuesta adaptativa.',
    contextInfluence:
      'Las circunstancias del fallecimiento (esperado o súbito), los rituales comunitarios, las creencias culturales, las cargas prácticas y la red de acompañamiento condicionan el curso del duelo.',
    experienceInfluence:
      'La naturaleza del vínculo, pérdidas previas, salud física y mental previa y recursos personales influyen en cómo se integra la ausencia con el paso del tiempo.',
    evidenceSummary:
      'La investigación clínica y epidemiológica respalda que la mayoría de las personas atraviesan un duelo intenso pero integrado con el tiempo, mientras una minoría desarrolla duelo prolongado que requiere atención especializada. La neuroimagen sigue siendo exploratoria.',
    evidence: 'observacional',
    limitations:
      'Los estudios de neuroimagen del duelo tienen muestras reducidas y heterogéneas. No existe ningún biomarcador cerebral ni sanguíneo para distinguir duelo normal de duelo prolongado o depresión mayor.',
    myths: [
      {
        myth: 'Todas las personas atraviesan obligatoriamente cinco etapas lineales e idénticas del duelo.',
        reality:
          'La evidencia empírica muestra procesos dinámicos, no lineales y variables; el modelo de cinco etapas es descriptivo e histórico, no una secuencia obligatoria.',
      },
      {
        myth: 'Sentir alivio o momentos de alegría durante el duelo indica falta de afecto o negación.',
        reality:
          'La alternancia entre dolor por la pérdida y pausas restauradoras es habitual y compatible con un proceso saludable de adaptación.',
      },
    ],
    applications:
      'Guía el acompañamiento clínico respetuoso, la psicoeducación familiar, el cuidado del sueño y la identificación oportuna de signos de duelo prolongado o riesgo autolesivo.',
    refIds: ['nbk-538496', 'nbk-539894', 'openstax-15-1', 'ninds-sleep'],
  },
  {
    id: 'rechazo-social',
    title: 'Rechazo social',
    cluster: 'Vínculo y afecto',
    definition:
      'Experiencia subjetiva de exclusión, ostracismo o desvalorización por parte de una persona o grupo significativo, acompañada de malestar afectivo, alerta atencional y cambios motivacionales.',
    networks: [
      'Corteza cingulada anterior dorsal (dACC) y subgenual',
      'Ínsula anterior bilateral (saliencia e interocepción)',
      'Corteza prefrontal ventrolateral derecha (regulación del malestar)',
      'Corteza prefrontal medial y unión temporoparietal (evaluación social)',
    ],
    mechanisms:
      'El rechazo activa rápidamente sistemas de detección de discrepancia y amenaza social, eleva la vigilancia hacia señales interpersonales y desencadena respuestas autonómicas y de afrontamiento que pueden oscilar entre la búsqueda de reinclusión, la retirada o la irritabilidad.',
    neurotransmitters:
      'Implica modulación por sistemas opioides endógenos, eje HPA (cortisol en rechazo evaluativo agudo), noradrenalina y serotonina. La respuesta varía notablemente según la importancia del grupo y la interpretación cognitiva.',
    contextInfluence:
      'La ambigüedad del rechazo, el estatus percibido, la exposición pública y la presencia de otros vínculos de apoyo amortiguan o intensifican la reacción.',
    experienceInfluence:
      'Experiencias repetidas de exclusión, acoso escolar o discriminación incrementan la sensibilidad anticipatoria al rechazo y la tendencia a interpretar señales neutras como hostiles.',
    evidenceSummary:
      'Paradigmas experimentales (como juegos virtuales de exclusión) y metaanálisis de fMRI muestran activación consistente en red de saliencia y corteza prefrontal ventral. Los estudios multivariados precisan que los patrones de dolor físico y rechazo social son parcialmente distinguibles.',
    evidence: 'observacional',
    limitations:
      'Las tareas breves de laboratorio no reproducen la complejidad ni la cronicidad del estigma o la exclusión estructural. No es posible inferir sensibilidad individual al rechazo a partir de una imagen cerebral.',
    myths: [
      {
        myth: 'El rechazo social y una fractura ósea activan exactamente la misma señal neuronal de dolor.',
        reality:
          'Aunque comparten regiones de la red de saliencia a escala macroscópica, análisis de patrones finos y la ausencia de nocicepción periférica muestran que son procesos distintos.',
      },
      {
        myth: 'Tomar analgésicos comunes es una estrategia recomendada para tratar el rechazo emocional.',
        reality:
          'Algún experimento exploratorio aislado no constituye indicación clínica; los analgésicos conllevan riesgos y no abordan las causas ni las necesidades psicosociales.',
      },
    ],
    applications:
      'Relevante para programas escolares contra el acoso, entornos laborales inclusivos y entrenamiento en regulación emocional y reevaluación cognitiva.',
    refIds: ['nbk-537247', 'nbk-538496', 'nbk-539894', 'openstax-15-1'],
  },
  {
    id: 'nostalgia',
    title: 'Nostalgia',
    cluster: 'Vínculo y afecto',
    definition:
      'Emoción mixta y autorreferencial, a menudo descrita como agridulce, evocada por recuerdos autobiográficos significativos —frecuentemente sociales— que combina calidez afectiva y conciencia del paso del tiempo.',
    networks: [
      'Hipocampo y corteza parahipocampal (recuperación autobiográfica)',
      'Red por defecto (corteza prefrontal medial, corteza cingulada posterior)',
      'Estriado ventral y corteza orbitofrontal (valoración afectiva)',
      'Corteza auditiva y olfatoria de asociación (disparadores sensoriales frecuentes)',
    ],
    mechanisms:
      'Acopla la recuperación reconstructiva de memorias episódicas cargadas de contexto (especialmente mediante música u olores, estrechamente conectados con regiones límbicas) con procesos de autoidentidad y valoración afectiva ambivalente.',
    neurotransmitters:
      'No existe una firma neuroquímica específica de la nostalgia; intervienen moduladores comunes a la memoria emocional, la atención y la valencia afectiva (dopamina, acetilcolina, noradrenalina y serotonina).',
    contextInfluence:
      'Suele aparecer con mayor frecuencia en momentos de transición vital, incertidumbre, cambio cultural o soledad transitoria, y varía según el estilo narrativo familiar y cultural.',
    experienceInfluence:
      'La memoria es reconstructiva, no una grabación fiel: los recuerdos nostálgicos tienden a editarse y pueden resultar reconfortantes si refuerzan continuidad personal o dolorosos si se asocian a rumiación o duelo.',
    evidenceSummary:
      'La mayor parte de la evidencia proviene de psicología social experimental; los estudios de neuroimagen sobre nostalgia son todavía escasos y muestran coactivación de redes generales de memoria autobiográfica y recompensa.',
    evidence: 'limitada',
    limitations:
      'Evocar nostalgia en laboratorio (con música o fotografías antiguas) mezcla emoción, familiaridad y carga mnésica. Sus efectos sobre el estado de ánimo no son uniformemente positivos y dependen del estado basal de cada persona.',
    myths: [
      {
        myth: 'La nostalgia reproduce en el cerebro una copia exacta de cómo ocurrió el pasado.',
        reality:
          'Toda evocación autobiográfica es una reconstrucción activa influida por el estado emocional actual y por la tendencia a suavizar o reinterpretar detalles.',
      },
      {
        myth: 'La nostalgia siempre indica depresión o incapacidad para vivir en el presente.',
        reality:
          'Es una experiencia humana frecuente y generalmente benigna que a menudo fortalece la sensación de continuidad e identidad; solo preocupa si se vuelve rumiación incapacitante.',
      },
    ],
    applications:
      'Se investiga con cautela en intervenciones de reminiscencia y estimulación musical en adultos mayores y personas con deterioro cognitivo, así como en comprensión de la identidad narrativa.',
    refIds: ['nbk-538496', 'openstax-13-2', 'pmid-9852584', 'ninds-brain'],
  },
  {
    id: 'soledad',
    title: 'Soledad',
    cluster: 'Vínculo y afecto',
    definition:
      'Percepción subjetiva de discrepancia dolorosa entre la calidad o cantidad de relaciones sociales que una persona tiene y las que desea; es conceptualmente distinta del aislamiento social objetivo o de estar solo por elección.',
    networks: [
      'Red por defecto (procesamiento autorreferencial e imaginación social)',
      'Red de saliencia y amígdala (hipervigilancia ante señales sociales)',
      'Corteza prefrontal ventral y dorsolateral (regulación y evaluación interpersonal)',
      'Estriado ventral (modulación de la respuesta ante estímulos sociales)',
    ],
    mechanisms:
      'A corto plazo puede actuar como señal motivacional comparable a una alerta para restablecer conexión. Cuando se cronifica, tiende a asociarse con hipervigilancia hacia posibles amenazas sociales, fragmentación del sueño y activación sostenida de ejes de estrés.',
    neurotransmitters:
      'Se han reportado correlaciones grupales con mayor reactividad del cortisol, alteración de respuestas simpáticas y cambios inflamatorios sistémicos de bajo grado, además de modulación en sistemas monoaminérgicos. No existe un marcador bioquímico individual.',
    contextInfluence:
      'La urbanización, la precariedad, el estigma, la movilidad geográfica, el envejecimiento sin redes de cuidado y las barreras de accesibilidad son determinantes estructurales mayores.',
    experienceInfluence:
      'Duelos, migración, trastornos afectivos, dolor crónico y creencias aprendidas de desconfianza pueden retroalimentar la retirada social incluso cuando existen oportunidades de contacto.',
    evidenceSummary:
      'Amplios estudios longitudinales vinculan la soledad crónica con peor calidad de sueño, síntomas depresivos y mayor riesgo de morbimortalidad a nivel poblacional. La neuroimagen señala diferencias sutiles en conectividad de la red por defecto.',
    evidence: 'observacional',
    limitations:
      'Las correlaciones epidemiológicas reflejan interacciones complejas y bidireccionales con salud física, nivel socioeconómico y depresión. No es posible diagnosticar soledad mediante resonancia magnética.',
    myths: [
      {
        myth: 'Estar físicamente solo equivale a sufrir soledad patológica.',
        reality:
          'La soledad elegida (solitud) puede ser restauradora y creativa; por el contrario, una persona puede sentirse profundamente sola rodeada de gente.',
      },
      {
        myth: 'La soledad daña de forma instantánea e irreversible el cerebro.',
        reality:
          'Los riesgos descritos son estadísticos y asociados a cronicidad; fortalecer vínculos significativos y reducir factores de estrés atenúa sus efectos.',
      },
    ],
    applications:
      'Prioridad en salud pública y gerontología: intervenciones enfocadas tanto en crear espacios comunitarios como en abordar sesgos cognitivos de hipervigilancia social.',
    refIds: ['nbk-538496', 'openstax-15-1', 'ninds-sleep', 'nbk-551680'],
  },
  {
    id: 'empatia',
    title: 'Empatía',
    cluster: 'Vínculo y afecto',
    definition:
      'Conjunto multidimensional de procesos que permiten compartir o resonar afectivamente con el estado emocional ajeno (empatía afectiva) y comprender su perspectiva e intenciones (empatía cognitiva), manteniendo la distinción entre el yo y el otro.',
    networks: [
      'Ínsula anterior y corteza cingulada anterior media (empatía afectiva y saliencia)',
      'Unión temporoparietal (TPJ) y corteza prefrontal medial (toma de perspectiva y distinción yo-otro)',
      'Polo temporal y surco temporal superior (conocimiento social)',
      'Corteza premotora ventral y lóbulo parietal inferior (simulaciones sensoriomotoras)',
    ],
    mechanisms:
      'Coordina procesos rápidos y parcialmente automáticos de resonancia emocional con mecanismos reflexivos de inferencia y control. Distinguir claramente entre el propio estado y el ajeno permite transformar la resonancia en compasión prosocial en lugar de distrés personal paralizante.',
    neurotransmitters:
      'Intervienen sistemas serotoninérgicos, dopaminérgicos, opioides endógenos y oxitocina, siempre modulados por la atención, la pertenencia grupal percibida y el nivel de agotamiento.',
    contextInfluence:
      'La empatía es notablemente selectiva: suele incrementarse hacia personas cercanas o percibidas como parte del propio grupo y disminuir ante sobrecarga, deshumanización, fatiga o amenaza competitiva.',
    experienceInfluence:
      'La socialización temprana, la lectura, la exposición a perspectivas diversas, el entrenamiento deliberado en escucha activa y el estado de descanso moldean su expresión.',
    evidenceSummary:
      'Metaanálisis de fMRI diferencian de forma consistente un núcleo afectivo-motivacional (ínsula anterior/aMCC) y un sistema cognitivo de mentalización (TPJ/mPFC).',
    evidence: 'consolidada',
    limitations:
      'Gran parte de los estudios observan respuestas ante imágenes breves de dolor ajeno. La empatía no es sinónimo automático de conducta ética: puede sesgar decisiones hacia individuos identificables frente a grandes colectivos.',
    myths: [
      {
        myth: 'Las «neuronas espejo» explican por sí solas toda la empatía humana y el autismo.',
        reality:
          'Las neuronas espejo (descritas originalmente en corteza premotora de macacos para acciones motoras) son solo un componente menor; la «hipótesis del espejo roto» para el autismo no cuenta con respaldo sólido actual.',
      },
      {
        myth: 'La empatía es un rasgo fijo: o se nace con ella o no se tiene.',
        reality:
          'Tanto la empatía cognitiva como la respuesta compasiva fluctúan según el contexto y pueden entrenarse y preservarse mediante prácticas de regulación y autocuidado.',
      },
    ],
    applications:
      'Esencial en formación médica y de ciencias de la salud para equilibrar comprensión clínica, compasión sostenible y prevención del desgaste profesional.',
    refIds: ['nbk-537247', 'nbk-538496', 'nbk-539894', 'openstax-13-2'],
  },

  // ── 2. Emociones y amenaza (8) ──────────────────────────────────────────────
  {
    id: 'miedo',
    title: 'Miedo',
    cluster: 'Emociones y amenaza',
    definition:
      'Respuesta defensiva aguda y experiencia subjetiva desencadenada por la percepción de una amenaza concreta, identificable e inminente, orientada a la protección y supervivencia.',
    networks: [
      'Complejo amigdalino (núcleos basolateral y central: aprendizaje y coordinación de amenaza)',
      'Hipocampo (contexto espacial y temporal de la amenaza)',
      'Sustancia gris periacueductal (PAG: congelamiento, huida o lucha)',
      'Hipotálamo lateral y tronco encefálico (respuestas autonómicas)',
      'Corteza prefrontal ventromedial (extinción y señalización de seguridad)',
    ],
    mechanisms:
      'Es útil distinguir entre los circuitos de detección y respuesta defensiva (en gran parte subcorticales y rápidos) y la experiencia consciente de miedo, que integra corteza prefrontal, ínsula y memoria. La extinción no borra el recuerdo previo, sino que crea un nuevo aprendizaje inhibitorio dependiente de la corteza prefrontal ventromedial.',
    neurotransmitters:
      'Glutamato y GABA regulan la plasticidad en la amígdala y su inhibición por la corteza prefrontal; noradrenalina (locus coeruleus) y adrenalina/cortisol amplifican la alerta y consolidan la memoria emocional del evento.',
    contextInfluence:
      'La posibilidad de escape, la presencia de figuras de apoyo, la previsibilidad del estímulo y la información previa (aprendizaje observacional o verbal) regulan la magnitud de la reacción.',
    experienceInfluence:
      'El condicionamiento clásico, el aprendizaje por observación, la exposición gradual (extinción) y los eventos traumáticos modifican el umbral de respuesta ante señales similares.',
    evidenceSummary:
      'El condicionamiento de amenaza y su extinción constituyen uno de los circuitos mejor caracterizados en neurociencia traslacional (roedores y humanos), aunque el papel exacto de la amígdala en la vivencia subjetiva sigue refinándose.',
    evidence: 'consolidada',
    limitations:
      'Confundir la respuesta fisiológica defensiva con el sentimiento consciente de miedo lleva a errores conceptuales. Las mediciones de conductancia o amígdala no predicen por sí solas fobias ni conductas específicas.',
    myths: [
      {
        myth: 'La amígdala es exclusivamente el «centro del miedo».',
        reality:
          'La amígdala procesa saliencia y relevancia en general (incluidos estímulos positivos, novedosos y sociales), y la experiencia consciente de miedo requiere amplias redes corticales.',
      },
      {
        myth: 'La extinción del miedo consiste en «borrar» definitivamente la memoria original.',
        reality:
          'La extinción genera una nueva memoria inhibitoria sensible al contexto; por ello puede ocurrir recuperación espontánea o renovación.',
      },
    ],
    applications:
      'Sustenta terapias de exposición gradual basadas en evidencia para fobias y trastornos relacionados con el trauma, así como el diseño de alertas de seguridad.',
    refIds: ['nbk-537247', 'nbk-538496', 'nbk-539894', 'openstax-15-1'],
  },
  {
    id: 'ansiedad',
    title: 'Ansiedad',
    cluster: 'Emociones y amenaza',
    definition:
      'Estado afectivo, cognitivo y fisiológico anticipatorio caracterizado por aprensión sostenida, preocupación y alerta orientada hacia amenazas futuras, inciertas o difusas; es adaptativa en niveles moderados y clínica cuando resulta desproporcionada e incapacitante.',
    networks: [
      'Núcleo del lecho de la estría terminal (BNST, amígdala extendida: amenaza incierta sostenida)',
      'Amígdala y corteza cingulada anterior',
      'Ínsula anterior (amplificación interoceptiva de latidos o disnea)',
      'Hipocampo anterior (evaluación de conflicto y contexto)',
      'Corteza prefrontal dorsolateral y ventromedial (control atencional y regulación)',
    ],
    mechanisms:
      'Implica sesgos atencionales hacia posibles peligros, sobreestimación de la probabilidad o gravedad de resultados adversos y mayor vigilancia interoceptiva. A diferencia del miedo agudo, tiende a sostenerse mediante bucles cognitivos de preocupación y conductas de evitación que impiden comprobar la seguridad real.',
    neurotransmitters:
      'Participan en redes interconectadas los sistemas GABAérgico, serotoninérgico, noradrenérgico y glutamatérgico, junto con el eje HPA. No se reduce a un simple «déficit de serotonina» o «exceso de adrenalina».',
    contextInfluence:
      'La inseguridad laboral o económica, la privación de sueño, el consumo elevado de estimulantes (p. ej., cafeína), las presiones académicas y la exposición continua a noticias alarmantes incrementan su intensidad.',
    experienceInfluence:
      'La susceptibilidad heredada interactúa con adversidades, estilos de afrontamiento evitativos y aprendizaje de control; afrontar gradualmente la incertidumbre reduce la sensibilidad anticipatoria.',
    evidenceSummary:
      'La neurociencia afectiva y la psiquiatría respaldan modelos de desregulación en circuitos frontolímbicos y de amenaza sostenida, aunque los tamaños de efecto de neuroimagen individuales son modestos y heterogéneos.',
    evidence: 'modelo_educativo',
    limitations:
      'Ningún estudio de neuroimagen ni análisis de laboratorio diagnostica un trastorno de ansiedad; el diagnóstico es estrictamente clínico y considera duración, malestar e interferencia funcional.',
    myths: [
      {
        myth: 'Toda ansiedad es una enfermedad que debe eliminarse por completo.',
        reality:
          'La ansiedad transitoria y proporcional facilita la preparación y el cuidado ante retos futuros; se vuelve clínica solo cuando es persistente, desbordante o interfiere con la vida diaria.',
      },
      {
        myth: 'Evitar por completo todo lo que genera ansiedad hace que desaparezca a largo plazo.',
        reality:
          'La evitación alivia a corto plazo, pero refuerza negativamente la señal de peligro e impide el aprendizaje de seguridad.',
      },
    ],
    applications:
      'Orienta intervenciones psicológicas de primera línea (reevaluación cognitiva, exposición, higiene del sueño y respiración lenta) y, cuando está indicado clínicamente, manejo médico supervisado.',
    refIds: ['nbk-537247', 'nbk-538496', 'nbk-539894', 'openstax-15-1'],
  },
  {
    id: 'estres',
    title: 'Estrés',
    cluster: 'Emociones y amenaza',
    definition:
      'Respuesta neuroendocrina, autonómica, inmunológica y conductual del organismo ante demandas internas o externas (estresores) que se perciben como exigentes o superiores a los recursos inmediatos disponibles.',
    networks: [
      'Eje hipotálamo-hipófisis-adrenal (HPA: núcleo paraventricular, adenohipófisis, corteza suprarrenal)',
      'Sistema simpático-adrenomedular (SAM: locus coeruleus, médula suprarrenal)',
      'Hipocampo (retroalimentación negativa sobre glucocorticoides)',
      'Corteza prefrontal (evaluación y control ejecutivo)',
      'Amígdala (activación ante amenaza o pérdida de control)',
    ],
    mechanisms:
      'Ante un estresor agudo, el eje SAM actúa en segundos (adrenalina/noradrenalina) movilizando energía y frecuencia cardíaca, y el eje HPA actúa en minutos (cortisol) modulando metabolismo e inmunidad. Si la activación se vuelve crónica sin recuperación (carga alostática), puede perjudicar sueño, memoria de trabajo y flexibilidad cognitiva.',
    neurotransmitters:
      'Adrenalina, noradrenalina, CRH, ACTH y cortisol coordinan la alostasis. El cortisol no es una «toxina maligna»: cumple un ritmo circadiano esencial para el despertar, la glucemia y la regulación inflamatoria.',
    contextInfluence:
      'La imprevisibilidad, la falta de control percibido, la sobrecarga sostenida, la pobreza, la discriminación y la calidad del apoyo social determinan gran parte de la carga alostática.',
    experienceInfluence:
      'El estrés temprano severo puede calibrar la sensibilidad del eje HPA, mientras que la actividad física regular, el sueño reparador, la autonomía y el afrontamiento activo favorecen la recuperación.',
    evidenceSummary:
      'La fisiología de los ejes SAM y HPA y los efectos diferenciados del estrés agudo frente al crónico cuentan con sólida evidencia convergente en fisiología, endocrinología y epidemiología.',
    evidence: 'consolidada',
    limitations:
      'Una medición aislada de cortisol salival o sérico tiene escaso valor para diagnosticar «estrés crónico» por su intensa variabilidad circadiana y situacional.',
    myths: [
      {
        myth: 'El cortisol es una hormona puramente dañina que hay que «bloquear» o reducir a cero.',
        reality:
          'El cortisol es vital para la homeostasis energética, vascular e inmunitaria; lo problemático es la desregulación sostenida y la ausencia de recuperación.',
      },
      {
        myth: 'Un día de estrés intenso «mata» masivamente neuronas del hipocampo.',
        reality:
          'Los cambios observados en modelos de estrés crónico implican principalmente remodelación dendrítica y sináptica en gran medida reversible al cesar el estresor.',
      },
    ],
    applications:
      'Base científica para políticas de salud ocupacional, prevención cardiovascular, higiene del sueño, pausas activas y manejo multimodal del estrés académico y clínico.',
    refIds: ['openstax-15-1', 'openstax-13-2', 'nbk-539894', 'nbk-551680', 'ninds-sleep'],
  },
  {
    id: 'ira',
    title: 'Ira',
    cluster: 'Emociones y amenaza',
    definition:
      'Emoción de valencia negativa y motivación de aproximación (a diferencia del miedo, orientado a la evitación) desencadenada por frustración de metas, provocación, amenaza o percepción de injusticia.',
    networks: [
      'Amígdala e hipotálamo (activación reactiva y respuesta autonómica)',
      'Sustancia gris periacueductal (conductas defensivas de aproximación)',
      'Corteza orbitofrontal y prefrontal ventromedial (inhibición y valoración de consecuencias)',
      'Ínsula anterior y corteza cingulada anterior (saliencia y conflicto)',
    ],
    mechanisms:
      'Combina una elevación rápida de la activación simpática con una valoración cognitiva de bloqueo injusto o culpa atribuida. La emoción de ira no equivale automáticamente a agresión: la corteza prefrontal modula si se expresa de forma asertiva, contenida o impulsiva.',
    neurotransmitters:
      'Intervienen noradrenalina (activación), serotonina (modulación del control de impulsos a nivel de red), dopamina (aproximación) y hormonas esteroideas cuyo papel es dependiente del contexto social y de estatus, nunca determinista.',
    contextInfluence:
      'El hacinamiento, el calor extremo, la fatiga, el dolor, la privación de sueño, el alcohol y las normas culturales que validan o sancionan la hostilidad influyen en su escalada.',
    experienceInfluence:
      'Modelos familiares de resolución de conflictos, habilidades de comunicación asertiva y entrenamiento en pausa regulatoria cambian drásticamente la expresión conductual de la ira.',
    evidenceSummary:
      'La neurociencia afectiva y la psicología experimental distinguen la experiencia emocional de la conducta agresiva, asociando la regulación prefrontal con menor agresión impulsiva.',
    evidence: 'observacional',
    limitations:
      'Los patrones de neuroimagen no permiten predecir violencia ni evaluar responsabilidad legal individual. Las inducciones de ira en laboratorio son breves y de baja intensidad.',
    myths: [
      {
        myth: '«Desahogar» la ira golpeando objetos o gritando (catarsis agresiva) la elimina de forma duradera.',
        reality:
          'Los estudios experimentales muestran que ensayar conductas agresivas suele mantener o incrementar la activación fisiológica y la ira posterior; estrategias que reducen el arousal son más eficaces.',
      },
      {
        myth: 'La testosterona causa agresión automática e incontrolable.',
        reality:
          'La evidencia actual indica efectos modestos y dependientes del contexto (p. ej., búsqueda de estatus, que en ciertos entornos puede ser incluso prosocial).',
      },
    ],
    applications:
      'Promueve la diferenciación entre sentir ira (información legítima sobre límites o injusticia) y actuar violentamente, apoyando entrenamiento en asertividad, pausa fisiológica y resolución de conflictos.',
    refIds: ['nbk-537247', 'nbk-538496', 'nbk-539894', 'openstax-15-1'],
  },
  {
    id: 'tristeza',
    title: 'Tristeza',
    cluster: 'Emociones y amenaza',
    definition:
      'Emoción básica de baja activación fisiológica y valencia negativa que surge ante la pérdida, la decepción o la imposibilidad de alcanzar una meta valiosa; es distinta de un episodio depresivo mayor.',
    networks: [
      'Corteza cingulada anterior subgenual (área 25 y regiones adyacentes)',
      'Corteza prefrontal ventromedial e ínsula anterior',
      'Amígdala e hipocampo (carga afectiva y memoria autobiográfica)',
      'Red por defecto (introspección y evaluación personal)',
    ],
    mechanisms:
      'Fomenta un estilo de procesamiento más lento, analítico e introspectivo, reduce temporalmente la búsqueda de recompensas novedosas y emite señales comunicativas (expresión facial, tono de voz, llanto) que pueden movilizar apoyo social.',
    neurotransmitters:
      'Involucra redes moduladas por serotonina, noradrenalina, dopamina, glutamato y GABA, así como el equilibrio autonómico. No existe una simple ecuación de «baja serotonina = tristeza».',
    contextInfluence:
      'El reconocimiento social del dolor emocional, el acceso a escucha empática, el descanso y los factores estresantes concurrentes determinan su duración e impacto.',
    experienceInfluence:
      'La aceptación emocional suele facilitar que la tristeza transite y se resuelva; en cambio, la supresión rígida o la rumiación autocrítica tienden a prolongarla.',
    evidenceSummary:
      'Metaanálisis de fMRI en inducción emocional hallan cambios distribuidos en cíngulo anterior, ínsula y corteza prefrontal medial, con fuerte superposición con otras emociones.',
    evidence: 'observacional',
    limitations:
      'Los patrones de tristeza inducida en laboratorio varían entre tareas y personas; ninguna prueba de imagen distingue tristeza cotidiana de depresión clínica.',
    myths: [
      {
        myth: 'Sentirse triste es sinónimo de tener depresión y requiere medicación inmediata.',
        reality:
          'La tristeza es una emoción normal y transitoria; la depresión mayor es un síndrome clínico persistente con múltiples síntomas cognitivos, afectivos y somáticos.',
      },
      {
        myth: 'La depresión y la tristeza se deben exclusivamente a un déficit simple de serotonina.',
        reality:
          'La evidencia actual respalda modelos multifactoriales que integran plasticidad sináptica, redes distribuidas, estrés, factores psicológicos y determinantes sociales.',
      },
    ],
    applications:
      'Ayuda a validar la función adaptativa de la tristeza sin patologizarla, y a reconocer señales de alarma (persistencia, anhedonia, deterioro funcional) que justifican consulta profesional.',
    refIds: ['nbk-537247', 'nbk-538496', 'nbk-539894', 'ninds-brain'],
  },
  {
    id: 'alegria',
    title: 'Alegría',
    cluster: 'Emociones y amenaza',
    definition:
      'Estado afectivo positivo asociado al logro de metas, la conexión significativa, el juego, la novedad gratificante o el bienestar compartido, acompañado de apertura atencional y disposición conductual.',
    networks: [
      'Estriado ventral y núcleo accumbens',
      'Corteza orbitofrontal y prefrontal ventromedial (valoración hedónica)',
      'Corteza cingulada anterior pregenual e ínsula',
      'Pálido ventral y circuitos corticoestriatales',
    ],
    mechanisms:
      'En neurociencia afectiva se distinguen el placer consumatorio («gustar» o liking) y el impulso motivacional («querer» o wanting). La alegría cotidiana integra además valoración cognitiva de significado, comparación con expectativas y, con frecuencia, resonancia social.',
    neurotransmitters:
      'Sistemas opioides endógenos y endocannabinoides se asocian más directamente con el componente hedónico en modelos experimentales, mientras la dopamina modula el incentivo y el aprendizaje. La alegría no es un simple «pico de dopamina».',
    contextInfluence:
      'El bienestar compartido, la seguridad material básica, el ocio, la salud y los valores culturales (p. ej., énfasis en entusiasmo alto frente a calma serena) modulan su manifestación.',
    experienceInfluence:
      'La adaptación hedónica atenúa gradualmente los cambios materiales, mientras que la gratitud reflexiva, la variedad de experiencias y las relaciones suelen sostener el bienestar afectivo de forma más estable.',
    evidenceSummary:
      'La evidencia combina psicología positiva experimental y estudios de neuroimagen sobre procesamiento de recompensa y valencia positiva, que muestran redes ampliamente solapadas con la valoración general.',
    evidence: 'observacional',
    limitations:
      'Las emociones positivas son breves y difíciles de capturar con naturalidad dentro de un escáner de RM. El bienestar subjetivo es un fenómeno más amplio que la suma de episodios de alegría intensa.',
    myths: [
      {
        myth: 'La dopamina y la serotonina son el «cuarteto mágico de la felicidad» que se activa con trucos rápidos.',
        reality:
          'Ambos neurotransmisores cumplen múltiples funciones fisiológicas (incluidas motricidad, alerta, sueño y digestión); no son sustancias dedicadas a la felicidad.',
      },
      {
        myth: 'Una mente sana debe mantenerse constantemente alegre y evitar emociones negativas.',
        reality:
          'La flexibilidad emocional —experimentar y regular todo el repertorio afectivo según el contexto— se asocia mucho mejor con la salud mental que la positividad forzada.',
      },
    ],
    applications:
      'Promueve enfoques realistas de bienestar basados en vínculos, descanso, actividad significativa y equilibrio emocional en lugar de la búsqueda compulsiva de euforia.',
    refIds: ['nbk-538496', 'nbk-539894', 'openstax-13-2', 'ninds-brain'],
  },
  {
    id: 'culpa',
    title: 'Culpa',
    cluster: 'Emociones y amenaza',
    definition:
      'Emoción autoconsciente y moral centrada en una acción u omisión concreta percibida como dañina o contraria a los propios valores o normas sociales («hice algo malo»), habitualmente orientada a la reparación.',
    networks: [
      'Corteza prefrontal medial y dorsomedial (autoevaluación y mentalización)',
      'Ínsula anterior y corteza cingulada anterior (malestar y detección de transgresión)',
      'Unión temporoparietal y surco temporal superior (perspectiva de la persona afectada)',
      'Polo temporal anterior y corteza orbitofrontal lateral (conocimiento normativo y corrección conductual)',
    ],
    mechanisms:
      'Requiere integrar autoconciencia, teoría de la mente (evaluar el daño causado a otro), memoria de normas internalizadas y control ejecutivo para planificar conductas reparadoras (disculpa, restitución o cambio de comportamiento).',
    neurotransmitters:
      'No existe una sustancia química de la culpa; intervienen moduladores generales de afecto, aprendizaje aversivo y control cognitivo (serotonina, dopamina y noradrenalina) dentro de redes frontotemporal-límbicas.',
    contextInfluence:
      'Los códigos éticos, legales y culturales, el grado de responsabilidad percibida, las expectativas familiares y la posibilidad real de reparar el daño determinan si la culpa es proporcional o excesiva.',
    experienceInfluence:
      'La culpa adaptativa promueve empatía y responsabilidad; en contraste, la culpa desproporcionada o crónica (p. ej., tras duelos o en contextos de abuso) suele asociarse a autocrítica rígida o síntomas depresivos.',
    evidenceSummary:
      'Estudios de neuroimagen con dilemas morales e inducción narrativa muestran reclutamiento conjunto de redes de mentalización, saliencia y valoración normativa, con considerable solapamiento respecto a la vergüenza y el arrepentimiento.',
    evidence: 'observacional',
    limitations:
      'Las viñetas hipotéticas en laboratorio evocan emociones mucho menos intensas que situaciones reales. No es posible medir sinceridad del remordimiento ni culpabilidad moral con neuroimagen.',
    myths: [
      {
        myth: 'Culpa y vergüenza son exactamente la misma emoción con distinto nombre.',
        reality:
          'Aunque coexisten con frecuencia, la culpa evalúa una conducta específica y suele motivar reparación, mientras que la vergüenza tiende a evaluar negativamente a la persona entera e induce retirada.',
      },
      {
        myth: 'Una persona sin culpa excesiva carece de empatía o conciencia moral.',
        reality:
          'La responsabilidad ética madura no exige autocastigo constante, sino capacidad de reconocer errores, reparar daños y aprender.',
      },
    ],
    applications:
      'Relevante en psicoterapia, educación ética, prevención del agotamiento en cuidadores y comprensión de la justicia restaurativa.',
    refIds: ['nbk-537247', 'nbk-538496', 'nbk-539894', 'ninds-brain'],
  },
  {
    id: 'verguenza',
    title: 'Vergüenza',
    cluster: 'Emociones y amenaza',
    definition:
      'Emoción autoconsciente intensa centrada en la evaluación global negativa del propio yo («soy defectuoso o indigno»), frecuentemente vinculada al temor a la exposición, al juicio o a la pérdida de estatus y pertenencia.',
    networks: [
      'Ínsula anterior y corteza cingulada anterior dorsal (amenaza social y rubor/activación interoceptiva)',
      'Amígdala (reactividad ante evaluación negativa)',
      'Corteza prefrontal dorsolateral y medial (autoescrutinio y rumiación)',
      'Corteza cingulada posterior y red por defecto (procesamiento autorreferencial)',
    ],
    mechanisms:
      'Activa respuestas de amenaza social y retraimiento conductual (bajar la mirada, encoger la postura, deseo de ocultarse), con mayor activación autonómica (incluyendo vasodilatación facial) y del eje HPA en tareas de evaluación pública incontrolable.',
    neurotransmitters:
      'El estrés socioevaluativo asociado a vergüenza intensa puede elevar cortisol y noradrenalina en estudios grupales, junto con modulación serotoninérgica y autonómica. No existe un marcador bioquímico específico.',
    contextInfluence:
      'La humillación pública, las normas culturales de honor y reputación, el estigma y la exposición en redes digitales amplifican fuertemente esta emoción.',
    experienceInfluence:
      'Crítica crónica temprana, rechazo repetido o trauma relacional aumentan la propensión a la vergüenza; la autocompasión y entornos seguros de validación facilitan transformarla en aprendizaje.',
    evidenceSummary:
      'La psicología social y la psicofisiología documentan que las amenazas al estatus social evocan respuestas robustas de cortisol; la neuroimagen muestra activación de redes de saliencia y autoevaluación.',
    evidence: 'observacional',
    limitations:
      'Su distinción neural exacta respecto a la culpa y la ansiedad social sigue siendo sutil y dependiente del paradigma experimental.',
    myths: [
      {
        myth: 'Humillar o avergonzar públicamente a alguien es la forma más eficaz de motivar un cambio de conducta.',
        reality:
          'La vergüenza intensa suele generar ocultamiento, defensividad y evitación, mientras que la retroalimentación específica y respetuosa favorece cambios sostenibles.',
      },
      {
        myth: 'Sonrojarse siempre demuestra que alguien está mintiendo.',
        reality:
          'El rubor es una respuesta autonómica simpática a la atención social, timidez o incomodidad, no un detector fiable de engaño.',
      },
    ],
    applications:
      'Clave en educación (evitar pedagogías punitivas), comunicación clínica libre de estigma (p. ej., en salud mental o adicciones) y manejo terapéutico del trauma.',
    refIds: ['nbk-537247', 'nbk-538496', 'openstax-15-1', 'nbk-539894'],
  },

  // ── 3. Motivación y control (7) ─────────────────────────────────────────────
  {
    id: 'motivacion',
    title: 'Motivación',
    cluster: 'Motivación y control',
    definition:
      'Conjunto de procesos dinámicos que inician, orientan, energizan y sostienen la conducta hacia metas (aproximación) o alejándola de resultados adversos (evitación), integrando valor esperado, esfuerzo y contexto.',
    networks: [
      'Área tegmental ventral (ATV) y núcleo accumbens (vigorización y saliencia de incentivo)',
      'Corteza cingulada anterior dorsal (análisis esfuerzo-recompensa)',
      'Corteza prefrontal ventromedial y orbitofrontal (valor subjetivo de metas)',
      'Corteza prefrontal dorsolateral (mantenimiento de objetivos y planificación)',
      'Estriado dorsal (ejecución orientada a metas y automatización)',
    ],
    mechanisms:
      'La motivación calcula continuamente si el beneficio esperado justifica el costo físico, cognitivo o temporal requerido. Integra estados homeostáticos (hambre, fatiga, sueño), señales ambientales predictoras y metas abstractas a largo plazo.',
    neurotransmitters:
      'La dopamina mesolímbica participa decisivamente en el vigor conductual, la disposición a invertir esfuerzo y la saliencia de incentivo (no en el placer pasivo); noradrenalina, acetilcolina, serotonina y orexinas modulan alerta, persistencia y balance energético.',
    contextInfluence:
      'La autonomía, el propósito percibido, la claridad de retroalimentación, la dificultad calibrada, el descanso adecuado y el entorno social determinan gran parte de la motivación.',
    experienceInfluence:
      'Las experiencias previas de autoeficacia o indefensión aprendida ajustan la expectativa de éxito; las recompensas externas mal diseñadas pueden en algunos casos desplazar la motivación intrínseca.',
    evidenceSummary:
      'Amplia convergencia entre neurobiología animal (costo-esfuerzo en estriado ventral y dACC), neurología clínica (apatía tras lesiones frontoestriatales) y psicología educativa.',
    evidence: 'consolidada',
    limitations:
      'Los «niveles de dopamina» no pueden medirse de forma cotidiana ni equivalen a «fuerza de voluntad». La apatía clínica puede originarse en múltiples causas médicas, neurológicas o sociales.',
    myths: [
      {
        myth: 'El «ayuno de dopamina» extremo vacía el cerebro de dopamina y lo «reinicia».',
        reality:
          'Es fisiológicamente imposible y sería incompatible con el movimiento normal vaciar la dopamina mediante abstinencia de estímulos; reducir distracciones simplemente reorganiza hábitos y atención.',
      },
      {
        myth: 'Primero hay que sentir una gran inspiración emocional y solo después empezar a actuar.',
        reality:
          'Con frecuencia la motivación se retroalimenta tras iniciar acciones pequeñas y obtener señales tempranas de progreso.',
      },
    ],
    applications:
      'Orienta el diseño curricular universitario (metas alcanzables, autonomía y retroalimentación), rehabilitación neurológica y evaluación diferencial de la apatía frente a la depresión.',
    refIds: ['nbk-538496', 'nbk-539894', 'openstax-13-2', 'ninds-brain'],
  },
  {
    id: 'perseverancia',
    title: 'Perseverancia',
    cluster: 'Motivación y control',
    definition:
      'Capacidad de sostener el esfuerzo y ajustar estrategias a lo largo del tiempo hacia un objetivo valioso a pesar de obstáculos, demoras en la recompensa o frustración; cuando es adaptativa se combina con flexibilidad para abandonar metas inviables.',
    networks: [
      'Corteza cingulada anterior dorsal y media anterior (monitoreo de esfuerzo y persistencia)',
      'Corteza prefrontal dorsolateral y frontopolar (mantenimiento jerárquico de metas)',
      'Ínsula anterior (tolerancia al malestar y señales interoceptivas de fatiga)',
      'Circuitos frontoestriatales (actualización del valor ante retroalimentación)',
    ],
    mechanisms:
      'Equilibra dos funciones en tensión: estabilidad cognitiva (proteger la meta frente a distracciones) y flexibilidad cognitiva (cambiar de táctica o desistir estratégicamente cuando el costo supera al beneficio real).',
    neurotransmitters:
      'Implica regulación catecolaminérgica (dopamina en corteza prefrontal y estriado para persistencia ante esfuerzo; noradrenalina en equilibrio exploración-explotación) y serotonina (asociada en modelos experimentales a tolerancia a la espera).',
    contextInfluence:
      'Recursos materiales, mentoría, seguridad psicológica, descanso y retroalimentación constructiva influyen tanto o más que los rasgos individuales en la persistencia real.',
    experienceInfluence:
      'Atribuir el progreso a estrategias mejorables, dividir metas grandes en hitos medibles y aprender de errores sin catastrofismo fortalecen la perseverancia.',
    evidenceSummary:
      'La investigación en control cognitivo y neuroeconomía estudia la toma de decisiones basada en esfuerzo; los constructos populares como el «grit» muestran correlaciones modestas y gran solapamiento con la responsabilidad.',
    evidence: 'modelo_educativo',
    limitations:
      'No existe una única región cerebral responsable de la «fuerza de voluntad». Idealizar la perseverancia ciega ignora el agotamiento (burnout) y las barreras estructurales.',
    myths: [
      {
        myth: 'Existe un área cerebral aislada que «crece» haciendo tareas desagradables sin descanso y garantiza el éxito.',
        reality:
          'Aunque la corteza cingulada anterior media participa en la evaluación de esfuerzo, atribuirle el éxito vital ignora redes amplias, descanso y factores socioeconómicos.',
      },
      {
        myth: 'Renunciar a una meta siempre refleja debilidad o falta de carácter.',
        reality:
          'La desvinculación estratégica de objetivos inviables o dañinos es una función ejecutiva adaptativa que libera recursos para metas más valiosas.',
      },
    ],
    applications:
      'Apoya estrategias de estudio a largo plazo, adherencia a rehabilitación física y neuropsicológica, y prevención de desgaste en entornos universitarios exigentes.',
    refIds: ['nbk-537247', 'nbk-538496', 'nbk-539894', 'openstax-13-2'],
  },
  {
    id: 'autocontrol',
    title: 'Autocontrol',
    cluster: 'Motivación y control',
    definition:
      'Conjunto de procesos de control cognitivo y valoración que permiten inhibir impulsos inmediatos o resolver conflictos a favor de metas de mayor valor a mediano o largo plazo.',
    networks: [
      'Corteza prefrontal ventrolateral derecha (giro frontal inferior: inhibición motora)',
      'Corteza prefrontal dorsolateral (modulación del valor a largo plazo)',
      'Corteza prefrontal ventromedial (integración de señales de valor inmediato y diferido)',
      'Corteza cingulada anterior (detección de conflicto)',
      'Área motora presuplementaria y ganglios basales (vía hiperdirecta de frenado)',
    ],
    mechanisms:
      'Más que una «lucha de fuerza bruta» entre razón y emoción, los modelos contemporáneos lo describen como un proceso de integración de valor: la atención y el contexto ponderan los atributos de cada opción hasta que una supera el umbral de decisión.',
    neurotransmitters:
      'Dopamina, noradrenalina y serotonina modulan la relación señal-ruido en circuitos frontoestriatales, mientras el equilibrio glutamato/GABA sostiene la inhibición motora a través del núcleo subtalámico.',
    contextInfluence:
      'Diseñar el entorno (reducir tentaciones visibles, aumentar fricción para conductas no deseadas) resulta mucho más eficaz que depender únicamente de inhibición constante. La privación de sueño y el estrés agudo deterioran temporalmente el control ejecutivo.',
    experienceInfluence:
      'El autocontrol madura progresivamente desde la infancia hasta la adultez joven junto con la maduración de las conexiones frontoestriatales, y mejora mediante hábitos estables y planes «si-entonces».',
    evidenceSummary:
      'Las redes de inhibición de respuesta y descuento temporal están ampliamente replicadas. En contraste, la clásica teoría del «agotamiento del ego» como gasto de glucosa cerebral ha fallado en grandes replicaciones recientes.',
    evidence: 'consolidada',
    limitations:
      'Las pruebas clásicas de demora de la gratificación en la infancia pierden gran parte de su poder predictivo al controlar por nivel socioeconómico, estabilidad familiar y confianza en el entorno.',
    myths: [
      {
        myth: 'El autocontrol es un músculo cuya «batería» se recarga bebiendo limonada con azúcar (glucosa).',
        reality:
          'El efecto de agotamiento del ego resultó mucho menor o nulo en replicaciones prerregistradas; las fluctuaciones suelen reflejar fatiga, aburrimiento y cambios motivacionales, no depleción real de glucosa cerebral.',
      },
      {
        myth: 'Las personas con alto autocontrol pasan el día resistiendo tentaciones a pura fuerza de voluntad.',
        reality:
          'Los estudios cotidianos muestran que suelen estructurar su ambiente y sus hábitos para encontrar menos conflictos en primer lugar.',
      },
    ],
    applications:
      'Sustenta la arquitectura de entornos saludables, técnicas de intención de implementación, manejo del sueño y educación ejecutiva.',
    refIds: ['nbk-537247', 'nbk-538496', 'nbk-539894', 'ninds-sleep'],
  },
  {
    id: 'formacion-de-habitos',
    title: 'Formación de hábitos',
    cluster: 'Motivación y control',
    definition:
      'Proceso de aprendizaje mediante el cual una secuencia conductual repetida consistentemente en presencia de una señal contextual estable se vuelve progresivamente más automática y menos dependiente del control deliberado y del resultado inmediato.',
    networks: [
      'Estriado dorsomedial / caudado y corteza prefrontal (fase inicial orientada a metas)',
      'Estriado dorsolateral / putamen y corteza sensoriomotora (fase habitual y automatización)',
      'Estriado ventral y neuronas dopaminérgicas mesencefálicas (señales de refuerzo y aprendizaje)',
      'Cerebelo (precisión y encadenamiento motor)',
    ],
    mechanisms:
      'Con la repetición en contextos consistentes, el control conductual tiende a desplazarse parcialmente desde bucles asociativos flexibles (corticoestriatales dorsomediales) hacia bucles sensoriomotores más eficientes (dorsolaterales), agrupando secuencias de acciones («chunking») disparadas por claves contextuales.',
    neurotransmitters:
      'La plasticidad sináptica corticoestriatal depende de la interacción entre glutamato, dopamina (errores de predicción durante la adquisición), acetilcolina de interneuronas estriatales y endocannabinoides.',
    contextInfluence:
      'La estabilidad de la señal ambiental (hora, lugar, acción precedente) y la baja fricción son determinantes; cambiar de entorno suele debilitar hábitos antiguos y abrir una ventana para crear nuevos.',
    experienceInfluence:
      'Los hábitos complejos requieren más tiempo y repetición que los simples. Un tropiezo aislado no «borra» el aprendizaje acumulado; retomar la asociación señal-rutina conserva la tendencia.',
    evidenceSummary:
      'El tránsito entre control dirigido a metas y habitual cuenta con sólida base en neurociencia animal y convergencia moderada en humanos, aunque la disociación estricta en laboratorio humano sigue siendo objeto de debate activo.',
    evidence: 'modelo_educativo',
    limitations:
      'No existe una línea divisoria rígida: la mayoría de las conductas humanas complejas combinan componentes habituales y control deliberado según la situación.',
    myths: [
      {
        myth: 'Todos los hábitos se forman exactamente en 21 días.',
        reality:
          'Ese mito proviene de una observación anecdótica mal citada de los años 1960. En estudios longitudinales reales, la automatización tarda en promedio alrededor de dos meses, con rangos muy amplios (de pocas semanas a más de 250 días) según la complejidad.',
      },
      {
        myth: 'Para eliminar un hábito basta con «borrar» la neurona donde está guardado.',
        reality:
          'Los hábitos son patrones distribuidos; suelen modificarse de forma más eficaz alterando las señales del entorno y sustituyendo la rutina por una alternativa funcional.',
      },
    ],
    applications:
      'Fundamental para adherencia terapéutica, técnicas de estudio espaciado, ejercicio físico, higiene del sueño y ergonomía conductual.',
    refIds: ['nbk-538496', 'nbk-539894', 'pmid-9852584', 'openstax-13-2'],
  },
  {
    id: 'sistemas-de-recompensa',
    title: 'Sistemas de recompensa',
    cluster: 'Motivación y control',
    definition:
      'Redes distribuidas que codifican expectativas, errores de predicción, valoración subjetiva y saliencia motivacional para guiar el aprendizaje por refuerzo y la selección de acciones adaptativas.',
    networks: [
      'Vía mesolímbica (ATV → núcleo accumbens / estriado ventral)',
      'Vía mesocortical (ATV → corteza prefrontal)',
      'Corteza orbitofrontal y prefrontal ventromedial (escala común de valor)',
      'Pálido ventral, amígdala basolateral y habénula lateral (señales aversivas y omisión de recompensa)',
    ],
    mechanisms:
      'Las neuronas dopaminérgicas mesencefálicas codifican, entre otras señales, errores de predicción de recompensa (RPE): aumentan su disparo fásico cuando un resultado supera lo esperado, se mantienen estables si coincide con la predicción y disminuyen cuando una recompensa esperada se omite, ajustando pesos sinápticos en el estriado.',
    neurotransmitters:
      'La dopamina señala aprendizaje predictivo, saliencia y vigor («querer»); opioides endógenos y endocannabinoides intervienen más en el impacto hedónico («gustar»); glutamato, GABA y serotonina regulan el circuito de forma integral.',
    contextInfluence:
      'Los programas de refuerzo variable o intermitente (presentes en juegos de azar y ciertos diseños digitales) generan mayor persistencia conductual y expectación que las recompensas totalmente predecibles.',
    experienceInfluence:
      'La exposición repetida a estímulos muy potentes o a sustancias con acción farmacológica directa sobre el circuito puede sensibilizar el deseo hacia señales asociadas sin aumentar necesariamente el placer disfrutado.',
    evidenceSummary:
      'La hipótesis del error de predicción de recompensa y la distinción wanting/liking se encuentran entre los marcos más influyentes y rigurosamente probados de la neurociencia computacional y conductual.',
    evidence: 'consolidada',
    limitations:
      'Llamarlo simplemente «circuito del placer» es inexacto: también responde a novedad, sorpresa, esfuerzo y estímulos aversivos salientes. No permite reducir decisiones humanas complejas a un único neurotransmisor.',
    myths: [
      {
        myth: 'La dopamina es «la molécula del placer».',
        reality:
          'La dopamina codifica principalmente predicción, aprendizaje, saliencia y motivación de búsqueda; puede estar muy activa incluso en situaciones de deseo sin placer.',
      },
      {
        myth: 'Ver una notificación en el teléfono produce una alteración neuroquímica idéntica a la cocaína o la heroína.',
        reality:
          'Aunque ambos interactúan con mecanismos de refuerzo y atención, la magnitud, farmacocinética, tolerancia y consecuencias fisiológicas de las drogas de abuso son radicalmente distintas.',
      },
    ],
    applications:
      'Explica la base del aprendizaje por refuerzo (tanto biológico como en inteligencia artificial), el diseño ético de interfaces y la fisiopatología de los trastornos por consumo.',
    refIds: ['nbk-539894', 'nbk-538496', 'openstax-13-2', 'pmid-9852584'],
  },
  {
    id: 'conductas-compulsivas',
    title: 'Conductas compulsivas',
    cluster: 'Motivación y control',
    definition:
      'Patrones repetitivos y persistentes de conducta o actos mentales que se ejecutan pese a consecuencias negativas evidentes o a la pérdida de utilidad original, caracterizados por dificultad para detener o flexibilizar la respuesta.',
    networks: [
      'Circuitos cortico-estriado-tálamo-corticales (CETC)',
      'Corteza orbitofrontal y corteza cingulada anterior (evaluación de error y amenaza)',
      'Estriado ventral y dorsal (incentivo y predominio de respuestas automáticas)',
      'Corteza prefrontal lateral (control inhibitorio y flexibilidad de cambio)',
    ],
    mechanisms:
      'Los modelos actuales describen un desequilibrio entre sistemas flexibles orientados a metas y respuestas automáticas/habituales, combinado con reactividad aumentada a señales disparadoras, alivio transitorio del malestar (refuerzo negativo) o menor sensibilidad a consecuencias adversas.',
    neurotransmitters:
      'Involucran desequilibrios funcionales de red en sistemas dopaminérgicos, serotoninérgicos, glutamatérgicos y GABAérgicos. La compulsividad abarca fenómenos diversos (p. ej., TOC, juego patológico, trastornos por consumo) con mecanismos parcialmente distintos.',
    contextInfluence:
      'El estrés crónico, la accesibilidad a disparadores, el aislamiento, las presiones económicas y el diseño de entornos de refuerzo variable incrementan el riesgo de escalada.',
    experienceInfluence:
      'Experiencias tempranas de adversidad, comorbilidad ansiosa o depresiva y aprendizaje de evitación del malestar sostienen el ciclo; el apoyo terapéutico basado en evidencia permite recuperar flexibilidad.',
    evidenceSummary:
      'Existen modelos traslacionales consistentes sobre circuitos CETC y flexibilidad cognitiva, pero sigue en debate en qué medida diversas conductas compulsivas comparten un mecanismo causal único.',
    evidence: 'debate',
    limitations:
      'No se debe patologizar cualquier afición intensa como «adicción cerebral». El diagnóstico clínico exige deterioro funcional significativo y criterios estandarizados, nunca una resonancia magnética.',
    myths: [
      {
        myth: 'Las conductas compulsivas y las adicciones se deben únicamente a falta de moral o debilidad de voluntad.',
        reality:
          'Son condiciones biopsicosociales complejas que involucran aprendizaje asociativo, neuroadaptación, estrés, genética y entorno; el estigma dificulta pedir ayuda.',
      },
      {
        myth: '«Modelo cerebral» significa que la persona pierde toda capacidad de cambio o recuperación.',
        reality:
          'La plasticidad cerebral, la psicoterapia, los cambios de entorno y, cuando procede, la farmacoterapia permiten recuperaciones sustanciales.',
      },
    ],
    applications:
      'Fundamenta intervenciones clínicas como exposición con prevención de respuesta (en TOC), entrevista motivacional, terapia cognitivo-conductual y políticas de reducción de daños.',
    refIds: ['nbk-537247', 'nbk-538496', 'nbk-539894', 'openstax-13-2'],
  },
  {
    id: 'regulacion-emocional',
    title: 'Regulación emocional',
    cluster: 'Motivación y control',
    definition:
      'Conjunto de procesos conscientes o automáticos mediante los cuales las personas influyen en qué emociones experimentan, cuándo surgen, cuánto duran y cómo se expresan, de forma coherente con sus metas y contexto.',
    networks: [
      'Corteza prefrontal dorsolateral, ventrolateral y dorsomedial (estrategias cognitivas y selección)',
      'Corteza prefrontal ventromedial (modulación inhibitoria sobre la amígdala)',
      'Amígdala e ínsula (reactividad afectiva e interocepción)',
      'Corteza cingulada anterior (monitoreo de discrepancias y atención)',
    ],
    mechanisms:
      'Según el modelo procesual, las estrategias actúan en distintos momentos: selección/modificación de la situación, despliegue atencional, reevaluación cognitiva (cambiar la interpretación del estímulo) y modulación de la respuesta (p. ej., respiración lenta frente a supresión expresiva).',
    neurotransmitters:
      'La regulación combina vías glutamatérgicas prefrontales que reclutan interneuronas GABAérgicas locales, modulación serotoninérgica/noradrenérgica y activación parasimpática vagal durante técnicas de desaceleración fisiológica.',
    contextInfluence:
      'Ninguna estrategia es universalmente «buena» o «mala»: la reevaluación suele ser muy útil ante estresores incontrolables, mientras que la resolución activa del problema conviene cuando la situación puede cambiarse. El sueño insuficiente reduce la eficacia regulatoria.',
    experienceInfluence:
      'Es una habilidad entrenable durante toda la vida; la corregulación en la infancia y la práctica deliberada (etiquetado afectivo, reevaluación, aceptación) fortalecen la flexibilidad.',
    evidenceSummary:
      'Metaanálisis de fMRI muestran consistentemente que la reevaluación cognitiva recluta corteza prefrontal lateral y atenúa la actividad de la amígdala bilateral; la supresión expresiva suele mantener mayor activación simpática.',
    evidence: 'consolidada',
    limitations:
      'La regulación no equivale a «no sentir» ni a reprimir emociones legítimas. La mayoría de los estudios miden regulación ante imágenes breves de laboratorio, no en conflictos reales.',
    myths: [
      {
        myth: 'Regular una emoción significa ocultarla con cara impasible y fingir que no pasa nada.',
        reality:
          'La supresión expresiva crónica suele aumentar la carga fisiológica y dificultar la comunicación; regular implica modular intensidad y conducta manteniendo conciencia emocional.',
      },
      {
        myth: 'La reevaluación cognitiva siempre es superior a cualquier otra estrategia.',
        reality:
          'Cuando una emoción es extremadamente intensa o la situación es injusta y modificable, pausar fisiológicamente, buscar apoyo o actuar sobre el problema puede ser más adecuado.',
      },
    ],
    applications:
      'Pilar transversal de la psicoterapia basada en evidencia, la educación socioemocional, el desempeño bajo presión clínica y el cuidado de la salud mental.',
    refIds: ['nbk-537247', 'nbk-538496', 'openstax-15-1', 'ninds-sleep'],
  },

  // ── 4. Cognición y sentido (6) ──────────────────────────────────────────────
  {
    id: 'esperanza',
    title: 'Esperanza',
    cluster: 'Cognición y sentido',
    definition:
      'Constructo cognitivo-motivacional y afectivo que combina la expectativa realista de que un futuro positivo es posible, la percepción de agencia personal o colectiva y la capacidad de imaginar rutas para avanzar hacia metas valiosas.',
    networks: [
      'Corteza prefrontal medial y ventromedial (simulación de futuro positivo y valoración)',
      'Corteza frontopolar y dorsolateral (planificación de rutas y agencia)',
      'Hipocampo y red por defecto (pensamiento episódico futuro)',
      'Corteza cingulada anterior rostral (sesgo de actualización positiva y regulación)',
    ],
    mechanisms:
      'Apoya la imaginación constructiva del futuro recombinando elementos de la memoria episódica (hipocampo) con valoración subjetiva (vmPFC) y planificación ejecutiva (dlPFC). Esto sostiene la acción afrontadora frente a la incertidumbre, a diferencia de la fantasía pasiva.',
    neurotransmitters:
      'No existe una «molécula de la esperanza»; intervienen redes generales de motivación, expectativa y regulación del estrés moduladas por dopamina, serotonina y noradrenalina.',
    contextInfluence:
      'Condiciones materiales, acceso a oportunidades, apoyo comunitario, información honesta y metas tangibles sustentan una esperanza activa; las promesas irreales generan desgaste y frustración.',
    experienceInfluence:
      'Superar dificultades previas, contar con modelos de referencia y practicar planificación flexible fortalecen el sentido de agencia.',
    evidenceSummary:
      'La psicología de la salud y el afrontamiento cuentan con estudios observacionales que asocian la esperanza con mayor adherencia y bienestar; la neuroimagen específica de la esperanza es aún preliminar y se apoya en literatura sobre pensamiento episódico futuro.',
    evidence: 'limitada',
    limitations:
      'Correlaciones con mejores desenlaces de salud no implican que la esperanza «cure» enfermedades físicas por sí sola; responsabilizar al paciente de su enfermedad por «falta de optimismo» es dañino y acientífico.',
    myths: [
      {
        myth: 'Tener pensamientos positivos y esperanza puede sustituir tratamientos médicos eficaces.',
        reality:
          'La esperanza puede favorecer el bienestar y la adherencia a tratamientos y hábitos saludables, pero nunca reemplaza terapias médicas basadas en evidencia.',
      },
      {
        myth: 'La esperanza equivale a negar los riesgos o ignorar la realidad.',
        reality:
          'La esperanza adaptativa reconoce los obstáculos reales y genera planes flexibles, a diferencia de la negación o el optimismo irreal.',
      },
    ],
    applications:
      'Útil en comunicación clínica compasiva (honestidad con metas realistas), rehabilitación neurológica prolongada y orientación educativa.',
    refIds: ['nbk-538496', 'nbk-537247', 'openstax-13-2', 'ninds-brain'],
  },
  {
    id: 'incertidumbre',
    title: 'Incertidumbre',
    cluster: 'Cognición y sentido',
    definition:
      'Estado cognitivo e informacional en el que las probabilidades, el momento o las consecuencias de un evento son desconocidos, ambiguos o cambiantes, exigiendo actualización continua de modelos internos y tolerancia afectiva.',
    networks: [
      'Ínsula anterior (integración de riesgo, predicción de error interoceptivo y malestar)',
      'Corteza cingulada anterior dorsal (volatilidad ambiental y ajuste de la tasa de aprendizaje)',
      'Corteza prefrontal dorsolateral y orbitofrontal (exploración frente a explotación)',
      'Amígdala y BNST (alerta ante ambigüedad y amenaza incierta)',
    ],
    mechanisms:
      'Desde la neurociencia computacional se distingue entre riesgo conocido (probabilidades explícitas) y ambigüedad/volatilidad. El cerebro ajusta dinámicamente cuánto peso otorga a nueva evidencia frente a creencias previas y eleva la vigilancia hasta reducir la incertidumbre.',
    neurotransmitters:
      'Modelos experimentales vinculan la acetilcolina con incertidumbre esperada (conocida) y la noradrenalina con incertidumbre inesperada (cambios bruscos del entorno), junto con dopamina en la actualización de valor.',
    contextInfluence:
      'Crisis sanitarias, inestabilidad económica, comunicación ambigua y sobrecarga de información contradictoria incrementan la carga cognitiva y la búsqueda compulsiva de certezas.',
    experienceInfluence:
      'La intolerancia a la incertidumbre varía entre personas; entrenarse en distinguir lo controlable de lo incontrolable y tomar decisiones por pasos reduce el estrés asociado.',
    evidenceSummary:
      'La investigación sobre incertidumbre combina teoría de decisiones, neurociencia computacional y fMRI con robusta replicación en el papel de la ínsula anterior, dACC y locus coeruleus.',
    evidence: 'modelo_educativo',
    limitations:
      'Muchos experimentos utilizan loterías monetarias simples; la incertidumbre vital (salud, vínculos, carrera) involucra emociones, identidad y consecuencias mucho más complejas.',
    myths: [
      {
        myth: 'Buscar información compulsivamente durante horas elimina por completo la incertidumbre.',
        reality:
          'Una vez obtenidos datos fiables básicos, la búsqueda repetitiva de certezas absolutas suele retroalimentar la preocupación y la confusión.',
      },
      {
        myth: 'La incertidumbre siempre es negativa y destructiva.',
        reality:
          'En contextos seguros también impulsa la curiosidad, el aprendizaje científico, la creatividad y la adaptación.',
      },
    ],
    applications:
      'Esencial en razonamiento clínico (manejo honesto de probabilidades diagnósticas), educación científica, toma de decisiones y manejo de la ansiedad.',
    refIds: ['nbk-538496', 'nbk-539894', 'openstax-15-1', 'ninds-brain'],
  },
  {
    id: 'resiliencia',
    title: 'Resiliencia',
    cluster: 'Cognición y sentido',
    definition:
      'Proceso dinámico de adaptación positiva, mantenimiento relativo o recuperación del funcionamiento tras adversidad significativa, trauma o estrés severo; no es un rasgo heroico fijo ni ausencia de sufrimiento.',
    networks: [
      'Conectividad entre corteza prefrontal ventromedial/dorsolateral y amígdala (regulación de amenaza)',
      'Hipocampo (contextualización de memorias y discriminación de seguridad)',
      'Circuitos mesolímbicos de recompensa (preservación de motivación y afecto positivo)',
      'Eje HPA y sistema nervioso autónomo (recuperación flexible tras el estresor)',
    ],
    mechanisms:
      'Más que «no reaccionar», la resiliencia neurobiológica se asocia con flexibilidad: activar respuestas ante la amenaza cuando es necesario y desactivarlas eficientemente al volver la seguridad, combinando regulación cognitiva, apoyo social y plasticidad adaptativa.',
    neurotransmitters:
      'Estudios en modelos animales y humanos exploran interacciones complejas entre cortisol, sistema noradrenérgico, serotonina, neuropéptido Y, BDNF y regulación neuroinmune. No existe ningún análisis capaz de medir la resiliencia individual.',
    contextInfluence:
      'Es crucial un enfoque ecosistémico: redes de apoyo seguras, vivienda, acceso a salud, educación, justicia y estabilidad comunitaria son algunos de los predictores más potentes de resiliencia.',
    experienceInfluence:
      'La resiliencia fluctúa según el momento vital y el tipo de estresor; una persona puede adaptarse bien a un desafío y necesitar apoyo intenso ante otro.',
    evidenceSummary:
      'Amplios estudios longitudinales muestran que la recuperación o estabilidad tras eventos adversos es frecuente, modulada fuertemente por factores sociales y contextuales. La neurobiología de la resiliencia humana sigue en desarrollo activo.',
    evidence: 'observacional',
    limitations:
      'Usar la palabra resiliencia como exigencia individual oculta desigualdades estructurales y puede culpabilizar a quienes desarrollan secuelas clínicas tras adversidad grave.',
    myths: [
      {
        myth: 'Una persona resiliente nunca llora, no siente miedo ni necesita pedir ayuda.',
        reality:
          'Reconocer el malestar y buscar apoyo social o profesional son conductas activas que fortalecen la resiliencia.',
      },
      {
        myth: 'La resiliencia es un «gen» con el que se nace y que no depende del entorno.',
        reality:
          'Resulta de la interacción continua entre factores biológicos, habilidades aprendidas y recursos sociales y comunitarios.',
      },
    ],
    applications:
      'Guía programas comunitarios de apoyo postcrisis, rehabilitación, prevención en salud mental y diseño de instituciones más saludables (no solo exigir aguante individual).',
    refIds: ['nbk-538496', 'openstax-15-1', 'nbk-539894', 'openstax-13-2'],
  },
  {
    id: 'toma-de-decisiones',
    title: 'Toma de decisiones',
    cluster: 'Cognición y sentido',
    definition:
      'Proceso integrador mediante el cual se representan opciones, se estiman probabilidades, valores, riesgos y costos temporales, se selecciona una acción y se actualiza la estrategia tras observar el resultado.',
    networks: [
      'Corteza prefrontal ventromedial y orbitofrontal (integración de valor subjetivo)',
      'Corteza prefrontal dorsolateral (memoria de trabajo, reglas y control)',
      'Corteza cingulada anterior (conflicto, error y costo-esfuerzo)',
      'Ínsula anterior y amígdala (riesgo, aversión a pérdidas y señales interoceptivas)',
      'Estriado y ganglios basales (selección de acción y aprendizaje por refuerzo)',
    ],
    mechanisms:
      'Integra señales emocionales/interoceptivas (valoración rápida) y procesamiento deliberativo (comparación de reglas y escenarios). Los casos clásicos de lesiones en la corteza prefrontal ventromedial mostraron que deteriorar la valoración afectiva perjudica gravemente las decisiones cotidianas, incluso con cociente intelectual conservado.',
    neurotransmitters:
      'Dopamina (valor y esfuerzo), noradrenalina (exploración/explotación), serotonina (paciencia y procesamiento aversivo) y acetilcolina (atención e incertidumbre) ajustan distintos parámetros de la decisión.',
    contextInfluence:
      'La forma de presentar la información (enmarcado), la presión de tiempo, la sobrecarga de opciones, la fatiga, el hambre, la privación de sueño y las normas grupales alteran sistemáticamente las elecciones.',
    experienceInfluence:
      'La pericia en un dominio (como el diagnóstico clínico) agiliza el reconocimiento de patrones, pero sigue beneficiándose de listas de verificación y revisión deliberada para evitar errores de anclaje.',
    evidenceSummary:
      'La neuroeconomía y la neuropsicología clínica respaldan sólidamente que la decisión racional y la afectiva cooperan en redes fronto-estriato-límbicas en lugar de oponerse de forma simplista.',
    evidence: 'consolidada',
    limitations:
      'Ningún escáner puede «predecir tu voto o tu compra» con fiabilidad fuera de contextos experimentales ultra-restringidos, y la complejidad ética y social supera los modelos económicos simples.',
    myths: [
      {
        myth: 'Las mejores decisiones se toman eliminando por completo toda emoción.',
        reality:
          'Las emociones proporcionan señales rápidas de relevancia y prioridad; sin ellas, elegir entre alternativas complejas se vuelve paralizante o desadaptativo.',
      },
      {
        myth: 'Los experimentos de potencial de preparación (Libet) demostraron que la conciencia nunca influye en las decisiones.',
        reality:
          'La interpretación filosófica y neurocientífica sigue en debate; investigaciones más recientes atribuyen parte del potencial de preparación a fluctuaciones estocásticas espontáneas en movimientos arbitrarios y triviales, no a decisiones deliberadas complejas.',
      },
    ],
    applications:
      'Mejora el razonamiento clínico, el consentimiento informado, la seguridad del paciente, la gestión del riesgo y la pedagogía universitaria.',
    refIds: ['nbk-537247', 'nbk-538496', 'nbk-539894', 'ninds-brain'],
  },
  {
    id: 'sesgos-cognitivos',
    title: 'Sesgos cognitivos',
    cluster: 'Cognición y sentido',
    definition:
      'Tendencias sistemáticas de desviación respecto a normas lógicas o probabilísticas que surgen del uso de heurísticos (atajos mentales eficientes) bajo límites de tiempo, información, atención y memoria.',
    networks: [
      'Corteza prefrontal dorsolateral y cingulada anterior (detección de conflicto y corrección analítica)',
      'Corteza prefrontal ventromedial y amígdala (saliencia afectiva y efecto de encuadre)',
      'Red por defecto y corteza temporal (esquemas previos y creencias consolidadas)',
      'Sistemas de memoria semántica y episódica (heurístico de disponibilidad)',
    ],
    mechanisms:
      'Los heurísticos permiten responder con rapidez y bajo costo computacional en entornos inciertos (procesamiento predictivo apoyado en expectativas previas). El sesgo aparece cuando un atajo útil (p. ej., disponibilidad, confirmación o anclaje) se aplica fuera de su dominio adecuado y el monitoreo de conflicto no lo corrige.',
    neurotransmitters:
      'No corresponden a déficits neuroquímicos específicos; reflejan principios generales de arquitectura y optimización del procesamiento cerebral bajo restricción de recursos.',
    contextInfluence:
      'Cansancio, estrés agudo, urgencia, cámaras de eco informativas, incentivos sociales y presentación estadística confusa (p. ej., riesgos relativos sin riesgos absolutos) amplifican los sesgos.',
    experienceInfluence:
      'Conocer la existencia de un sesgo no inmuniza contra él («punto ciego del sesgo»). Reducir errores requiere procedimientos externos: listas de verificación, segunda opinión, cegamiento científico y análisis de alternativas.',
    evidenceSummary:
      'Fenómenos como anclaje, encuadre, confirmación, disponibilidad y sesgo de cierre prematuro están extensamente replicados en psicología cognitiva y seguridad clínica; su correlato neural refleja la interacción entre expectativas previas y control ejecutivo.',
    evidence: 'consolidada',
    limitations:
      'Algunas afirmaciones populares de «priming» sutil extremo no se han replicado; además, las listas infladas de cientos de sesgos suelen solaparse entre sí.',
    myths: [
      {
        myth: 'Solo las personas poco inteligentes o sin formación sufren sesgos cognitivos.',
        reality:
          'Los sesgos son universales y afectan también a científicos, jueces y médicos expertos; en ocasiones un mayor nivel educativo facilita racionalizar creencias previas (razonamiento motivado).',
      },
      {
        myth: 'Un curso rápido de una hora basta para eliminar permanentemente todos los sesgos.',
        reality:
          'La conciencia ayuda, pero las salvaguardas más efectivas son estructurales y metodológicas (método científico, checklists, revisión por pares y datos bien presentados).',
      },
    ],
    applications:
      'Imprescindible en medicina diagnóstica (evitar anclaje y cierre prematuro), pensamiento crítico científico, lectura de estudios clínicos y comunicación de riesgos.',
    refIds: ['nbk-538496', 'nbk-537247', 'ninds-brain'],
  },
  {
    id: 'creencias-religiosas-y-espiritualidad',
    title: 'Creencias religiosas y espiritualidad',
    cluster: 'Cognición y sentido',
    definition:
      'Conjunto sumamente diverso de sistemas de significado, prácticas rituales, cosmovisiones, vínculos comunitarios y experiencias subjetivas de trascendencia o propósito que varían ampliamente entre culturas, tradiciones e individuos.',
    networks: [
      'Red de mentalización (corteza prefrontal medial y unión temporoparietal: atribución de intención y significado)',
      'Red por defecto (introspección y narrativa autorreferencial)',
      'Lóbulo parietal posterior (modulación de la representación espacial y del límite corporal en algunas prácticas contemplativas)',
      'Corteza prefrontal lateral y cíngulo anterior (atención sostenida durante meditación u oración)',
      'Sistemas afectivos y de valoración (ínsula, estriado ventral y corteza orbitofrontal)',
    ],
    mechanisms:
      'La neurociencia cognitiva de la religión y de las prácticas contemplativas sugiere que estas experiencias no dependen de un órgano exclusivo, sino que reclutan redes humanas ordinarias de cognición social, lenguaje, memoria, emoción, atención y búsqueda de significado, organizadas en patrones complejos según la práctica y la tradición.',
    neurotransmitters:
      'No existe ninguna «molécula de Dios» ni «gen de la fe». Según el estado emocional o la práctica (p. ej., calma contemplativa, asombro, ritual comunitario), intervienen los mismos moduladores generales del resto de la experiencia humana (serotonina, dopamina, noradrenalina, endorfinas y regulación autonómica).',
    contextInfluence:
      'La familia, el idioma, la historia cultural, las instituciones, los ritos colectivos y la libertad de conciencia configuran el contenido y la expresión de las creencias religiosas, espirituales o seculares.',
    experienceInfluence:
      'Las creencias evolucionan a lo largo de la biografía personal ante pérdidas, asombro, estudio, comunidad o transiciones vitales, y las prácticas contemplativas repetidas se relacionan con cambios atencionales y de regulación.',
    evidenceSummary:
      'La evidencia neurocientífica es heterogénea y exploratoria (fMRI durante oración, meditación o escucha de textos sagrados, y estudios epidemiológicos sobre participación comunitaria y afrontamiento). Confirma activación de redes generales, no de un módulo único.',
    evidence: 'limitada',
    limitations:
      'Estudiar correlatos neurales de una creencia NO prueba ni refuta su verdad filosófica o teológica (evitar la falacia genética). Las muestras son pequeñas, heterogéneas y difíciles de comparar entre tradiciones distintas.',
    myths: [
      {
        myth: 'Existe un «punto de Dios» único en el lóbulo temporal o un «gen de Dios» que determina la fe.',
        reality:
          'No existe un centro anatómico único ni un gen determinante; las experiencias espirituales movilizan múltiples redes distribuidas de cognición, emoción y memoria.',
      },
      {
        myth: 'La neurociencia ha demostrado (o refutado) la existencia de lo trascendente.',
        reality:
          'La neurociencia describe correlatos biológicos de experiencias subjetivas dentro del método empírico; las cuestiones metafísicas y teológicas exceden su alcance.',
      },
    ],
    applications:
      'Fomenta la competencia cultural y el respeto en la atención clínica (especialmente en cuidados paliativos y duelo), el diálogo riguroso entre ciencia y humanidades y el estudio crítico de prácticas contemplativas.',
    refIds: ['nbk-537247', 'nbk-538496', 'openstax-13-2', 'ninds-brain'],
  },
];
