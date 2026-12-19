import { offerRoute, services } from "./serviceCatalog.js";

/** The single source of truth for both rendered and static SEO output. */
export const SITE_URL = "https://www.launchedbyalex.com";
export const BRAND = "Launched by Alex";
export const PAGE_PATHS = ["/", "/work", "/services", "/process", "/team", "/contact"];
export const BREADCRUMB_LABELS = {
  "/work": { en: "Work", es: "Proyectos" },
  "/services": { en: "Services", es: "Servicios" },
  "/process": { en: "Process", es: "Proceso" },
  "/team": { en: "Alex", es: "Alex" },
  "/contact": { en: "Contact", es: "Contacto" },
};

export const seoPages = {
  "/": {
    en: {
      title: "Custom Web Design & Development | Launched by Alex",
      description: "Launch a website that stands out. Launched by Alex creates custom web design, development, branding, and digital experiences for growing businesses.",
    },
    es: {
      title: "Diseño y Desarrollo Web Personalizado | Launched by Alex",
      description: "Haz realidad tu próxima idea con Launched by Alex: diseño y desarrollo web a medida, identidad de marca y experiencias digitales para negocios en crecimiento.",
    },
  },
  "/work": {
    en: {
      title: "Web Design Portfolio & Projects | Launched by Alex",
      description: "Explore selected websites, brand experiences, and digital projects created by Launched by Alex. See our approach to design and development in action.",
    },
    es: {
      title: "Portafolio de Diseño Web y Proyectos | Launched by Alex",
      description: "Explora sitios web, experiencias de marca y proyectos digitales creados por Launched by Alex. Descubre nuestro trabajo de diseño y desarrollo.",
    },
  },
  "/services": {
    en: {
      title: "Web Design, Business Tools & Pricing | Launched by Alex",
      description: "Try four interactive examples and compare prices for web design, calculators, data dashboards, spreadsheet cleanup, content, branding and hosting.",
    },
    es: {
      title: "Diseño web, herramientas y precios | Launched by Alex",
      description: "Prueba cuatro ejemplos y compara precios de diseño web, cotizadores, paneles de ventas, hojas de cálculo, contenido, identidad de marca y alojamiento.",
    },
  },
  "/process": {
    en: {
      title: "Our Website Design & Launch Process | Launched by Alex",
      description: "See our web design process, from discovery and strategy to design, development, testing, and a carefully planned website launch.",
    },
    es: {
      title: "Nuestro Proceso de Diseño y Lanzamiento Web | Launched by Alex",
      description: "Conoce nuestro proceso de creación de sitios web: descubrimiento, estrategia, diseño, desarrollo, pruebas y lanzamiento.",
    },
  },
  "/team": {
    en: {
      title: "Meet Alex, Miami Web Designer & Developer | Launched by Alex",
      description: "Meet Alex, the Miami designer and developer behind Launched by Alex. Work directly with the founder on websites, data projects and business tools.",
    },
    es: {
      title: "Conoce a Alex, diseñador y desarrollador web | Launched by Alex",
      description: "Conoce a Alex, diseñador y desarrollador web en Miami. Trabaja directamente con el fundador de Launched by Alex en tu próximo proyecto digital.",
    },
  },
  "/contact": {
    en: {
      title: "Start Your Website or Branding Project | Launched by Alex",
      description: "Have a new website or branding project in mind? Contact Launched by Alex to discuss your goals and plan your next launch.",
    },
    es: {
      title: "Inicia Tu Proyecto Web o de Marca | Launched by Alex",
      description: "¿Tienes un proyecto de diseño web o branding? Contacta a Launched by Alex para hablar de tus objetivos y planear tu próximo lanzamiento.",
    },
  },
};

export function getLocalePath(path = "/", language = "en") {
  const normalized = path === "/" ? "/" : `/${path.replace(/^\/+|\/+$/g, "")}`;
  return language === "es" ? `/es${normalized === "/" ? "" : normalized}` : normalized;
}

export function getSeoData(pathname = "/") {
  const clean = pathname.replace(/\/+$/, "") || "/";
  const language = clean === "/es" || clean.startsWith("/es/") ? "es" : "en";
  const pagePath = language === "es" ? clean.slice(3) || "/" : clean;
  const safePage = PAGE_PATHS.includes(pagePath) ? pagePath : "/";
  const page = seoPages[safePage][language];
  const path = getLocalePath(safePage, language);
  return {
    ...page,
    path,
    pagePath: safePage,
    language,
    url: `${SITE_URL}${path}`,
    englishUrl: `${SITE_URL}${getLocalePath(safePage, "en")}`,
    spanishUrl: `${SITE_URL}${getLocalePath(safePage, "es")}`,
    image: `${SITE_URL}/og-image.png`,
    imageAlt: language === "es" ? "Launched by Alex — diseño y desarrollo web" : "Launched by Alex — web design and development",
    ogLocale: language === "es" ? "es_US" : "en_US",
  };
}

export function getOfferUrl(service, language) {
  const { pathname, search, hash } = offerRoute(service);
  return SITE_URL + getLocalePath(pathname, language) + search + hash;
}

/** Structured data does not invent a physical address, reviews or awards. */
export function getStructuredData(pathname = "/") {
  const data = getSeoData(pathname);
  const orgId = `${SITE_URL}/#organization`;
  const pageId = `${data.url}#webpage`;
  const graph = [
    {
      "@type": "Organization",
      "@id": orgId,
      name: BRAND,
      url: SITE_URL,
      logo: { "@type": "ImageObject", url: `${SITE_URL}/Logo_Full.png` },
      email: "info@launchedbyalex.com",
      telephone: "+1-786-216-5254",
      contactPoint: {
        "@type": "ContactPoint",
        telephone: "+1-786-216-5254",
        email: "info@launchedbyalex.com",
        contactType: "customer service",
        availableLanguage: ["English", "Spanish"],
      },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: BRAND,
      publisher: { "@id": orgId },
      inLanguage: ["en", "es"],
    },
    {
      "@type": "WebPage",
      "@id": pageId,
      url: data.url,
      name: data.title,
      description: data.description,
      inLanguage: data.language,
      isPartOf: { "@id": `${SITE_URL}/#website` },
      about: { "@id": orgId },
    },
  ];
  if (data.pagePath !== "/") {
    graph.push({
      "@type": "BreadcrumbList",
      "@id": `${data.url}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: data.language === "es" ? "Inicio" : "Home", item: data.language === "es" ? `${SITE_URL}/es` : `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: BREADCRUMB_LABELS[data.pagePath][data.language], item: data.url },
      ],
    });
  }
  if (data.pagePath === "/services") {
    graph.push({
      "@type": "Service",
      "@id": `${data.url}#service`,
      name: BREADCRUMB_LABELS["/services"][data.language],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: data.language === "es" ? "Servicios y precios" : "Services and pricing",
        itemListElement: services.map(service => ({
          "@type": "Offer",
          url: getOfferUrl(service, data.language),
          priceSpecification: {
            "@type": service.kind === "monthly" ? "UnitPriceSpecification" : "PriceSpecification",
            priceCurrency: "USD",
            ...(service.fixed ? { price: service.price } : { minPrice: service.price }),
            ...(service.kind === "monthly" ? { unitCode: "MON", billingDuration: "P1M" } : {}),
          },
          itemOffered: {
            "@type": "Service",
            name: service[data.language].title,
            description: service[data.language].scope,
            provider: { "@id": orgId },
          },
        })),
      },
      provider: { "@id": orgId },
      url: data.url,
      description: data.description,
    });
  }
  return { "@context": "https://schema.org", "@graph": graph };
}
