(() => {
  'use strict';

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isDesktop = window.innerWidth > 960;
  const maxDpr = window.innerWidth < 780 ? 1.5 : 2;
  const EASE_IN_OUT = 'cubic-bezier(0.77, 0, 0.175, 1)';

  /* =========================================================
     1. MULTINATIONAL CORPORATE COPY (ES NEUTRO + EN)
     ========================================================= */
  const i18n = {
    es: {
      nav_home: 'Inicio',
      nav_horizons: 'Horizontes',
      nav_manifesto: 'Manifiesto',
      nav_news: 'Comunicados',
      nav_contact: 'Contacto',
      back_home: '← Volver a Inicio',

      // Home Hero & Horizons
      prom_sys: 'Infraestructura de software accesible y escalable para modernizar la operación empresarial.',
      prom_res: 'Algoritmos de cómputo, simulación orbital y robótica adaptativa para la próxima era espacial.',
      cta_connect: 'Contacto',
      hz_l1: 'Una misma ingeniería.',
      hz_l2: 'Dos horizontes de impacto.',
      hs_title: 'Transformación digital al alcance de cada empresa.',
      hs_desc: 'Soluciones SaaS y sistemas operativos robustos diseñados para micro, pequeñas, medianas y grandes empresas en Guatemala y Latinoamérica.',
      hs_link: 'Explorar Nebula | Systems →',
      hr_title: 'Tecnología de frontera para la próxima era espacial.',
      hr_desc: 'Modelado computacional, simulación física y sistemas autónomos de misión crítica orientados a desafíos reales del sector espacial y climático.',
      hr_link: 'Explorar Nebula | Research →',

      // Manifesto
      man_label: 'Manifiesto Nebula',
      man_l1: 'La fe en el Dios Creador del universo',
      man_l2: 'es el fundamento que da propósito, orden',
      man_l3: 'y dirección a todo lo que construimos.',
      mt_1: '<strong>Integridad</strong> — Transparencia absoluta en cada arquitectura y acuerdo. Entregamos soluciones reales, claras y diseñadas para perdurar.',
      mt_2: '<strong>Estándar</strong> — El mismo rigor técnico que exige la investigación espacial respalda cada plataforma comercial que desplegamos.',
      mt_3: '<strong>Impacto</strong> — Impulsamos modelos accesibles y sostenibles para democratizar el software empresarial y multiplicar su impacto en la región.',

      // Home Systems & Research Previews
      sys_title: 'En operación activa: Crea Imagen',
      crea_alliance_link: 'Ver detalles de la alianza →',
      sys_open_view: 'Ver división Systems →',
      sc_sub: 'Academia de belleza y cosmetología · Operación activa',
      t_stu: 'Estudiantes',
      t_rec: 'Expedientes',
      t_hr: 'RRHH',
      t_inv: 'Inventarios',

      res_title: 'Líneas prioritarias de investigación.',
      res_open_view: 'Ver los 7 programas y archivo →',
      r1_t: 'Evaluación de riesgos en minería de asteroides',
      r1_p: 'Pipeline computacional para modelar alteración rotacional, fragmentación, polvo a hipervelocidad y desviación orbital en asteroides cercanos a la Tierra (NEAs). Difusión orientada a SWF, IISL y UN COPUOS.',
      r1_r: 'Lead · Rotation Speed Alteration Team',
      r2_t: 'AIoT para respuesta climática y monitoreo autónomo',
      r2_p: 'Integración de sensado terrestre IoT multiparamétrico, aprendizaje automático en el borde y observación satelital abierta de Sentinel-2 y Landsat 8/9 para detección ambiental temprana.',
      r2_r: 'Abstract arbitrado seleccionado · Paper ID 104418',
      r3_t: 'MARTY: Morfología adaptativa para robótica planetaria',
      r3_p: 'Marco computacional que redefine la morfología del robot como variable operacional dinámica en función de percepción RF, topografía, presupuesto energético y aprendizaje multiagente.',
      r3_r: 'Telecomunicaciones · Mecánica · Algoritmos',

      // Dedicated Systems View
      sv_h1: 'Infraestructura de software',
      sv_h2: 'accesible y escalable.',
      sv_lead: 'Diseñamos y operamos plataformas empresariales y soluciones SaaS construidas con rigor ingenieril para modernizar micro, pequeñas, medianas y grandes empresas en Guatemala y Latinoamérica.',
      sv_p1_t: 'Arquitectura modular unificada',
      sv_p1_p: 'Centralizamos operaciones dispersas —administración, expedientes, personal e inventarios— sobre modelos de datos consistentes, auditables y listos para crecer.',
      sv_p2_t: 'Interfaces claras de adopción inmediata',
      sv_p2_p: 'Priorizamos la claridad operativa y el rendimiento en escritorio y dispositivos móviles para que cada equipo trabaje con fluidez desde el primer día.',
      sv_p3_t: 'Modelo sostenible y transparente',
      sv_p3_p: 'Estructuramos licenciamiento y desarrollo a precios justos y sostenibles, acompañando el crecimiento de cada cliente con soporte técnico directo.',
      sv_case_kicker: 'Caso en producción activa',
      sv_case_title: 'Plataforma integral para Crea Imagen',
      sv_case_note: 'Arquitectura operativa diseñada a medida para integrar gestión académica, control interno de personal y seguimiento de insumos en una sola plataforma web segura.',
      sv_news_kicker: 'Sala de prensa · Nebula',
      sv_news_title: 'Comunicados y anuncios',
      sv_news_all: 'Ver todos los comunicados →',
      snr_badge: 'Comunicado Oficial',
      snr_ci_date: '28 dic 2026',
      snr_ci_t: 'Alianza comercial: Nebula y Academia Profesional Crea Imagen',
      snr_ci_p: 'Entrega de plataforma operativa integral en producción, adecuación de oficina principal y desarrollo de infraestructura local de monitoreo ONVIF.',
      snr_read: 'Leer →',
      sv_cta_t: 'Modernice la operación de su organización.',
      sv_cta_p: 'Conversemos sobre los requerimientos de su empresa para diseñar una arquitectura clara, escalable y sostenible.',
      sv_cta_btn: 'Solicitar conversación',

      // Dedicated Research View (7 verified programs 2024-2026)
      rv_h1: 'Investigación aplicada hacia',
      rv_h2: 'la próxima era espacial.',
      rv_lead: 'Archivo técnico de programas, simulaciones computacionales, ponencias arbitradas y campañas científicas desarrolladas entre 2024 y 2026 en ingeniería aeroespacial, robótica planetaria e inteligencia artificial aplicada.',
      rv_archive_kicker: 'Archivo científico · 2024–2026',
      rv_archive_count: '7 programas verificados',

      p1_t: 'Evaluación de riesgos en minería de asteroides y dinámica rotacional',
      p1_p: 'Pipeline computacional orientado a cuantificar amenazas orbitales derivadas de operaciones extractivas sobre asteroides cercanos a la Tierra (NEAs), generando evidencia técnica para discusión regulatoria ante Secure World Foundation (SWF), International Institute of Space Law (IISL) y UN COPUOS.',
      p1_r: 'Lead · Rotation Speed Alteration Team',
      p1_btn: 'Ver 4 vectores de riesgo +',
      p1_btn_close: 'Ocultar vectores −',
      p1_h1: '<strong>Alteración rotacional y fragmentación:</strong> modelado de torque aplicado, tasa de giro y estabilidad estructural bajo perturbaciones mecánicas.',
      p1_h2: '<strong>Generación de polvo a hipervelocidad:</strong> dispersión de partículas eyectadas y riesgo sobre activos orbitales circundantes.',
      p1_h3: '<strong>Inserción de desechos heliocéntricos:</strong> persistencia de escombros en trayectorias heliocéntricas tras operaciones de extracción.',
      p1_h4: '<strong>Desviación orbital de PHAs:</strong> análisis de sensibilidad sobre posibles variaciones de trayectoria en asteroides potencialmente peligrosos.',

      p2_t: 'AIoT para respuesta climática y monitoreo ambiental autónomo',
      p2_p: 'Arquitectura híbrida seleccionada para la Global Space Conference on Climate Change (GLOC 2026) que combina sensado terrestre multiparamétrico, modelos locales de aprendizaje automático en el borde y observación satelital abierta de Sentinel-2 y Landsat 8/9.',
      p2_r: 'Abstract arbitrado seleccionado · Paper ID 104418 · Topic T.7',
      p2_btn: 'Ver ficha técnica ↗',

      p3_t: 'Modelado estocástico y resiliencia atmosférica en Energía Solar Espacial (SSP)',
      p3_p: 'Simulación computacional reproducible en Python sobre series horarias de NASA POWER API comparando recepción en sitio único frente a diversidad geográfica de tres sitios bajo atenuación por lluvia a 5.8 GHz e incertidumbre de apuntamiento del haz en tres climas representativos de Guatemala (Corredor Seco, Altiplano y Humedad Tropical). Prototipo metodológico sobre puntos climáticos representativos, no sitios de construcción propuestos.',
      p3_r: 'Simulación Monte Carlo · 5.8 GHz · NASA POWER API',
      p3_btn: 'Ver figura de simulación ↗',

      p4_t: 'MARTY: Morfología adaptativa y toma de decisiones para robótica planetaria',
      p4_p: 'Marco computacional que redefine la morfología del robot como una variable operacional dinámica para exploración autónoma en regolito plano, campos rocosos, obstáculos irregulares y entornos planetarios con restricciones energéticas.',
      p4_r: 'Telecomunicaciones · Mecánica · Algoritmos',
      p4_btn: 'Ver arquitectura operativa +',
      p4_btn_close: 'Ocultar arquitectura −',
      p4_h1: '<strong>Percepción basada en RF:</strong> estimación de entorno y condiciones de terreno mediante señales de radiofrecuencia con baja demanda computacional.',
      p4_h2: '<strong>Decisión morfológica autónoma:</strong> selección dinámica de configuración física según rugosidad, gravedad local y costo energético.',
      p4_h3: '<strong>Aprendizaje colaborativo multiagente:</strong> intercambio de políticas de navegación entre unidades desplegadas en terrenos desconocidos.',

      p5_t: 'MARTY: Asistente offline de astronomía con IA para entornos de baja conectividad',
      p5_p: 'Demostración técnica aceptada en la Communicating Astronomy with the Public Conference 2026, organizada por la Unión Astronómica Internacional (IAU Commission C2 / Office for Astronomy Outreach) y el Observatorio Astrofísico de Byurakan.',
      p5_r: 'Demostración aceptada · Certificado oficial de presentación',
      p5_btn: 'Ver certificado oficial ↗',

      p6_t: 'Inteligencia artificial aplicada a tecnologías de exploración espacial',
      p6_p: 'Participación seleccionada en la sesión Rising Stars durante la 43.ª International Space Development Conference (ISDC) de la National Space Society en Orlando, Florida (junio de 2025).',
      p6_r: 'Rising Stars Session · National Space Society · Orlando, FL',

      p7_t: 'Campañas de búsqueda y astrometría de asteroides cercanos a la Tierra',
      p7_p: 'Participación activa en campañas internacionales de ciencia ciudadana (IASC / SGAC NEO-PG), analizando conjuntos de imágenes del telescopio Pan-STARRS de 1.8 m (F51) y generando reportes astrométricos para el Minor Planet Center con más de 20 detecciones preliminares.',
      p7_r: 'Pan-STARRS (F51) · Reportes astrométricos MPC · >20 detecciones preliminares',

      rv_cta_t: 'Colaboración científica e institucional.',
      rv_cta_p: 'Abiertos a alianzas con universidades, laboratorios aeroespaciales, grupos de trabajo internacionales e iniciativas de investigación aplicada.',
      rv_cta_btn: 'Contactar a Research',

      // Contact & Footer
      c_l1: 'Construyamos su',
      c_l2: 'próximo proyecto.',
      c_lead: 'Transformación digital y software empresarial con <strong>Nebula&nbsp;|&nbsp;Systems</strong>, o colaboración institucional y científica con <strong>Nebula&nbsp;|&nbsp;Research</strong>.',
      btn_copy: 'Copiar',
      btn_copied: 'Copiado',
      email_alt_tag: 'Alterno',
      btn_wa: 'Escribir por WhatsApp ↗',
      f_name: 'Nombre o institución',
      f_name_ph: 'Su nombre o empresa',
      f_subject: 'Asunto',
      f_subject_ph: 'Systems · Research · Alianza',
      f_message: 'Mensaje',
      f_message_ph: 'Describa brevemente su proyecto o iniciativa...',
      f_submit: 'Preparar correo',
      f_ok: 'Abriendo su cliente de correo hacia info@nebulasd.solutions.',
      f_copy_msg: 'Copiar mensaje',
      f_copied_msg: 'Mensaje copiado',
      prefill_systems: 'Nebula | Systems — Consulta empresarial',
      prefill_research: 'Nebula | Research — Colaboración científica',
      footer_copy: '© 2026 Nebula. Ingeniería de software e investigación espacial.'
    },
    en: {
      nav_home: 'Home',
      nav_horizons: 'Horizons',
      nav_manifesto: 'Manifesto',
      nav_news: 'Newsroom',
      nav_contact: 'Contact',
      back_home: '← Back to Home',

      prom_sys: 'Accessible, scalable software infrastructure designed to modernize business operations.',
      prom_res: 'Computing algorithms, orbital simulation, and adaptive robotics for the next space era.',
      cta_connect: 'Contact',
      hz_l1: 'One engineering standard.',
      hz_l2: 'Two horizons of impact.',
      hs_title: 'Digital transformation within reach of every enterprise.',
      hs_desc: 'Robust SaaS and operational platforms built for micro, small, medium, and large enterprises across Guatemala and Latin America.',
      hs_link: 'Explore Nebula | Systems →',
      hr_title: 'Frontier technology for the next space era.',
      hr_desc: 'Computational modeling, physical simulation, and mission-critical autonomous systems built for real aerospace and climate challenges.',
      hr_link: 'Explore Nebula | Research →',

      man_label: 'Nebula Manifesto',
      man_l1: 'Faith in the Creator God of the universe',
      man_l2: 'is the foundation giving purpose, order,',
      man_l3: 'and direction to everything we build.',
      mt_1: '<strong>Integrity</strong> — Absolute transparency in every architecture and agreement. We deliver real, clear solutions engineered to endure.',
      mt_2: '<strong>Standard</strong> — The same technical rigor demanded by space research backs every commercial platform we deploy.',
      mt_3: '<strong>Impact</strong> — We advance accessible, sustainable models to democratize enterprise software and multiply regional impact.',

      sys_title: 'Live in production: Crea Imagen',
      crea_alliance_link: 'View partnership details →',
      sys_open_view: 'Open Systems division →',
      sc_sub: 'Beauty & cosmetology academy · Active operation',
      t_stu: 'Students',
      t_rec: 'Records',
      t_hr: 'HR',
      t_inv: 'Inventory',

      res_title: 'Priority research lines.',
      res_open_view: 'View all 7 programs & archive →',
      r1_t: 'Asteroid mining risk assessment',
      r1_p: 'Computational pipeline modeling rotational alteration, disruption, hypervelocity dust, and orbital deviation on Near-Earth Asteroids (NEAs). Dissemination targeted at SWF, IISL, and UN COPUOS.',
      r1_r: 'Lead · Rotation Speed Alteration Team',
      r2_t: 'AIoT for autonomous climate response',
      r2_p: 'Integration of multiparameter ground IoT sensing, local edge machine learning, and open Sentinel-2 and Landsat 8/9 satellite observation for early environmental detection.',
      r2_r: 'Peer-reviewed selected abstract · Paper ID 104418',
      r3_t: 'MARTY: Adaptive morphology for planetary robotics',
      r3_p: 'Computational framework reframing robot morphology as a dynamic operational variable driven by RF perception, terrain topology, energy budget, and multi-agent learning.',
      r3_r: 'Telecom · Mechanical · Algorithms',

      sv_h1: 'Accessible and scalable',
      sv_h2: 'software infrastructure.',
      sv_lead: 'We design and operate enterprise platforms and SaaS systems built with engineering rigor to modernize micro, small, medium, and large enterprises across Guatemala and Latin America.',
      sv_p1_t: 'Unified modular architecture',
      sv_p1_p: 'We consolidate fragmented operations—administration, records, staff, and inventory—onto consistent, auditable data models built to grow.',
      sv_p2_t: 'Clear interfaces for rapid adoption',
      sv_p2_p: 'We prioritize operational clarity and desktop-to-mobile responsiveness so teams work smoothly from day one.',
      sv_p3_t: 'Sustainable, transparent model',
      sv_p3_p: 'We structure licensing and engineering at fair, sustainable terms, backing every client with direct technical continuity.',
      sv_case_kicker: 'Active production case study',
      sv_case_title: 'Integrated platform for Crea Imagen',
      sv_case_note: 'Custom operational architecture unifying academic lifecycle management, staff administration, and inventory tracking within one secure web platform.',
      sv_news_kicker: 'Newsroom · Nebula',
      sv_news_title: 'Official statements & news',
      sv_news_all: 'View all statements →',
      snr_badge: 'Official Statement',
      snr_ci_date: 'Dec 28, 2026',
      snr_ci_t: 'Commercial Partnership: Nebula and Academia Profesional Crea Imagen',
      snr_ci_p: 'Live production operational platform delivery, main office IT modernization, and upcoming local ONVIF monitoring infrastructure.',
      snr_read: 'Read →',
      sv_cta_t: 'Modernize your organization’s operations.',
      sv_cta_p: 'Let us discuss your operational requirements to design a clear, scalable, and sustainable software architecture.',
      sv_cta_btn: 'Request a conversation',

      rv_h1: 'Applied research toward',
      rv_h2: 'the next space era.',
      rv_lead: 'Technical archive of programs, computational simulations, peer-reviewed conference contributions, and citizen-science campaigns conducted between 2024 and 2026 across aerospace engineering, planetary robotics, and applied AI.',
      rv_archive_kicker: 'Scientific archive · 2024–2026',
      rv_archive_count: '7 verified programs',

      p1_t: 'Asteroid mining risk assessment & rotational dynamics',
      p1_p: 'Computational pipeline quantifying orbital hazards from extractive operations on Near-Earth Asteroids (NEAs), providing technical input for regulatory discourse with Secure World Foundation (SWF), International Institute of Space Law (IISL), and UN COPUOS.',
      p1_r: 'Lead · Rotation Speed Alteration Team',
      p1_btn: 'View 4 risk vectors +',
      p1_btn_close: 'Hide risk vectors −',
      p1_h1: '<strong>Rotational alteration & fragmentation:</strong> modeling applied torque, spin rate evolution, and structural stability under mechanical perturbation.',
      p1_h2: '<strong>Hypervelocity dust generation:</strong> ejecta dispersion modeling and impact risk to surrounding orbital assets.',
      p1_h3: '<strong>Heliocentric debris insertion:</strong> persistence of excavation debris along heliocentric trajectories.',
      p1_h4: '<strong>Orbital deviation of PHAs:</strong> sensitivity analysis for trajectory shifts on Potentially Hazardous Asteroids.',

      p2_t: 'AIoT for climate response & autonomous environmental monitoring',
      p2_p: 'Hybrid architecture selected for the Global Space Conference on Climate Change (GLOC 2026), combining multiparameter ground IoT sensing, local edge ML models, and open Sentinel-2 and Landsat 8/9 satellite observation.',
      p2_r: 'Peer-reviewed selected abstract · Paper ID 104418 · Topic T.7',
      p2_btn: 'View technical brief ↗',

      p3_t: 'Stochastic modeling & atmospheric resilience in Space Solar Power (SSP)',
      p3_p: 'Reproducible Python simulation over hourly NASA POWER API weather datasets comparing single-site versus three-site geographic diversity under 5.8 GHz rain attenuation and beam-pointing uncertainty across three representative Guatemalan climates (Dry Corridor, Highlands, and Tropical Humidity). Methodological research prototype using representative climate points, not proposed construction sites.',
      p3_r: 'Monte Carlo Simulation · 5.8 GHz · NASA POWER API',
      p3_btn: 'View simulation figure ↗',

      p4_t: 'MARTY: Adaptive morphology & decision-making for planetary robotics',
      p4_p: 'Computational framework reframing robot morphology as a dynamic operational variable for autonomous exploration across flat regolith, rocky fields, irregular obstacles, and resource-constrained planetary terrains.',
      p4_r: 'Telecom · Mechanical · Algorithms',
      p4_btn: 'View operational framework +',
      p4_btn_close: 'Hide framework −',
      p4_h1: '<strong>RF-based perception:</strong> environmental and terrain characterization using low-overhead radio-frequency sensing.',
      p4_h2: '<strong>Autonomous morphological selection:</strong> dynamic physical adaptation according to roughness, local gravity, and energy budget.',
      p4_h3: '<strong>Multi-agent collaborative learning:</strong> shared navigation policy refinement across distributed planetary units.',

      p5_t: 'MARTY: Offline AI astronomy assistant for low-connectivity environments',
      p5_p: 'Accepted technical demonstration at the Communicating Astronomy with the Public Conference 2026, organized by the International Astronomical Union (IAU Commission C2 / Office for Astronomy Outreach) and Byurakan Astrophysical Observatory.',
      p5_r: 'Accepted Demonstration · Official Certificate of Presentation',
      p5_btn: 'View official certificate ↗',

      p6_t: 'Artificial intelligence applied to space exploration technologies',
      p6_p: 'Selected contribution in the Rising Stars session at the 43rd Annual International Space Development Conference (ISDC) hosted by the National Space Society in Orlando, Florida (June 2025).',
      p6_r: 'Rising Stars Session · National Space Society · Orlando, FL',

      p7_t: 'Near-Earth asteroid search & astrometry campaigns',
      p7_p: 'Active participation in international citizen-science campaigns (IASC / SGAC NEO-PG), analyzing 1.8m Pan-STARRS (F51) telescope datasets and submitting astrometric reports to the Minor Planet Center with over 20 preliminary detections.',
      p7_r: 'Pan-STARRS (F51) · MPC Astrometric Reports · >20 preliminary detections',

      rv_cta_t: 'Scientific & institutional collaboration.',
      rv_cta_p: 'Open to partnerships with universities, aerospace laboratories, international working groups, and applied research initiatives.',
      rv_cta_btn: 'Contact Research',

      c_l1: 'Let us build your',
      c_l2: 'next initiative.',
      c_lead: 'Enterprise software and digitalization with <strong>Nebula&nbsp;|&nbsp;Systems</strong>, or institutional and scientific collaboration with <strong>Nebula&nbsp;|&nbsp;Research</strong>.',
      btn_copy: 'Copy',
      btn_copied: 'Copied',
      email_alt_tag: 'Backup',
      btn_wa: 'Message on WhatsApp ↗',
      f_name: 'Name or organization',
      f_name_ph: 'Your name or company',
      f_subject: 'Subject',
      f_subject_ph: 'Systems · Research · Alliance',
      f_message: 'Message',
      f_message_ph: 'Briefly describe your project or initiative...',
      f_submit: 'Prepare email',
      f_ok: 'Opening your email client to info@nebulasd.solutions.',
      f_copy_msg: 'Copy message',
      f_copied_msg: 'Message copied',
      prefill_systems: 'Nebula | Systems — Enterprise Inquiry',
      prefill_research: 'Nebula | Research — Scientific Collaboration',
      footer_copy: '© 2026 Nebula. Software engineering and space research.'
    }
  };

  const sysData = {
    es: {
      estudiantes: { t: 'Ciclo de vida estudiantil', d: 'Inscripciones, cohortes, matrícula y progreso académico integrados en una vista operativa única, eliminando hojas dispersas.', s: [['100%', 'Trazabilidad'], ['Única', 'Base central'], ['Activo', 'En operación']] },
      expedientes: { t: 'Expedientes académicos', d: 'Historial digital estructurado, evaluaciones prácticas, créditos y certificaciones respaldadas ciclo a ciclo.', s: [['Digital', 'Cero papel'], ['Segura', 'Estructura'], ['Ágil', 'Consulta']] },
      rrhh: { t: 'Recursos humanos', d: 'Roles, horarios, asignaciones del equipo docente y seguimiento interno centralizados con control de acceso.', s: [['Claro', 'Equipo'], ['Roles', 'Permisos'], ['Directo', 'Control']] },
      inventarios: { t: 'Control de inventarios', d: 'Supervisión de insumos de práctica, kits académicos y movimientos de bodega con registro continuo.', s: [['Continuo', 'Existencias'], ['Alertas', 'Stock mínimo'], ['Exacto', 'Registro']] }
    },
    en: {
      estudiantes: { t: 'Student lifecycle', d: 'Admissions, cohorts, enrollment, and academic progress unified in one operational view without scattered spreadsheets.', s: [['100%', 'Traceable'], ['Single', 'Database'], ['Live', 'In production']] },
      expedientes: { t: 'Academic records', d: 'Structured digital history, practical assessments, credits, and certifications backed cycle over cycle.', s: [['Digital', 'Paperless'], ['Secure', 'Structure'], ['Fast', 'Lookup']] },
      rrhh: { t: 'Human resources', d: 'Roles, schedules, faculty assignments, and internal tracking centralized with structured access control.', s: [['Clear', 'Team'], ['Roles', 'Permissions'], ['Direct', 'Oversight']] },
      inventarios: { t: 'Inventory control', d: 'Continuous oversight of practice supplies, academic kits, and warehouse movements.', s: [['Continuous', 'Stock levels'], ['Alerts', 'Min stock'], ['Exact', 'Audit trail']] }
    }
  };

  const evidenceCatalog = {
    es: {
      cap: {
        kicker: 'IAU Commission C2 · CAP 2026',
        title: 'Certificado oficial de presentación — CAP Conference 2026',
        type: 'image',
        src: 'assets/cap2026_cert.jpg',
        alt: 'Certificado oficial de presentación de Arturo Maldonado en Communicating Astronomy with the Public Conference 2026 (IAU Commission C2 / OAO / Byurakan Observatory)',
        caption: 'Certificado emitido por la Unión Astronómica Internacional (IAU Office for Astronomy Outreach, Commission C2) y el Observatorio Astrofísico de Byurakan acreditando la presentación de MARTY en CAP 2026.'
      },
      ssp: {
        kicker: 'CEC 2026 · Simulación SSP Resilience',
        title: 'Distribución de potencia recibida (PDF y CDF) — Sitio único vs. Diversidad de 3 sitios',
        type: 'image',
        src: 'assets/ssp_power_distribution.png',
        alt: 'Figura 7 de la simulación SSP mostrando densidad de probabilidad (PDF) y distribución acumulada (CDF) de potencia recibida comparando Corredor Seco, Altiplano, Humedad Tropical y Diversidad de 3 sitios',
        caption: 'Comparativa estocástica (5.8 GHz, datos horarios NASA POWER API) que ilustra cómo la diversidad geográfica entre tres entornos climáticos representativos de Guatemala comprime la variabilidad de potencia recibida frente a receptores individuales. Estudio metodológico sobre puntos climáticos representativos.'
      },
      gloc: {
        kicker: 'IAF · Global Space Conference on Climate Change (GLOC 2026)',
        title: 'Ficha técnica de arquitectura AIoT — Paper ID 104418',
        type: 'brief',
        meta: ['Paper ID: 104418', 'Topic: T.7', 'Estado: Abstract arbitrado seleccionado'],
        intro: 'Arquitectura autónoma de monitoreo ambiental que fusiona telemetría terrestre de bajo costo con inferencia local y observación satelital multiespectral abierta.',
        items: [
          ['1. Sensado IoT multiparamétrico terrestre', 'Adquisición continua de temperatura, humedad relativa, gases traza (CO, NO, VOCs), parámetros hídricos (pH, turbidez, conductividad) e irradiancia solar.'],
          ['2. Aprendizaje automático en el borde (Edge ML)', 'Modelos locales de regresión y detección de anomalías ejecutados cerca del sensor para emitir alertas tempranas aun con conectividad intermitente.'],
          ['3. Fusión satelital abierta (Sentinel-2 & Landsat 8/9)', 'Correlación espacial de mediciones in situ con bandas ópticas, multiespectrales y térmicas abiertas para validación regional a escala.']
        ]
      }
    },
    en: {
      cap: {
        kicker: 'IAU Commission C2 · CAP 2026',
        title: 'Official Certificate of Presentation — CAP Conference 2026',
        type: 'image',
        src: 'assets/cap2026_cert.jpg',
        alt: 'Official Certificate of Presentation issued to Arturo Maldonado for Communicating Astronomy with the Public Conference 2026 (IAU Commission C2 / OAO / Byurakan Observatory)',
        caption: 'Certificate issued by the International Astronomical Union (IAU Office for Astronomy Outreach, Commission C2) and Byurakan Astrophysical Observatory confirming MARTY presentation at CAP 2026.'
      },
      ssp: {
        kicker: 'CEC 2026 · SSP Resilience Simulation',
        title: 'Received Power Distribution (PDF & CDF) — Single-Site vs. Three-Site Diversity',
        type: 'image',
        src: 'assets/ssp_power_distribution.png',
        alt: 'Figure 7 of the SSP simulation showing Probability Density Function (PDF) and Cumulative Distribution Function (CDF) of received power comparing Dry Corridor, Highlands, Tropical Humidity, and Three-Site Diversity',
        caption: 'Stochastic comparison (5.8 GHz, hourly NASA POWER API datasets) showing how geographic diversity across three climate-representative Guatemalan environments tightens received-power stability over single-site receivers. Methodological simulation using representative climate points.'
      },
      gloc: {
        kicker: 'IAF · Global Space Conference on Climate Change (GLOC 2026)',
        title: 'AIoT Architecture Technical Brief — Paper ID 104418',
        type: 'brief',
        meta: ['Paper ID: 104418', 'Topic: T.7', 'Status: Peer-reviewed selected abstract'],
        intro: 'Autonomous environmental monitoring architecture combining low-cost ground telemetry, local edge inference, and open multispectral satellite observation.',
        items: [
          ['1. Multiparameter ground IoT sensing', 'Continuous acquisition of temperature, relative humidity, trace gases (CO, NO, VOCs), water quality (pH, turbidity, conductivity), and solar irradiance.'],
          ['2. Local Edge Machine Learning', 'On-device regression and anomaly detection models delivering early alerts even under intermittent connectivity constraints.'],
          ['3. Open satellite fusion (Sentinel-2 & Landsat 8/9)', 'Spatial correlation of in-situ measurements with open optical, multispectral, and thermal satellite bands for regional validation.']
        ]
      }
    }
  };

  let lang = localStorage.getItem('nebula_p8_lang') || 'es';
  let activeView = 'home';
  let activeHero = 'systems';
  let activeTab = 'estudiantes';
  let swapBusy = false;
  const htmlKeys = new Set(['mt_1', 'mt_2', 'mt_3', 'c_lead', 'p1_h1', 'p1_h2', 'p1_h3', 'p1_h4', 'p4_h1', 'p4_h2', 'p4_h3']);

  /* =========================================================
     2. HERO 60FPS PURE GPU WAAPI SWAP & AUTO-ROTATION
     ========================================================= */
  const heroWords = {
    systems: document.querySelector('#heroRight [data-div="systems"]'),
    research: document.querySelector('#heroRight [data-div="research"]')
  };

  if (!reduceMotion && heroWords.systems?.animate) {
    heroWords.systems.animate(
      [{ transform: 'translate3d(0,115%,0)', opacity: 0 }, { transform: 'translate3d(0,0,0)', opacity: 1 }],
      { duration: 760, delay: 110, easing: EASE_IN_OUT, fill: 'backwards' }
    );
  }

  function swapHero(next) {
    if (next === activeHero || swapBusy) return;
    const out = heroWords[activeHero];
    const inc = heroWords[next];
    if (!out || !inc) return;
    activeHero = next;
    swapBusy = true;

    const sw = document.getElementById('axisToggle');
    sw?.classList.toggle('is-research', next === 'research');
    sw?.querySelectorAll('.sw-opt').forEach((o) => o.classList.toggle('is-active', o.dataset.set === next));
    document.getElementById('promSys')?.classList.toggle('is-current', next === 'systems');
    document.getElementById('promRes')?.classList.toggle('is-current', next === 'research');
    const cr = document.getElementById('closeRight');
    if (cr) cr.textContent = next === 'systems' ? 'Systems' : 'Research';

    out.setAttribute('aria-hidden', 'true');
    inc.setAttribute('aria-hidden', 'false');

    if (reduceMotion || !out.animate) {
      out.classList.remove('is-current'); inc.classList.add('is-current'); swapBusy = false; return;
    }
    const aOut = out.animate([{ transform: 'translate3d(0,0,0)', opacity: 1 }, { transform: 'translate3d(0,-115%,0)', opacity: 0 }], { duration: 290, easing: EASE_IN_OUT, fill: 'forwards' });
    const aIn = inc.animate([{ transform: 'translate3d(0,115%,0)', opacity: 0 }, { transform: 'translate3d(0,0,0)', opacity: 1 }], { duration: 310, easing: EASE_IN_OUT, fill: 'forwards' });
    aIn.finished.then(() => {
      out.classList.remove('is-current'); inc.classList.add('is-current');
      aOut.cancel(); aIn.cancel(); swapBusy = false;
    }).catch(() => { swapBusy = false; });
  }

  let heroAutoTimer = 0;
  let userPausedUntil = 0;
  let heroInView = true;

  function scheduleHeroAuto(delayMs = 4200) {
    if (reduceMotion) return;
    clearTimeout(heroAutoTimer);
    heroAutoTimer = setTimeout(() => {
      if (!document.hidden && activeView === 'home' && heroInView && Date.now() >= userPausedUntil) {
        swapHero(activeHero === 'systems' ? 'research' : 'systems');
      }
      scheduleHeroAuto(4200);
    }, delayMs);
  }

  document.getElementById('axisToggle')?.addEventListener('click', () => {
    userPausedUntil = Date.now() + 12000;
    swapHero(activeHero === 'systems' ? 'research' : 'systems');
  });

  if (!reduceMotion) scheduleHeroAuto(3600);

  /* =========================================================
     3. SYNCED CREA IMAGEN CONSOLES (HOME + SYSTEMS VIEW)
     ========================================================= */
  function renderSys(k) {
    activeTab = k;
    const d = sysData[lang][k];
    const markup = `<div class="sc-copy"><h3>${d.t}</h3><p>${d.d}</p></div><div class="sc-stats">${d.s.map(([v, l]) => `<div class="sr-tile"><strong>${v}</strong><span>${l}</span></div>`).join('')}</div>`;
    document.querySelectorAll('[data-crea-body]').forEach((box) => {
      box.innerHTML = markup;
    });
    document.querySelectorAll('.sys-tab').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.tab === k);
    });
  }

  document.querySelectorAll('.sys-tab').forEach((b) => {
    b.addEventListener('click', () => renderSys(b.dataset.tab));
  });

  /* =========================================================
     4. EXPANDABLE HAIRLINE DRAWERS & DISCREET EVIDENCE MODAL
     ========================================================= */
  document.querySelectorAll('[data-expand]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = document.getElementById(btn.dataset.expand);
      if (!target) return;
      const open = target.hidden;
      target.hidden = !open;
      btn.setAttribute('aria-expanded', String(open));
      const baseKey = btn.dataset.i18n;
      const closeKey = `${baseKey}_close`;
      if (i18n[lang][closeKey] && i18n[lang][baseKey]) {
        btn.textContent = open ? i18n[lang][closeKey] : i18n[lang][baseKey];
      }
    });
  });

  const evidenceModal = document.getElementById('evidenceModal');
  const modalKicker = document.getElementById('modalKicker');
  const modalTitle = document.getElementById('modalTitle');
  const modalBody = document.getElementById('modalBody');
  const modalClose = document.getElementById('modalClose');
  const modalBackdrop = document.getElementById('modalBackdrop');
  let lastTriggerEl = null;

  function openEvidenceModal(key, trigger) {
    const entry = evidenceCatalog[lang]?.[key];
    if (!entry || !evidenceModal) return;
    lastTriggerEl = trigger || null;
    modalKicker.textContent = entry.kicker;
    modalTitle.textContent = entry.title;

    if (entry.type === 'image') {
      modalBody.innerHTML = `
        <div class="modal-figure">
          <img src="${entry.src}" alt="${entry.alt}" loading="lazy">
        </div>
        <p class="modal-caption">${entry.caption}</p>
      `;
    } else {
      modalBody.innerHTML = `
        <div class="modal-meta-row">${entry.meta.map((m) => `<span>${m}</span>`).join('')}</div>
        <p class="modal-caption">${entry.intro}</p>
        <div class="modal-brief-grid">
          ${entry.items.map(([h, p]) => `<div class="modal-brief-item"><strong>${h}</strong><p>${p}</p></div>`).join('')}
        </div>
      `;
    }

    evidenceModal.hidden = false;
    document.body.classList.add('modal-open');
    modalClose?.focus();
  }

  function closeEvidenceModal() {
    if (!evidenceModal || evidenceModal.hidden) return;
    evidenceModal.hidden = true;
    document.body.classList.remove('modal-open');
    lastTriggerEl?.focus();
  }

  document.querySelectorAll('[data-modal]').forEach((btn) => {
    btn.addEventListener('click', () => openEvidenceModal(btn.dataset.modal, btn));
  });
  modalClose?.addEventListener('click', closeEvidenceModal);
  modalBackdrop?.addEventListener('click', closeEvidenceModal);

  /* =========================================================
     5. I18N & MOBILE MENU
     ========================================================= */
  function applyLang(next, animateBtn = false) {
    lang = i18n[next] ? next : 'es';
    localStorage.setItem('nebula_p8_lang', lang);
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const k = el.dataset.i18n;
      const expanded = el.getAttribute('aria-expanded') === 'true';
      const v = (expanded && i18n[lang][`${k}_close`]) ? i18n[lang][`${k}_close`] : i18n[lang][k];
      if (!v) return;
      if (htmlKeys.has(k)) el.innerHTML = v; else el.textContent = v;
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const v = i18n[lang][el.dataset.i18nPlaceholder];
      if (v) el.placeholder = v;
    });
    const lw = document.getElementById('langWord');
    if (lw) {
      lw.textContent = lang === 'es' ? 'EN' : 'ES';
      if (animateBtn && !reduceMotion && lw.animate) {
        lw.animate(
          [{ transform: 'translate3d(0, 115%, 0)', opacity: 0 }, { transform: 'translate3d(0, 0, 0)', opacity: 1 }],
          { duration: 240, easing: EASE_IN_OUT }
        );
      }
    }
    renderSys(activeTab);
    lastCtxLabel = '';
    updateScrollState();
  }
  document.getElementById('langToggle')?.addEventListener('click', () => applyLang(lang === 'es' ? 'en' : 'es', true));

  const menuBtn = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');
  function closeMenu() {
    navLinks?.classList.remove('is-open');
    menuBtn?.setAttribute('aria-expanded', 'false');
  }
  menuBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    const o = navLinks.classList.toggle('is-open');
    menuBtn.setAttribute('aria-expanded', String(o));
  });
  document.addEventListener('click', (e) => {
    if (navLinks?.classList.contains('is-open') && !navLinks.contains(e.target) && !menuBtn?.contains(e.target)) {
      closeMenu();
    }
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (evidenceModal && !evidenceModal.hidden) closeEvidenceModal();
      else if (navLinks?.classList.contains('is-open')) closeMenu();
    }
  });

  /* =========================================================
     6. COPY & CONTACT FORM (WITH FALLBACK COPY)
     ========================================================= */
  document.querySelectorAll('[data-copy-email]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const email = btn.dataset.copyEmail || 'info@nebulasd.solutions';
      try {
        await navigator.clipboard.writeText(email);
        btn.textContent = i18n[lang].btn_copied;
        setTimeout(() => { btn.textContent = i18n[lang].btn_copy; }, 1700);
      } catch { /* noop */ }
    });
  });

  let lastPreparedText = '';
  const copyFormBtn = document.getElementById('copyFormMsg');
  document.getElementById('contactForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const n = document.getElementById('cf-name')?.value.trim() || '';
    const s = document.getElementById('cf-subject')?.value.trim() || 'Consulta · Nebula';
    const m = document.getElementById('cf-message')?.value.trim() || '';
    const body = n ? `${n}\n\n${m}` : m;
    lastPreparedText = `Para: info@nebulasd.solutions\nCC: 20arturomaldonado@gmail.com\nAsunto: ${s}\n\n${body}`;
    document.getElementById('formNote').textContent = i18n[lang].f_ok;
    if (copyFormBtn) {
      copyFormBtn.hidden = false;
      copyFormBtn.textContent = i18n[lang].f_copy_msg;
    }
    window.location.href = `mailto:info@nebulasd.solutions?cc=20arturomaldonado@gmail.com&subject=${encodeURIComponent(s)}&body=${encodeURIComponent(body)}`;
  });
  copyFormBtn?.addEventListener('click', async () => {
    if (!lastPreparedText) return;
    try {
      await navigator.clipboard.writeText(lastPreparedText);
      copyFormBtn.textContent = i18n[lang].f_copied_msg;
      setTimeout(() => { copyFormBtn.textContent = i18n[lang].f_copy_msg; }, 1800);
    } catch { /* noop */ }
  });

  /* =========================================================
     7. 3-VIEW SPA ROUTER & CONTINUOUS SCROLL CHOREOGRAPHY
     ========================================================= */
  const views = {
    home: document.getElementById('view-home'),
    systems: document.getElementById('view-systems'),
    research: document.getElementById('view-research')
  };

  let activeChapters = [];
  const scrollAxis = document.getElementById('scrollAxis');
  const heroLeft = document.getElementById('heroLeft');
  const heroRight = document.getElementById('heroRight');
  const hPair = document.getElementById('horizonsPair');
  const hLeft = document.getElementById('hLeft');
  const hRight = document.getElementById('hRight');
  const closeLockup = document.getElementById('closingLockup');
  const closeLeft = document.getElementById('closeLeft');
  const closeRight = document.getElementById('closeRight');

  if (heroLeft) {
    heroLeft.addEventListener('animationend', () => {
      heroLeft.style.animation = 'none';
      heroLeft.style.transform = 'translate3d(0,0,0)';
    }, { once: true });
  }

  const LIGHT_BG = [244, 242, 250];
  const DARK_BG = [0, 0, 0];

  const sceneTargets = [
    { dark: 0, amp: 1.0,  freq: 1.85, spread: 68,  tilt: 0.0,   yOff: 0.0,  alpha: 1.0  }, // 0 Hero (ribbon passes cleanly behind the carved cuño)
    { dark: 0, amp: 0.65, freq: 1.4,  spread: 135, tilt: 0.12,  yOff: 0.0,  alpha: 0.92 }, // 1 Horizons / Pillars
    { dark: 1, amp: 0.28, freq: 1.0,  spread: 42,  tilt: -0.03, yOff: 0.28, alpha: 0.42 }, // 2 Manifesto (#000000)
    { dark: 0, amp: 0.18, freq: 1.2,  spread: 92,  tilt: 0.0,   yOff: 0.0,  alpha: 0.85 }, // 3 Systems
    { dark: 1, amp: 0.38, freq: 1.35, spread: 56,  tilt: 0.06,  yOff: 0.22, alpha: 0.38 }, // 4 Research (#000000)
    { dark: 0, amp: 0.72, freq: 1.75, spread: 58,  tilt: 0.0,   yOff: 0.0,  alpha: 0.92 }  // 5 Finale / Contact
  ];

  const cur = { ...sceneTargets[0] };
  let targetScene = { ...sceneTargets[0] };
  const lerp = (a, b, k) => a + (b - a) * k;

  const navCtxWord = document.getElementById('navCtxWord');
  const navAnchorList = Array.from(document.querySelectorAll('#navLinks a'));

  function syncActiveNavLink(ctxKey) {
    navAnchorList.forEach((a) => {
      let match = false;
      if (activeView === 'systems') match = a.dataset.route === 'systems';
      else if (activeView === 'research') match = a.dataset.route === 'research';
      else {
        if (ctxKey === 'horizons') match = a.dataset.anchor === 'horizontes';
        else if (ctxKey === 'manifesto') match = a.dataset.anchor === 'manifiesto';
        else if (ctxKey === 'systems') match = a.dataset.route === 'systems';
        else if (ctxKey === 'research') match = a.dataset.route === 'research';
        else if (ctxKey === 'contact') match = a.dataset.anchor === 'contacto';
      }
      a.classList.toggle('is-active', match);
    });
  }

  let lastCtxLabel = '';
  function getCtxLabel(ctxKey) {
    if (ctxKey === 'home') return i18n[lang].nav_home;
    if (ctxKey === 'horizons') return i18n[lang].nav_horizons;
    if (ctxKey === 'manifesto') return i18n[lang].nav_manifesto;
    if (ctxKey === 'systems') return 'Systems';
    if (ctxKey === 'research') return 'Research';
    if (ctxKey === 'news') return i18n[lang].nav_news;
    if (ctxKey === 'contact') return i18n[lang].nav_contact;
    return i18n[lang].nav_home;
  }

  function updateNavContext(ctxKey) {
    if (!navCtxWord) return;
    const label = getCtxLabel(ctxKey);
    if (label === lastCtxLabel) return;
    lastCtxLabel = label;
    navCtxWord.textContent = label;
    if (!reduceMotion && navCtxWord.animate) {
      navCtxWord.animate(
        [
          { transform: 'translate3d(0, 110%, 0)', opacity: 0 },
          { transform: 'translate3d(0, 0, 0)', opacity: 1 }
        ],
        { duration: 300, easing: EASE_IN_OUT }
      );
    }
  }

  let activeChapterEl = null;
  let counterTimer = 0;

  function animateCounterLockup(el, delayOffset) {
    const axis = el.querySelector('.cm-axis');
    const down = el.querySelector('.cm-down');
    const up = el.querySelector('.cm-up');
    el.classList.add('is-visible');

    if (reduceMotion || !down?.animate || !up?.animate) return;

    axis?.animate(
      [{ transform: 'scale3d(1, 0, 1)' }, { transform: 'scale3d(1, 1, 1)' }],
      { duration: 420, delay: delayOffset, easing: 'cubic-bezier(0.23, 1, 0.32, 1)', fill: 'backwards' }
    );
    down.animate(
      [{ transform: 'translate3d(0, -118%, 0)', opacity: 0 }, { transform: 'translate3d(0, 0, 0)', opacity: 1 }],
      { duration: 540, delay: delayOffset + 50, easing: EASE_IN_OUT, fill: 'backwards' }
    );
    up.animate(
      [{ transform: 'translate3d(0, 118%, 0)', opacity: 0 }, { transform: 'translate3d(0, 0, 0)', opacity: 1 }],
      { duration: 540, delay: delayOffset + 50, easing: EASE_IN_OUT, fill: 'backwards' }
    );
  }

  function syncChapterCounters(activeCh) {
    if (activeCh === activeChapterEl) return;
    const prevTone = activeChapterEl?.dataset.tone || activeCh?.dataset.tone;
    activeChapterEl = activeCh;

    if (counterTimer) { clearTimeout(counterTimer); counterTimer = 0; }

    activeChapters.forEach((ch) => {
      if (ch !== activeCh) {
        ch.querySelectorAll('.counter-reveal').forEach((el) => el.classList.remove('is-visible'));
      }
    });

    if (!activeCh) return;
    const counters = Array.from(activeCh.querySelectorAll('.counter-reveal'));
    if (!counters.length) return;

    const toneChanged = prevTone !== activeCh.dataset.tone;
    const delayMs = reduceMotion ? 0 : (toneChanged ? 300 : 80);

    counterTimer = setTimeout(() => {
      counters.forEach((el, i) => animateCounterLockup(el, i * 110));
    }, delayMs);
  }

  const ioOnce = new IntersectionObserver((entries, obs) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add('is-visible');
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -24px 0px' });

  function observeViewElements(pane) {
    pane.querySelectorAll('.reveal, .mask-reveal').forEach((el) => {
      if (!el.classList.contains('is-visible')) ioOnce.observe(el);
    });
  }

  function setView(nextView, anchorId = '', pushHash = true) {
    const targetKey = views[nextView] ? nextView : 'home';
    const viewChanged = targetKey !== activeView;
    activeView = targetKey;
    if (targetKey !== 'home' && !heroSettled) settleHeroStamp();

    Object.entries(views).forEach(([k, pane]) => {
      if (!pane) return;
      const isTarget = k === targetKey;
      pane.hidden = !isTarget;
      pane.classList.toggle('is-active', isTarget);
    });

    const activePane = views[targetKey];
    activeChapters = activePane ? Array.from(activePane.querySelectorAll('.chapter')) : [];
    activeChapterEl = null;

    if (activePane) observeViewElements(activePane);

    // Update theme-color meta for mobile status bar polish
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute('content', targetKey === 'research' ? '#000000' : '#F4F2FA');

    // Update URL hash cleanly without jarring jump
    if (pushHash) {
      const targetHash = targetKey === 'home' ? (anchorId ? `#${anchorId}` : '#inicio') : `#${targetKey}`;
      if (window.location.hash !== targetHash) {
        history.pushState(null, '', targetHash);
      }
    }

    if (targetKey === 'home' && anchorId && anchorId !== 'inicio') {
      const targetEl = document.getElementById(anchorId);
      if (targetEl) {
        requestAnimationFrame(() => {
          targetEl.scrollIntoView({ behavior: viewChanged || reduceMotion ? 'auto' : 'smooth' });
          updateScrollState();
        });
        return;
      }
    }

    if (viewChanged || anchorId === 'inicio' || !anchorId) {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
    requestAnimationFrame(() => updateScrollState());
  }

  function routeFromHash() {
    const h = (window.location.hash || '').replace('#', '').toLowerCase();
    if (h === 'systems') setView('systems', '', false);
    else if (h === 'research') setView('research', '', false);
    else if (h && document.getElementById(h)) setView('home', h, false);
    else setView('home', 'inicio', false);
  }

  document.querySelectorAll('[data-route]').forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      closeMenu();
      const route = link.dataset.route;
      const anchor = link.dataset.anchor || '';
      const prefill = link.dataset.prefill || '';
      if (prefill) {
        const subj = document.getElementById('cf-subject');
        if (subj) {
          subj.value = prefill === 'systems' ? i18n[lang].prefill_systems : i18n[lang].prefill_research;
        }
      }
      setView(route, anchor, true);
    });
  });

  window.addEventListener('hashchange', routeFromHash);

  function updateScrollState() {
    if (!activeChapters.length) return;
    const y = window.scrollY;
    const vh = window.innerHeight;
    heroInView = activeView === 'home' && y < vh * 0.7;
    const max = Math.max(1, document.documentElement.scrollHeight - vh);
    if (scrollAxis) scrollAxis.style.transform = `scaleX(${Math.min(Math.max(y / max, 0), 1)})`;

    const center = vh * 0.5;
    let bestCh = activeChapters[0];
    let bestDist = Infinity;
    activeChapters.forEach((ch) => {
      const r = ch.getBoundingClientRect();
      const d = Math.abs((r.top + r.height * 0.5) - center);
      if (d < bestDist) { bestDist = d; bestCh = ch; }
    });

    const sceneIdx = Number(bestCh?.dataset.scene || 0);
    targetScene = sceneTargets[sceneIdx] || sceneTargets[0];
    const inDark = bestCh?.dataset.tone === 'dark';
    document.body.classList.toggle('in-dark', inDark);

    const ctxKey = bestCh?.dataset.ctx || activeView;
    updateNavContext(ctxKey);
    syncActiveNavLink(ctxKey);
    syncChapterCounters(bestCh);

    if (reduceMotion || activeView !== 'home') return;

    const hp = Math.min(Math.max(y / (vh * 0.9), 0), 1);
    if (heroLeft) heroLeft.style.transform = `translate3d(0, ${hp * 26}px, 0)`;
    if (heroRight) heroRight.style.transform = `translate3d(0, ${-hp * 26}px, 0)`;

    if (hPair && hLeft && hRight && isDesktop) {
      const r = hPair.getBoundingClientRect();
      const p = Math.max(-1, Math.min(1, ((vh * 0.5) - (r.top + r.height * 0.5)) / vh));
      hLeft.style.transform = `translate3d(0, ${p * -18}px, 0)`;
      hRight.style.transform = `translate3d(0, ${p * 18}px, 0)`;
    }

    if (closeLockup && closeLeft && closeRight) {
      const cr = closeLockup.getBoundingClientRect();
      const nearEnd = y >= max - 80;
      const cp = nearEnd ? 1 : Math.min(Math.max((vh - cr.top) / (vh * 0.28), 0), 1);
      const off = (1 - cp) * 18;
      closeLeft.style.transform = `translate3d(0, ${-off}px, 0)`;
      closeRight.style.transform = `translate3d(0, ${off}px, 0)`;
    }
  }

  let sRaf = 0;
  window.addEventListener('scroll', () => { if (!sRaf) sRaf = requestAnimationFrame(() => { sRaf = 0; updateScrollState(); }); }, { passive: true });
  window.addEventListener('resize', () => {
    fitCanvas();
    if (!sRaf) sRaf = requestAnimationFrame(() => { sRaf = 0; updateScrollState(); });
  }, { passive: true });

  /* =========================================================
     8. SINGLE CONTINUOUS WORLD CANVAS (Living N-ribbon)
     ========================================================= */
  const canvas = document.getElementById('worldCanvas');
  const ctx = canvas?.getContext('2d');
  let px = 0.5, py = 0.45;
  window.addEventListener('pointermove', (e) => {
    px = e.clientX / Math.max(window.innerWidth, 1);
    py = e.clientY / Math.max(window.innerHeight, 1);
  }, { passive: true });

  const isCoarsePointer = window.matchMedia('(pointer: coarse)').matches;
  const STRANDS = 8;
  let lockedW = 0;
  let lockedH = 0;
  let cachedRibbonGrads = [];
  let cachedWashLight = null;
  let cachedWashDark = null;
  let cachedSpan = 0;

  function buildCachedGradients(w, h) {
    const span = Math.min(w * 0.62, 740);
    cachedSpan = span;
    cachedRibbonGrads = [];
    for (let i = 0; i < STRANDS; i++) {
      const f = i / (STRANDS - 1);
      const a = 0.22 + Math.sin(f * Math.PI) * 0.36;
      const rg = ctx.createLinearGradient(w * 0.5 - span, h * 0.25, w * 0.5 + span, h * 0.75);
      rg.addColorStop(0, `rgba(192,143,177,${a})`);
      rg.addColorStop(0.5, `rgba(142,122,185,${a + 0.08})`);
      rg.addColorStop(1, `rgba(79,96,196,${a})`);
      cachedRibbonGrads.push(rg);
    }

    const rad = Math.max(w, h) * 0.72;
    cachedWashLight = ctx.createRadialGradient(w * 0.32, h * 0.36, 10, w * 0.5, h * 0.5, rad);
    cachedWashLight.addColorStop(0, 'rgba(192,143,177,0.16)');
    cachedWashLight.addColorStop(0.5, 'rgba(142,122,185,0.088)');
    cachedWashLight.addColorStop(1, 'rgba(79,96,196,0)');

    cachedWashDark = ctx.createRadialGradient(w * 0.32, h * 0.36, 10, w * 0.5, h * 0.5, rad);
    cachedWashDark.addColorStop(0, 'rgba(192,143,177,0.06)');
    cachedWashDark.addColorStop(0.5, 'rgba(142,122,185,0.033)');
    cachedWashDark.addColorStop(1, 'rgba(79,96,196,0)');
  }

  function fitCanvas() {
    if (!canvas) return { w: 0, h: 0 };
    const r = canvas.getBoundingClientRect();
    const measuredW = Math.max(1, Math.round(r.width));
    const measuredH = Math.max(1, Math.round(r.height));

    if (!lockedW || !isCoarsePointer || Math.abs(measuredW - lockedW) > 2) {
      lockedW = measuredW;
      lockedH = measuredH;
    }

    const scale = isCoarsePointer ? 0.75 : Math.min(window.devicePixelRatio || 1, maxDpr);
    const targetCW = Math.max(1, Math.round(lockedW * scale));
    const targetCH = Math.max(1, Math.round(lockedH * scale));
    if (canvas.width !== targetCW || canvas.height !== targetCH) {
      canvas.width = targetCW;
      canvas.height = targetCH;
      ctx.setTransform(scale, 0, 0, scale, 0, 0);
      buildCachedGradients(lockedW, lockedH);
    }
    return { w: lockedW, h: lockedH };
  }

  // Sequenced Hero -> Ribbon intro (prevents frame-0 GPU contention on mobile & Fire TV Stick)
  let ribbonStarted = reduceMotion;
  let ribbonIntroStart = 0;
  let lastCanvasDraw = 0;
  const minCanvasInterval = isCoarsePointer ? 33 : 0; // ~30fps on phones/TV (half GPU/blur load, identical smoothness)

  function renderWorld(t) {
    if (!canvas || !ctx) return;
    if (!lockedW || !lockedH) fitCanvas();
    const w = lockedW, h = lockedH;
    if (!w || !h) return;

    const k = reduceMotion ? 1 : 0.075;
    cur.dark = lerp(cur.dark, targetScene.dark, k);
    cur.amp = lerp(cur.amp, targetScene.amp, k);
    cur.freq = lerp(cur.freq, targetScene.freq, k);
    cur.spread = lerp(cur.spread, targetScene.spread, k);
    cur.tilt = lerp(cur.tilt, targetScene.tilt, k);
    cur.yOff = lerp(cur.yOff, targetScene.yOff, k);
    cur.alpha = lerp(cur.alpha, targetScene.alpha, k);

    const br = Math.round(lerp(LIGHT_BG[0], DARK_BG[0], cur.dark));
    const bg = Math.round(lerp(LIGHT_BG[1], DARK_BG[1], cur.dark));
    const bb = Math.round(lerp(LIGHT_BG[2], DARK_BG[2], cur.dark));
    ctx.fillStyle = `rgb(${br},${bg},${bb})`;
    ctx.fillRect(0, 0, w, h);

    if (cachedWashLight && cachedWashDark) {
      ctx.fillStyle = cur.dark > 0.5 ? cachedWashDark : cachedWashLight;
      ctx.fillRect(0, 0, w, h);
    }

    // Wait until Hero Cuño settles before blooming the living ribbon
    if (!ribbonStarted) return;

    let introFade = 1;
    if (!reduceMotion && ribbonIntroStart) {
      const u = Math.min(1, Math.max(0, (t - ribbonIntroStart) / 720));
      introFade = 1 - Math.pow(1 - u, 3);
    }

    const cx = w * 0.5 + (isCoarsePointer ? 0 : (px - 0.5) * 18);
    const cy = h * (0.5 + cur.yOff) + (isCoarsePointer ? 0 : (py - 0.5) * 12);
    const span = cachedSpan || Math.min(w * 0.62, 740);
    const baseAmp = Math.min(h * 0.28, 225) * cur.amp;

    ctx.save();
    ctx.globalAlpha = cur.alpha * introFade;
    ctx.lineCap = 'round';
    const steps = 28;
    for (let i = 0; i < STRANDS; i++) {
      const f = i / (STRANDS - 1);
      const shift = (f - 0.5) * cur.spread;

      ctx.beginPath();
      const phase = t * 0.00038 + f * 0.34;
      for (let s = 0; s <= steps; s++) {
        const u = s / steps;
        const x = cx - span * 1.2 + u * span * 2.4;
        const y = cy
          + (u - 0.5) * h * cur.tilt
          + Math.sin(u * Math.PI * cur.freq + phase) * baseAmp
          + Math.cos(u * Math.PI * 0.9 - phase * 0.6) * (baseAmp * 0.24)
          + shift * (0.45 + 0.55 * Math.sin(u * Math.PI * 1.3 + phase * 0.5));
        if (s === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = cachedRibbonGrads[i];
      ctx.lineWidth = i === 4 ? 2.2 : 20;
      ctx.stroke();

      if (i === 4) {
        ctx.strokeStyle = `rgba(255,255,255,${lerp(0.72, 0.36, cur.dark)})`;
        ctx.lineWidth = 1.4;
        ctx.stroke();
      }
    }
    ctx.restore();
  }

  let rafId = 0;
  function tick(t) {
    if (!document.hidden && (minCanvasInterval === 0 || t - lastCanvasDraw >= minCanvasInterval)) {
      lastCanvasDraw = t;
      renderWorld(t);
    }
    if (!reduceMotion && ribbonStarted) rafId = requestAnimationFrame(tick);
  }
  function startLivingRibbon() {
    if (ribbonStarted) return;
    ribbonStarted = true;
    ribbonIntroStart = performance.now();
    if (!document.hidden && !reduceMotion && !rafId) {
      rafId = requestAnimationFrame(tick);
    } else {
      renderWorld(ribbonIntroStart);
    }
  }
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && rafId) { cancelAnimationFrame(rafId); rafId = 0; }
    else if (!document.hidden && !reduceMotion && ribbonStarted && !rafId) rafId = requestAnimationFrame(tick);
  });

  /* === PAUSE OFFSCREEN LIQUID PRISM BORDER REPAINTS (60fps HERO & SCROLL) === */
  if (!reduceMotion && 'IntersectionObserver' in window) {
    const ioFrosted = new IntersectionObserver((entries) => {
      entries.forEach((e) => e.target.classList.toggle('is-in-view', e.isIntersecting));
    }, { rootMargin: '80px 0px' });
    document.querySelectorAll('.frosted-plane').forEach((el) => ioFrosted.observe(el));
  }

  /* === SEQUENCED HERO CUÑO SETTLE -> STRIP SVG FILTER -> BLOOM LIVING RIBBON === */
  const heroMarkStage = document.getElementById('heroMarkStage');
  let heroSettled = false;
  function settleHeroStamp() {
    if (heroSettled) return;
    heroSettled = true;
    if (heroMarkStage) {
      heroMarkStage.classList.add('is-settled');
      // Physically remove SVG filter + deboss layer from DOM so ZERO SVG filters remain alive
      heroMarkStage.querySelector('.hm-deboss')?.remove();
      document.getElementById('hm-deboss-fx')?.remove();
    }
    startLivingRibbon();
  }

  if (heroMarkStage && !reduceMotion && (!window.location.hash || window.location.hash === '#inicio')) {
    const svgEl = heroMarkStage.querySelector('.hero-mark-svg');
    const onHeroStampEnd = (e) => {
      if (e.target === svgEl && e.animationName === 'heroCunoSpring') {
        svgEl.removeEventListener('animationend', onHeroStampEnd);
        settleHeroStamp();
      }
    };
    svgEl?.addEventListener('animationend', onHeroStampEnd);
    // Safety fallback if opened in background tab where CSS animations pause
    setTimeout(settleHeroStamp, 1380);
  } else {
    settleHeroStamp();
  }

  /* === BOOT === */
  applyLang(lang);
  routeFromHash();
  // Paint ONE clean static background frame while Hero Cuño animates; ribbon starts right on animationend!
  renderWorld(0);
  if (ribbonStarted && !reduceMotion && !rafId) rafId = requestAnimationFrame(tick);
})();
