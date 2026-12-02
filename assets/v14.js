(()=>{'use strict';
const q=(s)=>document.querySelector(s),qa=(s)=>[...document.querySelectorAll(s)];
// Accessible change announcement: not a 'live' view or a real-time client result.
const featured=q('#featuredTitle');if(featured){featured.setAttribute('aria-describedby','featuredAnnouncement')}
// Starting package is a *prefill*, never an order or a payment action.
const notice=q('#selectedPackageNotice'),label=q('#selectedPackageLabel');
function updateSelection(){if(!notice)return;const value=window.ccPackageName||'';notice.hidden=!value;label.textContent=value}
function queryPrefill(){const u=new URLSearchParams(location.search),pack=u.get('package');if(pack){window.ccPackageName=pack.slice(0,100);updateSelection()}}
queryPrefill();
document.addEventListener('click',e=>{const link=e.target.closest('.package-cta');if(link){window.ccPackageName=link.dataset.package;updateSelection();const fields=q('#inquiryForm');fields?.querySelector('textarea')?.focus({preventScroll:true})}});
q('#clearPackage')?.addEventListener('click',()=>{window.ccPackageName='';updateSelection();});
// Only link to an actual configured scheduling page; no invented appointment slots.
const cfg=window.CC_SITE_CONFIG||{},booking=q('#callBooking');if(cfg.discoveryCallUrl){try{const url=new URL(cfg.discoveryCallUrl);if(url.protocol==='https:'){booking.href=url.toString();booking.hidden=false}}catch{}}
// Analytics is opt-in. The site does not send GA data if the visitor declined, or the ID is absent.
const settings=q('#privacySettings'),dialog=q('#privacyDialog'),allow=q('#allowAnalytics'),deny=q('#denyAnalytics'),close=q('#closePrivacy');
let consent='off';try{consent=localStorage.getItem('cc_analytics_consent')||'off'}catch{}
function loadAnalytics(){if(!/^G-[A-Z0-9]+$/.test(cfg.analyticsMeasurementId||'')||q('script[data-cc-analytics]'))return;window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};const js=document.createElement('script');js.async=true;js.dataset.ccAnalytics='1';js.src='https://www.googletagmanager.com/gtag/js?id='+encodeURIComponent(cfg.analyticsMeasurementId);document.head.appendChild(js);window.gtag('js',new Date());window.gtag('config',cfg.analyticsMeasurementId,{anonymize_ip:true});}
if(consent==='on')loadAnalytics();
settings?.addEventListener('click',()=>dialog.showModal());close?.addEventListener('click',()=>dialog.close());
function updateConsent(value){consent=value;try{localStorage.setItem('cc_analytics_consent',value)}catch{};if(value==='on'){window['ga-disable-'+cfg.analyticsMeasurementId]=false;loadAnalytics()}else if(window.gtag){window['ga-disable-'+cfg.analyticsMeasurementId]=true}dialog.close()}
allow?.addEventListener('click',()=>updateConsent('on'));deny?.addEventListener('click',()=>updateConsent('off'));
// Command menu arrow navigation and Home/End, standard keyboard patterns.
const command=q('#commandDialog'),results=q('#commandResults');document.addEventListener('keydown',e=>{if(e.key==='Escape'&&command?.open){e.preventDefault();command.close()}});
q('#commandInput')?.addEventListener('keydown',e=>{if(!['ArrowDown','ArrowUp','Home','End'].includes(e.key))return;const links=[...results.querySelectorAll('a')];if(!links.length)return;e.preventDefault();const idx=e.key==='End'?links.length-1:0;links[idx].focus();});
results?.addEventListener('keydown',e=>{const links=[...results.querySelectorAll('a')];const current=links.indexOf(document.activeElement);if(current<0)return;if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();links[(current+(e.key==='ArrowDown'?1:-1)+links.length)%links.length].focus()}});
// Reveal opt-in booking and honest email fallback, never pretend a draft equals submission.
const form=q('#inquiryForm');form?.addEventListener('submit',()=>{q('#formSuccess').hidden=true},{capture:true});
// Keep selected project image readable on screen readers; live region is a short text label, not the whole section.
qa('.feature-thumb').forEach(btn=>btn.setAttribute('aria-label','Preview project '+btn.textContent.trim()));
// Roving arrow-key selection for the hero thumbnail controls.
qa('.feature-thumb').forEach((btn,i,a)=>btn.addEventListener('keydown',e=>{if(!['ArrowRight','ArrowLeft','Home','End'].includes(e.key))return;e.preventDefault();let next=e.key==='Home'?0:e.key==='End'?a.length-1:(i+(e.key==='ArrowRight'?1:-1)+a.length)%a.length;a[next].focus();a[next].click()}));
// Metadata: only create a canonical/absolute OG when the verified origin is configured.
if(cfg.siteUrl){try{const origin=new URL(cfg.siteUrl);if(origin.protocol==='https:'){const canonical=new URL(location.pathname,origin).toString();let meta=document.querySelector('link[rel="canonical"]');if(!meta){meta=document.createElement('link');meta.rel='canonical';document.head.appendChild(meta)}meta.href=canonical;for(const [key,value] of [['og:url',canonical],['og:image',new URL('assets/og-cover.webp',origin).toString()]]){let el=document.querySelector('meta[property="'+key+'"]');if(!el){el=document.createElement('meta');el.setAttribute('property',key);document.head.appendChild(el)}el.content=value}}}catch{}}
})();
