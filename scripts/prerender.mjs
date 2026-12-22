/**
 * Static route generation after Vite bundles the client.
 * All language+page URLs become complete crawlable HTML, not empty React shells.
 * Uses existing Vite/React dependencies; no SEO subscription or extra platform required.
 */
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createElement } from "react";
import { renderToString } from "react-dom/server";
import { MemoryRouter } from "react-router";
import { createServer } from "vite";
import { services, priceLabel, turnaround } from "../src/serviceCatalog.js";
import {
  getOfferUrl,
  PAGE_PATHS,
  SITE_URL,
  getLocalePath,
  getSeoData,
  getStructuredData,
} from "../src/seoConfig.js";

const projectDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const distDir = path.join(projectDir, "dist");
const esc = (value) =>
  String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

function metadata(pathname) {
  const seo = getSeoData(pathname);
  const lines = [
    `<title>${esc(seo.title)}</title>`,
    `<meta name="description" content="${esc(seo.description)}" />`,
    `<meta name="author" content="Launched by Alex" />`,
    `<meta name="robots" content="index,follow,max-image-preview:large" />`,
    `<link rel="canonical" href="${esc(seo.url)}" />`,
    `<link rel="alternate" hreflang="en" href="${esc(seo.englishUrl)}" />`,
    `<link rel="alternate" hreflang="es" href="${esc(seo.spanishUrl)}" />`,
    `<link rel="alternate" hreflang="x-default" href="${esc(seo.englishUrl)}" />`,
    `<meta property="og:title" content="${esc(seo.title)}" />`,
    `<meta property="og:description" content="${esc(seo.description)}" />`,
    `<meta property="og:url" content="${esc(seo.url)}" />`,
    '<meta property="og:type" content="website" />',
    '<meta property="og:site_name" content="Launched by Alex" />',
    `<meta property="og:locale" content="${seo.ogLocale}" />`,
    `<meta property="og:locale:alternate" content="${seo.language === "es" ? "en_US" : "es_US"}" />`,
    `<meta property="og:image" content="${seo.image}" />`,
    `<meta property="og:image:alt" content="${esc(seo.imageAlt)}" />`,
    '<meta property="og:image:width" content="1200" />',
    '<meta property="og:image:height" content="630" />',
    '<meta name="twitter:card" content="summary_large_image" />',
    `<meta name="twitter:title" content="${esc(seo.title)}" />`,
    `<meta name="twitter:description" content="${esc(seo.description)}" />`,
    `<meta name="twitter:image" content="${seo.image}" />`,
    `<meta name="twitter:image:alt" content="${esc(seo.imageAlt)}" />`,
    `<script id="site-structured-data" type="application/ld+json">${JSON.stringify(getStructuredData(pathname)).replace(/</g, "\\u003c")}</script>`,
  ];
  return lines.join("\n    ");
}

// Public rates and deep links for demo and quote preparation. Rebuilt with the site.
function pricingFeed() {
  const offers = {};
  for (const service of services) {
    const localized = (language) => ({
      title: service[language].title,
      scope: service[language].scope,
      label: priceLabel(service, language),
      [service.kind === "monthly" ? "setupTime" : "turnaround"]: turnaround(service, language),
      url: getOfferUrl(service, language),
    });
    offers[service.id] = {
      price: service.price,
      billing: service.kind === "monthly" ? "monthly" : "one-time",
      startingAt: !service.fixed,
      ...(service.group === "web"
        ? { optionalLaunchUSD: 0, launchIncludedWithMonthlyHosting: true }
        : {}),
      en: localized("en"),
      es: localized("es"),
    };
  }
  return JSON.stringify({ currency: "USD", channel: "direct", offers }, null, 2) + "\n";
}

function sitemapXml() {
  const entries = [];
  for (const page of PAGE_PATHS) {
    const english = `${SITE_URL}${getLocalePath(page, "en")}`;
    const spanish = `${SITE_URL}${getLocalePath(page, "es")}`;
    for (const url of [english, spanish]) {
      entries.push(
        `  <url>\n    <loc>${url}</loc>\n    <xhtml:link rel="alternate" hreflang="en" href="${english}"/>\n    <xhtml:link rel="alternate" hreflang="es" href="${spanish}"/>\n    <xhtml:link rel="alternate" hreflang="x-default" href="${english}"/>\n  </url>`,
      );
    }
  }
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${entries.join("\n")}\n</urlset>\n`;
}

async function main() {
  const output = await fs.readFile(path.join(distDir, "index.html"), "utf8");
  const server = await createServer({
    configFile: path.join(projectDir, "vite.config.js"),
    root: projectDir,
    server: { middlewareMode: true },
    appType: "custom",
    logLevel: "error",
  });
  try {
    const { default: App } = await server.ssrLoadModule("/src/App.jsx");
    const { LanguageProvider } = await server.ssrLoadModule("/src/LanguageContext.jsx");
    for (const page of PAGE_PATHS) {
      for (const lang of ["en", "es"]) {
        const pathname = getLocalePath(page, lang);
        const markup = renderToString(
          createElement(
            MemoryRouter,
            { initialEntries: [pathname] },
            createElement(LanguageProvider, null, createElement(App)),
          ),
        );
        const html = output
          .replace(/<html lang="en">/, `<html lang="${lang}">`)
          .replace(/<!-- SEO_META:.*?-->/s, "")
          .replace(/<title>.*?<\/title>/s, metadata(pathname))
          .replace('<div id="root"></div>', `<div id="root">${markup}</div>`);
        if (
          !html.includes('id="root">') ||
          !html.includes(`rel="canonical" href="${SITE_URL}${pathname}"`)
        )
          throw new Error(`Could not prerender ${pathname}`);
        const destination = pathname === "/" ? "index.html" : `${pathname.slice(1)}.html`;
        const location = path.join(distDir, destination);
        await fs.mkdir(path.dirname(location), { recursive: true });
        await fs.writeFile(location, html);
        console.log(`Prerendered ${pathname} -> ${destination}`);
      }
    }
    await fs.writeFile(path.join(distDir, "pricing.json"), pricingFeed());
    await fs.writeFile(path.join(distDir, "sitemap.xml"), sitemapXml());
  } finally {
    await server.close();
  }
}

await main();
