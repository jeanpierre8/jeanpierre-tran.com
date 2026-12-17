(()=>{
 const button=document.getElementById('language');
 const query=new URLSearchParams(location.search).get('lang');
 let stored='fr';try{stored=localStorage.getItem('portfolio-language')||'fr'}catch(e){}
 let language=query==='en'||query==='fr'?query:(stored==='en'?'en':'fr');
 function render(){
  document.documentElement.lang=language;
  try{localStorage.setItem('portfolio-language',language)}catch(e){}
  document.querySelectorAll('[data-fr][data-en]').forEach(el=>{el.innerHTML=el.dataset[language]});
  button.innerHTML=language==='fr'?'FR <span>/ EN</span>':'EN <span>/ FR</span>';
  button.setAttribute('aria-label',language==='fr'?'FR / EN — Switch to English':'EN / FR — Passer en français');
  document.querySelector('nav').setAttribute('aria-label',language==='fr'?'Navigation des pages':'Page navigation');
  document.querySelectorAll('a[data-journey]').forEach(a=>a.href=language==='en'?'index.html?lang=en#parcours':'index.html#parcours');
  document.querySelectorAll('a[data-projects]').forEach(a=>a.href=language==='en'?'index.html?lang=en#projets-personnels':'index.html#projets-personnels');
  document.querySelectorAll('a[data-home]').forEach(a=>a.href=language==='en'?'index.html?lang=en#top':'index.html#top');
  document.querySelectorAll('a[data-detail-link]').forEach(a=>{const path=a.getAttribute('href').split('?')[0];a.href=path+(language==='en'?'?lang=en':'')});
  document.querySelectorAll('a.academic-link').forEach(link=>{
   const title=link.closest('.academic-card, .project-grid')?.querySelector('h3, .project-card-top [data-fr]');
   if(title)link.setAttribute('aria-label',link.textContent.replace(/\s*↗$/,'')+' — '+title.textContent.trim());
  });
  document.title=language==='en'?document.body.dataset.titleEn:document.body.dataset.titleFr;
 }
 button.addEventListener('click',()=>{language=language==='fr'?'en':'fr';render();try{const url=new URL(location.href);url.searchParams.set('lang',language);history.replaceState(history.state,'',url)}catch(e){}});
 render();
})();
