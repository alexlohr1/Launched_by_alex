# Launched by Alex — Website Source

An English/Spanish React + Vite website. This refinement preserves the original branding, pages, content, project listings and existing animations.

See **ROUND-6-CHANGELOG.md** for the newest small adjustments, and **FINAL-EXPORT-REVIEW.md** for the previous full-site audit and deployment checklist. Earlier refinements remain documented in their changelogs.

---

## SEO + experience refinement (November 2026)

This package retains the existing sections, copy, layouts, portfolio and animations. It adds an interactive gravitational grid to every page and one website-build demonstration (Home only), with reduced-motion and touch-friendly behavior.

### What is now indexable

Each page has a separate English and Spanish URL:

| English | Español |
| --- | --- |
| `/` | `/es` |
| `/work` | `/es/work` |
| `/services` | `/es/services` |
| `/process` | `/es/process` |
| `/team` | `/es/team` |
| `/contact` | `/es/contact` |

`npm run build` outputs twelve complete, prerendered HTML documents (not empty client-side React shells). Each has its own title, description, self-referencing canonical, reciprocal `hreflang` links, Open Graph/Twitter card tags, and Organization/WebSite/WebPage structured data. The sitemap lists both languages, and `robots.txt` exposes the sitemap without blocking JS or CSS. The language switch preserves the current page.

### Build and deployment

1. Install **Node.js 22.22 or newer** and run `npm ci` in a clean environment (do **not** reuse platform-specific `node_modules` from the supplied Windows archive).
2. Run `npm run build` and then `npm run check:seo`. The deployment output is the **`dist/`** folder.
3. On Vercel, the included `vercel.json` enables clean URLs with no trailing slash. On Netlify, `_redirects` supplies equivalent route rewrites. If using a different host, configure each clean route to serve its corresponding HTML file with **HTTP 200**, not a site-wide HTML fallback.
4. Check that `/`, `/work`, `/es`, `/es/work` and the other nine URLs return **200**, while missing URLs return **404**. Check `https://www.launchedbyalex.com/robots.txt`, `/sitemap.xml`, and `/og-image.png` after publishing.
5. In [Google Search Console](https://search.google.com/search-console), verify ownership of the domain, submit `https://www.launchedbyalex.com/sitemap.xml`, inspect `/` and `/es`, and request indexing of priority pages. Google determines if/when pages are indexed; metadata and sitemap submission are not guarantees.

The site must be published under `https://www.launchedbyalex.com/` for the canonical/structured-data links to be correct. If your hosting uses the apex domain instead, change `SITE_URL` in `src/seoConfig.js`, then rebuild. Force redirect of the noncanonical host and HTTP to the selected HTTPS hostname.

### Analytics and Google appearance still need owner access

Domain property verification, search performance, indexing status and any business-profile configuration cannot be completed from an offline source archive. Connect and verify the live domain in Search Console after deployment. An actual real-world customer-facing service area or office is necessary before considering a Google Business Profile.

For further recommendations and the source findings, see `SEO-REFINEMENT-NOTES.md`.

---

## Source-export QA status (V6 — November 12, 2026)

Source rendering passed for all 12 English and Spanish pages. This V6 patch keeps the V5 features and adds number insets in the two Home lists, resets all three Home demo selections to desktop preview, and makes all four “Not Just Another Website” cards lightly translucent. Computed-style checks at 390px, 768px and 1440px in both languages confirm the four cards have semi-transparent fills, inset numerals and no horizontal overflow. The full V5 audit is in FINAL-EXPORT-REVIEW.md.

**Production build still requires an actual clean `npm ci`, `npm run build`, and `npm run check:seo` on Node.js 22.22+**. This workspace has Node 22.16 and the uploaded `node_modules` contains Windows-specific native dependencies, so no reliable Vite production bundle could be validated here. Do not deploy the unbuilt source as if it were the compiled `dist` directory. After deploying, check Search Console and the real HTTP responses for every bilingual URL.
