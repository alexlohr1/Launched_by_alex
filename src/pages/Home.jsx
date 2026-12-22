import LaunchMark from "../components/LaunchMark";
import { LocalizedLink as Link } from "../components/LocalizedLink";
import { useLanguage } from "../LanguageContext";
import { WorkShelf } from "../components/Portfolio";
import WebsiteBuildShowcase from "../components/WebsiteBuildShowcase";
import { Eyebrow, EstimateLink, FAQ } from "../components/Studio";
import { categories, services, priceLabel } from "../serviceCatalog";
import Arrow from "../components/ArrowUpRight";

function Hero() {
  const { t } = useLanguage();
  return (
    <section className="hero">
      <LaunchMark />
      <div className="wrap hero-in">
        <Eyebrow>
          {t("Independent digital studio", "Estudio digital independiente")} <b>/</b> Miami, FL
        </Eyebrow>
        <h1>
          <span>{t("Your idea.", "Tu idea.")}</span> <span>{t("Launched.", "Lanzada.")}</span>
        </h1>
        <p className="pitch">
          {t(
            "Custom websites, distinctive brands and intelligent digital solutions built to grow your business.",
            "Sitios web a medida, marcas con identidad y soluciones digitales inteligentes para hacer crecer tu negocio.",
          )}
        </p>
        <div className="actions">
          <EstimateLink />
          <Link to="/work" className="btn outline">
            {t("Explore work", "Ver proyectos")} <Arrow />
          </Link>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  const { t, language } = useLanguage();
  return (
    <>
      <Hero />
      <WorkShelf />
      <section className="wrap section offerings">
        <div>
          <Eyebrow>{t("Services", "Servicios")}</Eyebrow>
          <h2>
            {t("What I", "Lo que")} <span>{t("build.", "hago.")}</span>
          </h2>
          <p>
            {t(
              "Work directly with me, from the first sketch through launch and ongoing care.",
              "Trabaja directamente conmigo, desde el primer boceto hasta la publicación y el mantenimiento.",
            )}
          </p>
          <Link to="/team" className="textlink">
            {t("Meet Alex", "Conoce a Alex")} <Arrow />
          </Link>
        </div>
        <div className="lines">
          {categories.map((group) => {
            const lowest = services
              .filter((s) => s.group === group.id)
              .sort((a, b) => a.price - b.price)[0];
            return (
              <Link key={group.id} to={"/services#" + group.id}>
                <strong>{group[language]}</strong>
                <small>
                  {t("From", "Desde")} {priceLabel(lowest, language)}
                </small>
                <Arrow />
              </Link>
            );
          })}
          <Link to="/services" className="textlink">
            {t("Compare services & pricing", "Comparar servicios y precios")} <Arrow />
          </Link>
        </div>
      </section>
      <WebsiteBuildShowcase />
      <FAQ />
    </>
  );
}
