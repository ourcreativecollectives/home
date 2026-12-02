/* Public configuration only. Never put API keys, Resend secrets or Turnstile secrets here. */
window.CC_SITE_CONFIG = Object.freeze({
  apiBaseUrl: '',          // e.g. https://creative-collectives-inquiries.YOUR-SUBDOMAIN.workers.dev
  turnstileSiteKey: '',    // public Cloudflare Turnstile site key
  discoveryCallUrl: '',   // verified scheduling page, optional
  analyticsMeasurementId: '', // GA4 G-XXXXXXXXXX, optional, loaded only with consent
  contactEmail: 'ourcreativecollectives@gmail.com',
  siteUrl: ''              // your actual canonical production origin
});
