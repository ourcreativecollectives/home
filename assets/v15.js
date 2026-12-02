/* Interaction instrumentation. All analytics are off until explicit consent and a valid measurement ID. */
(()=>{'use strict';
const $=(s)=>document.querySelector(s);
const config=window.CC_SITE_CONFIG||{};
let eventsInSession=0;
const categoryAllowed=new Set(['portfolio','service','pricing','contact','navigation','content']);
function track(event,detail={}){
  // Never send names, emails, page contents, project briefs or raw URLs.
  const analyticsConsent=(()=>{try{return localStorage.getItem('cc_analytics_consent')==='on'}catch{return false}})();
  if(!analyticsConsent||typeof window.gtag!=='function'||!/^G-[A-Z0-9]+$/.test(config.analyticsMeasurementId||''))return false;
  if(eventsInSession>120)return false;
  const sanitized={};
  for(const [key,value] of Object.entries(detail))if(['category','label','method','value'].includes(key)&&typeof value==='string'&&value.length<72)sanitized[key]=value;
  if(sanitized.category&&!categoryAllowed.has(sanitized.category))delete sanitized.category;
  eventsInSession++;
  window.gtag('event',event,sanitized);
  return true;
}
window.ccTrackEvent=track;
const serviceEvidence=['work/tatayo/','work/ezam/','work/justsigned/','work/tatayo/','work/justsigned/','work/getsemane/'];
const serviceOutputs=[
  'Brand positioning · identity options · usage guidelines',
  'Site map · responsive page layouts · conversion review',
  'Campaign brief · messaging variants · measurement plan',
  'Content pillars · creative formats · reusable templates',
  'Print-ready artwork · packaging layouts · specifications',
  'Creative audit · direction study · actionable next steps'
];
function updateServiceExtras(){const selected=$('.service-button[aria-selected="true"]');if(!selected)return;
  const n=Number(selected.dataset.service);const a=$('#serviceEvidence'),d=$('#serviceOutputs span');
  if(a)a.href=serviceEvidence[n]||serviceEvidence[0];
  if(d)d.textContent=serviceOutputs[n]||serviceOutputs[0];
}
const serviceLink=$('#serviceLink');if(serviceLink){new MutationObserver(updateServiceExtras).observe(serviceLink,{attributes:true,attributeFilter:['href']});updateServiceExtras()}
const nameMap=['TATAYO','JustSigned','EZAM Tours'];
document.addEventListener('click',e=>{
  const feature=e.target.closest('.feature-thumb');if(feature)track('select_content',{category:'portfolio',label:nameMap[Number(feature.dataset.feature)]||'Project'});
  const s=e.target.closest('.service-button');if(s){track('select_content',{category:'service',label:s.textContent.trim().slice(0,60)});requestAnimationFrame(updateServiceExtras)}
  const price=e.target.closest('[data-price-tab]');if(price)track('view_item_list',{category:'pricing',label:price.dataset.priceTab});
  const currency=e.target.closest('[data-currency]');if(currency)track('select_content',{category:'pricing',label:currency.dataset.currency});
  const pkg=e.target.closest('.package-cta');if(pkg){track('select_item',{category:'pricing',label:pkg.dataset.package});}
  const caseLink=e.target.closest('#featuredLink');if(caseLink)track('select_content',{category:'portfolio',label:$('#featuredTitle')?.textContent||'Project'});
  const booking=e.target.closest('#callBooking');if(booking)track('begin_checkout',{category:'contact',method:'calendar'});
  const work=e.target.closest('.v15-service-evidence');if(work)track('select_content',{category:'service',method:'case_study'});
});
const form=$('#inquiryForm');form?.addEventListener('submit',()=>{track('form_start',{category:'contact',method:'project_inquiry'})},{capture:true});
const extras=$('#additionalDetails');if(extras){extras.addEventListener('toggle',()=>{if(extras.open)track('select_content',{category:'contact',label:'optional_details'})})}
document.querySelectorAll('.faqs details').forEach(d=>d.addEventListener('toggle',()=>{if(d.open)track('select_content',{category:'content',label:'faq_open'})}));
// Do not show an "online" success until the API returns a reference; manual fallback is a draft.
const emailFallback=$('#emailFallback');if(emailFallback)emailFallback.addEventListener('click',()=>track('contact',{category:'contact',method:'email_draft'}));
// Accessibility: viewport-aware non-blocking navigation; escape closes mobile menu even with focus on link.
const nav=$('#mobileNav'),menuButton=$('#mobileMenu');
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav&&!nav.hidden){nav.hidden=true;menuButton?.setAttribute('aria-expanded','false');menuButton?.focus()}});
// Track fragment navigation only from direct user activation; never collect the full URL.
document.querySelectorAll('.nav-links a,.mobile-nav a').forEach(a=>a.addEventListener('click',()=>track('select_content',{category:'navigation',label:a.textContent.trim().slice(0,55)})));
// Helpful no-JS fallback for the project inquiry is always visible as contact email in the left column.
})();
