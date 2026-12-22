import { useState } from "react";
import { useRotation, RotationToggle } from "./Rotation";
import { useLanguage } from "../LanguageContext";
import { Eyebrow } from "./Studio";
import { LocalizedLink as Link } from "./LocalizedLink";
import Arrow from "./ArrowUpRight";

// Build the same real project from a layout sketch to the responsive result.
export default function WebsiteBuildShowcase({ process = false }) {
  const { t } = useLanguage();
  const [sample, setSample] = useState(process ? "zara" : "supply");
  const project = sample === "zara" ? "Zara Ikrom" : "Florida Dental Supply";
  const [stage, setStep] = useState(null);
  const [run, setRun] = useState(0);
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
  const changeSample = () => setSample((current) => (current === "zara" ? "supply" : "zara"));
  const rotation = useRotation(
    () => {
      if (step === steps.length - 1) changeSample();
      setStep((step + 1) % steps.length);
    },
    [sample, stage, run].join("-"),
    2300,
  );
  // Visitors who opt out of motion should see the completed design first.
  const step = stage ?? (rotation.reduced ? steps.length - 1 : 0);
  return (
    <section className="wrap section build-show" {...rotation.bind}>
      <div className="build-copy" data-hold="">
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
                setStep(i);
              }}
            >
              <small>0{i + 1}</small>
              {label}
            </button>
          ))}
        </div>
        <div className="stepdescs">
          {steps.map(([, description], i) => (
            <p key={i} aria-hidden={i !== step} className={i === step ? "fadein" : "reserve"}>
              {description}
            </p>
          ))}
        </div>
        <Link to={process ? "/work" : "/process"} className="textlink">
          {process
            ? t("View the portfolio", "Ver el portafolio")
            : t("See the process", "Ver el proceso")}{" "}
          <Arrow />
        </Link>
      </div>
      <div className="assembly" data-step={step} data-project={sample}>
        <div className="assembly-screen" data-hold="">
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
        <div className="assembly-phone" data-hold="">
          <img
            src={"/studio/" + sample + "-phone.webp"}
            loading="lazy"
            alt={project + t(" on mobile", " en móvil")}
          />
        </div>
        <RotationToggle rotation={rotation} />
        <button
          type="button"
          onClick={() => {
            setRun((r) => r + 1);
            setStep(0);
            rotation.resume();
          }}
        >
          ↻ &nbsp;{t("Replay", "Repetir")}
        </button>
        <button
          type="button"
          className="sample-switch"
          onClick={() => {
            changeSample();
            setStep(0);
            setRun((r) => r + 1);
            rotation.resume();
          }}
        >
          {t("Switch project", "Otro proyecto")} &nbsp; ⇄
        </button>
      </div>
    </section>
  );
}
