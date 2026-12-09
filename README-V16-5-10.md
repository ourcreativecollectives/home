# Creative Collectives V16.5.10 — finishing fixes

## Changes
- Fixed readability of all service labels on cream hover/focus states, including 04 Content & social.
- Kept full service artwork visible (`object-fit: contain`); metadata is above/below the artwork, never clipped.
- Fixed contrast of pricing card titles and amounts, and scope panel text in light appearance.
- On new visitors, Atmosphere initializes with its existing `appearance: dark` product default. Existing explicit light/system preferences are preserved. The SDK itself is unmodified.
- Changed the homepage description to “A creative studio shaping identities, digital experiences, and campaigns that move brands forward.” The old regional pill remains absent.
- Removed the native floating-access tooltip. Expanded width is measured to fit “Discover Our Collectives” without excessive right padding.
- Retained official colored parent SVG, bottom-right logo-only launcher and the official Collectives URL.

## Deploy
Extract the complete ZIP to the repository root, preserving `assets`, `services`, `work`, `privacy`, `insights` and other folders. Publish via the existing GitHub Pages branch. Do not upload the containing folder itself.

## Files changed
- `index.html` (hero copy and finishing stylesheet)
- all other HTML pages (finishing stylesheet reference)
- `assets/cc-v16-5-10-finishing.css` (new site-only fixes)
- `assets/collectives-floating-access.js` (tooltip and precise expansion)

## Limitations
The official Atmosphere v2.0.0 engine is not modified. A visitor who previously selected light/system mode retains that choice; clearing the product appearance preference restores the dark default. Actual publishing requires GitHub repository write access.
