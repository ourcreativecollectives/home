# Creative Collectives V16.5.8 — Light Appearance + Universal Access

This release builds on the V16.5.7 website and retains the original Atmosphere SDK v2.0.0 and the official animated Collectives logo without modification.

## Fixes

- Fixed low-contrast text on cream surfaces in Atmosphere light mode: portfolio thumbnails, introduction copy, section descriptions, studio principles, process headings, pricing terms, the insight teaser, and FAQ answers.
- Restored bright headings on the charcoal studio and approach cards and in the dark contact area. These areas stay dark in light appearance.
- Darkened yellow **text** accents on light backgrounds for readability, while keeping **#FFC400** as Creative Collectives' official action-fill color.
- Extended the semantic appearance fixes across service details, case studies, portfolio archive and insight pages. Photos and brand artwork are not altered.
- Kept Atmosphere's official SDK and Control Center untouched. The host-specific CSS remains in `assets/creative-atmosphere-bridge.css`.
- Kept the Universal Collectives floating control on all 22 pages: official multicolor parent mark only by default, “Discover Our Collectives” on hover/focus, bottom-right, 48px; links to `https://ourcollectives.github.io/home/`.

## Deployment — full website

Extract this ZIP **without changing its internal folder structure** and upload all contents to the root of your Creative Collectives GitHub Pages repository (the folder with `index.html`). Replace existing files, keep `.nojekyll`, and allow GitHub Pages to publish. The package is designed for the existing `ourcreativecollectives/home` GitHub Pages layout.

**The live site has not been published from this chat:** the connected GitHub integration returned `403 Resource not accessible by integration` when attempting a write in the preceding update.

## Deployment — smallest change

For an already deployed V16.5.6/V16.5.7 site that references the floating component, upload just these three files, preserving their paths:

1. `assets/creative-atmosphere-bridge.css` — light-mode repairs.
2. `assets/collectives-floating-access.js` — floating control (previous live repository inspection found this referenced but absent).
3. `assets/Collectives-2026-Animated-Mark.svg` — matching official animated logo.

The companion `Creative-Collectives-V16-5-8-HOTFIX.zip` contains only those three paths. HTML files in the full ZIP already carry the exact label `Discover Our Collectives`. If an older deployed HTML still says `Discover Our Creatives`, the V16.5.7 component internally normalizes that legacy label to the new label.

## Testing and limitations

- 22 HTML files checked for unique floating access, correct text, valid relative asset references and Atmosphere SDK inclusion.
- 159 static and isolated Chromium checks passed across desktop, tablet and mobile widths. Component logo used the exact bundled SVG as a data URI for isolated testing, because direct file/site navigation was blocked by the browser environment.
- Homepage text-contrast sweep at 390px, 768px and 1440px: zero flagged visible text instances in light and dark. An audit of all 22 pages identified 12 cases that the simpler scanner cannot resolve because they use translucent header/photo overlays or screen-reader-only labels; those locations were inspected separately.
- The original official `atmosphere.js`, `atmosphere.css`, and `atmosphere-bootstrap.js`, the parent animated SVG, and the access JS are byte-identical to V16.5.7.
- Full end-to-end production navigation, cross-browser testing, persistence on the real origin, and actual deployment are **not** verified here. These require testing after publication.

No JavaScript dependencies were added.
