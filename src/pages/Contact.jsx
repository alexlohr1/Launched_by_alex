import { useState, useRef } from "react";
import { useLanguage } from "../LanguageContext";
import { usePageChoices } from "../usePageChoice";
import { quote, quoteText } from "../estimate";
import { categories, getService, priceLabel, turnaround, usd } from "../serviceCatalog";
import { LocalizedLink as Link } from "../components/LocalizedLink";
import { Eyebrow, DeadlineNote } from "../components/Studio";
import Breakdown from "../components/Breakdown";
import Arrow from "../components/ArrowUpRight";

const budgetRanges = ["$500–$999", "$1,000–$2,499", "$2,500–$4,999", "$5,000–$9,999", "$10,000+"];
export default function Contact() {
  const { language, t } = useLanguage();
  const { params, update } = usePageChoices();
  const item = getService(params.get("service"));
  const selected = categories.find((c) => c.id === params.get("category"))?.id || item?.group || "";
  const detail = item?.group === "web" && (params.get("quote") === "1" || params.get("plan"));
  const q = detail ? quote(params) : null;
  const [method, setMethod] = useState("email");
  const [status, setStatus] = useState("");
  const busy = useRef(false);

  async function send(event) {
    event.preventDefault();
    if (busy.current) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    data.set("language", language);
    data.set(
      "service",
      (q?.base || item)?.[language].title ||
        categories.find((c) => c.id === selected)?.[language] ||
        t("Open to recommendations", "Quiero una recomendación"),
    );
    if (item) {
      data.set("service_id", (q?.base || item).id);
      data.set("price", q ? usd(q.once) + (q.base.fixed ? "" : "+") : priceLabel(item, language));
      data.set(
        item.kind === "monthly" ? "setup_time" : "turnaround",
        q
          ? q.initial + t(" business days (first version)", " días hábiles (primera versión)")
          : turnaround(item, language),
      );
    }
    if (q) {
      data.set("project_details", quoteText(q, language));
      data.set("monthly_usd", String(q.monthly));
      data.set(
        "estimate_url",
        window.location.origin + (language === "es" ? "/es" : "") + "/estimate?" + q.query,
      );
    }
    setStatus("sending");
    busy.current = true;
    try {
      const response = await fetch(form.action, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });
      if (!response.ok) throw new Error("Form submission failed");
      form.reset();
      setMethod("email");
      setStatus("sent");
    } catch {
      setStatus("failed");
    } finally {
      busy.current = false;
    }
  }

  return (
    <section className="wrap inquiry">
      <div>
        <Eyebrow>{t("Work with Alex", "Trabaja con Alex")}</Eyebrow>
        <h1>
          {t("Let’s", "Hablemos")} <span>{t("talk.", "hoy.")}</span>
        </h1>
        <p className="lead">
          {t(
            "Tell me a little about your business and what you want to change. I’ll follow up personally with scope, timing and pricing.",
            "Cuéntame sobre tu negocio y qué te gustaría cambiar. Te responderé personalmente con el alcance, los plazos y el precio.",
          )}
        </p>
        {q ? (
          <div className="bill">
            <Breakdown q={q} />
            <Link className="textlink" to={"/estimate?" + q.query}>
              {t("Edit estimate", "Editar presupuesto")} <Arrow />
            </Link>
          </div>
        ) : item ? (
          <div className="bill">
            <h2>{item[language].title}</h2>
            <p>{item[language].scope}</p>
            <strong>{priceLabel(item, language)}</strong>
            <p className="fine">
              {item.kind === "monthly"
                ? t("Setup", "Configuración")
                : t("First version", "Primera versión")}{" "}
              · {turnaround(item, language)}
            </p>
            <Link className="textlink" to={"/services#" + item.group}>
              {t("Other options", "Otras opciones")} <Arrow />
            </Link>
          </div>
        ) : (
          <Link className="textlink" to="/estimate">
            {t("Estimate a website first", "Cotiza tu sitio primero")} <Arrow />
          </Link>
        )}
        {item && <DeadlineNote />}
        <div className="connect">
          <a href="mailto:info@launchedbyalex.com">info@launchedbyalex.com</a>
          <a href="tel:+17862165254">+1 786 216 5254</a>
        </div>
      </div>
      <form
        className="contact"
        id="inquiry"
        action="https://formspree.io/f/meaoldrd"
        method="post"
        onSubmit={send}
      >
        <h2>{t("Project inquiry", "Consulta de proyecto")}</h2>
        <div className="fields">
          <label>
            {t("Your name", "Tu nombre")}
            <input required name="name" autoComplete="name" maxLength="110" />
          </label>
          <label>
            {t("Email", "Correo electrónico")}
            <input required type="email" name="email" autoComplete="email" maxLength="254" />
          </label>
          <label>
            {t("Business (optional)", "Empresa (opcional)")}
            <input name="company" autoComplete="organization" maxLength="150" />
          </label>
          <label>
            {t("Current site (optional)", "Sitio actual (opcional)")}
            <input
              inputMode="url"
              name="website"
              autoComplete="url"
              placeholder="example.com"
              maxLength="512"
            />
          </label>
          <label>
            {t("What do you need?", "¿Qué necesitas?")}
            <select
              name="category"
              value={selected}
              onChange={(e) =>
                update({
                  category: e.target.value,
                  service: null,
                  quote: null,
                  plan: null,
                  type: null,
                  store: null,
                  pages: null,
                  booking: null,
                  bilingual: null,
                  brand: null,
                  seo: null,
                })
              }
            >
              <option value="">{t("Help me choose", "Necesito orientación")}</option>
              {categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c[language]}
                </option>
              ))}
            </select>
          </label>
          <label>
            {t("Budget (USD)", "Presupuesto (USD)")}
            <select name="budget" defaultValue="open">
              <option value="open">{t("Open to recommendations", "Quiero una recomendación")}</option>
              <option value="Under $500">{t("Under $500", "Menos de $500")}</option>
              {budgetRanges.map((v) => (
                <option key={v} value={v}>
                  {v}
                </option>
              ))}
            </select>
          </label>
          <label>
            {t("Preferred contact", "Contacto preferido")}
            <select name="contact_method" value={method} onChange={(e) => setMethod(e.target.value)}>
              <option value="email">{t("Email", "Correo")}</option>
              <option value="phone">{t("Phone call", "Llamada")}</option>
              <option value="text">{t("Text message", "Mensaje de texto")}</option>
            </select>
          </label>
          {method !== "email" && (
            <label>
              {t("Phone number", "Teléfono")}
              <input required name="phone" type="tel" autoComplete="tel" minLength="7" maxLength="35" />
            </label>
          )}
        </div>
        <label>
          {t("What would you like to build?", "¿Qué quieres crear?")}
          <textarea
            required
            rows={4}
            maxLength="5000"
            name="message"
            placeholder={t(
              "Share your goals, ideas or a target date.",
              "Cuéntame tus objetivos, ideas o una fecha ideal.",
            )}
          />
        </label>
        <p className="fine">
          {t(
            "Please leave out passwords, payment details and private customer data.",
            "No incluyas contraseñas, datos de pago ni datos privados de clientes.",
          )}
        </p>
        <button className="btn" type="submit" disabled={status === "sending"}>
          {status === "sending" ? t("Sending…", "Enviando…") : t("Send inquiry", "Enviar consulta")}{" "}
          <Arrow />
        </button>
        <div role="status">
          {status === "sent" && (
            <p>
              {t(
                "Thank you. Your inquiry is in. I’ll get back to you personally.",
                "Gracias. Recibí tu consulta. Te responderé personalmente.",
              )}
            </p>
          )}
          {status === "failed" && (
            <p>
              {t(
                "Your inquiry didn’t go through. Try again or email me directly.",
                "No se pudo enviar la consulta. Vuelve a intentarlo o escríbeme por correo.",
              )}
            </p>
          )}
        </div>
      </form>
    </section>
  );
}
