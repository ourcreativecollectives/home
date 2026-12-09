# Creative Collectives V16.5.6 — Atmosphere Integration Test Report

## Validation performed

- **PASS: 24 isolated Chromium DOM-based interactions** using the actual supplied SDK source, the Creative site DOM, the actual CSS stylesheets, and the real Creative host adapter. See the checks below.
- **PASS: 10 upstream SDK unit-test groups** (`node tests/unit.cjs`).
- **PASS: JavaScript syntax** for the new Creative host adapter and prepaint.
- **PASS: all 22 website HTML files** have the correct relative asset paths and single Atmosphere SDK/adapter inclusion (checked during packaging).
- **PASS: runtime SDK is precisely the official v2.0.0**; no changes made to the three distributed SDK files.

## Constraints / release testing still required

Direct Chromium navigation to `file://` and `http://127.0.0.1` was **blocked by the browser execution environment**. The checks therefore used in-memory DOM injection, not a full end-to-end hosted navigation. Because real browser-origin storage was blocked, persistence was validated only through the SDK preference state and upstream simulated unit tests, not real page-reload persistence. Local image and font requests were intentionally disabled in the isolated visual tests. The full original site JavaScript, navigation workflows, consent-banner clearance in an actual page load, and every 22-page flow still require a GitHub Pages staging/browser smoke test before production deployment. No Safari, Firefox, real physical devices, or screen reader testing was performed.

## Isolated Chromium checks

- PASS — Official SDK version
- PASS — Official UI creates launcher
- PASS — Default dark site
- PASS — Creative brand accent
- PASS — Body semantic theme applied
- PASS — Launcher bottom left
- PASS — Panel opens above launcher
- PASS — Quick control appearance
- PASS — Light setting applies
- PASS — Light changes body
- PASS — Light preference persisted in SDK
- PASS — Floating toggles host elements
- PASS — Gravity toggles host elements
- PASS — Official gallery page
- PASS — Gallery choices
- PASS — Background gallery changes live engine
- PASS — Host starfield off on alt background
- PASS — No uncaught JS errors desktop
- PASS — Panel viewport bounds 390x844
- PASS — Escape closes panel 390x844
- PASS — Panel viewport bounds 768x1024
- PASS — Reduced motion enforced
- PASS — Escape closes panel 768x1024
- PASS — No page errors

