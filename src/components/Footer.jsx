import { useLocation } from "react-router";
import { useLanguage } from "../LanguageContext";
import { LocalizedLink as Link } from "./LocalizedLink";
import { Brand, navLinks } from "./Navbar";
import Arrow from "./ArrowUpRight";

export default function Footer() {
  const { t } = useLanguage();
  const { pathname } = useLocation();
  const simple = /\/(contact|estimate)\/?$/.test(pathname);
  return (
    <footer>
      {!simple && (
        <div className="wrap closeout">
          <h2>
            {t("Ready to", "¿Listo para")} <span>{t("launch?", "despegar?")}</span>
          </h2>
          <Link to="/contact" className="btn">
            {t("Start a project", "Iniciar proyecto")} <Arrow />
          </Link>
        </div>
      )}
      <div className="wrap signature">
        <div>
          <Brand />
          <p>Miami, Florida &nbsp; / &nbsp; EN + ES</p>
        </div>
        <nav aria-label={t("Footer", "Pie de página")}>
          {[...navLinks, ["/estimate", "Estimate", "Cotizar"], ["/contact", "Contact", "Contacto"]].map(
            ([url, en, es]) => (
              <Link to={url} key={url}>
                {t(en, es)}
              </Link>
            ),
          )}
        </nav>
        <div className="connect">
          <a href="mailto:info@launchedbyalex.com">info@launchedbyalex.com</a>
          <a href="tel:+17862165254">+1 786 216 5254</a>
        </div>
      </div>
      <div className="wrap legal">
        <span>© {new Date().getFullYear()} Launched by Alex</span>
        <a href="#main">{t("Back to top", "Volver arriba")} ↑</a>
      </div>
    </footer>
  );
}
