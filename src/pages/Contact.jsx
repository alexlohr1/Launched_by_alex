import { useState } from "react";
import { usePageChoice } from "../usePageChoice";
import { services } from "../serviceCatalog";
import OrbitArtwork from "../components/OrbitArtwork";
import Reveal from "../components/Reveal";
import { useLanguage } from "../LanguageContext";
import SEO from "../components/SEO";

function Contact() {
  const { t, language } = useLanguage();
  const contact = t.contact;

  const [selection, setSelection] = usePageChoice("service");
  const [sending, setSending] = useState(false);
  const [notice, setNotice] = useState("");
  const es = language === "es";
  const groups = [
    {
      name: es ? "Proyectos puntuales" : "Individual projects",
      choices: services.map(s => [s.id, s[language].title]),
    },
    {
      name: t.servicesPage.label,
      choices: [
        ...t.servicesPage.services.map(s => ["package-" + s.number, s.title]),
        ["guided", es ? "Sitio con lanzamiento guiado" : "Website with guided launch"],
      ],
    },
    {
      name: t.servicesPage.ongoing,
      choices: t.servicesPage.memberships.map(plan =>
        ["plan-" + plan.price, plan.name + " · $" + plan.price + (es ? "/mes" : "/month")]),
    },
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
                  onChange={event => setSelection(event.target.value)}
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

            <div className="form-field">
              <label htmlFor="budget">
                {contact.budget}
              </label>

              <div className="select-wrapper">
                <select
                  id="budget"
                  name="budget"
                  defaultValue=""
                  required
                >
                  <option
                    value=""
                    disabled
                  >
                    {contact.chooseBudget}
                  </option>

                  {contact.budgetOptions.map(
                    (option) => (
                      <option
                        key={option}
                        value={option}
                      >
                        {option}
                      </option>
                    )
                  )}
                </select>

                <span className="select-arrow">
                  ⌄
                </span>
              </div>
            </div>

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