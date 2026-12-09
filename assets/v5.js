(()=>{
  'use strict';
  const cfg=window.CC_SITE_CONFIG||{};
  const $=id=>document.getElementById(id);
  const msg=$('formMessage');
  const form=$('projectForm');
  const email=cfg.contactEmail||'ourcreativecollectives@gmail.com';
  const params=new URLSearchParams(location.search);
  const categories={branding:'Brand strategy & identity',websites:'Website / digital',marketing:'Marketing & performance',content:'Content & social',production:'Print & merchandise',consulting:'Creative consulting'};
  const select=(id,val)=>{const el=$(id);if(!el||!val)return;const o=[...el.options].find(x=>x.value===val||x.textContent===val);if(o)el.value=o.value};
  function applyBriefSelection({service='',packageName='',project='',timeline='',summary=''}={}){
    if(service)select('service',categories[service]||service);
    if(packageName){$('selectedPackageWrap').hidden=false;$('selectedPackage').value=packageName;}
    if(timeline){$('targetDate').dataset.requestedTimeline=timeline;}
    const brief=$('brief');
    const details=[project?`Related project direction: ${project}`:'',summary?`Service interests: ${summary}`:'',timeline?`Preferred timing: ${timeline}`:''].filter(Boolean).join('\n');
    if(details&&!brief.value.includes(details))brief.value=(brief.value?brief.value+'\n\n':'')+details;
  }
  applyBriefSelection({service:params.get('service')||'',project:params.get('project')||''});
  const priceCategoryToService={branding:'branding',websites:'websites',marketing:'marketing'};
  // Dynamic pricing buttons are recreated by the legacy V4 component; use delegation.
  document.addEventListener('click',event=>{
    const pack=event.target.closest('[data-package]');
    if(pack){
      const selected=pack.dataset.package||'';
      const group=pack.closest('#pricing');
      const active=group?.querySelector('[data-price-tab].active')?.dataset.priceTab||'branding';
      applyBriefSelection({service:priceCategoryToService[active],packageName:selected});
      track('select_package',{package_group:active,package_name:selected});
    }
    const project=event.target.closest('[data-project]');
    if(project){
      const link=$('modalCaseLink');if(link)link.href=`work/${encodeURIComponent(project.dataset.project)}/`;
      track('select_portfolio',{project_slug:project.dataset.project});
    }
  },true);
  // Keyboard-focus trap for the existing native-styled project modal.
  const modal=$('projectModal');
  document.addEventListener('keydown',event=>{
    if(event.key!=='Tab'||!modal?.classList.contains('open'))return;
    const all=[...modal.querySelectorAll('a[href],button:not([disabled]),[tabindex]:not([tabindex="-1"])')].filter(el=>el.getClientRects().length);
    if(!all.length)return;
    const first=all[0],last=all[all.length-1];
    if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus()}
    else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus()}
  });
  // Project builder: monthly amounts are quoted separately and must not be mixed with one-off fees.
  const quoteInputs=[...document.querySelectorAll('#quoteOptions input[type="checkbox"]')];
  function updateEstimate(){
    const chosen=quoteInputs.filter(x=>x.checked);
    const oneTime=chosen.filter(x=>!['marketing','content'].includes(x.value)).reduce((n,x)=>n+Number(x.dataset.usd||0),0);
    const monthly=chosen.filter(x=>['marketing','content'].includes(x.value)).reduce((n,x)=>n+Number(x.dataset.usd||0),0);
    const custom=chosen.some(x=>!Number(x.dataset.usd));
    const total=$('quoteTotal'),caveat=$('quoteCaveat');
    if(!chosen.length){total.textContent='Choose a service';caveat.textContent='Select what you need to begin a conversation.';return}
    let text=[oneTime?`$${oneTime.toLocaleString('en-US')} one-time`:null,monthly?`$${monthly.toLocaleString('en-US')}/month`:null].filter(Boolean).join(' + ');
    total.textContent=(text||'Custom quote')+(custom&&text?' + custom scope':'');
    caveat.textContent='Indicative base amounts only; scope, workload, and third-party fees can change the quote.';
  }
  quoteInputs.forEach(el=>el.addEventListener('change',updateEstimate));updateEstimate();
  $('quoteToBrief')?.addEventListener('click',()=>{
    const services=quoteInputs.filter(x=>x.checked).map(x=>categories[x.value]);
    applyBriefSelection({service:quoteInputs.find(x=>x.checked)?.value||'',timeline:$('quoteTimeline').value,summary:services.join(', ')||'General discovery'});
    track('use_project_builder',{selected_services:services.length});
  });
  // Live booking URL remains hidden until an actual scheduling page is configured.
  const booking=$('bookCallCta');
  if(booking){
    if(/^https:\/\//.test(cfg.discoveryCallUrl||'')){booking.href=cfg.discoveryCallUrl;booking.target='_blank';booking.rel='noopener noreferrer';booking.textContent='Book a discovery call ↗';}
    else{booking.href=`mailto:${encodeURIComponent(email)}?subject=${encodeURIComponent('Creative Collectives — Discovery call request')}`;booking.textContent='Request a discovery call by email ↗';}
    booking.addEventListener('click',()=>track('click_discovery_call',{}));
  }
  // Consent-based analytics: no GA4 request until the visitor explicitly accepts.
  const measurement=/^G-[A-Z0-9]{6,20}$/.test(cfg.analyticsMeasurementId||'')?cfg.analyticsMeasurementId:'';
  function getChoice(){try{return localStorage.getItem('cc-analytics-consent')}catch{return null}}
  function storeChoice(choice){try{localStorage.setItem('cc-analytics-consent',choice)}catch{}}
  let analyticsEnabled=false;
  function enableAnalytics(){
    if(!measurement||analyticsEnabled)return;
    analyticsEnabled=true;
    window.dataLayer=window.dataLayer||[];
    window.gtag=function(){window.dataLayer.push(arguments)};
    window.gtag('js',new Date());window.gtag('config',measurement,{send_page_view:true,anonymize_ip:true});
    const s=document.createElement('script');s.async=true;s.src=`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurement)}`;document.head.append(s);
  }
  function track(event,data){
    if(analyticsEnabled&&typeof window.gtag==='function')window.gtag('event',event,data||{});
    // Never send names, email addresses, brief text, budget free text, or other PII into analytics.
  }
  const banner=$('consentBanner');
  if(measurement&&getChoice()==='yes')enableAnalytics();
  else if(measurement&&!getChoice())banner.hidden=false;
  $('consentAllow')?.addEventListener('click',()=>{storeChoice('yes');banner.hidden=true;enableAnalytics()});
  $('consentDecline')?.addEventListener('click',()=>{storeChoice('no');banner.hidden=true});
  // Submit to the secure Worker only after both it and bot protection are configured.
  const configured=/^https:\/\//.test(cfg.apiBaseUrl||'')&&Boolean(cfg.turnstileSiteKey);
  const backendStatus=$('backendStatus');
  if(configured){backendStatus.textContent='Secure inquiry submissions are enabled. We will email you to continue the conversation.';}
  else{backendStatus.textContent='Online submissions are not connected yet. Use “Send by email instead” to contact Creative Collectives now.';}
  let token='';
  if(configured){
    const script=document.createElement('script');script.async=true;script.defer=true;
    script.src='https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
    script.addEventListener('load',()=>{
      if(window.turnstile)window.turnstile.render('#turnstileMount',{sitekey:cfg.turnstileSiteKey,callback:t=>{token=t},'expired-callback':()=>{token=''},'error-callback':()=>{token=''}});
    });document.head.append(script);
  }
  function draft(){
    const fd=new FormData(form);
    return ['Creative Collectives — Project inquiry',`Name: ${fd.get('fullName')||''}`,`Email: ${fd.get('email')||''}`,`Company: ${fd.get('company')||''}`,`Website: ${fd.get('website')||''}`,`Location / time zone: ${fd.get('region')||''}`,`Service: ${fd.get('service')||''}`,`Package: ${fd.get('selectedPackage')||''}`,`Budget: ${fd.get('budget')||''}`,`Target date: ${fd.get('targetDate')||''}`,`How they found us: ${fd.get('source')||''}`,'',String(fd.get('brief')||'')].join('\n');
  }
  $('emailDraft')?.addEventListener('click',()=>{
    if(!form.reportValidity())return;
    const subject='Creative Collectives — Project inquiry';
    const body=draft();
    window.location.href=`mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    msg.textContent='Your email application was requested. Please send the drafted message from your mail app.';
    track('click_email_fallback',{});
  });
  form?.addEventListener('submit',async event=>{
    event.preventDefault();if(!form.reportValidity())return;
    if(!configured){msg.textContent='Website submission is not connected yet. Use “Send by email instead.”';return;}
    if(!token){msg.textContent='Please complete the security check before submitting.';return;}
    const btn=$('submitInquiry');btn.disabled=true;btn.textContent='Sending…';msg.textContent='Submitting your inquiry securely…';
    const data=Object.fromEntries(new FormData(form));
    delete data.websiteFax;delete data.privacyConsent;
    data.honeypot=String($('websiteFax').value||'');
    data.turnstileToken=token;
    data.consent=true;
    data.page=location.pathname;
    data.campaign=new URLSearchParams(location.search).get('utm_campaign')||'';
    data.sourceMedium=new URLSearchParams(location.search).get('utm_source')||'';
    data.requestId=crypto.randomUUID?.()||String(Date.now());
    try{
      const response=await fetch(cfg.apiBaseUrl.replace(/\/$/,'')+'/api/inquiries',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data),signal:AbortSignal.timeout(18000)});
      const body=await response.json().catch(()=>({}));
      if(!response.ok||!body.ok)throw new Error(body.message||'The submission could not be completed.');
      msg.textContent='Inquiry received. Your reference number is '+body.id+'. We will follow up by email.';
      form.reset();$('selectedPackageWrap').hidden=true;token='';
      if(window.turnstile)window.turnstile.reset();
      track('generate_lead',{service_group:String(data.service||'').slice(0,40)});
    }catch(error){msg.textContent=`We could not confirm a submission: ${error.message||'Network error'}. Please use the email option instead.`;}
    finally{btn.disabled=false;btn.innerHTML='Send project inquiry <span aria-hidden="true">↗</span>'}
  });
  // Informational canonical metadata if the real production origin was provided.
  if(/^https:\/\//.test(cfg.siteUrl||'')){
    const canonical=document.createElement('link');canonical.rel='canonical';canonical.href=cfg.siteUrl.replace(/\/$/,'')+location.pathname;document.head.append(canonical);
    const og=document.querySelector('meta[property="og:image"]');if(og)og.content=cfg.siteUrl.replace(/\/$/,'')+'/assets/og-cover.webp';
  }
})();
