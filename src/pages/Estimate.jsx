import { usePageChoices } from "../usePageChoice";
import { useLanguage } from "../LanguageContext";
import { quote } from "../estimate";
import { plans, getService, priceLabel, websites, usd } from "../serviceCatalog";
import { LocalizedLink as Link } from "../components/LocalizedLink";
import Arrow from "../components/ArrowUpRight";
import Breakdown from "../components/Breakdown";
import { Intro, DeadlineNote } from "../components/Studio";

function Check({ label, checked, disabled, onChange, detail }) {
  return (
    <label className="check">
      <input
        type="checkbox"
        checked={checked}
        disabled={disabled}
        onChange={(e) => onChange(e.target.checked ? "1" : "0")}
      />
      <span>{label}</span>
      <small>{detail}</small>
    </label>
  );
}
export default function Estimate() {
  const { language, t } = useLanguage();
  const { params, update } = usePageChoices();
  const q = quote(params);
  const label = (s) => s[language].title + " · " + priceLabel(s, language);
  const selectPackage = (id) =>
    update({ service: id, type: id, pages: null, store: id === "shop" ? "1" : null });
  return (
    <>
      <Intro
        label={t("Project estimator", "Cotizador de proyectos")}
        heading={t("Build your", "Arma tu")}
        accent={t("estimate.", "presupuesto.")}
      >
        <p>
          {t(
            "Choose a starting package and adjust the details. If your page count or booking needs a larger package, the estimate updates automatically.",
            "Elige un plan inicial y ajusta los detalles. Si el número de páginas o las reservas requieren un plan superior, el presupuesto cambia automáticamente.",
          )}
        </p>
      </Intro>
      <div className="wrap estimate-layout">
        <div className="options">
          <a className="mini-total" href="#summary">
            <span>{t("Estimate", "Total estimado")} ↓</span>
            <strong>
              {usd(q.once)}
              {q.base.fixed ? "" : "+"} · {usd(q.monthly)}
              {t("/mo", "/mes")}
            </strong>
          </a>
          <fieldset>
            <legend>
              <small>01</small>
              {t("Your website", "Tu sitio")}
            </legend>
            <div className="fields">
              <label>
                {t("Starting package", "Plan inicial")}
                <select name="type" value={q.type} onChange={(e) => selectPackage(e.target.value)}>
                  {websites.map((item) => (
                    <option value={item.id} key={item.id}>
                      {label(item)}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                {t("Number of pages", "Número de páginas")}
                <select name="pages" value={q.pages} onChange={(e) => update({ pages: e.target.value })}>
                  {Array.from({ length: 11 }, (_, i) => (
                    <option key={i} value={i + 1}>
                      {i + 1}
                      {i === 10 ? "+" : ""}
                    </option>
                  ))}
                </select>
              </label>
            </div>
            <Check
              label={t("Online store", "Tienda en línea")}
              checked={q.store}
              onChange={(v) => (q.type === "shop" ? selectPackage("launch") : update({ store: v }))}
              detail={t("E-commerce package", "Plan de tienda")}
            />
            <Check
              label={t("Online booking", "Reservas en línea")}
              checked={q.booking}
              onChange={(v) => update({ booking: v })}
              detail={
                q.store
                  ? t("Custom scope", "A medida")
                  : t("Professional or higher", "Profesional o superior")
              }
            />
            <Check
              label={t("English & Spanish", "Inglés y español")}
              checked={q.bilingual}
              onChange={(v) => update({ bilingual: v })}
              detail={
                q.base.id === "premium"
                  ? t("Included", "Incluido")
                  : "+" + priceLabel(getService("spanish"), language)
              }
            />
            <p className="fine">{q.base[language].scope}</p>
            <Link className="textlink" to="/services#web">
              {t("Compare packages", "Comparar planes")} <Arrow />
            </Link>
          </fieldset>
          <fieldset>
            <legend>
              <small>02</small>
              {t("Branding & search", "Marca y posicionamiento")}
            </legend>
            <label>
              {t("Brand design", "Diseño de marca")}
              <select name="brand" value={q.brand} onChange={(e) => update({ brand: e.target.value })}>
                <option value="">{t("No added branding", "Sin diseño adicional")}</option>
                {["logo", "brand"].map((id) => (
                  <option key={id} value={id}>
                    {label(getService(id))}
                  </option>
                ))}
              </select>
            </label>
            <Check
              label={getService("search")[language].title}
              checked={q.seo}
              onChange={(v) => update({ seo: v })}
              detail={"+" + priceLabel(getService("search"), language)}
            />
            <p className="fine">{getService("search")[language].scope}</p>
          </fieldset>
          <fieldset>
            <legend>
              <small>03</small>
              {t("Ongoing care", "Soporte continuo")}
            </legend>
            <label>
              {t("Optional hosting plan", "Alojamiento opcional")}
              <select
                name="plan"
                value={q.care?.id || ""}
                onChange={(e) => update({ plan: e.target.value })}
              >
                <option value="">{t("I’ll arrange hosting", "Usaré mi propio alojamiento")}</option>
                {plans.map((item) => (
                  <option key={item.id} value={item.id}>
                    {label(item)}
                  </option>
                ))}
              </select>
            </label>
            {q.care && <p className="fine">{q.care[language].scope}</p>}
          </fieldset>
        </div>
        <aside className="bill" id="summary">
          <Breakdown q={q} />
          <Link to={"/contact?" + q.query} className="btn">
            {t("Continue to inquiry", "Continuar a la consulta")} <Arrow />
          </Link>
          <DeadlineNote />
        </aside>
      </div>
    </>
  );
}
