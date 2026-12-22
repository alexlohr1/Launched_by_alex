import { getService, plans, priceLabel, websites } from "./serviceCatalog.js";
const options = (value, allowed, fallback) => (allowed.includes(value) ? value : fallback);
const pageCounts = { page: 1, launch: 5, advanced: 10, premium: 11, shop: 5 };

// The same calculation runs for estimates and inquiries. Ignore prices and totals supplied by a URL.
export function quote(params) {
  const item = getService(params.get("service"));
  const min = item?.group === "web" ? item.id : "launch";
  const type = options(
    params.get("type"),
    websites.map((w) => w.id),
    min,
  );
  const count = Number(params.get("pages"));
  const pages = Number.isInteger(count) && count >= 1 && count <= 11 ? count : pageCounts[type];
  const store = type === "shop" || params.get("store") === "1";
  const booking = params.get("booking") === "1";
  const bilingual = params.get("bilingual") === "1";
  const brand = options(params.get("brand"), ["brand", "logo"], "");
  const seo = params.get("seo") === "1";
  const care = plans.find((plan) => plan.id === params.get("plan"));
  const base = getService(
    store
      ? "shop"
      : type === "premium" || pages > 10
        ? "premium"
        : booking || pages > 5 || type === "advanced"
          ? "advanced"
          : pages > 1 || type === "launch"
            ? "launch"
            : "page",
  );
  const lines = [
    base,
    bilingual && base.id !== "premium" && getService("spanish"),
    brand && getService(brand),
    seo && getService("search"),
  ].filter(Boolean);
  const once = lines.reduce((total, entry) => total + entry.price, 0);
  const initial = Math.max(...lines.map((entry) => Number(entry.days.split("–").at(-1))));
  const query = new URLSearchParams({ service: base.id, quote: "1", type, pages: String(pages) });
  if (store) query.set("store", "1");
  if (booking) query.set("booking", "1");
  if (bilingual) query.set("bilingual", "1");
  if (brand) query.set("brand", brand);
  if (seo) query.set("seo", "1");
  if (care) query.set("plan", care.id);
  return {
    type,
    pages,
    store,
    booking,
    bilingual,
    brand,
    seo,
    base,
    care,
    lines,
    once,
    monthly: care?.price || 0,
    initial,
    query: query.toString(),
  };
}
export function quoteNotes(q, lang) {
  const en = lang === "en";
  return [
    (q.pages === 11 ? "11+" : String(q.pages)) +
      (q.pages === 1 ? (en ? " page" : " página") : en ? " pages" : " páginas"),
    q.bilingual ? (en ? "English + Spanish" : "Inglés + español") : en ? "One language" : "Un idioma",
    q.booking && (en ? "Booking requested" : "Reservas solicitadas"),
    q.store && (en ? "Online store" : "Tienda en línea"),
  ]
    .filter(Boolean)
    .join(" · ");
}
export function quoteText(q, lang) {
  return [
    quoteNotes(q, lang),
    ...q.lines.map((s) => s[lang].title + " · " + priceLabel(s, lang)),
    q.care
      ? q.care[lang].title + " · " + priceLabel(q.care, lang)
      : lang === "es"
        ? "Sin plan mensual"
        : "No monthly plan",
  ].join("\n");
}
