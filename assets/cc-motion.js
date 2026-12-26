/* Creative Collectives — lightweight, accessible scroll motion (V15.1) */
(()=>{'use strict';
  const doc=document.documentElement;
  const reduce=window.matchMedia('(prefers-reduced-motion: reduce)');
  const fine=window.matchMedia('(min-width: 800px) and (pointer: fine)');
  const content=document.querySelector('main');
  if(!content)return;
  const isHome=!!document.querySelector('.v15-hero');
  let progress=document.querySelector('#scrollProgress');
  if(!progress){
    progress=document.createElement('div');
    progress.className='cc-scroll-progress';
    progress.setAttribute('aria-hidden','true');
    document.body.prepend(progress);
  }
  // Select visible editorial elements; leave controls, dialogs, and navigation untouched.
  const targets=isHome
    ? [
        ...content.querySelectorAll(
          '.hero-label, .hero h1, .hero-desc, .hero-cta, .deck-header, '+
          '.hero-deck .showcase, .feature-rail, '+
          'main section:not(.hero) .section-intro, main section:not(.hero) .title-pair, '+
          '.why-card, .approach-step, .pricing-card, .price-card, .insight-card, '+
          '.service-demo, .faq-section details, .contact-grid > div:first-child, .insights-teaser, '+
          '.contact-section .contact-form, .contact-section form, .footer-top'
        )
      ]
    : [...content.querySelectorAll('main > section, main > article, .v15-case-evidence, .case-image, .work-card, .project-card, .insight-card, .v15-case-evidence > *, .work-card img')];
  const unique=[...new Set(targets)].filter(el=>!el.closest('dialog')&&!el.hasAttribute('hidden'));
  let observer=null;
  let raf=0;
  let motionEnabled=false;
  const visible=()=>window.innerHeight||document.documentElement.clientHeight;
  function enter(el){el.classList.add('cc-in-view');observer?.unobserve(el)}
  function activate(){
    observer?.disconnect();observer=null;
    if(reduce.matches){
      doc.classList.remove('cc-motion-ready');
      unique.forEach(el=>el.classList.add('cc-in-view'));
      motionEnabled=false;update();return;
    }
    const scrollTop=window.scrollY;
    unique.forEach((el,i)=>{
      el.setAttribute('data-cc-reveal', el.matches('.section-intro,.title-pair,.hero h1,.insights-teaser h2') ? 'headline' : el.matches('.why-card,.approach-step,.pricing-card,.price-card,.insight-card,.feature-rail,.faq-section details,.work-card,.project-card,.v15-case-evidence > *') ? 'card' : el.matches('section,article,.showcase,.feature-rail,.service-demo,.contact-form,form') ? 'subtle' : 'default');
      el.style.setProperty('--cc-delay',((i%3)*70)+'ms');
      const bounds=el.getBoundingClientRect();
      if(bounds.top<visible()*.89 && bounds.bottom>0 || bounds.top<0 && bounds.bottom>0){
        el.classList.add('cc-in-view');
      } else if(scrollTop<25 && bounds.top>visible()) {
        el.classList.remove('cc-in-view');
      }
    });
    if('IntersectionObserver' in window){
      observer=new IntersectionObserver(entries=>{
        for(const e of entries)if(e.isIntersecting)enter(e.target)
      },{rootMargin:'0px 0px -5% 0px',threshold:0.04});
      unique.filter(el=>!el.classList.contains('cc-in-view')).forEach(el=>observer.observe(el));
    }else unique.forEach(el=>el.classList.add('cc-in-view'));
    motionEnabled=true;
    doc.classList.add('cc-motion-ready');
    update();
  }
  function update(){
    raf=0;
    const total=Math.max(1,document.documentElement.scrollHeight-window.innerHeight);
    progress.style.width=Math.min(100,Math.max(0,window.scrollY/total*100)).toFixed(2)+'%';
    // A small bounded star drift creates depth as visitors scroll; no constant frame loop.
    doc.style.setProperty('--cc-star-scroll', (!reduce.matches && fine.matches) ? (Math.sin(window.scrollY / 760) * 13).toFixed(1)+'px' : '0px');
    if(motionEnabled&&fine.matches&&isHome){
      const hero=document.querySelector('.v15-hero');
      if(hero){
        const b=hero.getBoundingClientRect();
        if(b.bottom>0&&b.top<visible()){
          const offset=Math.max(-24,Math.min(24,(-b.top)*.06));
          hero.style.setProperty('--cc-hero-shift',Math.round(offset)+'px');
        }
      }
    }
  }
  function queue(){if(!raf)raf=requestAnimationFrame(update)}
  window.addEventListener('scroll',queue,{passive:true});
  window.addEventListener('resize',queue,{passive:true});
  if(reduce.addEventListener)reduce.addEventListener('change',activate);
  else if(reduce.addListener)reduce.addListener(activate);
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',activate,{once:true});
  else activate();
})();
