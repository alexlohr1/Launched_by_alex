import { useState, useEffect, useRef } from "react";
import { useLocation } from "react-router";
import { LocalizedLink as Link, LocalizedNavLink as NavLink } from "./LocalizedLink";
import { useLanguage } from "../LanguageContext";
import Arrow from "./ArrowUpRight";

export const navLinks = [
  ["/work", "Work", "Proyectos"],
  ["/services", "Services", "Servicios"],
  ["/process", "Process", "Proceso"],
  ["/team", "Alex", "Alex"],
];
export function Brand() {
  return (
    <Link to="/" className="brand">
      <img src="/studio/wordmark.webp" width="630" height="175" alt="Launched by Alex" />
    </Link>
  );
}
export default function Navbar() {
  const { t, es, setLanguage } = useLanguage();
  const [open, setOpen] = useState(false);
  const { pathname, search } = useLocation();
  const toggle = useRef(null);
  const header = useRef(null);
  useEffect(() => {
    setOpen(false);
  }, [pathname, search]);
  useEffect(() => {
    if (!open) return;
    function escape(e) {
      if (e.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
    }
    function outside(e) {
      if (!header.current?.contains(e.target)) setOpen(false);
    }
    document.addEventListener("keydown", escape);
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    return () => {
      document.removeEventListener("keydown", escape);
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
    };
  }, [open]);
  return (
    <header className="top" ref={header} data-open={open}>
      <div className="wrap topbar">
        <Brand />
        <nav
          id="navigation"
          aria-label={t("Main navigation", "Navegación principal")}
          onClick={() => setOpen(false)}
        >
          {navLinks.map(([to, en, spanish]) => (
            <NavLink key={to} to={to}>
              {t(en, spanish)}
            </NavLink>
          ))}
          <Link to="/estimate" className="compact">
            {t("Estimate a project", "Cotizar un proyecto")} <Arrow />
          </Link>
          <Link to="/contact" className="compact">
            {t("Contact Alex", "Contactar a Alex")} <Arrow />
          </Link>
        </nav>
        <div className="bar-actions">
          <button
            className="language"
            aria-label={t("Cambiar a español", "Switch to English")}
            onClick={() => setLanguage(es ? "en" : "es")}
          >
            <span className={es ? "" : "on"}>EN</span>
            <i>/</i>
            <span className={es ? "on" : ""}>ES</span>
          </button>
          <Link to="/contact" className="btn small">
            {t("Start a project", "Iniciar proyecto")} <Arrow />
          </Link>
          <button
            className="toggle compact"
            ref={toggle}
            aria-expanded={open}
            aria-controls="navigation"
            aria-label={open ? t("Close menu", "Cerrar menú") : t("Open menu", "Abrir menú")}
            onClick={() => setOpen(!open)}
          >
            <i />
            <i />
          </button>
        </div>
      </div>
    </header>
  );
}
