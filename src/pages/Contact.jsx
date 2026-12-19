import ArrowUpRight from "../components/ArrowUpRight";
import { useState } from "react";
import { usePageChoices } from "../usePageChoice";
import { categories, getService, launchCharge, normalizeService, priceLabel, publication, selectedExtra, selectedPlan, services, turnaround, usd } from "../serviceCatalog";
import ExtraChoice from "../components/ExtraChoice";
import HostingChoice from "../components/HostingChoice";
import OrbitArtwork from "../components/OrbitArtwork";
import Reveal from "../components/Reveal";
import { useLanguage } from "../LanguageContext";
import SEO from "../components/SEO";

function Contact() {
  const { t, language } = useLanguage();
  const contact = t.contact;

  const { params, update } = usePageChoices();
  const selection = normalizeService(params.get("service"));
  const item = getService(selection);
  const extra = selectedExtra(item, params.get("extra"));
  const plan = selectedPlan(item, params.get("plan"));
  const [sending, setSending] = useState(false);
  const [notice, setNotice] = useState("");
  const es = language === "es";
  const describe = service => service[language].title + " · " + priceLabel(service, language);
  const groups = [
    ...categories.map(group => ({
      name: group[language],
      choices: services.filter(s => s.group === group.id).map(s => [s.id, s[language].title]),
    })),
    {
      name: es ? "Otras consultas" : "Other inquiries",
      choices: contact.serviceOptions.map((option,i) => ["general-" + i, option]),
    },
  ];
  const options = new Map(groups.flatMap(group => group.choices));

  const handleSubmit = async event => {
    event.preventDefault();
    if (sending || !options.has(selection)) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    data.set("service", options.get(selection));
    if (item) {
      data.set("service_id", item.id);
      data.set("price", priceLabel(item, language, extra));
      if (extra) {
        data.set("base_price", priceLabel(item, language));
        data.set("extra", extra[language] + " · +" + usd(extra.price));
        data.set("extra_id", extra.id);
      }
      data.set(item.kind === "monthly" ? "setup_time" : "turnaround", turnaround[language]);
      if (item.group === "web") {
        const studio = publication(item, params.get("publish")) === "studio";
        const fee = launchCharge(item, "studio", plan);
        data.set("publish", studio
          ? (fee ? (es ? `Publicación · ${usd(fee)} pago único` : `Studio launch · ${usd(fee)} once`) : (es ? "Publicación incluida" : "Studio launch included"))
          : (es ? "Publicación por el cliente" : "Client will publish"));
        const initial = item.price + (studio ? fee : 0) + (plan?.price || 0);
        data.set("initial_total", usd(initial) + (item.fixed ? "" : "+"));
        data.set("plan", plan ? describe(plan) : es ? "Alojamiento propio" : "Own hosting");
      }
    }
    setNotice("");
    setSending(true);
    try {
      const response = await fetch("https://formspree.io/f/meaoldrd", {
        method: "POST", body: data, headers: { Accept: "application/json" },
      });
      if (!response.ok) throw new Error("Submission failed");
      form.reset();
      setNotice("alert");
    } catch {
      setNotice("error");
    } finally {
      setSending(false);
    }
  };

  return (
    <main>
      <SEO path="/contact" />
      <section className="page-hero page-hero--illustrated contact-page-hero">
        <p className="section-label">
          {contact.label}
        </p>

        <h1>
          {contact.title1}
          <br />
          <span>
            {contact.title2}
          </span>
        </h1>

        <p>
          {contact.description}
        </p>
        <OrbitArtwork variant="contact" />
      </section>

      <section className="content-section">
        <div className="contact-layout">
          <form
            className="contact-form" id="inquiry"
            onSubmit={handleSubmit}
          >
            <h2>{es ? "Cuéntame sobre tu proyecto" : "Tell me about your project"}</h2>
            <div className="form-row">
              <FormField
                label={contact.name}
                type="text"
                placeholder={
                  contact.namePlaceholder
                }
              />

              <FormField
                label={contact.email}
                type="email"
                placeholder={
                  contact.emailPlaceholder
                }
              />
            </div>

            <div className="form-field">
              <label htmlFor="service">
                {contact.need}
              </label>

              <div className="select-wrapper">
                <select
                  id="service"
                  name="service"
                  value={options.has(selection) ? selection : ""}
                  onChange={event => {
                    const service = event.target.value;
                    const next = getService(service);
                    update({ service, extra: undefined, plan: selectedPlan(next, plan?.id)?.id,
                      publish: next?.group === "web" ? params.get("publish") : undefined });
                    setNotice("");
                  }}
                  required
                >
                  <option value="" disabled>{contact.chooseService}</option>
                  {groups.map(group => (
                    <optgroup key={group.name} label={group.name}>
                      {group.choices.map(([id,label]) =>
                        <option key={id} value={id}>{label}</option>)}
                    </optgroup>
                  ))}
                </select>

                <span className="select-arrow">
                  ⌄
                </span>
              </div>
            </div>

            {item && (
              <div className="inquiry-offer">
                <div className="inquiry-title">
                  <strong>{item[language].title}</strong>
                  <b aria-live="polite">{priceLabel(item, language, extra)}</b>
                </div>
                <p className="offer-note">
                  {item.kind === "monthly" ? (es ? "Activación" : "Setup time") : (es ? "Plazo estimado" : "Estimated turnaround")}
                  {" · "}{turnaround[language]}
                </p>
                {item.group === "web" ? (
                  <HostingChoice item={item} plan={plan} onChange={id => update({ plan: id })} />
                ) : (
                  <>
                    <p className="offer-note">{item[language].scope}</p>
                    <ExtraChoice item={item} extra={extra} />
                  </>
                )}
              </div>
            )}

            {!item?.fixed && (
              <div className="form-field">
                <label htmlFor="budget">{contact.budget}</label>
                <div className="select-wrapper">
                  <select id="budget" name="budget" defaultValue="" required>
                    <option value="" disabled>{contact.chooseBudget}</option>
                    {contact.budgetOptions.map(option => (
                      <option key={option} value={option}>{option}</option>
                    ))}
                  </select>
                  <span className="select-arrow">⌄</span>
                </div>
              </div>
            )}

            <div className="form-field">
              <label htmlFor="message">
                {contact.message}
              </label>

              <textarea
                id="message"
                name="message"
                rows="7"
                placeholder={
                  contact.messagePlaceholder
                }
                required
              />
            </div>

            <button
              type="submit"
              disabled={sending}
              className="primary-button form-submit"
            >
              {sending ? (es ? "Enviando…" : "Sending…") : contact.send}
              {!sending && <ArrowUpRight />}
            </button>

            <div role="status" className="form-status">{notice && contact[notice]}</div>
            <small className="form-note">
              {contact.privacyNote}
            </small>
          </form>

          <Reveal className="contact-sidebar">
            <div className="contact-brand">
              <img
                src="/Logo_Full_Text.png"
                alt={language === "es" ? "Launched by Alex — Sitios web modernos. Resultados reales." : "Launched by Alex — Modern Websites. Real Results."}
              />
            </div>

            <p className="section-label">
              {contact.direct}
            </p>

            <div className="contact-detail">
              <span>
                {contact.email}
              </span>

              <a href="mailto:info@launchedbyalex.com">
                info@launchedbyalex.com
              </a>
            </div>

            <div className="contact-detail">
              <span>
                {contact.phone}
              </span>

              <a href="tel:786-216-5254">
                786-216-5254
              </a>
            </div>

            <div className="availability-card">
              <span className="status-dot" />

              <div>
                <strong>
                  {contact.accepting}
                </strong>

                <p>
                  {contact.booking}
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}

function FormField({
  label,
  type,
  placeholder,
}) {
  const id =
    type === "email"
      ? "email"
      : "name";

  return (
    <div className="form-field">
      <label htmlFor={id}>
        {label}
      </label>

      <input
        id={id}
        name={id}
        type={type}
        placeholder={placeholder}
        required
      />
    </div>
  );
}

export default Contact;