# Creative Collectives V16.5.7 — Universal Collectives Access Refinement

Based on the complete **V16.5.6 Atmosphere SDK v2.0.0** GitHub Pages package.

## User-facing behavior

- Official unmodified parent mark, `assets/Collectives-2026-Animated-Mark.svg`, showing four colored curved segments converging once around the violet Orbit star. No additional artwork or transformations are introduced.
- Fixed **bottom-right** 48px circular logo-only button. Hover or keyboard focus expands leftward into a 240px pill, keeping the logo on the **left** and revealing the exact label **Discover Our Collectives**. Touchscreen users receive a logo-only button with an accessible link name.
- Destination: `https://ourcollectives.github.io/home/` (verified parent site).
- Entrance blur-to-sharp, restrained lift, reduced-motion handling, responsive 16px/24px safe-area offsets, and no repeated pulse.
- `collectives-floating-access.js` uses one custom element; duplicate script references cannot create duplicate floating controls.
- A visible cookie consent banner occupying the bottom-right makes the component lift above it, returning to its normal location after dismissal. The original Atmosphere launcher remains **bottom-left**.

## Fastest live-site repair

The current `ourcreativecollectives/home` GitHub `main` branch already references this component in its HTML, but is missing **both** `assets/collectives-floating-access.js` and `assets/Collectives-2026-Animated-Mark.svg`. The connected GitHub integration refused both attempted write routes (HTTP 403, `Resource not accessible by integration`). No live website files were changed.

To fix the existing live site with the fewest changes, upload **just the two files** inside `Creative-Collectives-V16-5-7-Universal-Access-HOTFIX.zip` to the repository `assets/` folder. The new component recognizes the legacy HTML label `Discover Our Creatives` and automatically displays the approved `Discover Our Collectives`. The full replacement ZIP below additionally cleans up the `data-label` attributes in all 22 HTML pages.

## Changed source files

- `assets/collectives-floating-access.js` — reusable web component (no dependency).
- 22 HTML page scripts: `data-label="Discover Our Collectives"` replaces the earlier creative-specific label, without changes to page content or other scripts.
- `README-V16-5-7.md` and `TEST-REPORT-V16-5-7.md` — release/deployment notes and checks.

Atmosphere v2.0.0 runtime, background gallery, integrations, page styles, and brand artwork are preserved byte-for-byte from V16.5.6. Older README files remain for historical reference.

## Deployment

Unzip to the root of the Creative Collectives GitHub Pages repository (`ourcreativecollectives/home`), preserving folders. Keep `.nojekyll`. Do not add an extra parent directory. There are no new external dependencies, backends or environment variables.

## Reuse

Copy the official SVG and `assets/collectives-floating-access.js` to another project's `assets/`. Place one reference before `</body>` using the appropriate relative asset path:

```html
<script defer src="assets/collectives-floating-access.js" data-label="Discover Our Collectives"></script>
```

The component automatically links to the verified master website. Customize the fixed position with `--cfa-bottom` and `--cfa-right` on the custom element; consent-banner clearance is automatic. Do not copy the older label from the V16.5.5 documentation.
