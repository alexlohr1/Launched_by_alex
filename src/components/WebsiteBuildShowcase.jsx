import { useEffect, useRef } from "react";
import { useLanguage } from "../LanguageContext";

const copy = {
  en: {
    eyebrow: "FROM CONCEPT TO LIVE WEBSITE",
    title1: "WATCH AN IDEA",
    title2: "TAKE SHAPE.",
    body: "Thoughtful structure, visual identity, and working interfaces—built together, layer by layer.",
    planning: "01 / STRUCTURE",
    design: "02 / DESIGN",
    development: "03 / BUILD",
    launch: "04 / LAUNCH",
    preview: "LIVE DESIGN PREVIEW",
    demo: "YOUR BRAND",
    hero: "Made to make an impression.",
    sub: "A digital presence designed around your vision.",
    cta: "Explore More",
    ready: "READY TO LAUNCH",
    aria: "An animated example website takes shape from a wireframe into a polished desktop and mobile web design.",
  },
  es: {
    eyebrow: "DE LA IDEA AL SITIO WEB",
    title1: "MIRA CÓMO UNA IDEA",
    title2: "TOMA FORMA.",
    body: "Estructura, identidad visual e interfaces funcionales: todo se construye paso a paso.",
    planning: "01 / ESTRUCTURA",
    design: "02 / DISEÑO",
    development: "03 / DESARROLLO",
    launch: "04 / LANZAMIENTO",
    preview: "VISTA PREVIA DEL DISEÑO",
    demo: "TU MARCA",
    hero: "Diseñado para destacar.",
    sub: "Una presencia digital creada para tu visión.",
    cta: "Explorar Más",
    ready: "LISTO PARA LANZAR",
    aria: "Una animación muestra cómo un sitio web pasa de un esquema a un diseño pulido para computadora y móvil.",
  },
};

export default function WebsiteBuildShowcase() {
  const { language } = useLanguage();
  const c = copy[language];
  const sectionRef = useRef(null);

  useEffect(() => {
    const element = sectionRef.current;
    if (!element) return;
    if (!("IntersectionObserver" in window)) {
      element.classList.add("is-playing");
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        element.classList.add("is-playing");
        observer.disconnect();
      }
    }, { threshold: 0.13 });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="site-build-showcase content-section" aria-label={c.aria}>
      <div className="site-build-copy">
        <p className="section-label">{c.eyebrow}</p>
        <h2>{c.title1}<br /><span>{c.title2}</span></h2>
        <p>{c.body}</p>
        <div className="site-build-stages" aria-hidden="true">
          <span>{c.planning}</span>
          <span>{c.design}</span>
          <span>{c.development}</span>
          <span>{c.launch}</span>
        </div>
      </div>
      <div className="site-build-visual" aria-hidden="true">
        <div className="site-build-glow" />
        <div className="site-build-browser">
          <div className="site-build-browser-bar">
            <div className="site-build-dots"><i /><i /><i /></div>
            <span>yourbrand.com</span>
            <span className="site-build-live">● {c.preview}</span>
          </div>
          <div className="site-build-website">
            <div className="site-build-nav"><strong>{c.demo}</strong><span /><span /><span className="site-build-nav-action" /></div>
            <div className="site-build-hero">
              <div className="site-build-hero-text">
                <span className="site-build-eyebrow" />
                <strong>{c.hero}</strong>
                <p>{c.sub}</p>
                <span className="site-build-button">{c.cta} ↗</span>
              </div>
              <div className="site-build-hero-art">
                <span className="site-build-art-orbit" />
                <span className="site-build-art-core" />
                <span className="site-build-art-planet" />
              </div>
            </div>
            <div className="site-build-cards"><span /><span /><span /></div>
          </div>
        </div>
        <div className="site-build-mobile"><div className="site-build-mobile-top" /><div className="site-build-mobile-image" /><span /><span /><span className="site-build-mobile-cta" /></div>
        <div className="site-build-complete"><span>✓</span> {c.ready}</div>
      </div>
    </section>
  );
}
