import { LocalizedLink as Link } from "./LocalizedLink";
import { useLanguage } from "../LanguageContext";

const closing = {
  en: {
    explore: "EXPLORE",
    connect: "STAY IN ORBIT",
    connectText: "The next great project could be yours.",
    contact: "CONTACT US",
  },
  es: {
    explore: "EXPLORAR",
    connect: "SIGAMOS EN CONTACTO",
    connectText: "Tu proyecto podría ser el próximo en despegar.",
    contact: "CONTÁCTANOS",
  },
};

function Footer() {
  const { t, language } = useLanguage();
  const c = closing[language] || closing.en;

  return (
    <footer className="footer footer--v3">

      <div className="footer__bottom">
        <div className="footer-main">
          <div className="footer-brand-section">
            <Link to="/" className="footer-brand" aria-label={language === "es" ? "Launched by Alex — Inicio" : "Launched by Alex — Home"}>
              <img src="/Logo_Full.png" alt="Launched by Alex" className="footer-logo" loading="lazy" />
            </Link>
            <p className="footer-tagline">{t.footer.tagline}</p>
          </div>

          <nav className="footer__navigation" aria-label={language === "es" ? "Navegación del pie de página" : "Footer navigation"}>
            <p className="footer__nav-label">{c.explore}</p>
            <div className="footer-links">
              <Link to="/">{t.nav.home}</Link>
              <Link to="/work">{t.nav.work}</Link>
              <Link to="/services">{t.nav.services}</Link>
              <Link to="/process">{t.nav.process}</Link>
              <Link to="/team">{t.nav.about}</Link>
              <Link to="/contact">{t.nav.contact}</Link>
            </div>
          </nav>

          <div className="footer__last">
            <p className="footer__nav-label">{c.connect}</p>
            <p>{c.connectText}</p>
            <Link to="/contact" className="footer__contact-link">
              {c.contact} <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
        <p className="footer-copyright">© {new Date().getFullYear()} Launched by Alex. {t.footer.copyright}</p>
      </div>
    </footer>
  );
}

export default Footer;
