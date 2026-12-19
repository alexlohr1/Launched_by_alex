import { useLanguage } from "../LanguageContext";
import { extras, priceLabel, usd } from "../serviceCatalog";
import { usePageChoices } from "../usePageChoice";

export default function ExtraChoice({ item, extra }) {
  const { language } = useLanguage();
  const { update } = usePageChoices();
  const option = extras[item.id];
  if (!option) return null;
  const es = language === "es";
  const name = option.id === "charts"
    ? (es ? "Con gráficos" : "With charts")
    : (es ? "Con limpieza" : "With cleanup");

  return (
    <div className="care-picker">
      <div className="care-choice">
        <label htmlFor="extra">{es ? "Paquete" : "Package"}</label>
        <select id="extra" value={extra?.id || ""} aria-describedby="extra-description"
          onChange={event => update({ extra: event.target.value })}>
          <option value="">{es ? "Básico" : "Base"} · {priceLabel(item, language)}</option>
          <option value={option.id}>{name} · {priceLabel(item, language, option)}</option>
        </select>
      </div>
      <div aria-live="polite" aria-atomic="true">
        <div className="care-summary" key={extra?.id || "base"}>
          <p id="extra-description">
            <strong>{extra ? (es ? "Seleccionado" : "Selected") : (es ? "Opcional" : "Optional")} · +{usd(option.price)}</strong>
            {" "}{option[language]}
          </p>
        </div>
      </div>
    </div>
  );
}
