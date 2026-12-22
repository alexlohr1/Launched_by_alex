import { useLanguage } from "../LanguageContext";
import { Intro, FAQ, EstimateLink } from "../components/Studio";
import WebsiteBuildShowcase from "../components/WebsiteBuildShowcase";

export default function Process() {
  const { t } = useLanguage();
  const stages = [
    [
      t("Define the brief", "Definimos el proyecto"),
      t(
        "Tell me who the site is for and what you want people to do. I’ll confirm the pages, integrations, revision scope, price and timing with you.",
        "Cuéntame para quién es el sitio y qué quieres que hagan tus visitantes. Confirmamos las páginas, integraciones, revisiones, precio y plazos.",
      ),
    ],
    [
      t("See a working preview", "Explora la vista previa"),
      t(
        "I design and build the first version. Once I have the agreed content and access, expect a preview in 1–5 business days, depending on scope.",
        "Diseño y desarrollo la primera versión. Una vez que tenga el contenido y los accesos acordados, podrás verla en 1–5 días hábiles según el alcance.",
      ),
    ],
    [
      t("Review on real screens", "Revisamos cada pantalla"),
      t(
        "Explore the site on your phone and computer. Send your feedback directly to me. I refine the layout and check mobile navigation, links, forms and search metadata.",
        "Prueba el sitio en tu teléfono y computadora. Envíame tus comentarios directamente. Ajusto el diseño y reviso navegación móvil, enlaces, formularios y metadatos.",
      ),
    ],
    [
      t("Approve and launch", "Aprobamos y publicamos"),
      t(
        "You give the final approval. I connect your domain, publish the site and hand over access. You can manage it yourself or choose ongoing hosting and care.",
        "Tú das la aprobación final. Conecto el dominio, publico el sitio y te entrego los accesos. Puedes administrarlo o elegir un plan de alojamiento y soporte.",
      ),
    ],
  ];
  return (
    <>
      <Intro
        label={t("The process", "El proceso")}
        heading={t("From idea", "De la idea")}
        accent={t("to launch.", "al lanzamiento.")}
      >
        <p>
          {t(
            "One person to talk to. A working site to review. You decide when it goes live.",
            "Habla conmigo directamente. Revisa el sitio en funcionamiento. Tú decides cuándo se publica.",
          )}
        </p>
        <EstimateLink />
      </Intro>
      <ol className="wrap process">
        {stages.map(([title, body], i) => (
          <li key={i}>
            <span>0{i + 1}</span>
            <h2>{title}</h2>
            <p>{body}</p>
          </li>
        ))}
      </ol>
      <WebsiteBuildShowcase process />
      <FAQ />
    </>
  );
}
