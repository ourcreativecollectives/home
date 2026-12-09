/* V12 editorial hero: interactive, keyboard-accessible project spotlight; no external dependencies. */
(()=>{
  'use strict';
  const scene=document.getElementById('ccHeroScene');
  if(!scene)return;
  const source=document.getElementById('ccSpotlightImage');
  const title=document.getElementById('ccSpotlightTitle');
  const meta=document.getElementById('ccSpotlightMeta');
  const count=document.getElementById('ccSpotlightCount');
  const caseLink=document.getElementById('ccSpotlightLink');
  const mobileTitle=document.getElementById('ccMobileTitle');
  const mobileLink=document.getElementById('ccMobileLink');
  const projects={
    tatayo:{name:'TATAYO',meta:'Fatherhood / Lifestyle & community',image:'assets/tatayo-project.webp',url:'work/tatayo/',index:1},
    ezam:{name:'EZAM TOURS',meta:'Travel / Brand & digital',image:'assets/hero-screen-ezam.webp',url:'work/ezam/',index:2},
    justsigned:{name:'JUSTSIGNED',meta:'Personalization / Print & product',image:'assets/hero-screen-justsigned.webp',url:'work/justsigned/',index:3},
    dulce:{name:'DULCE & BANANA',meta:'Food / Digital & content',image:'assets/hero-screen-dulce.webp',url:'work/dulce/',index:4},
    getsemane:{name:'GETSEMANE',meta:'Lifestyle / Identity & direction',image:'assets/hero-screen-getsemane.webp',url:'work/getsemane/',index:5},
    golden:{name:'GOLDEN TEETH',meta:'Healthcare / Brand & strategy',image:'assets/hero-screen-golden.webp',url:'work/golden/',index:6}
  };
  const desktop=[...scene.querySelectorAll('.cc-float-card')];
  const mobile=[...document.querySelectorAll('.cc-v12-mobile-card')];
  function setProject(key){
    const p=projects[key];if(!p)return;
    // Existing hero image stays untouched; selected project artwork appears only inside the screen viewport.
    if(source){source.src=p.image;source.alt='';}
    scene.classList.toggle('is-project-selected',key!=='tatayo');
    scene.dataset.focus=key;
    title.textContent=p.name;
    meta.textContent=p.meta;
    count.textContent=String(p.index).padStart(2,'0')+' / 06';
    caseLink.href=p.url;
    mobileTitle.textContent=p.name;
    mobileLink.href=p.url;
    desktop.forEach(btn=>{const active=btn.dataset.project===key;btn.classList.toggle('is-current',active);btn.setAttribute('aria-pressed',String(active));});
    mobile.forEach(btn=>{const active=btn.dataset.spotlight===key;btn.classList.toggle('is-current',active);btn.setAttribute('aria-pressed',String(active));});
  }
  // Capture hero-card clicks before the V11 legacy modal handler, preserving modal behavior elsewhere on the website.
  scene.addEventListener('click',event=>{
    const button=event.target.closest('.cc-float-card[data-project]');
    if(!button||!scene.contains(button))return;
    event.preventDefault();event.stopPropagation();
    setProject(button.dataset.project);
  },true);
  mobile.forEach(btn=>btn.addEventListener('click',()=>setProject(btn.dataset.spotlight)));
  setProject('tatayo');
})();
