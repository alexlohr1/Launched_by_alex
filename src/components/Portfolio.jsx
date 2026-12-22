import { useState, useRef, useEffect } from "react";
import { useLanguage } from "../LanguageContext";
import { LocalizedLink as Link } from "./LocalizedLink";
import { projects } from "../projects";
import { useRotation, RotationToggle } from "./Rotation";
import Arrow from "./ArrowUpRight";

export function Screens({ project, device = "pair", priority = false, pan = false }) {
  const { t } = useLanguage();
  const img = "/studio/" + project.image;
  const pane = useRef(null);
  useEffect(() => {
    if (!pan || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const viewport = pane.current.querySelector(".screen-inside");
    const timer = setTimeout(() => {
      if (viewport.scrollTop === 0)
        viewport.scrollTo({ top: viewport.scrollHeight, behavior: "smooth" });
    }, 1550);
    return () => clearTimeout(timer);
  }, [pan, device, project]);
  return (
    <div ref={pane} className={"screens " + project.image + " " + device} key={project.slug + device}>
      {device !== "mobile" && (
        <div className="desktop-screen">
          <div className="browser-dots" aria-hidden="true">
            <i />
            <i />
            <i />
          </div>
          <div className="screen-inside" tabIndex={device !== "pair" ? 0 : undefined}>
            <img
              loading={priority ? "eager" : "lazy"}
              decoding="async"
              src={img + ".webp"}
              alt={project.title + t(" on desktop", " en computadora")}
            />
          </div>
        </div>
      )}
      {device !== "desktop" && (
        <div className="phone-screen">
          <div className="screen-inside" tabIndex={device !== "pair" ? 0 : undefined}>
            <img
              loading={priority ? "eager" : "lazy"}
              decoding="async"
              src={img + "-phone.webp"}
              alt={project.title + t(" on mobile", " en móvil")}
            />
          </div>
        </div>
      )}
    </div>
  );
}
export function ProjectType({ project }) {
  const { t, language } = useLanguage();
  return (
    <p className="meta">
      {project[language][0]}
      <i />
      {project.preview ? t("Design preview", "Vista previa") : t("Live site", "Publicado")}
    </p>
  );
}
export function WorkShelf() {
  const { t, language } = useLanguage();
  const [index, setIndex] = useState(0);
  const project = projects[index];
  const swipe = useRef(null);
  const onStart = (e) => {
    swipe.current = e.touches.length === 1 ? e.touches[0] : null;
  };
  const onEnd = (e) => {
    if (!swipe.current) return;
    const dx = e.changedTouches[0].clientX - swipe.current.clientX;
    const dy = e.changedTouches[0].clientY - swipe.current.clientY;
    swipe.current = null;
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.5) next(dx > 0 ? -1 : 1);
  };
  const next = (delta) => setIndex((i) => (i + delta + projects.length) % projects.length);
  const rotation = useRotation(() => next(1), index);
  return (
    <section
      id="selected"
      className="wrap section shelf"
      aria-label={t("Featured projects", "Proyectos destacados")}
    >
      <div className="rowhead">
        <h2>
          {t("Selected work", "Proyectos destacados")}
          <span>.</span>
        </h2>
        <Link to="/work" className="textlink">
          {t("View all work", "Ver todos")} <Arrow />
        </Link>
      </div>
      <div className="shelf-layout" {...rotation.bind}>
        <div className="slide-art">
          <Link
            to={"/work/" + project.slug}
            className="art-link"
            data-hold=""
            onTouchStart={onStart}
            onTouchEnd={onEnd}
            onTouchCancel={() => {
              swipe.current = null;
            }}
          >
            <Screens project={project} />
          </Link>
          <RotationToggle rotation={rotation} />
        </div>
        <div className="shelf-info">
          <div
            data-hold=""
            className="shelf-stack"
            aria-live={rotation.running ? "off" : "polite"}
            aria-atomic="true"
          >
            {projects.map((item, i) => (
              <div
                key={item.slug}
                className={i === index ? "fadein" : "reserve"}
                inert={i !== index}
                aria-hidden={i !== index}
              >
                <ProjectType project={item} />
                <h3>{item.title}</h3>
                <p>{item[language][4]}</p>
                <Link className="textlink" to={"/work/" + item.slug}>
                  {t("Explore project", "Ver proyecto")} <Arrow />
                </Link>
              </div>
            ))}
          </div>
          <div className="steppers">
            <button
              type="button"
              aria-label={t("Previous project", "Proyecto anterior")}
              onClick={() => next(-1)}
            >
              ←
            </button>
            <span>
              0{index + 1} <i>/</i> 0{projects.length}
            </span>
            <button
              type="button"
              aria-label={t("Next project", "Siguiente proyecto")}
              onClick={() => next(1)}
            >
              →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
export function ProjectBrowser({ project }) {
  const { t } = useLanguage();
  const [device, setDevice] = useState("desktop");
  const rotation = useRotation(() => setDevice((d) => (d === "desktop" ? "mobile" : "desktop")), device);
  return (
    <section className="viewer" {...rotation.bind}>
      <div className="device-controls">
        <div className="switcher">
          {[
            ["desktop", t("Desktop", "Escritorio")],
            ["mobile", t("Mobile", "Móvil")],
          ].map(([mode, name]) => (
            <button
              key={mode}
              type="button"
              aria-pressed={mode === device}
              onClick={() => setDevice(mode)}
            >
              {name}
            </button>
          ))}
        </div>
        <RotationToggle rotation={rotation} />
      </div>
      <div data-hold="">
        <Screens project={project} device={device} priority pan={rotation.running} />
      </div>
      <p className="fine">
        {t(
          "Choose a view or scroll inside the preview.",
          "Elige una vista o desplázate por el proyecto.",
        )}
      </p>
    </section>
  );
}
