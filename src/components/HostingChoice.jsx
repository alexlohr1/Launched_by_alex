import { useLanguage } from "../LanguageContext";
import { plans, priceLabel, usd } from "../serviceCatalog";

export default function HostingChoice({ item, plan, onChange }) {
  const { language } = useLanguage();
  const es = language === "es";
  const total = usd(item.price + (plan?.price || 0)) + (item.fixed ? "" : "+");

  return (
    <div className="care-picker">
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
        <div className="care-summary" key={plan?.id || "own"}>
          <p>{plan ? plan[language].scope : es
            ? "Publicamos en tu alojamiento compatible. Los cambios futuros se cotizan aparte."
            : "We publish on your existing compatible hosting. Future edits are quoted separately."}</p>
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
