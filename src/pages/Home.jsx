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
      <div className="horizon" aria-hidden="true">
        <picture>
          <source media="(max-width:740px)" srcSet="/studio/orbit-small.webp" />
          <img
            className="earth"
            alt=""
            src="/studio/orbit.webp"
            fetchPriority="high"
            width="1672"
            height="941"
          />
        </picture>
        <svg preserveAspectRatio="none" viewBox="0 0 1000 700" fill="none" className="flight">
          <path id="arc" d="M20 675 Q362 163 1000 95" stroke="url(#trail)" strokeWidth=".9" />
          <path
            d="M55 720 Q412 192 1030 129"
            stroke="#ffdac9"
            opacity=".45"
            strokeDasharray="1 8"
            strokeWidth="1.4"
          />
          <defs>
            <linearGradient id="trail">
              <stop stopColor="white" stopOpacity="0" />
              <stop offset=".66" stopColor="white" stopOpacity=".63" />
              <stop offset="1" stopColor="#ff6421" stopOpacity=".2" />
            </linearGradient>
          </defs>
          <circle cx="699.5" cy="156.75" r="3" fill="white" className="beacon" />
        </svg>
        <div className="orbital">
          <img src="/studio/mark.webp" width="28" height="41" alt="" />
        </div>
      </div>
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
