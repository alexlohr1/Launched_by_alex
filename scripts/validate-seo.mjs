/** Validate production output after npm run build. */
import fs from "node:fs";
import path from "node:path";
import { PAGE_PATHS, getLocalePath, getSeoData } from "../src/seoConfig.js";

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
