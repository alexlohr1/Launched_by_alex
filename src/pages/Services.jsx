import ArrowUpRight from "../components/ArrowUpRight";
import ServiceCatalog from "../components/ServiceCatalog";
import { LocalizedLink as Link } from "../components/LocalizedLink";
import Reveal from "../components/Reveal";
import { useLanguage } from "../LanguageContext";
import SEO from "../components/SEO";

export default function Services() {
  const { t } = useLanguage();
  const page = t.servicesPage;
  return (
    <main className="services-page">
      <SEO path="/services" />
      <ServiceCatalog />
      <section className="small-cta">
        <Reveal>
          <h2>{page.unsure}</h2>
          <p>{page.unsureDescription}</p>
          <Link to="/contact" className="primary-button">{page.talk} <ArrowUpRight /></Link>
        </Reveal>
      </section>
    </main>
  );
}
