# v16.5.9 Verification Report

## Static validation — pass

- **22/22 pages** have exactly one `<script>` reference to `collectives-floating-access.js` with the exact `Discover Our Collectives` label, and all relative JavaScript paths exist.
- All 22 pages retain the original Atmosphere SDK initialization references.
- **558** locally referenced static assets across HTML pages were checked: **0 missing** in the full package.
- The homepage location pill was removed: `index.html` no longer includes `.hero-label` or the removed pill copy.
- The homepage H1 is still present and has a scoped `margin-top: 0` adjustment to avoid an orphaned gap.
- Compared to v16.5.8, only `index.html` and `assets/v15.css` were changed, plus newly added documentation. All other site assets, including the official logo and reusable floating component, are byte-for-byte unchanged.
- `node --check assets/collectives-floating-access.js` passed.

## Isolated Chromium interaction test — pass

Because the browser's navigation to local and HTTP website URLs returned `ERR_BLOCKED_BY_ADMINISTRATOR`, tests were conducted using a synthetic document and an identical copy of the production component, with only the logo asset URL replaced by an embedded data URL **for the test harness**. The shipped component was not changed.

- Desktop 1440×900 and tablet 768×1024: collapsed width 48px, expanded width 240px on hover, right edge stays anchored, logo remains left of text, and the button contracts after pointer exit.
- Touch mobile 390×844 and small touch 320×720: logo-only 48px button; no pointer-hover expansion.
- Reduced-motion 1024×768: entrance animation disabled while functionality remains.
- All tested sizes: official SVG loaded, exact `Discover Our Collectives` label and accessible name present, and link target matches `https://ourcollectives.github.io/home/`.
- Double script insertion: **one** mounted custom element; no duplicate.
- Click handler can be activated in synthetic document. External live navigation was not exercised because browser navigation was blocked.

## Remaining verification after deploy

- Full-page screenshots and visual comparison in a normal browser, including Google Fonts and site-specific scroll animations.
- GitHub Pages deployment, live link traversal, and any overlay interactions on the hosted site.
- Safari and Firefox browser-specific styling checks.

These limitations are not passed tests and are intentionally not described as such.
