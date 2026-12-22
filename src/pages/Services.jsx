import { useLanguage } from "../LanguageContext";
import { Intro, EstimateLink, FAQ, DeadlineNote } from "../components/Studio";
import ServiceCatalog from "../components/ServiceCatalog";
import { LocalizedLink as Link } from "../components/LocalizedLink";
import { categories, getService, services } from "../serviceCatalog";
import { usePageChoices } from "../usePageChoice";

export default function Services() {
  const { t, language } = useLanguage();
  const { params, anchor } = usePageChoices();
  const selected = getService(
    anchor.startsWith("#offer-") && anchor !== "#offer-details"
      ? anchor.slice(7)
      : params.get("service"),
  );
  const active =
    categories.find((c) => "#" + c.id === anchor)?.id ||
    (anchor === "#custom" ? "web" : selected?.group) ||
    categories[0].id;
  const labels = {
    web: t("Websites", "Sitios web"),
    brand: t("Branding", "Marca"),
    improve: t("SEO & growth", "SEO y crecimiento"),
    tools: t("Software", "Software"),
    hosting: t("Hosting", "Alojamiento"),
  };
  return (
    <>
      <Intro
        label={t("Services & pricing", "Servicios y precios")}
        heading={t("Plan your", "Planea tu")}
        accent={t("project.", "proyecto.")}
      >
        <p>
          {t(
            "Choose a category to see pricing and turnaround times. All prices are in USD.",
            "Elige una categoría para ver precios y plazos de entrega. Precios en USD.",
          )}
        </p>
        <EstimateLink />
      </Intro>
      <section className="wrap catalog" id="catalog">
        <aside>
          <nav aria-label={t("Service categories", "Categorías de servicios")}>
            {categories.map((c) => (
              <Link
                to={"/services#" + c.id}
                key={c.id}
                aria-current={active === c.id ? "location" : undefined}
                aria-controls={c.id}
              >
                <span className="full-name">{c[language]}</span>
                <span className="short-name">{labels[c.id]}</span>
                <small>{String(services.filter((s) => s.group === c.id).length).padStart(2, "0")}</small>
              </Link>
            ))}
          </nav>
          <details className="timing">
            <summary>{t("How delivery times work", "Cómo se calculan los plazos")}</summary>
            <DeadlineNote />
          </details>
        </aside>
        <ServiceCatalog active={active} params={params} selected={selected} />
      </section>
      <FAQ />
    </>
  );
}
