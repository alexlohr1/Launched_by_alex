import { useLanguage } from "../LanguageContext";
import { priceLabel, usd } from "../serviceCatalog";
import { quoteNotes } from "../estimate";

export default function Breakdown({ q }) {
  const { language, t } = useLanguage();
  return (
    <div className="quote-summary" aria-live="polite" aria-atomic="true">
      <h2>{t("Your estimate", "Tu presupuesto")}</h2>
      <p className="fine">{quoteNotes(q, language)}</p>
      <div className="items">
        {q.lines.map((item) => (
          <div key={item.id}>
            <span>{item[language].title}</span>
            <strong>{priceLabel(item, language)}</strong>
          </div>
        ))}
        {q.bilingual && q.base.id === "premium" && (
          <div>
            <span>{t("Bilingual adaptation", "Adaptación bilingüe")}</span>
            <strong>{t("Included", "Incluida")}</strong>
          </div>
        )}
        {q.booking && (
          <div>
            <span>{t("Booking", "Reservas")}</span>
            <strong>{q.store ? t("Confirm scope", "Por confirmar") : t("Included", "Incluidas")}</strong>
          </div>
        )}
      </div>
      <div className="total">
        <span>{t("One-time", "Pago único")}</span>
        <strong>
          {usd(q.once)}
          {q.base.fixed ? "" : "+"}
        </strong>
      </div>
      <div className="monthly">
        <span>{q.care ? q.care[language].title : t("Monthly care", "Soporte mensual")}</span>
        <strong>
          {usd(q.monthly)}
          {t("/mo", "/mes")}
        </strong>
      </div>
      <p className="eta">
        {t("Estimated first version in", "Primera versión estimada en")} {q.initial}{" "}
        {t("business days", "días hábiles")}
      </p>
      <p className="fine">
        {t(
          "USD estimate. I’ll confirm the final scope and price before work starts. Domain, platform and paid app fees are separate.",
          "Estimación en USD. Confirmaré alcance y precio antes de comenzar. El dominio, la plataforma y las aplicaciones de pago se cobran por separado.",
        )}
      </p>
    </div>
  );
}
