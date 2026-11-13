import { useEffect, useRef } from "react";
import OrbitArtwork from "../components/OrbitArtwork";
import { LocalizedLink as Link } from "../components/LocalizedLink";
import Reveal from "../components/Reveal";
import ProcessStageVisual from "../components/ProcessStageVisual";
import { useLanguage } from "../LanguageContext";
import SEO from "../components/SEO";

const story = {
  en: {
    small: "THE FLIGHT PLAN",
    headline: "SIX STAGES. ONE",
    emphasis: "CLEAR DIRECTION.",
    introduction: "Every great launch starts with a question. Here's how we take it from the first conversation to the final click.",
    phases: ["LISTEN & LEARN", "FIND THE WAY", "MAKE IT REAL", "BRING IT TO LIFE", "FINE-TUNE", "LIFT OFF"],
    status: "STAGE",
    next: "NEXT STAGE",
    last: "READY FOR LIFTOFF",
  },
  es: {
    small: "PLAN DE VUELO",
    headline: "SEIS ETAPAS. UNA",
    emphasis: "DIRECCIÓN CLARA.",
    introduction: "Todo gran lanzamiento comienza con una pregunta. Así llevamos tu idea desde la primera conversación hasta el último detalle.",
    phases: ["ESCUCHAR Y ENTENDER", "TRAZAR EL RUMBO", "DARLE FORMA", "HACERLO REALIDAD", "AFINAR DETALLES", "DESPEGAR"],
    status: "ETAPA",
    next: "SIGUIENTE ETAPA",
    last: "LISTO PARA DESPEGAR",
  },
};

function Process() {
  const { t, language } = useLanguage();
  const process = t.process;
  const copy = story[language] || story.en;
  const journeyRef = useRef(null);

  useEffect(() => {
    const journey = journeyRef.current;
    const line = journey?.querySelector(".process-journey__path");
    if (!journey || !line) return undefined;
    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = line.getBoundingClientRect();
      const progress = Math.max(0, Math.min(1, (window.innerHeight * 0.55 - rect.top) / Math.max(1, rect.height)));
      journey.style.setProperty("--journey-progress", progress.toFixed(4));
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  return (
    <main>
      <SEO path="/process" />
      <section className="page-hero page-hero--illustrated process-hero">
        <p className="section-label">{process.label}</p>
        <h1>{process.title1}<br /><span>{process.title2}</span></h1>
        <p>{process.description}</p>
        <OrbitArtwork variant="process" />
      </section>

      <section ref={journeyRef} className="process-journey" aria-labelledby="process-journey-title">
        <header className="process-journey__intro content-section">
          <div><p className="section-label">{copy.small}</p><h2 id="process-journey-title">{copy.headline}<br/><span>{copy.emphasis}</span></h2></div>
          <p>{copy.introduction}</p>
        </header>
        <div className="process-journey__path" aria-hidden="true" />
        <div className="process-journey__stages">
          {process.steps.map(([number, title, description], index) => (
            <Reveal className={`process-chapter process-chapter--${index % 2 ? "reverse" : "forward"}`} key={number}>
              <div className="process-chapter__marker" aria-hidden="true"><span>{number}</span></div>
              <div className="process-chapter__card">
                <div className="process-chapter__content">
                  <div className="process-chapter__eyebrow"><span>{copy.status} {number} / 06</span><span className="process-chapter__line"/></div>
                  <div className="process-chapter__phase">{copy.phases[index]}</div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                  <div className="process-chapter__next"><span>{index === 5 ? copy.last : copy.next}</span><span>↘</span></div>
                </div>
                <ProcessStageVisual index={index} />
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="countdown">
        <Reveal>
          <p>{process.final}</p>
          <div className="countdown-numbers"><span>3</span><span>2</span><span>1</span></div>
          <h2>{process.launch}</h2>
          <Link to="/contact" className="primary-button">{process.start}</Link>
        </Reveal>
      </section>
    </main>
  );
}

export default Process;
