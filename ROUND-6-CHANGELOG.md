# Round 6 — Minimal UI corrections

Date: November 12, 2026
Base: V5 final refinement. No additional design features, copy, service packages, or page structure added.

## Exactly what changed

1. **Home / four services rows:** inset the 01–04 numerals from the panel’s left boundary by 20px on 390px and 768px widths, and 30px at 1440px. Applied only to padding, preserving row grids, arrows and typography.
2. **Home / three Design–Build–Launch rows:** inset the 01–03 numerals the same way, preserving headings and CTAs.
3. **Home / Design You Can Feel:** choosing any of the three modes always resets the preview to **desktop**. The user can still manually select mobile after switching modes. Motion replay remains intact.
4. **Home / Not Just Another Website:** the four feature cards now use subtle alternating neutral-gray rgba fills (0.16 and 0.20 opacity), and a lighter rgba hover surface (0.28), so the actual full-page grid continues through the entire block.

## Source and visual QA

- Source rendering: **12/12 English and Spanish routes** passed.
- Browser visual checks: **6/6 home viewport/language combinations** (390px, 768px, 1440px; English and Spanish) passed.
- Both Home numeral columns: verified **>= 20px** inset.
- Four “Not Just Another Website” cards: all have computed RGBA backgrounds with opacity below 1.
- No document-level horizontal overflow in the tested Home viewports.
- Home demo markup starts in desktop state; the mode-change handler explicitly sets desktop for all three modes. A full click-path integration test with the production bundle still requires a clean build.
- Screenshots are in `QA-PREVIEW-V6/`; the relevant styling is at the end of `src/final-polish.css`.

## Unchanged / deployment gate

Existing routes, copy, SEO configuration, sitewide grid, Process and Launch illustrations, footer, and all other visuals remain unchanged.

A **clean Vite build was not possible in this environment**: the dependency archive lacks its Linux-native Rolldown binding, and this environment uses Node 22.16 instead of the declared minimum 22.22. On Node >=22.22 in a clean project directory:

```bash
npm ci
npm run build
npm run check:seo
```

Deploy the resulting `dist/` only after those commands pass, then test the real contact form and English/Spanish URLs on the live server. Source-level rendering and visual screenshots do not certify the published site.
