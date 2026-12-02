/* Creative Collectives V6 — progressive visual interactions, no tracking or network calls. */
(()=>{
  'use strict';
  const root=document.getElementById('creativeStudio');
  const panel=document.getElementById('v6ServicePanel');
  const art=document.getElementById('v6ServiceArt');
  const $=id=>document.getElementById(id);
  if(!root||!panel||!art)return;
  const image=(name,alt)=>{
    const source=window.CC_V6_PREVIEW_IMAGES?.[name] || `assets/${name}-project.webp`;
    return `<img src="${source}" alt="${alt}" loading="lazy" decoding="async">`;
  };
  const copy={
    branding:{number:'01 / 06',super:'MAKE IT RECOGNIZABLE',title:'A brand that feels like <em>you.</em>',description:'Positioning, naming, identity systems and practical brand guidelines that turn a point of view into a recognizable world.',chips:['Positioning','Identity systems','Brand guidelines'],url:'services/branding/',button:'Explore brand identity',label:'IDENTITY / TYPOGRAPHY / DIRECTION',class:'v6-brand-art',scene:`<div class="v7-brand-board"><div class="v7-brand-mark">Aa<span>®</span></div><div class="v7-brand-meta"><small>IDENTITY SYSTEM / 01</small><b>FROM IDEA<br>TO EXPRESSION.</b><small>TYPE / PALETTE / VOICE</small></div><div class="v7-brand-swatches"><i></i><i></i><i></i><i></i></div></div>`},
    websites:{number:'02 / 06',super:'MAKE EVERY PIXEL COUNT',title:'Digital, but <em>human.</em>',description:'Responsive websites, landing pages, commerce experiences and intuitive interfaces that feel consistent with the brand.',chips:['UX & UI','Web experiences','Commerce'],url:'services/websites/',button:'Explore digital services',label:'SCREENS / SYSTEMS / EXPERIENCES',class:'v6-web-art',scene:`<div class="v6-web-frame">${image('ezam','EZAM Tours digital experience concept')}</div><div class="v6-web-mobile">${image('ezam','EZAM mobile concept detail')}</div>`},
    marketing:{number:'03 / 06',super:'THE IDEA MEETS THE AUDIENCE',title:'Creative that has <em>direction.</em>',description:'Thoughtful campaigns, paid media direction, measurement planning and iteration—grounded in the business problem, never vanity metrics.',chips:['Campaigns','Media strategy','Measurement'],url:'services/marketing/',button:'Explore growth services',label:'ILLUSTRATIVE CAMPAIGN VISUAL / NOT CLIENT DATA',class:'v6-growth-art',scene:`<div class="v7-campaign" aria-label="Illustrative campaign planning framework, not client performance data"><div class="v7-campaign-card"><small>CAMPAIGN DIRECTION / NOT PERFORMANCE DATA</small><strong>ONE IDEA. MANY TOUCHPOINTS.</strong><div class="v7-route">BRIEF ↗ CREATIVE ↗ LAUNCH</div></div><div class="v7-campaign-card"><small>01 / CREATIVE</small><strong>Make it memorable.</strong></div><div class="v7-campaign-card"><small>02 / STRATEGY</small><strong>Make it measurable.</strong></div></div>`},
    content:{number:'04 / 06',super:'MAKE IT WORTH STOPPING FOR',title:'Stories people want to <em>see.</em>',description:'Social creative, editorial planning, campaign art direction and adaptable content systems with a recognizable point of view.',chips:['Social content','Creative assets','Art direction'],url:'services/content/',button:'Explore content services',label:'CAMPAIGN WORLDS / ART DIRECTION',class:'v6-social-art',scene:`<div class="v6-social-grid"><figure>${image('justsigned','JustSigned print and gifting creative')}<small>STORY</small></figure><figure>${image('dulce','Dulce and Banana brand content')}<small>CAMPAIGN</small></figure><figure>${image('tatayo','TATAYO fatherhood lifestyle visuals')}<small>WORLD</small></figure></div>`},
    production:{number:'05 / 06',super:'MAKE IT TANGIBLE',title:'Made to be <em>held.</em>',description:'Packaging, branded merchandise and production-ready collateral designed as part of the complete customer experience.',chips:['Packaging','Print design','Merchandise'],url:'services/production/',button:'Explore production services',label:'PHYSICAL TOUCHPOINTS / BRAND APPLICATIONS',class:'v6-print-art',scene:`${image('justsigned','JustSigned tote and custom gift mockup').replace('<img ','<img class="v6-print-hero" ')}<div class="v6-print-sticker">MADE<br>PERSONAL.</div>`},
    consulting:{number:'06 / 06',super:'BETTER QUESTIONS. BETTER IDEAS.',title:'Find your next <em>move.</em>',description:'Creative audits, launch direction, positioning workshops and clear strategic thinking before the design begins.',chips:['Creative audits','Launch planning','Advisory'],url:'services/consulting/',button:'Explore creative consulting',label:'DISCOVERY / DIRECTION / DECISIONS',class:'v6-direction-art',scene:`<div class="v7-direction"><small>CREATIVE THINKING / 06</small><b>WHAT <em>IF</em><br>WE DID<br>MORE?</b><span>A fresh perspective changes the brief. ↗</span></div>`}
  };
  const buttons=[...root.querySelectorAll('.v6-service-tab')];
  function activate(key,{focus=false}={}){
    const item=copy[key];if(!item)return;
    buttons.forEach(b=>{const active=b.dataset.v6Service===key;b.classList.toggle('is-active',active);b.setAttribute('aria-selected',String(active));b.tabIndex=active?0:-1;if(active&&focus)b.focus()});
    const chosen=buttons.find(b=>b.dataset.v6Service===key);panel.setAttribute('aria-labelledby',chosen.id);
    art.className='v6-detail-art '+item.class;
    $('v6ServiceNumber').textContent=item.number;
    $('v6ArtLabel').textContent=item.label;
    const center=$('v6ArtCenter');center.innerHTML=item.scene;center.style.animation='none';void center.offsetWidth;center.style.animation='';
    $('v6ServiceSuper').textContent=item.super;
    $('v6ServiceTitle').innerHTML=item.title;
    $('v6ServiceDescription').textContent=item.description;
    $('v6ServiceChips').replaceChildren(...item.chips.map(label=>{const span=document.createElement('span');span.textContent=label;return span}));
    $('v6ServiceLink').href=item.url;
    $('v6ServiceLink').innerHTML=`${item.button} <span aria-hidden="true">↗</span>`;
  }
  buttons.forEach((button,index)=>{
    button.addEventListener('click',()=>activate(button.dataset.v6Service));
    button.addEventListener('keydown',e=>{
      if(!['ArrowRight','ArrowDown','ArrowLeft','ArrowUp','Home','End'].includes(e.key))return;
      e.preventDefault();
      const next=e.key==='Home'?0:e.key==='End'?buttons.length-1:(index+((e.key==='ArrowRight'||e.key==='ArrowDown')?1:-1)+buttons.length)%buttons.length;
      activate(buttons[next].dataset.v6Service,{focus:true});
    });
  });
  const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(!reduce&&window.matchMedia('(hover:hover) and (pointer:fine)').matches){
    art.addEventListener('pointermove',e=>{const r=art.getBoundingClientRect();art.style.setProperty('--v6-mx',((e.clientX-r.left)/r.width*100).toFixed(1)+'%');art.style.setProperty('--v6-my',((e.clientY-r.top)/r.height*100).toFixed(1)+'%')},{passive:true});
    art.addEventListener('pointerleave',()=>{art.style.removeProperty('--v6-mx');art.style.removeProperty('--v6-my')},{passive:true});
  }
  // Mobile CTA appears only after the hero, and never overlaps the inquiry form.
  const sticky=$('v6MobileProjectCta'),hero=$('home'),contact=$('contact');
  if(sticky&&hero&&contact&&'IntersectionObserver' in window){
    let heroVisible=true,contactVisible=false;
    const refresh=()=>sticky.classList.toggle('is-visible',!heroVisible&&!contactVisible);
    new IntersectionObserver(([entry])=>{heroVisible=entry.isIntersecting;refresh()},{threshold:.05}).observe(hero);
    new IntersectionObserver(([entry])=>{contactVisible=entry.isIntersecting;refresh()},{threshold:0}).observe(contact);
  }
})();
