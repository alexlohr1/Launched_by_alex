import { plans, usd } from "../serviceCatalog";
import { useLanguage } from "../LanguageContext";
import { LocalizedLink as Link } from "./LocalizedLink";
import Arrow from "./ArrowUpRight";

export function Eyebrow({ children }) {
  return (
    <p className="eyebrow">
      <i />
      {children}
    </p>
  );
}
export function Intro({ label, heading, accent, children }) {
  return (
    <div className="intro wrap">
      <Eyebrow>{label}</Eyebrow>
      <h1>
        {heading} <span>{accent}</span>
      </h1>
      {children}
    </div>
  );
}
export function EstimateLink({ to = "/estimate", className = "btn" }) {
  const { t } = useLanguage();
  return (
    <Link className={className} to={to}>
      {t("Estimate my project", "Cotizar mi proyecto")} <Arrow />
    </Link>
  );
}
export function DeadlineNote() {
  const { t } = useLanguage();
  return (
    <p className="fine">
      {t(
        "Estimates cover the first version or monthly plan setup, starting once we agree on scope and I have your content and access. We’ll confirm the schedule for custom work together. Revisions and third-party approvals can affect launch.",
        "Los plazos estimados cubren la primera versión o la configuración del plan mensual desde que acordemos el alcance y reciba el contenido y los accesos. Confirmaremos juntos los proyectos a medida. Las revisiones y aprobaciones externas pueden afectar la publicación.",
      )}
    </p>
  );
}
export function FAQ() {
  const { t } = useLanguage();
  const entry = usd(Math.min(...plans.map((p) => p.price)));
  const questions = [
    [
      t("How soon can I see my site?", "¿Cuándo podré ver mi sitio?"),
      t(
        "A landing page usually takes 1–2 business days for a first look. A full site takes 2–5 business days once we agree on scope and I have your content and access. You review a working preview before launch.",
        "La primera versión de una página de campaña suele tardar 1–2 días hábiles. Un sitio completo tarda 2–5 días hábiles tras acordar el alcance y recibir el contenido y los accesos. Verás una versión funcional antes de publicar.",
      ),
    ],
    [
      t("What happens if I need changes?", "¿Y si necesito cambios?"),
      t(
        "Send your feedback on the preview directly to me. We agree on the revisions included in your quote before work starts. I’ll price any new scope for approval first.",
        "Envíame tus comentarios sobre la vista previa. Acordamos las revisiones incluidas en la propuesta antes de empezar. Si cambia el alcance, primero te envío el costo para que lo apruebes.",
      ),
    ],
    [
      t("Who owns the website?", "¿Quién será el dueño del sitio?"),
      t(
        "Once the project is paid for, you receive the custom site files and access we agreed on. Your domain stays in your name. Third-party fonts, images and platforms keep their own licensing terms.",
        "Una vez pagado el proyecto, recibes los archivos personalizados y accesos acordados. El dominio permanece a tu nombre. Las fuentes, imágenes y plataformas externas conservan sus propias licencias.",
      ),
    ],
    [
      t("Do I need a monthly plan?", "¿Necesito un plan mensual?"),
      t(
        "No. You can use your own hosting or choose managed hosting and care from " +
          entry +
          " a month. Domain registration, paid apps and platform subscriptions are separate.",
        "No. Puedes usar tu propio alojamiento o elegir alojamiento y soporte desde " +
          entry +
          " al mes. El dominio, las aplicaciones de pago y las suscripciones externas se cobran por separado.",
      ),
    ],
    [
      t("Can we work in Spanish?", "¿Podemos trabajar en español?"),
      t(
        "Yes. We can plan and review your project in English or Spanish. If you want both languages on your site, choose bilingual adaptation or Premium, which includes it.",
        "Sí. Podemos planificar y revisar el proyecto en español o inglés. Si quieres publicar en ambos idiomas, elige la adaptación bilingüe o el plan Prémium, que ya la incluye.",
      ),
    ],
  ];
  return (
    <section className="wrap section faq">
      <div>
        <Eyebrow>{t("Before we start", "Antes de empezar")}</Eyebrow>
        <h2>
          {t("Questions", "Preguntas")}
          <span>{t("?", " frecuentes.")}</span>
        </h2>
      </div>
      <div>
        {questions.map(([q, a], i) => (
          <details key={i}>
            <summary>
              {q}
              <i aria-hidden="true" />
            </summary>
            <p>{a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
