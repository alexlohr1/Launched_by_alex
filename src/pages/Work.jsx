import { useParams } from "react-router";
import { LocalizedLink as Link } from "../components/LocalizedLink";
import { useLanguage } from "../LanguageContext";
import { projects } from "../projects";
import { useRotation, RotationToggle } from "../components/Rotation";
import { Screens, ProjectBrowser, ProjectType } from "../components/Portfolio";
import { Intro, EstimateLink } from "../components/Studio";
import Arrow from "../components/ArrowUpRight";

export default function Work() {
  const { t, language } = useLanguage();
  const rotation = useRotation();
  return (
    <>
      <Intro
        label={t("Portfolio / 05 projects", "Portafolio / 05 proyectos")}
        heading={t("Selected", "Proyectos")}
        accent={t("work.", "destacados.")}
      >
        <p>
          {t(
            "Explore a consulting practice, a bilingual clinic, an online store and two projects close to home.",
            "Explora una consultoría, una clínica bilingüe, una tienda en línea y dos proyectos propios.",
          )}
        </p>
      </Intro>
      <div className="wrap gallery" {...rotation.bind}>
        <div className="gallery-tools">
          <span>{t("Project previews", "Vistas previas")}</span>
          <RotationToggle rotation={rotation} />
        </div>
        <div className="projects">
          {projects.map((p, i) => (
            <Link to={"/work/" + p.slug} key={p.slug} className="project" data-hold="">
              <Screens project={p} priority={i === 0} />
              <div className="rowhead">
                <div>
                  <ProjectType project={p} />
                  <h2>{p.title}</h2>
                  <p>{p[language][1]}</p>
                </div>
                <span className="ring">
                  <Arrow />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}
export function CaseStudy() {
  const { slug } = useParams();
  const index = projects.findIndex((x) => x.slug === slug);
  const project = projects[index];
  const { language, t } = useLanguage();
  if (!project) return <Work />;
  const [, scope, title, challenge, response] = project[language];
  const next = projects[(index + 1) % projects.length];
  return (
    <article className="case wrap">
      <Link to="/work" className="textlink back">
        ← {t("All projects", "Todos los proyectos")}
      </Link>
      <div className="case-head">
        <div>
          <ProjectType project={project} />
          <h1>{project.title}</h1>
          <p>{scope}</p>
        </div>
        {project.url === "/" ? (
          <Link className="btn outline" to="/">
            {t("Visit site", "Visitar sitio")} <Arrow />
          </Link>
        ) : project.url ? (
          <a className="btn outline" href={project.url} target="_blank" rel="noreferrer">
            {project.preview
              ? t("Open preview", "Abrir vista previa")
              : t("Visit site", "Visitar sitio")}{" "}
            <Arrow />
          </a>
        ) : null}
      </div>
      <ProjectBrowser key={slug} project={project} />
      <div className="case-notes section">
        <div>
          <h2>{title}</h2>
          <p className="tech">{project.tech}</p>
        </div>
        <div>
          <h3>{t("The challenge", "El reto")}</h3>
          <p>{challenge}</p>
          <h3>{t("The design", "El diseño")}</h3>
          <p>{response}</p>
          <EstimateLink className="textlink" />
        </div>
      </div>
      <Link className="next-project" to={"/work/" + next.slug}>
        <span>{t("Next project", "Siguiente proyecto")}</span>
        <strong>
          {next.title} <Arrow />
        </strong>
      </Link>
    </article>
  );
}
