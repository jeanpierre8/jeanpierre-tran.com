(()=>{const e=document.getElementById("language");if(!e)return;const t=e.querySelectorAll("button[data-lang]"),a=document.body.classList.contains("detail-page"),i=document.querySelector("nav"),n=document.querySelectorAll("a[data-page], a[data-home], a[data-journey], a[data-projects], a[data-detail-link]");let s="fr";try{"en"===localStorage.getItem("portfolio-language")&&(s="en")}catch{}function r(){const e=new URLSearchParams(location.search).get("lang");return"en"===e||"fr"===e?e:s}function o(s,r=!1){const o="en"===s;document.documentElement.lang=s;try{localStorage.setItem("portfolio-language",s)}catch{}document.querySelectorAll("[data-fr][data-en]").forEach(e=>{e.innerHTML=e.dataset[s]}),a&&(document.title=o?document.body.dataset.titleEn:document.body.dataset.titleFr),e.setAttribute("aria-label",o?"Language":"Langue");for(const e of t)e.setAttribute("aria-pressed",String(e.dataset.lang===s));i.setAttribute("aria-label",a?o?"Page navigation":"Navigation des pages":o?"Main navigation":"Navigation principale");for(const e of n){const t=e.getAttribute("href").split(/[?#]/)[0],a=new URLSearchParams(e.search);a.set("lang",s),e.href=t+"?"+a+e.hash}document.dispatchEvent(new CustomEvent("portfolio:languagechange",{detail:{interactive:r}}))}function l(){const e=r();e!==document.documentElement.lang&&o(e)}for(const e of t)e.addEventListener("click",()=>{const t=e.dataset.lang;if(t===document.documentElement.lang)return;const a=new URL(location.href);a.searchParams.set("lang",t);try{history.replaceState(history.state,"",a)}catch{}o(t,!0)});window.addEventListener("popstate",l),window.addEventListener("pageshow",l),o(r())})(),(()=>{const e=document.querySelectorAll("a.academic-link");function t(){e.forEach(e=>{const t=e.closest(".academic-card, .project-grid")?.querySelector("h3, .project-card-top [data-fr]");t&&e.setAttribute("aria-label",e.textContent.replace(/\s*↗$/,"")+" — "+t.textContent.trim())})}e.length&&(document.addEventListener("portfolio:languagechange",t),t())})(),(()=>{const e=document.querySelector(".mi-demo-shell");if(!e)return;const t=document.getElementById("mi-search"),a=document.getElementById("mi-drive"),i=document.getElementById("mi-count"),n=document.getElementById("mi-results"),s=document.getElementById("mi-detail"),r=document.getElementById("mi-scan"),o=document.getElementById("mi-export"),l=document.getElementById("mi-notice"),d=[...e.querySelectorAll(".mi-nav-btn[data-view]")];if(![t,a,i,n,s,r,o,l].every(Boolean)||!d.length)return;const c=[{id:"sunrise",name:"horizon-matin.jpg",type:"image",drive:"archive",tags:{fr:["Voyage","Paysage"],en:["Travel","Landscape"]},quality:"—",size:"4,2 Mo",date:"2025-05-17",favorite:!0},{id:"portrait",name:"atelier-portrait.png",type:"image",drive:"studio",tags:{fr:["Portrait"],en:["Portrait"]},quality:"—",size:"2,8 Mo",date:"2025-06-09",favorite:!1},{id:"coast",name:"littoral-ete.mp4",type:"video",drive:"archive",tags:{fr:["Voyage"],en:["Travel"]},quality:"1080p",size:"128 Mo",date:"2025-06-15",favorite:!1},{id:"note",name:"carnet-idees.pdf",type:"pdf",drive:"studio",tags:{fr:["Projet"],en:["Project"]},quality:"—",size:"1,4 Mo",date:"2025-06-21",favorite:!0},{id:"forest",name:"ambiance-foret.mp3",type:"music",drive:"archive",tags:{fr:["Nature"],en:["Nature"]},quality:"—",size:"8,6 Mo",date:"2025-07-02",favorite:!1},{id:"clouds",name:"nuages-douceur.jpg",type:"image",drive:"studio",tags:{fr:["Paysage"],en:["Landscape"]},quality:"—",size:"3,1 Mo",date:"2025-07-18",favorite:!1},{id:"series1",name:"exploration-01.mp4",type:"video",drive:"studio",series:"Exploration · S01E01",tags:{fr:["Création"],en:["Creative"]},quality:"1080p",size:"246 Mo",date:"2025-08-01",favorite:!1},{id:"series2",name:"exploration-02.mp4",type:"video",drive:"studio",series:"Exploration · S01E02",tags:{fr:["Création"],en:["Creative"]},quality:"1080p",size:"231 Mo",date:"2025-08-02",favorite:!1},{id:"journey",name:"itineraire-voyage.pdf",type:"pdf",drive:"archive",tags:{fr:["Voyage","Notes"],en:["Travel","Notes"]},quality:"—",size:"860 Ko",date:"2025-08-10",favorite:!1},{id:"summary",name:"inventaire-exemple.txt",type:"other",drive:"archive",tags:{fr:["Notes"],en:["Notes"]},quality:"—",size:"12 Ko",date:"2025-08-18",favorite:!1}],p={fr:{search:"Rechercher…",all:"Tous les disques",drives:{archive:"Archives",studio:"Studio"},types:{image:"Image",video:"Vidéo",pdf:"PDF",music:"Musique",other:"Autre"},columns:["Fichier","Type","Série / Ép.","Disque","Tags","Qualité","Taille","Date"],one:"fichier",many:"fichiers",empty:"Aucun fichier fictif ne correspond à cette sélection.",clear:"Effacer les filtres",promptTitle:"Sélectionnez un fichier",prompt:"Choisissez une ligne pour voir sa fiche.",close:"Fermer la fiche",details:"Infos",tags:"Tags personnels",note:"Note personnelle",notePlaceholder:"Écrivez une note fictive…",addFavorite:"☆ Ajouter aux favoris",removeFavorite:"★ Retirer des favoris",simulated:"Données fictives · Démonstration",scanned:"Simulation : aucun disque n’est analysé.",exported:"Simulation : aucun fichier n’est exporté.",path:"Chemin fictif",countLabel:"éléments"},en:{search:"Search…",all:"All drives",drives:{archive:"Archive",studio:"Studio"},types:{image:"Image",video:"Video",pdf:"PDF",music:"Music",other:"Other"},columns:["File","Type","Series / Ep.","Drive","Tags","Quality","Size","Date"],one:"file",many:"files",empty:"No sample files match this selection.",clear:"Clear filters",promptTitle:"Select a file",prompt:"Choose a row to see its details.",close:"Close details",details:"Info",tags:"Personal tags",note:"Personal note",notePlaceholder:"Write a sample note…",addFavorite:"☆ Add to favorites",removeFavorite:"★ Remove from favorites",simulated:"Fictional data · Demonstration",scanned:"Simulation: no drive is scanned.",exported:"Simulation: no file is exported.",path:"Sample path",countLabel:"items"}},u={sunrise:{fr:{tags:["Horizon","Matin"]},en:{tags:["Horizon","Morning"]}},portrait:{fr:{tags:["Atelier","Portrait"]},en:{tags:["Studio","Portrait"]}},coast:{fr:{tags:["Littoral","Été"]},en:{tags:["Coast","Summer"]}},forest:{fr:{tags:["Ambiance","Forêt"]},en:{tags:["Ambience","Forest"]}},clouds:{fr:{tags:["Nuages","Douceur"]},en:{tags:["Clouds","Softness"]}},series1:{fr:{tags:["Exploration","01"]},en:{tags:["Exploration","01"]}},series2:{fr:{tags:["Exploration","02"]},en:{tags:["Exploration","02"]}},note:{fr:{title:"Carnet d’idées pour un projet créatif",summary:"Ce document fictif rassemble des idées pour organiser un projet créatif et ses prochaines étapes.",tags:["Projet","Créativité","Organisation"]},en:{title:"Ideas for a creative project",summary:"This fictional document gathers ideas for a creative project and its next steps.",tags:["Project","Creativity","Organisation"]}},journey:{fr:{title:"Itinéraire de voyage",summary:"Ce document fictif présente un itinéraire de voyage et les étapes à préparer.",tags:["Voyage","Itinéraire","Préparation"]},en:{title:"Travel itinerary",summary:"This fictional document presents a travel itinerary and the steps to prepare.",tags:["Travel","Itinerary","Preparation"]}},summary:{fr:{tags:["Inventaire","Exemple"]},en:{tags:["Inventory","Example"]}}},m={fr:{labelPdf:"IA · EXEMPLE PDF",labelFilename:{other:"IA · EXEMPLE TXT",image:"IA · EXEMPLE IMAGE",video:"IA · EXEMPLE VIDÉO",music:"IA · EXEMPLE MUSIQUE"},hint:"Animation prédéfinie : aucune IA n’est exécutée et aucun fichier n’est consulté sur ce site.",action:"Voir un exemple d’analyse IA",hide:"Masquer l’exemple",title:"Titre proposé",summary:"Résumé proposé",tags:"Tags proposés",filenameTags:"Tags suggérés à partir du titre",stepsLabel:"Étapes de la simulation",stepsPdf:["Préparation de l’exemple","Extraction du texte (simulation)","Proposition du titre, du résumé et des tags (simulation)"],stepsFilename:["Préparation de l’exemple","Lecture du titre fictif (simulation)","Suggestion des tags (simulation)"],skip:"Passer l’animation",progress:(e,t)=>`Étape ${e} sur 3 : ${t}.`,complete:"Simulation terminée : résultat prédéfini."},en:{labelPdf:"AI · PDF EXAMPLE",labelFilename:{other:"AI · TXT EXAMPLE",image:"AI · IMAGE EXAMPLE",video:"AI · VIDEO EXAMPLE",music:"AI · MUSIC EXAMPLE"},hint:"Prewritten animation: no AI runs and no files are accessed on this site.",action:"View an example AI analysis",hide:"Hide the example",title:"Suggested title",summary:"Suggested summary",tags:"Suggested tags",filenameTags:"Tags suggested from the title",stepsLabel:"Simulation steps",stepsPdf:["Preparing the example","Extracting text (simulation)","Suggesting a title, summary and tags (simulation)"],stepsFilename:["Preparing the example","Reading the fictional title (simulation)","Suggesting tags (simulation)"],skip:"Skip animation",progress:(e,t)=>`Step ${e} of 3: ${t}.`,complete:"Simulation complete: prewritten result."}},g=new Map,f=window.matchMedia("(prefers-reduced-motion: reduce)");let v=null,h=null,y=null;function E(e){return g.has(e)||g.set(e,{expanded:!1,phase:-1}),g.get(e)}function b(e=!1){if(null!==v&&clearTimeout(v),v=null,null!==h&&e){const e=E(h);e.phase<3&&(e.phase=-1,e.expanded=!1)}h=null}function x(e){h=e,v=setTimeout(()=>{v=null;const t=E(e);document.hidden||A.selected!==e||!t.expanded||t.phase<0||t.phase>=3?b(!0):(t.phase+=1,y?.id===e&&y.paint(),t.phase<3?x(e):h=null)},750)}const S=["name","type","series","drive","tags","quality","size","date"],A={view:"all",selected:null,notice:null},L=()=>"en"===document.documentElement.lang?"en":"fr",P=e=>e.normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/’/g,"'").toLowerCase().trim(),I=(e,t,a)=>{const i=document.createElement(e);return t&&(i.className=t),void 0!==a&&(i.textContent=a),i},M=(e,t)=>t.types[e.type],w=(e,t)=>"en"===t?e.size.replace("Mo","MB").replace("Ko","KB").replace(",","."):e.size,C=(e,t)=>"favorites"===t?e.favorite:"series"===t?!!e.series:"pdf"===t?"pdf"===e.type:"images"===t?"image"===e.type:"music"===t?"music"===e.type:"others"!==t||"other"===e.type;function q(){const e=P(t.value),i=c.filter(t=>C(t,A.view)&&("all"===a.value||t.drive===a.value)&&(!e||function(e){const t=[e.name,e.series,e.note],a=3===g.get(e.id)?.phase;for(const i of["fr","en"]){const n=p[i];if(t.push(n.types[e.type],n.drives[e.drive],...e.tags[i]),a){const a=u[e.id][i];t.push(a.title,a.summary,...a.tags)}}return P(t.join(" "))}(t).includes(e)));return"recent"===A.view?i.slice().sort((e,t)=>t.date.localeCompare(e.date)):i}function T(){const e=p[L()];l.textContent=A.notice?e[A.notice]:""}function F(e){if(A.selected=e.id,n.querySelectorAll(".mi-file").forEach(e=>e.setAttribute("aria-pressed",String(e.dataset.id===A.selected))),k(),window.matchMedia("(max-width: 800px) and (pointer: coarse)").matches){const e=window.matchMedia("(prefers-reduced-motion: reduce)").matches;s.scrollIntoView({behavior:e?"auto":"smooth",block:"nearest"})}}function k(){const a=L(),i=p[a],r=c.find(e=>e.id===A.selected);if(null!==h&&h!==r?.id&&b(!0),y=null,s.replaceChildren(),s.hidden=!r,!r)return;const o=I("div","mi-detail-header"),l=I("span","mi-detail-kind",M(r,i)),d=I("button","mi-detail-close","×");d.type="button",d.setAttribute("aria-label",i.close),d.addEventListener("click",()=>{A.selected=null,z();(n.querySelector(`.mi-file[data-id="${r.id}"]`)??t).focus()}),o.append(l,d);const g=I("h3","mi-detail-title",r.name),v=I("p","mi-detail-path",`${i.path} · ${i.drives[r.drive]} / Media / ${r.name}`),S=I("div","mi-detail-section",i.details),P=I("p","mi-detail-meta",`${M(r,i)} · ${w(r,a)} · ${r.date}`),C=I("button","mi-favorite",r.favorite?i.removeFavorite:i.addFavorite);C.type="button",C.setAttribute("aria-pressed",String(r.favorite)),C.addEventListener("click",()=>{r.favorite=!r.favorite,z(),A.selected?s.querySelector(".mi-favorite")?.focus():e.querySelector('.mi-nav-btn[data-view="favorites"]')?.focus()});const q=I("div","mi-detail-section",i.tags),T=I("div","mi-detail-tags");r.tags[a].forEach(e=>T.append(I("span","mi-tag",e)));const F=I("label","mi-detail-section",i.note),k=I("textarea","mi-note");if(k.id="mi-sample-note",k.rows=3,k.placeholder=i.notePlaceholder,k.value=r.note||"",k.addEventListener("input",()=>{r.note=k.value}),F.htmlFor=k.id,s.append(o,g,v,S,P,C,q,T,F,k),u[r.id]){const $=m[a],D=u[r.id][a],B=E(r.id),N="pdf"===r.type,X=N?$.stepsPdf:$.stepsFilename,V=I("section","mi-ai-panel"),R=I("p","mi-ai-label",N?$.labelPdf:$.labelFilename[r.type]),U=I("p","mi-ai-hint",$.hint),O=I("button","mi-ai-button",$.action);O.type="button";const H=I("div","mi-ai-output");H.id=`mi-ai-example-${r.id}`,O.setAttribute("aria-controls",H.id);const K=I("ol","mi-ai-steps");K.setAttribute("aria-label",$.stepsLabel),K.setAttribute("aria-live","off");const Q=X.map((e,t)=>{const a=I("li","mi-ai-step"),i=I("span","mi-ai-step-mark",String(t+1));return i.setAttribute("aria-hidden","true"),a.append(i,I("span","mi-ai-step-text",e)),K.append(a),a}),G=I("p","mi-ai-status");G.setAttribute("role","status"),G.setAttribute("aria-live","polite"),G.setAttribute("aria-atomic","true");const W=I("button","mi-ai-skip",$.skip);W.type="button";const J=I("div","mi-ai-result"),Y=I("div","mi-ai-tags");function j(){const e=3===B.phase;O.setAttribute("aria-expanded",String(B.expanded)),O.textContent=B.expanded?$.hide:$.action,H.hidden=!B.expanded,Q.forEach((t,a)=>{t.dataset.state=e||a<B.phase?"done":a===B.phase?"active":"pending"}),G.textContent=!B.expanded||B.phase<0?"":e?$.complete:$.progress(B.phase+1,X[B.phase]),e&&document.activeElement===W&&O.focus(),W.hidden=e||!B.expanded,J.hidden=!e}D.tags.forEach(e=>Y.append(I("span","",e))),N&&J.append(I("p","mi-ai-label",$.title),I("p","mi-ai-summary",D.title),I("p","mi-ai-label",$.summary),I("p","mi-ai-summary",D.summary)),J.append(I("p","mi-ai-label",N?$.tags:$.filenameTags),Y),H.append(K,G,W,J),O.addEventListener("click",()=>{B.expanded?(h===r.id&&b(!0),B.expanded=!1):(B.expanded=!0,B.phase<0&&(B.phase=f.matches?3:0,B.phase<3&&x(r.id))),j()}),W.addEventListener("click",()=>{h===r.id&&b(),B.phase=3,j()}),y={id:r.id,paint:j},j(),V.append(R,U,O,H),s.insertBefore(V,q)}s.append(I("p","mi-detail-meta",i.simulated))}function z(){const s=L(),r=p[s];t.placeholder=r.search,e.querySelector(".mi-nav")?.setAttribute("aria-label","en"===L()?"Demo categories":"Catégories de la démonstration"),d.forEach(e=>{const t=e.dataset.view===A.view;e.classList.toggle("active",t),e.setAttribute("aria-pressed",String(t));const a=e.querySelector(".mi-nav-count");a&&(a.textContent=String(c.filter(t=>C(t,e.dataset.view)).length))}),T();const o=q();if(o.some(e=>e.id===A.selected)||(A.selected=null),i.textContent=`${o.length} ${1===o.length?r.one:r.many}`,n.replaceChildren(),!o.length){const e=I("div","mi-empty"),i=I("p","",r.empty),s=I("button","mi-reset",r.clear);return s.type="button",s.addEventListener("click",()=>{A.view="all",a.value="all",t.value="",A.selected=null,z(),t.focus()}),e.append(i,s),n.append(e),void k()}const l=I("table","mi-table"),u=I("thead"),m=I("tr");r.columns.forEach((e,t)=>{const a=I("th",`mi-col-${S[t]}`,e);a.scope="col",m.append(a)}),u.append(m);const g=I("tbody");o.forEach(e=>{const t=I("tr"),a=I("td","mi-col-name"),i=I("button","mi-file");i.type="button",i.dataset.id=e.id,i.setAttribute("aria-pressed",String(e.id===A.selected)),i.append(I("span","mi-file-name",`${e.favorite?"★ ":""}${e.name}`)),i.addEventListener("click",()=>F(e)),a.append(i),t.append(a);[M(e,r),e.series||"—",r.drives[e.drive],e.tags[s].join(" · "),e.quality,w(e,s),e.date].forEach((a,i)=>{const n=I("td",`mi-col-${S[i+1]}`);if(0===i){const t=I("span","mi-type",a);t.dataset.type=e.type,n.append(t)}else 3===i?e.tags[s].forEach(e=>n.append(I("span","mi-tag",e))):n.textContent=a;t.append(n)}),t.addEventListener("click",t=>{t.target.closest("button")||F(e)}),g.append(t)}),l.append(u,g),n.append(l),k()}d.forEach(e=>e.addEventListener("click",()=>{A.view=e.dataset.view,A.selected=null,A.notice=null,z()})),t.addEventListener("input",z),a.addEventListener("change",z),r.addEventListener("click",()=>{A.notice="scanned",T()}),o.addEventListener("click",()=>{A.notice="exported",T()}),document.addEventListener("portfolio:languagechange",z),document.addEventListener("visibilitychange",()=>{document.hidden&&null!==h&&(b(!0),y?.paint())}),f.addEventListener?.("change",e=>{if(e.matches&&null!==h){const e=h;b(),E(e).phase=3,y?.id===e&&y.paint()}}),z(),[t,a,r,o,...d].forEach(e=>{e.disabled=!1})})();
;(()=>{
 const bar=document.querySelector('.detail-header');
 if(!bar)return;
 let pending=0;
 function progress(){
    pending=0;
    const length=document.documentElement.scrollHeight-innerHeight;
    bar.style.setProperty('--read',length>0?Math.min(1,Math.max(0,scrollY/length)):0);
 }
 function queue(){if(!pending)pending=requestAnimationFrame(progress)}
 addEventListener('scroll',queue,{passive:true});
 addEventListener('pageshow',queue);
 addEventListener('resize',queue);
 if('ResizeObserver'in window)new ResizeObserver(queue).observe(document.body);
 queue();
})();

;(() => {
    const logo=document.querySelector('.detail-header .logo');
    if(!logo)return;
    const reduced=matchMedia('(prefers-reduced-motion: reduce)');
    const finish=()=>logo.classList.remove('jp-live');
    function play(again) {
        if(reduced.matches || logo.classList.contains('jp-live'))return;
        if(again)logo.classList.add('jp-again');
        logo.classList.add('jp-live');
    }
    logo.addEventListener('animationend',e=>{if(e.animationName==='jp-flash')finish()});
    logo.addEventListener('pointerenter',e=>{if(e.pointerType!=='touch')play(true)});
    logo.addEventListener('focus',()=>{if(logo.matches(':focus-visible'))play(true)});
    logo.addEventListener('click',()=>play(true));
    reduced.addEventListener?.('change',finish);
    play(false);
})();

/* Only the ornament moves. Language, links and pressed state change immediately. */
;(() => {
  const picker = document.getElementById('language');
  if (!picker) return;
  picker.insertAdjacentHTML('beforeend', `<svg viewBox="0 0 112 44" aria-hidden="true" focusable="false">
    <ellipse cx="28" cy="22" rx="23" ry="12.8" transform="rotate(-26 28 22)"/>
    <ellipse cx="84" cy="22" rx="23" ry="12.8" transform="rotate(-26 84 22)"/>
    <path class="orbit-tail" pathLength="100" stroke-dasharray="16 100" opacity="0"
      d="M48 11A23 12.8 -26 0 1 37 32C23 39 45 42 56 22C66 4 97 3 104 11"/>
    <g class="orbit-star">
      <circle r="4" fill="#6cf5ff" opacity=".22"/>
      <path d="M0 -5L1 -1 5 0 1 1 0 5-1 1-5 0-1-1Z" fill="#fff"/>
    </g>
  </svg>`);
  const trail = picker.querySelector('.orbit-tail');
  const star = picker.querySelector('.orbit-star');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const heading = document.querySelector('h1[data-fr][data-en]');
  const target = () => document.documentElement.lang === 'en' ? 1 : 0;
  let frame, titleEffect, position = target();

  function settle() {
    cancelAnimationFrame(frame);
    position = target();
    star.setAttribute('transform', position ? 'translate(104 11)' : 'translate(48 11)');
    trail.setAttribute('opacity', '0');
  }
  function stop() {
    titleEffect?.cancel();
    settle();
  }

  function change(event) {
    if (!event.detail?.interactive || reduced.matches || document.hidden || !trail.getTotalLength) {
      stop();
      return;
    }
    cancelAnimationFrame(frame);
    const from = position, to = target();
    const length = trail.getTotalLength(), start = performance.now();
    const duration = 580 * Math.abs(to - from);
    if (!duration) return settle();
    function draw(now) {
      const t = Math.max(0, (now - start) / duration);
      if (t >= 1) return settle();
      position = from + (to - from) * t;
      const point = trail.getPointAtLength(length * position);
      const pulse = Math.sin(Math.PI * t);
      star.setAttribute('transform', `translate(${point.x} ${point.y}) scale(${1 + .4 * pulse})`);
      trail.setAttribute('stroke-dashoffset', (to ? 16 : 0) - 100 * position);
      trail.setAttribute('opacity', .84 * pulse);
      frame = requestAnimationFrame(draw);
    }
    frame = requestAnimationFrame(draw);
    titleEffect?.cancel();
    if (heading && heading.getBoundingClientRect().bottom > 0) {
      titleEffect = heading.animate?.([
        { opacity: .25, transform: 'translateY(5px)' },
        { opacity: 1, transform: 'translateY(0)' }
      ], {duration: 320, easing: 'ease-out'});
    }
  }

  settle();
  document.addEventListener('portfolio:languagechange', change);
  document.addEventListener('visibilitychange', stop);
  reduced.addEventListener?.('change', stop);
})();
