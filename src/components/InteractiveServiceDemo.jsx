import { useState } from "react";
import { useLanguage } from "../LanguageContext";
import { LocalizedLink as Link } from "./LocalizedLink";

const content = {
  en: {
    eyebrow: "THE EXPERIENCE, NOT JUST THE DELIVERABLE",
    title: "DESIGN YOU CAN",
    emphasis: "FEEL.",
    intro: "Explore three details that turn a website from a static page into a living digital experience. Select a mode and try the preview.",
    tabs: ["Visual identity", "Responsive layout", "Meaningful motion"],
    tabsShort: ["01 / DESIGN", "02 / RESPONSIVE", "03 / MOTION"],
    details: [
      "A strong visual system makes every section feel unmistakably yours.",
      "The same idea, carefully re-composed for every screen size.",
      "Subtle animation directs attention without getting in the way.",
    ],
    desktop: "Desktop preview",
    mobile: "Mobile preview",
    replay: "Replay animation",
    status: "INTERACTIVE PREVIEW",
    previewBrand: "NOVA STUDIO",
    previewTag: "MADE FOR THE NEXT CHAPTER",
    previewTitle: "Make your mark.",
    previewText: "A bold idea deserves an experience just as memorable.",
    previewAction: "Discover more",
    footer: "Every detail designed with intention.",
    index: ["IDENTITY / 01", "EVERY SCREEN / 02", "MOTION / 03"],
    callout: "See something you like? Let's build the real thing.",
    cta: "Start a Project ↗",
  },
  es: {
    eyebrow: "LA EXPERIENCIA, NO SOLO EL RESULTADO",
    title: "UN DISEÑO QUE",
    emphasis: "SE SIENTE.",
    intro: "Explora tres detalles que convierten un sitio estático en una experiencia digital dinámica. Elige una opción y prueba la vista previa.",
    tabs: ["Identidad visual", "Diseño adaptable", "Movimiento sutil"],
    tabsShort: ["01 / DISEÑO", "02 / ADAPTABLE", "03 / ANIMACIÓN"],
    details: [
      "Un sistema visual sólido hace que cada sección refleje tu marca.",
      "La misma idea, cuidadosamente adaptada a cada tamaño de pantalla.",
      "Las animaciones sutiles guían la atención sin distraer.",
    ],
    desktop: "Vista de escritorio",
    mobile: "Vista móvil",
    replay: "Repetir animación",
    status: "VISTA INTERACTIVA",
    previewBrand: "ESTUDIO NOVA",
    previewTag: "HECHO PARA LO QUE VIENE",
    previewTitle: "Deja tu huella.",
    previewText: "Una gran idea merece una experiencia igual de memorable.",
    previewAction: "Descubre más",
    footer: "Cada detalle, diseñado con intención.",
    index: ["IDENTIDAD / 01", "CADA PANTALLA / 02", "MOVIMIENTO / 03"],
    callout: "¿Te gusta lo que ves? Hagámoslo realidad.",
    cta: "Iniciar un Proyecto ↗",
  },
};

export default function InteractiveServiceDemo() {
  const { language } = useLanguage();
  const copy = content[language] ?? content.en;
  const [mode, setMode] = useState(0);
  const [device, setDevice] = useState("desktop");
  const [motionKey, setMotionKey] = useState(0);

  const chooseMode = (nextMode) => {
    setMode(nextMode);
    // Every demonstration begins at desktop size; mobile remains available via the toggle.
    setDevice("desktop");
    if (nextMode === 2) setMotionKey((previous) => previous + 1);
  };

  return (
    <section className="service-lab content-section" aria-labelledby="service-lab-title">
      <div className="service-lab__heading">
        <div>
          <p className="section-label">{copy.eyebrow}</p>
          <h2 id="service-lab-title">{copy.title} <span>{copy.emphasis}</span></h2>
        </div>
        <p>{copy.intro}</p>
      </div>
      <div className="service-lab__layout">
        <div className="service-lab__controls" aria-label={language === "es" ? "Explora los detalles del diseño" : "Explore the design details"}>
          {copy.tabs.map((tab, index) => (
            <button
              className={`service-lab__option ${mode === index ? "is-selected" : ""}`}
              type="button"
              key={tab}
              onClick={() => chooseMode(index)}
              aria-pressed={mode === index}
            >
              <span className="service-lab__option-number">0{index + 1} / 03</span>
              <strong>{tab}</strong>
              <span className="service-lab__option-arrow" aria-hidden="true">↗</span>
            </button>
          ))}
          <div className="service-lab__description" role="status" aria-live="polite">
            <span>{copy.index[mode]}</span>
            <p>{copy.details[mode]}</p>
          </div>
        </div>

        <div className={`service-lab__stage service-lab__stage--${device} service-lab__stage--mode-${mode}`}>
          <div className="service-lab__toolbar">
            <span className="service-lab__live"><i /> {copy.status}</span>
            <div className="service-lab__device-buttons" aria-label={language === "es" ? "Tamaño de vista previa" : "Preview screen size"}>
              <button type="button" className={device === "desktop" ? "active" : ""} onClick={() => setDevice("desktop")} aria-pressed={device === "desktop"} aria-label={copy.desktop} title={copy.desktop}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8m-4-4v4"/></svg>
              </button>
              <button type="button" className={device === "mobile" ? "active" : ""} onClick={() => setDevice("mobile")} aria-pressed={device === "mobile"} aria-label={copy.mobile} title={copy.mobile}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/></svg>
              </button>
            </div>
          </div>
          <div className="service-lab__display">
            <div className="service-lab__browser" key={`${mode}-${motionKey}`}>
              <div className="service-lab__browser-chrome"><span className="service-lab__chrome-dots"><i /><i /><i /></span><span>novastudio.design</span><span>⌁</span></div>
              <div className="service-lab__mock-site">
                <div className="service-lab__mock-nav"><span>{copy.previewBrand}</span><div><i /><i /></div><b aria-hidden="true">↗</b></div>
                <div className="service-lab__mock-body">
                  <div className="service-lab__mock-copy">
                    <span className="service-lab__mock-eyebrow"><i /> {copy.previewTag}</span>
                    <strong>{copy.previewTitle}</strong>
                    <p>{copy.previewText}</p>
                    <span className="service-lab__mock-cta">{copy.previewAction} <b>↗</b></span>
                  </div>
                  <div className="service-lab__mock-art" aria-hidden="true"><div className="service-lab__mock-ring ring-a"/><div className="service-lab__mock-ring ring-b"/><div className="service-lab__mock-orb"/><div className="service-lab__mock-star star-a">✦</div><div className="service-lab__mock-star star-b">✦</div></div>
                </div>
                <div className="service-lab__mock-bottom"><span>01 — 03</span><span>{copy.footer}</span><span>↓</span></div>
              </div>
            </div>
          </div>
          {mode === 2 && <button type="button" className="service-lab__replay" onClick={() => setMotionKey((prev) => prev + 1)}>{copy.replay} <span aria-hidden="true">↻</span></button>}
          <p className="service-lab__stage-note">{copy.tabsShort[mode]} <span> / {device === "mobile" ? copy.mobile : copy.desktop}</span></p>
        </div>
      </div>
      <div className="service-lab__ending"><p>{copy.callout}</p><Link to="/contact">{copy.cta}</Link></div>
    </section>
  );
}
