/**
 * Universal Collectives Floating Access — reusable across affiliated websites.
 * Official brand source: https://github.com/ourcollectives/home/tree/main/brand
 * Usage: <script defer src="./assets/collectives-floating-access.js"></script>
 * Optional script data-label and data-logo. Defaults: parent ecosystem label,
 * bundled official animated master mark, and verified Collectives master URL.
 * If a host has its own fixed bottom-right action, override --cfa-bottom on the host.
 */
(() => {
  'use strict';
  const script = document.currentScript;
  if (!script || !('customElements' in window)) return;

  const HOME = 'https://ourcollectives.github.io/home/';
  const DEFAULT_LOGO = new URL('Collectives-2026-Animated-Mark.svg', script.src).href;
  const logo = script.dataset.logo || DEFAULT_LOGO;
  const label = !script.dataset.label || script.dataset.label === 'Discover Our Creatives'
    ? 'Discover Our Collectives' : script.dataset.label;

  const ELEMENT_NAME = 'collectives-floating-access';
  if (!customElements.get(ELEMENT_NAME)) {
    class CollectivesFloatingAccess extends HTMLElement {
      connectedCallback() {
        if (this.shadowRoot) return;
        const root = this.attachShadow({ mode: 'open' });
        root.innerHTML = `
          <style>
            :host {
              --cfa-right: 24px;
              --cfa-bottom: 24px;
              --cfa-clearance: 0px;
              display: block;
              width: 48px;
              height: 48px;
              position: fixed;
              right: calc(var(--cfa-right) + env(safe-area-inset-right, 0px));
              bottom: calc(var(--cfa-bottom) + var(--cfa-clearance) + env(safe-area-inset-bottom, 0px));
              z-index: 850;
              isolation: isolate;
              font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
              color-scheme: dark;
              animation: cfa-appear 460ms cubic-bezier(.2,.7,.2,1) both;
            }
            *, *::before, *::after { box-sizing: border-box; }
            .button {
              position: absolute;
              right: 0;
              bottom: 0;
              display: flex;
              align-items: center;
              justify-content: flex-start;
              gap: 4px;
              height: 48px;
              width: 48px;
              max-width: calc(100vw - 32px);
              overflow: hidden;
              padding: 5px;
              border-radius: 999px;
              border: 1px solid rgba(224, 212, 255, .25);
              background: rgba(33, 24, 53, .90);
              color: #fbf9ff;
              white-space: nowrap;
              text-decoration: none;
              box-shadow: 0 6px 19px rgba(13, 8, 29, .20);
              -webkit-backdrop-filter: blur(14px) saturate(125%);
              backdrop-filter: blur(14px) saturate(125%);
              transition:
                width 340ms cubic-bezier(.22,1,.36,1),
                border-color 200ms ease,
                box-shadow 220ms ease,
                transform 220ms ease;
            }
            .mark {
              width: 36px;
              height: 36px;
              flex: 0 0 36px;
              display: grid;
              place-items: center;
            }
            .mark img {
              display: block;
              width: 36px;
              height: 36px;
              object-fit: contain;
              border: 0;
            }
            .text {
              display: block;
              flex: 0 0 auto;
              padding: 0 7px 0 5px;
              font-size: 12px;
              line-height: 1.1;
              font-weight: 600;
              letter-spacing: .004em;
              opacity: 0;
              transform: translateX(6px);
              transition: opacity 160ms ease, transform 260ms ease;
            }
            @media (hover: hover) and (pointer: fine) {
              .button:hover {
                width: var(--cfa-expanded-width, 218px);
                transform: translateY(-2px);
                border-color: rgba(223, 208, 255, .55);
                box-shadow: 0 9px 28px rgba(13, 8, 29, .24);
              }
              .button:hover .text {
                opacity: 1;
                transform: translateX(0);
                transition-delay: 90ms;
              }
            }
            .button:focus-visible {
              width: var(--cfa-expanded-width, 218px);
              outline: 2px solid #c7adff;
              outline-offset: 4px;
              border-color: rgba(223, 208, 255, .65);
            }
            .button:focus-visible .text { opacity: 1; transform: translateX(0); }
            @media (max-width: 640px) {
              :host { --cfa-right: 16px; --cfa-bottom: 16px; }
            }
            @media (prefers-reduced-motion: reduce) {
              :host { animation: none !important; }
              .button, .text { transition: none !important; }
            }
            @keyframes cfa-appear {
              from { opacity: 0; filter: blur(6px); transform: translateY(6px); }
              to { opacity: 1; filter: blur(0); transform: translateY(0); }
            }
          </style>
          <a class="button" rel="noopener" href="${HOME}">
            <span class="mark"><img width="36" height="36" alt="" decoding="async"></span>
            <span class="text" aria-hidden="true"></span>
          </a>`;
        const link = root.querySelector('a');
        link.setAttribute('aria-label', `${label} — visit The Collectives`);
        root.querySelector('.text').textContent = label;
        root.querySelector('img').src = logo;
        // Measure actual rendered label width so expansion ends immediately after its text.
        // The link has overflow hidden while collapsed; scrollWidth sees full intrinsic content.
        const button = root.querySelector('.button');
        const setExpandedWidth = () => {
          const contentWidth = Math.ceil(button.scrollWidth + 2);
          this.style.setProperty('--cfa-expanded-width', `${Math.max(48, contentWidth)}px`);
        };
        requestAnimationFrame(setExpandedWidth);
        if (document.fonts?.ready) document.fonts.ready.then(setExpandedWidth);
        this.watchObstructions();
      }
      disconnectedCallback() {
        this._resizeObserver?.disconnect();
        this._consentObserver?.disconnect();
        window.removeEventListener('resize', this._updateClearance);
        if (this._frame) cancelAnimationFrame(this._frame);
      }
      watchObstructions() {
        const banner = document.querySelector('.consent-banner');
        const update = () => {
          if (this._frame) return;
          this._frame = requestAnimationFrame(() => {
            this._frame = 0;
            const rect = banner && !banner.hidden ? banner.getBoundingClientRect() : null;
            const mobile = matchMedia('(max-width: 640px)').matches;
            const base = mobile ? 16 : 24;
            const horizontalOverlap = rect && rect.width > 0 &&
              rect.right > innerWidth - base - 48 && rect.left < innerWidth - base;
            const verticalOverlap = rect && rect.height > 0 &&
              rect.bottom > innerHeight - base - 48;
            const clearance = horizontalOverlap && verticalOverlap
              ? Math.max(0, Math.ceil(innerHeight - rect.top + 12 - base)) : 0;
            this.style.setProperty('--cfa-clearance', `${clearance}px`);
          });
        };
        this._updateClearance = update;
        update();
        window.addEventListener('resize', update, { passive: true });
        if (banner) {
          this._consentObserver = new MutationObserver(update);
          this._consentObserver.observe(banner, {
            attributes: true, attributeFilter: ['hidden', 'style', 'class']
          });
          if ('ResizeObserver' in window) {
            this._resizeObserver = new ResizeObserver(update);
            this._resizeObserver.observe(banner);
          }
        }
      }
    }
    customElements.define(ELEMENT_NAME, CollectivesFloatingAccess);
  }

  function mount() {
    if (!document.body || document.querySelector(ELEMENT_NAME)) return;
    document.body.appendChild(document.createElement(ELEMENT_NAME));
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mount, { once: true });
  } else {
    mount();
  }
})();
