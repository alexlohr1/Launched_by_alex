import { useState, useRef, useEffect } from "react";
import { useLanguage } from "../LanguageContext";
import { Eyebrow } from "./Studio";
import { LocalizedLink as Link } from "./LocalizedLink";
import Arrow from "./ArrowUpRight";

// Build the same real project from a layout sketch to the responsive result.
export default function WebsiteBuildShowcase({ process = false }) {
  const { t } = useLanguage();
  const area = useRef(null);
  const [sample, setSample] = useState(process ? "zara" : "supply");
  const project = sample === "zara" ? "Zara Ikrom" : "Florida Dental Supply";
  const [step, setStep] = useState(0);
  const [run, setRun] = useState(0);
  const [playing, setPlaying] = useState(false);
  const steps = [
    [
      t("Structure", "Estructura"),
      t(
        "Start with the one action a visitor should take. Give it a clear place on the page.",
        "Elige la acción principal del visitante y dale un lugar claro en la página.",
      ),
    ],
    [
      t("Identity", "Identidad"),
      t(
        "Choose photography, color and typography that feel like the business behind the site.",
        "Elige imágenes, colores y tipografía que reflejen la personalidad del negocio.",
      ),
    ],
    [
      t("Responsive build", "Diseño adaptable"),
      t(
        "Recompose the layout for a phone so the message and the next step stay in reach.",
        "Adapta la composición al teléfono para mantener el mensaje y la acción al alcance de la mano.",
      ),
    ],
  ];
  useEffect(() => {
    if (!window.IntersectionObserver || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setStep(2);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setPlaying(true);
          observer.disconnect();
        }
      },
      { threshold: 0.24 },
    );
    observer.observe(area.current);
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(
      () => {
        if (step === 2) setPlaying(false);
        else setStep(step + 1);
      },
      step === 2 ? 50 : 1750,
    );
    return () => clearTimeout(timer);
  }, [step, playing, run]);
  return (
    <section className="wrap section build-show" ref={area}>
      <div className="build-copy">
        <Eyebrow>{t("Interactive preview", "Vista interactiva")}</Eyebrow>
        <h2>
          {t("Watch an idea", "Una idea que")} <span>{t("take shape.", "toma forma.")}</span>
        </h2>
        <div className="stages">
          {steps.map(([label], i) => (
            <button
              key={i}
              aria-pressed={step === i}
              onClick={() => {
                setPlaying(false);
                setStep(i);
              }}
            >
              <small>0{i + 1}</small>
              {label}
            </button>
          ))}
        </div>
        <p>{steps[step][1]}</p>
        <Link to={process ? "/work" : "/process"} className="textlink">
          {process
            ? t("View the portfolio", "Ver el portafolio")
            : t("See the process", "Ver el proceso")}{" "}
          <Arrow />
        </Link>
      </div>
      <div className="assembly" data-step={step} data-project={sample}>
        <div className="assembly-screen">
          <div className="wire" aria-hidden="true">
            <i />
            <i />
            <i />
            <i />
            <i />
          </div>
          <img
            src={"/studio/" + sample + ".webp"}
            loading="lazy"
            alt={project + t(" on desktop", " en computadora")}
          />
        </div>
        <div className="assembly-phone">
          <img
            src={"/studio/" + sample + "-phone.webp"}
            loading="lazy"
            alt={project + t(" on mobile", " en móvil")}
          />
        </div>
        <button
          type="button"
          onClick={() => {
            setRun((r) => r + 1);
            setStep(0);
            setPlaying(true);
          }}
        >
          ↻ &nbsp;{t("Replay", "Repetir")}
        </button>
        <button
          type="button"
          className="sample-switch"
          onClick={() => {
            setSample(sample === "zara" ? "supply" : "zara");
            setStep(0);
            setRun((r) => r + 1);
            setPlaying(true);
          }}
        >
          {t("Switch project", "Otro proyecto")} &nbsp; ⇄
        </button>
      </div>
    </section>
  );
}
