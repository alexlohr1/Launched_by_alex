import { createContext, useContext, useEffect } from "react";
import { useLocation, useNavigate } from "react-router";
import { getLocalePath } from "./seoConfig";

const LanguageContext = createContext();

const translations = {
  en: {
    nav: {
      home: "Home",
      work: "Work",
      services: "Services",
      process: "Process",
      about: "Alex",
      contact: "Contact",
      start: "Start a Project",
    },

    footer: {
      tagline: "DESIGN • DEVELOPMENT • BRANDING",
      copyright: "All rights reserved.",
    },

    marquee:
      "WEB DESIGN ✦ DEVELOPMENT ✦ BRANDING ✦ LOGOS ✦ MULTIMEDIA ✦ HOSTING ✦ WEB DESIGN ✦ DEVELOPMENT ✦ BRANDING ✦ LOGOS ✦ MULTIMEDIA ✦ HOSTING ✦",

    home: {
      available: "AVAILABLE FOR NEW PROJECTS",
      eyebrow: "WEB • BRAND • DIGITAL",
      hero1: "YOUR IDEA.",
      hero2: "LAUNCHED.",
      description:
        "Websites, brands, and digital experiences built to turn ambitious ideas into something people remember.",
      start: "Start a Project ↗︎",
      exploreWork: "Explore Our Work",
      scroll: "SCROLL TO EXPLORE",

      whatWeDo: "WHAT WE DO",
      statement1: "WE DON'T JUST BUILD",
      statement2: "WEBSITES.",
      statement3: "WE LAUNCH THEM.",

      capabilities: "01 / CAPABILITIES",
      everything1: "Everything you need",
      everything2: "to go live.",

      services: [
        {
          number: "01",
          title: "Web Design",
          description:
            "Digital experiences built around your business.",
        },
        {
          number: "02",
          title: "Development",
          description:
            "Fast, responsive websites built for the real world.",
        },
        {
          number: "03",
          title: "Branding",
          description:
            "Logos and identities designed to be remembered.",
        },
        {
          number: "04",
          title: "Multimedia",
          description:
            "Creative assets that keep your brand moving.",
        },
      ],

      exploreServices: "Explore All Services ↗︎",

      why: "WHY LAUNCHED?",
      notJust1: "NOT JUST",
      notJust2: "ANOTHER",
      notJust3: "WEBSITE.",

      benefits: [
        {
          number: "01",
          title: "BUILT FOR YOU",
          description:
            "Every project is shaped around the needs of your business.",
        },
        {
          number: "02",
          title: "ONE PROCESS",
          description:
            "Strategy, design, branding, development, and launch all in one place.",
        },
        {
          number: "03",
          title: "SEAMLESS INTEGRATION",
          description:
            "Responsive experiences designed to function seamlessly on desktop, tablet, and mobile.",
        },
        {
          number: "04",
          title: "AFTER LAUNCH",
          description:
            "Hosting, maintenance, updates, and support to keep your website moving forward.",
        },
      ],

      aboutLabel: "02 / ABOUT",
      about1: "GOOD DESIGNS",
      about2: "SHOULD",
      about3: "DO SOMETHING.",

      aboutLead:
        "LAUNCHED by Alex is a digital studio focused on turning ideas into reality.",

      aboutText:
        "From your first logo to a complete digital presence, every project combines thoughtful design, technology, and strategy.",

      values: [
        ["01", "DESIGN", "Direct the idea."],
        ["02", "BUILD", "Turn the concept into reality."],
        ["03", "LAUNCH", "Take off into the world."],
      ],

      meetAlex: "Meet Alex ↗︎",
      ourProcess: "Our Process",
      haveIdea: "HAVE AN IDEA?",
      lets: "LET'S",
      launchIt: "LAUNCH IT.",
    },

    work: {
      label: "SELECTED WORK",
      title1: "MADE TO",
      title2: "STAND OUT.",
      description:
        "Websites, identities, and digital experiences built with purpose.",

      projects: [
        {
          number: "01",
          name: "LAUNCHED BY ALEX",
          type: "WEB DESIGN / DEVELOPMENT / BRANDING",
          image: "/project-launched.jpg",
          url: "https://www.launchedbyalex.com/",
        },
        {
          number: "02",
          name: "AD ASTRA SCHOLARS",
          type: "WEB DESIGN / DEVELOPMENT",
          image: "/project-adastra.jpg",
          url: "https://www.adastrascholars.com/",
        },
        {
          number: "03",
          name: "HAIR SALON DEMO",
          type: "WEB DESIGN / DEVELOPMENT",
          image: "/project-salon.jpg",
          url: "https://cuts-color-style.vercel.app/",
        },
        {
          number: "04",
          name: "CAR MECHANIC DEMO",
          type: "WEB DESIGN / DEVELOPMENT",
          image: "/project-mechanic.jpg",
          url: "https://website-v4vm.vercel.app/",
        },
      ],

      comingSoon: "COMING SOON",
      next: "YOUR PROJECT COULD BE NEXT.",
      nextDescription:
        "Have something in mind? Let's build it.",
      start: "Start a Project ↗︎",
    },

    servicesPage: {
      label: "CUSTOM PROJECTS",
      title1: "FROM IDEA",
      title2: "TO LAUNCH.",
      description:
        "Choose a design package below, or start at $999 for original page layouts and a guided website launch.",

      mostPopular: "MOST POPULAR",
      starting: "STARTING FROM",

      services: [
        {
          number: "01",
          title: "Website Design",
          price: "$500",
          description:
            "A complete, custom-built website for businesses that need a clean, polished digital presence.",
          features: [
            "Custom UI/UX Design",
            "Responsive Development",
            "Landing Pages",
            "Business Websites",
            "Portfolio Websites",
            "Mobile Optimization",
          ],
        },
        {
          number: "02",
          title: "Advanced Website Design",
          price: "$1,500",
          featured: true,
          description:
            "Custom websites with advanced functionality, interactions, and development tailored to your needs.",
          features: [
            "Everything in Website Design",
            "Custom Development",
            "Interactive Elements",
            "Advanced Animations",
            "Third-Party Integrations",
            "SEO Foundations",
            
          ],
        },
        {
          number: "03",
          title: "Brand Identity",
          price: "$750",
          description:
            "A cohesive visual identity designed to make your business recognizable.",
          features: [
            "Logo Design",
            "Color System",
            "Typography",
            "Brand Direction",
            "Brand Guidelines",
            "Social Assets",
          ],
        },
        {
          number: "04",
          title: "Creative + Multimedia",
          price: "$250",
          description:
            "Digital creative work that extends your brand beyond the website.",
          features: [
            "Digital Graphics",
            "Social Content",
            "Marketing Materials",
            "Motion Graphics",
            "Presentation Design",
            "Multimedia Assets",
          ],
        },
      ],

      ongoing: "ONGOING SUPPORT",
      keep1: "KEEP YOUR SITE",
      keep2: "IN ORBIT.",
      keepDescription:
        "Hosting, maintenance, updates, and support after launch.",

      recommended: "RECOMMENDED",
      month: "/ MONTH",
      getStarted: "GET STARTED ↗︎",

      memberships: [
        {
          name: "ESSENTIAL",
          price: "49",
          features: [
            "Managed Hosting",
            "SSL Security",
            "Routine Backups",
            "Software Updates",
            "Basic Support",
          ],
        },
        {
          name: "LAUNCH+",
          price: "99",
          featured: true,
          features: [
            "Everything in Essential",
            "Minor Content Updates",
            "Performance Monitoring",
            "Priority Support",
            "Monthly Site Check",
          ],
        },
        {
          name: "PRO",
          price: "199",
          features: [
            "Everything in Launch+",
            "Up to 2 Hours of Site Updates / Month",
            "Monthly Analytics Review",
            "Priority Support",
            "Priority Scheduling",
          ],
        },
      ],

      unsure: "NOT SURE WHAT YOU NEED?",
      unsureDescription:
        "Tell us what you're trying to build. We'll figure out the right approach together.",
      talk: "Contact Us ↗︎",
    },

    process: {
      label: "THE PROCESS",
      title1: "FROM ZERO",
      title2: "TO LAUNCH.",
      description:
        "A clear process keeps every project moving in the right direction.",

      steps: [
        [
          "01",
          "DISCOVER",
          "We learn about your business, goals, audience, competition, and what success should look like.",
        ],
        [
          "02",
          "DIRECTION",
          "We establish the strategy, visual direction, structure, and priorities for the project.",
        ],
        [
          "03",
          "DESIGN",
          "The idea begins taking shape through layouts, typography, color, imagery, and interaction.",
        ],
        [
          "04",
          "BUILD",
          "Approved designs become a responsive, functional digital experience.",
        ],
        [
          "05",
          "TEST",
          "We test screens, interactions, performance, responsiveness, and the final user experience.",
        ],
        [
          "06",
          "LAUNCH",
          "Final checks are complete. The countdown ends and your new digital presence is ready to launch.",
        ],
      ],

      final: "FINAL SEQUENCE",
      launch: "LAUNCH",
      start: "Start Your Launch ↗︎",
    },

    about: {
      label: "BEHIND THE LAUNCH",
      title1: "MEET",
      description: "I’m Alex, the designer and developer behind Launched by Alex in Miami. When you reach out, you’re talking to the person building your project.",
      approach: "I start with what your customer needs to do, whether that’s comparing services, getting a quote or booking a visit. Then I design the pages, build the tools and test the details on desktop and mobile.",
      portrait: "Alex, founder of Launched by Alex",
      role: "FOUNDER   /   DESIGNER   /   DEVELOPER",
    },

    contact: {
      label: "CONTACT",
      title1: "LET'S BUILD",
      title2: "SOMETHING.",
      description:
        "Tell us where you are, where you're trying to go, and what you're looking to create.",

      name: "YOUR NAME",
      namePlaceholder: "Your name",
      email: "EMAIL",
      emailPlaceholder: "you@company.com",

      need: "WHAT DO YOU NEED?",
      chooseService: "Choose a service",

      serviceOptions: [
        "Website design and development",
        "Hosting and maintenance",
        "Something else",
      ],

      budget: "ESTIMATED BUDGET",
      chooseBudget: "Choose your budget",

      budgetOptions: [
        "Under $1,000",
        "$1,000 – $2,500",
        "$2,500 – $5,000",
        "$5,000+",
        "I'm not sure yet",
      ],

      message: "TELL US ABOUT YOUR PROJECT",
      messagePlaceholder:
        "What are you looking to build?",

      send: "SEND PROJECT INQUIRY ↗︎",
      privacyNote:
        "Please leave out passwords, payment details and private customer data.",

      direct: "DIRECT CONTACT",
      phone: "PHONE",

      accepting: "Accepting new projects",
      booking:
        "Currently booking upcoming launches.",

      alert:
        "Thanks! We received your request and will be in touch soon.",
      error: "We couldn't send your request. Please try again.",
    },
  },

  es: {
    nav: {
      home: "Inicio",
      work: "Proyectos",
      services: "Servicios",
      process: "Proceso",
      about: "Alex",
      contact: "Contacto",
      start: "Iniciar Proyecto",
    },

    footer: {
      tagline: "DISEÑO • DESARROLLO • MARCA",
      copyright: "Todos los derechos reservados.",
    },

    marquee:
      "DISEÑO WEB ✦ DESARROLLO ✦ MARCA ✦ LOGOTIPOS ✦ MULTIMEDIA ✦ HOSTING ✦ DISEÑO WEB ✦ DESARROLLO ✦ MARCA ✦ LOGOTIPOS ✦ MULTIMEDIA ✦ HOSTING ✦",

    home: {
      available: "DISPONIBLES PARA NUEVOS PROYECTOS",
      eyebrow: "WEB • MARCA • DIGITAL",
      hero1: "TU IDEA.",
      hero2: "LANZADA.",
      description:
        "Sitios web, marcas y experiencias digitales creados para convertir ideas ambiciosas en algo memorable.",
      start: "Iniciar Proyecto ↗︎",
      exploreWork: "Explorar Nuestro Trabajo",
      scroll: "DESLIZA PARA EXPLORAR",

      whatWeDo: "LO QUE HACEMOS",
      statement1: "NO SOLO CREAMOS",
      statement2: "SITIOS WEB.",
      statement3: "LOS LANZAMOS.",

      capabilities: "01 / CAPACIDADES",
      everything1: "Todo lo que necesitas",
      everything2: "para lanzar.",

      services: [
        {
          number: "01",
          title: "Diseño Web",
          description:
            "Experiencias digitales creadas alrededor de tu negocio.",
        },
        {
          number: "02",
          title: "Desarrollo",
          description:
            "Sitios web rápidos y adaptables creados para el mundo real.",
        },
        {
          number: "03",
          title: "Marca",
          description:
            "Logotipos e identidades diseñados para ser recordados.",
        },
        {
          number: "04",
          title: "Multimedia",
          description:
            "Contenido creativo que mantiene tu marca en movimiento.",
        },
      ],

      exploreServices: "Explorar Todos los Servicios ↗︎",

      why: "¿POR QUÉ LAUNCHED?",
      notJust1: "NO SOLO",
      notJust2: "OTRO",
      notJust3: "SITIO WEB.",

      benefits: [
        {
          number: "01",
          title: "HECHO PARA TI",
          description:
            "Cada proyecto se adapta a las necesidades de tu negocio.",
        },
        {
          number: "02",
          title: "UN SOLO PROCESO",
          description:
            "Estrategia, diseño, marca, desarrollo y lanzamiento, todo en un solo lugar.",
        },
        {
          number: "03",
          title: "INTEGRACIÓN PERFECTA",
          description:
            "Experiencias adaptables diseñadas para funcionar perfectamente en computadora, tableta y móvil.",
        },
        {
          number: "04",
          title: "DESPUÉS DEL LANZAMIENTO",
          description:
            "Hosting, mantenimiento, actualizaciones y soporte para mantener tu sitio avanzando.",
        },
      ],

      aboutLabel: "02 / NOSOTROS",
      about1: "EL BUEN DISEÑO",
      about2: "DEBE",
      about3: "HACER ALGO.",

      aboutLead:
        "LAUNCHED by Alex es un estudio digital enfocado en convertir ideas en realidad.",

      aboutText:
        "Desde tu primer logotipo hasta una presencia digital completa, cada proyecto combina diseño, tecnología y estrategia.",

      values: [
        ["01", "DISEÑAR", "Darle dirección a la idea."],
        ["02", "CREAR", "Convertir el concepto en realidad."],
        ["03", "LANZAR", "Llevarlo al mundo."],
      ],

      meetAlex: "Conoce a Alex ↗︎",
      ourProcess: "Nuestro Proceso",
      haveIdea: "¿TIENES UNA IDEA?",
      lets: "VAMOS A",
      launchIt: "LANZARLA.",
    },

    work: {
      label: "PROYECTOS SELECCIONADOS",
      title1: "CREADOS PARA",
      title2: "DESTACAR.",
      description:
        "Sitios web, identidades y experiencias digitales creados con propósito.",

      projects: [
        {
          number: "01",
          name: "LAUNCHED BY ALEX",
          type: "DISEÑO WEB / DESARROLLO / MARCA",
          image: "/project-launched.jpg",
          url: "https://www.launchedbyalex.com/",
        },
        {
          number: "02",
          name: "AD ASTRA SCHOLARS",
          type: "DISEÑO WEB / DESARROLLO",
          image: "/project-adastra.jpg",
          url: "https://www.adastrascholars.com/",
        },
        {
          number: "03",
          name: "DEMO DE SALÓN",
          type: "DISEÑO WEB / DESARROLLO",
          image: "/project-salon.jpg",
          url: "https://cuts-color-style.vercel.app/",
        },
        {
          number: "04",
          name: "DEMO DE MECÁNICA",
          type: "DISEÑO WEB / DESARROLLO",
          image: "/project-mechanic.jpg",
          url: "https://website-v4vm.vercel.app/",
        },
      ],

      comingSoon: "PRÓXIMAMENTE",
      next: "TU PROYECTO PODRÍA SER EL PRÓXIMO.",
      nextDescription:
        "¿Tienes algo en mente? Hagámoslo realidad.",
      start: "Iniciar Proyecto ↗︎",
    },

    servicesPage: {
      label: "PROYECTOS A MEDIDA",
      title1: "DE LA IDEA",
      title2: "AL LANZAMIENTO.",
      description:
        "Elige uno de los paquetes de diseño o pide un sitio con diseños de página originales y acompañamiento durante la publicación desde $999.",

      mostPopular: "MÁS POPULAR",
      starting: "DESDE",

      services: [
        {
          number: "01",
          title: "Diseño Web",
          price: "$500",
          description:
            "Un sitio web completo y personalizado para negocios que necesitan una presencia digital limpia y profesional.",
          features: [
            "Diseño UX/UI personalizado",
            "Desarrollo Adaptable",
            "Landing Pages",
            "Sitios para Negocios",
            "Portafolios",
            "Optimización Móvil",
          ],
        },
        {
          number: "02",
          title: "Diseño Web Avanzado",
          price: "$1,500",
          featured: true,
          description:
            "Sitios web personalizados con funcionalidad avanzada, interacciones y desarrollo adaptado a tus necesidades.",
          features: [
            "Todo en Diseño Web",
            "Desarrollo Personalizado",
            "Elementos Interactivos",
            "Animaciones Avanzadas",
            "Integraciones con servicios externos",
            "Fundamentos de SEO",
          ],
        },
        {
          number: "03",
          title: "Identidad de Marca",
          price: "$750",
          description:
            "Una identidad visual cohesiva diseñada para hacer que tu negocio sea reconocible.",
          features: [
            "Diseño de Logotipo",
            "Sistema de Colores",
            "Tipografía",
            "Dirección de Marca",
            "Guía de Marca",
            "Contenido para Redes",
          ],
        },
        {
          number: "04",
          title: "Creatividad + Multimedia",
          price: "$250",
          description:
            "Contenido digital creativo que lleva tu marca más allá del sitio web.",
          features: [
            "Gráficos Digitales",
            "Contenido Social",
            "Materiales de Marketing",
            "Motion Graphics",
            "Diseño de Presentaciones",
            "Contenido Multimedia",
          ],
        },
      ],

      ongoing: "SOPORTE CONTINUO",
      keep1: "MANTÉN TU SITIO",
      keep2: "EN ÓRBITA.",
      keepDescription:
        "Hosting, mantenimiento, actualizaciones y soporte después del lanzamiento.",

      recommended: "RECOMENDADO",
      month: "/ MES",
      getStarted: "COMENZAR ↗︎",

      memberships: [
        {
          name: "ESENCIAL",
          price: "49",
          features: [
            "Hosting Administrado",
            "Seguridad SSL",
            "Copias de Seguridad",
            "Actualizaciones de Software",
            "Soporte Básico",
          ],
        },
        {
          name: "LAUNCH+",
          price: "99",
          featured: true,
          features: [
            "Todo en Esencial",
            "Actualizaciones Menores de Contenido",
            "Monitoreo de Rendimiento",
            "Soporte Prioritario",
            "Revisión Mensual del Sitio",
          ],
        },
        {
          name: "PRO",
          price: "199",
          features: [
            "Todo en Launch+",
            "Hasta 2 Horas de Actualizaciones al Mes",
            "Revisión mensual de analítica web",
            "Soporte Prioritario",
            "Programación Prioritaria",
          ],
        },
      ],

      unsure: "¿NO SABES QUÉ NECESITAS?",
      unsureDescription:
        "Cuéntanos qué quieres crear. Juntos encontraremos el enfoque adecuado.",
      talk: "Contáctanos ↗︎",
    },

    process: {
      label: "EL PROCESO",
      title1: "DESDE CERO",
      title2: "AL LANZAMIENTO.",
      description:
        "Un proceso claro mantiene cada proyecto avanzando en la dirección correcta.",

      steps: [
        [
          "01",
          "DESCUBRIR",
          "Conocemos tu negocio, tus objetivos, tu público, la competencia y cómo medir el éxito del proyecto.",
        ],
        [
          "02",
          "DIRECCIÓN",
          "Definimos la estrategia, dirección visual, estructura y prioridades del proyecto.",
        ],
        [
          "03",
          "DISEÑO",
          "La idea comienza a tomar forma a través de composiciones, tipografía, color, imágenes e interacciones.",
        ],
        [
          "04",
          "DESARROLLO",
          "Los diseños aprobados se convierten en una experiencia digital adaptable y funcional.",
        ],
        [
          "05",
          "PRUEBAS",
          "Probamos el sitio en distintas pantallas, revisamos las interacciones, el rendimiento y la experiencia de usuario.",
        ],
        [
          "06",
          "LANZAMIENTO",
          "Con las últimas revisiones completas, termina la cuenta regresiva. Tu nueva presencia digital está lista para despegar.",
        ],
      ],

      final: "SECUENCIA FINAL",
      launch: "LANZAMIENTO",
      start: "Inicia Tu Lanzamiento ↗︎",
    },

    about: {
      label: "DETRÁS DE LAUNCHED BY ALEX",
      title1: "SOY",
      description: "Soy Alex, diseñador y desarrollador en Miami y fundador de Launched by Alex. Cuando me escribes, hablas directamente con la persona que va a crear tu proyecto.",
      approach: "Empiezo por lo que tu cliente necesita hacer, ya sea comparar servicios, pedir una cotización o reservar una cita. Después diseño las páginas, desarrollo las herramientas y pruebo cada detalle en computadora y móvil.",
      portrait: "Alex, fundador de Launched by Alex",
      role: "FUNDADOR   /   DISEÑADOR   /   DESARROLLADOR",
    },

    contact: {
      label: "CONTACTO",
      title1: "VAMOS A CREAR",
      title2: "ALGO.",
      description:
        "Cuéntanos dónde estás, hacia dónde quieres llegar y qué quieres crear.",

      name: "TU NOMBRE",
      namePlaceholder: "Tu nombre",
      email: "CORREO ELECTRÓNICO",
      emailPlaceholder: "tu@empresa.com",

      need: "¿QUÉ NECESITAS?",
      chooseService: "Selecciona un servicio",

      serviceOptions: [
        "Diseño y desarrollo web",
        "Hosting y mantenimiento",
        "Otro servicio",
      ],

      budget: "PRESUPUESTO ESTIMADO",
      chooseBudget: "Selecciona tu presupuesto",

      budgetOptions: [
        "Menos de $1,000",
        "$1,000 – $2,500",
        "$2,500 – $5,000",
        "$5,000+",
        "Aún no estoy seguro",
      ],

      message: "CUÉNTANOS SOBRE TU PROYECTO",
      messagePlaceholder:
        "¿Qué estás buscando crear?",

      send: "ENVIAR SOLICITUD ↗︎",
      privacyNote:
        "No incluyas contraseñas, datos de pago ni información privada de clientes.",

      direct: "CONTACTO DIRECTO",
      phone: "TELÉFONO",

      accepting: "Aceptando nuevos proyectos",
      booking:
        "Actualmente reservando próximos lanzamientos.",

      alert:
        "¡Gracias! Hemos recibido tu solicitud y pronto nos pondremos en contacto contigo.",
      error: "No se pudo enviar el formulario. Por favor, inténtalo de nuevo.",
    },
  },
};

export function LanguageProvider({ children }) {
  const { pathname, search, hash } = useLocation();
  const navigate = useNavigate();
  const language = pathname === "/es" || pathname.startsWith("/es/") ? "es" : "en";
  const setLanguage = (nextLanguage) => {
    if (nextLanguage !== "en" && nextLanguage !== "es") return;
    const basePath = language === "es" ? pathname.slice(3) || "/" : pathname;
    navigate({ pathname: getLocalePath(basePath, nextLanguage), search, hash });
  };
  useEffect(() => { document.documentElement.lang = language; }, [language]);
  return (
    <LanguageContext.Provider value={{ language, setLanguage, t: translations[language] }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}