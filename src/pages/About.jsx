import { LocalizedLink as Link } from "../components/LocalizedLink";
import { useLanguage } from "../LanguageContext";
import { Eyebrow } from "../components/Studio";
import Arrow from "../components/ArrowUpRight";

export default function About() {
  const { t } = useLanguage();
  return (
    <section className="wrap founder">
      <div>
        <Eyebrow>{t("Founder, designer & developer", "Fundador, diseñador y desarrollador")}</Eyebrow>
        <h1>
          {t("I’m", "Soy")} <span>Alex.</span>
        </h1>
        <p className="lead">
          {t(
            "I build websites in Miami for people who want to work directly with the person designing and writing the code.",
            "Desde Miami, creo sitios web para negocios que quieren trabajar directamente con quien diseña y programa su sitio.",
          )}
        </p>
        <p>
          {t(
            "I studied physics and mathematics at Florida International University. Now, as a physics PhD student researching astrophysics, I write programs to make sense of complex data. That same habit of asking how things work shapes my design process.",
            "Estudié física y matemáticas en Florida International University. Ahora, como estudiante de doctorado en física, investigo en astrofísica y escribo programas para interpretar datos complejos. Esa curiosidad también guía mi manera de diseñar.",
          )}
        </p>
        <p>
          {t(
            "I start by asking what happens after someone lands on your site. A patient needs to request an appointment. A customer needs to reorder supplies. Your team needs the details in the right place. I design the page and build the tools behind it.",
            "Primero pregunto qué necesita hacer quien llega a tu sitio. Un paciente quiere pedir una cita. Un cliente necesita reponer insumos. Tu equipo quiere recibir los datos donde corresponda. Diseño la página y desarrollo las herramientas que la hacen funcionar.",
          )}
        </p>
        <div className="actions">
          <Link className="btn" to="/contact">
            {t("Talk to me", "Hablemos")} <Arrow />
          </Link>
          <Link to="/work" className="textlink">
            {t("See my work", "Ver mi trabajo")} <Arrow />
          </Link>
        </div>
      </div>
      <figure>
        <img src="/studio/alex.webp" width="900" height="1200" alt="Alexander Lohr" />
        <figcaption>
          Alexander Lohr <span>Miami, Florida</span>
        </figcaption>
      </figure>
    </section>
  );
}
