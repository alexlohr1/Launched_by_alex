import { LocalizedLink as Link } from "./LocalizedLink";
import Arrow from "./ArrowUpRight";
import { useLanguage } from "../LanguageContext";
import { categories, getService, priceLabel, services, turnaround } from "../serviceCatalog";
import { usePageChoices } from "../usePageChoice";

export default function ServiceCatalog() {
  const { language, t } = useLanguage();
  const { params, anchor } = usePageChoices();
  const selected = getService(
    anchor.startsWith("#offer-") && anchor !== "#offer-details"
      ? anchor.slice(7)
      : params.get("service"),
  );
  const notes = {
    web: t(
      "One-time pricing includes design, development, mobile testing and launch. Domain and third-party fees are separate.",
      "El precio único incluye diseño, desarrollo, pruebas móviles y publicación. El dominio y los costos externos se pagan por separado.",
    ),
    brand: t(
      "A new identity or the pieces you need to put an existing brand to work.",
      "Una identidad nueva o piezas que te ayuden a aprovechar la marca que ya tienes.",
    ),
    improve: t(
      "One-time improvements and optional ongoing services. Advertising budgets are separate.",
      "Mejoras puntuales y servicios mensuales opcionales. La inversión publicitaria se paga por separado.",
    ),
    tools: t(
      "Give customers an answer faster and save your team repetitive work.",
      "Responde antes a tus clientes y ahorra tareas repetitivas a tu equipo.",
    ),
    hosting: t(
      "Optional monthly service. Bring your own hosting or choose a plan below. The time shown is for setup.",
      "Servicio mensual opcional. Usa tu alojamiento o elige un plan. El plazo indicado es de configuración.",
    ),
  };
  return (
    <div className="groups">
      {categories.map((group, idx) => (
        <section key={group.id} id={group.id}>
          <div className="group-title">
            <small>0{idx + 1}</small>
            <h2>{group[language]}</h2>
          </div>
          <p>{notes[group.id]}</p>
          {services
            .filter((s) => s.group === group.id)
            .map((item) => {
              const build = item.group === "web";
              const query = new URLSearchParams({ service: item.id });
              if (build && getService(params.get("plan"))?.group === "hosting" && selected === item)
                query.set("plan", params.get("plan"));
              return (
                <article
                  id={"offer-" + item.id}
                  className={"offer" + (selected === item ? " selected" : "")}
                  key={item.id}
                >
                  <Link
                    className="service-link"
                    to={(build ? "/estimate?" : "/contact?") + query.toString()}
                  >
                    <div className="price-row">
                      <h3>{item[language].title}</h3>
                      <strong>{priceLabel(item, language)}</strong>
                    </div>
                    <p>{item[language].scope}</p>
                    <div className="offer-bottom">
                      <small>
                        {item.kind === "monthly"
                          ? t("Setup", "Configuración")
                          : t("First version", "Primera versión")}{" "}
                        · {turnaround(item, language)}
                      </small>
                      <span>
                        {build ? t("Customize", "Personalizar") : t("Inquire", "Consultar")} <Arrow />
                      </span>
                    </div>
                  </Link>
                </article>
              );
            })}
        </section>
      ))}
    </div>
  );
}
