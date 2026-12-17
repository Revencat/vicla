/**
 * Contenido editorial de la web VELIA.
 * Separar el contenido de los componentes facilita el mantenimiento y la traducción.
 */

/**
 * Orden del menú: debe coincidir con el orden real de las secciones en la página
 * (ver src/App.jsx) para que el enlace activo avance y retroceda igual que el scroll.
 */
export const navItems = [
  { id: 'inicio', label: 'Inicio' },
  { id: 'empresa', label: 'Empresa' },
  { id: 'tecnologia', label: 'Tecnología' },
  { id: 'como-funciona', label: 'Cómo funciona' },
  { id: 'soluciones', label: 'Soluciones' },
  { id: 'plataforma', label: 'Plataforma' },
  { id: 'contacto', label: 'Contacto' },
]

export const visionPillars = [
  {
    index: '01',
    title: 'Modernización',
    text: 'Aprovechamos los vehículos que ya están en servicio para incorporarles capacidades autónomas.',
  },
  {
    index: '02',
    title: 'Automatización',
    text: 'Convertimos recorridos de limpieza convencionales en misiones que el vehículo puede ejecutar por sí mismo.',
  },
  {
    index: '03',
    title: 'Sostenibilidad',
    text: 'Ampliamos la vida útil de la flota municipal y evitamos la fabricación de vehículos nuevos.',
  },
]

export const technologies = [
  {
    id: 'ia',
    index: '01',
    title: 'Inteligencia artificial',
    short: 'Interpretación del entorno y decisiones de navegación.',
    description:
      'Sistemas capaces de interpretar el entorno, detectar situaciones y tomar decisiones de navegación.',
    detail:
      'El cerebro del vehículo combina en tiempo real la información de todos los sensores para comprender la escena, anticipar situaciones y decidir cómo continuar la ruta de limpieza con seguridad.',
    bullets: [
      'Fusión de datos de LiDAR, cámaras y posicionamiento',
      'Planificación y seguimiento de trayectorias',
      'Detección de situaciones anómalas y frenado preventivo',
      'Prioridad de paso a peatones y vehículos de emergencia',
    ],
  },
  {
    id: 'lidar',
    index: '02',
    title: 'Sensores LiDAR',
    short: 'Percepción láser del entorno en tiempo real.',
    description:
      'Tecnología láser para analizar el entorno y detectar obstáculos en tiempo real.',
    detail:
      'Los sensores LiDAR emiten pulsos láser y miden su retorno para construir una representación tridimensional y precisa de la calle: bordillos, mobiliario urbano, peatones, vehículos y cualquier obstáculo en la trayectoria.',
    bullets: [
      'Cobertura de 360° alrededor del vehículo',
      'Medición de distancias precisa con independencia de la luz',
      'Detección de obstáculos fijos y móviles',
      'Integración con el sistema de frenado de seguridad',
    ],
  },
  {
    id: 'vision',
    index: '03',
    title: 'Visión artificial',
    short: 'Reconocimiento de peatones, señales y entorno.',
    description:
      'Cámaras inteligentes que permiten reconocer peatones, vehículos, señales y elementos del entorno.',
    detail:
      'Las cámaras actúan como ojos del sistema: identifican usuarios de la vía, leen la señalización y reconocen el contexto de cada calle para complementar la información del LiDAR.',
    bullets: [
      'Detección y clasificación de peatones y vehículos',
      'Lectura de señales y marcas viales',
      'Reconocimiento de plazas de aparcamiento y contenedores',
      'Visión nocturna y con condiciones de baja visibilidad',
    ],
  },
  {
    id: 'gps',
    index: '04',
    title: 'GPS de alta precisión',
    short: 'Localización y seguimiento de rutas programadas.',
    description:
      'Sistemas de posicionamiento para localizar el vehículo y seguir rutas programadas.',
    detail:
      'La combinación de posicionamiento por satélite con correcciones de alta precisión y sensores inerciales permite al vehículo saber dónde está en cada momento y mantenerse fiel a la ruta definida.',
    bullets: [
      'Posicionamiento centimétrico con correcciones RTK',
      'Definición de rutas y zonas de trabajo',
      'Continuidad en calles estrechas o con poca cobertura',
      'Trazabilidad de cada recorrido de limpieza',
    ],
  },
  {
    id: 'conectividad',
    index: '05',
    title: 'Conectividad 4G/5G',
    short: 'Comunicación continua con el centro de supervisión.',
    description:
      'Comunicación entre el vehículo y el centro de supervisión para transmitir información en tiempo real.',
    detail:
      'El vehículo mantiene un enlace permanente con el centro de supervisión: telemetría, estado de sensores, posición y alertas viajan en tiempo real para que las personas puedan supervisar la operación.',
    bullets: [
      'Telemetría y vídeo en tiempo real',
      'Avisos instantáneos al centro de supervisión',
      'Actualizaciones de software a distancia',
      'Mecanismos de intervención remota de seguridad',
    ],
  },
  {
    id: 'software',
    index: '06',
    title: 'Software autónomo',
    short: 'La plataforma que integra y gobierna todo el sistema.',
    description:
      'Plataformas de control que integran los diferentes sistemas para gestionar la navegación y el funcionamiento del vehículo.',
    detail:
      'El software de VELIA orquesta todos los componentes: coordina la percepción, ejecuta la navegación, gestiona la rutina de limpieza y registra cada evento para su supervisión y mejora continua.',
    bullets: [
      'Arquitectura modular y actualizable',
      'Gestión de la rutina de cepillos y aspiración',
      'Registro de eventos e informes de servicio',
      'Modos de operación autónomo y supervisado',
    ],
  },
]

export const phases = [
  {
    index: '01',
    title: 'Análisis del vehículo',
    description:
      'Estudiamos el vehículo municipal para comprobar su compatibilidad con los sistemas de automatización.',
  },
  {
    index: '02',
    title: 'Integración tecnológica',
    description:
      'Instalamos los sensores, cámaras, ordenadores y componentes necesarios para la conducción autónoma.',
  },
  {
    index: '03',
    title: 'Configuración inteligente',
    description:
      'Integramos el software, configuramos las rutas y realizamos pruebas técnicas y de seguridad.',
  },
  {
    index: '04',
    title: 'Supervisión y funcionamiento',
    description:
      'El vehículo puede realizar recorridos autónomos en entornos autorizados, con supervisión humana y sistemas de intervención de seguridad.',
  },
]

export const solutions = [
  {
    id: 'adaptacion',
    index: '01',
    title: 'Adaptación de vehículos',
    description:
      'Modernizamos barredoras municipales existentes mediante la incorporación de tecnología autónoma.',
    detail:
      'Partimos de la máquina que ya trabaja en tu ciudad y la equipamos con el conjunto de sensores, cámaras, computación y actuadores que necesita para operar de forma autónoma en entornos autorizados.',
    bullets: [
      'Evaluación técnica de compatibilidad del vehículo',
      'Instalación de LiDAR, cámaras y unidad de cómputo',
      'Integración con los sistemas de dirección, freno y cepillos',
      'Puesta en servicio con pruebas de seguridad',
    ],
  },
  {
    id: 'supervision',
    index: '02',
    title: 'Supervisión inteligente',
    description:
      'Ofrecemos herramientas para consultar el estado, la ubicación y el funcionamiento de los vehículos.',
    detail:
      'Una plataforma digital pensada para que los responsables del servicio consulten en todo momento dónde está cada vehículo, qué está haciendo, cómo se encuentra y qué incidencias requieren atención.',
    bullets: [
      'Mapa de la ciudad con vehículos y rutas de limpieza',
      'Estado de cada vehículo y nivel de batería',
      'Alertas técnicas e historial de recorridos',
      'Informes de servicio para la toma de decisiones',
    ],
  },
  {
    id: 'mantenimiento',
    index: '03',
    title: 'Mantenimiento tecnológico',
    description:
      'Realizamos mantenimiento, actualizaciones y asistencia de los sistemas instalados.',
    detail:
      'Acompañamos al vehículo durante toda su vida útil: mantenimiento preventivo y correctivo de la instrumentación, actualizaciones de software y asistencia técnica especializada.',
    bullets: [
      'Diagnóstico remoto del estado de los sistemas',
      'Actualizaciones de software y calibración de sensores',
      'Mantenimiento preventivo planificado',
      'Soporte técnico especializado',
    ],
  },
]

export const benefits = [
  {
    index: '01',
    title: 'Aprovechamiento de vehículos existentes',
    description:
      'Damos una nueva vida tecnológica a las barredoras que ya forman parte de la flota municipal.',
  },
  {
    index: '02',
    title: 'Automatización de recorridos de limpieza',
    description:
      'El vehículo ejecuta los itinerarios programados con supervisión humana y sistemas de seguridad.',
  },
  {
    index: '03',
    title: 'Supervisión y control tecnológico',
    description:
      'Información en tiempo real del estado, la ubicación y el funcionamiento de cada vehículo.',
  },
  {
    index: '04',
    title: 'Modernización de los servicios municipales',
    description:
      'Impulsamos servicios de limpieza más eficientes, innovadores y orientados al futuro.',
  },
]

export const audiences = [
  {
    id: 'ayuntamientos',
    index: '01',
    title: 'Ayuntamientos',
    description:
      'Administraciones públicas interesadas en modernizar sus servicios municipales.',
    points: ['Modernización de la flota existente', 'Servicios de limpieza más eficientes', 'Proyectos de ciudad inteligente'],
  },
  {
    id: 'empresas',
    index: '02',
    title: 'Empresas de limpieza viaria',
    description:
      'Empresas concesionarias que gestionan flotas de vehículos de limpieza.',
    points: ['Nuevos servicios para licitaciones', 'Control y trazabilidad de la flota', 'Diferenciación tecnológica'],
  },
  {
    id: 'operadores',
    index: '03',
    title: 'Operadores de servicios urbanos',
    description:
      'Organizaciones encargadas del mantenimiento y limpieza de espacios públicos.',
    points: ['Optimización de recursos', 'Supervisión de la operación', 'Mantenimiento especializado'],
  },
]
