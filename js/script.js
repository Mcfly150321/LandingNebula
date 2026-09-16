document.addEventListener('DOMContentLoaded', () => {
    const BASE_SCALE = 77;
    
    // Función para aplicar el efecto glass
    function addGlassEffect(element, displacementMap, specular) {
        if (!element) return;
        
        element.addEventListener('mousemove', (e) => {
            const rect = element.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            // A. Deformación dinámica
            if (displacementMap) {
                const ratioX = x / rect.width;
                const newScale = 60 + (ratioX * 40);
                displacementMap.setAttribute('scale', newScale);
            }
            
            // B. Brillo especular dinámico
            if (specular) {
                specular.style.background = `radial-gradient(
                    circle at ${x}px ${y}px,
                    rgba(255, 255, 255, 0.25) 0%,
                    rgba(255, 255, 255, 0.05) 15%,
                    transparent 1%
                )`;
            }
        });
        
        element.addEventListener('mouseleave', () => {
            if (displacementMap) {
                displacementMap.setAttribute('scale', BASE_SCALE);
            }
            if (specular) {
                specular.style.background = 'none';
            }
        });
    }

    // === ALL CARDS (Hero, Bento, Showcase, Contact) ===
    const cards = document.querySelectorAll('.glass-card');
    cards.forEach(card => {
        const specular = card.querySelector('.glass-specular');
        const map = card.querySelector('feDisplacementMap');
        addGlassEffect(card, map, specular);
    });
    
    // === I18N SUPPORT ===
    const translations = {
        en: {
            nav_home: "Home",
            nav_about: "About Us",
            nav_clients: "Clients",
            nav_contact: "Contact",
            hero_subtitle: "Accelerating enterprises into the digital era",
            hero_desc: "Architecting bespoke technology infrastructure to modernize and scale commercial operations.",
            hero_btn: "Let's Connect",
            about_label: "ABOUT NEBULA SOFTWARE DEVELOPMENT",
            about_title: "Engineering the Future of Enterprise Software",
            about_company: "NEBULA SOFTWARE DEVELOPMENT is a premier software engineering firm backed by our faith in the Creator God of the universe. Dedicated to catalyzing the digital evolution of businesses in Guatemala, we specialize in architecting robust technological infrastructure — encompassing bespoke software ecosystems, scalable digital platforms, and optimized operational frameworks — designed to modernize and elevate commercial operations to global standards.",
            mission_label: "CORE DIRECTIVE",
            mission_title: "Our Mission",
            mission_text: "Grounded in our core values, our mission is to engineer scalable, enterprise-grade technological solutions that drive digital transformation. By architecting adaptive software ecosystems and implementing flexible investment models optimized for the Guatemalan market, we empower organizations to streamline operations, maximize efficiency, and generate quantifiable economic growth.",
            vision_label: "FUTURE TRAJECTORY",
            vision_title: "Our Vision",
            vision_text: "To become the definitive technological partner for Guatemalan enterprises, recognized for seamlessly bridging the chasm between complex software engineering and pragmatic business execution, thereby orchestrating a nationwide paradigm shift towards absolute digital maturity.",
            clients_label: "DEPLOYMENT SHOWCASE",
            clients_title: "Trusted By: Crea Imagen",
            client_creaimagen: "Leading academy in the beauty and cosmetology industry. We architected and deployed a comprehensive educational management system for them, optimizing their entire operational pipeline—from student lifecycle and academic records to human resources and complex inventory management.",
            contact_label: "INITIATE CONNECTION",
            contact_title: "Let's Build Something.",
            contact_desc: "Drop a message and we'll architect the solution together.",
            contact_name: "Name",
            contact_subject: "Subject",
            contact_message: "Message",
            contact_btn: "SEND MESSAGE",
            neon_heading: "SPACE-GRADE SOFTWARE",
            neon_desc: "Engineered for zero downtime, infinite scalability, and uncompromising security. We build technological foundations that empower continuous commercial growth."
            neon_desc: "Engineered for zero downtime, infinite scalability, and uncompromising security. We build technological foundations that empower continuous commercial growth.",
            nav_projects: "Projects",
            neon_projects_btn: "EXPLORE R&D PROJECTS →",
            projects_header_label: "ADVANCED AEROSPACE & COMPUTATIONAL RESEARCH",
            projects_header_title: "Mission-Critical Systems & Space Exploration R&D",
            projects_header_desc: "Pushing the frontiers of orbital mechanics, edge artificial intelligence, satellite data fusion, and adaptive planetary robotics through international space collaborations and peer-reviewed research.",
            projects_back_home: "← Back to Home",
            projects_contact_cta: "PROPOSE SCIENTIFIC COLLABORATION",
            p1_tag: "SPACE GENERATION ADVISORY COUNCIL // NEO-PG",
            p1_role_badge: "ROLE: LEAD // ROTATION SPEED ALTERATION TEAM",
            p1_title: "Asteroid Mining Risk Assessment & Rotational Dynamics Pipeline",
            p1_desc: "As commercial asteroid mining ventures (such as AstroForge and Karman+) prepare to extract resources from Near-Earth Asteroids (NEAs), operations introduce unprecedented mission-critical hazards to the orbital environment. Leading the Rotation Speed Alteration division under the Space Generation Advisory Council (SGAC) and NEO-PG, we are engineering a specialized computational pipeline to simulate, quantify, and forecast critical physical consequences.",
            p1_hazards_title: "EVALUATED ORBITAL HAZARDS //",
            p1_h1_title: "Rotation Speed Alteration & Fragmentation:",
            p1_h1_desc: "Touchdowns, ascents, mineral ejecta thrusts, and unintended collisions can induce torque altering an asteroid's spin rate. Uncontrolled spin acceleration leads to rotational disruption, dispersing catastrophic debris fields across near-Earth space.",
            p1_h2_title: "Hypervelocity Dust Generation:",
            p1_h2_desc: "Micro-particulate plumes and ejecta from mechanical drilling and mineral processing capable of intersecting Earth-orbiting commercial and scientific satellites.",
            p1_h3_title: "Heliocentric Space Junk Insertion:",
            p1_h3_desc: "Spacecraft operating in heliocentric trajectories with Earth intersections introducing artificial collision impactors that threaten long-term orbital sustainability.",
            p1_h4_title: "Orbital Deviation of PHAs:",
            p1_h4_desc: "Severe interactions with Potentially Hazardous Asteroids (PHAs) creating worst-case trajectories that transform commercial targets into artificial impact threats.",
            p1_stakeholders_label: "TARGET POLICY & SAFETY STAKEHOLDERS:",
            p1_stakeholders_list: "Secure World Foundation · International Institute of Space Law (IISL) · UN COPUOS (Committee on the Peaceful Uses of Outer Space)",
            p2_tag: "INTERNATIONAL ASTRONAUTICAL FEDERATION // IAF GLOC",
            p2_badge: "PEER-REVIEWED SELECTED ABSTRACT // GLOC CONFERENCE",
            p2_title: "AIoT for Climate Response: Autonomous Environmental Monitoring & Early Detection",
            p2_desc: "Global climate monitoring faces major infrastructure and latency gaps in vulnerable regions. Presented and selected for the IAF Global Conference on Space for Emerging Countries (GLOC), this architecture bridges on-ground IoT sensor telemetry with orbital remote sensing through machine learning.",
            p2_tech_title: "CORE ARCHITECTURE & FUSION //",
            p2_t1_title: "Multiparameter IoT Sensing Grid:",
            p2_t1_desc: "Central processing unit sampling temperature, relative humidity, atmospheric trace gases (CO, NO, VOCs), water quality (pH, turbidity, conductivity), and solar irradiance.",
            p2_t2_title: "Local Edge Machine Learning:",
            p2_t2_desc: "Custom regression model running locally to classify anomalies and predict pollution peaks in real time, drastically cutting latency compared to centralized human pipelines.",
            p2_t3_title: "Satellite Earth Observation Fusion:",
            p2_t3_desc: "Cross-referencing real-time ground detections with Sentinel-2 multispectral and Landsat 8/9 optical-thermal datasets to evaluate surface water quality, thermal anomalies, vegetation health, and land use.",
            p3_tag: "PLANETARY ROBOTICS // ADAPTIVE SYSTEMS RESEARCH",
            p3_badge: "TELECOMMUNICATIONS + MECHANICAL ENGINEERING + DECISION ALGORITHMS",
            p3_title: "Adaptive Morphological Decision-Making for Autonomous Robotic Exploration",
            p3_desc: "Traditional exploration rovers are bound to fixed physical configurations that suffer severe degradation when encountering unexpected planetary terrains. This research establishes a novel computational framework that formalizes robot morphology as a dynamic operational variable rather than a static mechanical constraint.",
            p3_tech_title: "FRAMEWORK HIGHLIGHTS //",
            p3_t1_title: "Dynamic Morphology Selection Algorithm:",
            p3_t1_desc: "Dynamically models and selects physical configurations to maximize mission utility, factoring terrain roughness, obstacle density, local gravity, and the energetic cost of physical reconfiguration.",
            p3_t2_title: "Extreme Terrain Simulation:",
            p3_t2_desc: "Rigorous benchmark testing across simulated planetary environments: flat regolith, boulder fields, fractured rockscapes, and energy-restricted operational environments.",
            p3_t3_title: "Collaborative Multi-Agent Learning:",
            p3_t3_desc: "Autonomous knowledge-sharing protocols allowing rover fleets to exchange morphology performance telemetry, drastically reducing adaptation cycles across unexplored zones."
        },
        es: {
            nav_home: "Inicio",
            nav_about: "Nosotros",
            nav_clients: "Clientes",
            nav_contact: "Contacto",
            hero_subtitle: "Acelerando empresas hacia la era digital",
            hero_desc: "Arquitectando infraestructura tecnológica a medida para modernizar y escalar operaciones comerciales.",
            hero_btn: "Conectemos",
            about_label: "SOBRE NEBULA SOFTWARE DEVELOPMENT",
            about_title: "Diseñando el Futuro del Software Empresarial",
            about_company: "NEBULA SOFTWARE DEVELOPMENT es una firma de élite en ingeniería de software, respaldada en nuestra fe en el Dios creador del universo. Dedicados a catalizar la evolución digital de las empresas en Guatemala, nos especializamos en la arquitectura de infraestructura tecnológica robusta —que abarca ecosistemas de software a medida, plataformas digitales escalables y marcos operativos optimizados— diseñada para modernizar y elevar las operaciones comerciales a estándares globales.",
            mission_label: "DIRECTIVA CENTRAL",
            mission_title: "Nuestra Misión",
            mission_text: "Cimentados en nuestros valores fundamentales, nuestra misión es diseñar soluciones tecnológicas escalables de nivel empresarial que impulsen la transformación digital. Mediante la ingeniería de ecosistemas de software adaptables y la implementación de modelos de inversión flexibles optimizados para el mercado guatemalteco, empoderamos a las organizaciones para optimizar procesos, maximizar la eficiencia y generar un crecimiento económico cuantificable.",
            vision_label: "TRAYECTORIA FUTURA",
            vision_title: "Nuestra Visión",
            vision_text: "Ser el socio tecnológico definitivo para las empresas guatemaltecas, reconocidos por acortar la brecha entre la ingeniería de software compleja y la ejecución empresarial pragmática, orquestando así un cambio de paradigma a nivel nacional hacia la madurez digital absoluta.",
            clients_label: "EXHIBICIÓN DE DESPLIEGUE",
            clients_title: "Crea Imagen ha confiado en nosotros",
            client_creaimagen: "Academia líder en la industria de la belleza y la cosmetología. Arquitectamos e implementamos un sistema integral de gestión educativa para ellos, optimizando todo su flujo operativo: desde el ciclo de vida del estudiante y expedientes académicos, hasta recursos humanos y control complejo de inventarios.",
            contact_label: "INICIAR CONEXIÓN",
            contact_title: "Construyamos Algo.",
            contact_desc: "Manda un mensaje y diseñamos la solución juntos.",
            contact_name: "Nombre",
            contact_subject: "Asunto",
            contact_message: "Mensaje",
            contact_btn: "ENVIAR MENSAJE",
            neon_heading: "SOFTWARE DE NIVEL ESPACIAL",
            neon_desc: "Diseñado para cero tiempo de inactividad, escalabilidad infinita y seguridad intransigente. Construimos cimientos tecnológicos que empoderan el crecimiento comercial continuo."
            neon_desc: "Diseñado para cero tiempo de inactividad, escalabilidad infinita y seguridad intransigente. Construimos cimientos tecnológicos que empoderan el crecimiento comercial continuo.",
            nav_projects: "Proyectos",
            neon_projects_btn: "EXPLORAR PROYECTOS I+D →",
            projects_header_label: "INVESTIGACIÓN AEROESPACIAL Y COMPUTACIONAL AVANZADA",
            projects_header_title: "Sistemas de Misión Crítica e Innovación Espacial",
            projects_header_desc: "Expandiendo las fronteras de la mecánica orbital, inteligencia artificial en el borde, fusión satelital y robótica planetaria adaptativa a través de colaboraciones espaciales internacionales e investigación arbitrada.",
            projects_back_home: "← Volver al Inicio",
            projects_contact_cta: "PROPONER COLABORACIÓN CIENTÍFICA",
            p1_tag: "SPACE GENERATION ADVISORY COUNCIL // NEO-PG",
            p1_role_badge: "ROL: LEAD // EQUIPO DE ALTERACIÓN DE VELOCIDAD DE ROTACIÓN",
            p1_title: "Evaluación de Riesgos en Minería de Asteroides & Pipeline de Dinámica Rotacional",
            p1_desc: "Con el surgimiento de empresas comerciales de minería de asteroides (como AstroForge y Karman+) destinadas a la extracción en asteroides cercanos a la Tierra (NEAs), se generan riesgos de misión crítica sin precedentes en el entorno orbital. Como líder del equipo de Alteración de Velocidad de Rotación bajo el Space Generation Advisory Council (SGAC) y NEO-PG, desarrollamos un pipeline computacional especializado para modelar, cuantificar y predecir estas consecuencias físicas.",
            p1_hazards_title: "AMENAZAS ORBITALES EVALUADAS //",
            p1_h1_title: "Alteración de Velocidad de Rotación & Fragmentación:",
            p1_h1_desc: "Aterrizajes, despegues, expulsión de eyecciones y colisiones no intencionales alteran el spin rate del asteroide. La aceleración descontrolada de rotación puede provocar fragmentación rotacional, dispersando peligrosos escombros en el espacio cercano a la Tierra.",
            p1_h2_title: "Generación de Polvo a Hipervelocidad:",
            p1_h2_desc: "Plumas de micropartículas y eyecciones de perforación mecánica y procesamiento de minerales capaces de interceptar órbitas de satélites comerciales y científicos terrestres.",
            p1_h3_title: "Introducción de Basura Espacial Heliocéntrica:",
            p1_h3_desc: "Naves espaciales operando en órbitas heliocéntricas con intersección terrestre, introduciendo potenciales impactores artificiales que amenazan la sostenibilidad espacial a largo plazo.",
            p1_h4_title: "Alteración Orbital de Asteroides Potencialmente Peligrosos (PHAs):",
            p1_h4_desc: "Interacciones de gran escala con PHAs que, en el peor escenario, podrían desviar sus órbitas y generar una amenaza de impacto artificial contra la Tierra.",
            p1_stakeholders_label: "DIFUSIÓN A ENTIDADES CLAVE DE POLÍTICA Y SEGURIDAD ESPACIAL:",
            p1_stakeholders_list: "Secure World Foundation · International Institute of Space Law (IISL) · Comité de la ONU para el Uso Pacífico del Espacio Ultraterrestre (UN COPUOS)",
            p2_tag: "FEDERACIÓN ASTRONÁUTICA INTERNACIONAL // IAF GLOC",
            p2_badge: "ABSTRACT ARBITRADO SELECCIONADO // CONFERENCIA GLOC",
            p2_title: "AIoT para Respuesta Climática: Monitoreo Ambiental Autónomo y Detección Temprana",
            p2_desc: "El monitoreo climático global enfrenta severos límites de infraestructura y latencia en regiones críticas. Seleccionado para la Conferencia GLOC de la Federación Astronáutica Internacional (IAF), este sistema une telemetría IoT terrestre con teledetección orbital mediante aprendizaje automático.",
            p2_tech_title: "ARQUITECTURA CENTRAL Y FUSIÓN //",
            p2_t1_title: "Red de Sensores IoT Multiparamétrica:",
            p2_t1_desc: "Unidad central de procesamiento que mide temperatura, humedad relativa, gases atmosféricos (CO, NO, VOCs), calidad hídrica (pH, turbidez, conductividad) y niveles de irradiancia solar.",
            p2_t2_title: "Machine Learning en el Borde:",
            p2_t2_desc: "Modelo entrenado específicamente para clasificar anomalías y predecir picos de contaminación en tiempo real, optimizando radicalmente los tiempos de respuesta frente al análisis manual.",
            p2_t3_title: "Fusión con Observación Satelital de la Tierra:",
            p2_t3_desc: "Contraste de detecciones IoT con imágenes multiespectrales de Sentinel-2 y térmicas de Landsat 8/9, evaluando temperatura superficial del agua, turbidez, estado de la vegetación y uso de suelo.",
            p3_tag: "ROBÓTICA PLANETARIA // SISTEMAS ADAPTATIVOS",
            p3_badge: "TELECOMUNICACIONES + ING. MECÁNICA + ALGORITMOS DE DECISIÓN",
            p3_title: "Toma de Decisiones Morfológicas Adaptativas para Exploración Robótica Autónoma",
            p3_desc: "Los robots de exploración tradicionales operan bajo arquitecturas físicas rígidas que sufren degradación al enfrentar terrenos planetarios impredecibles. Esta investigación formaliza la morfología robótica como una variable operacional dinámica en lugar de una restricción mecánica estática.",
            p3_tech_title: "COMPONENTES DEL MARCO COMPUTACIONAL //",
            p3_t1_title: "Algoritmo de Selección Morfológica Dinámica:",
            p3_t1_desc: "Modela y selecciona la configuración física óptima para maximizar la utilidad de la misión, considerando rugosidad del terreno, densidad de obstáculos, gravedad local y el costo energético de reconfiguración.",
            p3_t2_title: "Simulación en Terrenos Extremos:",
            p3_t2_desc: "Evaluación exhaustiva en entornos planetarios simulados: regolito plano, campos rocosos, terrenos de obstáculos irregulares y condiciones con severas restricciones de recursos.",
            p3_t3_title: "Aprendizaje Colaborativo Multiagente:",
            p3_t3_desc: "Protocolos de intercambio de conocimiento entre múltiples agentes para compartir telemetría de rendimiento morfológico, reduciendo drásticamente los tiempos de adaptación en zonas inexploradas."
        }
    };

    let currentLang = 'es';
    let currentLang = localStorage.getItem('nebula_lang') || 'es';
    const langToggleBtn = document.getElementById('langToggle');
    const langToggleEsBtn = document.getElementById('langToggleEsMobile');
    const langToggleEnBtn = document.getElementById('langToggleEnMobile');

    function translatePage(lang) {
        if (!translations[lang]) lang = 'es';
        currentLang = lang;
        localStorage.setItem('nebula_lang', lang);

        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (translations[lang][key]) {
                el.textContent = translations[lang][key];
            }
        });
        document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
            const key = el.getAttribute('data-i18n-placeholder');
            if (translations[lang][key]) {
                el.placeholder = translations[lang][key];
            }
        });
        document.documentElement.lang = lang;
        if (langToggleBtn) {
            langToggleBtn.textContent = lang === 'en' ? 'ES / EN' : 'EN / ES';
        }
    }

    langToggleBtn?.addEventListener('click', () => {
        currentLang = currentLang === 'en' ? 'es' : 'en';
        translatePage(currentLang);
    });

    langToggleEsBtn?.addEventListener('click', () => {
        currentLang = 'es';
        translatePage('es');
    });

    langToggleEnBtn?.addEventListener('click', () => {
        currentLang = 'en';
        translatePage('en');
    });

    // Idioma por defecto: Español
    translatePage('es');
    // Inicializar con el idioma seleccionado (por defecto español)
    translatePage(currentLang);

    // === CONTACT FORM: open mailto with subject + body ===
    window.sendEmail = function() {
        const name    = (document.getElementById('cf-name')?.value || '').trim();
        const subject = (document.getElementById('cf-subject')?.value || '').trim() || 'Inquiry from Nebula Website';
        const message = (document.getElementById('cf-message')?.value || '').trim();
        const body    = name ? 'Name: ' + name + '\n\n' + message : message;
        window.location.href = 'mailto:info@nebulasd.solutions?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    };

    // === BACKGROUND SCROLL ZOOM ANIMATION ===
    const bgLayer = document.getElementById('bg-layer');
    if (bgLayer) {
        window.addEventListener('scroll', () => {
            const scrollPos = window.scrollY;
            const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
            
            if (maxScroll > 0) {
                const scrollPercent = scrollPos / maxScroll;
                // Escala desde 1 hasta 1.15 (15% de zoom)
                const scaleValue = 1 + (scrollPercent * 0.65);
                bgLayer.style.transform = `scale(${scaleValue})`;
            }
        });
    }

});