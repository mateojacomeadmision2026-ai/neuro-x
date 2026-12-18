import type { PathologyRecord } from '@/types/domain';

export const PATHOLOGIES_PART_2: PathologyRecord[] = [
  // === INFECCIONES (8) ===
  {
    id: 'meningitis-bacteriana-aguda',
    name: 'Meningitis bacteriana aguda',
    category: 'Infecciones',
    definition:
      'Infección purulenta aguda de las leptomeninges (piamadre y aracnoides) y del espacio subaracnoideo causada por bacterias piógenas; constituye una emergencia neurológica potencialmente letal.',
    classification:
      'Adquirida en la comunidad o asociada a la atención sanitaria (posneurocirugía/traumatismo); estratificada según grupo etario y estado inmunitario.',
    epidemiology:
      'Incidencia global reducida por vacunación conjugada, pero sigue causando alta morbimortalidad, especialmente en lactantes, adultos mayores y regiones de bajos recursos.',
    etiology:
      'Neonatos: Streptococcus agalactiae, E. coli, Listeria monocytogenes. Adultos: Streptococcus pneumoniae (más frecuente) y Neisseria meningitidis; añadir Listeria en >50 años o inmunocomprometidos.',
    riskFactors: [
      'Ausencia de vacunación y asplenia',
      'Inmunosupresión, alcoholismo y diabetes',
      'Otitis media, sinusitis o fístula de LCR',
      'Hacinamiento (N. meningitidis) y neurocirugía reciente',
    ],
    pathophysiology:
      'Diseminación hematógena o por contigüidad hacia el espacio subaracnoideo; la intensa respuesta inflamatoria desencadenada por componentes bacterianos induce edema cerebral (vasogénico, citotóxico e intersticial), hipertensión intracraneal y vasculitis séptica.',
    affectedAnatomy: [
      'Leptomeninges (piamadre y aracnoides)',
      'Espacio subaracnoideo y cisternas basales',
      'Corteza superficial y vasos piales',
      'Vellosidades aracnoideas',
    ],
    atlasQuery: 'Falx cerebri',
    manifestations: [
      'Fiebre, cefalea intensa y rigidez de nuca (tríada clásica completa en <50 %)',
      'Alteración del estado mental, fotofobia y vómitos',
      'Signos de Kernig y Brudzinski positivos',
      'Exantema petequial/purpúrico en meningococemia y crisis epilépticas',
    ],
    diagnostics:
      'Punción lumbar urgente (pleocitosis neutrofílica, proteínas muy elevadas, hipoglucorraquia <40 % de la glucemia sérica, tinción de Gram, cultivo y PCR). Realizar TC previa solo si hay signos de alarma (inmunosupresión, focalidad, papiledema o coma), sin retrasar antimicrobianos.',
    differentials: [
      'Meningitis viral, tuberculosa o fúngica',
      'Hemorragia subaracnoidea',
      'Encefalitis viral y absceso cerebral',
      'Meningitis química o neoplásica',
    ],
    managementPrinciples:
      'Emergencia inmediata: hemocultivos y antimicrobianos empíricos intravenosos adaptados a edad/riesgo sin demora por estudios, acompañados de corticoide adyuvante precoz (cuando corresponda según guías), soporte hemodinámico y quimioprofilaxis a contactos en meningococo.',
    complications: [
      'Edema cerebral, herniación e hidrocefalia',
      'Ictus por vasculitis, trombosis venosa y empiema subdural',
      'Hipoacusia neurosensorial, epilepsia y choque séptico',
    ],
    prognosis:
      'Mortalidad del 15–30 % en adultos (mayor en neumococo); el inicio precoz de antibióticos reduce drásticamente fallecimientos y secuelas.',
    academicCase:
      'Varón de 54 años con otitis reciente que ingresa con fiebre de 39,5 °C, cefalea intensa, confusión y rigidez de nuca. El LCR muestra 2400 leucocitos/μL (92 % neutrófilos), proteínas elevadas y glucosa de 22 mg/dL.',
    evidence: 'consolidada',
    refIds: ['nbk-459360', 'openstax-13-3', 'nbk-513298'],
    reviewedAt: '2026-12-18',
    relatedModules: ['csf', 'neuro-clinic', 'neuropathology'],
  },
  {
    id: 'meningitis-viral',
    name: 'Meningitis viral',
    category: 'Infecciones',
    definition:
      'Inflamación aguda de las leptomeninges de origen viral (principal causa de meningitis aséptica), generalmente de curso benigno y autolimitado sin compromiso parenquimatoso significativo.',
    classification:
      'Aguda esporádica/estacional o recurrente (p. ej., meningitis de Mollaret por VHS-2).',
    epidemiology:
      'Más frecuente que la meningitis bacteriana; predomina en niños y adultos jóvenes, con picos en verano y otoño en climas templados.',
    etiology:
      'Enterovirus no polio (~85 %), seguidos por virus herpes simple tipo 2 (VHS-2), virus varicela-zóster, arbovirus y VIH en primoinfección.',
    riskFactors: [
      'Exposición comunitaria o escolar (enterovirus)',
      'Inmunodeficiencia humoral (agammaglobulinemia)',
      'Falta de vacunación (parotiditis/sarampión) y exposición a vectores',
    ],
    pathophysiology:
      'Replicación viral inicial en mucosas con viremia secundaria e invasión de plexos coroideos/meninges; produce inflamación linfocítica leve sin exudado purulento ni necrosis parenquimatosa.',
    affectedAnatomy: [
      'Leptomeninges',
      'Espacio subaracnoideo',
      'Plexos coroideos',
    ],
    atlasQuery: 'Choroid plexus',
    manifestations: [
      'Cefalea aguda, fiebre moderada y fotofobia',
      'Rigidez de nuca leve, náuseas y malestar general',
      'Nivel de conciencia preservado (a diferencia de la encefalitis)',
      'Faringitis, diarrea o exantema leve según el virus',
    ],
    diagnostics:
      'Punción lumbar que muestra pleocitosis de predominio linfocítico leve-moderada, glucosa normal y proteínas normales o levemente elevadas; PCR múltiple en LCR para confirmar el agente viral y descartar causa bacteriana.',
    differentials: [
      'Meningitis bacteriana aguda o parcialmente tratada',
      'Encefalitis viral (si aparece confusión o focalidad)',
      'Meningitis tuberculosa o criptocócica',
      'Meningitis aséptica inducida por fármacos (AINE, trimetoprim)',
    ],
    managementPrinciples:
      'Tratamiento sintomático y de soporte (hidratación, analgesia y reposo) una vez excluida meningitis bacteriana. En casos graves o neonatales se inicia cobertura empírica hasta resultados de cultivo/PCR; antivirales específicos se valoran en VHS-2 grave o inmunodeprimidos.',
    complications: [
      'Cefalea y fatiga posviral transitorias',
      'Rara evolución a meningoencefalitis (más frecuente en neonatos o inmunocomprometidos)',
    ],
    prognosis:
      'Excelente en huéspedes inmunocompetentes, con resolución espontánea habitual en 7 a 14 días sin secuelas.',
    academicCase:
      'Joven de 23 años con fiebre de 38,3 °C, cefalea intensa, fotofobia y leve rigidez nucal, completamente orientado y sin signos focales. El LCR revela 140 linfocitos/μL, glucosa normal y PCR positiva para enterovirus.',
    evidence: 'consolidada',
    refIds: ['nbk-459360', 'nbk-470162', 'openstax-13-3'],
    reviewedAt: '2026-12-18',
    relatedModules: ['csf', 'neuropathology'],
  },
  {
    id: 'encefalitis-herpetica',
    name: 'Encefalitis herpética',
    category: 'Infecciones',
    definition:
      'Inflamación aguda y necrotizante-hemorrágica del parénquima cerebral causada por el virus del herpes simple, con marcada predilección por los lóbulos temporales mediales y frontales inferiores.',
    classification:
      'Encefalitis del adulto/niño (VHS-1 en >90 %) y encefalitis neonatal (VHS-2 predominante, afectación más difusa).',
    epidemiology:
      'Causa identificable más frecuente de encefalitis viral esporádica fatal; incidencia de 2–4 casos por millón/año, distribución bimodal (<20 y >50 años).',
    etiology:
      'Reactivación de VHS-1 latente en el ganglio trigeminal u olfatorio, o infección primaria.',
    riskFactors: [
      'Edades extremas (neonatos y adultos mayores)',
      'Inmunosupresión o defectos innatos de la vía TLR3/interferón',
      'Transmisión perinatal materna (VHS-2)',
    ],
    pathophysiology:
      'Diseminación retrógrada axonal hacia el sistema límbico, causando citólisis neuronal directa, necrosis hemorrágica asimétrica, edema y respuesta inflamatoria intensa en hipocampo, amígdala, ínsula y corteza orbitofrontal.',
    affectedAnatomy: [
      'Lóbulo temporal medial (hipocampo y amígdala)',
      'Corteza insular y cíngulo',
      'Lóbulo frontal inferior (orbitofrontal)',
    ],
    atlasQuery: 'Temporal pole',
    manifestations: [
      'Fiebre, cefalea y alteración aguda/subaguda de la conciencia o conducta',
      'Afasia, amnesia aguda, alucinaciones olfatorias o cambios de personalidad',
      'Crisis epilépticas focales o tónico-clónicas bilaterales (ILAE 2025)',
      'Déficits focales como hemiparesia o cuadrantanopsia superior',
    ],
    diagnostics:
      'PCR para ADN de VHS en LCR (estándar de referencia; si es negativa muy temprano con alta sospecha, repetir). LCR con pleocitosis linfocítica, proteínas elevadas y a veces hematíes. RM (hiperintensidad asimétrica en FLAIR/DWI temporomedial e insular) y EEG (descargas periódicas lateralizadas temporales).',
    differentials: [
      'Encefalitis autoinmune (anti-NMDA, anti-LGI1)',
      'Meningitis bacteriana o absceso temporal',
      'Otras encefalitis virales (arbovirus, VVZ)',
      'Tumor glial o estado epiléptico no convulsivo',
    ],
    managementPrinciples:
      'Emergencia neurológica: iniciar antiviral intravenoso (aciclovir) de manera empírica e inmediata ante la sospecha clínica, sin esperar PCR ni RM. Añadir soporte en UCI, control de crisis y del edema cerebral.',
    complications: [
      'Edema temporal con herniación uncal',
      'Epilepsia refractaria, amnesia severa y afasia residual',
      'Encefalitis autoinmune anti-NMDA post-herpética secundaria',
    ],
    prognosis:
      'Sin tratamiento la mortalidad supera el 70 %; con aciclovir precoz desciende a ~15–20 %, aunque muchos supervivientes presentan secuelas neurocognitivas.',
    academicCase:
      'Paciente de 49 años con tres días de fiebre, conducta extraña, dificultad para encontrar palabras y una crisis focal en brazo derecho. La RM en FLAIR evidencia hiperintensidad asimétrica en lóbulo temporal medial e ínsula izquierdos.',
    evidence: 'consolidada',
    refIds: ['nbk-470162', 'nbk-563295', 'ilae-2025'],
    reviewedAt: '2026-12-18',
    relatedModules: ['memory', 'neuroradiology', 'eeg-master', 'neuropathology'],
  },
  {
    id: 'absceso-cerebral',
    name: 'Absceso cerebral',
    category: 'Infecciones',
    definition:
      'Colección supurativa focal y encapsulada dentro del parénquima cerebral, originada por invasión bacteriana, fúngica o parasitaria que actúa como lesión ocupante de espacio.',
    classification:
      'Según vía de entrada (contigüidad, hematógena o postraumática/posquirúrgica) y estadio evolutivo (cerebritis temprana/tardía y cápsula temprana/tardía).',
    epidemiology:
      'Incidencia aproximada de 0,4–0,9 por 100 000 habitantes/año en países desarrollados; mayor en pacientes inmunocomprometidos.',
    etiology:
      'Frecuentemente polimicrobiano: estreptococos (sinusitis/otitis/dental), anaerobios (Bacteroides), Staphylococcus aureus (trauma/endocarditis) y Nocardia, Toxoplasma o Aspergillus en inmunosupresión.',
    riskFactors: [
      'Infecciones parameníngeas (otitis, mastoiditis, sinusitis, absceso dental)',
      'Endocarditis infecciosa y cardiopatía congénita cianótica',
      'Inmunosupresión (VIH avanzado, trasplante) y neurocirugía/trauma penetrante',
    ],
    pathophysiology:
      'Progresa desde un foco inflamatorio mal definido (cerebritis) con necrosis central hacia la formación de una cápsula de colágeno más delgada en su cara ventricular, rodeada de edema vasogénico marcado.',
    affectedAnatomy: [
      'Lóbulo temporal o cerebelo (origen otógeno)',
      'Lóbulo frontal (origen sinusal)',
      'Unión corticosubcortical (origen hematógeno, a menudo múltiple)',
    ],
    atlasQuery: 'Superior temporal gyrus',
    manifestations: [
      'Cefalea focal progresiva (síntoma más frecuente)',
      'Déficits neurológicos focales según localización',
      'Fiebre (ausente en hasta el 50 % de los casos)',
      'Crisis epilépticas y signos de hipertensión intracraneal',
    ],
    diagnostics:
      'RM cerebral con contraste y difusión: lesión con realce en anillo fino y restricción central marcada en DWI (pus viscoso). La punción lumbar suele estar CONTRAINDICADA por alto riesgo de herniación.',
    differentials: [
      'Glioblastoma necrótico (sin restricción central uniforme en DWI)',
      'Metástasis cerebral quística',
      'Toxoplasmosis cerebral y neurocisticercosis',
      'Lesión desmielinizante pseudotumoral',
    ],
    managementPrinciples:
      'Manejo conjunto neuroquirúrgico e infectológico: aspiración estereotáctica para diagnóstico microbiológico y descompresión cuando esté indicada, junto con antimicrobianos intravenosos prolongados y dirigidos. Corticoides solo ante edema grave con efecto de masa.',
    complications: [
      'Rotura intraventricular (ventriculitis de altísima mortalidad)',
      'Herniación cerebral',
      'Epilepsia crónica y déficits neurológicos residuales',
    ],
    prognosis:
      'La mortalidad actual ronda el 10–15 % con drenaje guiado y antibioterapia dirigida; empeora en coma inicial o rotura ventricular.',
    academicCase:
      'Varón de 46 años con sinusitis crónica que presenta cefalea frontal creciente, febrícula y debilidad progresiva en brazo izquierdo. La RM muestra masa frontal derecha con realce en anillo, edema circundante y restricción brillante central en DWI.',
    evidence: 'consolidada',
    refIds: ['nbk-459360', 'openstax-13-2', 'nbk-513298'],
    reviewedAt: '2026-12-18',
    relatedModules: ['neuroradiology', 'neuro-clinic', 'neuropathology'],
  },
  {
    id: 'neurocisticercosis',
    name: 'Neurocisticercosis',
    category: 'Infecciones',
    definition:
      'Infección parasitaria del SNC causada por la forma larvaria (cisticerco) de la tenia porcina Taenia solium, tras la ingestión de huevos por vía fecal-oral.',
    classification:
      'Parenquimatosa (la más frecuente; estadios vesicular, coloidal, granular-nodular y calcificado) y extraparenquimatosa (subaracnoidea/racemosa, intraventricular o espinal).',
    epidemiology:
      'Helmintiasis más común del SNC y principal causa prevenible de epilepsia adquirida en América Latina (incluida la región andina), África subsahariana y sur de Asia.',
    etiology:
      'Ingestión de huevos de Taenia solium en agua o alimentos contaminados con heces de un portador humano de teniasis (no por comer carne con cisticercos, que causa teniasis intestinal).',
    riskFactors: [
      'Residencia o viaje a zonas endémicas con saneamiento deficiente',
      'Convivencia con portador de teniasis por T. solium',
      'Higiene deficiente de manos y alimentos',
    ],
    pathophysiology:
      'Las larvas viables (vesiculares) evaden la respuesta inmune; cuando degeneran (estadio coloidal), liberan antígenos que desencadenan inflamación perilesional, edema y crisis epilépticas. Las formas extraparenquimatosas obstruyen el flujo de LCR.',
    affectedAnatomy: [
      'Unión corticosubcortical parenquimatosa',
      'Espacio subaracnoideo basal (forma racemosa)',
      'Sistema ventricular (especialmente cuarto ventrículo)',
    ],
    atlasQuery: 'Fourth ventricle',
    manifestations: [
      'Crisis epilépticas focales o bilaterales (manifestación más común)',
      'Cefalea crónica o hipertensión intracraneal',
      'Hidrocefalia obstructiva aguda (en quistes intraventriculares)',
      'Meningitis crónica, aracnoiditis o ictus (en formas subaracnoideas)',
    ],
    diagnostics:
      'Criterios de Del Brutto integrando neuroimagen (RM para quistes viables con escólex y formas ventriculares; TC superior para calcificaciones) y serología (EITB/Western blot).',
    differentials: [
      'Tuberculoma cerebral',
      'Metástasis cerebrales y absceso',
      'Toxoplasmosis cerebral',
      'Quiste hidatídico',
    ],
    managementPrinciples:
      'Individualizado según localización, número y viabilidad: fármacos anticrisis cuando hay epilepsia; terapia antiparasitaria (albendazol/praziquantel) solo para quistes viables/en degeneración, siempre evaluando corticoides adyuvantes para modular la inflamación y descartando encefalitis cisticercosa o lesión ocular. La forma ventricular puede requerir neuroendoscopia.',
    complications: [
      'Epilepsia crónica asociada a lesiones calcificadas',
      'Hidrocefalia aguda y síndrome de Bruns',
      'Aracnoiditis basal y vasculitis isquémica',
    ],
    prognosis:
      'Favorable en formas parenquimatosas con pocas lesiones; la neurocisticercosis subaracnoidea e intraventricular conlleva mayor morbilidad.',
    academicCase:
      'Adulto de 34 años procedente de zona rural andina que acude tras su primera crisis focal con evolución tónico-clónica bilateral. La RM demuestra una lesión quística parietal izquierda con escólex mural excéntrico y leve edema, junto a un nódulo calcificado frontal.',
    evidence: 'consolidada',
    refIds: ['nbk-430765', 'ilae-2025', 'nbk-560875'],
    reviewedAt: '2026-12-18',
    relatedModules: ['neuroradiology', 'eeg-master', 'csf', 'neuropathology'],
  },
  {
    id: 'meningitis-tuberculosa',
    name: 'Meningitis tuberculosa',
    category: 'Infecciones',
    definition:
      'Forma más grave de tuberculosis extrapulmonar, caracterizada por una meningitis granulomatosa subaguda con exudado espeso predominante en las cisternas basales del encéfalo.',
    classification:
      'Estadificación de gravedad del British Medical Research Council (estadio I: alerta sin focalidad; estadio II: letargo o parálisis craneales; estadio III: coma o déficit motor severo).',
    epidemiology:
      'Aproximadamente 1–2 % de los casos de tuberculosis; elevada carga en niños pequeños y personas con VIH en áreas endémicas.',
    etiology:
      'Mycobacterium tuberculosis; suele originarse por rotura de un foco granulomatoso subpial o subependimario (foco de Rich) hacia el espacio subaracnoideo.',
    riskFactors: [
      'Infección por VIH y otras inmunodeficiencias',
      'Contacto estrecho con tuberculosis pulmonar activa',
      'Desnutrición, alcoholismo y edad <5 años',
    ],
    pathophysiology:
      'El exudado gelatinoso basal atrapa nervios craneales, obstruye las salidas del cuarto ventrículo y granulaciones aracnoideas (hidrocefalia) e induce endarteritis obliterante de vasos perforantes (infartos en ganglios basales).',
    affectedAnatomy: [
      'Cisternas basales y leptomeninges',
      'Nervios craneales basales (VI, III, IV, VII)',
      'Sistema ventricular y ganglios basales (infartos perforantes)',
    ],
    atlasQuery: 'Abducens nerve',
    manifestations: [
      'Pródromo subagudo de 2–4 semanas: febrícula, astenia, cefalea y pérdida de peso',
      'Rigidez nucal, confusión progresiva y letargo',
      'Parálisis de nervios craneales (diplopía por PC VI más frecuente)',
      'Déficits focales, crisis epilépticas e hipertensión intracraneal',
    ],
    diagnostics:
      'Punción lumbar (pleocitosis linfocítica, proteínas muy elevadas, hipoglucorraquia marcada), prueba molecular rápida (Xpert MTB/RIF Ultra), baciloscopia/cultivo en LCR y ADA adyuvante. RM con contraste: realce meníngeo basal intenso, hidrocefalia e infartos basales.',
    differentials: [
      'Meningitis criptocócica y otras micosis',
      'Neurosífilis y neurosarcoidosis',
      'Meningitis carcinomatosa',
      'Meningitis bacteriana parcialmente tratada',
    ],
    managementPrinciples:
      'Inicio empírico urgente sin esperar cultivo ante sospecha firme: esquema antituberculoso multifármaco prolongado con buena penetración al SNC más corticoide adyuvante (reduce mortalidad), y manejo neuroquirúrgico si desarrolla hidrocefalia obstructiva.',
    complications: [
      'Hidrocefalia comunicante u obstructiva',
      'Infartos isquémicos de ganglios basales y tronco encefálico',
      'Tuberculomas, SIADH/hiponatremia y discapacidad neurológica severa',
    ],
    prognosis:
      'Alta mortalidad (20–50 %, mayor en estadio III y coinfección VIH) y secuelas frecuentes si se retrasa el tratamiento.',
    academicCase:
      'Paciente de 39 años con tres semanas de cefalea creciente, febrícula vespertina, sudoración nocturna y diplopía por parálisis del PC VI izquierdo. El LCR muestra 220 linfocitos/μL, glucosa de 28 mg/dL y proteínas muy altas; la RM exhibe realce leptomeníngeo basal.',
    evidence: 'consolidada',
    refIds: ['nbk-459360', 'nbk-560875', 'nbk-470353'],
    reviewedAt: '2026-12-18',
    relatedModules: ['csf', 'cranial-nerves', 'neuroradiology', 'neuropathology'],
  },
  {
    id: 'neurosifilis',
    name: 'Neurosífilis',
    category: 'Infecciones',
    definition:
      'Invasión del SNC por la espiroqueta Treponema pallidum, que puede ocurrir en cualquier estadio de la sífilis y producir síndromes meníngeos, vasculares o parenquimatosos tardíos.',
    classification:
      'Temprana (asintomática, meningitis sifilítica, sífilis meningovascular) y tardía/terciaria (paresia general progresiva y tabes dorsal); además sífilis ocular y ótica.',
    epidemiology:
      'Resurgimiento global paralelo al incremento de la sífilis; mayor frecuencia en personas con infección por VIH.',
    etiology:
      'Infección por Treponema pallidum transmitida por vía sexual o vertical.',
    riskFactors: [
      'Sífilis no tratada o inadecuadamente tratada',
      'Coinfección por VIH',
      'Prácticas sexuales de riesgo sin protección',
    ],
    pathophysiology:
      'Las espiroquetas atraviesan la barrera hematoencefálica originando inflamación meníngea, endarteritis obliterante (Heubner) con isquemia cerebral, o degeneración crónica tardía de la corteza frontotemporal (paresia general) y de los cordones posteriores/raíces dorsales (tabes dorsal).',
    affectedAnatomy: [
      'Leptomeninges y arterias cerebrales',
      'Corteza cerebral frontotemporal (paresia general)',
      'Cordones posteriores y raíces dorsales medulares (tabes dorsal)',
      'Nervios óptico y vestibulococlear',
    ],
    atlasQuery: 'Midbrain',
    manifestations: [
      'Meningovascular: ictus isquémico subagudo en adultos jóvenes',
      'Paresia general: demencia progresiva, cambios de personalidad, disartria y temblor',
      'Tabes dorsal: ataxia sensitiva, dolores fulgurantes, arreflexia y pérdida propioceptiva',
      'Pupilas de Argyll Robertson (acomodan a la visión cercana, no reaccionan a la luz)',
    ],
    diagnostics:
      'Serología treponémica y no treponémica reactivas más punción lumbar: VDRL en LCR (alta especificidad), pleocitosis linfocítica y proteínas elevadas; FTA-ABS en LCR tiene alta sensibilidad para descartar.',
    differentials: [
      'Meningitis tuberculosa o viral',
      'Degeneración combinada subaguda (déficit de B12)',
      'Demencias neurodegenerativas y trastornos psiquiátricos',
      'Otras causas de ictus juvenil',
    ],
    managementPrinciples:
      'Antibioterapia dirigida de elección (penicilina cristalina intravenosa en pauta supervisada, que atraviesa la barrera hematoencefálica), vigilancia de reacción de Jarisch-Herxheimer, estudio de VIH y seguimiento serológico/LCR.',
    complications: [
      'Demencia irreversible y ceguera o sordera',
      'Ictus recurrentes y artropatía neuropática de Charcot',
    ],
    prognosis:
      'Excelente en formas tempranas; en neurosífilis parenquimatosa tardía el tratamiento detiene la progresión, pero las secuelas establecidas suelen ser parciales o permanentes.',
    academicCase:
      'Varón de 48 años con marcha atáxica que empeora al cerrar los ojos (Romberg positivo), dolores lancinantes en piernas, pérdida vibratoria y pupilas pequeñas que se contraen al converger pero no ante la luz. La serología y el VDRL en LCR son reactivos.',
    evidence: 'consolidada',
    refIds: ['nbk-459360', 'nbk-544267', 'nbk-557444'],
    reviewedAt: '2026-12-18',
    relatedModules: ['spinal-cord', 'csf', 'neuro-exam', 'neuropathology'],
  },
  {
    id: 'leucoencefalopatia-multifocal-progresiva',
    name: 'Leucoencefalopatía multifocal progresiva (LMP)',
    category: 'Infecciones',
    definition:
      'Enfermedad desmielinizante oportunista, subaguda y grave del SNC producida por reactivación del poliomavirus JC en pacientes con inmunosupresión celular severa.',
    classification:
      'LMP clásica y variante inflamatoria asociada a síndrome de reconstitución inmunitaria (LMP-IRIS).',
    epidemiology:
      'Rara en inmunocompetentes; afecta sobre todo a personas con VIH avanzado (CD4 <200/μL), neoplasias hematológicas o receptores de ciertos inmunomoduladores.',
    etiology:
      'Infección lítica por el virus JC (seroprevalencia latente del 50–80 % en adultos sanos) que muta y se reactiva al caer la vigilancia inmune de linfocitos T.',
    riskFactors: [
      'VIH/SIDA sin terapia antirretroviral (CD4 bajos)',
      'Terapia con natalizumab (especialmente en seropositivos anti-JCV >2 años)',
      'Neoplasias hematológicas y trasplante de órganos/médula',
    ],
    pathophysiology:
      'El virus JC infecta y destruye selectivamente los oligodendrocitos maduros, ocasionando placas multifocales confluentes de desmielinización sin inflamación significativa ni efecto de masa (salvo en IRIS).',
    affectedAnatomy: [
      'Sustancia blanca subcortical asimétrica (fibras en U afectadas)',
      'Lóbulos parietooccipitales y frontales',
      'Pedúnculos cerebelosos y tronco encefálico',
    ],
    atlasQuery: 'Corpus callosum',
    manifestations: [
      'Déficits focales progresivos durante semanas (hemiparesia, afasia)',
      'Defectos campimétricos (hemianopsia homónima) y agnosia visual',
      'Ataxia cerebelosa y deterioro cognitivo subagudo',
      'Ausencia típica de fiebre o cefalea intensa',
    ],
    diagnostics:
      'RM cerebral (lesiones asimétricas hiperintensas en T2/FLAIR en sustancia blanca subcortical afectando fibras en U, sin efecto de masa ni realce típico con contraste) y PCR para ADN de virus JC en LCR.',
    differentials: [
      'Brote de esclerosis múltiple (en pacientes tratados con natalizumab)',
      'Encefalopatía asociada a VIH y linfoma primario del SNC',
      'Toxoplasmosis cerebral',
    ],
    managementPrinciples:
      'No existe antiviral específico probado; el pilar es restaurar la inmunidad (iniciar terapia antirretroviral en VIH o suspender/depurar el inmunomodulador causante). Vigilar y tratar el LMP-IRIS si provoca edema inflamatorio.',
    complications: [
      'Síndrome inflamatorio de reconstitución inmunitaria (LMP-IRIS)',
      'Discapacidad neurológica severa, coma y muerte',
    ],
    prognosis:
      'Reservado y frecuentemente fatal sin reconstitución inmune; con restauración temprana de la inmunidad la supervivencia ha mejorado notablemente, a menudo con secuelas.',
    academicCase:
      'Paciente de 42 años con VIH y CD4 de 45/μL que desarrolla torpeza progresiva en brazo derecho, hemianopsia y afasia en seis semanas, sin fiebre. La RM muestra lesiones asimétricas en sustancia blanca parietooccipital izquierda que comprometen fibras en U sin realce.',
    evidence: 'consolidada',
    refIds: ['openstax-12-2', 'nbk-499849', 'nbk-470162'],
    reviewedAt: '2026-12-18',
    relatedModules: ['histology', 'neuroradiology', 'neuropathology'],
  },

  // === TRASTORNOS DEL MOVIMIENTO (6) ===
  {
    id: 'temblor-esencial',
    name: 'Temblor esencial',
    category: 'Trastornos del movimiento',
    definition:
      'Trastorno del movimiento crónico más común, definido por un temblor de acción (postural y cinético) bilateral de extremidades superiores de al menos 3 años de evolución, en ausencia de otros signos neurológicos prominentes.',
    classification:
      'Temblor esencial aislado y temblor esencial plus (con signos neurológicos sutiles adicionales como ligera marcha en tándem alterada).',
    epidemiology:
      'Prevalencia global cercana al 1 % (aumenta a >4–5 % en mayores de 65 años); distribución bimodal con picos en juventud y sexta década.',
    etiology:
      'Fuerte componente hereditario (hasta 50 % con patrón autosómico dominante poligénico/complejo) junto a factores asociados al envejecimiento.',
    riskFactors: [
      'Antecedentes familiares de temblor',
      'Edad avanzada',
      'Ansiedad, cafeína y fatiga (agravantes sintomáticos)',
    ],
    pathophysiology:
      'Oscilación anormal en la red cerebelo-tálamo-cortical (asociada a disfunción sutil de células de Purkinje cerebelosas y vías dentatorrubrotalámicas), independiente del déficit dopaminérgico nigroestriatal.',
    affectedAnatomy: [
      'Corteza cerebelosa (células de Purkinje)',
      'Núcleo dentado y tracto dentatorrubrotalámico',
      'Núcleo ventral intermedio del tálamo (VIM)',
      'Corteza motora',
    ],
    atlasQuery: 'Dentatorubrothalamic tract',
    manifestations: [
      'Temblor postural y cinético bilateral de manos (4–12 Hz) al escribir o sostener una taza',
      'Temblor cefálico (“sí-sí” o “no-no”) y de la voz en muchos pacientes',
      'Atenuación transitoria característica con pequeñas cantidades de alcohol (no es tratamiento)',
      'Ausencia de bradicinesia, rigidez e inestabilidad postural',
    ],
    diagnostics:
      'Clínico tras descartar temblor fisiológico exagerado (hipertiroidismo, fármacos como beta-agonistas, litio o valproato), enfermedad de Parkinson y enfermedad de Wilson en jóvenes.',
    differentials: [
      'Enfermedad de Parkinson (temblor de reposo asimétrico con bradicinesia)',
      'Temblor fisiológico acentuado (hipertiroidismo, cafeína, abstinencia)',
      'Temblor cerebeloso intencional grueso y temblor distónico',
    ],
    managementPrinciples:
      'Si es leve, basta tranquilizar y usar adaptaciones ergonómicas. Cuando interfiere con la vida diaria, las opciones farmacológicas de primera línea son propranolol o primidona (individualizadas según comorbilidades como asma o bradicardia). En casos graves refractarios, estimulación cerebral profunda o ultrasonido focalizado en el núcleo VIM.',
    complications: [
      'Dificultad para escribir, comer y vestirse',
      'Aislamiento social y ansiedad',
      'Riesgo de uso inapropiado de alcohol para automedicación',
    ],
    prognosis:
      'No acorta la esperanza de vida, pero suele progresar lentamente en amplitud con la edad.',
    academicCase:
      'Paciente de 55 años con 6 años de temblor bilateral en ambas manos al servir café o firmar, similar al de su padre; mejora en reposo completo y carece de rigidez o bradicinesia. TSH normal.',
    evidence: 'consolidada',
    refIds: ['nbk-470193', 'openstax-13-2', 'ninds-brain'],
    reviewedAt: '2026-12-18',
    relatedModules: ['motor', 'deep-anatomy', 'neuropharmacology', 'neuropathology'],
  },
  {
    id: 'distonia-cervical',
    name: 'Distonía cervical',
    category: 'Trastornos del movimiento',
    definition:
      'Distonía focal del adulto más frecuente, caracterizada por contracciones musculares sostenidas o intermitentes e involuntarias del cuello que generan posturas o movimientos cefálicos anómalos.',
    classification:
      'Según dirección de la desviación: tortícolis (rotación), laterocolis (inclinación), anterocolis (flexión) y retrocolis (extensión); idiopática, hereditaria o adquirida.',
    epidemiology:
      'Prevalencia estimada de 5–10 por 100 000; más común en mujeres, con pico de inicio entre los 40 y 50 años.',
    etiology:
      'Mayormente idiopática; puede ser secundaria a fármacos antidopaminérgicos (distonía tardía), traumatismo o variantes genéticas (GNAL, ANO3, TOR1A).',
    riskFactors: [
      'Edad adulta media y sexo femenino',
      'Exposición a antipsicóticos o antieméticos antagonistas D2',
      'Antecedente familiar de distonía',
    ],
    pathophysiology:
      'Trastorno de red que involucra pérdida de inhibición en ganglios basales, cerebelo y circuitos sensoriomotores, junto con plasticidad sináptica maladaptativa e integración sensitiva alterada.',
    affectedAnatomy: [
      'Ganglios basales y circuitos cerebelo-tálamo-corticales',
      'Corteza sensoriomotora',
      'Músculos esternocleidomastoideo, esplenio de la cabeza y trapecio',
    ],
    atlasQuery: 'Globus pallidus',
    manifestations: [
      'Giro, inclinación o flexión/extensión involuntaria del cuello',
      'Temblor cefálico irregular asociado y dolor cervical intenso',
      '“Gesto antagonista” (truco sensitivo): un toque suave en mentón o mejilla corrige brevemente la postura',
      'Hipertrofia de los músculos cervicales afectados',
    ],
    diagnostics:
      'Clínico tras revisar exposición farmacológica y excluir enfermedad de Wilson (en <50 años), lesiones cervicales ortopédicas o parálisis del PC IV (inclinación compensadora).',
    differentials: [
      'Tortícolis muscular aguda o espondilosis cervical',
      'Distonía tardía por fármacos',
      'Inclinación compensatoria por paresia del nervio troclear (PC IV)',
      'Temblor esencial cefálico aislado',
    ],
    managementPrinciples:
      'Las infiltraciones periódicas y guiadas de toxina botulínica en los músculos hiperactivos constituyen el tratamiento de primera línea, complementadas con fisioterapia cervical especializada. En formas refractarias severas se evalúa estimulación cerebral profunda del globo pálido interno.',
    complications: [
      'Dolor cervical crónico y radiculopatía cervical degenerativa',
      'Ansiedad, depresión y limitación para conducir o trabajar',
    ],
    prognosis:
      'Crónica; suele progresar durante los primeros años y luego estabilizarse, con buen alivio sintomático mediante terapia dirigida.',
    academicCase:
      'Mujer de 47 años con rotación involuntaria y dolorosa de la cabeza hacia la izquierda de un año de evolución, con hipertrofia del esternocleidomastoideo derecho; al rozar suavemente su mentón con un dedo la postura cede momentáneamente.',
    evidence: 'consolidada',
    refIds: ['nbk-470193', 'openstax-13-2', 'nbk-539894'],
    reviewedAt: '2026-12-18',
    relatedModules: ['motor', 'deep-anatomy', 'neuropharmacology', 'neuropathology'],
  },
  {
    id: 'sindrome-tourette',
    name: 'Síndrome de Tourette',
    category: 'Trastornos del movimiento',
    definition:
      'Trastorno del neurodesarrollo caracterizado por la presencia de múltiples tics motores y al menos un tic fónico, iniciados antes de los 18 años y persistentes durante más de un año.',
    classification:
      'Tics simples (parpadeo, encogimiento de hombros, carraspeo) y complejos (gestos elaborados, ecolalia, coprolalia —esta última presente solo en una minoría).',
    epidemiology:
      'Prevalencia estimada de 0,3–0,8 % en niños en edad escolar; tres a cuatro veces más frecuente en varones.',
    etiology:
      'Fuertemente poligénico y hereditario, con influencias ambientales perinatales y neuroevolutivas.',
    riskFactors: [
      'Antecedentes familiares de tics o TOC/TDAH',
      'Sexo masculino',
      'Complicaciones prenatales o bajo peso al nacer',
    ],
    pathophysiology:
      'Desregulación en el desarrollo y la transmisión dopaminérgica/GABAérgica de los circuitos cortico-estriado-tálamo-corticales que filtran programas motores no deseados.',
    affectedAnatomy: [
      'Cuerpo estriado (caudado y putamen)',
      'Corteza prefrontal, área motora suplementaria e ínsula',
      'Tálamo y circuitos frontoestriatales',
    ],
    atlasQuery: 'Caudate nucleus',
    manifestations: [
      'Tics motores recurrentes (parpadeo, muecas, sacudidas cervicales) de inicio hacia los 5–7 años',
      'Tics fónicos (carraspeo, olfateo, gruñidos, palabras)',
      'Impulso premonitorio sensitivo que se alivia brevemente al ejecutar el tic',
      'Frecuente comorbilidad con TDAH y trastorno obsesivo-compulsivo (TOC)',
    ],
    diagnostics:
      'Clínico según criterios DSM-5-TR (múltiples tics motores + ≥1 fónico, >1 año, inicio <18 años, excluyendo fármacos o enfermedad de Huntington/Wilson).',
    differentials: [
      'Trastorno de tics provisional (<1 año)',
      'Compulsiones del TOC y estereotipias motoras',
      'Corea, mioclonías o crisis epilépticas focales',
      'Movimientos funcionales tipo tic',
    ],
    managementPrinciples:
      'Psicoeducación familiar y escolar (a menudo suficiente en casos leves) y terapia conductual integral para tics (CBIT) como primera línea. Los fármacos (agonistas α2 como clonidina/guanfacina o moduladores dopaminérgicos/VMAT2) se reservan para tics incapacitantes, tratando también TDAH o TOC asociados.',
    complications: [
      'Estigma escolar, ansiedad y baja autoestima',
      'Dolor o lesiones por tics motores violentos',
      'Dificultades académicas ligadas a comorbilidades (TDAH/TOC)',
    ],
    prognosis:
      'Favorable: los tics suelen alcanzar su pico entre los 10 y 12 años y disminuyen notablemente o remiten en la mayoría durante la adultez joven.',
    academicCase:
      'Niño de 9 años con 18 meses de parpadeo intenso, sacudidas de hombro y carraspeo repetitivo; describe una “picazón interna” previa y puede contenerlos brevemente en clase. Coexiste inatención escolar.',
    evidence: 'consolidada',
    refIds: ['nbk-539894', 'openstax-13-2', 'ninds-brain'],
    reviewedAt: '2026-12-18',
    relatedModules: ['motor', 'deep-anatomy', 'neurodevelopment', 'neuropathology'],
  },
  {
    id: 'corea-sydenham',
    name: 'Corea de Sydenham',
    category: 'Trastornos del movimiento',
    definition:
      'Trastorno del movimiento hipercinético agudo o subagudo de origen autoinmune postestreptocócico; constituye un criterio mayor de fiebre reumática aguda.',
    classification:
      'Generalizada o hemicorea (~20 %); episodio único o recurrente.',
    epidemiology:
      'Causa adquirida más frecuente de corea en la infancia a nivel mundial; afecta habitualmente entre los 5 y 15 años, con predominio femenino.',
    etiology:
      'Reacción inmunitaria tardía (1–8 meses) tras faringitis por Streptococcus pyogenes beta-hemolítico del grupo A.',
    riskFactors: [
      'Faringitis estreptocócica no tratada',
      'Hacinamiento y acceso limitado a antibióticos',
      'Antecedente personal o familiar de fiebre reumática',
    ],
    pathophysiology:
      'Mimetismo molecular: autoanticuerpos dirigidos contra antígenos estreptocócicos reaccionan de forma cruzada con neuronas de los ganglios basales (especialmente estriado y receptores dopaminérgicos), alterando la inhibición motora.',
    affectedAnatomy: [
      'Núcleo caudado y putamen',
      'Circuitos frontoestriatales',
    ],
    atlasQuery: 'Putamen',
    manifestations: [
      'Movimientos coreicos involuntarios, irregulares y arrítmicos (desaparecen durante el sueño)',
      'Hipotonía, impersistencia motora (“signo de la ordeñadora” y lengua en serpiente)',
      'Labilidad emocional, irritabilidad y síntomas obsesivo-compulsivos',
      'Deterioro de la escritura y disartria',
    ],
    diagnostics:
      'Clínico (criterios de Jones), búsqueda de evidencia de infección estreptocócica (ASLO, anti-DNasa B; pueden haberse normalizado por la latencia) y ecocardiograma obligatorio para descartar carditis reumática.',
    differentials: [
      'Lupus eritematoso sistémico y síndrome antifosfolípido',
      'Enfermedad de Wilson y hipertiroidismo',
      'Corea inducida por fármacos o encefalitis autoinmune',
      'Enfermedad de Huntington juvenil',
    ],
    managementPrinciples:
      'Erradicación estreptocócica y profilaxis antibiótica secundaria prolongada para prevenir recurrencias y cardiopatía reumática. Manejo sintomático de corea severa (anticrisis como ácido valproico/carbamazepina o antidopaminérgicos) e inmunoterapia en casos graves refractarios.',
    complications: [
      'Cardiopatía valvular reumática crónica',
      'Recurrencia de la corea (incluso en embarazos futuros: corea gravídica)',
      'Secuelas conductuales u obsesivas persistentes',
    ],
    prognosis:
      'Habitualmente autolimitada con resolución en semanas a pocos meses; el pronóstico a largo plazo depende de la prevención de daño cardíaco.',
    academicCase:
      'Niña de 10 años con tres semanas de movimientos bruscos e involuntarios en manos y cara, deterioro de la caligrafía, llanto fácil y signo de la ordeñadora. Un ecocardiograma detecta insuficiencia mitral leve y ASLO elevados.',
    evidence: 'consolidada',
    refIds: ['nbk-559166', 'nbk-539894', 'openstax-13-2'],
    reviewedAt: '2026-12-18',
    relatedModules: ['motor', 'deep-anatomy', 'neuropathology'],
  },
  {
    id: 'ataxia-friedreich',
    name: 'Ataxia de Friedreich',
    category: 'Trastornos del movimiento',
    definition:
      'Ataxia hereditaria autosómica recesiva más frecuente, caracterizada por degeneración progresiva de vías espinocerebelosas, cordones posteriores, tractos corticoespinales y ganglios sensitivos, junto con afectación cardíaca.',
    classification:
      'Clásica (inicio antes de los 25 años, habitualmente en la adolescencia) y de inicio tardío (>25 años, curso más leve).',
    epidemiology:
      'Prevalencia aproximada de 1–2 por 50 000 en poblaciones de ascendencia europea.',
    etiology:
      'Expansión bialélica del trinucleótido GAA en el intrón 1 del gen FXN (cromosoma 9q21), que codifica la proteína mitocondrial frataxina.',
    riskFactors: [
      'Ambos progenitores portadores de la expansión GAA en FXN',
      'Consanguinidad parental',
    ],
    pathophysiology:
      'La deficiencia de frataxina altera el ensamblaje de complejos hierro-azufre mitocondriales, causando sobrecarga de hierro intramitocondrial, déficit de ATP y daño oxidativo en neuronas de gran calibre, cardiomiocitos y células beta pancreáticas.',
    affectedAnatomy: [
      'Cordones posteriores y tractos espinocerebelosos medulares',
      'Ganglios de la raíz dorsal y tractos corticoespinales',
      'Núcleo dentado del cerebelo',
      'Miocardio y páncreas endocrino',
    ],
    atlasQuery: 'Cerebellum',
    manifestations: [
      'Ataxia progresiva de la marcha y extremidades (mixta cerebelosa y sensitiva)',
      'Arreflexia en miembros inferiores con signo de Babinski (combinación clásica)',
      'Disartria, pérdida vibratoria/propioceptiva y escoliosis',
      'Pie cavo, miocardiopatía hipertrófica y mayor riesgo de diabetes mellitus',
    ],
    diagnostics:
      'Prueba genética molecular de FXN, estudios de conducción (neuropatía sensitiva axonal), RM medular (atrofia medular cervical con atrofia cerebelosa tardía), ECG/ecocardiograma y glucemia.',
    differentials: [
      'Ataxia por déficit de vitamina E (fenocopia tratable)',
      'Ataxias espinocerebelosas (autosómicas dominantes)',
      'Degeneración combinada subaguda (déficit de B12)',
      'Enfermedad de Charcot-Marie-Tooth y ataxia-telangiectasia',
    ],
    managementPrinciples:
      'Seguimiento multidisciplinario (neurología, cardiología, endocrinología, ortopedia y rehabilitación). Se dispone de terapias modificadoras dirigidas al estrés oxidativo (p. ej., omaveloxolona en pacientes elegibles) bajo evaluación especializada.',
    complications: [
      'Miocardiopatía hipertrófica, insuficiencia cardíaca y arritmias (principal causa de muerte)',
      'Escoliosis severa y pérdida de deambulación',
      'Diabetes mellitus y disfagia',
    ],
    prognosis:
      'Pérdida de la marcha independiente hacia 10–15 años tras el inicio; la vigilancia cardíaca y las nuevas terapias buscan prolongar supervivencia y función.',
    academicCase:
      'Adolescente de 15 años con inestabilidad progresiva de la marcha, disartria, escoliosis, pie cavo, ausencia de reflejos rotulianos/aquíleos y respuestas plantares extensoras bilaterales. El ecocardiograma muestra hipertrofia ventricular izquierda.',
    evidence: 'consolidada',
    refIds: ['nbk-544267', 'nbk-542220', 'openstax-13-2'],
    reviewedAt: '2026-12-18',
    relatedModules: ['spinal-cord', 'motor', 'sensory', 'neuropathology'],
  },
  {
    id: 'ataxia-espinocerebelosa',
    name: 'Ataxia espinocerebelosa (SCA)',
    category: 'Trastornos del movimiento',
    definition:
      'Grupo amplio de enfermedades neurodegenerativas progresivas de herencia autosómica dominante caracterizadas por ataxia cerebelosa crónica asociada de forma variable a signos troncoencefálicos, piramidales, extrapiramidales o neuropatía.',
    classification:
      'Más de 45 subtipos genéticos (SCA1–SCA49); las más frecuentes son SCA3 (enfermedad de Machado-Joseph), SCA1, SCA2, SCA6 y SCA7.',
    epidemiology:
      'Prevalencia conjunta estimada de 1–5 por 100 000 habitantes, con marcada variabilidad geográfica (p. ej., SCA2 en Cuba, SCA3 en Portugal/Brasil).',
    etiology:
      'Los subtipos más comunes se deben a expansiones de trinucleótidos CAG que generan proteínas con poliglutamina tóxica (ATXN1, ATXN2, ATXN3, CACNA1A, ATXN7).',
    riskFactors: [
      'Progenitor afectado (50 % de riesgo de herencia)',
      'Mayor longitud de repeticiones CAG (anticipación genética)',
    ],
    pathophysiology:
      'Agregación intraneuronal de proteínas mutadas con degeneración progresiva de neuronas de Purkinje cerebelosas, núcleos pontinos, oliva inferior y tractos espinales o retinianos según el gen.',
    affectedAnatomy: [
      'Hemisferios y vermis cerebelosos',
      'Puente y pedúnculos cerebelosos medios',
      'Médula espinal y ganglios basales (variable según subtipo)',
      'Retina (específicamente en SCA7)',
    ],
    atlasQuery: 'Middle cerebellar peduncle',
    manifestations: [
      'Ataxia progresiva de la marcha, dismetría y disdiadococinesia',
      'Disartria escandida y disfagia',
      'Nistagmo, sacadas lentas (SCA2) u oftalmoparesia',
      'Retinopatía pigmentaria (SCA7), neuropatía o parkinsonismo/distonía (SCA3)',
    ],
    diagnostics:
      'Historia familiar compatible, exclusión de causas adquiridas tratables (alcohol, B12, vitamina E, hipotiroidismo, autoinmune/celiaca), RM cerebral (atrofia cerebelosa u olivopontocerebelosa) y paneles genéticos moleculares.',
    differentials: [
      'Atrofia multisistémica tipo cerebeloso (AMS-C)',
      'Ataxia alcohólica o paraneoplásica',
      'Ataxia de Friedreich (recesiva)',
      'Esclerosis múltiple y déficit de vitamina E',
    ],
    managementPrinciples:
      'Fisioterapia de equilibrio y coordinación, terapia del lenguaje/deglución, prevención de caídas, asesoramiento genético y manejo sintomático de espasticidad, temblor o neuropatía. Múltiples terapias dirigidas están en investigación.',
    complications: [
      'Pérdida progresiva de la marcha y fracturas por caídas',
      'Neumonía por aspiración secundaria a disfagia',
      'Ceguera (SCA7) e inmovilidad',
    ],
    prognosis:
      'Progresión lenta durante 10–30 años según subtipo y tamaño de la expansión; SCA6 tiene evolución más benigna y supervivencia casi normal.',
    academicCase:
      'Adulto de 40 años con 5 años de marcha inestable con base ampliada, habla escandida, dismetría y sacadas oculares muy lentas; su madre y abuelo tuvieron cuadro similar a mayor edad. La RM muestra atrofia pontocerebelosa.',
    evidence: 'consolidada',
    refIds: ['openstax-13-2', 'nbk-544267', 'ninds-brain'],
    reviewedAt: '2026-12-18',
    relatedModules: ['motor', 'deep-anatomy', 'neuropathology'],
  },

  // === TUMORES (7) ===
  {
    id: 'glioblastoma',
    name: 'Glioblastoma',
    category: 'Tumores',
    definition:
      'Neoplasia glial astrocítica difusa más frecuente y agresiva del adulto (grado 4 de la OMS), definida molecularmente en la clasificación vigente por ser IDH-nativo (IDH-wildtype).',
    classification:
      'Glioblastoma IDH-wildtype grado 4 OMS; la metilación del promotor de MGMT predice mejor respuesta a quimioterapia alquilante.',
    epidemiology:
      'Incidencia de 3–4 por 100 000 habitantes/año; supone ~50 % de los tumores cerebrales primarios malignos, con pico entre 55 y 75 años.',
    etiology:
      'Mayormente esporádico; la única exposición ambiental firmemente establecida es la radiación ionizante previa. Raros síndromes hereditarios (Li-Fraumeni, Lynch).',
    riskFactors: [
      'Edad avanzada y sexo masculino',
      'Radioterapia craneal previa',
      'Síndromes de predisposición tumoral (infrecuentes)',
    ],
    pathophysiology:
      'Crecimiento infiltrativo rápido con necrosis central rodeada de células en empalizada, intensa proliferación microvascular aberrante y alteraciones en TERT, EGFR y ganancia +7/pérdida -10; cruza el cuerpo calloso con facilidad.',
    affectedAnatomy: [
      'Sustancia blanca hemisférica (lóbulos frontal y temporal)',
      'Cuerpo calloso (“glioma en mariposa”)',
      'Parénquima circundante (infiltración microscópica más allá del realce)',
    ],
    atlasQuery: 'Corpus callosum',
    manifestations: [
      'Cefalea progresiva (peor por la mañana) por hipertensión intracraneal',
      'Déficits neurológicos focales subagudos (hemiparesia, afasia, cambios de conducta)',
      'Crisis epilépticas de nueva aparición en el adulto',
      'Náuseas, vómitos y somnolencia',
    ],
    diagnostics:
      'RM con contraste: masa infiltrativa heterogénea con realce irregular en anillo, necrosis central y edema vasogénico extenso. Diagnóstico definitivo mediante biopsia/resección con histopatología y perfil molecular integrado (IDH, MGMT, TERT, EGFR).',
    differentials: [
      'Metástasis cerebral única o múltiple',
      'Absceso cerebral (restricción central homogénea en DWI)',
      'Linfoma primario del SNC',
      'Lesión desmielinizante pseudotumoral',
    ],
    managementPrinciples:
      'Comité neurooncológico: resección quirúrgica máxima segura (preservando áreas elocuentes), seguida de radioterapia y quimioterapia concomitante/adyuvante (protocolo Stupp con temozolomida) y campos de tratamiento tumoral si proceden. Corticoides para edema sintomático y cuidados paliativos tempranos.',
    complications: [
      'Edema cerebral refractario y herniación',
      'Hemorragia intratumoral y tromboembolismo venoso',
      'Epilepsia farmacorresistente y recurrencia local casi universal',
    ],
    prognosis:
      'Muy reservado: mediana de supervivencia global de 14–16 meses con tratamiento estándar completo; mejor con resección extensa y promotor MGMT metilado.',
    academicCase:
      'Varón de 63 años con seis semanas de cefalea matutina, apatía y paresia progresiva izquierda. La RM evidencia masa frontal derecha que cruza la rodilla del cuerpo calloso con realce grueso en anillo, centro necrótico y marcado edema.',
    evidence: 'consolidada',
    refIds: ['openstax-12-2', 'nbk-537247', 'ninds-brain'],
    reviewedAt: '2026-12-18',
    relatedModules: ['neuroradiology', 'histology', 'lesion-lab', 'neuropathology'],
  },
  {
    id: 'meningioma',
    name: 'Meningioma',
    category: 'Tumores',
    definition:
      'Tumor extraaxial de crecimiento habitualmente lento originado en las células aracnoideas (meningoteliales) de las meninges, que comprime el encéfalo desde el exterior sin invadirlo inicialmente.',
    classification:
      'Grado 1 OMS (benigno, ~80 %), grado 2 (atípico, ~15–20 %) y grado 3 (anaplásico/maligno, 1–2 %).',
    epidemiology:
      'Tumor intracraneal primario más frecuente en adultos (~35–40 %); predomina en mujeres (2–3:1) y aumenta con la edad.',
    etiology:
      'Mayormente esporádico (frecuentes mutaciones en NF2 o TRAF7/KLF4); asociado a radiación ionizante previa y neurofibromatosis tipo 2 (meningiomas múltiples).',
    riskFactors: [
      'Radioterapia craneal previa',
      'Neurofibromatosis tipo 2 (NF2)',
      'Edad avanzada y sexo femenino',
      'Exposición prolongada a altas concentraciones de ciertos progestágenos',
    ],
    pathophysiology:
      'Proliferación celular meningotelial (histológicamente en remolinos y cuerpos de psamoma) anclada a la duramadre, que ejerce efecto de masa gradual y a veces hiperostosis del hueso adyacente.',
    affectedAnatomy: [
      'Convexidad cerebral y región parasagital (hoz del cerebro)',
      'Ala del esfenoides y surco olfatorio',
      'Tienda del cerebelo y ángulo pontocerebeloso',
    ],
    atlasQuery: 'Falx cerebri',
    manifestations: [
      'Asintomático en muchos casos (hallazgo incidental)',
      'Cefalea lenta, crisis epilépticas focales o cambios de personalidad',
      'Paraparesia progresiva (meningioma parasagital)',
      'Anosmia y compresión visual (surco olfatorio / tuberculum sellae)',
    ],
    diagnostics:
      'RM con contraste: masa extraaxial bien delimitada, base dural amplia, realce intenso y homogéneo y característico signo de la “cola dural”; calcificaciones visibles en TC.',
    differentials: [
      'Metástasis dural y hemangiopericitoma (tumor fibroso solitario)',
      'Schwannoma vestibular (si está en ángulo pontocerebeloso)',
      'Adenoma hipofisario y neurosarcoidosis dural',
    ],
    managementPrinciples:
      'Observación seriada con RM en tumores pequeños y asintomáticos. Resección quirúrgica completa (curativa en la mayoría de grado 1) cuando son sintomáticos o crecen; radiocirugía estereotáctica o radioterapia en lesiones inoperables, residuales o grados 2–3.',
    complications: [
      'Invasión de senos venosos durales o arterias de la base',
      'Edema cerebral y crisis epilépticas',
      'Recurrencia local (mayor en resección incompleta o grados 2–3)',
    ],
    prognosis:
      'Excelente en meningiomas grado 1 con resección completa; los grados 2 y 3 tienen mayor riesgo de recidiva.',
    academicCase:
      'Mujer de 59 años con crisis focales en pierna derecha y leve debilidad crural progresiva. La RM muestra masa extraaxial parasagital izquierda bien circunscrita con realce homogéneo intenso y cola dural sobre la hoz del cerebro.',
    evidence: 'consolidada',
    refIds: ['openstax-13-3', 'nbk-537247', 'ninds-brain'],
    reviewedAt: '2026-12-18',
    relatedModules: ['neuroradiology', 'lesion-lab', 'neuropathology'],
  },
  {
    id: 'schwannoma-vestibular',
    name: 'Schwannoma vestibular',
    category: 'Tumores',
    definition:
      'Neoplasia benigna, encapsulada y de crecimiento lento derivada de las células de Schwann de la rama vestibular del nervio vestibulococlear (PC VIII), situada en el conducto auditivo interno y ángulo pontocerebeloso.',
    classification:
      'Esporádico unilateral (~95 %) o bilateral (criterio característico de schwannomatosis relacionada con NF2 / neurofibromatosis tipo 2).',
    epidemiology:
      'Incidencia de 1–2 por 100 000 habitantes/año; constituye ~80–90 % de los tumores del ángulo pontocerebeloso, típico entre 40 y 60 años.',
    etiology:
      'Inactivación del gen supresor tumoral NF2 (proteína merlina) en el cromosoma 22q12.',
    riskFactors: [
      'Neurofibromatosis tipo 2 (casos bilaterales)',
      'Exposición previa a radiación ionizante de cabeza y cuello',
    ],
    pathophysiology:
      'Proliferación benigna de células de Schwann (áreas celulares Antoni A con cuerpos de Verocay y áreas laxas Antoni B) que expande el conducto auditivo interno y comprime progresivamente los nervios VIII, V y VII, el cerebelo y el cuarto ventrículo.',
    affectedAnatomy: [
      'Nervio vestibulococlear (PC VIII) y conducto auditivo interno',
      'Ángulo pontocerebeloso',
      'Nervios trigémino (PC V) y facial (PC VII) en tumores grandes',
      'Puente y hemisferio cerebeloso',
    ],
    atlasQuery: 'Vestibular nerve',
    manifestations: [
      'Hipoacusia neurosensorial unilateral progresiva (síntoma más frecuente)',
      'Acúfenos (tinnitus) unilaterales y desequilibrio',
      'Hipoestesia facial y pérdida del reflejo corneal (compresión del PC V)',
      'Debilidad facial tardía, ataxia e hidrocefalia en lesiones grandes',
    ],
    diagnostics:
      'Audiometría tonal/verbal (pérdida asimétrica con pobre discriminación) y RM con gadolinio de conductos auditivos internos (masa en forma de “cono de helado” con realce intenso).',
    differentials: [
      'Meningioma del ángulo pontocerebeloso',
      'Quiste epidermoide',
      'Enfermedad de Ménière y neuronitis vestibular',
      'Schwannoma facial o del trigémino',
    ],
    managementPrinciples:
      'Tres opciones individualizadas según tamaño, edad, crecimiento y audición: vigilancia seriada con RM (“esperar y observar”) en tumores pequeños estables, radiocirugía estereotáctica o microcirugía con monitorización intraoperatoria del nervio facial.',
    complications: [
      'Pérdida auditiva profunda ipsilateral',
      'Parálisis facial posoperatoria o compresiva',
      'Compresión troncoencefálica e hidrocefalia obstructiva',
    ],
    prognosis:
      'Excelente supervivencia por su naturaleza benigna; la preservación auditiva y del nervio facial es el objetivo principal.',
    academicCase:
      'Paciente de 51 años con dos años de dificultad progresiva para escuchar el teléfono por el oído derecho, zumbido constante e inestabilidad leve al caminar. La RM con contraste revela lesión captante que emerge del conducto auditivo interno derecho.',
    evidence: 'consolidada',
    refIds: ['nbk-470353', 'nbk-585066', 'openstax-12-2'],
    reviewedAt: '2026-12-18',
    relatedModules: ['cranial-nerves', 'sensory', 'neuroradiology', 'neuropathology'],
  },
  {
    id: 'adenoma-hipofisario',
    name: 'Adenoma hipofisario',
    category: 'Tumores',
    definition:
      'Tumor neuroendocrino benigno de la adenohipófisis (PitNET en la clasificación OMS actual) que produce síntomas por hipersecreción hormonal, hipopituitarismo o compresión del quiasma óptico.',
    classification:
      'Según tamaño: microadenoma (<10 mm) o macroadenoma (≥10 mm). Según función: secretor (prolactinoma más frecuente, GH, ACTH, TSH) o no funcionante.',
    epidemiology:
      'Representa el 10–15 % de los tumores intracraneales primarios; pico entre 30 y 60 años.',
    etiology:
      'Mayormente esporádico monoclonal; un pequeño porcentaje integra síndromes hereditarios como neoplasia endocrina múltiple tipo 1 (MEN1).',
    riskFactors: [
      'MEN1, complejo de Carney y síndrome de McCune-Albright',
      'Antecedentes familiares de adenomas hipofisarios aislados (AIP)',
    ],
    pathophysiology:
      'La expansión hacia arriba en la silla turca comprime las fibras nasales que decusan en el quiasma óptico; la expansión lateral invade el seno cavernoso (PC III, IV, V1/V2, VI). El exceso hormonal produce síndromes endocrinos específicos.',
    affectedAnatomy: [
      'Adenohipófisis y silla turca',
      'Quiasma óptico (fibras nasales cruzadas)',
      'Senos cavernosos y arterias carótidas internas',
      'Tallo hipofisario',
    ],
    atlasQuery: 'Adenohypophysis',
    manifestations: [
      'Hemianopsia bitemporal (“visión en túnel”) y cefalea por efecto de masa',
      'Prolactinoma: galactorrea, amenorrea, infertilidad e hipogonadismo',
      'Exceso de GH: acromegalia o gigantismo; exceso de ACTH: enfermedad de Cushing',
      'Hipopituitarismo y diplopía si invade seno cavernoso',
    ],
    diagnostics:
      'Panel hormonal hipofisario completo (prolactina, IGF-1, cortisol/ACTH, TSH/T4L, LH/FSH), campimetría visual y RM de silla turca con contraste.',
    differentials: [
      'Craneofaringioma (quístico/calcificado, pico bimodal)',
      'Meningioma del tubérculo selar',
      'Quiste de la bolsa de Rathke y aneurisma carotídeo',
    ],
    managementPrinciples:
      'Enfoque endocrinológico y neuroquirúrgico: los prolactinomas se tratan de primera línea con agonistas dopaminérgicos (cabergolina/bromocriptina). Los demás macroadenomas sintomáticos o con compresión visual suelen requerir resección endoscópica transesfenoidal y eventual reemplazo hormonal.',
    complications: [
      'Apoplejía hipofisaria (hemorragia/infarto agudo con cefalea súbita, ceguera y crisis adrenal)',
      'Pérdida visual permanente y panhipopituitarismo',
      'Fístula de LCR o diabetes insípida posoperatoria',
    ],
    prognosis:
      'Muy favorable en la mayoría; requiere seguimiento endocrinológico y radiológico a largo plazo por riesgo de recidiva.',
    academicCase:
      'Mujer de 34 años con amenorrea secundaria, galactorrea y tropiezos frecuentes con los marcos de las puertas. La campimetría muestra hemianopsia bitemporal y la prolactina sérica está muy elevada; la RM confirma macroadenoma selar.',
    evidence: 'consolidada',
    refIds: ['nbk-470353', 'openstax-13-2', 'nbk-539894'],
    reviewedAt: '2026-12-18',
    relatedModules: ['neuroendocrinology', 'sensory', 'neuroradiology', 'neuropathology'],
  },
  {
    id: 'meduloblastoma',
    name: 'Meduloblastoma',
    category: 'Tumores',
    definition:
      'Tumor embrionario maligno de rápido crecimiento (grado 4 OMS) originado en el cerebelo (fosa posterior), con alta tendencia a obstruir el cuarto ventrículo y diseminarse a través del LCR.',
    classification:
      'Cuatro grupos moleculares OMS: WNT-activado (mejor pronóstico), SHH-activado (TP53 nativo o mutado), grupo 3 (peor pronóstico, amplificación MYC) y grupo 4.',
    epidemiology:
      'Tumor cerebral maligno más frecuente en la infancia (~20 % de las neoplasias del SNC pediátricas); pico entre 4 y 9 años.',
    etiology:
      'Mayormente esporádico; raros casos ligados a síndromes genéticos (Gorlin/PTCH1, Turcot/APC, Li-Fraumeni/TP53).',
    riskFactors: [
      'Edad pediátrica y sexo masculino',
      'Síndrome de Gorlin, Li-Fraumeni o poliposis adenomatosa familiar',
    ],
    pathophysiology:
      'Proliferación de células pequeñas, redondas y azules (con rosetas de Homer Wright) originadas en precursores neuronales cerebelosos que ocupan el cuarto ventrículo y siembran metástasis por vía leptomeníngea (“drop metastases”).',
    affectedAnatomy: [
      'Vermis cerebeloso (más frecuente en niños) o hemisferio cerebeloso (SHH en adultos)',
      'Cuarto ventrículo',
      'Espacio subaracnoideo espinal (diseminación por LCR)',
    ],
    atlasQuery: 'Fourth ventricle',
    manifestations: [
      'Cefalea matutina, vómitos en proyectil y papiledema (hidrocefalia aguda/subaguda)',
      'Ataxia troncal y marcha inestable',
      'Nistagmo, diplopía (PC VI) e inclinación cefálica',
      'Dolor lumbar o debilidad si existen metástasis espinales',
    ],
    diagnostics:
      'RM craneoespinal completa con contraste (masa en fosa posterior con restricción marcada en DWI por alta celularidad y búsqueda de implantes espinales), citología de LCR diferida tras cirugía y clasificación molecular del tejido.',
    differentials: [
      'Astrocitoma pilocítico (quístico con nódulo mural, benigno)',
      'Ependimoma (sale por forámenes de Luschka/Magendie)',
      'Tumor teratoide/rabdoide atípico (AT/RT)',
    ],
    managementPrinciples:
      'Protocolo multimodal en oncología pediátrica: resección quirúrgica máxima segura, manejo de hidrocefalia, radioterapia craneoespinal (diferida o adaptada en <3 años por neurotoxicidad) y quimioterapia combinada según grupo molecular y riesgo.',
    complications: [
      'Hidrocefalia obstructiva y herniación amigdalina',
      'Síndrome de mutismo cerebeloso posoperatorio',
      'Secuelas tardías: déficit neurocognitivo, endocrinopatías e hipoacusia',
    ],
    prognosis:
      'Supervivencia a 5 años del 70–85 % en riesgo estándar (>95 % en subgrupo WNT) y menor en grupo 3 o enfermedad metastásica.',
    academicCase:
      'Niño de 6 años con un mes de vómitos matutinos, cefalea creciente, marcha tambaleante y papiledema bilateral. La RM muestra masa sólida en el vermis cerebeloso que oblitera el cuarto ventrículo y dilata los ventrículos laterales.',
    evidence: 'consolidada',
    refIds: ['nbk-560875', 'openstax-13-2', 'openstax-13-3'],
    reviewedAt: '2026-12-18',
    relatedModules: ['csf', 'neuroradiology', 'neurodevelopment', 'neuropathology'],
  },
  {
    id: 'oligodendroglioma',
    name: 'Oligodendroglioma',
    category: 'Tumores',
    definition:
      'Glioma difuso de crecimiento relativamente lento del adulto definido molecularmente por la presencia obligatoria de mutación en IDH1/IDH2 y codeleción completa de los brazos cromosómicos 1p/19q.',
    classification:
      'Oligodendroglioma IDH-mutado y 1p/19q-codelecionado, grado 2 OMS (bajo grado) o grado 3 OMS (anaplásico, con mayor actividad mitótica).',
    epidemiology:
      'Representa alrededor del 5 % de los gliomas; pico de presentación en adultos de 35 a 50 años.',
    etiology:
      'Mutación somática temprana en IDH1/IDH2 combinada con translocación desequilibrada que elimina 1p y 19q.',
    riskFactors: [
      'Edad adulta media',
      'Radiación ionizante previa (asociación menor)',
    ],
    pathophysiology:
      'Infiltración lenta de la sustancia blanca y corteza con calcificaciones frecuentes y vasculatura fina en “alambre de gallinero”; en histología presenta núcleos redondos con halo claro perinuclear (“aspecto en huevo frito”).',
    affectedAnatomy: [
      'Lóbulo frontal (localización más frecuente, ~50–60 %)',
      'Lóbulo temporal o parietal',
      'Corteza cerebral y sustancia blanca subcortical',
    ],
    atlasQuery: 'Superior frontal gyrus',
    manifestations: [
      'Crisis epilépticas focales o bilaterales (síntoma de debut en >60–70 %)',
      'Cefalea lenta y cambios sutiles cognitivos o de personalidad',
      'Déficits neurológicos focales progresivos según lóbulo',
    ],
    diagnostics:
      'TC/RM cerebral (masa corticosubcortical frontal frecuentemente calcificada, realce variable) y confirmación anatomopatológica con estudio molecular de IDH1/2 y codeleción 1p/19q.',
    differentials: [
      'Astrocitoma difuso IDH-mutado (sin codeleción 1p/19q)',
      'Glioblastoma (IDH-nativo)',
      'Neurocitoma central y displasia cortical focal',
    ],
    managementPrinciples:
      'Resección quirúrgica máxima segura y control de crisis epilépticas. Según edad, grado (2 vs. 3) y residuo, se valora vigilancia, inhibidores de IDH en subgrupos seleccionados, o radioterapia más quimioterapia (alta quimiosensibilidad conferida por 1p/19q).',
    complications: [
      'Epilepsia crónica y progresión a grado superior',
      'Hemorragia intratumoral ocasional',
      'Toxicidad cognitiva tardía asociada a radioterapia',
    ],
    prognosis:
      'Significativamente mejor que otros gliomas difusos: mediana de supervivencia que con frecuencia supera los 10–15 años en grado 2.',
    academicCase:
      'Adulto de 41 años que debuta con una crisis focal con evolución tónico-clónica bilateral. La TC revela masa frontal derecha con calcificaciones gruesas y la biopsia confirma oligodendroglioma IDH-mutado con codeleción 1p/19q.',
    evidence: 'consolidada',
    refIds: ['openstax-12-2', 'nbk-430765', 'nbk-537247'],
    reviewedAt: '2026-12-18',
    relatedModules: ['neuroradiology', 'histology', 'eeg-master', 'neuropathology'],
  },
  {
    id: 'metastasis-cerebrales',
    name: 'Metástasis cerebrales',
    category: 'Tumores',
    definition:
      'Tumores intracraneales secundarios producidos por diseminación hematógena (o menos frecuentemente por contigüidad) de neoplasias malignas originadas fuera del SNC.',
    classification:
      'Parenquimatosas (únicas, oligometastásicas o múltiples), durales y leptomeníngeas (carcinomatosis meníngea).',
    epidemiology:
      'Tumores cerebrales más frecuentes en adultos (superan en conjunto a todos los tumores primarios malignos); afectan al 10–30 % de los pacientes con cáncer.',
    etiology:
      'Principales tumores primarios: pulmón (más frecuente), mama, melanoma (mayor propensión relativa), carcinoma renal y cáncer colorrectal.',
    riskFactors: [
      'Cáncer primario avanzado (pulmón, mama HER2+/triple negativo, melanoma, renal)',
      'Prolongación de supervivencia oncológica por terapias sistémicas que penetran poco el SNC',
    ],
    pathophysiology:
      'Las células tumorales atraviesan la barrera hematoencefálica y suelen alojarse en la unión entre sustancia gris y blanca (cambio abrupto de calibre vascular), generando neoangiogénesis permeable y desproporcionado edema vasogénico.',
    affectedAnatomy: [
      'Unión corticosubcortical de hemisferios cerebrales (~80 %)',
      'Cerebelo (~15 %) y tronco encefálico (~5 %)',
      'Leptomeninges y duramadre',
    ],
    atlasQuery: 'Middle cerebral artery',
    manifestations: [
      'Cefalea progresiva, náuseas y deterioro cognitivo',
      'Déficits neurológicos focales subagudos o súbitos (si sangran: melanoma, renal, coriocarcinoma)',
      'Crisis epilépticas de inicio reciente',
      'Ataxia en metástasis cerebelosas',
    ],
    diagnostics:
      'RM con doble/estándar dosis de gadolinio (lesiones bien circunscritas, frecuentemente múltiples, en unión gris-blanca, con realce nodular o en anillo y edema vasogénico abundante); TC de tórax-abdomen-pelvis/PET si el primario es desconocido.',
    differentials: [
      'Glioblastoma multifocal',
      'Abscesos cerebrales múltiples y toxoplasmosis',
      'Linfoma primario del SNC',
      'Meningiomas múltiples',
    ],
    managementPrinciples:
      'Decisión multidisciplinaria según estado funcional, número de lesiones y biología del primario: control del edema con corticoides, radiocirugía estereotáctica, cirugía (en lesión única/grande accesible o con efecto de masa), radioterapia holocraneal selectiva y terapias sistémicas dirigidas con penetración al SNC.',
    complications: [
      'Hemorragia intracerebral intratumoral',
      'Hipertensión intracraneal y herniación',
      'Carcinomatosis leptomeníngea y tromboembolismo venoso',
    ],
    prognosis:
      'Históricamente pobre, aunque muy variable hoy según el perfil molecular (p. ej., mutaciones EGFR/ALK en pulmón o HER2 en mama) y el control sistémico.',
    academicCase:
      'Paciente de 64 años con antecedente de adenocarcinoma pulmonar que consulta por cefalea, inestabilidad y debilidad en brazo izquierdo. La RM con contraste revela tres nódulos bien delimitados en unión corticosubcortical con intenso edema perilesional.',
    evidence: 'consolidada',
    refIds: ['nbk-537247', 'openstax-13-3', 'ninds-brain'],
    reviewedAt: '2026-12-18',
    relatedModules: ['neuroradiology', 'vascular', 'lesion-lab', 'neuropathology'],
  },

  // === MALFORMACIONES CONGÉNITAS (6) ===
  {
    id: 'espina-bifida-mielomeningocele',
    name: 'Espina bífida (mielomeningocele)',
    category: 'Malformaciones congénitas',
    definition:
      'Defecto congénito grave del cierre del tubo neural posterior en el que meninges, LCR y tejido medular herniado protruyen a través de arcos vertebrales incompletos.',
    classification:
      'Espectro de espina bífida: oculta (sin herniación), meningocele (solo meninges y LCR) y mielomeningocele (incluye médula/raíces; forma abierta más grave y común).',
    epidemiology:
      'Incidencia aproximada de 0,3–1 por 1000 nacidos vivos, reducida significativamente en países con fortificación de alimentos con ácido fólico.',
    etiology:
      'Multifactorial (interacción genética y ambiental); la deficiencia materna periconcepcional de folato es el factor modificable clave.',
    riskFactors: [
      'Déficit materno de ácido fólico antes y al inicio de la gestación',
      'Exposición gestacional a fármacos antifolato o valproato',
      'Diabetes mellitus materna pregestacional y obesidad',
      'Antecedente previo de embarazo con defecto del tubo neural',
    ],
    pathophysiology:
      'Fallo de cierre del neuroporo caudal hacia el día 26–28 embrionario; el tejido neural expuesto sufre lesión mecánica y química por el líquido amniótico, y la fuga de LCR en útero induce herniación caudal del rombencéfalo (malformación de Chiari tipo II).',
    affectedAnatomy: [
      'Médula espinal y raíces lumbosacras (localización más frecuente)',
      'Arcos vertebrales posteriores y meninges',
      'Fosa posterior (Chiari II) y sistema ventricular',
    ],
    atlasQuery: 'Fourth ventricle',
    manifestations: [
      'Saco dorsal abierto o cubierto por membrana fina en región lumbosacra al nacer',
      'Parálisis flácida o paresia e hipoestesia por debajo del nivel lesional',
      'Vejiga e intestino neurogénicos y pie equinovaro',
      'Hidrocefalia asociada (80–90 %) y malformación de Chiari II',
    ],
    diagnostics:
      'Cribado prenatal (alfafetoproteína sérica materna elevada y ecografía obstétrica con signos del “limón” y la “banana”); RM fetal y valoración clínica posnatal.',
    differentials: [
      'Meningocele (sin tejido neural en el saco)',
      'Teratoma sacrococcígeo',
      'Lipomielomeningocele (cubierto por piel íntegra)',
    ],
    managementPrinciples:
      'La prevención primaria con suplementación periconcepcional de ácido fólico es esencial. Tras el diagnóstico, cierre quirúrgico temprano posnatal (o reparación fetal intrauterina en centros y candidatos seleccionados), manejo de hidrocefalia y seguimiento multidisciplinario urológico, ortopédico y de rehabilitación.',
    complications: [
      'Hidrocefalia y disfunción de derivación ventriculoperitoneal',
      'Infecciones del SNC (meningitis), médula anclada e insuficiencia renal por vejiga neurogénica',
      'Alergia al látex y úlceras por presión',
    ],
    prognosis:
      'La mayoría sobrevive hasta la edad adulta con cuidado integral; la movilidad depende del nivel vertebral afectado (mejor en lesiones sacras).',
    academicCase:
      'Recién nacido de embarazo sin control prenatal ni folato que presenta un saco translúcido lumbar con placas neurales visibles, paraparesia flácida, arreflexia e incremento progresivo del perímetro cefálico por hidrocefalia asociada.',
    evidence: 'consolidada',
    refIds: ['openstax-13-2', 'nbk-544267', 'nbk-560875'],
    reviewedAt: '2026-12-18',
    relatedModules: ['neurodevelopment', 'spinal-cord', 'csf', 'neuropathology'],
  },
  {
    id: 'malformacion-chiari-1',
    name: 'Malformación de Chiari tipo I',
    category: 'Malformaciones congénitas',
    definition:
      'Anomalía estructural de la unión craneocervical caracterizada por el descenso caudal de las amígdalas cerebelosas ≥5 mm por debajo del foramen magno hacia el canal cervical.',
    classification:
      'Chiari I (descenso amigdalino aislado, habitualmente sin mielomeningocele) frente a Chiari II (herniación de vermis y tronco encefálico, casi siempre con mielomeningocele).',
    epidemiology:
      'Prevalencia estimada de 0,5–1 % en estudios de RM (muchos incidentales); los casos sintomáticos suelen diagnosticarse en adolescentes o adultos jóvenes.',
    etiology:
      'Usualmente congénita por hipoplasia de la fosa posterior; también existen ectopias adquiridas por hipotensión intracraneal o masas.',
    riskFactors: [
      'Fosa posterior congénitamente estrecha',
      'Trastornos del tejido conectivo (p. ej., Ehlers-Danlos)',
      'Hidrocefalia o craneosinostosis',
    ],
    pathophysiology:
      'El apiñamiento en el foramen magno altera la dinámica pulsátil normal del LCR entre el cráneo y el espacio subaracnoideo espinal, lo que puede originar compresión bulbar y formación de una cavidad intramedular (siringomielia).',
    affectedAnatomy: [
      'Amígdalas cerebelosas',
      'Foramen magno y bulbo raquídeo',
      'Canal central de la médula cervical (siringomielia)',
    ],
    atlasQuery: 'Tonsil of cerebellum',
    manifestations: [
      'Cefalea suboccipital breve desencadenada o agravada por tos, risa o esfuerzo (Valsalva)',
      'Mareo, desequilibrio, nistagmo vertical inferior y cervicalgia',
      'Si hay siringomielia: pérdida termoalgésica disociada “en capa” con preservación táctil y atrofia de manos',
      'Disfagia o apnea central en compresión bulbar',
    ],
    diagnostics:
      'RM sagital cerebral y de columna cervical (descenso amigdalino ≥5 mm con aspecto puntiagudo y evaluación de siringomielia o hidrocefalia); cine-RM de flujo de LCR opcional.',
    differentials: [
      'Hipotensión intracraneal espontánea (pseudo-Chiari)',
      'Hipertensión intracraneal idiopática o tumor de fosa posterior',
      'Cefalea tusígena primaria y mielopatía cervical',
    ],
    managementPrinciples:
      'Conducta expectante y seguimiento en pacientes asintomáticos sin siringomielia. En casos sintomáticos progresivos o con siringomielia significativa, descompresión quirúrgica de la fosa posterior (craniectomía suboccipital y duraplastia).',
    complications: [
      'Siringomielia progresiva y escoliosis',
      'Hidrocefalia obstructiva y apneas del sueño',
      'Déficit neurológico por compresión cervicomedular',
    ],
    prognosis:
      'Favorable tras descompresión en candidatos bien seleccionados (alivio de cefalea tusígena y estabilización de la siringomielia en la mayoría).',
    academicCase:
      'Mujer de 26 años con dolor suboccipital agudo cada vez que tose o estornuda, además de quemaduras indoloras en ambos antebrazos. La RM sagital muestra descenso de las amígdalas cerebelosas de 11 mm y siringomielia C2–C6.',
    evidence: 'consolidada',
    refIds: ['openstax-13-2', 'nbk-544267', 'nbk-560875'],
    reviewedAt: '2026-12-18',
    relatedModules: ['neurodevelopment', 'csf', 'spinal-cord', 'neuropathology'],
  },
  {
    id: 'malformacion-dandy-walker',
    name: 'Malformación de Dandy-Walker',
    category: 'Malformaciones congénitas',
    definition:
      'Malformación congénita rara de la fosa posterior definida por la tríada de hipoplasia o agenesia del vermis cerebeloso, dilatación quística del cuarto ventrículo y agrandamiento de la fosa posterior con elevación de la tienda del cerebelo.',
    classification:
      'Parte del espectro/continuo Dandy-Walker (malformación clásica, variante con fosa posterior normal y megacisterna magna como diferencial).',
    epidemiology:
      'Incidencia aproximada de 1 por cada 10 000–30 000 nacidos vivos.',
    etiology:
      'Heterogénea: esporádica, cromosomopatías (trisomías 13, 18, 21), deleciones específicas (FOXC1, ZIC1/ZIC4), infecciones congénitas o teratógenos.',
    riskFactors: [
      'Anomalías cromosómicas o síndromes genéticos',
      'Infecciones intrauterinas (TORCH)',
      'Exposición fetal a teratógenos y diabetes materna',
    ],
    pathophysiology:
      'Alteración precoz del desarrollo embrionario del techo del cuarto ventrículo y del vermis cerebeloso (a menudo con atresia de los forámenes de Luschka y Magendie), obstruyendo el drenaje de LCR.',
    affectedAnatomy: [
      'Vermis cerebeloso',
      'Cuarto ventrículo',
      'Fosa posterior y tienda del cerebelo (tórcula elevada)',
      'Cuerpo calloso (agenesia frecuentemente asociada)',
    ],
    atlasQuery: 'Vermis',
    manifestations: [
      'Macrocefalia progresiva y fontanela abombada por hidrocefalia (70–90 %)',
      'Retraso del desarrollo psicomotor e hipotonía',
      'Ataxia, nistagmo y espasticidad en niños mayores',
      'Irritabilidad, vómitos y occipucio prominente',
    ],
    diagnostics:
      'Ecografía obstétrica/RM fetal prenatal o RM cerebral posnatal que demuestra hipoplasia vermiana rotada superiormente, quiste comunicante con el cuarto ventrículo y elevación del tentorio. Evaluación genética y cardíaca asociada.',
    differentials: [
      'Megacisterna magna (vermis normal)',
      'Quiste aracnoideo de fosa posterior (no comunica con el 4.º ventrículo)',
      'Quiste de la bolsa de Blake y síndrome de Joubert',
    ],
    managementPrinciples:
      'Dirigido a la hidrocefalia (derivación ventriculoperitoneal o cistoperitoneal, o ventriculostomía endoscópica) y soporte multidisciplinario del neurodesarrollo (fisioterapia, logopedia y educación especial).',
    complications: [
      'Hidrocefalia hipertensiva crónica',
      'Discapacidad intelectual y epilepsia',
      'Malformaciones sistémicas (cardíacas, renales o faciales)',
    ],
    prognosis:
      'Muy variable: depende del grado de desarrollo vermiano, control precoz de la hidrocefalia y ausencia de otras malformaciones cerebrales o cromosómicas.',
    academicCase:
      'Lactante de 5 meses con macrocefalia rápida, abombamiento de fontanela anterior, occipucio prominente y retraso del sostén cefálico. La RM muestra un gran quiste en fosa posterior comunicante con el cuarto ventrículo, vermis hipoplásico y tentorio elevado.',
    evidence: 'consolidada',
    refIds: ['nbk-560875', 'openstax-13-2', 'openstax-13-3'],
    reviewedAt: '2026-12-18',
    relatedModules: ['neurodevelopment', 'csf', 'neuroradiology', 'neuropathology'],
  },
  {
    id: 'lisencefalia',
    name: 'Lisencefalia',
    category: 'Malformaciones congénitas',
    definition:
      'Malformación grave del desarrollo cortical (“cerebro liso”) causada por migración neuronal defectuosa, caracterizada por ausencia total (agiria) o marcada reducción (paquigiria) de circunvoluciones cerebrales con corteza engrosada.',
    classification:
      'Clásica (tipo I, corteza de 4 capas en lugar de 6; asociada a síndromes como Miller-Dieker) y en empedrado o “cobblestone” (tipo II, asociada a distrofias musculares congénitas como Walker-Warburg).',
    epidemiology:
      'Rara; incidencia estimada de 1 por cada 100 000 nacidos vivos.',
    etiology:
      'Mutaciones genéticas (generalmente de novo) en genes de migración neuronal y microtúbulos (LIS1/PAFAH1B1, DCX, TUBA1A), microdeleción 17p13.3 o infecciones intrauterinas (citomegalovirus).',
    riskFactors: [
      'Mutaciones en LIS1, DCX o TUBA1A',
      'Infección congénita por citomegalovirus o isquemia fetal temprana',
    ],
    pathophysiology:
      'Entre las semanas 12 y 24 de gestación, los neuroblastos no logran migrar desde la zona ventricular hasta su capa cortical definitiva a lo largo de la glía radial, impidiendo la laminación en 6 capas y el plegamiento cortical.',
    affectedAnatomy: [
      'Corteza cerebral difusa (engrosada y lisa)',
      'Sustancia blanca subcortical (reducida)',
      'Cuerpo calloso y cisuras de Silvio (aspecto en “reloj de arena”)',
    ],
    atlasQuery: 'Superior frontal gyrus',
    manifestations: [
      'Hipotonía neonatal que evoluciona a cuadriparesia espástica',
      'Retraso global grave del neurodesarrollo y microcefalia',
      'Epilepsia precoz refractaria (frecuentemente espasmos epilépticos/síndrome de West)',
      'Disfagia y dismorfias faciales en el síndrome de Miller-Dieker',
    ],
    diagnostics:
      'RM cerebral de alta resolución (corteza marcadamente engrosada de 10–20 mm, pérdida de surcos y cisuras de Silvio abiertas en figura de 8), estudio genético molecular y cribado de CMV congénito.',
    differentials: [
      'Polimicrogiria (múltiples giros diminutos anormales)',
      'Heterotopía subcortical en banda (“doble corteza”)',
      'Infección congénita por CMV u otras microcefalias graves',
    ],
    managementPrinciples:
      'Cuidado de soporte intensivo: manejo especializado de epilepsia refractaria (fármacos anticrisis, dieta cetogénica), soporte nutricional seguro (gastrostomía si hay disfagia), fisioterapia, terapia respiratoria y asesoramiento genético.',
    complications: [
      'Estado epiléptico y epilepsia farmacorresistente',
      'Neumonía por aspiración e infecciones respiratorias recurrentes',
      'Desnutrición, contracturas y escoliosis',
    ],
    prognosis:
      'Pronóstico severo en la agiria completa, con discapacidad profunda y esperanza de vida reducida (a menudo limitada por complicaciones respiratorias en la infancia); las formas parciales de paquigiria son más variables.',
    academicCase:
      'Lactante de 5 meses con microcefalia, hipotonía severa y salvas de espasmos epilépticos. La RM muestra superficie hemisférica casi lisa con ausencia de circunvoluciones y corteza notablemente engrosada.',
    evidence: 'consolidada',
    refIds: ['nbk-537247', 'openstax-13-2', 'ilae-2025'],
    reviewedAt: '2026-12-18',
    relatedModules: ['neurodevelopment', 'eeg-master', 'neuroradiology', 'neuropathology'],
  },
  {
    id: 'agenesia-cuerpo-calloso',
    name: 'Agenesia del cuerpo calloso',
    category: 'Malformaciones congénitas',
    definition:
      'Malformación congénita en la que falta total o parcialmente la principal comisura de sustancia blanca interhemisférica encargada de coordinar la información entre ambos hemisferios cerebrales.',
    classification:
      'Completa o parcial (habitualmente faltan cuerpo posterior y esplenio); aislada o compleja/sindrómica (asociada a otras malformaciones, como síndrome de Aicardi o Andermann).',
    epidemiology:
      'Una de las malformaciones cerebrales más frecuentes (~1 por 4000 nacidos vivos; mayor en cohortes con trastornos del neurodesarrollo).',
    etiology:
      'Altamente heterogénea: anomalías cromosómicas, mutaciones monogénicas, infecciones congénitas, exposición prenatal al alcohol (espectro alcohólico fetal) o errores innatos del metabolismo.',
    riskFactors: [
      'Exposición gestacional al alcohol',
      'Infecciones prenatales (TORCH)',
      'Trastornos genéticos y cromosomopatías',
    ],
    pathophysiology:
      'Interrupción de la formación, guía o cruce de axones callosos en la línea media entre las semanas 8 y 20 de gestación; los axones que no cruzan se orientan longitudinalmente formando los haces de Probst paralelos a los ventrículos laterales.',
    affectedAnatomy: [
      'Cuerpo calloso (ausente total o parcialmente)',
      'Haces de Probst',
      'Ventrículos laterales (colpocefalia: dilatación de astas occipitales)',
    ],
    atlasQuery: 'Corpus callosum',
    manifestations: [
      'Espectro clínico amplio: desde completamente asintomática en formas aisladas hasta retraso severo',
      'Dificultades sutiles en velocidad de procesamiento, lenguaje pragmático y cognición social',
      'Torpeza en coordinación bimanual',
      'Epilepsia y discapacidad intelectual en formas sindrómicas o complejas',
    ],
    diagnostics:
      'Ecografía obstétrica/RM fetal y RM cerebral posnatal: ausencia de cuerpo calloso en plano sagital, ventrículos laterales paralelos (“astas de toro” en coronal), colpocefalia y haces de Probst.',
    differentials: [
      'Hipoplasia o adelgazamiento adquirido del cuerpo calloso',
      'Holoprosencefalia lobar',
      'Lipoma pericalloso',
    ],
    managementPrinciples:
      'No es posible reconstruir el cuerpo calloso; el seguimiento incluye evaluación genética, neurodesarrollo periódico, intervención temprana (logopedia, terapia ocupacional, habilidades sociales) y control de epilepsia si aparece.',
    complications: [
      'Trastornos del aprendizaje o del espectro autista',
      'Epilepsia (en ~30–50 % de las formas complejas)',
      'Alteraciones sensoriales o motoras en síndromes asociados',
    ],
    prognosis:
      'En agenesia aislada sin otras anomalías ni hallazgos genéticos patogénicos, hasta el 70–75 % alcanza inteligencia en rango normal con apoyos educativos puntuales.',
    academicCase:
      'Niño de 8 años con inteligencia global normal pero dificultad para interpretar sarcasmos, coordinar ambas manos en deportes y resolver problemas complejos rápidos. La RM evidencia ausencia completa del cuerpo calloso y colpocefalia aislada.',
    evidence: 'consolidada',
    refIds: ['openstax-13-2', 'nbk-538496', 'ninds-brain'],
    reviewedAt: '2026-12-18',
    relatedModules: ['neurodevelopment', 'cognition', 'neuroradiology', 'neuropathology'],
  },
  {
    id: 'holoprosencefalia',
    name: 'Holoprosencefalia',
    category: 'Malformaciones congénitas',
    definition:
      'Malformación grave del prosencéfalo producida por fallo completo o incompleto de la división embrionaria del cerebro anterior en dos hemisferios cerebrales separados.',
    classification:
      'Continuo de gravedad (DeMyer): alobar (más grave, sin fisura interhemisférica y monoventrículo único), semilobar (separación posterior parcial) y lobar (más leve, fusión frontal basal).',
    epidemiology:
      'Alta frecuencia embrionaria (1 por 250 concepciones), pero ~1 por 10 000–16 000 nacidos vivos debido a elevada pérdida fetal espontánea.',
    etiology:
      'Anomalías cromosómicas (trisomía 13 en hasta 25–40 %), mutaciones en la vía de señalización Sonic Hedgehog (SHH, ZIC2, SIX3) y factores teratogénicos maternos.',
    riskFactors: [
      'Diabetes mellitus materna pregestacional mal controlada',
      'Trisomía 13 (síndrome de Patau) y trisomía 18',
      'Exposición fetal a alcohol o ácido retinoico',
    ],
    pathophysiology:
      'Defecto de la inducción ventral de la línea media del prosencéfalo entre las semanas 4 y 6 de gestación (dependiente de la proteína SHH); dado que comparte señalización con el desarrollo craneofacial, suele acompañarse de dismorfias faciales mediales.',
    affectedAnatomy: [
      'Hemisferios cerebrales (especialmente lóbulos frontales)',
      'Sistema ventricular (ventrículo único) y septum pellucidum',
      'Tálamos y ganglios basales (fusionados en formas graves)',
      'Hipotálamo, hipófisis y bulbos olfatorios',
    ],
    atlasQuery: 'Septum pellucidum',
    manifestations: [
      'Anomalías faciales de línea media: desde ciclopia/probóscide hasta hipotelorismo, labio leporino medial o incisivo central único',
      'Retraso grave del desarrollo, espasticidad/distonía y microcefalia',
      'Epilepsia y trastornos del sueño',
      'Disfunción hipotalámica: diabetes insípida central e inestabilidad térmica',
    ],
    diagnostics:
      'Ecografía obstétrica y RM fetal/posnatal (monoventrículo, ausencia de hoz y cuerpo calloso, fusión talámica), junto con cariotipo/microarray y panel genético.',
    differentials: [
      'Hidranencefalia (destrucción parenquimatosa vascular, tálamos separados y hoz presente)',
      'Hidrocefalia congénita extrema (corteza muy delgada pero dividida)',
      'Displasia septo-óptica y agenesia aislada del cuerpo calloso',
    ],
    managementPrinciples:
      'Enfoque paliativo y multidisciplinario individualizado: vigilancia y reemplazo endocrino (diabetes insípida), control de temperatura y crisis, soporte nutricional/respiratorio y asesoramiento genético familiar.',
    complications: [
      'Hipernatremia grave por diabetes insípida',
      'Aspiración, apnea e infecciones respiratorias',
      'Hidrocefalia y epilepsia refractaria',
    ],
    prognosis:
      'Directamente ligado a la gravedad y a las anomalías cromosómicas: la mayoría con holoprosencefalia alobar fallece en el primer año de vida; los pacientes con forma lobar aislada pueden sobrevivir hasta la edad adulta.',
    academicCase:
      'Recién nacido de madre con diabetes pregestacional mal controlada que presenta microcefalia, hipotelorismo, hendidura labial medial y episodios de poliuria con hipernatremia. La RM confirma monoventrículo único y fusión talámica.',
    evidence: 'consolidada',
    refIds: ['openstax-13-2', 'nbk-560875', 'ninds-brain'],
    reviewedAt: '2026-12-18',
    relatedModules: ['neurodevelopment', 'neuroendocrinology', 'neuroradiology', 'neuropathology'],
  },

  // === TRAUMATISMOS (6) ===
  {
    id: 'conmocion-cerebral',
    name: 'Conmoción cerebral (TCE leve)',
    category: 'Traumatismos',
    definition:
      'Traumatismo craneoencefálico leve caracterizado por disfunción funcional encefálica transitoria inducida por fuerzas biomecánicas (golpe directo o aceleración-desaceleración), en ausencia de lesión estructural macroscópica en neuroimagen convencional.',
    classification:
      'TCE leve según escala de coma de Glasgow (13–15), con o sin pérdida breve de conciencia (<30 min) ni amnesia postraumática (<24 h).',
    epidemiology:
      'Representa el 75–90 % de todos los traumatismos craneoencefálicos; muy frecuente en caídas, deportes de contacto y accidentes de tráfico.',
    etiology:
      'Fuerzas lineales o rotacionales transmitidas al encéfalo que alteran la homeostasis iónica y metabólica neuronal sin producir hematoma ni fractura.',
    riskFactors: [
      'Deportes de colisión y caídas (niños y adultos mayores)',
      'Accidentes vehiculares sin casco o cinturón',
      'Antecedente de conmociones previas',
    ],
    pathophysiology:
      'Cascada neurometabólica aguda: estiramiento axonal transitorio, flujo masivo de potasio extracelular y calcio intracelular, liberación de glutamato, consumo acelerado de ATP y posterior periodo de hipometabolismo energético cerebral.',
    affectedAnatomy: [
      'Tractos de sustancia blanca (estiramiento funcional)',
      'Corteza prefrontal y temporal',
      'Redes vestibulares, oculomotoras y autonómicas',
    ],
    atlasQuery: 'Corpus callosum',
    manifestations: [
      'Cefalea, mareo, náuseas, fotofobia y fonofobia',
      'Confusión breve, lentitud cognitiva (“niebla mental”) y amnesia peritraumática',
      'Fatiga, irritabilidad y alteraciones del sueño',
      'La pérdida de conciencia NO es obligatoria para el diagnóstico',
    ],
    diagnostics:
      'Clínico (escala de Glasgow, examen vestibular/oculomotor y herramientas validadas como SCAT6). La TC craneal solo se indica según reglas validadas (p. ej., regla canadiense de TC craneal) ante signos de alarma: Glasgow <15 a las 2 h, vómitos repetidos, anticoagulación o edad ≥65 años.',
    differentials: [
      'Hematoma epidural o subdural agudo',
      'Contusión cerebral o lesión axonal difusa',
      'Síncope previo al golpe o crisis migrañosa',
    ],
    managementPrinciples:
      'Retiro inmediato del deporte si ocurre en competición. Reposo relativo breve (24–48 horas) seguido de retorno gradual y escalonado a actividades cognitivas y físicas sin exacerbar síntomas; evitar reposo absoluto prolongado en cama. Educar sobre signos de alarma que exigen urgencias.',
    complications: [
      'Síntomas persistentes posconmoción (>4 semanas)',
      'Raro síndrome del segundo impacto ante re-lesión prematura en jóvenes',
      'Posible riesgo a largo plazo de encefalopatía traumática crónica tras impactos repetitivos (en estudio)',
    ],
    prognosis:
      'Excelente en la mayoría: recuperación clínica en 1 a 4 semanas con retorno progresivo adecuado.',
    academicCase:
      'Futbolista de 19 años que tras un choque de cabezas presenta aturdimiento por 2 minutos sin desmayo, cefalea leve, mareo y dificultad para concentrarse; Glasgow 15 y exploración neurológica focal normal. Se retira del partido y se indica vigilancia.',
    evidence: 'consolidada',
    refIds: ['nbk-557861', 'nbk-513298', 'nbk-546639'],
    reviewedAt: '2026-12-18',
    relatedModules: ['neuro-exam', 'cognition', 'neuropathology'],
  },
  {
    id: 'hematoma-epidural',
    name: 'Hematoma epidural',
    category: 'Traumatismos',
    definition:
      'Acumulación aguda de sangre en el espacio potencial entre la tabla interna del cráneo y la duramadre, generalmente por laceración arterial asociada a fractura craneal.',
    classification:
      'Típicamente agudo y arterial (~85–90 %); menos frecuentemente venoso (fosa posterior o sobre senos durales).',
    epidemiology:
      'Ocurre en ~1–3 % de los pacientes hospitalizados por TCE; más común en adultos jóvenes y niños (la duramadre está menos adherida al hueso que en ancianos).',
    etiology:
      'Rotura de la arteria meníngea media tras fractura del hueso temporal en la región del pterión; rara vez lesión de senos venosos.',
    riskFactors: [
      'Traumatismo craneal lateral de alta energía (accidentes de tránsito, agresiones, caídas)',
      'Fractura temporal o parietotemporal',
      'Ausencia de casco protector',
    ],
    pathophysiology:
      'El sangrado arterial a alta presión despega rápidamente la duramadre del periostio interno, pero queda limitado por las inserciones durales en las suturas craneales (forma biconvexa). Sin evacuación, provoca herniación uncal rápida.',
    affectedAnatomy: [
      'Espacio epidural (habitualmente fosa media/región temporoparietal)',
      'Arteria meníngea media y pterión',
      'Uncus temporal y PC III (herniación transtentorial)',
    ],
    atlasQuery: 'Tentorium cerebelli',
    manifestations: [
      'Pérdida inicial de conciencia seguida de “intervalo lúcido” y deterioro rápido (clásico, presente en ~20–50 %)',
      'Cefalea progresiva intensa, vómitos y somnolencia',
      'Midriasis arreactiva ipsilateral (compresión del PC III) y hemiparesia contralateral',
      'Bradicardia e hipertensión (tríada de Cushing en hipertensión intracraneal grave)',
    ],
    diagnostics:
      'TC craneal sin contraste urgente: colección hiperdensa biconvexa (lenticular) que NO cruza líneas de sutura craneal (pero sí puede cruzar la hoz o la tienda del cerebelo), frecuentemente bajo una fractura ósea.',
    differentials: [
      'Hematoma subdural agudo (forma semilunar, cruza suturas)',
      'Hemorragia intraparenquimatosa o contusión traumática',
      'Hemorragia subaracnoidea traumática',
    ],
    managementPrinciples:
      'Emergencia neuroquirúrgica absoluta: estabilización inmediata (vía aérea, medidas antiedema/presión intracraneal) y craneotomía urgente para evacuación del hematoma y hemostasia cuando es sintomático, tiene volumen significativo o desviación de línea media.',
    complications: [
      'Herniación uncal y muerte en horas sin cirugía',
      'Infarto de arteria cerebral posterior por compresión tentorial',
      'Epilepsia postraumática o déficits residuales',
    ],
    prognosis:
      'Excelente si se evacua antes del coma profundo (el parénquima subyacente suele estar relativamente preservado); mortalidad alta si se llega con pupilas dilatadas bilaterales.',
    academicCase:
      'Ciclista de 24 años sin casco que sufre golpe temporal derecho y breve desmayo; conversa inicialmente alerta, pero dos horas después cae en estupor con pupila derecha dilatada fija y hemiparesia izquierda. La TC muestra lesión biconvexa hiperdensa temporoparietal derecha.',
    evidence: 'consolidada',
    refIds: ['nbk-557861', 'nbk-513298', 'openstax-13-3'],
    reviewedAt: '2026-12-18',
    relatedModules: ['neuroradiology', 'neuro-clinic', 'cranial-nerves', 'neuropathology'],
  },
  {
    id: 'hematoma-subdural',
    name: 'Hematoma subdural',
    category: 'Traumatismos',
    definition:
      'Colección de sangre entre la duramadre y la aracnoides causada habitualmente por desgarro de las venas puente corticales que drenan hacia el seno sagital superior.',
    classification:
      'Agudo (<3 días, hiperdenso en TC), subagudo (3 días a 3 semanas, isodenso) y crónico (>3 semanas, hipodenso o mixto).',
    epidemiology:
      'Presente en 10–20 % de los TCE graves (agudo); la forma crónica es sumamente frecuente en adultos mayores tras traumatismos mínimos.',
    etiology:
      'Fuerzas de aceleración-desaceleración que rompen venas puente corticales tensadas; en lactantes con hemorragias bilaterales en distintos estadios y hemorragias retinianas, evaluar siempre trauma craneal abusivo.',
    riskFactors: [
      'Edad avanzada y atrofia cerebral (tensa las venas puente)',
      'Uso crónico de anticoagulantes o antiagregantes',
      'Consumo crónico de alcohol y caídas frecuentes',
      'Trauma grave (forma aguda) o hipotensión intracraneal',
    ],
    pathophysiology:
      'La sangre venosa se difunde libremente por la convexidad hemisférica sin detenerse en suturas, limitada únicamente por las reflexiones durales (hoz y tentorio). En el crónico, se forman neomembranas friables que resangran y generan microhemorragias repetidas.',
    affectedAnatomy: [
      'Espacio subdural de la convexidad cerebral',
      'Venas puente corticales y seno sagital superior',
      'Hoz del cerebro y tienda del cerebelo',
    ],
    atlasQuery: 'Superior sagittal sinus',
    manifestations: [
      'Agudo: deterioro rápido del sensorio tras TCE grave, cefalea y hemiparesia',
      'Crónico: cefalea insidiosa, confusión fluctuante, trastorno de la marcha o deterioro tipo demencia semanas después de una caída leve',
      'Crisis epilépticas y déficits focales progresivos',
    ],
    diagnostics:
      'TC craneal sin contraste: colección cóncava-convexa (en semiluna o creciente) que CRUZA las líneas de sutura craneal pero no la línea media/hoz. El subagudo puede ser isodenso y requerir RM o búsqueda de borramiento de surcos.',
    differentials: [
      'Hematoma epidural (biconvexo, no cruza suturas)',
      'Demencia rápidamente progresiva o delirium (para la forma crónica)',
      'ACV isquémico o tumor cerebral',
      'Higroma subdural',
    ],
    managementPrinciples:
      'Reversión urgente de anticoagulación cuando exista. En hematomas agudos graves con efecto de masa, craneotomía descompresiva/evacuadora urgente y manejo en UCI. En crónicos sintomáticos, drenaje mediante trépanos (y en casos seleccionados, embolización de arteria meníngea media para reducir recurrencia).',
    complications: [
      'Herniación cerebral y lesión parenquimatosa subyacente grave (agudo)',
      'Recurrencia del hematoma crónico y crisis epilépticas',
      'Infección posquirúrgica y neumoencéfalo a tensión',
    ],
    prognosis:
      'El agudo conlleva alta mortalidad (35–60 %) por daño cerebral primario asociado; el crónico suele tener recuperación excelente tras drenaje.',
    academicCase:
      'Paciente de 79 años anticoagulado que hace un mes sufrió un golpe leve en la cabeza y acude ahora por confusión progresiva, inestabilidad y leve paresia derecha. La TC muestra colección hipodensa en semiluna a lo largo de toda la convexidad izquierda.',
    evidence: 'consolidada',
    refIds: ['nbk-557861', 'nbk-513298', 'openstax-13-3'],
    reviewedAt: '2026-12-18',
    relatedModules: ['neuroradiology', 'neuro-clinic', 'neuropathology'],
  },
  {
    id: 'lesion-axonal-difusa',
    name: 'Lesión axonal difusa',
    category: 'Traumatismos',
    definition:
      'Lesión cerebral traumática grave caracterizada por cizallamiento microscópico y degeneración generalizada de axones en la sustancia blanca debido a intensas fuerzas rotacionales de aceleración-desaceleración.',
    classification:
      'Gradación de Adams: grado I (unión corticosubcortical), grado II (cuerpo calloso) y grado III (tronco encefálico dorsolateral; peor pronóstico).',
    epidemiology:
      'Una de las principales causas de coma prolongado y discapacidad grave tras TCE severo en adultos jóvenes.',
    etiology:
      'Accidentes automovilísticos de alta velocidad, caídas de gran altura y trauma por sacudida severa.',
    riskFactors: [
      'Colisiones vehiculares de alta energía',
      'Mecanismos rotacionales intensos sin sujeción adecuada',
    ],
    pathophysiology:
      'La distinta densidad entre sustancia gris y blanca produce fuerzas de cizallamiento que dañan el citoesqueleto axonal, interrumpen el transporte axoplásmico (formando bulbos de retracción) y desencadenan degeneración walleriana diferida y microhemorragias.',
    affectedAnatomy: [
      'Unión entre sustancia gris y blanca (frontal y temporal)',
      'Esplenio y cuerpo del cuerpo calloso',
      'Mesencéfalo y puente dorsolaterales',
    ],
    atlasQuery: 'Corpus callosum',
    manifestations: [
      'Coma profundo inmediato desde el momento del impacto (Glasgow ≤8)',
      'Disociación entre coma grave y TC craneal inicial casi normal',
      'Posturas de decorticación o descerebración',
      'Disautonomía paroxística simpática y deterioro cognitivo/motor prolongado',
    ],
    diagnostics:
      'La TC inicial suele ser normal o mostrar mínimas hemorragias puntiformes. La RM con secuencias de susceptibilidad magnética (SWI/T2*) y difusión (DWI) es el estándar para detectar microhemorragias y lesiones axonales en cuerpo calloso y tronco.',
    differentials: [
      'Encefalopatía hipóxico-isquémica',
      'Síndrome de embolia grasa cerebral',
      'Estado epiléptico no convulsivo o intoxicación grave',
    ],
    managementPrinciples:
      'No existe cirugía ni fármaco que repare axones seccionados; el manejo en UCI neurocrítica se enfoca en prevenir lesiones secundarias (hipoxia, hipotensión, hipertensión intracraneal, fiebre e hiperglucemia), seguido de neurorrehabilitación prolongada.',
    complications: [
      'Estado vegetativo persistente o de mínima conciencia',
      'Espasticidad severa, hidrocefalia y epilepsia',
      'Infecciones nosocomiales, trombosis venosa y úlceras por presión',
    ],
    prognosis:
      'Reservado: empeora progresivamente del grado I al III; la recuperación puede extenderse durante muchos meses tras el trauma.',
    academicCase:
      'Conductor de 25 años en colisión frontal a alta velocidad que ingresa en coma profundo (Glasgow 6) desde la escena. La TC craneal no muestra hematomas ni desviación de línea media; la RM-SWI revela múltiples microhemorragias en el esplenio del cuerpo calloso y la unión gris-blanca.',
    evidence: 'consolidada',
    refIds: ['nbk-557861', 'nbk-513298', 'openstax-12-2'],
    reviewedAt: '2026-12-18',
    relatedModules: ['neuroradiology', 'neuro-clinic', 'neuropathology'],
  },
  {
    id: 'lesion-medular-traumatica-aguda',
    name: 'Lesión medular traumática aguda',
    category: 'Traumatismos',
    definition:
      'Daño agudo de la médula espinal o de las raíces de la cola de caballo provocado por traumatismo mecánico, con pérdida temporal o permanente de funciones motoras, sensitivas y autonómicas por debajo del nivel lesional.',
    classification:
      'Completa (ASIA A) o incompleta (ASIA B–D; normal E) según escala ISNCSCI; síndromes incompletos clásicos: medular central, de Brown-Séquard, cordonal anterior y cola de caballo.',
    epidemiology:
      'Incidencia global estimada de 10–40 casos por millón/año; predomina en varones jóvenes (accidentes) y crece en adultos mayores (caídas con canal estrecho).',
    etiology:
      'Accidentes de tránsito, caídas, violencia, lesiones deportivas y clavados en aguas poco profundas.',
    riskFactors: [
      'Trauma de alta energía y deportes de riesgo',
      'Estenosis espinal cervical degenerativa y espondilitis anquilosante',
      'Consumo de alcohol y falta de elementos de protección',
    ],
    pathophysiology:
      'Lesión primaria (compresión, contusión o laceración inmediata) seguida de una cascada secundaria de isquemia, edema, hemorragia, inflamación y excitotoxicidad que amplía el daño en horas y días.',
    affectedAnatomy: [
      'Médula espinal cervical (más frecuente, >50 %; riesgo respiratorio en C3–C5)',
      'Médula torácica y unión toracolumbar',
      'Tractos corticoespinales, espinotalámicos y cordones posteriores',
      'Columna intermediolateral simpática (T1–L2)',
    ],
    manifestations: [
      'Tetraplejia/tetraparesia (cervical) o paraplejia/paraparesia (toracolumbar)',
      'Nivel sensitivo definido y retención urinaria aguda',
      'Choque espinal inicial (parálisis flácida y arreflexia transitoria antes de la espasticidad)',
      'Choque neurogénico en lesiones ≥T6 (hipotensión + bradicardia por pérdida simpática)',
    ],
    diagnostics:
      'Inmovilización espinal inmediata, examen neurológico ISNCSCI/ASIA completo (incluyendo preservación sacra), TC de columna para fracturas/luxaciones y RM urgente para evaluar compresión medular, edema, hemorragia y ligamentos.',
    differentials: [
      'Mielitis transversa aguda y absceso epidural espinal',
      'Infarto de arteria espinal anterior',
      'Síndrome de Guillain-Barré y polineuropatía aguda',
    ],
    managementPrinciples:
      'Emergencia: restricción de movimiento espinal, soporte ventilatorio, mantenimiento de presión arterial media adecuada para perfusión medular, descompresión y estabilización quirúrgica temprana cuando exista compresión, profilaxis tromboembólica y rehabilitación especializada precoz.',
    complications: [
      'Insuficiencia respiratoria (lesiones cervicales altas)',
      'Disreflexia autonómica crónica (crisis hipertensivas en lesiones ≥T6)',
      'Trombosis venosa profunda, infecciones urinarias, úlceras por presión y espasticidad',
    ],
    prognosis:
      'Las lesiones incompletas tienen mayor potencial de recuperación funcional que las completas (ASIA A); la mayor ganancia ocurre en los primeros 6–12 meses.',
    academicCase:
      'Joven de 22 años que tras lanzarse a una piscina poco profunda presenta imposibilidad para mover piernas y debilidad distal en brazos, pérdida sensitiva bajo C6, hipotensión y bradicardia. La TC muestra fractura-luxación C5–C6.',
    evidence: 'consolidada',
    refIds: ['nbk-560721', 'nbk-544267', 'openstax-15-1'],
    reviewedAt: '2026-12-18',
    relatedModules: ['spinal-cord', 'pathways', 'ans', 'neuropathology'],
  },
  {
    id: 'contusion-cerebral',
    name: 'Contusión cerebral',
    category: 'Traumatismos',
    definition:
      'Lesión traumática focal del parénquima encefálico (“hematoma/magulladura” cortical) con microhemorragias petequiales y necrosis tisular por impacto del cerebro contra las crestas óseas internas del cráneo.',
    classification:
      'Lesión de golpe (bajo el sitio de impacto) o de contragolpe (en el polo opuesto al impacto, frecuentemente más extensa en caídas hacia atrás).',
    epidemiology:
      'Frecuente en TCE moderados y graves (20–30 % de los casos); a menudo coexiste con hematoma subdural o HSA traumática.',
    etiology:
      'Desaceleración brusca con choque de los polos cerebrales contra las superficies irregulares del piso anterior y medio de la base del cráneo.',
    riskFactors: [
      'Caídas y colisiones vehiculares',
      'Anticoagulación o trastornos de la coagulación (favorecen “florecimiento” hemorrágico)',
      'Consumo de alcohol y edad avanzada',
    ],
    pathophysiology:
      'Ruptura de vasos piales y capilares en las crestas de las circunvoluciones corticales, con necrosis isquémica local y alta propensión a expandirse (“blossoming”) y desarrollar edema vasogénico máximo entre 24 y 72 horas postrauma.',
    affectedAnatomy: [
      'Polos frontales y corteza orbitofrontal',
      'Polos temporales y superficie temporal inferior',
      'Polos occipitales (menos frecuente)',
    ],
    atlasQuery: 'Temporal pole',
    manifestations: [
      'Alteración del estado de alerta, agitación o desinhibición (contusiones frontales)',
      'Afasia, confusión o déficit de memoria (contusiones temporales)',
      'Cefalea, vómitos y empeoramiento diferido a las 24–72 h por edema',
      'Crisis epilépticas postraumáticas tempranas o tardías',
    ],
    diagnostics:
      'TC craneal sin contraste urgente (focos hiperdensos heterogéneos en “sal y pimienta” rodeados de edema hipodenso en polos frontotemporales); suele requerir TC de control para vigilar progresión hemorrágica.',
    differentials: [
      'Hemorragia intracerebral espontánea (no traumática)',
      'Infarto hemorrágico o trombosis venosa cerebral',
      'Tumor cerebral con sangrado',
    ],
    managementPrinciples:
      'Vigilancia neurológica seriada (UCI en moderadas/graves), corrección de coagulopatías, control de presión intracraneal, prevención de lesiones secundarias y valoración neuroquirúrgica de evacuación o craniectomía si hay expansión refractaria con efecto de masa.',
    complications: [
      'Expansión hemorrágica tardía (“florecimiento”) y edema cerebral',
      'Herniación cerebral',
      'Epilepsia postraumática y cambios crónicos ejecutivos o conductuales',
    ],
    prognosis:
      'Variable según tamaño, localización, expansión y Glasgow inicial; las contusiones frontales pueden dejar secuelas neuroconductuales sutiles pese a buena recuperación motora.',
    academicCase:
      'Adulto de 50 años que cae hacia atrás golpeándose el occipucio; inicialmente Glasgow 13 y confuso. La TC craneal revela focos hiperdensos en “sal y pimienta” en ambos polos frontales y temporales por mecanismo de contragolpe.',
    evidence: 'consolidada',
    refIds: ['nbk-557861', 'nbk-513298', 'nbk-559173'],
    reviewedAt: '2026-12-18',
    relatedModules: ['neuroradiology', 'cognition', 'neuro-clinic', 'neuropathology'],
  },

  // === TRASTORNOS DEL SUEÑO (5) ===
  {
    id: 'insomnio-cronico',
    name: 'Insomnio crónico',
    category: 'Trastornos del sueño',
    definition:
      'Trastorno del sueño definido por dificultad persistente para iniciar o mantener el sueño, o despertar precoz, que ocurre al menos 3 noches por semana durante ≥3 meses pese a oportunidad adecuada, generando deterioro diurno.',
    classification:
      'Crónico (≥3 meses) frente a corto plazo/agudo (<3 meses); aislado o comórbido con trastornos psiquiátricos, médicos o de otros ritmos del sueño.',
    epidemiology:
      'Trastorno del sueño más prevalente: afecta al 6–10 % de la población adulta de forma crónica; más común en mujeres y adultos mayores.',
    etiology:
      'Modelo biopsicosocial de las “3P”: factores predisponentes (hiperactivación, genética), precipitantes (estrés, duelo, enfermedad) y perpetuantes (hábitos inadecuados, ansiedad anticipatoria en la cama).',
    riskFactors: [
      'Estrés crónico, ansiedad y depresión',
      'Horarios irregulares, trabajo por turnos y exposición nocturna a pantallas',
      'Cafeína, alcohol, nicotina y ciertos fármacos',
      'Dolor crónico, edad avanzada y sexo femenino',
    ],
    pathophysiology:
      'Estado de hiperactivación fisiológica y cognitiva nocturna (aumento del tono simpático, eje HHA y actividad beta cortical) que impide la transición fluida entre vigilia y sueño NREM descrita en el modelo de dos procesos (homeostático S y circadiano C).',
    affectedAnatomy: [
      'Área preóptica ventrolateral (VLPO) y núcleo supraquiasmático',
      'Sistema activador reticular ascendente y locus coeruleus',
      'Corteza prefrontal y amígdala',
    ],
    atlasQuery: 'Anterior hypothalamus',
    manifestations: [
      'Latencia prolongada para dormir, despertares frecuentes o despertar muy temprano',
      'Fatiga diurna, irritabilidad y deterioro de atención o memoria',
      'Preocupación excesiva respecto al sueño y condicionamiento negativo con la cama',
      'Menor rendimiento académico/laboral y cefaleas tensionales',
    ],
    diagnostics:
      'Esencialmente clínico mediante entrevista estructurada y diario de sueño de 1–2 semanas, excluyendo apnea obstructiva del sueño, piernas inquietas o depresión. La polisomnografía NO está indicada de rutina en insomnio no complicado.',
    differentials: [
      'Apnea obstructiva del sueño',
      'Síndrome de piernas inquietas',
      'Trastornos del ritmo circadiano (fase retrasada)',
      'Depresión mayor, hipertiroidismo y privación voluntaria de sueño',
    ],
    managementPrinciples:
      'La terapia cognitivo-conductual para el insomnio (TCC-I: control de estímulos, restricción controlada del sueño, reestructuración cognitiva e higiene del sueño) es la PRIMERA LÍNEA recomendada. Cualquier farmacoterapia complementaria debe ser temporal, individualizada y supervisada.',
    complications: [
      'Mayor riesgo de depresión, ansiedad e ideación suicida',
      'Incremento de riesgo hipertensivo y cardiometabólico',
      'Accidentes laborales/viales y dependencia por automedicación con sedantes',
    ],
    prognosis:
      'Alta tasa de mejoría duradera con TCC-I; tiende a fluctuar o persistir sin abordar los factores perpetuantes.',
    academicCase:
      'Profesional de 36 años con 6 meses de dificultad para conciliar el sueño cuatro noches por semana, revisando el reloj y sintiendo fatiga y fallos de atención durante el día. Sin ronquidos ni inquietud en piernas; se inicia TCC-I.',
    evidence: 'consolidada',
    refIds: ['ninds-sleep', 'nbk-551680', 'pmid-7185792'],
    reviewedAt: '2026-12-18',
    relatedModules: ['sleep-lab', 'mind-x', 'neuropharmacology', 'neuropathology'],
  },
  {
    id: 'narcolepsia-tipo-1',
    name: 'Narcolepsia tipo 1',
    category: 'Trastornos del sueño',
    definition:
      'Trastorno neurológico crónico de hipersomnolencia central causado por pérdida selectiva de neuronas productoras de hipocretina (orexina), caracterizado por somnolencia diurna excesiva y cataplejía.',
    classification:
      'Narcolepsia tipo 1 (con cataplejía y/o hipocretina-1 baja en LCR) frente a tipo 2 (sin cataplejía ni déficit demostrado de hipocretina).',
    epidemiology:
      'Prevalencia de 25–50 por 100 000 habitantes; suele debutar en la adolescencia o adultez temprana (10–25 años).',
    etiology:
      'Destrucción autoinmune probable de las neuronas orexinérgicas del hipotálamo lateral en individuos genéticamente susceptibles (>98 % porta HLA-DQB1*06:02), desencadenada por infecciones respiratorias (p. ej., influenza).',
    riskFactors: [
      'Alelo HLA-DQB1*06:02',
      'Infecciones previas (estreptococo, influenza)',
      'Adolescencia y adultez joven',
    ],
    pathophysiology:
      'La pérdida de orexina/hipocretina desestabiliza el “interruptor” flip-flop sueño-vigilia, provocando intrusiones rápidas de elementos del sueño REM (atonía muscular, ensoñaciones) en la vigilia y fragmentación del sueño nocturno.',
    affectedAnatomy: [
      'Hipotálamo lateral (neuronas de orexina/hipocretina)',
      'Núcleos monoaminérgicos del tronco encefálico (locus coeruleus, rafe)',
      'Circuitos pontomedulares generadores de sueño REM',
    ],
    atlasQuery: 'Lateral hypothalamus',
    manifestations: [
      'Somnolencia diurna excesiva irreprimible (ataques de sueño reparadores)',
      'Cataplejía: pérdida súbita y bilateral del tono muscular desencadenada por emociones intensas (risa), con conciencia preservada',
      'Alucinaciones hipnagógicas/hipnopómpicas (al dormir o despertar)',
      'Parálisis del sueño y sueño nocturno fragmentado',
    ],
    diagnostics:
      'Polisomnografía nocturna (descarta AOS) seguida de prueba de latencias múltiples del sueño (latencia media ≤8 min y ≥2 inicios en sueño REM —SOREMP—), o medición de hipocretina-1 en LCR (≤110 pg/mL).',
    differentials: [
      'Privación crónica de sueño y apnea obstructiva del sueño',
      'Hipersomnia idiopática y narcolepsia tipo 2',
      'Crisis atónicas o síncope (en diferencial de cataplejía)',
      'Narcolepsia secundaria a lesiones hipotalámicas (NMOSD, tumores)',
    ],
    managementPrinciples:
      'Siestas cortas programadas, higiene del sueño y apoyo escolar/laboral (seguridad vial). La farmacoterapia especializada se orienta a promover la vigilia (modafinilo, solriamfetol, pitolisant) y controlar la cataplejía y sueño nocturno (oxibatos, venlafaxina/ISRS), siempre bajo control médico.',
    complications: [
      'Accidentes de tránsito y lesiones por caídas catapléjicas',
      'Aumento de peso, pubertad precoz en niños y deterioro académico',
      'Depresión, ansiedad y estigma social',
    ],
    prognosis:
      'Trastorno de por vida no progresivo ni degenerativo; con diagnóstico oportuno y manejo combinado se logra una vida funcional plena.',
    academicCase:
      'Adolescente de 17 años con somnolencia diurna irresistible durante clases, parálisis transitoria al despertar y episodios en los que “se le doblan las rodillas” al reír a carcajadas sin perder el conocimiento. La prueba de latencias múltiples confirma latencia de 3 minutos y 3 SOREMP.',
    evidence: 'consolidada',
    refIds: ['ninds-sleep', 'nbk-526132', 'nbk-537023', 'nbk-539894'],
    reviewedAt: '2026-12-18',
    relatedModules: ['sleep-lab', 'deep-anatomy', 'neurochemistry', 'neuropathology'],
  },
  {
    id: 'apnea-obstructiva-sueno',
    name: 'Apnea obstructiva del sueño (AOS)',
    category: 'Trastornos del sueño',
    definition:
      'Trastorno respiratorio del sueño caracterizado por episodios repetidos de colapso completo (apnea) o parcial (hipopnea) de la vía aérea superior durante el sueño, con hipoxemia intermitente y microdespertares.',
    classification:
      'Según índice de apnea-hipopnea (IAH) en adultos: leve (5–14/h), moderada (15–29/h) y grave (≥30/h).',
    epidemiology:
      'Muy frecuente y subdiagnosticada: afecta al 10–30 % de los adultos según criterios y edad; predomina en varones y aumenta tras la menopausia.',
    etiology:
      'Estrechamiento anatómico faríngeo combinado con pérdida fisiológica del tono de los músculos dilatadores de la vía aérea superior durante el sueño (especialmente REM).',
    riskFactors: [
      'Obesidad y perímetro cervical aumentado',
      'Retrognatia, hipertrofia amigdalina (principal causa en niños) y macroglosia',
      'Edad avanzada y sexo masculino',
      'Alcohol, sedantes y tabaquismo',
    ],
    pathophysiology:
      'Los esfuerzos inspiratorios contra una faringe colapsada provocan desaturación de oxígeno, hipercapnia y picos de activación simpática que desencadenan microdespertares para reabrir la vía aérea, fragmentando la arquitectura del sueño.',
    affectedAnatomy: [
      'Faringe y musculatura dilatadora de la vía aérea superior',
      'Centros respiratorios bulbares y quimiorreceptores',
      'Sistema nervioso autónomo simpático y corteza frontal (consecuencia)',
    ],
    atlasQuery: 'Medulla oblongata',
    manifestations: [
      'Ronquido intenso y habitual con pausas respiratorias presenciadas',
      'Despertares con sensación de ahogo o jadeo',
      'Somnolencia diurna excesiva y sueño no reparador',
      'Cefalea matutina, sequedad bucal, nicturia y fallos de concentración',
    ],
    diagnostics:
      'Polisomnografía nocturna (estándar de referencia) o poligrafía respiratoria domiciliaria en pacientes seleccionados con alta probabilidad clínica, calculando el IAH y saturación nocturna.',
    differentials: [
      'Apnea central del sueño (sin esfuerzo respiratorio)',
      'Síndrome de hipoventilación por obesidad',
      'Insomnio crónico, narcolepsia e hipotiroidismo',
    ],
    managementPrinciples:
      'Presión positiva continua en la vía aérea (CPAP) como tratamiento de primera línea en AOS moderada-grave o sintomática. Medidas complementarias: pérdida ponderal, evitar alcohol/sedantes nocturnos, terapia posicional, dispositivos de avance mandibular y cirugía (adenoamigdalectomía en niños).',
    complications: [
      'Hipertensión arterial resistente, fibrilación auricular y cardiopatía isquémica',
      'Mayor riesgo de ACV isquémico y diabetes tipo 2',
      'Accidentes viales por somnolencia y deterioro cognitivo',
    ],
    prognosis:
      'La adherencia constante a CPAP y control de peso revierten la somnolencia, mejoran la calidad de vida y reducen el riesgo cardiovascular.',
    academicCase:
      'Varón de 53 años con obesidad e hipertensión de difícil control cuya pareja refiere ronquidos intensos y pausas respiratorias seguidas de resoplidos; presenta cefalea al despertar y somnolencia al conducir. La polisomnografía muestra IAH de 38/h.',
    evidence: 'consolidada',
    refIds: ['ninds-sleep', 'nbk-526132', 'nbk-537023', 'nbk-499997'],
    reviewedAt: '2026-12-18',
    relatedModules: ['sleep-lab', 'ans', 'vascular', 'neuropathology'],
  },
  {
    id: 'trastorno-conducta-sueno-rem',
    name: 'Trastorno de conducta del sueño REM (TCSR)',
    category: 'Trastornos del sueño',
    definition:
      'Parasomnia caracterizada por la pérdida de la atonía muscular fisiológica del sueño REM, lo que lleva al paciente a escenificar físicamente sus sueños (frecuentemente vívidos o violentos).',
    classification:
      'Aislado (idiopático; considerado hoy un potente marcador prodrómico de alfa-sinucleinopatía) y secundario (asociado a antidepresivos, narcolepsia o lesiones pontinas).',
    epidemiology:
      'Prevalencia estimada de 0,5–1,2 % en mayores de 60 años; diagnóstico más frecuente en varones.',
    etiology:
      'Degeneración temprana de circuitos troncoencefálicos que inhiben las motoneuronas espinales durante el sueño REM; secundariamente inducido por ISRS/IRSN.',
    riskFactors: [
      'Edad >50 años y sexo masculino',
      'Uso de antidepresivos serotoninérgicos',
      'Narcolepsia tipo 1 y lesiones del tronco encefálico',
    ],
    pathophysiology:
      'Disfunción del núcleo sublaterodorsal (puente dorsal) y de sus proyecciones glicinérgicas/GABAérgicas hacia la médula ventromedial, impidiendo la hiperpolarización de las motoneuronas alfa durante el sueño REM.',
    affectedAnatomy: [
      'Tegmento pontino dorsal (núcleo sublaterodorsal)',
      'Bulbo raquídeo ventromedial',
      'Motoneuronas del asta anterior espinal (desinhibidas)',
    ],
    atlasQuery: 'Pons',
    manifestations: [
      'Vocalizaciones (gritos, risas) y movimientos complejos (puñetazos, patadas) en la segunda mitad de la noche',
      'Ojos cerrados durante el episodio; al despertar el paciente está alerta y recuerda el sueño con nitidez',
      'Ausencia de deambulación prolongada fuera de la cama (a diferencia del sonambulismo)',
      'Riesgo frecuente de lesiones al paciente o a su compañero de cama',
    ],
    diagnostics:
      'Video-polisomnografía obligatoria para demostrar sueño REM sin atonía (RSWA) y descartar imitadores (como apnea severa o epilepsia nocturna).',
    differentials: [
      'Parasomnias NREM (sonambulismo, terrores nocturnos: primera mitad de la noche, confusión y amnesia)',
      'Epilepsia del lóbulo frontal nocturna (estereotipada)',
      'Pseudo-TCSR por apnea obstructiva del sueño grave',
    ],
    managementPrinciples:
      'Prioridad inmediata: seguridad del dormitorio (retirar objetos duros/cortantes, acolchar bordes, colchón bajo o camas separadas). Revisar fármacos agravantes. Las opciones farmacológicas (melatonina o clonazepam con cautela en mayores/apnea) y el asesoramiento neurológico longitudinal se individualizan.',
    complications: [
      'Traumatismos, fracturas o laceraciones durante el sueño',
      'Conversión longitudinal a enfermedad de Parkinson, demencia con cuerpos de Lewy o atrofia multisistémica (>70–80 % a largo plazo en la forma aislada)',
    ],
    prognosis:
      'Los episodios suelen controlarse bien; en la forma aislada requiere seguimiento neurológico periódico por su estrecha asociación con sinucleinopatías.',
    academicCase:
      'Hombre de 64 años que a las 4:00 a. m. golpea la mesa de noche mientras grita; al ser despertado está orientado y relata que soñaba defenderse de un atacante. La video-polisomnografía documenta actividad electromiográfica sostenida en sueño REM.',
    evidence: 'consolidada',
    refIds: ['ninds-sleep', 'nbk-526132', 'nbk-537023', 'nbk-470193'],
    reviewedAt: '2026-12-18',
    relatedModules: ['sleep-lab', 'eeg-master', 'motor', 'neuropathology'],
  },
  {
    id: 'sindrome-piernas-inquietas',
    name: 'Síndrome de piernas inquietas',
    category: 'Trastornos del sueño',
    definition:
      'Trastorno sensitivomotor del sueño (enfermedad de Willis-Ekbom) definido por la necesidad imperiosa de mover las piernas, acompañada habitualmente de sensaciones molestas, que empeora en reposo y por la noche.',
    classification:
      'Primario (idiopático/familiar, inicio más temprano) y secundario (ferropenia, embarazo, insuficiencia renal crónica o fármacos).',
    epidemiology:
      'Prevalencia del 5–10 % en adultos (2–3 % clínicamente significativo); casi el doble en mujeres y aumenta con la edad.',
    etiology:
      'Susceptibilidad genética (genes MEIS1, BTBD9) vinculada a disfunción del metabolismo cerebral del hierro y de la neurotransmisión dopaminérgica.',
    riskFactors: [
      'Deficiencia de hierro (incluso sin anemia franca; ferritina baja)',
      'Embarazo (especialmente tercer trimestre)',
      'Enfermedad renal crónica avanzada y neuropatía periférica',
      'Antihistamínicos sedantes, antipsicóticos y ciertos antidepresivos',
    ],
    pathophysiology:
      'Déficit relativo de hierro en el SNC (cofactor de la tirosina hidroxilasa) que altera la homeostasis dopaminérgica diencefaloespinal (núcleo A11) y aumenta la excitabilidad glutamatérgica en la médula espinal con ritmo circadiano vespertino.',
    affectedAnatomy: [
      'Vía dopaminérgica hipotalamoespinal (A11)',
      'Ganglios basales y tálamo',
      'Circuitos sensitivomotores de la médula espinal',
    ],
    atlasQuery: 'Posterior hypothalamus',
    manifestations: [
      'Urgencia irresistible de mover las piernas (“hormigueo profundo”, tirantez o inquietud)',
      'Inicio o empeoramiento durante el reposo o inactividad',
      'Alivio parcial o total y transitorio al caminar o estirar',
      'Predominio claro al atardecer o por la noche, causando insomnio de conciliación',
    ],
    diagnostics:
      'Clínico (criterios URGE del IRLSSG). Determinar siempre ferritina sérica y saturación de transferrina, función renal y revisar medicación; la polisomnografía no es necesaria salvo duda diagnóstica.',
    differentials: [
      'Acatisia inducida por antipsicóticos (sin predominio nocturno ni alivio prolongado)',
      'Calambres musculares nocturnos',
      'Polineuropatía periférica y radiculopatía',
      'Insuficiencia venosa crónica',
    ],
    managementPrinciples:
      'Evaluar y corregir reservas de hierro cuando estén bajas, suspender desencadenantes (antihistamínicos, cafeína/alcohol nocturno) y aplicar higiene del sueño y ejercicio moderado. En casos moderados-graves, las guías actuales priorizan moduladores α2δ (gabapentina/pregabalina) frente a agonistas dopaminérgicos por riesgo de fenómeno de aumentación.',
    complications: [
      'Insomnio crónico grave y fatiga diurna',
      'Depresión y ansiedad',
      'Aumentación (empeoramiento paradójico y anticipación horaria) con agonistas dopaminérgicos',
    ],
    prognosis:
      'Las formas secundarias suelen remitir al corregir la causa (p. ej., tras el parto o reposición de hierro); el primario suele ser crónico pero controlable.',
    academicCase:
      'Mujer de 43 años con dificultad para dormirse por una sensación desagradable profunda en ambas pantorrillas cada noche al acostarse, que cede al levantarse a caminar. La ferritina sérica es de 22 ng/mL sin anemia.',
    evidence: 'consolidada',
    refIds: ['ninds-sleep', 'nbk-551680', 'nbk-539894'],
    reviewedAt: '2026-12-18',
    relatedModules: ['sleep-lab', 'sensory', 'neurochemistry', 'neuropathology'],
  },

  // === AUTOINMUNES (5) ===
  {
    id: 'encefalitis-anti-nmda',
    name: 'Encefalitis anti-receptor NMDA',
    category: 'Autoinmunes',
    definition:
      'Encefalitis autoinmune grave y potencialmente reversible mediada por autoanticuerpos IgG contra la subunidad GluN1 del receptor glutamatérgico NMDA de superficie neuronal.',
    classification:
      'Paraneoplásica (asociada clásicamente a teratoma ovárico en mujeres jóvenes), posinfecciosa (tras encefalitis por VHS-1) o idiopática.',
    epidemiology:
      'Encefalitis autoinmune mediada por anticuerpos mejor caracterizada; afecta predominantemente a niños y mujeres jóvenes (~80 % mujeres).',
    etiology:
      'Producción intratecal de anticuerpos anti-GluN1 inducida por tejido neural ectópico en teratomas o por liberación antigénica tras daño viral herpético.',
    riskFactors: [
      'Mujeres adolescentes y adultas jóvenes (teratoma ovárico)',
      'Antecedente reciente de encefalitis herpética (1–3 meses previos)',
      'Edad pediátrica (menor asociación tumoral)',
    ],
    pathophysiology:
      'Los anticuerpos entrecruzan e internalizan reversiblemente los receptores NMDA sinápticos (sin destruir masivamente la neurona), reduciendo la señalización NMDA en hipocampo, corteza prefrontal y tronco, lo que origina psicosis, catatonía, crisis y disautonomía.',
    affectedAnatomy: [
      'Hipocampo y corteza prefrontal',
      'Sistema límbico y ganglios basales',
      'Centros autonómicos y respiratorios del tronco encefálico',
    ],
    atlasQuery: 'Hippocampus',
    manifestations: [
      'Pródromo pseudogripal seguido de psicosis aguda, alucinaciones, agitación o catatonía',
      'Disfunción del lenguaje (ecolalia, mutismo) y amnesia rápida',
      'Crisis epilépticas y discinesias orofaciales/coreoatetosis',
      'Disautonomía grave (arritmias, fiebre, labilidad tensional) e hipoventilación central',
    ],
    diagnostics:
      'Detección de anticuerpos IgG anti-GluN1 en LCR (más sensible y específico que suero), pleocitosis linfocítica, EEG (patrón característico “extreme delta brush” en ~30 % de adultos graves) y búsqueda obligatoria de teratoma ovárico (ecografía/RM pélvica). La RM cerebral puede ser normal en >50 %.',
    differentials: [
      'Primer episodio psicótico primario o síndrome neuroléptico maligno',
      'Encefalitis viral (VHS-1)',
      'Otras encefalitis autoinmunes (anti-LGI1, anti-CASPR2)',
      'Intoxicación por drogas (fenciclidina, ketamina)',
    ],
    managementPrinciples:
      'Inicio precoz de inmunoterapia de primera línea (corticoides IV, inmunoglobulinas y/o plasmaféresis) y resección tumoral inmediata si existe teratoma. Ante respuesta insuficiente, escalar a segunda línea (rituximab/ciclofosfamida). Soporte prolongado en UCI y precaución con antipsicóticos.',
    complications: [
      'Hipoventilación central con ventilación mecánica prolongada',
      'Inestabilidad autonómica severa y paro cardíaco',
      'Estado epiléptico y recaídas (~12–25 %)',
    ],
    prognosis:
      'Alrededor del 75–80 % logra recuperación favorable tras meses de tratamiento y rehabilitación, especialmente con inicio temprano y resección del tumor.',
    academicCase:
      'Mujer de 22 años que tras una febrícula desarrolla en dos semanas paranoia, mutismo alternado con agitación, movimientos repetitivos de masticación, crisis tónico-clónicas y taquicardia lábil. El EEG muestra “extreme delta brush” y el LCR es positivo para anti-NMDA.',
    evidence: 'consolidada',
    refIds: ['nbk-539894', 'nbk-470162', 'nbk-563295'],
    reviewedAt: '2026-12-18',
    relatedModules: ['synapse', 'eeg-master', 'mind-x', 'neuropathology'],
  },
  {
    id: 'encefalitis-limbica-autoinmune',
    name: 'Encefalitis límbica autoinmune',
    category: 'Autoinmunes',
    definition:
      'Síndrome inflamatorio subagudo (<3 meses) que afecta selectivamente las estructuras del sistema límbico, causando déficit rápido de memoria de trabajo/episódica, crisis epilépticas y alteraciones psiquiátricas.',
    classification:
      'Según diana antigénica: anticuerpos de superficie celular (LGI1, CASPR2, GABABR, AMPAR —mejor respuesta a inmunoterapia) y anticuerpos intracelulares/onconeuronales (Hu, Ma2 —asociación tumoral muy alta).',
    epidemiology:
      'Afecta habitualmente a adultos de mediana edad y mayores (>45–50 años); anti-LGI1 es la segunda encefalitis autoinmune más común tras anti-NMDA.',
    etiology:
      'Autoinmunidad primaria o paraneoplásica (cáncer pulmonar de células pequeñas en anti-Hu/GABABR, timoma en anti-CASPR2, seminoma en anti-Ma2).',
    riskFactors: [
      'Edad >45 años y tabaquismo (formas paraneoplásicas)',
      'Neoplasia oculta (pulmón, timo, testículo, mama)',
      'Haplotipos HLA específicos (p. ej., en anti-LGI1)',
    ],
    pathophysiology:
      'Los anticuerpos de superficie alteran la función sináptica de forma potencialmente reversible; los onconeuronales intracelulares marcan una respuesta citotóxica mediada por linfocitos T CD8+ que causa pérdida neuronal irreversible.',
    affectedAnatomy: [
      'Hipocampos bilaterales',
      'Amígdalas cerebrales',
      'Corteza insular y cíngulo',
    ],
    atlasQuery: 'Hippocampus',
    manifestations: [
      'Amnesia anterógrada subaguda severa',
      'Crisis temporales y crisis distónicas faciobraquiales muy breves (típicas de anti-LGI1)',
      'Irritabilidad, depresión, alucinaciones o confusión',
      'Hiponatremia por SIADH frecuente en encefalitis anti-LGI1',
    ],
    diagnostics:
      'Criterios de Graus: clínica subaguda, RM cerebral con hiperintensidad bilateral en FLAIR/T2 de ambos lóbulos temporales mediales, LCR con pleocitosis o EEG temporal, panel de anticuerpos en suero/LCR y cribado oncológico dirigido (TC/PET).',
    differentials: [
      'Encefalitis herpética (habitualmente asimétrica y febril)',
      'Gliomatosis cerebral o glioma difuso temporal',
      'Encefalopatía de Wernicke y neurosífilis',
      'Demencia rápidamente progresiva (Creutzfeldt-Jakob)',
    ],
    managementPrinciples:
      'Tratar el tumor si se identifica e iniciar inmunoterapia temprana (corticoides, inmunoglobulinas, plasmaféresis; segunda línea si procede), tras excluir infección herpética. Las crisis distónicas faciobraquiales responden mejor a inmunoterapia que a anticrisis aislados.',
    complications: [
      'Déficit amnésico residual y epilepsia del lóbulo temporal',
      'Atrofia hipocampal bilateral',
      'Progresión tumoral en formas paraneoplásicas',
    ],
    prognosis:
      'Bueno en variantes de superficie celular (como anti-LGI1) con inmunoterapia precoz; reservado en formas mediadas por linfocitos T (anti-Hu).',
    academicCase:
      'Varón de 66 años con seis semanas de pérdida rápida de memoria reciente, hiponatremia de 126 mEq/L y decenas de sacudidas distónicas breves en la mitad izquierda de la cara y brazo. La RM muestra hiperintensidad bilateral hipocampal en FLAIR.',
    evidence: 'consolidada',
    refIds: ['nbk-470162', 'nbk-563295', 'ilae-2025'],
    reviewedAt: '2026-12-18',
    relatedModules: ['memory', 'neuroradiology', 'eeg-master', 'neuropathology'],
  },
  {
    id: 'vasculitis-primaria-snc',
    name: 'Vasculitis primaria del SNC',
    category: 'Autoinmunes',
    definition:
      'Trastorno inflamatorio raro, grave y heterogéneo caracterizado por inflamación y destrucción de las paredes de vasos sanguíneos pequeños y medianos exclusivos del encéfalo, la médula espinal y las leptomeninges.',
    classification:
      'Subtipos histológicos: granulomatosa (más común), linfocítica y necrotizante; también variante de vaso mediano (diagnosticada por angiografía) frente a vaso pequeño (requiere biopsia).',
    epidemiology:
      'Muy rara (~2,4 casos por millón de personas-año); pico alrededor de los 50 años, leve predominio masculino.',
    etiology:
      'Desconocida; se presume una respuesta autoinmune celular restringida a los vasos del SNC sin vasculitis sistémica ni infección.',
    riskFactors: [
      'Edad adulta media (aunque puede ocurrir en niños)',
      'Descartar siempre asociación previa con virus varicela-zóster o angiopatía amiloide',
    ],
    pathophysiology:
      'La infiltración inflamatoria transmural produce engrosamiento, necrosis y trombosis vascular o fragilidad mural, generando múltiples infartos isquémicos y ocasionales hemorragias en distintos estadios y territorios.',
    affectedAnatomy: [
      'Arterias leptomeníngeas y corticales de pequeño y mediano calibre',
      'Corteza cerebral y sustancia blanca subcortical multifocal',
      'Médula espinal (menos frecuente)',
    ],
    atlasQuery: 'Middle cerebral artery',
    manifestations: [
      'Cefalea crónica progresiva (no en trueno)',
      'Deterioro cognitivo subagudo y cambios de personalidad',
      'Ictus isquémicos o AIT recurrentes en múltiples territorios vasculares',
      'Crisis epilépticas y déficits focales; ausencia de fiebre sistémica o reactantes muy altos',
    ],
    diagnostics:
      'RM alterada en >95 % (infartos múltiples en distintos tiempos, microhemorragias, realce leptomeníngeo), LCR anormal en ~80–90 % (pleocitosis linfocítica e hiperproteinorraquia), angiografía (“aspecto en rosario”) y biopsia cerebral/leptomeníngea como estándar de oro para confirmar y excluir miméticos.',
    differentials: [
      'Síndrome de vasoconstricción cerebral reversible (RCVS: cefalea en trueno, LCR normal)',
      'Endocarditis infecciosa y vasculitis por VVZ o sífilis',
      'Vasculitis sistémicas (lupus, ANCA, Behçet) y linfoma intravascular',
      'Aterosclerosis intracraneal',
    ],
    managementPrinciples:
      'Tras excluir rigurosamente infecciones y RCVS, inducción inmunosupresora prolongada (corticoides combinados habitualmente con ciclofosfamida o rituximab) seguida de mantenimiento y seguimiento con RM.',
    complications: [
      'Ictus discapacitantes recurrentes y hemorragia intracerebral',
      'Demencia vascular',
      'Infecciones oportunistas por inmunosupresión intensa',
    ],
    prognosis:
      'Mejorado notablemente con inmunoterapia combinada; alrededor del 70–80 % responde o se estabiliza, aunque las recaídas son posibles.',
    academicCase:
      'Hombre de 51 años sin factores vasculares ni signos sistémicos con cuatro meses de cefalea progresiva, lentitud mental y dos episodios de focalidad en territorios arteriales distintos. La RM muestra infartos de varias edades y realce meníngeo; el LCR presenta 45 linfocitos/μL.',
    evidence: 'consolidada',
    refIds: ['nbk-499997', 'nbk-534861', 'openstax-13-3'],
    reviewedAt: '2026-12-18',
    relatedModules: ['vascular', 'neuroradiology', 'neuropathology'],
  },
  {
    id: 'sindrome-persona-rigida',
    name: 'Síndrome de persona rígida',
    category: 'Autoinmunes',
    definition:
      'Trastorno neuroinmunológico raro caracterizado por rigidez muscular progresiva y fluctuante de predominio axial y proximal acompañada de espasmos dolorosos desencadenados por estímulos sensoriales o emocionales.',
    classification:
      'Clásico, síndrome de miembro rígido (focal), encefalomielitis progresiva con rigidez y mioclonías (PERM) y variante paraneoplásica.',
    epidemiology:
      'Prevalencia estimada de 1–2 por millón; afecta más a mujeres (2:1) entre 30 y 60 años.',
    etiology:
      'Autoinmunidad contra proteínas de la sinapsis inhibitoria GABAérgica: anti-GAD65 (ácido glutámico descarboxilasa, ~60–80 %), anti-receptor de glicina (PERM) o anti-anfifisina (paraneoplásico, cáncer de mama/pulmón).',
    riskFactors: [
      'Diabetes mellitus tipo 1, tiroiditis autoinmune o vitíligo',
      'Sexo femenino',
      'Neoplasia de mama o pulmón (en variante anti-anfifisina)',
    ],
    pathophysiology:
      'La inhibición de la síntesis de GABA (GAD65 convierte glutamato en GABA) o el bloqueo de receptores de glicina reduce la inhibición presináptica/postsináptica en médula espinal y tronco, provocando disparo continuo simultáneo de músculos agonistas y antagonistas.',
    affectedAnatomy: [
      'Interneuronas inhibitorias GABAérgicas de la médula espinal',
      'Tronco encefálico y cerebelo',
      'Musculatura paravertebral, abdominal y proximal de piernas',
    ],
    atlasQuery: 'Medulla oblongata',
    manifestations: [
      'Rigidez progresiva lumbar y abdominal con hiperlordosis fija',
      'Marcha rígida (“en soldado de plomo”) y caídas en bloque',
      'Espasmos dolorosos precipitados por ruidos súbitos, tacto o sobresaltos (desaparecen durante el sueño)',
      'Ansiedad anticipatoria y agorafobia secundarias',
    ],
    diagnostics:
      'Anticuerpos anti-GAD65 en títulos muy elevados en suero/LCR (mucho mayores que en diabetes tipo 1) y EMG que muestra actividad continua de unidades motoras normales en reposo en agonistas y antagonistas simultáneamente, que cede con benzodiacepinas.',
    differentials: [
      'Tétanos (inicio agudo, trismo)',
      'Mielopatía espástica, distonía o enfermedad de Parkinson',
      'Trastornos neurológicos funcionales',
      'Síndrome de Isaacs (neuromiotonía periférica)',
    ],
    managementPrinciples:
      'Manejo sintomático con potenciadores GABAérgicos (benzodiacepinas, baclofeno) combinado con inmunoterapia (inmunoglobulina IV, plasmaféresis o rituximab) y cribado tumoral cuando corresponda, además de fisioterapia suave.',
    complications: [
      'Fracturas por espasmos violentos o caídas',
      'Compromiso respiratorio por rigidez torácica',
      'Inmovilidad grave y disautonomía (especialmente en PERM)',
    ],
    prognosis:
      'Crónico y variable; la combinación de terapia sintomática e inmunomodulación mejora la movilidad y reduce los espasmos en muchos pacientes.',
    academicCase:
      'Mujer de 46 años con diabetes tipo 1 y tiroiditis que desarrolla rigidez lumbar progresiva, marcada hiperlordosis y espasmos dolorosos en piernas al escuchar ruidos fuertes. La EMG muestra activación continua simultánea de músculos agonistas y antagonistas y los anti-GAD65 están sumamente elevados.',
    evidence: 'consolidada',
    refIds: ['nbk-539894', 'nbk-544267', 'openstax-12-3'],
    reviewedAt: '2026-12-18',
    relatedModules: ['spinal-cord', 'neurochemistry', 'motor', 'neuropathology'],
  },
  {
    id: 'neurosarcoidosis',
    name: 'Neurosarcoidosis',
    category: 'Autoinmunes',
    definition:
      'Afectación del sistema nervioso central o periférico por sarcoidosis, enfermedad inflamatoria granulomatosa multisistémica caracterizada histológicamente por granulomas epitelioides no caseificantes.',
    classification:
      'Definitiva (biopsia neural), probable (sarcoidosis sistémica confirmada + síndrome neural compatible) o posible; formas meníngea, craneal, parenquimatosa, hipotalámico-hipofisaria, espinal y periférica.',
    epidemiology:
      'El compromiso neurológico clínicamente evidente ocurre en el 5–10 % de los pacientes con sarcoidosis, sobre todo adultos jóvenes y de mediana edad (25–45 años).',
    etiology:
      'Respuesta inmunitaria celular Th1 exagerada frente a un antígeno aún no identificado en individuos genéticamente predispuestos.',
    riskFactors: [
      'Sarcoidosis pulmonar o sistémica conocida',
      'Adultos jóvenes y predisposición genética/HLA',
    ],
    pathophysiology:
      'Acumulación de macrófagos activados, células gigantes multinucleadas y linfocitos T CD4+ formando granulomas no necrotizantes que infiltran leptomeninges basales, nervios craneales, parénquima perivascular e hipotálamo.',
    affectedAnatomy: [
      'Nervios craneales (especialmente facial VII —a menudo bilateral— y óptico II)',
      'Leptomeninges basales e hipotálamo/tallo hipofisario',
      'Médula espinal (mielitis longitudinalmente extensa) y nervios periféricos',
    ],
    atlasQuery: 'Facial nerve',
    manifestations: [
      'Neuropatías craneales (parálisis facial bilateral muy sugestiva, neuritis óptica)',
      'Meningitis crónica aséptica basal e hidrocefalia',
      'Disfunción neuroendocrina (diabetes insípida, hipopituitarismo)',
      'Mielopatía, lesiones cerebrales tipo masa, crisis o polineuropatía',
    ],
    diagnostics:
      'RM con contraste (realce leptomeníngeo basal, engrosamiento del tallo hipofisario o “signo del tridente” dorsal en médula), LCR (pleocitosis linfocítica, proteínas altas, ocasional hipoglucorraquia), búsqueda de afectación sistémica (TC tórax/PET para adenopatías hiliares) y biopsia tisular demostrando granulomas no caseificantes tras excluir tuberculosis y hongos.',
    differentials: [
      'Tuberculosis meníngea (granulomas caseificantes) y micosis',
      'Linfoma del SNC y meningitis carcinomatosa',
      'Esclerosis múltiple, NMOSD y enfermedad de Lyme',
      'Granulomatosis con poliangeítis y enfermedad relacionada con IgG4',
    ],
    managementPrinciples:
      'Corticoides sistémicos como primera línea; en casos moderados-graves, refractarios o para ahorrar esteroides se añaden inmunosupresores (metotrexato, azatioprina, micofenolato) y agentes anti-TNF (infliximab) bajo dirección especializada, siempre excluyendo tuberculosis latente antes.',
    complications: [
      'Hidrocefalia obstructiva y ceguera por neuropatía óptica',
      'Panhipopituitarismo y mielopatía crónica',
      'Recaídas frecuentes al suspender inmunosupresión',
    ],
    prognosis:
      'La parálisis facial aislada suele responder bien; el compromiso medular, meníngeo crónico o hipotalámico tiende a ser recurrente y requiere inmunoterapia prolongada.',
    academicCase:
      'Adulto de 35 años con parálisis facial periférica bilateral secuencial, cefalea y poliuria con sed intensa. La TC de tórax revela adenopatías hiliares bilaterales y la RM cerebral muestra realce leptomeníngeo basal y engrosamiento del tallo hipofisario.',
    evidence: 'consolidada',
    refIds: ['nbk-470353', 'nbk-459360', 'nbk-499849'],
    reviewedAt: '2026-12-18',
    relatedModules: ['cranial-nerves', 'neuroendocrinology', 'neuroradiology', 'neuropathology'],
  },

  // === METABÓLICAS (7) ===
  {
    id: 'encefalopatia-wernicke',
    name: 'Encefalopatía de Wernicke',
    category: 'Metabólicas',
    definition:
      'Urgencia neuro-metabólica aguda y potencialmente reversible causada por deficiencia grave de tiamina (vitamina B1), caracterizada por disfunción ocular, ataxia y confusión.',
    classification:
      'Fase aguda (encefalopatía de Wernicke) que, si no se trata oportunamente, puede progresar al síndrome amnésico crónico e irreversible de Korsakoff.',
    epidemiology:
      'Prevalencia en autopsias de 0,4–2,8 % (fuertemente subdiagnosticada en vida), mucho mayor en personas con trastorno por consumo de alcohol.',
    etiology:
      'Deficiencia de tiamina por ingesta insuficiente, malabsorción o aumento de la demanda metabólica (alcoholismo, cirugía bariátrica, hiperémesis gravídica, desnutrición severa).',
    riskFactors: [
      'Trastorno por consumo crónico de alcohol',
      'Cirugía bariátrica o gastrointestinal y vómitos prolongados',
      'Desnutrición grave, cáncer avanzado o ayuno prolongado',
      'Administración de glucosa intravenosa sin reposición previa de tiamina',
    ],
    pathophysiology:
      'La tiamina (pirofosfato) es cofactor esencial de enzimas del metabolismo de la glucosa (piruvato deshidrogenasa, alfa-cetoglutarato deshidrogenasa, transcetolasa). Su déficit bloquea la producción de ATP y genera estrés oxidativo y necrosis focal en estructuras diencefálicas y troncoencefálicas altamente metabólicas.',
    affectedAnatomy: [
      'Cuerpos mamilares (afectación más clásica)',
      'Tálamos dorsomediales',
      'Sustancia gris periacueductal y techo del cuarto ventrículo',
      'Vermis cerebeloso',
    ],
    atlasQuery: 'Mamillary body',
    manifestations: [
      'Encefalopatía: confusión, desorientación, apatía o estupor',
      'Disfunción oculomotora: nistagmo, parálisis del PC VI y oftalmoplejía conjugada',
      'Ataxia de la marcha y postura',
      'La tríada clásica completa solo aparece en ~10–30 % de los pacientes',
    ],
    diagnostics:
      'Diagnóstico eminentemente clínico (criterios de Caine: ≥2 de deficiencia dietética, signos oculares, disfunción cerebelosa o estado mental alterado); NUNCA retrasar la tiamina por esperar niveles séricos o RM. La RM muestra hiperintensidad simétrica en cuerpos mamilares, tálamos mediales y sustancia gris periacueductal.',
    differentials: [
      'Intoxicación o abstinencia alcohólica (delirium tremens)',
      'Encefalopatía hepática o hipoglucemia',
      'Ictus de tronco encefálico y encefalitis',
      'Síndrome de Miller Fisher',
    ],
    managementPrinciples:
      'Emergencia médica: reposición inmediata de tiamina por vía parenteral (NO oral en fase aguda por mala absorción) antes o simultáneamente con soluciones glucosadas, además de corrección de magnesio (cofactor necesario) y soporte nutricional.',
    complications: [
      'Síndrome de Wernicke-Korsakoff (amnesia anterógrada/retrógrada severa y confabulación)',
      'Hipotermia, hipotensión y coma',
      'Mortalidad del 15–20 % si no se trata',
    ],
    prognosis:
      'La oftalmoplejía mejora en horas a días con tiamina temprana; la ataxia y confusión se recuperan más lentamente. Si progresa a Korsakoff, la memoria rara vez se normaliza por completo.',
    academicCase:
      'Paciente de 47 años con alcoholismo severo y desnutrición que ingresa confuso, con nistagmo horizontal, limitación bilateral para abducir los ojos y marcha atáxica. La RM muestra hiperintensidad simétrica en cuerpos mamilares y región periacueductal.',
    evidence: 'consolidada',
    refIds: ['nbk-538496', 'openstax-13-2', 'nbk-557444'],
    reviewedAt: '2026-12-18',
    relatedModules: ['memory', 'deep-anatomy', 'neuro-clinic', 'neuropathology'],
  },
  {
    id: 'degeneracion-combinada-subaguda',
    name: 'Degeneración combinada subaguda (déficit de vitamina B12)',
    category: 'Metabólicas',
    definition:
      'Mielopatía metabólica subaguda producida por deficiencia de vitamina B12 (cobalamina), caracterizada por desmielinización selectiva de los cordones posteriores y los tractos corticoespinales laterales de la médula espinal.',
    classification:
      'Espectro neurológico del déficit de B12: mielopatía (degeneración combinada subaguda), polineuropatía periférica, neuropatía óptica y deterioro cognitivo/neuropsiquiátrico.',
    epidemiology:
      'Frecuente en adultos mayores (hasta 10–15 % con deficiencia bioquímica) y poblaciones con dietas restrictivas o malabsorción.',
    etiology:
      'Anemia perniciosa (gastritis autoinmune sin factor intrínseco), dieta vegana estricta sin suplementación, cirugía gástrica/ileal, enfermedad celíaca/Crohn, uso crónico de metformina/IBP o inhalación de óxido nitroso.',
    riskFactors: [
      'Gastritis atrófica autoinmune y edad avanzada',
      'Cirugía bariátrica o resección de íleon terminal',
      'Dieta vegana sin suplementos de B12',
      'Abuso recreativo de óxido nitroso (inactiva la B12)',
    ],
    pathophysiology:
      'La cobalamina es cofactor de la metilmalonil-CoA mutasa y la metionina sintasa; su déficit acumula ácido metilmalónico y altera la síntesis de ácidos grasos y metilación de la mielina, originando mielina inestable y degeneración esponjosa medular.',
    affectedAnatomy: [
      'Cordones posteriores (fascículos grácil y cuneiforme)',
      'Tractos corticoespinales laterales',
      'Nervios periféricos sensitivomotores y sustancia blanca cerebral',
    ],
    manifestations: [
      'Parestesias simétricas distales en pies y manos',
      'Pérdida precoz de sensibilidad vibratoria y propioceptiva (ataxia sensitiva y signo de Romberg)',
      'Debilidad espástica, signo de Babinski y reflejos variables (aumentados o abolidos si hay neuropatía)',
      'Fatiga, glositis y deterioro cognitivo; puede ocurrir SIN anemia megaloblástica',
    ],
    diagnostics:
      'Niveles séricos de vitamina B12; en valores limítrofes confirmar con ácido metilmalónico y homocisteína elevados. Hemograma (VCM alto no siempre presente). RM cervical: hiperintensidad en los cordones posteriores en T2 con el característico signo de la “V invertida”.',
    differentials: [
      'Déficit de cobre (fenocopia clínica y radiológica exacta)',
      'Tabes dorsal (neurosífilis: no afecta vía piramidal)',
      'Mielopatía cervical compresiva y esclerosis múltiple',
      'Ataxia de Friedreich',
    ],
    managementPrinciples:
      'Reposición urgente y supervisada de vitamina B12 (parenteral inicial en afectación neurológica o malabsorción), evitar suplementar ácido fólico aislado sin corregir B12 (corrige anemia pero enmascara y empeora el daño neurológico) y estudiar la causa.',
    complications: [
      'Ataxia severa permanente y pérdida de deambulación si se retrasa el tratamiento',
      'Demencia reversible/parcial y neuropatía óptica',
    ],
    prognosis:
      'Excelente si se trata tempranamente; la recuperación neurológica puede tardar meses y ser incompleta si la mielopatía lleva largo tiempo establecida.',
    academicCase:
      'Paciente de 67 años con parestesias en pies y manos, inestabilidad marcada al caminar en la oscuridad, pérdida vibratoria en tobillos, Romberg positivo y Babinski bilateral. La RM cervical muestra hiperintensidad dorsal en “V invertida” y ácido metilmalónico elevado.',
    evidence: 'consolidada',
    refIds: ['nbk-544267', 'nbk-542220', 'openstax-12-2'],
    reviewedAt: '2026-12-18',
    relatedModules: ['spinal-cord', 'sensory', 'pathways', 'neuropathology'],
  },
  {
    id: 'encefalopatia-hepatica',
    name: 'Encefalopatía hepática',
    category: 'Metabólicas',
    definition:
      'Disfunción encefálica reversible causada por insuficiencia hepática grave o derivación portosistémica, que abarca un espectro amplio desde alteraciones neuropsicológicas sutiles hasta el coma.',
    classification:
      'Tipo A (falla hepática aguda), tipo B (shunt portosistémico sin cirrosis) y tipo C (cirrosis). Gravedad clínica según criterios de West Haven (mínima y grados I a IV).',
    epidemiology:
      'Afecta al 30–40 % de los pacientes con cirrosis en algún momento de su evolución; es causa frecuente de hospitalización y reingreso.',
    etiology:
      'Acumulación de neurotoxinas intestinales no depuradas por el hígado (principalmente amoníaco), precipitada con frecuencia por hemorragia digestiva, infecciones, estreñimiento o hipopotasemia.',
    riskFactors: [
      'Cirrosis hepática avanzada y derivación portosistémica (TIPS)',
      'Hemorragia gastrointestinal alta e infecciones (peritonitis bacteriana espontánea)',
      'Estreñimiento, deshidratación, alcalosis e hipopotasemia',
      'Uso de sedantes (benzodiacepinas, opioides)',
    ],
    pathophysiology:
      'El exceso de amoníaco que cruza la barrera hematoencefálica es captado por astrocitos y convertido en glutamina osmóticamente activa, provocando edema astrocítico (astrocitos de Alzheimer tipo II), neuroinflamación, estrés oxidativo y aumento del tono inhibitorio GABAérgico.',
    affectedAnatomy: [
      'Astrocitos cerebrales difusos (edema celular)',
      'Corteza cerebral y sistema activador reticular',
      'Ganglios basales (depósito de manganeso en cirrosis crónica)',
    ],
    atlasQuery: 'Globus pallidus',
    manifestations: [
      'Inversión del ritmo sueño-vigilia, irritabilidad y bradipsiquia (grado I)',
      'Letargo, desorientación, conducta inapropiada y asterixis (“flapping tremor”, grados II–III)',
      'Coma profundo y edema cerebral agudo en falla hepática fulminante (grado IV)',
      'Fetor hepático y signos de hipertensión portal',
    ],
    diagnostics:
      'Esencialmente clínico y de exclusión en paciente con hepatopatía; buscar activamente el factor precipitante (hemograma, electrolitos, función renal, cultivos/paracentesis). El amoníaco normal cuestiona el diagnóstico, pero no sirve para graduar gravedad. EEG: ondas trifásicas y enlentecimiento difuso.',
    differentials: [
      'Hematoma subdural crónico (alta frecuencia en cirróticos)',
      'Hipoglucemia, hiponatremia y uremia',
      'Encefalopatía de Wernicke o abstinencia alcohólica',
      'Meningitis o sepsis',
    ],
    managementPrinciples:
      'Identificar y corregir el precipitante de inmediato. Reducir la producción y absorción intestinal de amoníaco mediante disacáridos no absorbibles (lactulosa) y antibióticos no absorbibles (rifaximina) en prevención de recurrencias bajo guía médica. Evitar sedantes y monitorizar presión intracraneal en falla hepática aguda.',
    complications: [
      'Edema cerebral maligno y herniación (especialmente en falla hepática aguda)',
      'Aspiración bronquial y neumonía',
      'Caídas, accidentes viales y alta mortalidad a 1 año',
    ],
    prognosis:
      'Cada episodio es reversible, pero marca descompensación hepática avanzada y suele motivar evaluación para trasplante hepático.',
    academicCase:
      'Varón de 58 años con cirrosis y melenas recientes que acude somnoliento, desorientado en tiempo y con pérdida rítmica del tono al extender las muñecas (asterixis). La TC descarta sangrado intracraneal y el EEG muestra ondas trifásicas.',
    evidence: 'consolidada',
    refIds: ['nbk-563295', 'nbk-539894', 'openstax-12-2'],
    reviewedAt: '2026-12-18',
    relatedModules: ['eeg-master', 'histology', 'neuro-clinic', 'neuropathology'],
  },
  {
    id: 'enfermedad-wilson',
    name: 'Enfermedad de Wilson',
    category: 'Metabólicas',
    definition:
      'Trastorno hereditario autosómico recesivo del metabolismo del cobre caracterizado por acumulación tóxica progresiva de cobre en hígado, encéfalo (ganglios basales) y córnea; es una causa clave TRATABLE de trastornos del movimiento en jóvenes.',
    classification:
      'Presentación hepática (predomina en niños), neurológica o psiquiátrica (adolescentes y adultos jóvenes).',
    epidemiology:
      'Prevalencia clínica aproximada de 1 por cada 30 000 habitantes.',
    etiology:
      'Mutaciones bialélicas en el gen ATP7B (cromosoma 13q14), que codifica una ATPasa transportadora de cobre hepatocitaria necesaria para su excreción biliar y su incorporación a la ceruloplasmina.',
    riskFactors: [
      'Progenitores portadores de mutaciones en ATP7B (25 % de riesgo)',
      'Antecedente de hermano afectado (requiere cribado familiar obligatorio)',
      'Consanguinidad',
    ],
    pathophysiology:
      'El cobre se acumula inicialmente en hepatocitos provocando hepatitis y cirrosis; al saturarse, se libera a la circulación y se deposita en ganglios basales (putamen, globo pálido), tálamo, mesencéfalo y membrana de Descemet corneal, induciendo daño oxidativo y necrosis.',
    affectedAnatomy: [
      'Putamen y globo pálido (núcleo lenticular)',
      'Tálamo, mesencéfalo y cerebelo',
      'Membrana de Descemet corneal (anillos de Kayser-Fleischer) e hígado',
    ],
    atlasQuery: 'Putamen',
    manifestations: [
      'Disartria, distonía (frecuente “sonrisa sardónica”), parkinsonismo y sialorrea',
      'Temblor asimétrico grueso o proximal “en batir de alas”',
      'Síntomas psiquiátricos precoces: deterioro escolar, depresión, impulsividad o psicosis',
      'Anillos de Kayser-Fleischer pardo-verdosos corneales (en >95 % de casos neurológicos) y hepatopatía',
    ],
    diagnostics:
      'Ceruloplasmina sérica baja, cobre urinario de 24 horas elevado, examen con lámpara de hendidura (anillos de Kayser-Fleischer), RM cerebral (hiperintensidad en putamen y “signo de la cara de panda gigante” en mesencéfalo) y prueba genética ATP7B.',
    differentials: [
      'Enfermedad de Parkinson juvenil y enfermedad de Huntington',
      'Corea de Sydenham y distonías primarias',
      'Trastornos psiquiátricos primarios y hepatopatías crónicas',
    ],
    managementPrinciples:
      'Tratamiento de por vida orientado a balance negativo de cobre: agentes quelantes (trientina, D-penicilamina) o sales de zinc (bloquean absorción intestinal), vigilando empeoramiento neurológico paradójico inicial. El trasplante hepático corrige el defecto metabólico en falla hepática fulminante o refractaria. Cribado de familiares de primer grado.',
    complications: [
      'Cirrosis, insuficiencia hepática aguda y anemia hemolítica Coombs negativa',
      'Distonía incapacitante, disfagia y psicosis severa',
      'Muerte segura sin tratamiento',
    ],
    prognosis:
      'Excelente supervivencia y prevención de discapacidad si se diagnostica y trata precozmente (especialmente en fase presintomática); los déficits neurológicos avanzados pueden ser parcialmente reversibles.',
    academicCase:
      'Joven de 20 años con transaminasas levemente elevadas, descenso académico, habla arrastrada y temblor amplio “en batir de alas” al sostener los brazos extendidos. La lámpara de hendidura detecta anillos corneales pardo-dorados y la ceruloplasmina es muy baja.',
    evidence: 'consolidada',
    refIds: ['nbk-470193', 'openstax-13-2', 'ninds-brain'],
    reviewedAt: '2026-12-18',
    relatedModules: ['deep-anatomy', 'motor', 'neuroradiology', 'neuropathology'],
  },
  {
    id: 'mielinolisis-central-pontina',
    name: 'Mielinólisis central pontina (desmielinización osmótica)',
    category: 'Metabólicas',
    definition:
      'Trastorno agudo, no inflamatorio y desmielinizante del SNC (síndrome de desmielinización osmótica) desencadenado clásicamente por la corrección excesivamente rápida de una hiponatremia crónica.',
    classification:
      'Mielinólisis central pontina (base del puente) y mielinólisis extrapontina (tálamo, ganglios basales, cerebelo o corteza).',
    epidemiology:
      'Infrecuente y en gran medida prevenible; ocurre casi siempre en pacientes hospitalizados vulnerables tras corrección rápida del sodio sérico.',
    etiology:
      'Ascenso demasiado rápido de la natremia en hiponatremia crónica (>48 horas de duración), frecuentemente en contexto de alcoholismo o desnutrición.',
    riskFactors: [
      'Corrección rápida de hiponatremia crónica grave',
      'Trastorno por consumo de alcohol y cirrosis/trasplante hepático',
      'Desnutrición, quemaduras graves e hipopotasemia concomitante',
    ],
    pathophysiology:
      'En hiponatremia crónica, el cerebro se adapta perdiendo osmolitos orgánicos; si el sodio plasmático sube de golpe, el agua sale bruscamente de astrocitos y oligodendrocitos, causando encogimiento celular, estrés osmótico, ruptura de la barrera hematoencefálica y desmielinización con preservación relativa de los axones.',
    affectedAnatomy: [
      'Base central del puente (tractos corticobulbares y corticoespinales)',
      'Tálamos y ganglios basales (forma extrapontina)',
      'Sustancia blanca cerebelosa',
    ],
    atlasQuery: 'Pons',
    manifestations: [
      'Curso bifásico típico: mejoría inicial al corregir el sodio seguida 2–6 días después de deterioro neurológico',
      'Disartria, disfagia y tetraparesia progresiva (inicialmente flácida, luego espástica)',
      'Síndrome de enclaustramiento (“locked-in”): paciente consciente que solo mueve ojos verticalmente y parpadea',
      'Parkinsonismo, distonía o cambios conductuales en afectación extrapontina',
    ],
    diagnostics:
      'Antecedente claro de corrección rápida de hiponatremia más RM cerebral (hiperintensidad simétrica en T2/FLAIR en el centro del puente con forma de “tridente” que respeta la periferia). La RM puede tardar 1–2 semanas en positivizarse.',
    differentials: [
      'Infarto pontino por oclusión basilar',
      'Glioma de tronco encefálico',
      'Esclerosis múltiple o encefalitis de tronco',
      'Encefalopatía de Wernicke',
    ],
    managementPrinciples:
      'La prevención es fundamental: en hiponatremia crónica los equipos médicos siguen límites estrictos de corrección diaria de sodio y reponen potasio (bajo monitorización hospitalaria estrecha). Si ocurre sobrecorrección o síntomas tempranos, el especialista puede emplear estrategias protocolizadas de re-descenso controlado del sodio y soporte intensivo.',
    complications: [
      'Síndrome de enclaustramiento y tetraplejia',
      'Neumonía por aspiración, tromboembolismo y dependencia ventilatoria',
      'Secuelas motoras o cognitivas permanentes',
    ],
    prognosis:
      'Tradicionalmente considerado casi siempre fatal, hoy con cuidados de soporte y rehabilitación prolongada alrededor de la mitad sobrevive con recuperación funcional significativa o parcial.',
    academicCase:
      'Paciente de 55 años con alcoholismo e hiponatremia crónica de 108 mEq/L que fue corregida de forma excesivamente rápida; cuatro días después presenta disfagia, anartria y cuadriplejia, conservando alerta y parpadeo voluntario. La RM muestra lesión central pontina en “tridente”.',
    evidence: 'consolidada',
    refIds: ['openstax-12-2', 'openstax-13-2', 'nbk-513298'],
    reviewedAt: '2026-12-18',
    relatedModules: ['neuroradiology', 'histology', 'pathways', 'neuropathology'],
  },
  {
    id: 'hidrocefalia-obstructiva-normotensiva',
    name: 'Hidrocefalia obstructiva y normotensiva',
    category: 'Metabólicas',
    definition:
      'Acumulación anormal de líquido cefalorraquídeo con dilatación ventricular; incluye la forma obstructiva (bloqueo del flujo intraventricular con hipertensión intracraneal) y la hidrocefalia normotensiva del adulto (HNT, dilatación comunicante crónica con presión de apertura normal).',
    classification:
      'No comunicante/obstructiva (p. ej., estenosis del acueducto, tumores) y comunicante (p. ej., poshemorrágica, posmeningítica y HNT idiopática).',
    epidemiology:
      'La obstructiva ocurre a cualquier edad; la HNT afecta sobre todo a mayores de 65 años (0,2–3 % según cohorte) y es una causa potencialmente reversible de demencia.',
    etiology:
      'Obstructiva: estenosis acueductal, tumores, quistes coloides, malformación de Chiari/Dandy-Walker. HNT: idiopática (~50 %, dinámica pulsátil y reabsorción alteradas) o secundaria a HSA/meningitis/TCE previos.',
    riskFactors: [
      'Malformaciones congénitas y tumores de línea media/fosa posterior',
      'Hemorragia subaracnoidea, meningitis o TCE previos',
      'Edad >60 años (para HNT idiopática)',
    ],
    pathophysiology:
      'El desequilibrio entre producción (plexos coroideos), circulación y reabsorción (granulaciones aracnoideas) expande los ventrículos. En la HNT, el estiramiento crónico de las fibras periventriculares frontales que controlan piernas y vejiga explica la tríada clínica.',
    affectedAnatomy: [
      'Ventrículos laterales, tercer y cuarto ventrículo',
      'Acueducto de Silvio (mesencéfalo)',
      'Sustancia blanca periventricular frontal y corona radiada',
    ],
    atlasQuery: 'Lateral ventricle',
    manifestations: [
      'Obstructiva aguda: cefalea intensa, vómitos, papiledema, parálisis de la mirada hacia arriba (Parinaud) y letargo',
      'Lactantes: macrocefalia, fontanela tensa y ojos “en sol poniente”',
      'HNT (tríada de Hakim-Adams): marcha magnética de pasos cortos (más precoz y característica), incontinencia urinaria y deterioro cognitivo subcortical',
    ],
    diagnostics:
      'TC/RM cerebral (ventriculomegalia con índice de Evans >0,3; en HNT, desproporción respecto a la atrofia cortical y ángulo calloso agudo, diferenciándola de ventriculomegalia ex vacuo). En HNT, prueba de punción lumbar evacuadora (“tap test”) para comprobar mejoría transitoria de la marcha.',
    differentials: [
      'Atrofia cerebral ex vacuo (Alzheimer y demencias)',
      'Enfermedad de Parkinson y parkinsonismo vascular',
      'Estenosis espinal lumbar y pseudotumor cerebri',
    ],
    managementPrinciples:
      'La hidrocefalia obstructiva aguda es emergencia neuroquirúrgica (drenaje ventricular externo, ventriculostomía endoscópica del tercer ventrículo o resección de la causa). En HNT con respuesta confirmada al tap test, derivación ventriculoperitoneal programable con seguimiento.',
    complications: [
      'Herniación cerebral aguda en la forma obstructiva',
      'Disfunción, infección o sobredrenaje (hematoma subdural) de la derivación',
      'Caídas recurrentes y demencia progresiva',
    ],
    prognosis:
      'En la HNT bien seleccionada, la marcha es el síntoma que más mejora tras la derivación (~70–80 %); la incontinencia y la cognición muestran respuesta más variable.',
    academicCase:
      'Adulto de 74 años con un año de marcha lenta “con los pies pegados al suelo”, urgencia urinaria y lentitud cognitiva. La RM muestra ventriculomegalia desproporcionada a los surcos corticales; tras un tap test, su velocidad de marcha mejora claramente.',
    evidence: 'consolidada',
    refIds: ['nbk-560875', 'openstax-13-3', 'nbk-557444'],
    reviewedAt: '2026-12-18',
    relatedModules: ['csf', 'neuroradiology', 'neuro-clinic', 'neuropathology'],
  },
  {
    id: 'hipoglucemia-neurologica',
    name: 'Hipoglucemia con afectación neurológica',
    category: 'Metabólicas',
    definition:
      'Urgencia metabólica aguda en la que el descenso crítico de la glucosa plasmática provoca neuroglucopenia con síntomas confusionales, focales (imitador clásico de ictus), crisis epilépticas o coma.',
    classification:
      'Tríada de Whipple (síntomas compatibles, glucemia baja documentada —usualmente <70 mg/dL, neuroglucopenia típica <54 mg/dL— y resolución tras normalizar la glucosa).',
    epidemiology:
      'Una de las urgencias neurológicas reversibles más frecuentes, especialmente en personas con diabetes tratadas con insulina o sulfonilureas.',
    etiology:
      'Exceso de insulina o secretagogos, ayuno o ejercicio sin ajuste, sepsis, insuficiencia hepática o renal, alcoholismo e insulinoma.',
    riskFactors: [
      'Diabetes mellitus en tratamiento con insulina o sulfonilureas',
      'Insuficiencia renal o hepática y sepsis',
      'Edad avanzada, desnutrición y consumo de alcohol en ayunas',
      'Betabloqueadores no selectivos (enmascaran síntomas adrenérgicos)',
    ],
    pathophysiology:
      'El cerebro carece de reservas significativas de glucógeno y depende de un aporte continuo de glucosa para generar ATP. Primero se activa la respuesta autonómica contrarreguladora (temblor, sudoración); al caer más, fallan las bombas Na+/K+ corticales, causando neuroglucopenia, excitotoxicidad y potencial necrosis laminar.',
    affectedAnatomy: [
      'Corteza cerebral (alta vulnerabilidad metabólica)',
      'Hipocampo (sector CA1) y cuerpo estriado',
      'Cuerpo calloso (lesión transitoria del esplenio en RM)',
    ],
    atlasQuery: 'Hippocampus',
    manifestations: [
      'Autonómicos (alarma): diaforesis, temblor, palpitaciones, ansiedad y hambre',
      'Neuroglucopénicos: confusión, conducta errática, disartria, somnolencia y cefalea',
      'Déficits focales súbitos (hemiparesia o afasia que simulan ACV agudo)',
      'Crisis epilépticas, coma y muerte si no se revierte',
    ],
    diagnostics:
      'Glucemia capilar inmediata OBLIGATORIA ante todo déficit neurológico agudo, crisis o alteración del sensorio, confirmada por laboratorio venoso sin retrasar el tratamiento.',
    differentials: [
      'ACV isquémico agudo (regla clínica: “descartar hipoglucemia antes de trombólisis”)',
      'Intoxicación por alcohol/fármacos',
      'Crisis epiléptica y estado posictal',
      'Sepsis, meningitis o encefalopatía hepática',
    ],
    managementPrinciples:
      'Emergencia inmediata: en paciente consciente con vía aérea segura, carbohidratos de absorción rápida por vía oral; en alteración del sensorio, dextrosa intravenosa o glucagón intramuscular/intranasal según protocolo de urgencias (añadiendo tiamina previa si hay riesgo de alcoholismo/desnutrición). Monitorizar recurrencia y revisar causa.',
    complications: [
      'Lesión neuronal hipoglucémica irreversible y estado vegetativo',
      'Arritmias cardíacas, caídas y accidentes',
      'Hipoglucemia inadvertida por episodios repetidos',
    ],
    prognosis:
      'Reversión completa e inmediata en minutos cuando se trata a tiempo; la hipoglucemia grave y prolongada conlleva daño cerebral permanente o muerte.',
    academicCase:
      'Varón de 68 años con diabetes tipo 2 que ingresa por código ictus tras presentar hemiparesia derecha súbita, afasia y sudoración profusa. La glucemia capilar inmediata resulta en 34 mg/dL y el déficit desaparece por completo minutos después de revertir la hipoglucemia.',
    evidence: 'consolidada',
    refIds: ['nbk-499997', 'nbk-513298', 'nbk-430765'],
    reviewedAt: '2026-12-18',
    relatedModules: ['neuro-clinic', 'vascular', 'neuropathology'],
  },
];
