# Creative Collectives V16.5.10 validation

## Browser-scoped checks (Chromium)
- Inlined-site render checks performed for light and dark themes; 3 pricing cards rendered with legible headings, amounts and dark surface pairing.
- Service 04 hover after CSS transition completed: text `rgb(36,34,27)` on background `rgb(238,236,228)`; prior white-on-cream defect corrected.
- Preview artwork `object-fit: contain` inside a fixed-height frame (310px desktop, 285px tablet, 236px mobile) to avoid cropping.
- Dark and light service and pricing layouts tested at viewport widths 390px, 768px and 1440px. No horizontal document overflow at those sizes.
- Reusable access: default width 48px; natural expanded width 209px in the isolated test, correct left-side logo/text order, exact accessible label and destination; duplicate native tooltip removed.
- No page errors reported while loading the homepage structure plus its main interactive JavaScript in the isolated Chromium test.

## Source/package checks
- All 22 HTML files have a dark prepaint root attribute, Atmosphere SDK engine reference, one Collectives floating component reference, and the scoped finishing stylesheet.
- Local stylesheet, script and image/link references were checked against files in the deployable ZIP with no missing assets.
- The original official Atmosphere engine CSS/JS/bootstrap have matching SHA-256 hashes against V16.5.9 (not modified).
- The bundled official five-color Collectives animated SVG is retained.
- First-time users get dark by default; previous light/system selections remain stored per the official SDK's persistence design.

## Testing limitations
- Local and remote HTTP navigation is blocked in this container (`ERR_BLOCKED_BY_ADMINISTRATOR`); complete networked end-to-end page testing, external font loading and GitHub Pages deployment were not performed. Chromium checks used full homepage HTML/CSS inlined with its original main-site JS. A final production smoke test remains recommended.
