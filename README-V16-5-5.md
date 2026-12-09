# Creative Collectives V16.5.5 — Universal Floating Access

Built on the uploaded official V16.5.4 GitHub Pages package. The original website pages, styles, scripts, media, brand identity, and navigation were preserved.

## What changed

- New `assets/collectives-floating-access.js` — small standalone accessible Web Component using a shadow root to isolate styling. Prevents duplicate instances and expands a bottom-right 48px logo circle to the left on pointer hover or keyboard focus. The text reads **Discover Our Creatives**, after the official star/logo on the left.
- Official **unchanged** master artwork sourced directly from The Collectives production GitHub repository: `https://github.com/ourcollectives/home/tree/main/brand`. Bundled `assets/Collectives-2026-Master-Mark.svg` and `assets/Collectives-2026-Animated-Mark.svg` are exact counterparts of the official files (not recreated). The animated variant brings four segments inward on first load without rotation. The central Orbit star uses the production colors.
- Installed a script reference immediately before `</body>` on all 22 HTML pages, including nested projects, legal pages, services, insights, home and 404.
- Button links directly to **https://ourcollectives.github.io/home/**.
- Entrance blur; restrained lift on hover; light/dark-safe violet glass; reduced-motion behavior; small-screen logo-only default; safe-area offsets.

## Deploy to GitHub Pages

1. Extract this ZIP's contents to the publishing root of your **Creative Collectives** GitHub Pages repository, preserving folders. Commit the changed HTML files and new `assets` files.
2. Let GitHub Pages publish the commit, then force-refresh the deployed site.
3. No external runtime dependencies, secrets, backend configuration, or domain changes are required. The logo and component are bundled.

## Reuse on other Collectives sites

Copy the three new `assets` files to the destination site's `assets` folder. Insert one snippet near the closing `</body>`, adjusting the relative path to match each page:

```html
<script defer src="assets/collectives-floating-access.js"
        data-label="Discover Our Creatives"></script>
```

To change the message for another division, change the script's `data-label` value without changing the parent logo or button geometry. To avoid overlap with other bottom-fixed elements, override these custom CSS properties on the custom element (outside the shadow root):

```css
collectives-floating-access { --cfa-bottom: 92px; --cfa-right: 24px; }
```

## Notes

All authored changes are in `assets/collectives-floating-access.js`, the two official SVG assets, this README, and script references in the HTML pages. No existing website features were removed or restyled. The site is not automatically deployed by the ZIP; replace the files in the GitHub Pages repository to publish.
