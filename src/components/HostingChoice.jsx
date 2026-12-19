import { usePageChoices } from "../usePageChoice";
import { useLanguage } from "../LanguageContext";
import { launchCharge, plans, priceLabel, publication, usd } from "../serviceCatalog";

export default function HostingChoice({ item, plan, onChange }) {
  const { language } = useLanguage();
  const es = language === "es";
  const { params, update } = usePageChoices();
  const publish = publication(item, params.get("publish"));
  const launchPrice = launchCharge(item, "studio", plan);
  const fee = launchCharge(item, publish, plan);
  const totalLabel = [
    es ? "Sitio" : "Build",
    fee > 0 && (es ? "publicación" : "launch"),
    plan && (es ? "primer mes" : "first month"),
  ].filter(Boolean).join(" + ");
  const total = usd(item.price + fee + (plan?.price || 0)) + (item.fixed ? "" : "+");

  return (
    <div className="care-picker">
      <div className="care-choice">
        <label htmlFor="publish">{es ? "Publicación" : "Website launch"}</label>
        <select id="publish" name="publish" value={publish} onChange={e => update({ publish: e.target.value })}>
          <option value="self">{es ? "Yo lo publico" : "I’ll publish it"}</option>
          <option value="studio">{launchPrice === 0
            ? (es ? "Alex publica · Incluido" : "Alex launches · Included")
            : (es ? `Alex publica · ${usd(launchPrice)}` : `Alex launches · ${usd(launchPrice)}`)}</option>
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
          {!plan && publish === "studio" && !fee && <p>{es
            ? "Usamos tu alojamiento compatible. Los cambios futuros se cotizan aparte."
            : "We use your compatible hosting. Future edits are quoted separately."}</p>}
          {item.kind === "files" && <p className="launch-note">{plan
            ? (es ? "Tu plan incluye la publicación sin costo adicional."
              : "Your plan includes launch at no extra charge.")
            : (es ? `Publicación opcional en tu dominio por ${usd(launchPrice)} en un solo pago o gratis con cualquier plan mensual.`
              : `Optional launch on your domain is ${usd(launchPrice)} once, or free with any monthly hosting plan.`)}</p>}
          {(plan || fee > 0) && (
            <p className="care-total">
              <strong>{totalLabel} {total}</strong>
              {plan && <> · {es ? "luego" : "then"} {priceLabel(plan, language)}</>}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
