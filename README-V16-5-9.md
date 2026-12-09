# Creative Collectives v16.5.9 — Homepage cleanup + Universal Access

## What changed

- Removed the homepage's "PHILIPPINES-BASED CREATIVE STUDIO / LOCAL & INTERNATIONAL" status pill from `index.html` in both light and dark modes.
- Removed the now-unneeded heading gap with a narrowly scoped rule appended to `assets/v15.css`.
- Kept the **Universal Collectives Floating Access** component active on all 22 HTML pages. It appears as a 48px official-logo-only circular link at bottom-right; hover or keyboard focus expands it leftward to show **Discover Our Collectives**, with the logo to the left of the text.
- Its target is the verified Collectives master URL: `https://ourcollectives.github.io/home/`.
- Existing Atmosphere SDK v2.0, light-mode contrast fixes, case studies, content, forms, navigation, and other site assets remain as they were in v16.5.8.

## Files required for Universal Access

- `assets/collectives-floating-access.js` — standalone reusable Web Component, no external dependencies.
- `assets/Collectives-2026-Animated-Mark.svg` — the **official five-color parent logo**, unchanged from v16.5.8.

Pages already reference the script via a path relative to their directory, with `data-label="Discover Our Collectives"`. The script mounts only one instance even if it is included more than once.

## Deployment

1. Download and extract the **entire v16.5.9 ZIP**.
2. Copy **all files and folders inside** the extracted package to the root of the `ourcreativecollectives/home` GitHub Pages repository (not into a nested `Creative-Collectives-...` folder).
3. Replace older copies of existing files, preserving the `assets` and other subdirectories. Commit to the branch your GitHub Pages configuration deploys.
4. When GitHub Pages finishes publishing, hard-refresh the browser. Confirm the homepage no longer shows the location pill; inspect bottom-right for the five-color logo. Hover it to show "Discover Our Collectives" and activate it to visit the parent website.
5. If the button is still absent, verify the published `assets/collectives-floating-access.js` and `assets/Collectives-2026-Animated-Mark.svg` URLs return HTTP 200; missing files were the cause on the earlier live repository.

## Compatibility and limits

- The dark-violet bubble works over both light and dark pages. On touch-first mobile devices it stays logo-only and can be tapped.
- Honors `prefers-reduced-motion` for transitions and entrance animations.
- Optional CSS custom property `--cfa-bottom` adjusts placement if the website has another bottom-right action.
- No changes to the official SVG's geometry, colors, or original animation.
- **Live publishing was not performed**. The earlier connected GitHub integration returned HTTP 403 (insufficient write permissions).
- Browser policy blocked direct loading of local/HTTP website URLs in this environment. The floating component was tested in an isolated Chromium document; full integration must be smoke-tested on GitHub Pages after deployment.

See `TEST-REPORT-V16-5-9.md` for the exact checks and limitations.
