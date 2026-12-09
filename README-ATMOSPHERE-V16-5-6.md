# Creative Collectives V16.5.6 — Atmosphere SDK v2.0.0

This ZIP is a **full replacement static-site build** from Creative Collectives V16.5.5 (which already contains the Universal Collectives Access button), with the **official Atmosphere SDK v2.0.0** integrated into all 22 HTML pages. This is ready to stage/deploy with GitHub Pages; it has not been deployed to the live repository.

## Install

1. Extract ZIP contents directly into the existing Creative Collectives GitHub Pages repository root (the folder containing `index.html`, `assets/`, `work/`, `services/`, etc.). Do not upload the ZIP itself as a page, and do not add a new parent folder inside the repository.
2. Commit and push the full folder tree to the publishing branch. Keep the `.nojekyll` file.
3. If using a service worker/PWA cache in a later version, add versioned SDK and adapter files to its precache and increment cache version (this release does **not** introduce a service worker).
4. Test light/dark/system modes and the background gallery on the live GitHub Pages origin, including page reload, keyboard navigation, mobile safe-area and cookie banner placement. Verify that visitors' existing quote/contact/portfolio flows still work.

## Pinning and provenance

Unmodified official runtime files copied directly from the supplied `Atmosphere_SDK_v2.0.0.zip`:

- `assets/atmosphere/v2.0.0/atmosphere.js`
- `assets/atmosphere/v2.0.0/atmosphere.css`
- `assets/atmosphere/v2.0.0/atmosphere-bootstrap.js`

The upstream README is copied to `docs/Atmosphere-SDK-v2-reference.md` for developer reference. Its opening banner references SDK 1.0 while its later sections cover 1.2 and 2.0; the supplied JavaScript API reports `version: '2.0.0'`.

Creative-specific source (only host customization, no replacement UI/engine):

- `assets/creative-atmosphere-prepaint.js` — preserves the original dark initial appearance until the visitor selects otherwise.
- `assets/creative-atmosphere-bridge.css` — maps the existing Creative site surfaces, typography, background and motion to official SDK semantic tokens and root state.
- `assets/creative-atmosphere-init.js` — initializes the SDK with product `creative-collectives`/division `creative`, marks existing decorative elements for the SDK effects, synchronizes existing starfield with alternate backgrounds and Eco/Focus, and keeps the launcher above the cookie consent banner.

No duplicate theme controllers were found in the supplied V16.5.5 static source. There is exactly one official Atmosphere launcher created by `Atmosphere.init()` and one pre-existing Universal Collectives Access launcher on the opposite corner.

## Functionality supported

- Light, Dark, System appearance with original SDK View Transition circular reveal / semantic fallback.
- Official adaptive launcher and upward-floating card, all Quick controls, background gallery and Advanced settings.
- Animated SDK backgrounds, scroll reveals, gravity and floating on opted-in Creative decorations/cards.
- Animation intensity, speed, hover-motion and scroll policy connected to existing host microinteractions.
- Color, glass, blur, radius, elevation, density, reading scale and high contrast bound to real host surfaces/text where appropriate.
- Focus, reduced-motion, sound and supported-device haptics through native SDK handling; Eco pauses/avoids decorative starfield effects.
- Experience presets, JSON import/export and per-product local preferences.
- Preserves the site's existing Universal Collectives Access button and 22 page routes.

## Constraints / unsupported capabilities

- No true physics collisions, draggable inertia or full host-owned page-navigation animation orchestration (not supplied by official SDK).
- No custom background uploads, separate audio channels, native app adapters or account/Nexus synchronization (server adapter/auth not provided).
- Device vibration only works where the device/browser exposes `navigator.vibrate`; sound requires user gesture and browser audio permission.
- All site images, portfolio content, buttons and quotation functionality are retained in the ZIP, but the **full hosted site still requires a staging smoke test** as described in the test report.
- Original Creative starfield is preserved only in its original appropriate dark environment; alternate background choices do not impose an unrelated galaxy design.

See `TEST-REPORT-V16-5-6.md` for what was actually tested and what remains.

**Atmosphere — Make this space your own.**
