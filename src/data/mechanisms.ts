import type { PhysiologicalMechanism } from '@/types/domain';

/**
 * 50 mecanismos fisiológicos y neurobiológicos documentados con paso a paso
 * y vínculo clínico, organizados en 10 dominios temáticos.
 */
export const PHYSIOLOGICAL_MECHANISMS: PhysiologicalMechanism[] = [
  // 1. Electrofisiología y excitabilidad (1–6)
  {
    id: 'potencial-de-reposo',
    title: 'Mantenimiento del potencial de membrana en reposo',
    domain: 'Electrofisiología',
    evidence: 'consolidada',
    summary:
      'En reposo, el interior neuronal es negativo respecto al exterior (aproximadamente −65 a −70 mV) por la permeabilidad selectiva predominante al K⁺ y los gradientes iónicos transmembrana.',
    steps: [
      {
        step: 1,
        title: 'Asimetría iónica basal',
        detail:
          'El citosol concentra alto K⁺ y aniones proteicos no difusibles, mientras el medio extracelular concentra Na⁺ y Cl⁻.',
      },
      {
        step: 2,
        title: 'Salida pasiva de K⁺',
        detail:
          'Los canales de fuga de K⁺ (p. ej., familia K2P) abiertos en reposo permiten que el K⁺ salga a favor de su gradiente químico.',
      },
      {
        step: 3,
        title: 'Equilibrio electroquímico',
        detail:
          'La pérdida de cargas positivas vuelve negativo el interior hasta frenar la salida neta cerca del potencial de equilibrio del K⁺ (≈ −90 mV).',
      },
      {
        step: 4,
        title: 'Aporte leve del Na⁺ y bomba electrogénica',
        detail:
          'Una mínima entrada de Na⁺ (ecuación de Goldman-Hodgkin-Katz) desplaza el voltaje hacia −70 mV; la bomba Na⁺/K⁺-ATPasa sostiene el gradiente y aporta −2 a −5 mV directos.',
      },
    ],
    clinicalLink:
      'La hiperpotasemia grave reduce el gradiente de K⁺ y despolariza la membrana en reposo, inactivando canales de Na⁺ y provocando debilidad muscular o arritmias cardíacas.',
    moduleLink: 'electrophysiology',
  },
  {
    id: 'potencial-de-accion',
    title: 'Generación del potencial de acción',
    domain: 'Electrofisiología',
    evidence: 'consolidada',
    summary:
      'Despolarización rápida, breve y autorregenerativa («todo o nada») mediada por conductancias secuenciales dependientes de voltaje de Na⁺ y K⁺ (modelo de Hodgkin-Huxley).',
    steps: [
      {
        step: 1,
        title: 'Despolarización hasta el umbral',
        detail:
          'Las corrientes sinápticas llevan el segmento inicial axonal desde ≈ −70 mV hasta el umbral (≈ −55 mV).',
      },
      {
        step: 2,
        title: 'Fase ascendente (despolarización rápida)',
        detail:
          'La apertura masiva de canales de Na⁺ dependientes de voltaje genera retroalimentación positiva y lleva el voltaje hacia +30 a +40 mV.',
      },
      {
        step: 3,
        title: 'Inactivación de Na⁺ y apertura de K⁺',
        detail:
          'En ≈ 1 ms la compuerta de inactivación bloquea los canales de Na⁺ mientras se abren los canales de K⁺ rectificadores retardados.',
      },
      {
        step: 4,
        title: 'Repolarización',
        detail: 'La salida rápida de K⁺ restablece la negatividad intracelular.',
      },
      {
        step: 5,
        title: 'Hiperpolarización transitoria',
        detail:
          'El cierre lento de los canales de K⁺ produce un breve descenso por debajo del reposo antes de volver a −70 mV.',
      },
    ],
    clinicalLink:
      'Los anestésicos locales (lidocaína) y anticonvulsivantes (fenitoína, carbamazepina) bloquean canales de Na⁺ dependientes de voltaje, impidiendo la propagación del impulso.',
    moduleLink: 'electrophysiology',
  },
  {
    id: 'periodos-refractarios',
    title: 'Períodos refractarios absoluto y relativo',
    domain: 'Electrofisiología',
    evidence: 'consolidada',
    summary:
      'Intervalos tras un potencial de acción en los que la membrana no puede volver a disparar o exige un estímulo mayor, limitando la frecuencia máxima y asegurando propagación unidireccional.',
    steps: [
      {
        step: 1,
        title: 'Estado inactivado del canal de Na⁺',
        detail:
          'Tras el pico del potencial de acción, los canales de Na⁺ pasan a un estado inactivado que no puede reabrirse directamente.',
      },
      {
        step: 2,
        title: 'Período refractario absoluto',
        detail:
          'Durante esta fase ningún estímulo, por intenso que sea, genera otro potencial de acción; impide la conducción retrógrada.',
      },
      {
        step: 3,
        title: 'Recuperación hacia el estado cerrado',
        detail:
          'La repolarización devuelve progresivamente los canales de Na⁺ al estado cerrado, nuevamente activable.',
      },
      {
        step: 4,
        title: 'Período refractario relativo',
        detail:
          'Persiste una conductancia elevada de K⁺ (hiperpolarización), por lo que solo un estímulo supraumbral logra disparar un nuevo potencial.',
      },
    ],
    clinicalLink:
      'Las mutaciones en canales de Na⁺ (p. ej., SCN1A en el síndrome de Dravet) alteran su cinética de inactivación y recuperación, predisponiendo a epilepsia.',
    moduleLink: 'electrophysiology',
  },
  {
    id: 'conduccion-saltatoria',
    title: 'Conducción saltatoria en axones mielinizados',
    domain: 'Electrofisiología',
    evidence: 'consolidada',
    summary:
      'Mecanismo que acelera la velocidad de conducción y ahorra energía metabólica al regenerar el potencial de acción exclusivamente en los nódulos de Ranvier.',
    steps: [
      {
        step: 1,
        title: 'Aislamiento internodal',
        detail:
          'Las capas lipídicas de mielina aumentan la resistencia de membrana y reducen drásticamente la capacitancia en los internodos.',
      },
      {
        step: 2,
        title: 'Disparo nodal concentrado',
        detail:
          'Los canales de Na⁺ dependientes de voltaje se agrupan con altísima densidad en el nódulo de Ranvier, generando una gran corriente entrante.',
      },
      {
        step: 3,
        title: 'Flujo electrotónico rápido',
        detail:
          'La corriente intracelular se propaga de forma casi instantánea y con mínima fuga a lo largo del segmento internodal.',
      },
      {
        step: 4,
        title: 'Regeneración en el siguiente nódulo',
        detail:
          'La despolarización alcanza el umbral en el nódulo distal, reiniciando el potencial de acción y reduciendo el gasto posterior de ATP por la bomba Na⁺/K⁺.',
      },
    ],
    clinicalLink:
      'La desmielinización en la esclerosis múltiple (SNC) o el síndrome de Guillain-Barré (SNP) incrementa la fuga de corriente, enlentece la conducción o provoca bloqueo completo del impulso.',
    moduleLink: 'electrophysiology',
  },
  {
    id: 'sumacion-sinaptica',
    title: 'Sumación espacial y temporal en el segmento inicial',
    domain: 'Electrofisiología',
    evidence: 'consolidada',
    summary:
      'Integración analógica de cientos o miles de potenciales postsinápticos excitadores (PPSE) e inhibidores (PPSI) para decidir si la neurona emite un potencial de acción.',
    steps: [
      {
        step: 1,
        title: 'Generación de potenciales graduados',
        detail:
          'Las sinapsis dendríticas y somáticas producen despolarizaciones (PPSE) o hiperpolarizaciones (PPSI) proporcionales al ligando liberado.',
      },
      {
        step: 2,
        title: 'Sumación temporal',
        detail:
          'Impulsos repetidos en una misma sinapsis se superponen si llegan antes de que decaiga el potencial previo (determinado por la constante de tiempo τ).',
      },
      {
        step: 3,
        title: 'Sumación espacial',
        detail:
          'Las corrientes de múltiples sinapsis simultáneas se combinan algebraicamente según su distancia y la constante de espacio (λ).',
      },
      {
        step: 4,
        title: 'Decisión en el segmento inicial axonal',
        detail:
          'Gracias a su elevada densidad de canales de Na⁺ (umbral más bajo), el segmento inicial dispara solo si la suma neta alcanza el umbral.',
      },
    ],
    clinicalLink:
      'El desplazamiento del equilibrio entre sumación excitadora e inhibidora subyace a la generación de descargas epilépticas focales y al efecto de fármacos moduladores GABAérgicos.',
    moduleLink: 'neuron-lab',
  },
  {
    id: 'bomba-sodio-potasio',
    title: 'Transporte activo por la bomba Na⁺/K⁺-ATPasa',
    domain: 'Electrofisiología',
    evidence: 'consolidada',
    summary:
      'Enzima transmembrana que consume ATP para mantener los gradientes de Na⁺ y K⁺ a largo plazo, representando una fracción sustancial del gasto energético cerebral.',
    steps: [
      {
        step: 1,
        title: 'Unión intracelular de Na⁺',
        detail:
          'Tres iones Na⁺ citosólicos se unen a sitios de alta afinidad en la subunidad α de la bomba.',
      },
      {
        step: 2,
        title: 'Fosforilación dependiente de ATP',
        detail:
          'La hidrólisis de ATP fosforila un residuo de aspartato, induciendo un cambio conformacional que expone los sitios al exterior.',
      },
      {
        step: 3,
        title: 'Liberación de Na⁺ y unión de K⁺',
        detail:
          'Los tres Na⁺ se liberan al medio extracelular y dos iones K⁺ extracelulares se fijan en su lugar.',
      },
      {
        step: 4,
        title: 'Desfosforilación e importación de K⁺',
        detail:
          'La liberación del fosfato inorgánico devuelve la enzima a su estado original y deposita los dos K⁺ en el citosol (estequiometría electrogénica 3:2).',
      },
    ],
    clinicalLink:
      'Durante la isquemia cerebral, el agotamiento rápido de ATP detiene la bomba Na⁺/K⁺, provocando colapso de gradientes, edema citotóxico y despolarización anóxica.',
    moduleLink: 'electrophysiology',
  },

  // 2. Transmisión sináptica y neuroquímica (7–11)
  {
    id: 'exocitosis-snare',
    title: 'Exocitosis vesicular dependiente de Ca²⁺ y complejo SNARE',
    domain: 'Sinapsis y neuroquímica',
    evidence: 'consolidada',
    summary:
      'Secuencia proteica ultrarrápida (<1 ms) que acopla la llegada del potencial de acción presináptico con la fusión de vesículas sinápticas y la liberación de neurotransmisor.',
    steps: [
      {
        step: 1,
        title: 'Anclaje y cebado vesicular',
        detail:
          'Las vesículas se sitúan en la zona activa y las proteínas SNARE (sinaptobrevina/VAMP, sintaxina-1 y SNAP-25) se ensamblan parcialmente con ayuda de Munc18 y complexina.',
      },
      {
        step: 2,
        title: 'Entrada local de Ca²⁺',
        detail:
          'El potencial de acción abre canales de Ca²⁺ dependientes de voltaje (tipos P/Q y N), elevando el Ca²⁺ en microdominios junto a la vesícula.',
      },
      {
        step: 3,
        title: 'Detección por sinaptotagmina',
        detail:
          'La unión de Ca²⁺ a la sinaptotagmina-1 desplaza el freno y la inserta en la membrana plasmática.',
      },
      {
        step: 4,
        title: 'Cierre en cremallera y fusión',
        detail:
          'El complejo SNARE completa su plegamiento, fusiona ambas bicapas lipídicas y libera el contenido cuántico a la hendidura sináptica.',
      },
    ],
    clinicalLink:
      'Las toxinas botulínica y tetánica son metaloproteasas que escinden proteínas SNARE específicas, bloqueando la exocitosis de acetilcolina (parálisis flácida) o glicina/GABA (espasmos rígidos).',
    moduleLink: 'synapse',
  },
  {
    id: 'reciclaje-vesicular',
    title: 'Endocitosis y reciclaje de vesículas sinápticas',
    domain: 'Sinapsis y neuroquímica',
    evidence: 'consolidada',
    summary:
      'Recuperación local de membrana y recarga de neurotransmisores en el botón terminal para sostener la transmisión durante disparos prolongados sin agotar vesículas.',
    steps: [
      {
        step: 1,
        title: 'Recuperación de membrana',
        detail:
          'Tras la fusión, la membrana se invagina mediante endocitosis ultrarrápida, mediada por clatrina o en masa dependiente de actividad.',
      },
      {
        step: 2,
        title: 'Escisión por dinamina',
        detail:
          'La GTPasa dinamina forma un anillo alrededor del cuello de la vesícula y la separa de la membrana plasmática.',
      },
      {
        step: 3,
        title: 'Acidificación luminal',
        detail:
          'Una bomba vacuolar H⁺-ATPasa bombea protones al interior vesicular creando un gradiente electroquímico ácido.',
      },
      {
        step: 4,
        title: 'Recarga de neurotransmisor',
        detail:
          'Transportadores vesiculares específicos (VGLUT, VGAT, VAChT, VMAT2) intercambian H⁺ por moléculas de neurotransmisor y reincorporan la vesícula al reservorio.',
      },
    ],
    clinicalLink:
      'Fármacos como la reserpina y la tetrabenazina inhiben VMAT2, impidiendo la recarga de monoaminas; la tetrabenazina y sus análogos se emplean para reducir la corea en la enfermedad de Huntington.',
    moduleLink: 'synapse',
  },
  {
    id: 'transmision-sinapsis-electrica',
    title: 'Acoplamiento eléctrico por uniones en hendidura',
    domain: 'Sinapsis y neuroquímica',
    evidence: 'consolidada',
    summary:
      'Comunicación directa y prácticamente instantánea entre neuronas mediante canales intercelulares de conexinas (p. ej., Cx36) que permiten el paso de iones y pequeñas moléculas.',
    steps: [
      {
        step: 1,
        title: 'Ensamblaje de conexones',
        detail:
          'Dos hemicanales hexaméricos (conexones) de membranas adyacentes se alinean formando un poro continuo en una hendidura de ≈ 3–4 nm.',
      },
      {
        step: 2,
        title: 'Flujo iónico directo',
        detail:
          'Los cambios de voltaje en una célula impulsan corriente iónica pasiva hacia la célula acoplada sin retraso sináptico químico.',
      },
      {
        step: 3,
        title: 'Transmisión bidireccional y sincronía',
        detail:
          'La mayoría conduce en ambos sentidos, acoplando oscilaciones subumbrales y sincronizando disparos entre interneuronas vecinas.',
      },
      {
        step: 4,
        title: 'Modulación del cierre del poro',
        detail:
          'La conductancia se regula por pH intracelular, Ca²⁺ elevado y fosforilación dependiente de neuromoduladores (como dopamina en la retina).',
      },
    ],
    clinicalLink:
      'El acoplamiento eléctrico entre interneuronas GABAérgicas contribuye a la coherencia de ritmos cerebrales rápidos; su alteración en la glía (conexinas Cx32 en células de Schwann) causa la neuropatía de Charcot-Marie-Tooth ligada al cromosoma X.',
    moduleLink: 'synapse',
  },
  {
    id: 'ciclo-glutamato-glutamina',
    title: 'Ciclo metabólico glutamato-glutamina',
    domain: 'Sinapsis y neuroquímica',
    evidence: 'consolidada',
    summary:
      'Cooperación bioquímica entre neuronas y astrocitos (sinapsis tripartita) que retira el glutamato extracelular y devuelve un precursor no excitotóxico para resintetizar glutamato y GABA.',
    steps: [
      {
        step: 1,
        title: 'Captación astrocitaria de glutamato',
        detail:
          'Los transportadores EAAT1/EAAT2 de las prolongaciones astrocitarias captan rápidamente el glutamato liberado usando el gradiente de Na⁺.',
      },
      {
        step: 2,
        title: 'Conversión a glutamina',
        detail:
          'La glutamina sintetasa (exclusiva de astrocitos) transforma glutamato y amonio (NH₄⁺) en L-glutamina, consumiendo ATP.',
      },
      {
        step: 3,
        title: 'Transferencia a la neurona',
        detail:
          'La glutamina sale por transportadores del sistema N astrocitarios e ingresa a las terminales neuronales por transportadores del sistema A sin activar receptores.',
      },
      {
        step: 4,
        title: 'Regeneración de transmisores',
        detail:
          'La glutaminasa mitocondrial reconvierte glutamina en glutamato (y la GAD lo descarboxila a GABA en neuronas inhibidoras).',
      },
    ],
    clinicalLink:
      'En la encefalopatía hepática, el exceso de amonio satura la glutamina sintetasa y acumula glutamina osmóticamente activa en los astrocitos, causando edema cerebral.',
    moduleLink: 'neurochemistry',
  },
  {
    id: 'senalizacion-retrograda-ecb',
    title: 'Señalización retrógrada por endocannabinoides (DSI/DSE)',
    domain: 'Sinapsis y neuroquímica',
    evidence: 'consolidada',
    summary:
      'Mecanismo por el cual una neurona postsináptica muy activa atenúa temporalmente sus propias entradas presinápticas inhibidoras (DSI) o excitadoras (DSE) mediante lípidos sintetizados a demanda.',
    steps: [
      {
        step: 1,
        title: 'Elevación de Ca²⁺ postsináptico',
        detail:
          'Una despolarización intensa abre canales de Ca²⁺ o activa receptores acoplados a Gq/11 (p. ej., mGluR1/5).',
      },
      {
        step: 2,
        title: 'Síntesis a demanda en membrana',
        detail:
          'La diacilglicerol lipasa (DAGL) produce 2-AG directamente a partir de lípidos de membrana sin almacenamiento vesicular.',
      },
      {
        step: 3,
        title: 'Difusión retrógrada hacia CB₁',
        detail:
          'El 2-AG cruza la hendidura en sentido inverso y se une a receptores CB₁ presinápticos acoplados a Gi/o.',
      },
      {
        step: 4,
        title: 'Freno presináptico e hidrólisis',
        detail:
          'CB₁ inhibe canales de Ca²⁺ presinápticos y reduce la liberación de GABA o glutamato hasta que la enzima MAGL degrada el 2-AG.',
      },
    ],
    clinicalLink:
      'Contribuye a limitar la hiperexcitabilidad ante descargas intensas (protección anticonvulsivante endógena) y modula la eficacia de la señalización nociceptiva y motora.',
    moduleLink: 'neurochemistry',
  },

  // 3. Plasticidad y memoria (12–16)
  {
    id: 'potenciacion-largo-plazo',
    title: 'Potenciación a largo plazo (LTP) dependiente de NMDA',
    domain: 'Plasticidad y memoria',
    evidence: 'consolidada',
    summary:
      'Incremento duradero de la eficacia sináptica tras estimulación coincidente y de alta frecuencia; constituye el modelo celular más estudiado del aprendizaje asociativo.',
    steps: [
      {
        step: 1,
        title: 'Activación AMPA y despolarización',
        detail:
          'La liberación intensa de glutamato abre receptores AMPA y despolariza fuertemente la espina dendrítica.',
      },
      {
        step: 2,
        title: 'Expulsión del bloqueo de Mg²⁺',
        detail:
          'La despolarización expulsa el ion Mg²⁺ del poro del receptor NMDA, que solo se abre si además hay glutamato y coagonista unidos.',
      },
      {
        step: 3,
        title: 'Cascada de Ca²⁺ y CaMKII',
        detail:
          'La entrada rápida y elevada de Ca²⁺ activa la cinasa CaMKII (con autofosforilación persistente) y otras vías de señalización.',
      },
      {
        step: 4,
        title: 'Inserción de receptores AMPA (LTP temprana)',
        detail:
          'Se fosforilan receptores AMPA existentes y se insertan nuevos desde endosomas en la densidad postsináptica.',
      },
      {
        step: 5,
        title: 'Síntesis proteica (LTP tardía)',
        detail:
          'La estimulación repetida activa factores como CREB, promoviendo transcripción génica y crecimiento estructural de la espina dendrítica.',
      },
    ],
    clinicalLink:
      'Los oligómeros solubles de β-amiloide interfieren con la señalización NMDA y bloquean la LTP hipocampal de manera precoz en modelos de enfermedad de Alzheimer.',
    moduleLink: 'memory',
  },
  {
    id: 'depresion-largo-plazo',
    title: 'Depresión a largo plazo (LTD) sináptica',
    domain: 'Plasticidad y memoria',
    evidence: 'consolidada',
    summary:
      'Debilitamiento persistente y selectivo de una sinapsis ante estimulación de baja frecuencia o desfasada, esencial para evitar la saturación de la red y refinar memorias.',
    steps: [
      {
        step: 1,
        title: 'Estimulación sostenida de baja frecuencia',
        detail:
          'Trenes prolongados (p. ej., 1 Hz) provocan activación moderada de receptores NMDA o metabotrópicos (mGluR).',
      },
      {
        step: 2,
        title: 'Aumento modesto y prolongado de Ca²⁺',
        detail:
          'La concentración postsináptica de Ca²⁺ se eleva menos que en la LTP, pero durante un período más largo.',
      },
      {
        step: 3,
        title: 'Activación de fosfatasas',
        detail:
          'Ese perfil de Ca²⁺ activa preferentemente fosfatasas de alta afinidad como la calcineurina (PP2B) y la proteína fosfatasa 1 (PP1).',
      },
      {
        step: 4,
        title: 'Internalización de receptores AMPA',
        detail:
          'La desfosforilación induce la endocitosis de receptores AMPA dependiente de clatrina y reduce la amplitud del PPSE.',
      },
    ],
    clinicalLink:
      'La LTD en las sinapsis fibra paralela-célula de Purkinje (mediada por mGluR1 y PKC) es fundamental para el aprendizaje motor cerebeloso; la LTD mGluR excesiva se investiga en el síndrome del X frágil.',
    moduleLink: 'memory',
  },
  {
    id: 'plasticidad-stdp',
    title: 'Plasticidad dependiente del tiempo de disparo (STDP)',
    domain: 'Plasticidad y memoria',
    evidence: 'consolidada',
    summary:
      'Regla de aprendizaje hebbiana en la que el orden y el intervalo en milisegundos entre el disparo presináptico y el postsináptico deciden si la sinapsis se refuerza o se debilita.',
    steps: [
      {
        step: 1,
        title: 'Orden causal (pre antes de post)',
        detail:
          'Cuando la neurona presináptica dispara ≈ 1–20 ms antes que la postsináptica, el glutamato permanece unido al receptor NMDA.',
      },
      {
        step: 2,
        title: 'Potencial de acción retropropagado',
        detail:
          'El disparo postsináptico invade retrógradamente las dendritas, desbloquea el Mg²⁺ y genera un pico grande de Ca²⁺ → potenciación (LTP).',
      },
      {
        step: 3,
        title: 'Orden anticausal (post antes de pre)',
        detail:
          'Si la neurona postsináptica dispara ≈ 1–40 ms antes, la coincidencia produce un influjo menor y más lento de Ca²⁺ (o señalización endocannabinoide).',
      },
      {
        step: 4,
        title: 'Debilitamiento selectivo (LTD)',
        detail:
          'Las entradas que no predijeron el disparo postsináptico se debilitan, codificando relaciones temporales y secuencias causales.',
      },
    ],
    clinicalLink:
      'La STDP sirve de base a protocolos de estimulación asociativa emparejada en neurorehabilitación y a modelos computacionales de redes neuronales de impulsos.',
    moduleLink: 'neural-networks',
  },
  {
    id: 'escalado-sinaptico-homeostatico',
    title: 'Plasticidad homeostática y escalado sináptico',
    domain: 'Plasticidad y memoria',
    evidence: 'consolidada',
    summary:
      'Ajuste lento y multiplicativo de la fuerza de todas las sinapsis de una neurona para mantener su tasa de disparo estable sin borrar los pesos relativos aprendidos por LTP/LTD.',
    steps: [
      {
        step: 1,
        title: 'Detección de desviación crónica',
        detail:
          'Sensores intracelulares de Ca²⁺ y cascadas transcripcionales (p. ej., CaMKIV) detectan horas o días de hipo o hiperactividad.',
      },
      {
        step: 2,
        title: 'Respuesta a la privación de actividad',
        detail:
          'Si la actividad cae, factores como el TNF-α glial promueven el aumento proporcional de receptores AMPA en todas las sinapsis excitadoras (upscaling).',
      },
      {
        step: 3,
        title: 'Respuesta a la sobreactivación',
        detail:
          'Si la actividad es excesiva, proteínas como Arc/Arg3.1 y Homer1a reducen proporcionalmente los receptores AMPA (downscaling).',
      },
      {
        step: 4,
        title: 'Preservación de la relación señal-memoria',
        detail:
          'Al multiplicar todas las sinapsis por un mismo factor, la proporción relativa entre sinapsis fuertes y débiles se conserva intacta.',
      },
    ],
    clinicalLink:
      'Una hipótesis relevante sugiere que el sueño de ondas lentas favorece el reajuste sináptico homeostático; su fallo tras lesiones o desaferentación puede contribuir a epileptogénesis o dolor neuropático.',
    moduleLink: 'neural-networks',
  },
  {
    id: 'consolidacion-sistemas-memoria',
    title: 'Consolidación de memoria por diálogo hipocampo-neocorteza',
    domain: 'Plasticidad y memoria',
    evidence: 'consolidada',
    summary:
      'Reorganización gradual mediante la cual los recuerdos declarativos, inicialmente dependientes del hipocampo, se estabilizan en redes neocorticales distribuidas, especialmente durante el sueño NREM.',
    steps: [
      {
        step: 1,
        title: 'Codificación rápida en el hipocampo',
        detail:
          'Durante la vigilia, el hipocampo indexa y vincula la actividad simultánea de distintas áreas sensoriales y asociativas corticales.',
      },
      {
        step: 2,
        title: 'Reactivación en ondas agudas y rizos',
        detail:
          'En el sueño de ondas lentas (NREM), el hipocampo reproduce de forma comprimida patrones de disparo recientes (sharp-wave ripples).',
      },
      {
        step: 3,
        title: 'Acoplamiento con husos y ondas lentas',
        detail:
          'Estas reactivaciones se sincronizan con husos del sueño talámicos (11–16 Hz) y fases activas de las oscilaciones lentas neocorticales (<1 Hz).',
      },
      {
        step: 4,
        title: 'Integración cortical progresiva',
        detail:
          'La coactivación repetida fortalece conexiones directas cortico-corticales, integrando el recuerdo en esquemas de conocimiento previos.',
      },
    ],
    clinicalLink:
      'Explica la privación de sueño como causa de peor retención de aprendizaje y el gradiente temporal de la amnesia retrógrada tras daño hipocampal bilateral (los recuerdos remotos suelen conservarse mejor que los recientes).',
    moduleLink: 'memory',
  },

  // 4. Biología celular y glía (17–21)
  {
    id: 'transporte-axonal-rapido',
    title: 'Transporte axonal anterógrado y retrógrado',
    domain: 'Biología celular y glía',
    evidence: 'consolidada',
    summary:
      'Sistema de transporte dependiente de ATP sobre rieles de microtúbulos que distribuye orgánulos y vesículas desde el soma hasta terminales situadas hasta a un metro de distancia.',
    steps: [
      {
        step: 1,
        title: 'Polaridad de los microtúbulos',
        detail:
          'En el axón, los microtúbulos se alinean con su extremo menos (−) hacia el soma y su extremo más (+) hacia la terminal sináptica.',
      },
      {
        step: 2,
        title: 'Transporte anterógrado por cinesinas',
        detail:
          'Las proteínas motoras cinesinas caminan hacia el extremo (+) llevando vesículas sinápticas, mitocondrias, enzimas y neuropéptidos (hasta ≈ 400 mm/día).',
      },
      {
        step: 3,
        title: 'Transporte retrógrado por dineína',
        detail:
          'La dineína citoplasmática (con dinactina) viaja hacia el extremo (−) devolviendo orgánulos envejecidos, endosomas y factores neurotróficos (p. ej., NGF).',
      },
      {
        step: 4,
        title: 'Transporte axonal lento',
        detail:
          'Proteínas del citoesqueleto (tubulina, neurofilamentos) y enzimas citosólicas avanzan en pulsos intermitentes a ≈ 0,1–8 mm/día.',
      },
    ],
    clinicalLink:
      'El transporte retrógrado es aprovechado por virus neurotropos (rabia, herpes simple) y la toxina tetánica para alcanzar el SNC; sus fallos participan en la ELA, la enfermedad de Alzheimer y neuropatías axonales dependientes de longitud.',
    moduleLink: 'neuron-lab',
  },
  {
    id: 'mielinizacion-oligodendrocitos',
    title: 'Mielinización del SNC por oligodendrocitos',
    domain: 'Biología celular y glía',
    evidence: 'consolidada',
    summary:
      'Envoltura multilaminar rica en lípidos formada por oligodendrocitos alrededor de múltiples segmentos axonales en el SNC, adaptada dinámicamente a la actividad neuronal.',
    steps: [
      {
        step: 1,
        title: 'Migración y diferenciación de OPC',
        detail:
          'Las células precursoras de oligodendrocitos (OPC) migran y se diferencian en respuesta a señales axonales (diámetro, actividad eléctrica y neuregulinas).',
      },
      {
        step: 2,
        title: 'Contacto con múltiples axones',
        detail:
          'A diferencia de la célula de Schwann (1:1 en el SNP), un solo oligodendrocito envuelve simultáneamente entre 10 y 50 segmentos internodales distintos.',
      },
      {
        step: 3,
        title: 'Compactación de la vaina',
        detail:
          'El crecimiento espiral expulsa el citoplasma y compacta las membranas gracias a proteínas como la proteína básica de mielina (MBP) y PLP1.',
      },
      {
        step: 4,
        title: 'Soporte metabólico axonal',
        detail:
          'Además de aislar, el oligodendrocito aporta lactato/piruvato al axón mediante transportadores de monocarboxilatos (MCT1/MCT2).',
      },
    ],
    clinicalLink:
      'La lesión autoinmune de oligodendrocitos y mielina define la esclerosis múltiple; además, las proteínas asociadas a mielina del SNC inhiben la regeneración axonal tras lesiones medulares.',
    moduleLink: 'histology',
  },
  {
    id: 'amortiguacion-espacial-potasio',
    title: 'Amortiguación espacial de K⁺ por astrocitos',
    domain: 'Biología celular y glía',
    evidence: 'consolidada',
    summary:
      'Control del potasio extracelular elevado durante ráfagas neuronales intensas para evitar despolarizaciones inespecíficas y crisis epilépticas.',
    steps: [
      {
        step: 1,
        title: 'Aumento local de K⁺ extracelular',
        detail:
          'La repolarización de numerosos potenciales de acción acumula K⁺ en el estrecho espacio extracelular perisináptico.',
      },
      {
        step: 2,
        title: 'Captación por canales Kir4.1',
        detail:
          'Los astrocitos expresan abundantes canales rectificadores entrantes de K⁺ (Kir4.1) y bombas Na⁺/K⁺ que absorben el exceso iónico.',
      },
      {
        step: 3,
        title: 'Redistribución por el sincitio glial',
        detail:
          'El K⁺ difunde a través de uniones en hendidura (conexinas Cx43 y Cx30) hacia astrocitos vecinos en zonas de menor actividad.',
      },
      {
        step: 4,
        title: 'Acompañamiento osmótico por AQP4',
        detail:
          'Los canales de acuaporina-4 en los pies terminales astrocitarios co-regulan el flujo de agua para mantener el volumen extracelular.',
      },
    ],
    clinicalLink:
      'La pérdida o disfunción de canales Kir4.1 (como en la esclerosis del hipocampo o el síndrome EAST) reduce el umbral convulsivo al permitir despolarización extracelular por K⁺.',
    moduleLink: 'histology',
  },
  {
    id: 'poda-sinaptica-microglial',
    title: 'Poda sináptica mediada por microglía y complemento',
    domain: 'Biología celular y glía',
    evidence: 'consolidada',
    summary:
      'Eliminación selectiva de sinapsis redundantes o poco activas durante el desarrollo posnatal y la adolescencia para optimizar la eficiencia de los circuitos.',
    steps: [
      {
        step: 1,
        title: 'Sinaptogénesis inicial exuberante',
        detail:
          'El encéfalo en desarrollo genera un exceso de conexiones sinápticas que compiten según la experiencia y la actividad eléctrica.',
      },
      {
        step: 2,
        title: 'Etiquetado de sinapsis débiles',
        detail:
          'Las sinapsis menos activas pierden señales protectoras («no me comas», como CD47) y acumulan proteínas del complemento clásico (C1q y C3).',
      },
      {
        step: 3,
        title: 'Reconocimiento por la microglía',
        detail:
          'Las prolongaciones móviles de la microglía reconocen el C3 depositado mediante su receptor de complemento CR3.',
      },
      {
        step: 4,
        title: 'Fagocitosis y refinamiento del circuito',
        detail:
          'La microglía fagocita y elimina las terminales débiles mientras preserva y consolida las sinapsis funcionalmente sincronizadas.',
      },
    ],
    clinicalLink:
      'La reactivación anómala de la cascada del complemento y la poda microglial se investiga como mecanismo de pérdida sináptica temprana en la enfermedad de Alzheimer y en trastornos del neurodesarrollo.',
    moduleLink: 'neurodevelopment',
  },
  {
    id: 'degeneracion-walleriana',
    title: 'Degeneración walleriana y regeneración axonal periférica',
    domain: 'Biología celular y glía',
    evidence: 'consolidada',
    summary:
      'Programa activo de degradación del segmento axonal distal tras una sección nerviosa y posterior guía de recrecimiento exitosa en el SNP gracias a las células de Schwann.',
    steps: [
      {
        step: 1,
        title: 'Cromatólisis y activación distal',
        detail:
          'El soma reorganiza su síntesis proteica (cromatólisis); en el muñón distal, la pérdida de NMNAT2 activa SARM1, agota NAD⁺ y eleva el Ca²⁺.',
      },
      {
        step: 2,
        title: 'Desintegración axonal y limpieza',
        detail:
          'Las calpaínas degradan el citoesqueleto; células de Schwann y macrófagos reclutados fagocitan rápidamente los restos de axón y mielina.',
      },
      {
        step: 3,
        title: 'Formación de bandas de Büngner',
        detail:
          'Las células de Schwann proliferan dentro de la lámina basal conservada formando cilindros guía ricos en factores neurotróficos.',
      },
      {
        step: 4,
        title: 'Brote del cono de crecimiento',
        detail:
          'El muñón proximal emite conos de crecimiento que avanzan ≈ 1–3 mm/día por el túnel endoneural hasta reinervar la diana (en el SNC este entorno es inhibidor).',
      },
    ],
    clinicalLink:
      'En neuropatías traumáticas, la preservación del tubo endoneural (axonotmesis) predice mejor recuperación espontánea que la sección completa del nervio (neurotmesis), que requiere sutura quirúrgica.',
    moduleLink: 'pns',
  },

  // 5. Vascularización, BHE y LCR (22–26)
  {
    id: 'barrera-hematoencefalica',
    title: 'Transporte selectivo en la barrera hematoencefálica',
    domain: 'Vascularización y LCR',
    evidence: 'consolidada',
    summary:
      'Interfaz neurovascular altamente selectiva que protege al parénquima cerebral de fluctuaciones iónicas, toxinas y patógenos mientras importa nutrientes esenciales.',
    steps: [
      {
        step: 1,
        title: 'Sellado paracelular endotelial',
        detail:
          'Las células endoteliales de capilares continuos no fenestrados se sellan con uniones estrechas (claudina-5, ocludina y ZO-1), rodeadas por pericitos y pies astrocitarios.',
      },
      {
        step: 2,
        title: 'Difusión pasiva restringida',
        detail:
          'Gases (O₂, CO₂) y moléculas pequeñas liposolubles (<400–500 Da) atraviesan directamente las membranas endoteliales.',
      },
      {
        step: 3,
        title: 'Transporte específico mediado',
        detail:
          'Nutrientes polares ingresan por transportadores dedicados (GLUT1 para glucosa, LAT1 para aminoácidos neutros) o transcitosis mediada por receptor (insulina, transferrina).',
      },
      {
        step: 4,
        title: 'Expulsión activa (eflujo)',
        detail:
          'Bombas ABC dependientes de ATP como la glucoproteína P devuelven activamente xenobióticos y múltiples fármacos hacia la sangre.',
      },
    ],
    clinicalLink:
      'La ruptura de la BHE en meningitis, tumores o ictus produce edema vasogénico y captación de contraste en RM; además, obliga a administrar levodopa (sustrato de LAT1) en lugar de dopamina directa en el Parkinson.',
    moduleLink: 'vascular',
  },
  {
    id: 'autorregulacion-cerebral',
    title: 'Autorregulación del flujo sanguíneo cerebral',
    domain: 'Vascularización y LCR',
    evidence: 'consolidada',
    summary:
      'Capacidad de las arteriolas cerebrales para mantener un flujo sanguíneo cerebral (FSC) relativamente constante (≈ 50 mL/100 g/min) pese a variaciones de la presión arterial media.',
    steps: [
      {
        step: 1,
        title: 'Variación de la presión de perfusión',
        detail:
          'Cambios en la presión arterial media (PAM) o la presión intracraneal (PIC) alteran la presión de perfusión cerebral (PPC = PAM − PIC).',
      },
      {
        step: 2,
        title: 'Respuesta miogénica arteriolar',
        detail:
          'El aumento de presión estira el músculo liso vascular, induciendo vasoconstricción refleja; el descenso de presión provoca vasodilatación.',
      },
      {
        step: 3,
        title: 'Meseta de estabilidad',
        detail:
          'Clásicamente entre PAM ≈ 60 y 150 mmHg en normotensos (con rango efectivo más estrecho y variable en la práctica actual), el FSC se mantiene amortiguado.',
      },
      {
        step: 4,
        title: 'Modulación por CO₂ y pH',
        detail:
          'La hipercapnia acidifica el líquido perivascular y produce potente vasodilatación; la hipocapnia causa vasoconstricción (si es excesiva, riesgo de isquemia).',
      },
    ],
    clinicalLink:
      'En hipertensión crónica la curva se desplaza a la derecha, por lo que descensos bruscos de presión arterial pueden desencadenar isquemia; en TCE grave o ictus agudo la autorregulación puede perderse y el FSC depender pasivamente de la PAM.',
    moduleLink: 'vascular',
  },
  {
    id: 'acoplamiento-neurovascular',
    title: 'Acoplamiento neurovascular (hiperemia funcional)',
    domain: 'Vascularización y LCR',
    evidence: 'consolidada',
    summary:
      'Ajuste local, rápido y espacialmente preciso del flujo sanguíneo cerebral ante el aumento de la actividad sináptica en una región específica.',
    steps: [
      {
        step: 1,
        title: 'Incremento de la actividad sináptica',
        detail:
          'La liberación de glutamato activa neuronas postsinápticas y receptores metabotrópicos en astrocitos perisinápticos.',
      },
      {
        step: 2,
        title: 'Liberación de señales vasodilatadoras',
        detail:
          'Neuronas, interneuronas y astrocitos liberan óxido nítrico (NO), prostaglandina E₂, ácidos epoxieicosatrienoicos (EET), adenosina y K⁺.',
      },
      {
        step: 3,
        title: 'Relajación vascular y propagación retrógrada',
        detail:
          'Los pericitos capilares y el músculo liso arteriolar se relajan; señales eléctricas endoteliales se propagan aguas arriba para dilatar arteriolas piales.',
      },
      {
        step: 4,
        title: 'Aporte excedente de oxihemoglobina',
        detail:
          'El flujo aumenta más de lo que crece el consumo local de O₂, reduciendo la proporción de desoxihemoglobina venosa.',
      },
    ],
    clinicalLink:
      'Este excedente de oxihemoglobina es la base física de la señal BOLD en la resonancia magnética funcional (fMRI); el desacoplamiento neurovascular contribuye al deterioro cognitivo vascular.',
    moduleLink: 'vascular',
  },
  {
    id: 'circulacion-reabsorcion-lcr',
    title: 'Producción, circulación y absorción del LCR',
    domain: 'Vascularización y LCR',
    evidence: 'consolidada',
    summary:
      'Renovación continua de ≈ 500 mL diarios de líquido cefalorraquídeo (volumen total ≈ 125–150 mL) que amortigua mecánicamente al encéfalo, reduce su peso efectivo y elimina metabolitos.',
    steps: [
      {
        step: 1,
        title: 'Secreción en plexos coroideos',
        detail:
          'Células ependimarias modificadas de los plexos coroideos (ventrículos laterales, tercero y cuarto) secretan LCR de forma activa (transporte de Na⁺, Cl⁻, HCO₃⁻ y agua).',
      },
      {
        step: 2,
        title: 'Recorrido intraventricular',
        detail:
          'Fluye de los ventrículos laterales → agujeros interventriculares de Monro → tercer ventrículo → acueducto cerebral de Silvio → cuarto ventrículo.',
      },
      {
        step: 3,
        title: 'Salida al espacio subaracnoideo',
        detail:
          'Abandona el cuarto ventrículo por las aberturas laterales (Luschka) y media (Magendie) hacia las cisternas basales, convexidad cerebral y médula.',
      },
      {
        step: 4,
        title: 'Reabsorción hacia sangre y linfa',
        detail:
          'Retorna al sistema venoso a través de las granulaciones aracnoideas (seno sagital superior) y por vías linfáticas meníngeas y perineurales (lámina cribosa).',
      },
    ],
    clinicalLink:
      'La obstrucción del flujo (p. ej., estenosis del acueducto) causa hidrocefalia no comunicante; el fallo de reabsorción tras hemorragia subaracnoidea o meningitis produce hidrocefalia comunicante.',
    moduleLink: 'csf',
  },
  {
    id: 'aclaramiento-glinfatico',
    title: 'Aclaramiento metabólico perivascular (hipótesis glinfática)',
    domain: 'Vascularización y LCR',
    evidence: 'hipotesis',
    summary:
      'Modelo propuesto de intercambio entre LCR y líquido intersticial a lo largo de espacios perivasculares con participación astrocitaria (AQP4) para despejar solutos como β-amiloide y tau.',
    steps: [
      {
        step: 1,
        title: 'Entrada periarterial de LCR',
        detail:
          'El LCR subaracnoideo penetra al parénquima por los espacios perivasculares (de Virchow-Robin) que rodean las arterias penetrantes, impulsado en parte por pulsaciones arteriales.',
      },
      {
        step: 2,
        title: 'Intercambio mediado por pies astrocitarios',
        detail:
          'En modelos murinos, los canales de acuaporina-4 (AQP4) polarizados en los pies astrocitarios facilitan el paso y mezcla con el líquido intersticial.',
      },
      {
        step: 3,
        title: 'Arrastre de metabolitos intersticiales',
        detail:
          'Los solutos acumulados durante la actividad neural se desplazan hacia los espacios perivenosos (la proporción exacta entre convección y difusión sigue en debate).',
      },
      {
        step: 4,
        title: 'Drenaje hacia vasos linfáticos',
        detail:
          'Los desechos abandonan el cráneo vía vasos linfáticos meníngeos, vainas de pares craneales y ganglios linfáticos cervicales.',
      },
    ],
    clinicalLink:
      'Aunque existe respaldo con trazadores intratecales en humanos y vínculo sugerido con el sueño y la acumulación de β-amiloide/tau, la magnitud del efecto dependiente del sueño y la mecánica exacta en humanos continúan en investigación activa.',
    moduleLink: 'csf',
  },

  // 6. Sistemas sensoriales (27–31)
  {
    id: 'fototransduccion-retiniana',
    title: 'Fototransducción en bastones y conos (hiperpolarización)',
    domain: 'Sistemas sensoriales',
    evidence: 'consolidada',
    summary:
      'Cascada bioquímica de altísima amplificación en la que la luz, de forma contraintuitiva, hiperpolariza al fotorreceptor y reduce su liberación tónica de glutamato.',
    steps: [
      {
        step: 1,
        title: 'Corriente de oscuridad',
        detail:
          'En oscuridad, niveles altos de GMPc mantienen abiertos canales catiónicos (Na⁺/Ca²⁺); el fotorreceptor está despolarizado (≈ −40 mV) y libera glutamato continuamente.',
      },
      {
        step: 2,
        title: 'Isomerización del retinal',
        detail:
          'Un fotón convierte el 11-cis-retinal en todo-trans-retinal dentro de la rodopsina (u opsina de cono), activándola.',
      },
      {
        step: 3,
        title: 'Activación de transducina y PDE',
        detail:
          'La opsina activa la proteína G transducina, que estimula la fosfodiesterasa (PDE6) para hidrolizar rápidamente el GMPc a GMP.',
      },
      {
        step: 4,
        title: 'Cierre de canales e hiperpolarización',
        detail:
          'Al caer el GMPc se cierran los canales catiónicos, la membrana se hiperpolariza (≈ −65 mV) y disminuye la liberación de glutamato sobre células bipolares ON/OFF.',
      },
    ],
    clinicalLink:
      'Las mutaciones en rodopsina o PDE6 causan retinosis pigmentaria (pérdida progresiva de bastones y visión nocturna); el déficit grave de vitamina A reduce la síntesis de retinal produciendo nictalopía.',
    moduleLink: 'sensory',
  },
  {
    id: 'mecanotransduccion-coclear',
    title: 'Mecanotransducción auditiva en células ciliadas',
    domain: 'Sistemas sensoriales',
    evidence: 'consolidada',
    summary:
      'Conversión directa y en microsegundos de la vibración sonora en señales eléctricas mediante la deflexión mecánica de estereocilios bañados en endolinfa rica en K⁺.',
    steps: [
      {
        step: 1,
        title: 'Cizallamiento de los estereocilios',
        detail:
          'La oscilación de la membrana basilar inclina los estereocilios de las células ciliadas internas contra la membrana tectoria.',
      },
      {
        step: 2,
        title: 'Tensión en los enlaces de punta',
        detail:
          'La deflexión hacia el estereocilio más alto tensa filamentos proteicos (tip links) que abren mecánicamente canales catiónicos de transducción.',
      },
      {
        step: 3,
        title: 'Entrada despolarizante de K⁺',
        detail:
          'Como la endolinfa es excepcionalmente rica en K⁺ (≈ 150 mM) y positiva (+80 mV), el K⁺ entra a la célula y la despolariza.',
      },
      {
        step: 4,
        title: 'Liberación de glutamato al NC VIII',
        detail:
          'La despolarización abre canales de Ca²⁺ y libera glutamato en sinapsis en cinta hacia fibras aferentes del ganglio espiral (inclinarlos al lado opuesto hiperpolariza).',
      },
    ],
    clinicalLink:
      'La exposición crónica a ruido intenso, los antibióticos aminoglucósidos y el cisplatino dañan irreversiblemente las células ciliadas humanas, generando hipoacusia neurosensorial.',
    moduleLink: 'sensory',
  },
  {
    id: 'codificacion-tonotopica',
    title: 'Codificación tonotópica de la membrana basilar',
    domain: 'Sistemas sensoriales',
    evidence: 'consolidada',
    summary:
      'Separación física de las frecuencias sonoras a lo largo de la cóclea según las propiedades biomecánicas graduadas de la membrana basilar.',
    steps: [
      {
        step: 1,
        title: 'Onda viajera desde la ventana oval',
        detail:
          'El movimiento del estribo genera cambios de presión en la perilinfa que propagan una onda a lo largo de la cóclea.',
      },
      {
        step: 2,
        title: 'Base rígida para agudos',
        detail:
          'Cerca de la ventana oval, la membrana basilar es estrecha y rígida, resonando al máximo con frecuencias altas (≈ 20 kHz).',
      },
      {
        step: 3,
        title: 'Ápice flexible para graves',
        detail:
          'Hacia el helicotrema (ápice), es ancha y flexible, alcanzando su pico con frecuencias bajas (≈ 20 Hz).',
      },
      {
        step: 4,
        title: 'Amplificación y mapa central',
        detail:
          'Las células ciliadas externas (mediante prestina) amplifican y agudizan el pico; este mapa tonotópico se conserva hasta la corteza auditiva primaria.',
      },
    ],
    clinicalLink:
      'La presbiacusia afecta primero la base coclear (pérdida de agudos); los implantes cocleares aprovechan directamente la tonotopía estimulando distintos puntos de la rampa timpánica.',
    moduleLink: 'sensory',
  },
  {
    id: 'transduccion-olfatoria',
    title: 'Transducción olfatoria mediada por AMPc',
    domain: 'Sistemas sensoriales',
    evidence: 'consolidada',
    summary:
      'Activación combinatoria de receptores acoplados a proteína G en los cilios olfatorios que despolariza la neurona sensitiva mediante un inusual eflujo de Cl⁻.',
    steps: [
      {
        step: 1,
        title: 'Unión del odorante',
        detail:
          'Las moléculas volátiles disueltas en el moco nasal se unen a receptores olfatorios específicos (cada neurona expresa esencialmente un solo tipo).',
      },
      {
        step: 2,
        title: 'Cascada Golf y AMPc',
        detail:
          'La proteína G Golf activa la adenilil ciclasa III, elevando la concentración de AMPc en el cilio.',
      },
      {
        step: 3,
        title: 'Apertura de canales CNG',
        detail:
          'El AMPc abre canales regulados por nucleótidos cíclicos que permiten la entrada de Na⁺ y Ca²⁺.',
      },
      {
        step: 4,
        title: 'Amplificación por salida de Cl⁻',
        detail:
          'El Ca²⁺ entrante abre canales de Cl⁻ (ANO2); dada la alta [Cl⁻] intracelular del cilio, el Cl⁻ sale y amplifica la despolarización hacia el bulbo olfatorio.',
      },
    ],
    clinicalLink:
      'A diferencia de la mayoría de las neuronas del SNC, las receptoras olfatorias se regeneran periódicamente; la disfunción transitoria de las células sustentaculares epiteliales explica muchas anosmias posvirales.',
    moduleLink: 'sensory',
  },
  {
    id: 'control-compuerta-dolor',
    title: 'Modulación segmentaria del dolor (control de compuerta)',
    domain: 'Sistemas sensoriales',
    evidence: 'consolidada',
    summary:
      'Filtrado de la transmisión nociceptiva en el asta dorsal medular por la competencia entre aferencias táctiles gruesas (Aβ), nociceptivas finas (C/Aδ) y vías descendentes del tronco.',
    steps: [
      {
        step: 1,
        title: 'Apertura por fibras C y Aδ',
        detail:
          'Los estímulos nocivos excitan directamente la neurona de proyección espinotalámica e inhiben la interneurona inhibidora local, facilitando el paso de la señal.',
      },
      {
        step: 2,
        title: 'Cierre por fibras táctiles Aβ',
        detail:
          'El tacto o frotamiento no doloroso activa fibras Aβ mielinizadas que excitan interneuronas inhibidoras (GABA/glicina/encefalina) en la lámina II.',
      },
      {
        step: 3,
        title: 'Inhibición en el asta dorsal',
        detail:
          'Estas interneuronas hiperpolarizan la neurona de proyección y frenan presinápticamente la liberación de glutamato y sustancia P.',
      },
      {
        step: 4,
        title: 'Modulación descendente supraspinal',
        detail:
          'La sustancia gris periacueductal y el núcleo magno del rafe proyectan vías serotoninérgicas y noradrenérgicas que refuerzan el cierre de la compuerta.',
      },
    ],
    clinicalLink:
      'Fundamenta por qué frotar una zona golpeada alivia momentáneamente el dolor, así como el uso de estimulación nerviosa eléctrica transcutánea (TENS), estimulación medular y fármacos IRSN en dolor neuropático.',
    moduleLink: 'sensory',
  },

  // 7. Control motor y reflejos (32–37)
  {
    id: 'transmision-neuromuscular',
    title: 'Transmisión en la unión neuromuscular',
    domain: 'Control motor y reflejos',
    evidence: 'consolidada',
    summary:
      'Sinapsis química periférica de altísimo margen de seguridad donde un único potencial de acción de la motoneurona α desencadena casi siempre un potencial de acción en la fibra muscular.',
    steps: [
      {
        step: 1,
        title: 'Liberación masiva de acetilcolina',
        detail:
          'El potencial de acción abre canales de Ca²⁺ presinápticos y provoca la exocitosis simultánea de decenas a cientos de vesículas de ACh.',
      },
      {
        step: 2,
        title: 'Potencial de placa terminal (PPT)',
        detail:
          'La ACh abre receptores nicotínicos musculares (NM) en los pliegues de la placa motora; entra mucho más Na⁺ del K⁺ que sale, produciendo un gran PPT supraumbral.',
      },
      {
        step: 3,
        title: 'Propagación por el sarcolema',
        detail:
          'El PPT activa canales de Na⁺ dependientes de voltaje vecinos y propaga el potencial de acción por los túbulos T, desencadenando la liberación de Ca²⁺ del retículo sarcoplásmico.',
      },
      {
        step: 4,
        title: 'Terminación por acetilcolinesterasa',
        detail:
          'La AChE anclada en la lámina basal hidroliza la ACh en milisegundos, evitando la despolarización sostenida y permitiendo la relajación.',
      },
    ],
    clinicalLink:
      'Dianas diferenciadas: miastenia gravis (anticuerpos postsinápticos contra nAChR), síndrome de Lambert-Eaton (anticuerpos presinápticos contra canales de Ca²⁺) y botulismo (escisión de SNARE).',
    moduleLink: 'motor',
  },
  {
    id: 'reflejo-miotatico',
    title: 'Reflejo miotático (de estiramiento) e inhibición recíproca',
    domain: 'Control motor y reflejos',
    evidence: 'consolidada',
    summary:
      'Reflejo espinal monosináptico que contrae automáticamente un músculo al estirarse bruscamente, relajando en paralelo a su antagonista.',
    steps: [
      {
        step: 1,
        title: 'Detección del estiramiento',
        detail:
          'El alargamiento rápido (p. ej., percusión del tendón rotuliano) deforma el huso muscular y dispara aferencias gruesas Ia.',
      },
      {
        step: 2,
        title: 'Sinapsis monosináptica excitadora',
        detail:
          'La fibra Ia ingresa por la raíz dorsal y hace sinapsis directa con motoneuronas α del mismo músculo (cuádriceps) en el asta anterior.',
      },
      {
        step: 3,
        title: 'Contracción del músculo agonista',
        detail:
          'Las motoneuronas α provocan una contracción refleja que resiste el estiramiento y devuelve la longitud inicial.',
      },
      {
        step: 4,
        title: 'Inhibición recíproca disináptica',
        detail:
          'Una colateral de la fibra Ia excita una interneurona glicinérgica que inhibe las motoneuronas α del músculo antagonista (isquiotibiales).',
      },
    ],
    clinicalLink:
      'La hiporreflexia/arreflexia orienta a lesión de neurona motora inferior o del arco reflejo (radiculopatía, neuropatía); la hiperreflexia orienta a lesión de neurona motora superior.',
    moduleLink: 'spinal-cord',
  },
  {
    id: 'reflejo-tendinoso-golgi',
    title: 'Reflejo miotático inverso (órgano tendinoso de Golgi)',
    domain: 'Control motor y reflejos',
    evidence: 'consolidada',
    summary:
      'Circuito medular disináptico que monitoriza la tensión muscular (fuerza) para regularla con suavidad y proteger al tendón de sobrecargas extremas.',
    steps: [
      {
        step: 1,
        title: 'Aumento de tensión tendinosa',
        detail:
          'La contracción muscular activa comprime el órgano tendinoso de Golgi (dispuesto en serie con las fibras musculares).',
      },
      {
        step: 2,
        title: 'Conducción por fibras Ib',
        detail:
          'Aferencias mielinizadas Ib transmiten la señal hacia la sustancia gris intermedia de la médula espinal.',
      },
      {
        step: 3,
        title: 'Interneurona inhibidora Ib',
        detail:
          'La fibra Ib excita una interneurona inhibidora que hiperpolariza las motoneuronas α del mismo músculo.',
      },
      {
        step: 4,
        title: 'Modulación de la fuerza',
        detail:
          'Disminuye la tensión del músculo agonista (y se facilita levemente el antagonista), amortiguando cambios bruscos de carga.',
      },
    ],
    clinicalLink:
      'Junto con aferencias musculares de grupo II–IV, participa en el fenómeno de «navaja de muelle» observado al flexionar pasivamente una extremidad espástica.',
    moduleLink: 'spinal-cord',
  },
  {
    id: 'inhibicion-recurrente-renshaw',
    title: 'Inhibición recurrente por células de Renshaw',
    domain: 'Control motor y reflejos',
    evidence: 'consolidada',
    summary:
      'Bucle de retroalimentación negativa local en el asta anterior medular en el que una motoneurona α limita su propia frecuencia de disparo y la de neuronas vecinas.',
    steps: [
      {
        step: 1,
        title: 'Colateral axónica recurrente',
        detail:
          'Antes de abandonar la médula, el axón de la motoneurona α emite una rama colateral hacia la célula de Renshaw.',
      },
      {
        step: 2,
        title: 'Excitación colinérgica',
        detail:
          'La colateral libera acetilcolina (receptores nicotínicos) y glutamato, excitando rápidamente a la célula de Renshaw.',
      },
      {
        step: 3,
        title: 'Inhibición glicinérgica de retorno',
        detail:
          'La célula de Renshaw libera glicina (y GABA) sobre la propia motoneurona α y otras sinergistas cercanas.',
      },
      {
        step: 4,
        title: 'Estabilización de la descarga',
        detail:
          'Reduce la ganancia motora, suaviza el disparo y enfoca temporalmente las órdenes descendentes.',
      },
    ],
    clinicalLink:
      'La toxina tetánica bloquea selectivamente la liberación de glicina en interneuronas como las células de Renshaw, dejando a las motoneuronas α desinhibidas y provocando contracción tónica generalizada (trismo, opistótonos).',
    moduleLink: 'spinal-cord',
  },
  {
    id: 'reflejo-vestibuloocular',
    title: 'Reflejo vestibuloocular (VOR) y estabilización de la mirada',
    domain: 'Control motor y reflejos',
    evidence: 'consolidada',
    summary:
      'Arco reflejo trineuronal ultrarrápido que rota los ojos en sentido opuesto y a la misma velocidad que la cabeza para mantener fija la imagen sobre la fóvea.',
    steps: [
      {
        step: 1,
        title: 'Giro cefálico y detección vestibular',
        detail:
          'Al girar la cabeza a la derecha, la endolinfa se rezaga, aumenta la descarga del conducto semicircular horizontal derecho y reduce la del izquierdo.',
      },
      {
        step: 2,
        title: 'Activación nuclear y cruce',
        detail:
          'El núcleo vestibular medial derecho proyecta fibras excitadoras al núcleo abducens (VI) contralateral (izquierdo).',
      },
      {
        step: 3,
        title: 'Coordinación vía FLM',
        detail:
          'El núcleo VI izquierdo activa el recto lateral izquierdo y, mediante el FLM cruzado, el subnúcleo del recto medial derecho (III).',
      },
      {
        step: 4,
        title: 'Desviación ocular compensatoria',
        detail:
          'Ambos ojos giran hacia la izquierda con igual velocidad (mientras se inhiben los antagonistas), evitando que la escena visual se emborrone.',
      },
    ],
    clinicalLink:
      'Evaluado clínicamente mediante la prueba de impulso cefálico (en pacientes con vértigo) y los reflejos oculocefálicos/oculovestibulares para valorar la integridad del tronco encefálico en el paciente en coma.',
    moduleLink: 'cranial-nerves',
  },
  {
    id: 'coactivacion-alfa-gamma',
    title: 'Coactivación alfa-gamma y ajuste del huso muscular',
    domain: 'Control motor y reflejos',
    evidence: 'consolidada',
    summary:
      'Activación simultánea de motoneuronas α (fibras extrafusales) y γ (fibras intrafusales) para que el huso muscular conserve su sensibilidad aunque el músculo se acorte.',
    steps: [
      {
        step: 1,
        title: 'Problema del acortamiento pasivo',
        detail:
          'Si solo dispararan las motoneuronas α, el huso muscular quedaría flácido al contraerse el músculo y dejaría de informar su longitud.',
      },
      {
        step: 2,
        title: 'Orden descendente paralela',
        detail:
          'Las vías motoras descendentes activan simultáneamente motoneuronas α y motoneuronas γ de menor diámetro.',
      },
      {
        step: 3,
        title: 'Contracción de los polos intrafusales',
        detail:
          'Las motoneuronas γ contraen los extremos de las fibras intrafusales, manteniendo tensa la región ecuatorial sensitiva del huso.',
      },
      {
        step: 4,
        title: 'Retroalimentación propioceptiva continua',
        detail:
          'Las aferencias Ia permanecen activas durante toda la contracción y corrigen de inmediato cualquier carga inesperada.',
      },
    ],
    clinicalLink:
      'El aumento descontrolado de la ganancia γ y de la excitabilidad interneuronal contribuye a la hipertonía y la hiperreflexia en lesiones de la neurona motora superior.',
    moduleLink: 'motor',
  },

  // 8. Sueño, ritmos y homeostasis autónoma (38–42)
  {
    id: 'reloj-circadiano-nsq',
    title: 'Oscilación circadiana en el núcleo supraquiasmático',
    domain: 'Sueño y homeostasis',
    evidence: 'consolidada',
    summary:
      'Marcapasos biológico maestro de ≈ 24 horas en el hipotálamo anterior, sostenido por bucles moleculares de transcripción-traducción y sincronizado diariamente por la luz.',
    steps: [
      {
        step: 1,
        title: 'Entrada luminosa no visual',
        detail:
          'Células ganglionares retinianas con melanopsina (ipRGC) envían señal de luz azul por el tracto retinohipotalámico directamente al núcleo supraquiasmático (NSQ).',
      },
      {
        step: 2,
        title: 'Bucle molecular positivo',
        detail:
          'Los factores de transcripción CLOCK y BMAL1 forman un heterodímero que activa la transcripción de los genes PER (1–3) y CRY (1–2).',
      },
      {
        step: 3,
        title: 'Retroalimentación negativa de ≈ 24 h',
        detail:
          'Las proteínas PER y CRY se acumulan, regresan al núcleo e inhiben a CLOCK:BMAL1 hasta ser degradadas progresivamente durante la noche.',
      },
      {
        step: 4,
        title: 'Sincronización de la melatonina y órganos',
        detail:
          'El NSQ coordina relojes periféricos, temperatura y secreción de cortisol, e inhibe durante el día la vía multisináptica hacia la glándula pineal (la oscuridad libera la producción de melatonina).',
      },
    ],
    clinicalLink:
      'La desalineación entre el NSQ y el horario social/lumínico explica el jet lag, el trastorno por trabajo a turnos y el retraso de fase; la luz brillante nocturna suprime la secreción de melatonina.',
    moduleLink: 'sleep-lab',
  },
  {
    id: 'modelo-dos-procesos-sueno',
    title: 'Regulación del sueño por dos procesos (S y C de Borbély)',
    domain: 'Sueño y homeostasis',
    evidence: 'consolidada',
    summary:
      'Marco integrador que explica el momento, la duración y la profundidad del sueño mediante la interacción entre la presión homeostática acumulada (S) y la alerta circadiana (C).',
    steps: [
      {
        step: 1,
        title: 'Acumulación del proceso S (homeostático)',
        detail:
          'Desde el despertar, la presión de sueño crece de forma exponencial saturante en proporción a las horas de vigilia (vinculada a la adenosina extracelular).',
      },
      {
        step: 2,
        title: 'Oscilación del proceso C (circadiano)',
        detail:
          'El NSQ genera un impulso promotor de vigilia casi sinusoidal que contrarresta al proceso S durante la tarde y desciende por la noche.',
      },
      {
        step: 3,
        title: 'Inicio del sueño',
        detail:
          'El sueño se facilita cuando la brecha entre la alta presión S y el descenso circadiano C supera el umbral nocturno.',
      },
      {
        step: 4,
        title: 'Disipación durante el sueño NREM',
        detail:
          'El proceso S cae exponencialmente durante el sueño (reflejado en la actividad delta EEG) hasta que el repunte circadiano matutino promueve el despertar.',
      },
    ],
    clinicalLink:
      'Explica por qué las siestas tardías reducen la presión S y dificultan conciliar el sueño nocturno, y por qué la cafeína enmascara temporalmente S sin acelerar su disipación.',
    moduleLink: 'sleep-lab',
  },
  {
    id: 'interruptor-flip-flop-sueno',
    title: 'Estabilización vigilia-sueño (circuito flip-flop)',
    domain: 'Sueño y homeostasis',
    evidence: 'consolidada',
    summary:
      'Arquitectura de inhibición mutua entre núcleos promotores del sueño (VLPO) y de la vigilia (SARA monoaminérgico) que asegura transiciones rápidas y estados estables.',
    steps: [
      {
        step: 1,
        title: 'Estado de vigilia consolidada',
        detail:
          'El locus coeruleus, los núcleos del rafe y el núcleo tuberomamilar excitan la corteza e inhiben activamente al núcleo preóptico ventrolateral (VLPO).',
      },
      {
        step: 2,
        title: 'Estabilización por orexinas',
        detail:
          'Las neuronas orexinérgicas del hipotálamo lateral refuerzan tónicamente a los núcleos de la vigilia para impedir oscilaciones accidentales.',
      },
      {
        step: 3,
        title: 'Conmutación hacia el sueño',
        detail:
          'Al subir la adenosina y bajar la señal circadiana, el VLPO se activa y libera GABA y galanina, inhibiendo los núcleos de la vigilia y las neuronas orexinérgicas.',
      },
      {
        step: 4,
        title: 'Mantenimiento sin estados intermedios',
        detail:
          'La retroalimentación de doble inhibición bloquea el sistema en un solo estado estable, evitando la somnolencia perpetua intermedia.',
      },
    ],
    clinicalLink:
      'La pérdida de neuronas orexinérgicas en la narcolepsia tipo 1 retira el estabilizador del interruptor, causando intrusiones súbitas de sueño durante el día y despertares frecuentes durante la noche.',
    moduleLink: 'sleep-lab',
  },
  {
    id: 'atonia-sueno-rem',
    title: 'Generación de atonía muscular en el sueño REM',
    domain: 'Sueño y homeostasis',
    evidence: 'consolidada',
    summary:
      'Inhibición activa descendente de las motoneuronas espinales durante el sueño REM que impide actuar físicamente los ensueños mientras preserva la respiración y los movimientos oculares.',
    steps: [
      {
        step: 1,
        title: 'Activación del núcleo sublaterodorsal (SLD)',
        detail:
          'Al caer las monoaminas (NA/5-HT) y activarse señales colinérgicas, el núcleo sublaterodorsal glutamatérgico pontino inicia el REM.',
      },
      {
        step: 2,
        title: 'Proyección hacia el bulbo ventromedial',
        detail:
          'Las neuronas del SLD excitan interneuronas inhibidoras en la médula oblongada ventromedial y en la médula espinal.',
      },
      {
        step: 3,
        title: 'Hiperpolarización de motoneuronas α',
        detail:
          'Dichas interneuronas liberan glicina y GABA sobre las motoneuronas α esqueléticas, suprimiendo el tono postural.',
      },
      {
        step: 4,
        title: 'Preservación selectiva',
        detail:
          'Los músculos extraoculares (movimientos oculares rápidos), los del oído medio y el diafragma (control respiratorio) quedan exentos de la parálisis.',
      },
    ],
    clinicalLink:
      'La lesión neurodegenerativa de este circuito causa el trastorno de conducta del sueño REM (los pacientes ejecutan sus sueños; frecuente pródromo de sinucleinopatías como el Parkinson). Si persiste al despertar, origina parálisis del sueño.',
    moduleLink: 'sleep-lab',
  },
  {
    id: 'reflejo-barorreceptor',
    title: 'Reflejo barorreceptor arterial y regulación autónoma',
    domain: 'Sueño y homeostasis',
    evidence: 'consolidada',
    summary:
      'Mecanismo de retroalimentación negativa rápida (segundo a segundo) que amortigua las fluctuaciones de la presión arterial ajustando el balance simpático-parasimpático.',
    steps: [
      {
        step: 1,
        title: 'Detección de estiramiento vascular',
        detail:
          'Mecanorreceptores del seno carotídeo y del arco aórtico aumentan su tasa de disparo cuando sube la presión arterial.',
      },
      {
        step: 2,
        title: 'Aferencia al núcleo del tracto solitario',
        detail:
          'Los nervios glosofaríngeo (IX) y vago (X) conducen la señal al núcleo del tracto solitario (NTS) en el bulbo.',
      },
      {
        step: 3,
        title: 'Activación parasimpática vagal',
        detail:
          'El NTS excita el núcleo ambiguo, aumentando el tono vagal sobre el nodo sinoauricular para reducir la frecuencia cardíaca.',
      },
      {
        step: 4,
        title: 'Inhibición simpática vasomotora',
        detail:
          'El NTS excita el bulbo ventrolateral caudal (GABA), que inhibe el bulbo ventrolateral rostral, reduciendo el tono simpático y causando vasodilatación.',
      },
    ],
    clinicalLink:
      'El fallo barorreceptor (en neuropatía autonómica diabética o atrofia multisistémica) produce hipotensión ortostática marcada e hipertensión supina.',
    moduleLink: 'ans',
  },

  // 9. Neuroendocrinología y redes cognitivas (43–46)
  {
    id: 'eje-hpa-retroalimentacion',
    title: 'Activación y retroalimentación negativa del eje HPA',
    domain: 'Neuroendocrinología y redes',
    evidence: 'consolidada',
    summary:
      'Cascada neuroendocrina hipotálamo-hipófisis-suprarrenal que moviliza energía y modula la respuesta inmunitaria ante estresores, autorregulándose mediante cortisol.',
    steps: [
      {
        step: 1,
        title: 'Integración límbica e hipotalámica',
        detail:
          'Señales de la amígdala y el tronco excitan neuronas parvocelulares del núcleo paraventricular (NPV) del hipotálamo.',
      },
      {
        step: 2,
        title: 'Liberación de CRH y AVP',
        detail:
          'El NPV libera hormona liberadora de corticotropina (CRH) y vasopresina al sistema porta hipofisario.',
      },
      {
        step: 3,
        title: 'Secreción hipofisaria de ACTH',
        detail:
          'Las células corticotropas de la adenohipófisis liberan ACTH a la circulación sistémica.',
      },
      {
        step: 4,
        title: 'Síntesis de cortisol y freno negativo',
        detail:
          'La corteza suprarrenal secreta cortisol, que moviliza glucosa y retroalimenta negativamente sobre hipófisis, hipotálamo e hipocampo para cerrar la respuesta.',
      },
    ],
    clinicalLink:
      'La exposición crónica a estrés sostenido o a glucocorticoides exógenos altera la sensibilidad de la retroalimentación negativa; la supresión brusca de corticoides puede desencadenar insuficiencia suprarrenal.',
    moduleLink: 'neuroendocrinology',
  },
  {
    id: 'osmorregulacion-adh',
    title: 'Osmorregulación hipotalámica y liberación de vasopresina',
    domain: 'Neuroendocrinología y redes',
    evidence: 'consolidada',
    summary:
      'Control preciso de la osmolaridad plasmática (≈ 280–295 mOsm/kg) mediante osmorreceptores hipotalámicos sin barrera hematoencefálica que regulan la sed y la secreción de ADH.',
    steps: [
      {
        step: 1,
        title: 'Detección osmótica directa',
        detail:
          'Un aumento del 1–2 % en la osmolaridad plasmática deshidrata levemente neuronas del OVLT y del órgano subfornical (órganos circunventriculares).',
      },
      {
        step: 2,
        title: 'Apertura de canales mecanosensibles',
        detail:
          'La retracción celular abre canales TRPV1/catiónicos, despolarizando dichas neuronas y activando los núcleos supraóptico y paraventricular.',
      },
      {
        step: 3,
        title: 'Secreción neurohipofisaria y sed',
        detail:
          'Se libera vasopresina (AVP/ADH) a la sangre desde la neurohipófisis y, en paralelo, se activa la percepción consciente de sed.',
      },
      {
        step: 4,
        title: 'Reabsorción renal de agua libre',
        detail:
          'La AVP actúa sobre receptores V₂ del túbulo colector renal, inserta acuaporina-2 y concentra la orina hasta normalizar la osmolaridad.',
      },
    ],
    clinicalLink:
      'Lesiones hipotalamohipofisarias causan deficiencia de arginina vasopresina (poliuria e hipernatremia); su secreción inapropiada (SIADH) provoca hiponatremia con riesgo de edema cerebral y crisis.',
    moduleLink: 'neuroendocrinology',
  },
  {
    id: 'inhibicion-lateral-cortical',
    title: 'Inhibición lateral y agudización de contrastes',
    domain: 'Neuroendocrinología y redes',
    evidence: 'consolidada',
    summary:
      'Motivo canónico de microcircuito en el que una neurona fuertemente activada suprime mediante interneuronas inhibidoras a sus vecinas menos activas, aumentando la resolución espacial.',
    steps: [
      {
        step: 1,
        title: 'Estímulo localizado central',
        detail:
          'Un estímulo táctil, visual o auditivo activa con máxima intensidad la neurona central y con menor intensidad las adyacentes.',
      },
      {
        step: 2,
        title: 'Divergencia hacia interneuronas inhibidoras',
        detail:
          'La neurona central emite colaterales excitadoras a interneuronas inhibidoras laterales (GABA o glicina).',
      },
      {
        step: 3,
        title: 'Supresión de la periferia',
        detail:
          'Las neuronas vecinas reciben mayor inhibición que excitación propia, reduciendo su tasa de disparo por debajo del nivel basal.',
      },
      {
        step: 4,
        title: 'Realce de bordes y precisión',
        detail:
          'El pico central sobresale nítidamente frente al entorno, mejorando la discriminación entre dos puntos y la detección de contornos.',
      },
    ],
    clinicalLink:
      'Se expresa desde las células horizontales y amacrinas de la retina (campos receptivos centro-periferia) hasta las columnas somatosensoriales y la corteza cerebral.',
    moduleLink: 'neural-networks',
  },
  {
    id: 'oscilaciones-gamma-ping',
    title: 'Generación de oscilaciones gamma (modelo PING)',
    domain: 'Neuroendocrinología y redes',
    evidence: 'modelo_educativo',
    summary:
      'Ritmos rápidos corticales e hipocampales (≈ 30–80 Hz) emergentes de la retroalimentación rítmica entre neuronas piramidales excitadoras e interneuronas inhibidoras de disparo rápido.',
    steps: [
      {
        step: 1,
        title: 'Excitación piramidal sincronizada',
        detail:
          'Un grupo de neuronas piramidales glutamatérgicas dispara y activa rápidamente interneuronas GABAérgicas parvalbúmina positivas (PV⁺).',
      },
      {
        step: 2,
        title: 'Inhibición perisomática rápida',
        detail:
          'Las interneuronas PV⁺ (acopladas además por uniones en hendidura) liberan GABA sobre receptores GABA-A del soma piramidal.',
      },
      {
        step: 3,
        title: 'Ventana de silencio de ≈ 15–25 ms',
        detail:
          'La constante de decaimiento de la corriente GABA-A mantiene silenciadas a las piramidales durante una fracción breve del ciclo.',
      },
      {
        step: 4,
        title: 'Rebote sincronizado',
        detail:
          'Al cesar la inhibición, las piramidales que reciben mayor entrada excitadora disparan juntas, estableciendo una oscilación de 30–80 Hz.',
      },
    ],
    clinicalLink:
      'Se asocian a atención activa, memoria de trabajo y procesamiento sensorial local; la alteración de interneuronas PV⁺ y ritmos gamma se investiga en epilepsia, esquizofrenia y enfermedad de Alzheimer.',
    moduleLink: 'eeg-master',
  },

  // 10. Fisiopatología, desarrollo y cognición (47–50)
  {
    id: 'excitotoxicidad-glutamatergica',
    title: 'Excitotoxicidad por sobrecarga cálcica glutamatérgica',
    domain: 'Fisiopatología y desarrollo',
    evidence: 'consolidada',
    summary:
      'Cascada de daño y muerte neuronal desencadenada por la acumulación excesiva de glutamato extracelular y la entrada masiva y sostenida de Ca²⁺ en situaciones de fallo energético.',
    steps: [
      {
        step: 1,
        title: 'Fallo energético y liberación descontrolada',
        detail:
          'En isquemia o trauma grave, cae el ATP, falla la bomba Na⁺/K⁺ y las neuronas se despolarizan liberando gran cantidad de glutamato (y los transportadores EAAT dejan de recaptarlo).',
      },
      {
        step: 2,
        title: 'Sobreactivación de NMDA',
        detail:
          'La despolarización persistente desbloquea los receptores NMDA (especialmente extrasinápticos), permitiendo una entrada prolongada de Ca²⁺.',
      },
      {
        step: 3,
        title: 'Activación de enzimas destructivas',
        detail:
          'El exceso de Ca²⁺ activa calpaínas (destruyen citoesqueleto), fosfolipasas, endonucleasas y nNOS (genera óxido nítrico y peroxinitrito).',
      },
      {
        step: 4,
        title: 'Disfunción mitocondrial y muerte celular',
        detail:
          'La sobrecarga cálcica abre el poro de transición mitocondrial, amplifica especies reactivas de oxígeno y conduce a necrosis en el núcleo isquémico o apoptosis en la penumbra.',
      },
    ],
    clinicalLink:
      'Mecanismo central del daño secundario en el ictus isquémico, el traumatismo craneoencefálico y el estado epiléptico; explica la urgencia de restaurar la perfusión en la zona de penumbra salvable.',
    moduleLink: 'neuropathology',
  },
  {
    id: 'depresion-cortical-propagada',
    title: 'Depresión cortical propagada (aura migrañosa)',
    domain: 'Fisiopatología y desarrollo',
    evidence: 'consolidada',
    summary:
      'Onda lenta de despolarización intensa neuronal y glial (≈ 2–5 mm/min) seguida de una supresión transitoria de la actividad bioeléctrica y cambios vasculares bifásicos.',
    steps: [
      {
        step: 1,
        title: 'Despolarización local masiva',
        detail:
          'Un foco cortical hiperexcitable (frecuentemente occipital) sufre una despolarización casi completa con salida masiva de K⁺ y liberación de glutamato.',
      },
      {
        step: 2,
        title: 'Propagación contigua lenta',
        detail:
          'El K⁺ y el glutamato difunden por el espacio extracelular y propagan la onda por la corteza a ≈ 2–5 mm/min, sin respetar territorios arteriales.',
      },
      {
        step: 3,
        title: 'Silencio eléctrico y respuesta vascular',
        detail:
          'Una hiperemia breve da paso a una depresión sostenida de la actividad neuronal e hipoperfusión transitoria (oligoemia).',
      },
      {
        step: 4,
        title: 'Sensibilización trigeminovascular',
        detail:
          'La liberación de K⁺, H⁺, NO y ácido araquidónico puede activar nociceptores meníngeos del trigémino (CGRP), vinculándose con la fase de cefalea.',
      },
    ],
    clinicalLink:
      'Constituye el correlato electrofisiológico mejor respaldado del aura visual de la migraña (espectro de fortificación en expansión); ondas afines aparecen tras ictus o TCE agravando el estrés metabólico.',
    moduleLink: 'neuropathology',
  },
  {
    id: 'desarrollo-neurulacion',
    title: 'Neurulación primaria y cierre del tubo neural',
    domain: 'Fisiopatología y desarrollo',
    evidence: 'consolidada',
    summary:
      'Plegamiento embrionario temprano (semanas 3–4 de gestación en humanos) del ectodermo dorsal para formar el tubo neural, precursor del encéfalo y la mayor parte de la médula espinal.',
    steps: [
      {
        step: 1,
        title: 'Inducción neural por la notocorda',
        detail:
          'La notocorda secreta antagonistas de BMP (nogina, cordina, folistatina) que inducen al ectodermo suprayacente a diferenciarse en placa neural.',
      },
      {
        step: 2,
        title: 'Elevación de pliegues neurales',
        detail:
          'Las células en los puntos bisagra adoptan forma de cuña, formando el surco neural flanqueado por dos pliegues laterales.',
      },
      {
        step: 3,
        title: 'Fusión dorsal y cresta neural',
        detail:
          'Los pliegues se fusionan en la línea media formando el tubo neural; de su borde dorsal migran las células de la cresta neural (origen del SNP y melanocitos).',
      },
      {
        step: 4,
        title: 'Cierre de neuroporos y patronamiento',
        detail:
          'El neuroporo anterior cierra hacia el día 25 y el posterior hacia el día 27–28; gradientes de SHH (ventral) y BMP/Wnt (dorsal) especifican los destinos motores y sensitivos.',
      },
    ],
    clinicalLink:
      'El fallo de cierre del neuroporo anterior provoca anencefalia; el del posterior causa espina bífida (p. ej., mielomeningocele). La suplementación periconcepcional con ácido fólico reduce sustancialmente este riesgo.',
    moduleLink: 'neurodevelopment',
  },
  {
    id: 'error-prediccion-recompensa',
    title: 'Codificación dopaminérgica del error de predicción de recompensa',
    domain: 'Fisiopatología y desarrollo',
    evidence: 'consolidada',
    summary:
      'Las neuronas dopaminérgicas mesencefálicas no codifican «placer» bruto, sino la discrepancia entre el resultado obtenido y el esperado, guiando el aprendizaje por refuerzo.',
    steps: [
      {
        step: 1,
        title: 'Resultado mejor de lo esperado (error positivo)',
        detail:
          'Ante una recompensa inesperada, las neuronas del área tegmental ventral emiten una ráfaga fásica de disparos dopaminérgicos.',
      },
      {
        step: 2,
        title: 'Transferencia hacia el estímulo predictor',
        detail:
          'Tras el aprendizaje, la ráfaga fásica se desplaza temporalmente hacia la señal que predice de forma fiable la recompensa futura.',
      },
      {
        step: 3,
        title: 'Resultado exactamente esperado (error nulo)',
        detail:
          'Cuando llega la recompensa ya predicha, la neurona mantiene su tasa basal sin aumento adicional.',
      },
      {
        step: 4,
        title: 'Omisión de recompensa esperada (error negativo)',
        detail:
          'Si la recompensa predicha no ocurre, la tasa de disparo cae brevemente por debajo del nivel basal, actualizando a la baja la expectativa.',
      },
    ],
    clinicalLink:
      'Refuta el mito de la dopamina como «molécula de la felicidad»; además ayuda a comprender cómo las sustancias con potencial adictivo generan señales de error de predicción artificialmente intensas que distorsionan el aprendizaje de hábitos.',
    moduleLink: 'cognition',
  },
];
