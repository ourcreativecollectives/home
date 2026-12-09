/** Creative Collectives host adapter for the unmodified official Atmosphere SDK v2.0.0.
 * Product-scoped preferences, existing site tokens, decoration, and safe floating placement.
 * This is not a replacement theme engine or alternative control-center UI.
 */
(function () {
  'use strict';
  const root = document.documentElement;
  if (root.dataset.ccAtmosphereAdapter === 'ready') return;
  root.dataset.ccAtmosphereAdapter = 'ready';

  function markHostFeatures() {
    // All selectors refer to existing product elements. Essential controls stay stationary.
    document.querySelectorAll('.cc-starfield, .hero-noise').forEach(el => el.setAttribute('data-at-distraction', ''));
    document.querySelectorAll('.status-spark').forEach(el => el.setAttribute('data-at-physics', ''));
    document.querySelectorAll('.tiny-spark, .brand-ping').forEach(el => el.setAttribute('data-at-float', ''));
    document.querySelectorAll('.why-card, .proof-item').forEach(el => el.setAttribute('data-at-float', ''));
    document.querySelectorAll('.insight-card').forEach(el => {
      el.setAttribute('data-at-surface', '');
      el.setAttribute('data-at-glass', '');
      el.setAttribute('data-at-reveal', '');
    });
    document.querySelectorAll('.longform').forEach(el => el.setAttribute('data-at-reading', ''));
  }

  let scheduled = false;
  function clearObstruction() {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(() => {
      scheduled = false;
      const banner = document.querySelector('.consent-banner:not([hidden])');
      const shell = document.querySelector('.at-shell');
      if (!shell) return;
      let lift = 0;
      if (banner) {
        const rect = banner.getBoundingClientRect();
        if (rect.width && rect.height && rect.bottom > innerHeight - 120 && rect.left < 380) {
          // Keep the official fixed launcher clear of a visible cookie consent banner.
          lift = Math.ceil(innerHeight - rect.top + 12);
        }
      }
      shell.style.setProperty('--cc-atmo-lift', `${lift}px`);
    });
  }

  function applyHost({ effective: p, resolved }) {
    // These markers affect only Creative Collectives' own decoration / semantic surfaces.
    const staticMotion = p.reduce || p.motion === 0 || p.performance === 'eco' ||
      matchMedia('(prefers-reduced-motion: reduce)').matches;
    root.dataset.ccAtAmbient = p.background !== 'original' && p.background !== 'static' && !p.focus ? 'on' : 'off';
    root.dataset.ccAtDecorative = p.focus || staticMotion || p.background !== 'original' || resolved === 'light' ? 'off' : 'on';
    root.style.setProperty('--cc-at-host-motion', String(p.motion / 100));
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', resolved === 'dark' ? '#10100f' : '#f8f7f2');
    clearObstruction();
  }

  function start() {
    if (!window.Atmosphere) {
      root.removeAttribute('data-cc-atmosphere-adapter');
      console.error('Atmosphere SDK not loaded. Verify the pinned assets.');
      return;
    }
    markHostFeatures();
    Atmosphere.init({
      product: 'creative-collectives',
      division: 'creative',
      defaults: {
        appearance: 'dark', // The existing Creative site is dark by default.
        background: 'original',
        motion: 65,
        transition: 'fluid',
        performance: 'adaptive',
        glass: 0,
        blur: 0,
        sound: false,
        ambient: false,
        haptics: false
      },
      // All enabled groups have either SDK-native support or real host element bindings.
      features: {
        appearance: true, backgrounds: true, physics: true, motion: true,
        surfaces: true, accessibility: true, performance: true,
        audio: true, presets: true
      },
      onChange: applyHost
    });
    clearObstruction();
    window.addEventListener('resize', clearObstruction, { passive: true });
    if ('ResizeObserver' in window) {
      const banner = document.querySelector('.consent-banner');
      if (banner) new ResizeObserver(clearObstruction).observe(banner);
    }
    const banner = document.querySelector('.consent-banner');
    if (banner) new MutationObserver(clearObstruction).observe(banner, {
      attributes: true, attributeFilter: ['hidden', 'style', 'class']
    });
    // For pages that populate content lazily without replacing Atmosphere itself.
    document.addEventListener('creative:content-updated', () => {
      markHostFeatures();
      Atmosphere.refresh();
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, { once: true });
  else start();
})();
