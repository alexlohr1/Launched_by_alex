import { usePageChoices } from "../usePageChoice";
import { useLanguage } from "../LanguageContext";
import { plans, priceLabel, publication, usd } from "../serviceCatalog";

export default function HostingChoice({ item, plan, onChange }) {
  const { language } = useLanguage();
  const es = language === "es";
  const { params, update } = usePageChoices();
  const publish = publication(item, params.get("publish"));
  const included = item.kind === "build";
  const total = usd(item.price + (plan?.price || 0)) + (item.fixed ? "" : "+");

  return (
    <div className="care-picker">
      <div className="care-choice">
        <label htmlFor="publish">{es ? "Publicación" : "Website launch"}</label>
        <select id="publish" name="publish" value={publish} onChange={e => update({ publish: e.target.value })}>
          <option value="self">{es ? "Yo lo publico" : "I’ll publish it"}</option>
          <option value="studio">{included
            ? (es ? "Alex publica · Incluido" : "Alex launches · Included")
            : (es ? "Alex publica · Cotizar" : "Alex launches · Get a quote")}</option>
        </select>
      </div>
      <div className="care-choice">
        <label htmlFor="plan">{es ? "Alojamiento opcional" : "Optional hosting"}</label>
        <select id="plan" name="plan" value={plan?.id || ""} onChange={e => onChange(e.target.value)}>
          <option value="">{es ? "Ya tengo alojamiento" : "I have hosting"}</option>
          {plans.map(p => (
            <option key={p.id} value={p.id}>{p[language].title} · {priceLabel(p, language)}</option>
          ))}
        </select>
      </div>
      <div aria-live="polite" aria-atomic="true">
        <div className="care-summary" key={publish + (plan?.id || "own")}>
          {plan && <p>{plan[language].scope}</p>}
          {!plan && publish === "studio" && <p>{es
            ? "Usamos tu alojamiento compatible. Los cambios futuros se cotizan aparte."
            : "We use your compatible hosting. Future edits are quoted separately."}</p>}
          {!included && publish === "studio" && <p className="launch-note">{es
            ? "La publicación se cotiza aparte y no está incluida en el total."
            : "Launch is quoted separately and excluded from the total."}</p>}
          {plan && (
            <p className="care-total">
              <strong>{es ? "Sitio + primer mes" : "Build + first month"} {total}</strong>
              {" · "}{es ? "luego" : "then"} {priceLabel(plan, language)}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
