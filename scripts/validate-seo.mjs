/** Validate production output after npm run build. */
import fs from "node:fs";
import path from "node:path";
import { extras, launchCharge, plans, priceLabel, services, turnaround } from "../src/serviceCatalog.js";
import { PAGE_PATHS, getLocalePath, getSeoData } from "../src/seoConfig.js";

const feed = JSON.parse(fs.readFileSync("dist/pricing.json", "utf8"));
if (feed.currency !== "USD" || Object.keys(feed.offers).length !== services.length) {
  throw new Error("Missing or duplicate pricing entries");
}
let passed = 0;
const fail = (message) => { throw new Error(message); };
for (const page of PAGE_PATHS) {
  for (const language of ["en", "es"]) {
    const route = getLocalePath(page, language);
    const outputPath = route === "/" ? "index.html" : `${route.slice(1)}.html`;
    const htmlFile = path.join("dist", outputPath);
    if (!fs.existsSync(htmlFile)) fail(`Missing static page: ${htmlFile}`);
    const html = fs.readFileSync(htmlFile, "utf8");
    const seo = getSeoData(route);
    if (!html.includes(`<html lang="${language}">`)) fail(`Wrong HTML language: ${route}`);
    if (!html.includes(`<title>${seo.title.replace(/&/g,"&amp;")}</title>`)) fail(`Wrong title: ${route}`);
    if (!html.includes(`<link rel="canonical" href="${seo.url}"`)) fail(`Wrong canonical: ${route}`);
    if (!html.includes(`hreflang="en" href="${seo.englishUrl}"`)) fail(`Missing English hreflang: ${route}`);
    if (!html.includes(`hreflang="es" href="${seo.spanishUrl}"`)) fail(`Missing Spanish hreflang: ${route}`);
    if (!html.includes('"@type":"WebPage"')) fail(`Missing structured data: ${route}`);
    if (!html.includes("<main")) fail(`Missing prerendered page content: ${route}`);
    if (!html.includes('property="og:image"')) fail(`Missing Open Graph image: ${route}`);
    if (page === "/services") {
      const markup = html.match(/<script id="site-structured-data"[^>]*>(.*?)<\/script>/s);
      const catalog = JSON.parse(markup[1])["@graph"].find(node => node.hasOfferCatalog).hasOfferCatalog;
      if (catalog.itemListElement.length !== services.length) fail("Incomplete offer catalog");
      for (const item of services) {
        const rate = feed.offers[item.id];
        const copy = rate[language];
        const link = new URL(copy.url);
        const offer = catalog.itemListElement.find(o => o.url === link.href);
        if (!offer || link.pathname !== route || link.searchParams.get("service") !== item.id ||
          !html.includes('id="' + link.hash.slice(1) + '"')) fail("Broken offer link " + copy.url);
        const spec = offer.priceSpecification;
        const monthly = item.kind === "monthly";
        if (copy[monthly ? "setupTime" : "turnaround"] !== turnaround[language]) {
          fail("Incorrect turnaround for " + copy.url);
        }
        if (item.group === "web" && (rate.optionalLaunchUSD !== launchCharge(item, "studio") ||
          !rate.launchIncludedWithMonthlyHosting || launchCharge(item, "self") !== 0 ||
          plans.some(plan => launchCharge(item, "studio", plan) !== 0))) {
          fail("Incorrect launch terms for " + copy.url);
        }
        const extra = extras[item.id];
        if (rate.optionalExtra?.id !== extra?.id || (extra && (
          rate.optionalExtra.price !== extra.price || rate.optionalExtra[language] !== extra[language] ||
          rate.optionalExtra.totalUSD !== item.price + extra.price))) {
          fail("Inconsistent package option for " + copy.url);
        }
        if (rate.price !== item.price || rate.startingAt !== !item.fixed ||
          rate.billing !== (monthly ? "monthly" : "one-time") ||
          spec[item.fixed ? "price" : "minPrice"] !== rate.price || (spec.unitCode === "MON") !== monthly ||
          copy.label !== priceLabel(item, language) || !copy.title || !copy.scope ||
          offer.itemOffered.name !== copy.title || offer.itemOffered.description !== copy.scope) {
          fail("Inconsistent price or scope for " + copy.url);
        }
      }
    }
    passed++;
  }
}
const sitemap = fs.readFileSync("dist/sitemap.xml", "utf8");
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
if (urls.length !== passed || new Set(urls).size !== passed) fail(`Sitemap has ${urls.length} URLs; expected ${passed}`);
const robots = fs.readFileSync("dist/robots.txt", "utf8");
if (!robots.includes("Sitemap: https://www.launchedbyalex.com/sitemap.xml")) fail("robots.txt missing sitemap declaration");
if (!fs.existsSync("dist/og-image.png")) fail("Missing social sharing image");
console.log(`SEO checks passed: ${passed} English/Spanish pages, canonical/hreflang, JSON-LD, OG, sitemap, robots, image.`);

console.log(`Pricing checks passed for ${services.length} offers in both languages.`);
