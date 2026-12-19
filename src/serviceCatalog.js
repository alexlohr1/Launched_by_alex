// Keep USD prices, public scopes and localized labels together for every channel.
export const categories = [
  { id: "web", en: "Websites", es: "Sitios web" },
  { id: "brand", en: "Brand & content", es: "Marca y contenido" },
  { id: "tools", en: "Tools & data", es: "Herramientas y datos" },
  { id: "improve", en: "Site improvements", es: "Mejoras web" },
  { id: "hosting", en: "Hosting & care", es: "Alojamiento y soporte" },
];

export const launchFee = 19;
export const turnaround = { en: "24–48 hours", es: "24–48 horas" };

export const services = [
  {
    id: "launch", group: "web", kind: "build", price: 179, fixed: true,
    en: {
      title: "Custom website",
      hook: "Up to five pages, designed for you",
      scope: "We design up to five pages around your content, connect one inquiry form and test the site on desktop and mobile. Standard launch on your ready domain is included. If you already have a demo, we’ll finish it with your approved content.",
      need: "Final text, images, brand assets and a destination for inquiries. For launch, a ready domain and compatible hosting.",
      out: "Online booking, store setup, portals and custom integrations.",
    },
    es: {
      title: "Sitio web a medida",
      hook: "Hasta cinco páginas con diseño propio",
      scope: "Diseñamos hasta cinco páginas con tu contenido, conectamos un formulario de contacto y probamos el sitio en computadora y móvil. Incluimos la publicación en tu dominio si ya está listo. Si ya tienes una demo, la completamos con el contenido aprobado.",
      need: "Textos finales, imágenes, identidad de marca y un destino para las consultas. Para publicar, un dominio listo y alojamiento compatible.",
      out: "Reservas en línea, tiendas, portales e integraciones a medida.",
    },
  },
  {
    id: "advanced", group: "web", kind: "build", price: 349,
    en: {
      title: "Website with booking",
      hook: "Connect one existing scheduler",
      scope: "Get a custom site with up to five pages, one inquiry form and standard launch. We connect your existing booking tool and test one booking flow on desktop and mobile.",
      need: "Final copy, images, a form destination and a working booking link or embed. For launch, a ready domain and compatible hosting.",
      out: "New booking software, subscriptions, checkout, live inventory and customer portals.",
    },
    es: {
      title: "Sitio web con reservas",
      hook: "Conectamos tu sistema de reservas",
      scope: "Tu sitio a medida incluye hasta cinco páginas, un formulario de contacto y la publicación en tu dominio. Conectamos tu sistema de reservas actual y probamos un proceso de reserva en computadora y móvil.",
      need: "Textos finales, imágenes, un destino para las consultas y un enlace o código de reservas activo. Para publicar, un dominio listo y alojamiento compatible.",
      out: "Desarrollo de un sistema de reservas, suscripciones, pagos en línea, inventario en tiempo real y portales de clientes.",
    },
  },
  {
    id: "page", group: "web", kind: "files", price: 65,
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
    id: "starter", group: "web", kind: "files", price: 79,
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
    id: "brand", group: "brand", kind: "project", price: 29,
    en: {
      title: "Starter brand kit",
      scope: "One original logo concept, a color palette and a type pairing. You get one refinement and a one-page guide showing how to use the design.",
      need: "Your business name, audience and a few examples of styles you like.",
      out: "Additional logo concepts, print materials and a full brand manual.",
    },
    es: {
      title: "Kit básico de marca",
      scope: "Una propuesta original de logotipo, una paleta de colores y una combinación de tipografías. Incluye una ronda de ajustes y una guía de uso de una página.",
      need: "El nombre del negocio, tu público y algunos ejemplos de estilos que te gustan.",
      out: "Propuestas adicionales de logotipo, piezas impresas y un manual de marca completo.",
    },
  },
  {
    id: "creative", group: "brand", kind: "project", price: 10,
    en: {
      title: "Social media graphic",
      scope: "One promotion in two digital sizes. We use your final copy, logo and images to create a square graphic (1080 × 1080) and a portrait version (1080 × 1350).",
      need: "Approved wording, logo, images and brand colors.",
      out: "Additional concepts, print files, animation and ad placement.",
    },
    es: {
      title: "Diseño para redes sociales",
      scope: "Una promoción en dos tamaños digitales. Con tus textos finales, logo e imágenes preparamos una pieza cuadrada (1080 × 1080) y una vertical (1080 × 1350).",
      need: "Texto aprobado, logo, imágenes y colores de marca.",
      out: "Otros conceptos, archivos para imprenta, animación y publicación de anuncios.",
    },
  },
  {
    id: "slides", group: "brand", kind: "project", price: 19,
    en: {
      title: "Presentation refresh",
      scope: "We refresh up to ten existing slides using your final text and visuals. You get an editable PowerPoint file with two reusable layouts and a PDF.",
      need: "Your deck, final copy and approved branding. For new charts, include a clean data table.",
      out: "New market research, financial projections, animation and paid stock.",
    },
    es: {
      title: "Rediseño de presentaciones",
      scope: "Renovamos hasta diez diapositivas con tus textos y elementos gráficos finales. Recibes un PowerPoint editable con dos diseños reutilizables y una copia en PDF.",
      need: "Tu presentación, los textos finales y la identidad visual aprobada. Para crear gráficos, envía una tabla con los datos ya preparados.",
      out: "Estudios de mercado, proyecciones financieras, animación y fotos de pago.",
    },
  },
  {
    id: "spanish", group: "brand", kind: "project", price: 14,
    en: {
      title: "Spanish website adaptation",
      scope: "We adapt one business page of up to 800 English words for a Spanish-speaking region of your choice. Includes button labels, a side-by-side bilingual file and terminology notes.",
      need: "Approved English copy, target region and product or brand terms to preserve.",
      out: "Certified translations and medical, legal or regulated material.",
    },
    es: {
      title: "Adaptación web al español",
      scope: "Adaptamos una página comercial de hasta 800 palabras en inglés al español de la región que elijas. Incluye los textos de los botones, un archivo bilingüe en paralelo y notas de terminología.",
      need: "Texto aprobado en inglés, región de destino y nombres de productos o términos de marca que se deben conservar.",
      out: "Traducciones certificadas y textos médicos, legales o regulados.",
    },
  },
  {
    id: "product", group: "brand", kind: "project", price: 14,
    en: {
      title: "Product descriptions",
      scope: "Ten product descriptions in English, up to 100 words each. Each listing has a title and three bullet points based on facts you approve. Delivered in one spreadsheet.",
      need: "Three verified facts per product and examples of your preferred tone.",
      out: "Invented product claims, regulated products, photography and live uploads.",
    },
    es: {
      title: "Descripciones de productos",
      scope: "Diez descripciones de productos en inglés de hasta 100 palabras cada una. Cada ficha incluye un título y tres características basadas en datos que apruebes. Recibes una hoja de cálculo.",
      need: "Tres datos verificados por producto y ejemplos del tono que prefieres.",
      out: "Afirmaciones sin respaldo, artículos regulados, fotografía y carga de los textos en la tienda.",
    },
  },
  {
    id: "guide", group: "brand", kind: "project", price: 29,
    en: {
      title: "Process guide",
      scope: "Turn one workflow into an editable guide of up to five pages and eight steps, with up to two screenshots you supply. Includes a checklist for your team.",
      need: "One existing process, your notes and redacted screenshots.",
      out: "Regulated procedures, collecting staff credentials or operating your systems.",
    },
    es: {
      title: "Guía de procesos",
      scope: "Convertimos un proceso en una guía editable de hasta cinco páginas y ocho pasos, con un máximo de dos capturas que nos envíes. Incluye una lista de verificación para tu equipo.",
      need: "Un proceso existente, tus notas y capturas sin datos sensibles.",
      out: "Procedimientos regulados, recopilación de credenciales y operación de tus sistemas.",
    },
  },
  {
    id: "estimate", group: "tools", kind: "project", price: 39,
    en: {
      title: "Instant quote calculator",
      scope: "A mobile-friendly website calculator multiplies quantity by one unit price and adds up to four fixed-price options. Includes an itemized total, source files, embed instructions and three test cases.",
      need: "Your pricing rules, three worked examples and a rounding rule.",
      out: "Tiered pricing, checkout, external APIs, customer records and regulated quotes.",
    },
    es: {
      title: "Calculadora de cotizaciones",
      scope: "Una calculadora para tu web que funciona en móvil. Multiplica la cantidad por un precio unitario y suma hasta cuatro opciones de precio fijo. Incluye el total desglosado, los archivos fuente, instrucciones de integración y tres pruebas.",
      need: "Tus reglas de precios, tres ejemplos resueltos y el criterio de redondeo.",
      out: "Tarifas por tramos, pagos, conexiones a API externas, registros de clientes y cotizaciones reguladas.",
    },
  },
  {
    id: "dashboard", group: "tools", kind: "project", price: 19,
    en: {
      title: "Excel sales dashboard",
      scope: "An Excel dashboard for up to 5,000 orders in one clean table. Filter revenue, order count and average order value by period. Three charts compare all periods. Includes refresh instructions.",
      need: "One anonymized row per order with the period, order ID and amount in USD.",
      out: "Live connections, merging tables and ongoing reporting.",
    },
    es: {
      title: "Panel de ventas en Excel",
      scope: "Un panel en Excel para hasta 5,000 pedidos en una tabla limpia. Filtra por período los ingresos, el número de pedidos y el valor medio por pedido. Tres gráficos comparan todos los períodos. Incluye instrucciones de actualización.",
      need: "Una fila anonimizada por pedido con el período, el identificador y el importe en USD.",
      out: "Conexiones en vivo, combinación de tablas e informes periódicos.",
    },
  },
  {
    id: "clean", group: "tools", kind: "project", price: 10,
    en: {
      title: "CSV cleanup",
      scope: "We standardize agreed date formats and handle exact duplicates in one CSV of up to 5,000 rows and 12 columns. You get the untouched original, a clean file and separate lists of removed rows and conflicts.",
      need: "An anonymized file, the unique identifier and the formatting rules.",
      out: "Guessed values, contact list building and destructive changes to source systems.",
    },
    es: {
      title: "Limpieza de archivos CSV",
      scope: "Unificamos los formatos de fecha acordados y tratamos los duplicados exactos en un CSV de hasta 5,000 filas y 12 columnas. Recibes el original intacto, el archivo limpio y listas de filas eliminadas y conflictos.",
      need: "Un archivo anonimizado, el identificador único y las reglas de formato.",
      out: "Rellenar datos por suposición, crear listas de contactos o modificar sistemas de origen.",
    },
  },
  {
    id: "report", group: "tools", kind: "project", price: 24,
    en: {
      title: "Recurring report script",
      scope: "A reusable Python script totals one numeric field by category and writes one formatted Excel report. It reads one or two CSV files with matching columns. Includes setup notes and test data.",
      need: "Anonymized CSV samples, the category and amount columns and an example total.",
      out: "Joining tables by key, scheduled runs, hosting, scraping and API connections.",
    },
    es: {
      title: "Automatización de informes",
      scope: "Un programa reutilizable en Python suma un campo numérico por categoría y genera un informe en Excel con formato. Lee uno o dos CSV con las mismas columnas. Incluye instrucciones de instalación y datos de prueba.",
      need: "Ejemplos de CSV sin datos sensibles, las columnas de categoría e importe y un total de ejemplo.",
      out: "Cruces de tablas por clave, ejecución programada, alojamiento, extracción web y conexiones a API.",
    },
  },
  {
    id: "planner", group: "tools", kind: "project", price: 14,
    en: {
      title: "Project tracker",
      scope: "An Excel tracker with tasks, status menus, due dates, overdue flags and a summary by stage. You get a blank workbook and a filled example.",
      need: "Workflow stages, the fields you track and a de-identified example.",
      out: "Account administration, live email notifications and CRM integrations.",
    },
    es: {
      title: "Seguimiento de proyectos",
      scope: "Una plantilla de Excel con tareas, menús de estado, fechas de entrega, alertas de retraso y un resumen por etapa. Recibes una copia en blanco y un ejemplo completo.",
      need: "Etapas del proceso, campos que quieres registrar y un ejemplo anonimizado.",
      out: "Administración de cuentas, avisos por correo e integración con un CRM.",
    },
  },
  {
    id: "template", group: "tools", kind: "project", price: 10,
    en: {
      title: "Estimate template",
      scope: "An editable Excel quote for up to ten line items in USD, with quantities, unit prices, an optional discount and your tax rate. Includes a printable client view.",
      need: "Your logo, three sample line items and pricing rules including supplied tax rates.",
      out: "Tax advice, payment processing and accounting integrations.",
    },
    es: {
      title: "Plantilla de cotización",
      scope: "Una cotización editable en Excel con hasta diez partidas en USD, cantidades, precios unitarios, un descuento opcional y la tasa de impuesto que indiques. Incluye una vista para imprimir.",
      need: "Tu logo, tres partidas de ejemplo y las reglas de precios e impuestos.",
      out: "Asesoría fiscal, procesamiento de pagos e integraciones contables.",
    },
  },
  {
    id: "catalog", group: "tools", kind: "project", price: 14,
    en: {
      title: "Shopify catalog cleanup",
      scope: "We standardize text in up to 50 rows of a Shopify CSV, counting each variant row toward the limit. Prices and stock stay unchanged. You get a cleaned CSV, flagged conflicts and a checklist for your own import.",
      need: "Your anonymized product export, field conventions and a few correct examples.",
      out: "Store credentials, live imports, pricing decisions and inventory changes.",
    },
    es: {
      title: "Limpieza de catálogo Shopify",
      scope: "Unificamos el texto de hasta 50 filas de un CSV de Shopify. Cada fila de variante cuenta para el límite. Conservamos precios y existencias. Recibes el CSV limpio, una lista de conflictos y una guía para importarlo.",
      need: "Una exportación anonimizada, reglas para los campos y ejemplos correctos.",
      out: "Acceso a la tienda, importación en vivo, decisiones de precios y cambios de inventario.",
    },
  },
  {
    id: "figures", group: "tools", kind: "project", price: 14,
    en: {
      title: "Line charts from your data",
      scope: "Up to three simple line charts in one consistent style, using one prepared table and your units and captions. Includes editable Python code, SVG and PNG files.",
      need: "A de-identified table, units, captions and intended dimensions.",
      out: "New scientific conclusions, invented data or academic work submitted on someone’s behalf.",
    },
    es: {
      title: "Gráficos de líneas",
      scope: "Hasta tres gráficos de líneas sencillos con un mismo estilo a partir de una tabla preparada y las unidades y leyendas que nos envíes. Incluye el código editable en Python y archivos SVG y PNG.",
      need: "Una tabla anonimizada, unidades, leyendas y dimensiones deseadas.",
      out: "Conclusiones científicas nuevas, datos inventados o trabajos académicos a nombre de otra persona.",
    },
  },
  {
    id: "audit", group: "improve", kind: "project", price: 25,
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
    id: "search", group: "improve", kind: "project", price: 29,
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
    id: "essential", group: "hosting", kind: "monthly", price: 29, fixed: true,
    en: {
      title: "Essential",
      hook: "Hosting, backups and software updates",
      scope: "Managed hosting, SSL, backups, software updates and basic support. Standard launch is included. Content edits are quoted separately.",
    },
    es: {
      title: "Esencial",
      hook: "Alojamiento, copias y actualizaciones",
      scope: "Alojamiento administrado, SSL, copias de seguridad, actualizaciones de software y soporte básico. La publicación está incluida. Los cambios de contenido se cotizan por separado.",
    },
  },
  {
    id: "plus", group: "hosting", kind: "monthly", price: 59, fixed: true,
    en: {
      title: "Launch+",
      hook: "Up to 30 minutes of edits per month",
      scope: "Everything in Essential, including standard launch, plus up to 30 minutes of minor content edits per month, monitoring, priority support and a monthly site check.",
    },
    es: {
      title: "Launch+",
      hook: "Hasta 30 minutos de cambios al mes",
      scope: "Todo lo del plan Esencial, incluida la publicación, más hasta 30 minutos al mes de cambios menores de contenido, monitoreo, soporte prioritario y una revisión mensual.",
    },
  },
  {
    id: "pro", group: "hosting", kind: "monthly", price: 129, fixed: true,
    en: {
      title: "Pro",
      hook: "Up to two hours of changes per month",
      scope: "Launch+ benefits, including standard launch, with a total of up to two hours of changes per month, an analytics review and priority scheduling.",
    },
    es: {
      title: "Pro",
      hook: "Hasta dos horas de cambios al mes",
      scope: "Las ventajas de Launch+, incluida la publicación, con un total de hasta dos horas de cambios al mes, revisión de estadísticas y prioridad en la programación.",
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
  ["plan-29", "essential"], ["plan-59", "plus"], ["plan-129", "pro"],
  ["plan-49", "essential"], ["plan-99", "plus"], ["plan-199", "pro"],
]);

export const normalizeService = id => aliases.get(id) || id;
export const getService = id => byId.get(normalizeService(id));
export const usd = amount => "$" + amount.toLocaleString("en-US");

export const extras = {
  slides: {
    id: "charts", price: 10,
    en: "Rebuild up to two simple charts from your prepared data.",
    es: "Recreamos hasta dos gráficos sencillos con tus datos preparados.",
  },
  dashboard: {
    id: "clean", price: getService("clean").price,
    en: "Clean one CSV first, up to 5,000 rows and 12 columns. Includes date formatting and exact duplicate checks.",
    es: "Primero limpiamos un CSV de hasta 5,000 filas y 12 columnas. Incluye formato de fechas y revisión de duplicados exactos.",
  },
};

export function selectedExtra(item, id) {
  const extra = extras[item?.id];
  return extra && extra.id === id ? extra : undefined;
}

export function priceLabel(item, language, extra) {
  const unit = item.kind === "monthly" ? (language === "es" ? "/mes" : "/mo") : "";
  return usd(item.price + (extra?.price || 0)) + (item.fixed ? "" : "+") + unit;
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

export function offerRoute(item, plan, target = "/services", publish, extra) {
  const params = new URLSearchParams({ service: item.id });
  if (selectedPlan(item, plan?.id)) params.set("plan", plan.id);
  if (selectedExtra(item, extra?.id)) params.set("extra", extra.id);
  if (publish && publication(item, publish) === publish) params.set("publish", publish);
  return {
    pathname: target,
    search: "?" + params.toString(),
    hash: target === "/contact" ? "#inquiry" : "#offer-details",
  };
}
