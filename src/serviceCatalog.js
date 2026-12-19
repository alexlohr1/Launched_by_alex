// Keep USD prices, public scopes and localized labels together for every channel.
export const categories = [
  { id: "web", en: "Websites", es: "Sitios web" },
  { id: "brand", en: "Brand & content", es: "Marca y contenido" },
  { id: "tools", en: "Tools & data", es: "Herramientas y datos" },
  { id: "improve", en: "Site improvements", es: "Mejoras web" },
  { id: "hosting", en: "Hosting & care", es: "Alojamiento y soporte" },
];

export const launchFee = 49;
export const turnaround = { en: "24–48 hours", es: "24–48 horas" };

export const services = [
  {
    id: "launch", group: "web", kind: "build", price: 999, fixed: true,
    en: {
      title: "Custom website launch",
      hook: "Custom design with launch included",
      scope: "We build your custom site, connect the inquiry form, test on mobile and desktop, and include the option to launch on your domain. Already have a demo? We’ll finish it with your approved content.",
    },
    es: {
      title: "Sitio web a medida y publicación",
      hook: "Diseño a medida con publicación incluida",
      scope: "Creamos tu sitio, conectamos el formulario, lo probamos en móvil y computadora y podemos publicarlo en tu dominio sin costo adicional. Si ya viste tu demo, la terminamos con tu contenido aprobado.",
    },
  },
  {
    id: "advanced", group: "web", kind: "build", price: 1500,
    en: {
      title: "Advanced website",
      hook: "Booking, integrations and custom workflows",
      scope: "Everything in the custom launch, plus features like online booking, live inventory or a customer portal. We quote each integration before work begins.",
    },
    es: {
      title: "Sitio web avanzado",
      hook: "Reservas, integraciones y flujos a medida",
      scope: "Incluye el sitio a medida y su publicación, con funciones como reservas, inventario en tiempo real o un portal de clientes. Cotizamos cada integración antes de empezar.",
    },
  },
  {
    id: "page", group: "web", kind: "files", price: 145,
    en: {
      title: "One landing page",
      hook: "One offer, up to five sections",
      scope: "A single page with up to five sections, your copy and images, and a form connected to an existing endpoint. You get the source files, with optional hosting and launch support.",
      need: "A short brief, finished copy, brand assets and your form destination.",
      out: "New branding, booking systems and paid integrations.",
    },
    es: {
      title: "Página de destino",
      hook: "Una oferta, hasta cinco secciones",
      scope: "Una página de hasta cinco secciones con tus textos e imágenes y un formulario conectado al sistema que ya usas. Recibes los archivos con opciones de alojamiento y publicación.",
      need: "Una descripción del objetivo, los textos finales, el material de marca y el destino del formulario.",
      out: "Nueva identidad de marca, sistemas de reservas e integraciones de pago.",
    },
  },
  {
    id: "starter", group: "web", kind: "files", price: 395,
    en: {
      title: "Five-page template",
      hook: "Existing layout, ready to publish",
      scope: "Five pages built from one existing layout system with your finished copy and images, a contact form and mobile checks. You get the files and instructions. Hosting and launch support are optional.",
      need: "Final page copy, approved images, brand colors and your existing contact endpoint.",
      out: "Original brand design, custom applications and ecommerce.",
    },
    es: {
      title: "Plantilla de cinco páginas",
      hook: "Diseño base listo para publicar",
      scope: "Cinco páginas con un diseño base, tus textos e imágenes finales, un formulario y pruebas en móvil. Recibes los archivos y una guía. El alojamiento y la publicación son opcionales.",
      need: "Textos finales, imágenes autorizadas, colores de marca y un sistema para recibir formularios.",
      out: "Creación de marca, aplicaciones a medida y comercio electrónico.",
    },
  },
  {
    id: "brand", group: "brand", kind: "project", price: 750,
    en: {
      title: "Brand identity",
      scope: "Logo, color palette, typography and guidelines for consistent use across print, social and web.",
    },
    es: {
      title: "Identidad de marca",
      scope: "Logotipo, paleta de colores, tipografías y guía de uso en materiales impresos, redes y web.",
    },
  },
  {
    id: "creative", group: "brand", kind: "project", price: 250,
    en: {
      title: "Campaign design",
      scope: "Coordinated graphics for a promotion across social media, print or digital placements. We agree on the formats and quantity before starting.",
    },
    es: {
      title: "Diseño de campaña",
      scope: "Piezas gráficas coordinadas para una promoción en redes, medios impresos o digitales. Acordamos los formatos y la cantidad antes de comenzar.",
    },
  },
  {
    id: "slides", group: "brand", kind: "project", price: 145,
    en: {
      title: "Presentation redesign",
      scope: "Up to ten slides redesigned in editable PowerPoint with two reusable layouts and a PDF copy. Includes up to two simple charts using your data.",
      need: "Your existing deck, final copy, approved branding and source figures.",
      out: "New market research, financial projections, animation and paid stock.",
    },
    es: {
      title: "Rediseño de presentaciones",
      scope: "Hasta diez diapositivas en PowerPoint editable, dos diseños reutilizables y una copia en PDF. Incluye hasta dos gráficos sencillos con tus datos.",
      need: "La presentación actual, textos finales, identidad de marca aprobada y datos de los gráficos.",
      out: "Estudios de mercado, proyecciones financieras, animación y fotos de pago.",
    },
  },
  {
    id: "spanish", group: "brand", kind: "project", price: 95,
    en: {
      title: "Spanish website adaptation",
      scope: "An English-to-Spanish adaptation of up to 800 words of general business copy, including button labels, a bilingual comparison file and terminology notes.",
      need: "Approved English copy, target region and product or brand terms to preserve.",
      out: "Certified translations and medical, legal or regulated material.",
    },
    es: {
      title: "Adaptación web al español",
      scope: "Adaptación de hasta 800 palabras de contenido comercial general, incluidos textos de botones, documento bilingüe y notas de terminología.",
      need: "Texto aprobado en inglés, región de destino y nombres de productos o términos de marca que se deben conservar.",
      out: "Traducciones certificadas y textos médicos, legales o regulados.",
    },
  },
  {
    id: "product", group: "brand", kind: "project", price: 90,
    en: {
      title: "Product descriptions",
      scope: "Ten edited product descriptions of up to 100 words each, with one concise title and three factual feature bullets per product. Delivered in a spreadsheet.",
      need: "Existing product details, approved specifications and two examples of your voice.",
      out: "Invented product claims, regulated products, photography and live uploads.",
    },
    es: {
      title: "Descripciones de productos",
      scope: "Diez descripciones de hasta 100 palabras, cada una con título y tres características verificables. Se entregan en una hoja de cálculo.",
      need: "Datos de productos, especificaciones aprobadas y dos ejemplos del tono de tu marca.",
      out: "Afirmaciones sin respaldo, artículos regulados, fotografía y carga de los textos en la tienda.",
    },
  },
  {
    id: "guide", group: "brand", kind: "project", price: 110,
    en: {
      title: "Process guide",
      scope: "One illustrated operating guide of up to five pages, a checklist and a source document your team can update.",
      need: "One existing process, your notes and redacted screenshots.",
      out: "Regulated procedures, collecting staff credentials or operating your systems.",
    },
    es: {
      title: "Guía de procesos",
      scope: "Una guía ilustrada de hasta cinco páginas con una lista de verificación y un documento editable para tu equipo.",
      need: "Un proceso existente, tus notas y capturas sin datos sensibles.",
      out: "Procedimientos regulados, recopilación de credenciales y operación de tus sistemas.",
    },
  },
  {
    id: "estimate", group: "tools", kind: "project", price: 185,
    en: {
      title: "Instant quote calculator",
      scope: "An embeddable calculator with up to five inputs, one pricing model, an itemized result and mobile layout. Includes source files and a set of test calculations.",
      need: "Your pricing rules, three worked examples and a rounding rule.",
      out: "Checkout, customer records, regulated estimates and external pricing feeds.",
    },
    es: {
      title: "Calculadora de cotizaciones",
      scope: "Una calculadora que puedes integrar en tu sitio, con hasta cinco campos, un modelo de precios, resultados desglosados y diseño móvil. Incluye archivos fuente y cálculos de prueba.",
      need: "Tus reglas de precios, tres ejemplos resueltos y el criterio de redondeo.",
      out: "Pagos, almacenamiento de datos de clientes, cotizaciones reguladas y consultas de precios en tiempo real.",
    },
  },
  {
    id: "dashboard", group: "tools", kind: "project", price: 135,
    en: {
      title: "Sales dashboard",
      scope: "A single Excel or Google Sheets dashboard from one clean table of up to 5,000 rows. Includes three metrics, three charts, a filter and refresh notes.",
      need: "An anonymized sample, the metric definitions and preferred spreadsheet format.",
      out: "Live database connections, data repair and ongoing reporting.",
    },
    es: {
      title: "Panel de ventas",
      scope: "Un panel de Excel o Google Sheets a partir de una tabla limpia de hasta 5,000 filas. Incluye tres indicadores, tres gráficos, un filtro e instrucciones para actualizarlo.",
      need: "Una muestra anonimizada, la definición de cada indicador y el formato que prefieres.",
      out: "Conexiones en vivo a bases de datos, corrección de datos e informes periódicos.",
    },
  },
  {
    id: "clean", group: "tools", kind: "project", price: 75,
    en: {
      title: "Spreadsheet cleanup",
      scope: "One CSV or XLSX table, up to 5,000 rows and 12 columns. Includes consistent dates and units, exact duplicate handling, a review list and an unchanged source tab or file.",
      need: "An anonymized file, the unique identifier and the formatting rules.",
      out: "Guessed values, contact list building and destructive changes to source systems.",
    },
    es: {
      title: "Limpieza de hojas de cálculo",
      scope: "Una tabla CSV o XLSX de hasta 5,000 filas y 12 columnas. Unificamos fechas y unidades, revisamos duplicados exactos y señalamos los casos dudosos. Conservamos el original en otra hoja o archivo.",
      need: "Un archivo anonimizado, el identificador único y las reglas de formato.",
      out: "Rellenar datos por suposición, crear listas de contactos o modificar sistemas de origen.",
    },
  },
  {
    id: "report", group: "tools", kind: "project", price: 195,
    en: {
      title: "Recurring report script",
      scope: "A Python script that reads up to two consistent CSV exports and writes one formatted spreadsheet report. Includes installation notes, test data and checks.",
      need: "Sanitized sample files, matching rules and a sample of the finished report.",
      out: "Paid APIs, private system access, data scraping and server hosting.",
    },
    es: {
      title: "Automatización de informes",
      scope: "Un programa en Python que lee hasta dos archivos CSV de estructura estable y crea un informe en una hoja de cálculo con formato. Incluye guía de instalación, datos de prueba y validaciones.",
      need: "Archivos de ejemplo sin datos sensibles, reglas de coincidencia y una muestra del resultado.",
      out: "API de pago, acceso a sistemas privados, extracción de datos de sitios web y alojamiento.",
    },
  },
  {
    id: "planner", group: "tools", kind: "project", price: 95,
    en: {
      title: "Project tracker",
      scope: "One Excel or Google Sheets tracker with a task table, status dropdowns, overdue flags and a summary view. Includes a clean copy and illustrated example.",
      need: "Workflow stages, the fields you track and a de-identified example.",
      out: "Account administration, live email notifications and CRM integrations.",
    },
    es: {
      title: "Seguimiento de proyectos",
      scope: "Un archivo en Excel o Google Sheets con tabla de tareas, menús de estado, alertas de retraso y vista general. Incluye una copia en blanco y otra con ejemplos.",
      need: "Etapas del proceso, campos que quieres registrar y un ejemplo anonimizado.",
      out: "Administración de cuentas, avisos por correo e integración con un CRM.",
    },
  },
  {
    id: "template", group: "tools", kind: "project", price: 80,
    en: {
      title: "Estimate template",
      scope: "One editable spreadsheet estimate with quantities, rates, optional discounts, supplied tax settings and a print-ready client view.",
      need: "Your logo, three sample line items and pricing rules including supplied tax rates.",
      out: "Tax advice, payment processing and accounting integrations.",
    },
    es: {
      title: "Plantilla de cotización",
      scope: "Una hoja de cálculo editable con cantidades, tarifas, descuentos opcionales, impuestos según tus indicaciones y una vista para imprimir.",
      need: "Tu logo, tres partidas de ejemplo y las reglas de precios e impuestos.",
      out: "Asesoría fiscal, procesamiento de pagos e integraciones contables.",
    },
  },
  {
    id: "catalog", group: "tools", kind: "project", price: 125,
    en: {
      title: "Shopify catalog cleanup",
      scope: "An import-ready CSV for up to 50 existing SKUs, with normalized product fields, preserved variants, a conflict list and an import checklist.",
      need: "Your anonymized product export, field conventions and a few correct examples.",
      out: "Store credentials, live imports, pricing decisions and inventory changes.",
    },
    es: {
      title: "Limpieza de catálogo Shopify",
      scope: "Un CSV listo para importar con hasta 50 SKU existentes, campos normalizados, variantes conservadas, lista de conflictos y guía de importación.",
      need: "Una exportación anonimizada, reglas para los campos y ejemplos correctos.",
      out: "Acceso a la tienda, importación en vivo, decisiones de precios y cambios de inventario.",
    },
  },
  {
    id: "figures", group: "tools", kind: "project", price: 105,
    en: {
      title: "Publication figures",
      scope: "Up to three figures from a prepared data table, with labeled units, captions, editable plotting code, SVG and PNG exports.",
      need: "A de-identified table, figure specifications and intended dimensions.",
      out: "New scientific conclusions, invented data or academic work submitted on someone’s behalf.",
    },
    es: {
      title: "Gráficos para publicaciones",
      scope: "Hasta tres figuras a partir de una tabla preparada, con unidades, leyendas, código editable y archivos SVG y PNG.",
      need: "Datos sin información personal, especificaciones y tamaño de las figuras.",
      out: "Conclusiones científicas nuevas, datos inventados o trabajos académicos a nombre de otra persona.",
    },
  },
  {
    id: "audit", group: "improve", kind: "project", price: 85,
    en: {
      title: "Website inquiry audit",
      scope: "One public inquiry path reviewed on desktop and mobile. Includes annotated screenshots, a prioritized fix list and two rewritten calls to action.",
      need: "The public page address, intended audience and the action that matters most.",
      out: "Implementation, security testing and guaranteed conversion gains.",
    },
    es: {
      title: "Revisión de consultas web",
      scope: "Revisamos un recorrido de contacto en computadora y móvil. Recibes capturas anotadas, mejoras por prioridad y dos propuestas de texto para tus botones.",
      need: "La página pública, el público objetivo y la acción que quieres facilitar.",
      out: "Implementación, pruebas de seguridad y garantías de conversión.",
    },
  },
  {
    id: "search", group: "improve", kind: "project", price: 115,
    en: {
      title: "On-page SEO edit",
      scope: "Page-by-page recommendations for up to five URLs, including titles, descriptions, headings and internal links. Includes a prioritized handoff sheet.",
      need: "Public pages, target services, audience and service area.",
      out: "Rankings, backlinks, mass content and changes to your live site.",
    },
    es: {
      title: "Revisión de SEO en página",
      scope: "Recomendaciones para hasta cinco páginas. Revisamos títulos, descripciones, encabezados y enlaces internos. Entregamos una hoja de prioridades.",
      need: "Páginas públicas, servicios principales, público objetivo y zona de servicio.",
      out: "Posiciones garantizadas, enlaces externos, contenido masivo y cambios en el sitio publicado.",
    },
  },
  {
    id: "essential", group: "hosting", kind: "monthly", price: 49, fixed: true,
    en: {
      title: "Essential",
      hook: "Hosting, backups and software updates",
      scope: "Managed hosting, SSL, backups, software updates and basic support. Content edits are quoted separately.",
    },
    es: {
      title: "Esencial",
      hook: "Alojamiento, copias y actualizaciones",
      scope: "Alojamiento administrado, SSL, copias de seguridad, actualizaciones de software y soporte básico. Los cambios de contenido se cotizan por separado.",
    },
  },
  {
    id: "plus", group: "hosting", kind: "monthly", price: 99, fixed: true,
    en: {
      title: "Launch+",
      hook: "Essential with minor content updates",
      scope: "Everything in Essential, plus minor content edits, monitoring, priority support and a monthly site check.",
    },
    es: {
      title: "Launch+",
      hook: "Esencial con cambios menores",
      scope: "Incluye el plan Esencial, cambios menores de contenido, monitoreo, soporte prioritario y revisión mensual.",
    },
  },
  {
    id: "pro", group: "hosting", kind: "monthly", price: 199, fixed: true,
    en: {
      title: "Pro",
      hook: "Up to two hours of changes per month",
      scope: "Everything in Launch+, with up to two hours of updates per month, an analytics review and priority scheduling.",
    },
    es: {
      title: "Pro",
      hook: "Hasta dos horas de cambios al mes",
      scope: "Todo lo de Launch+, con hasta dos horas de cambios al mes, revisión de estadísticas y prioridad en la programación.",
    },
  },
];

export const plans = services.filter(s => s.kind === "monthly");
const byId = new Map(services.map(s => [s.id, s]));
// Keep previous package and care links usable. The retired design package becomes
// a general inquiry so returning clients can discuss their original quote.
const aliases = new Map([
  ["guided", "launch"], ["package-01", "general-0"], ["package-02", "advanced"],
  ["package-03", "brand"], ["package-04", "creative"],
  ["plan-49", "essential"], ["plan-99", "plus"], ["plan-199", "pro"],
]);

export const normalizeService = id => aliases.get(id) || id;
export const getService = id => byId.get(normalizeService(id));
export const usd = amount => "$" + amount.toLocaleString("en-US");

export function priceLabel(item, language) {
  const unit = item.kind === "monthly" ? (language === "es" ? "/mes" : "/mo") : "";
  return usd(item.price) + (item.fixed ? "" : "+") + unit;
}

export function selectedPlan(item, id) {
  return item?.group === "web" ? plans.find(plan => plan.id === id) : undefined;
}

export function publication(item, choice) {
  if (item?.group !== "web") return undefined;
  return ["self", "studio"].includes(choice) ? choice : item.kind === "build" ? "studio" : "self";
}

export function launchCharge(item, choice, plan) {
  if (selectedPlan(item, plan?.id)) return 0;
  return item?.kind === "files" && publication(item, choice) === "studio" ? launchFee : 0;
}

export function offerRoute(item, plan, target = "/services", publish) {
  const params = new URLSearchParams({ service: item.id });
  if (selectedPlan(item, plan?.id)) params.set("plan", plan.id);
  if (publish && publication(item, publish) === publish) params.set("publish", publish);
  return {
    pathname: target,
    search: "?" + params.toString(),
    hash: target === "/contact" ? "#inquiry" : "#offer-details",
  };
}
