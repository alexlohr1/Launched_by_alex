import ArrowUpRight from "./ArrowUpRight";
import { Fragment, useRef } from "react";
import { useLanguage } from "../LanguageContext";
import { categories, getService, offerRoute, priceLabel, publication, selectedPlan, services, usd } from "../serviceCatalog";
import { usePageChoices } from "../usePageChoice";
import { LocalizedLink as Link } from "./LocalizedLink";
import HostingChoice from "./HostingChoice";
import OfferArt from "./OfferArt";
import ServiceExamples, { hasExample } from "./ServiceExamples";

function OfferDetails({ item, plan, publish, onPlan, showExample }) {
  const { language } = useLanguage();
  const es = language === "es";
  const { title, scope, need, out } = item[language];
  const isPlan = item.kind === "monthly";
  const isBuild = item.kind === "build";
  const label = isPlan ? (es ? "Plan mensual" : "Monthly plan")
    : item.id === "launch" ? (es ? "La oferta de tu demo" : "The demo offer")
    : item.kind === "files" ? (es ? "Publicación opcional" : "Optional launch")
    : (es ? "Proyecto individual" : "Individual project");
  const priceType = isPlan ? (es ? "Al mes" : "Each month")
    : item.fixed ? (es ? "Pago único" : "One-time build")
    : (es ? "Precio inicial" : "Starting price");
  return (
    <div className="offer-content">
      <div className="offer-heading">
        <div>
          <span className="offer-label">{label}</span>
          <h2 id="offer-title">{title}</h2>
        </div>
        <OfferArt kind={item.kind} />
      </div>
      <p className="offer-scope">{scope}</p>
      <div className="offer-price"><span>{priceType}</span><strong>{usd(item.price)}</strong></div>
      {item.group === "web" && <HostingChoice item={item} plan={plan} onChange={onPlan} />}
      {item.days && (
        <div className="offer-time">
          <span>{es ? "Plazo estimado" : "Estimated turnaround"}</span>
          <strong>{item.days} {es ? "días" : "days"}</strong>
        </div>
      )}
      <p className="offer-note">
        {isPlan ? (es ? "El plan se factura cada mes. El diseño del sitio se paga una sola vez."
          : "This plan is billed monthly. Website design is a separate one-time cost.")
        : isBuild ? (es ? "Confirmamos el alcance antes de empezar. El dominio y las suscripciones externas se cobran aparte."
          : "We confirm the scope before starting. Domain registration and third-party subscriptions are separate.")
        : (es ? "Incluye una ronda de cambios. Confirmamos el alcance y el precio final antes de empezar."
          : "One revision included. We confirm the final scope and price before starting.")}
      </p>
      {need && (
        <details className="offer-brief">
          <summary>{es ? "Qué necesitamos y qué queda fuera" : "What to provide and what’s excluded"}</summary>
          <h3>{es ? "Qué necesitamos" : "What you provide"}</h3>
          <p>{need}</p>
          <h3>{es ? "Qué queda fuera" : "Outside this scope"}</h3>
          <p>{out}</p>
          <p>{es ? "El plazo comienza cuando acordamos el alcance y recibimos tus materiales."
            : "Timing starts when we agree on scope and receive your materials."}</p>
        </details>
      )}
      <div className="offer-actions">
        <Link className="primary-button" to={offerRoute(item, plan, "/contact", publish)}>
          {es ? "Preparar mi solicitud" : "Start my inquiry"} <ArrowUpRight />
        </Link>
        {hasExample(item.id) && <button type="button" onClick={() => showExample(item.id)}>
          {es ? "Probar ejemplo" : "Try the sample"} ↓
        </button>}
      </div>
    </div>
  );
}

function focusAndScroll(element) {
  if (!element) return;
  element.focus({ preventScroll: true });
  element.scrollIntoView({ block: "start", behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
}

export default function ServiceCatalog() {
  const { language } = useLanguage();
  const es = language === "es";
  const { params, anchor, update } = usePageChoices();
  const sheet = useRef(null);
  const choices = useRef(null);
  const demos = useRef(null);
  const legacy = anchor === "#hosting" ? "essential" : (anchor.startsWith("#offer-") && anchor !== "#offer-details") ? anchor.slice(7) : "";
  const launch = getService("launch");
  const item = getService(params.get("service")) || getService(legacy) || launch;
  const plan = selectedPlan(item, params.get("plan"));
  const publish = params.has("publish") ? publication(item, params.get("publish")) : undefined;
  const rows = services.filter(s => s.group === item.group);
  const sample = params.get("sample");
  const choose = (next, from = "row") => {
    const keepPlan = selectedPlan(next, plan?.id);
    const hash = from === "demo" ? "#offer-details"
      : anchor === "#examples" || legacy || (!anchor && sample) ? "#catalog" : anchor;
    update({ service: next.id, plan: keepPlan?.id, publish: next.group === "web" ? publish : undefined }, hash);
    if (from === "category") return;
    const narrow = window.matchMedia("(max-width: 850px)").matches;
    requestAnimationFrame(() => {
      if (narrow || from === "demo") focusAndScroll(sheet.current);
      else if (from === "sample") focusAndScroll(choices.current);
      else if (sheet.current?.getBoundingClientRect().top < 80) {
        // Near the bottom of a long list the sticky panel can pass behind the navbar.
        sheet.current.scrollIntoView({ block: "start" });
      }
    });
  };
  const showExample = id => {
    update({ sample: id }, "#examples");
    requestAnimationFrame(() => focusAndScroll(demos.current));
  };

  return (
    <>
      <section className="price-finder" id="catalog" aria-labelledby="catalog-heading">
        <div className="price-intro">
          <h1 id="catalog-heading">
            {es ? "¿Qué " : "What do you "}<em>{es ? "necesitas?" : "need?"}</em>
          </h1>
          <p>
            {es ? "¿Ya viste tu demo? " : "Already seen your demo? "}
            <button type="button" onClick={() => choose(launch, "demo")}>
              {es ? "Ver la oferta de " : "See the "}{usd(launch.price)}{es ? " para publicar tu sitio" : " launch offer"} <ArrowUpRight />
            </button>
            <a href="#examples">{es ? "Probar los ejemplos" : "Try the interactive samples"} ↓</a>
          </p>
        </div>
        <div className="price-categories" ref={choices} tabIndex={-1} role="group"
          aria-label={es ? "Categorías de servicios" : "Service categories"}>
          {categories.map(group => (
            <button key={group.id} type="button" aria-pressed={group.id === item.group}
              onClick={() => { if (item.group !== group.id) choose(services.find(s => s.group === group.id), "category"); }}>
              {group[language]}
            </button>
          ))}
        </div>
        <div className="price-layout">
          <div className="offer-rows" key={item.group} role="group" aria-label={es ? "Servicios" : "Services"}>
            {rows.map((s, index) => {
              const section = s.group === "web" && s.kind !== rows[index - 1]?.kind;
              return (
                <Fragment key={s.id}>
                  {section && <h2 className="offer-subhead">{s.kind === "build"
                    ? (es ? "Publicación incluida" : "Launch included")
                    : (es ? "Publicación opcional" : "Optional launch support")}</h2>}
                  <button id={"offer-" + s.id} type="button" className="offer-row"
                    aria-pressed={s.id === item.id} aria-controls="offer-details" onClick={() => choose(s)}>
                    <span>
                      <strong>{s[language].title}</strong>
                      {s[language].hook && <small>{s[language].hook}</small>}
                    </span>
                    <b>{priceLabel(s, language)}</b>
                    <span className="offer-arrow" aria-hidden="true">→</span>
                  </button>
                </Fragment>
              );
            })}
          </div>
          <section id="offer-details" className="offer-sheet" tabIndex={-1} ref={sheet} aria-labelledby="offer-title">
            <OfferDetails key={item.id} item={item} plan={plan} publish={publish} onPlan={id => update({ plan: id })} showExample={showExample} />
            <button type="button" className="offer-back" onClick={() => focusAndScroll(choices.current)}>
              ↑ {es ? "Comparar servicios" : "Compare services"}
            </button>
          </section>
        </div>
        <noscript>
          <h2>{es ? "Todos los servicios" : "All services"}</h2>
          {services.map(s => <p key={s.id}><strong>{s[language].title} · {priceLabel(s, language)}</strong> {s[language].scope}</p>)}
          <a href="mailto:info@launchedbyalex.com">info@launchedbyalex.com</a>
        </noscript>
      </section>

      <section className="catalog-hero" id="examples" tabIndex={-1} ref={demos} aria-labelledby="examples-heading">
        <div className="catalog-intro">
          <p className="section-label">{es ? "EJEMPLOS INTERACTIVOS" : "INTERACTIVE SAMPLES"}</p>
          <h2 id="examples-heading">{es ? "PRUÉBALO" : "TRY IT"}<br/><span>{es ? "AQUÍ." : "OUT."}</span></h2>
          <p>{es ? "Ajusta una salida en velero, calcula el precio de unas tarjetas, compara ventas o limpia una hoja de cálculo."
            : "Plan a sailing trip, price a print run, compare monthly sales or clean up a spreadsheet."}</p>
          <div className="catalog-actions">
            <a className="primary-button" href="#catalog">{es ? "Ver servicios y precios" : "See services and pricing"} ↑</a>
          </div>
        </div>
        <ServiceExamples sample={sample} setSample={id => update({ sample: id }, "#examples")}
          onView={id => choose(getService(id), "sample")} />
      </section>
    </>
  );
}
