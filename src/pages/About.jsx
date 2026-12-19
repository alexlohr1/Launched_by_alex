import OrbitArtwork from "../components/OrbitArtwork";
import { LocalizedLink as Link } from "../components/LocalizedLink";
import { useLanguage } from "../LanguageContext";
import SEO from "../components/SEO";

function About() {
  const { t, language } = useLanguage();
  const about = t.about;
  const es = language === "es";
  return (
    <main>
      <SEO path="/team" />
      <section className="founder">
        <div className="founder-copy">
          <p className="section-label">{about.label}</p>
          <h1>{about.title1}<br /><span>ALEX.</span></h1>
          <p className="founder-intro">{about.description}</p>
          <p>{about.approach}</p>
          <div className="founder-links">
            <Link to="/contact" className="primary-button">{t.nav.start} ↗︎</Link>
            <Link to="/work" className="outline-button">{es ? "Ver proyectos" : "View my work"}</Link>
          </div>
        </div>
        <figure className="founder-photo">
          <OrbitArtwork variant="team" />
          <img src="/Alex.jpg" width="1121" height="1495" alt={about.portrait} fetchPriority="high" />
          <figcaption>{about.role}</figcaption>
        </figure>
      </section>
    </main>
  );
}

export default About;
