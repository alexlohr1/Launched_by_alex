import { useRef, useState } from "react";
import { useLanguage } from "../LanguageContext";
import { categories, services } from "../serviceCatalog";
import { LocalizedLink as Link } from "./LocalizedLink";
import ServiceExamples from "./ServiceExamples";

function ServiceRow({ item, rowRef }) {
  const { language } = useLanguage();
  const es = language === "es";
  const { title, hook, scope, need, out } = item[language];
  return (
    <details className="catalog-row" ref={rowRef} name="service" id={"offer-" + item.id}>
      <summary>
        <span className="catalog-title">{title}<small>{hook}</small></span>
        <span className="catalog-days">{item.days} {es ? "días" : "days"}</span>
        <span className="catalog-price"><small>{es ? "Desde" : "From"}</small> ${item.price}</span>
        <span className="catalog-toggle" aria-hidden="true" />
      </summary>
      <div className="project-details">
        <div><h3>{es ? "Qué recibes" : "What you get"}</h3><p>{scope}</p></div>
        <div><h3>{es ? "Qué necesitamos" : "What you provide"}</h3><p>{need}</p></div>
        <div><h3>{es ? "Queda fuera" : "Outside this scope"}</h3><p>{out}</p></div>
        <Link className="primary-button" to={{pathname:"/contact",search:"?service="+item.id,hash:"#inquiry"}}>
          {es ? "Pedir cotización" : "Request a quote"} ↗︎
        </Link>
      </div>
    </details>
  );
}

export default function ServiceCatalog() {
  const { language } = useLanguage();
  const es = language === "es";
  const [filter,setFilter] = useState("all");
  const rows = useRef(new Map());
  const filtered = services.filter(item => filter==="all" || item.group===filter);
  const viewScope = id => {
    const item = services.find(s => s.id===id);
    if (filter !== "all" && filter !== item.group) setFilter(item.group);
    requestAnimationFrame(() => {
      const row = rows.current.get(id);
      if (!row) return;
      row.open = true;
      row.querySelector("summary").focus({preventScroll:true});
      row.scrollIntoView({block:"start"});
    });
  };

  return (
    <>
      <section className="catalog-hero">
        <div className="catalog-intro">
          <p className="section-label">{es ? "SERVICIOS" : "SERVICES"}</p>
          <h1>{es ? "ELIGE TU" : "PICK YOUR"}<br/><span>{es ? "PROYECTO." : "PROJECT."}</span></h1>
          <p>{es ? "Páginas web, herramientas para tu negocio y análisis de datos. Prueba los ejemplos y compara precios y plazos." :
            "Websites, business tools and data analysis. Try a live example, compare prices and see what’s included."}</p>
          <div className="catalog-actions">
            <a className="primary-button" href="#catalog">{es ? "Ver los " + services.length + " servicios" : "Browse " + services.length + " services"} ↓</a>
            <a href="#custom">{es ? "A medida" : "Custom work"}</a>
            <a href="#hosting">{es ? "Alojamiento" : "Hosting"}</a>
          </div>
        </div>
        <ServiceExamples onView={viewScope} />
      </section>

      <section className="project-catalog" id="catalog" aria-labelledby="catalog-heading">
        <div className="catalog-header">
          <h2 id="catalog-heading">{es ? "Servicios y precios" : "Services & pricing"}<span>.</span></h2>
          <p>{es ? "Precios en USD con una ronda de cambios. El plazo estimado comienza al confirmar el alcance y recibir tus materiales." :
            "Starting prices in USD include one revision. Timelines begin once we agree on the scope and receive your materials."}</p>
        </div>
        <div className="project-filters" role="group" aria-label={es ? "Filtrar por categoría" : "Filter by category"}>
          {Object.entries(categories[language]).map(([group,label]) =>
            <button key={group} type="button" onClick={()=>setFilter(group)} aria-pressed={filter===group}>
              {label}
            </button>)}
          <span role="status">{filtered.length} {es ? "servicios" : "services"}</span>
        </div>
        {filtered.map(item=>
          <ServiceRow key={item.id} item={item} rowRef={node => {
            if (node) rows.current.set(item.id,node);
            else rows.current.delete(item.id);
          }} />)}
      </section>
    </>
  );
}
