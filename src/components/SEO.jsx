import { useEffect } from "react";
import { useLocation } from "react-router";
import { getSeoData, getStructuredData } from "../seoConfig";

const setMeta = (attribute, key, value) => {
  let element = document.head.querySelector(`meta[${attribute}="${key}"]`);
  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.setAttribute("content", value);
};
const setLink = (selector, attributes) => {
  let element = document.head.querySelector(selector);
  if (!element) {
    element = document.createElement("link");
    document.head.appendChild(element);
  }
  for (const [key, value] of Object.entries(attributes)) element.setAttribute(key, value);
};

/** Updates metadata on client navigation. Initial metadata is prerendered. */
export default function SEO() {
  const { pathname } = useLocation();
  useEffect(() => {
    const seo = getSeoData(pathname);
    document.documentElement.lang = seo.language;
    document.title = seo.title;
    setMeta("name", "description", seo.description);
    setMeta("name", "robots", "index,follow,max-image-preview:large");
    setLink('link[rel="canonical"]', { rel: "canonical", href: seo.url });
    for (const [hreflang, href] of [["en", seo.englishUrl], ["es", seo.spanishUrl], ["x-default", seo.englishUrl]]) {
      setLink(`link[rel="alternate"][hreflang="${hreflang}"]`, { rel: "alternate", hreflang, href });
    }
    for (const [key, value] of Object.entries({
      "og:title": seo.title, "og:description": seo.description, "og:url": seo.url,
      "og:type": "website", "og:site_name": "Launched by Alex",
      "og:locale": seo.ogLocale, "og:locale:alternate": seo.language === "es" ? "en_US" : "es_US", "og:image": seo.image, "og:image:alt": seo.imageAlt,
      "og:image:width": "1200", "og:image:height": "630",
    })) setMeta("property", key, value);
    for (const [key, value] of Object.entries({
      "twitter:card": "summary_large_image", "twitter:title": seo.title,
      "twitter:description": seo.description, "twitter:image": seo.image, "twitter:image:alt": seo.imageAlt,
    })) setMeta("name", key, value);
    let ld = document.getElementById("site-structured-data");
    if (!ld) { ld = document.createElement("script"); ld.id = "site-structured-data"; ld.type = "application/ld+json"; document.head.appendChild(ld); }
    ld.textContent = JSON.stringify(getStructuredData(pathname)).replace(/</g, "\u003c");
  }, [pathname]);
  return null;
}
