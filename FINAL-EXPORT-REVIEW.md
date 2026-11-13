# Launched by Alex — Final Source Export Review (V5)

Date: November 12, 2026 (America/New_York)
Base: Refinement Round 4
Scope: requested refinements only. No new service packages, portfolio samples, routes, features or additional promotional blocks.

## Changes made

1. Team: both biography/photo panels and their surrounding section use neutral gray, semi-transparent surfaces. The shared grid and pointer distortion show through the panels (the photographs themselves remain fully visible).
2. Process: the six existing chapters and illustration regions are softly translucent, with slightly different gray values. The continuous grid is visible through them; the unrelated decorative grid overlay was removed.
3. Launch: the rocket is pointed tangent to its single clockwise orbit. The rocket's SVG rotates by 90° relative to the parent orbital track so its nose follows the direction of travel at each animation angle.
4. Home and Services: the existing “Design You Can Feel” interactive demonstration was moved from Services to Home once, immediately after “Watch an Idea Take Shape.” It has a translucent surrounding section, options and preview panel. The internal demonstration website stays opaque to resemble an actual website.
5. Sitewide: cards and content surfaces receive subtly varied neutral-gray translucent fills. The solid header and footer remain opaque, and the existing canvas grid remains the one underlying grid.

## Validated

- All 12 English/Spanish routes rendered from React source with expected page contents.
- 36 responsive browser checks: 12 routes × 390px / 768px / 1440px. No document-level horizontal overflow in those tests; one H1 on every page.
- Two Team member panels and six Process chapters on both language routes.
- “Design You Can Feel” present only on English/Spanish Home, absent from English/Spanish Services.
- Footer's localized Contact link and solid background validated on all 12 routes.
- All route image assets loaded in the static browser preview; no empty link hrefs or invalid in-page anchors found.
- Orbit geometry: four timed browser samples compared each rocket's nose direction to its actual clockwise movement. All four direction dot-products exceeded 0.999 (1.0 is perfect alignment).
- Sitemap contains 12 distinct URLs with reciprocal English, Spanish and x-default alternates; robots points to the sitemap. The localized SEO configuration was verified against all 12 routes.
- CSS computed backgrounds for Team/Process and Home demonstration confirm partial opacity; screenshots reviewed for mobile and desktop.
- Reduced-motion stylesheet preserved for animations and orbit.

## Not yet validated / required before live deployment

**The complete Vite production build is not certified by these source/render checks.** This runner has Node.js 22.16.0 and a Windows-origin `node_modules` copy missing the required Linux native Rollup/Rolldown package. Network package downloads are unavailable in this environment. Run the following in a clean environment using Node.js >=22.22.0:

```sh
npm ci
npm run build
npm run check:seo
```

Deploy only the generated `dist/` directory, then check HTTP 200 for all 12 public URLs, a 404 for missing URLs, the sitemap/robots and social image endpoints. Verify the domain and indexing in Google Search Console. Run actual-device motion/performance testing and a real contact-form submission test before public rollout. This export does not imply the live site was changed.

## Screenshots

`QA-PREVIEW/` includes desktop/mobile views of the Home demonstration, Process/Discovery, Team, and English/Spanish Launch. These were generated from source-rendered HTML plus site styles; they are useful visual checks but do not constitute a production integration test.
