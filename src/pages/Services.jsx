import { useLanguage } from "../LanguageContext";
import { Intro, EstimateLink, FAQ, DeadlineNote } from "../components/Studio";
import ServiceCatalog from "../components/ServiceCatalog";
import { categories } from "../serviceCatalog";

export default function Services() {
  const { t, language } = useLanguage();
  return (
    <>
      <Intro
        label={t("Services & pricing", "Servicios y precios")}
        heading={t("Plan your", "Planea tu")}
        accent={t("project.", "proyecto.")}
      >
        <p>
          {t(
            "Choose a website package, request a single service or build your own estimate. All prices are in USD. Monthly care is optional.",
            "Elige un sitio web, solicita un servicio individual o calcula tu presupuesto. Los precios están en USD. El mantenimiento mensual es opcional.",
          )}
        </p>
        <EstimateLink />
      </Intro>
      <section className="wrap catalog" id="catalog">
        <aside>
          <nav aria-label={t("Service categories", "Categorías de servicios")}>
            {categories.map((c) => (
              <a href={"#" + c.id} key={c.id}>
                {c[language]} <span>↓</span>
              </a>
            ))}
          </nav>
          <DeadlineNote />
        </aside>
        <ServiceCatalog />
      </section>
      <FAQ />
    </>
  );
}
