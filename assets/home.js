(()=>{const e=document.getElementById("language");if(!e)return;const t=e.querySelectorAll("button[data-lang]"),n=document.body.classList.contains("detail-page"),a=document.querySelector("nav"),r=document.querySelectorAll("a[data-page], a[data-home], a[data-journey], a[data-projects], a[data-detail-link]");let i="fr";try{"en"===localStorage.getItem("portfolio-language")&&(i="en")}catch{}function o(){const e=new URLSearchParams(location.search).get("lang");return"en"===e||"fr"===e?e:i}function s(i,o=!1){const s="en"===i;document.documentElement.lang=i;try{localStorage.setItem("portfolio-language",i)}catch{}document.querySelectorAll("[data-fr][data-en]").forEach(e=>{e.innerHTML=e.dataset[i]}),n&&(document.title=s?document.body.dataset.titleEn:document.body.dataset.titleFr),e.setAttribute("aria-label",s?"Language":"Langue");for(const e of t)e.setAttribute("aria-pressed",String(e.dataset.lang===i));a.setAttribute("aria-label",n?s?"Page navigation":"Navigation des pages":s?"Main navigation":"Navigation principale");for(const e of r){const t=e.getAttribute("href").split(/[?#]/)[0],n=new URLSearchParams(e.search);n.set("lang",i),e.href=t+"?"+n+e.hash}document.dispatchEvent(new CustomEvent("portfolio:languagechange",{detail:{interactive:o}}))}function c(){const e=o();e!==document.documentElement.lang&&s(e)}for(const e of t)e.addEventListener("click",()=>{const t=e.dataset.lang;if(t===document.documentElement.lang)return;const n=new URL(location.href);n.searchParams.set("lang",t);try{history.replaceState(history.state,"",n)}catch{}s(t,!0)});window.addEventListener("popstate",c),window.addEventListener("pageshow",c),s(o())})(),(()=>{const e=document.querySelectorAll(".reveal");if("IntersectionObserver"in window)try{const t=new IntersectionObserver(e=>e.forEach(e=>{e.isIntersecting&&(e.target.classList.add("visible"),t.unobserve(e.target))}),{threshold:.08});e.forEach(e=>{t.observe(e);const n=e.getBoundingClientRect();(n.top>=innerHeight||n.bottom<=0)&&e.classList.add("reveal-pending")}),document.addEventListener("focusin",e=>{const n=e.target.closest?.(".reveal");n&&(n.classList.add("visible"),t.unobserve(n))})}catch{e.forEach(e=>{e.classList.add("visible"),e.classList.remove("reveal-pending")})}else e.forEach(e=>e.classList.add("visible"))})(),(()=>{const e=matchMedia("(prefers-reduced-motion: reduce)"),t=document.querySelector("#expertise"),n=document.querySelector("#experience"),a=document.querySelector("#projet"),r=document.querySelector("#parcours"),i=document.querySelector("#contact");function o(e,t,n=""){if(!e)return null;let a=e.querySelector(`.${t}`);return a||(a=document.createElement("div"),a.className=t,a.setAttribute("aria-hidden","true"),a.innerHTML=n,e.append(a),a)}document.querySelectorAll(".expertise-item").forEach(e=>{o(e,"xp-card-light");let t=e.querySelector(".item-art");t&&o(t,"xp-satellites","<i></i><i></i><i></i>")}),o(document.querySelector(".exp-art"),"xp-radar",'<span class="xp-radar-ring a"></span><span class="xp-radar-ring b"></span><span class="xp-radar-sweep"></span><span class="xp-radar-point p1"></span><span class="xp-radar-point p2"></span><span class="xp-radar-point p3"></span>'),o(document.querySelector(".project-art"),"xp-project-orbit",'<span class="xp-comet a"></span><span class="xp-comet b"></span><span class="xp-project-halo"></span>'),o(document.querySelector(".timeline"),"xp-route","<span></span>"),o(i,"xp-closing-stars","<i></i><i></i><i></i><i></i><i></i><i></i><span></span>");const s=[t,n,a,r,i].filter(Boolean);if("IntersectionObserver"in window){const e=new IntersectionObserver(e=>e.forEach(e=>e.target.classList.toggle("xp-active",e.isIntersecting)),{rootMargin:"20% 0px"});s.forEach(t=>e.observe(t))}else s.forEach(e=>e.classList.add("xp-active"));let c=!1;function l(){if(c=!1,e.matches)return;const t=innerHeight;if(s.forEach(e=>{const n=e.getBoundingClientRect();if(n.bottom<.2*-t||n.top>1.2*t)return;const a=Math.max(0,Math.min(1,(t-n.top)/(t+n.height)));e.style.setProperty("--xp-progress",a.toFixed(4)),e.style.setProperty("--xp-spin",110*(a-.5)+"deg"),e.style.setProperty("--xp-rise",-85*(a-.5)+"px"),e.style.setProperty("--xp-drift",90*(a-.5)+"px")}),r){const e=r.querySelector(".timeline");if(e){const n=e.getBoundingClientRect(),a=Math.max(0,Math.min(1,(.75*t-n.top)/Math.max(1,n.height)));r.style.setProperty("--xp-route-progress",a.toFixed(4))}}}function d(){c||(c=!0,requestAnimationFrame(l))}addEventListener("scroll",d,{passive:!0}),addEventListener("resize",d),e.addEventListener?.("change",d),d()})(),(()=>{const e=document.querySelector("main");if(!e)return;const t=matchMedia("(prefers-reduced-motion: reduce)"),n=document.createElement("div");n.className="ip-space",n.setAttribute("aria-hidden","true");const a=document.createElement("canvas");a.className="ip-stars",n.appendChild(a);const r=document.createElement("div");r.className="ip-nebula",n.prepend(r),e.prepend(n);const i=a.getContext("2d");if(!i)return;let o=0,s=0,c=!1,l=48611;const d=()=>(l=16807*l%2147483647,(l-1)/2147483646),p=Array.from({length:145},()=>({x:2.4*(d()-.5),y:1.8*(d()-.5),z:.1+.9*d(),size:.4+1.4*d(),color:d()>.8?"warm":"cool"}));function u(){o=innerWidth,s=innerHeight;const e=Math.min(devicePixelRatio||1,o<=800?1.25:1.5);a.width=Math.round(o*e),a.height=Math.round(s*e),i.setTransform(e,0,0,e,0,0),h()}function m(){if(c=!1,i.clearRect(0,0,o,s),t.matches)return;const e=scrollY,a=Math.max(1,document.documentElement.scrollHeight-s),r=Math.max(0,Math.min(1,e/a)),l=document.querySelector(".hero")?.getBoundingClientRect(),d=Math.max(0,Math.min(1,l?1-l.bottom/(.75*s):1));if(n.style.setProperty("--ip-visible",d.toFixed(3)),n.style.setProperty("--ip-x",55*Math.sin(6.28*r)+"px"),n.style.setProperty("--ip-y",45*Math.cos(6.28*r)+"px"),document.querySelectorAll(".section").forEach(e=>{const t=e.getBoundingClientRect();if(t.bottom<.15*-s||t.top>1.15*s)return;const n=Math.max(0,Math.min(1,(s-t.top)/(s+t.height)));e.style.setProperty("--ip-shift",-55*(n-.5)+"px"),e.style.setProperty("--ip-shift-reverse",38*(n-.5)+"px")}),d<=0)return;const u=o<=800?60:145;for(let t=0;t<u;t++){let n=p[t],a=(n.z+1e-4*e)%1+.05,r=.5*o+n.x*o*.55/a,c=.5*s+n.y*s*.55/a;if(r<-25||r>o+25||c<-25||c>s+25)continue;let l=(.14+.34*(1-a))*(Math.min(1,8*(a-.05))*Math.min(1,9*(1.05-a))),d=Math.min(2.2,n.size*(1.1-.55*a));if(i.beginPath(),i.fillStyle="warm"===n.color?`rgba(235,191,150,${l})`:`rgba(169,219,232,${l})`,i.arc(r,c,d,0,2*Math.PI),i.fill(),a<.4){let e=14*(.4-a),t=r-.5*o,d=c-.5*s,p=Math.hypot(t,d)||1;i.strokeStyle="warm"===n.color?`rgba(235,191,150,${.28*l})`:`rgba(169,219,232,${.28*l})`,i.lineWidth=.7,i.beginPath(),i.moveTo(r-t/p*e,c-d/p*e),i.lineTo(r,c),i.stroke()}}}function h(){c||(c=!0,requestAnimationFrame(m))}addEventListener("scroll",h,{passive:!0}),addEventListener("resize",u,{passive:!0}),t.addEventListener?.("change",h),u()})(),(()=>{const e=matchMedia("(hover: hover) and (pointer: fine)"),t=matchMedia("(prefers-reduced-motion: reduce)"),n=()=>e.matches&&!t.matches,a=[[".expertise-item","card"],[".exp-art","signal"],[".project-card","project"]],r=[];for(const[e,t]of a)document.querySelectorAll(e).forEach(e=>{const a="hero"===t&&e.querySelector(".voyage-stage")||e;if(!a)return;const i=document.createElement("div");if(i.className=`hs-layer hs-${t}`,i.setAttribute("aria-hidden","true"),i.innerHTML="hero"===t?'<span class="hs-light"></span><span class="hs-arc hs-arc-a"></span><span class="hs-arc hs-arc-b"></span>':'<span class="hs-light"></span><span class="hs-orbit"><i></i><i></i></span><span class="hs-line"></span>',"hero"===t){const e=a.querySelector(".hero-inner");a.insertBefore(i,e||null)}else a.appendChild(i);const o="signal"===t&&!!e.closest(".detail-page #experience"),s=!document.body.classList.contains("detail-page")&&("hero"===t||"card"===t),c=o||s;let l=0,d=0,p=0,u=0,m=0;function h(){if(l=0,n()){if(c){const t=e.getBoundingClientRect();if(!t.width||!t.height)return;d=Math.max(0,Math.min(100,(u-t.left)/t.width*100)),p=Math.max(0,Math.min(100,(m-t.top)/t.height*100))}e.style.setProperty("--hs-x",`${d}%`),e.style.setProperty("--hs-y",`${p}%`),e.style.setProperty("--hs-tilt-x",-.22*(p-50)+"deg"),e.style.setProperty("--hs-tilt-y",.22*(d-50)+"deg"),e.style.setProperty("--hs-shift-x",.3*(d-50)+"px"),e.style.setProperty("--hs-shift-y",.25*(p-50)+"px"),s&&"card"===t&&(e.style.setProperty("--xp-mouse-x",`${d}%`),e.style.setProperty("--xp-mouse-y",`${p}%`),e.style.setProperty("--xp-glow","1"))}}function g(n=!1){l&&cancelAnimationFrame(l),l=0,e.classList.remove("hs-active"),s&&"card"===t&&e.style.setProperty("--xp-glow","0"),c&&!n||["--hs-x","--hs-y","--hs-tilt-x","--hs-tilt-y","--hs-shift-x","--hs-shift-y"].forEach(t=>e.style.removeProperty(t))}function y(t){if(n()&&"touch"!==t.pointerType){if(c)u=t.clientX,m=t.clientY;else{const n=e.getBoundingClientRect();if(!n.width||!n.height)return;d=Math.max(0,Math.min(100,(t.clientX-n.left)/n.width*100)),p=Math.max(0,Math.min(100,(t.clientY-n.top)/n.height*100))}e.classList.add("hs-active"),l||(l=requestAnimationFrame(h))}}c&&e.addEventListener("pointerenter",y,{passive:!0}),e.addEventListener("pointermove",y,{passive:!0}),e.addEventListener("pointerleave",()=>g(),{passive:!0}),e.addEventListener("pointercancel",()=>g(),{passive:!0}),r.push(()=>g(!0))});function i(){n()||r.forEach(e=>e())}e.addEventListener?.("change",i),t.addEventListener?.("change",i)})(),(()=>{const e=document.querySelector(".nav"),t=e?.querySelector(".nav-end"),n=e?.querySelector("nav");if(!e||!t||!n||e.querySelector(".mobile-menu-toggle"))return;const a=document.createElement("button");a.type="button",a.className="mobile-menu-toggle",a.setAttribute("aria-controls","mobile-site-menu"),a.setAttribute("aria-expanded","false"),a.innerHTML='<span class="mobile-menu-word">Menu</span><span class="mobile-menu-icon" aria-hidden="true"><i></i><i></i></span>';const r=document.createElement("nav");r.className="mobile-site-menu",r.id="mobile-site-menu",r.hidden=!0;for(const e of n.querySelectorAll('a[href^="#"]')){const t=document.createElement("a");t.href=e.getAttribute("href"),t.dataset.fr=e.dataset.fr||e.textContent,t.dataset.en=e.dataset.en||e.textContent,t.textContent="en"===document.documentElement.lang?t.dataset.en:t.dataset.fr,r.appendChild(t)}t.appendChild(a),e.appendChild(r);const i=matchMedia("(max-width: 800px)");function o(){const e="en"===document.documentElement.lang,t="true"===a.getAttribute("aria-expanded");a.setAttribute("aria-label",e?t?"Close navigation menu":"Open navigation menu":t?"Fermer le menu de navigation":"Ouvrir le menu de navigation"),r.setAttribute("aria-label",e?"Mobile navigation":"Navigation mobile"),a.querySelector(".mobile-menu-word").textContent=e?t?"Close":"Menu":t?"Fermer":"Menu"}function s(t,n=!1){r.hidden=!t,a.setAttribute("aria-expanded",String(t)),e.classList.toggle("mobile-menu-open",t),o(),n&&a.focus()}function c(t){r.hidden||e.contains(t.target)||s(!1)}a.addEventListener("click",()=>s("true"!==a.getAttribute("aria-expanded"))),e.addEventListener("click",e=>{!r.hidden&&e.target.closest("a")&&s(!1)}),window.addEventListener("popstate",()=>{r.hidden||s(!1)}),document.addEventListener("keydown",e=>{"Escape"!==e.key||r.hidden||(e.preventDefault(),s(!1,!0))}),document.addEventListener("pointerdown",c),document.addEventListener("focusin",c),i.addEventListener?.("change",()=>{i.matches||r.hidden||s(!1)}),document.addEventListener("portfolio:languagechange",o),o()})(),(()=>{const e=document.querySelector(".closing-copy"),t=e?.querySelector('a[href^="mailto:"]');if(!e||!t||e.querySelector(".contact-direct"))return;const n="jeanpierre.tran.pro.fr@gmail.com",a={fr:{label:"OU CONTACTEZ-MOI DIRECTEMENT",copy:"Copier",copyLabel:"Copier l’adresse e-mail",success:"Adresse copiée.",failure:"Copie indisponible : sélectionnez l’adresse pour la copier."},en:{label:"OR CONTACT ME DIRECTLY",copy:"Copy",copyLabel:"Copy email address",success:"Email address copied.",failure:"Copy unavailable: select the address to copy it."}},r=document.createElement("div");r.className="contact-direct";const i=document.createElement("span");i.className="contact-direct-label";const o=document.createElement("div");o.className="contact-direct-row";const s=document.createElement("span");s.className="contact-direct-address",s.textContent=n;const c=document.createElement("button");c.type="button",c.className="contact-copy";const l=document.createElement("p");l.className="contact-copy-status",l.setAttribute("role","status"),l.setAttribute("aria-live","polite"),o.append(s,c),r.append(i,o,l),t.insertAdjacentElement("afterend",r);let d="";function p(){const e=a["en"===document.documentElement.lang?"en":"fr"];i.textContent=e.label,c.textContent=e.copy,c.setAttribute("aria-label",e.copyLabel),l.textContent=d?e[d]:""}c.addEventListener("click",async()=>{try{if(!navigator.clipboard?.writeText)throw new Error("clipboard unavailable");await navigator.clipboard.writeText(n),d="success"}catch{d="failure"}p()}),document.addEventListener("portfolio:languagechange",p),p()})(),(()=>{if(!document.querySelectorAll(".expertise-item").length||!("PointerEvent"in window))return;const e=new Set;let t=null,n=0;function a(){n&&clearTimeout(n),n=0,t&&(t.card.classList.remove("touch-active"),t=null)}document.addEventListener("pointerdown",n=>{if("touch"!==n.pointerType)return;if(e.size)return e.add(n.pointerId),void a();e.add(n.pointerId),a();const r=n.target.closest?.(".expertise-item");if(!r)return;const i=r.getBoundingClientRect();if(!i.width||!i.height)return;const o=e=>Math.max(0,Math.min(100,e));r.style.setProperty("--touch-x",`${o((n.clientX-i.left)/i.width*100)}%`),r.style.setProperty("--touch-y",`${o((n.clientY-i.top)/i.height*100)}%`),t={card:r,id:n.pointerId,x:n.clientX,y:n.clientY,started:performance.now()},r.classList.add("touch-active")},{passive:!0}),document.addEventListener("pointermove",e=>{t&&"touch"===e.pointerType&&e.pointerId===t.id&&Math.hypot(e.clientX-t.x,e.clientY-t.y)>10&&a()},{passive:!0}),document.addEventListener("pointerup",r=>{if("touch"!==r.pointerType)return;if(e.delete(r.pointerId),!t||r.pointerId!==t.id)return;const i=Math.max(0,120-(performance.now()-t.started));n=setTimeout(a,i)},{passive:!0}),document.addEventListener("pointercancel",n=>{"touch"===n.pointerType&&(e.delete(n.pointerId),t?.id===n.pointerId&&a())},{passive:!0}),document.addEventListener("scroll",a,{passive:!0,capture:!0}),window.addEventListener("blur",()=>{e.clear(),a()}),document.addEventListener("visibilitychange",()=>{document.hidden&&(e.clear(),a())})})();
// The link starts at the real star position, even during parallax and at
// intermediate widths where the card grid wraps.
;(()=>{
  const sky=document.querySelector('.sky-map'), group=sky?.closest('section');
  if(!group || !Element.prototype.animate)return;
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const cards=[...group.querySelectorAll('.expertise-item')];
  const nav=document.querySelector('.nav');
  let trail, flights=[], selected;
  function clear(){
    for(const a of flights)a.cancel();
    flights=[];
    trail?.remove();
    selected?.classList.remove('starlit');
    selected=null;
  }
  function connect(card,i){
    if(reduced.matches||document.hidden)return;
    const points=sky.querySelector('.nodes').children;
    const segment=[[2,4,3,1,0],[4,6,7,8,5],[9,11,15,12,13]][i];
    const star=points[segment.at(-1)];
    const spot=star.getBoundingClientRect(),box=group.getBoundingClientRect(),to=card.getBoundingClientRect();
    const ceiling=nav?.getBoundingClientRect().bottom||0;
    const top=Math.max(ceiling,to.top),bottom=Math.min(innerHeight,to.bottom);
    if(bottom<=top)return;
    const x=spot.x-box.x+spot.width/2,y=spot.y-box.y+spot.height/2;
    const ty=to.top-box.top,tx=to.left-box.left+to.width*(i===0?.73:.55);
    clear();
    selected=card;
    card.classList.add('starlit');
    const stacked=innerWidth<=800;
    const fromEdge=spot.top<ceiling||to.top<ceiling;
    const side=fromEdge||(stacked&&i>0);
    // Keep the impact inside the visible part of a partially scrolled card.
    const inset=Math.min(25,(bottom-top)/2);
    const hit=Math.min(bottom-inset,Math.max(to.top+51,top+inset))-to.top;
    function glow(el,delay){
      flights.push(el.animate([{opacity:0,transform:'scale(.33)'},{opacity:1,transform:'scale(1.3)',offset:.28},{opacity:0,transform:'scale(.55)'}],
        {duration:560,delay,easing:'ease-out'}));
    }
    const flares=sky.querySelectorAll('.nova');
    if(!fromEdge)segment.forEach((n,j)=>{if(flares[n])glow(flares[n],j*47)});
    trail=document.createElementNS('http://www.w3.org/2000/svg','svg');
    trail.setAttribute('class','star-bridge');
    trail.setAttribute('aria-hidden','true');
    trail.setAttribute('focusable','false');
    let d;
    if(side){
      // The desktop grid has a 10px minimum gap. Run next to this card,
      // never across the other columns when the source has scrolled away.
      const edge=stacked?box.width-10:to.right-box.left+4;
      const end=ty+hit;
      const up=fromEdge&&to.top+hit<ceiling+(innerHeight-ceiling)/3;
      const start=(up?bottom:ceiling)-box.top;
      const lead=fromEdge ? `M${edge} ${start}` : `M${x} ${y} Q${edge} ${y} ${edge} ${y+48}`;
      d=lead+` V${end+(up?19:-19)} Q${edge} ${end} ${to.right-box.left} ${end}`;
    }else{
      // Curves slip below the description, reaching the rim of each card.
      const bend=ty-Math.min(37,(ty-y)*.34);
      d='M'+x+' '+y+' C'+x+' '+bend+' '+tx+' '+bend+' '+tx+' '+ty;
      if(i===0&&!stacked)d='M'+x+' '+y+' C'+x+' '+(bend+14)+' '+(x-12)+' '+bend+' '+(x-94)+' '+bend+' S'+tx+' '+(bend-3)+' '+tx+' '+ty;
    }
    for(const width of [6,1.6,4]){
      const stroke=document.createElementNS(trail.namespaceURI,'path');
      stroke.setAttribute('d',d);stroke.setAttribute('pathLength',100);
      stroke.setAttribute('stroke-width',width);
      trail.append(stroke);
    }
    group.append(trail);
    const land=document.createElement('span');
    land.className='signal-hit';land.setAttribute('aria-hidden','true');
    land.style.left=(i===0?73:55)+'%';
    if(side){land.style.left='100%';land.style.top=hit+'px'}
    card.append(land);
    const flash=land.animate([{opacity:0,transform:'scale(.1)'},{opacity:1,transform:'scale(.78)',offset:.26},{opacity:0,transform:'scale(1.2)'}],
      {duration:700,delay:600,easing:'ease-out'});
    flights.push(flash);
    flash.oncancel=flash.onfinish=()=>{land.remove();if(flights.includes(flash))clear()};
  }
  cards.forEach((el,i)=>{
    el.addEventListener('pointerenter',e=>{if(e.pointerType!=='touch')connect(el,i)});
    // touch-feedback.js clears this marker on scroll, drag, cancellation or pinch.
    el.addEventListener('pointerup',e=>{
      if(e.pointerType==='touch'&&el.classList.contains('touch-active'))connect(el,i);
    },{passive:true});
    el.addEventListener('focusin',()=>connect(el,i));
  });
  document.addEventListener('visibilitychange',clear);
  reduced.addEventListener?.('change',clear);
  addEventListener('resize',clear);
})();

/* The camera stops requesting frames as soon as the intro or input settles. */
(() => {
    const hero = document.querySelector('.hero');
    if (!hero) return;
    const find = name => hero.querySelector('.' + name);
    const stage = find('voyage-stage'), earth = find('hero-scene'), sun = find('sunrise');
    const station = find('station-rig'), hull = station.querySelector('img');
    const mask = find('reflection'), glint = mask.firstElementChild, night = find('night');
    const canvas = find('star-rush'), ctx = canvas.getContext('2d');
    const reduce = matchMedia('(prefers-reduced-motion: reduce)');
    const pointer = matchMedia('(hover: hover) and (pointer: fine)');
    const limit = n => Math.max(0, Math.min(1, n));
    const ramp = (a,b,t) => {const k=limit((t-a)/(b-a)); return k*k*(3-2*k)};
    const move = (x,y) => 'translate3d('+x.toFixed(2)+'px,'+y.toFixed(2)+'px,0)';
    let w, h, travel, small, cx, cy, distance, top, ratio;
    let active = true, raf = 0, start, previous = 0, settled = false;
    let mx = 0, my = 0, px = 0, py = 0, progress = 0, painted = false;
    let intro = !reduce.matches && (!location.hash || location.hash==='#top') && scrollY < 10;
    let seed = 79437;
    const rnd = () => (seed = seed * 16807 % 2147483647)/2147483647;
    const stars = Array.from({length:850}, (_,i) => {
        const a = rnd()*2*Math.PI, radius = .025 + rnd()**1.65;
        return [Math.cos(a)*radius,Math.sin(a)*radius,rnd(),i%8];
    });
    function request() {
        if (active && !document.hidden && !raf) raf = requestAnimationFrame(frame);
    }
    function layout() {
        w = stage.clientWidth; h = stage.clientHeight;
        small = w<=800;
        travel = hero.offsetHeight-h;
        top = hero.getBoundingClientRect().top + scrollY;
        cx = w*(small?.59:.74);
        cy = small ? Math.min(189, Math.max(141,82+w*.17)) : h*.315;
        night.style.setProperty('--focus',cy+'px');
        distance = Math.hypot(w,h);
        ratio = Math.min(devicePixelRatio || 1, small ? 1.35 : 1, 1800/w, 1250/h);
        if (ctx && !reduce.matches) {
            canvas.width = Math.round(w*ratio); canvas.height = Math.round(h*ratio);
            ctx.setTransform(ratio,0,0,ratio,0,0);
            painted=true;
        }
        request();
    }
    let maskSource = '';
    function hullLoaded() {
        if (reduce.matches || !hull.naturalWidth || !CSS.supports('mask-image','url("")') || maskSource===hull.currentSrc) return;
        // Reuse the decoded WebP. A CSS request for the original URL could download it twice.
        const matte = document.createElement('canvas');
        matte.width = small ? 300 : 520;
        matte.height = Math.round(matte.width*809/1944);
        const c = matte.getContext('2d');
        if (!c) return;
        c.drawImage(hull,0,0,matte.width,matte.height);
        c.globalCompositeOperation = 'source-in';
        c.fillRect(0,0,matte.width,matte.height);
        try {
            mask.style.maskImage = 'url("'+matte.toDataURL()+'")';
            mask.style.display = 'block';
            maskSource=hull.currentSrc;
        } catch { mask.style.display='none' }
    }
    hull.addEventListener('load',hullLoaded);

    // Perspective projection: each star advances in depth and leaves a short exposure.
    function rush(depth, speed, opacity) {
        if (!ctx || reduce.matches) return;
        if (opacity < .005) {
            if (painted) {
                ctx.clearRect(0,0,w,h);
                for (let i=0;i<(small?60:180);i++) {
                    const star=stars[i];
                    ctx.fillStyle= i%7 ? '#bce2ff' : '#ffe5ae';
                    ctx.globalAlpha=.14+.084*star[3];
                    ctx.fillRect(star[2]*w, stars[i+1][2]*.49*h,1.35,1.35);
                }
                painted=false;
            }
            return;
        }
        painted = true;
        ctx.clearRect(0,0,w,h);
        const count = small ? 355 : stars.length;
        const radius = distance * (small?.59:.61);
        for (let group=0;group<8;group++) {
            ctx.beginPath();
            ctx.globalAlpha = opacity * [.98,.32,.54,.75,.41,.82,.39,.5][group];
            ctx.strokeStyle = ['#ecfcff','#5ea5ef','#e1efff','#9edbff','#afc6ed','#ffe0ac','#51bfff','#c8e9ff'][group];
            ctx.lineWidth = [1.32,.68,.72,.91,.59,.78,1.05,.68][group]*(small?.78:1);
            for (let i=group;i<count;i+=8) {
                const s=stars[i], z = .08 + 1-((s[2]+depth)%1);
                const k=radius/z, back=radius/(z+speed);
                const x=cx+s[0]*back, y=cy+s[1]*back;
                if (x<0 || x>w || y<0 || y>h) continue;
                ctx.moveTo(x,y); ctx.lineTo(cx+s[0]*k,cy+s[1]*k);
            }
            ctx.stroke();
        }
    }
    function frame(now) {
        raf=0;
        if (start==null) { start=now; hero.classList.add('launched') }
        const seconds = intro ? (now-start)/1000 : 4;
        const damp = 1-Math.exp(-Math.min(64,now-previous)/115);
        previous=now;
        const target = reduce.matches ? 0 : limit((scrollY-top)/(travel>30?travel:h));
        progress=target;
        if (target>.11) intro=false;
        px += (mx-px)*damp; py += (my-py)*damp;
        if (Math.abs(mx-px)<.001) px=mx;
        if (Math.abs(my-py)<.001) py=my;
        const t=intro?seconds:4;
        const fly = ramp(.38,2.22,t);
        const close = 1-(1-limit((t-.42)/1.82))**3;
        const brake = 1-ramp(.25,1.44,t);
        const dawn = ramp(1.62,2.42,t);
        const flash = dawn*(1-ramp(2.42,3.54,t));
        const forward = progress**1.55;
        const boost = ramp(.1,.94,progress);
        const lift = small?8:16;
        const x=reduce.matches?0:px, y=reduce.matches?0:py;
        canvas.style.transform = move(x*3,y*2);
        const size=.13+.87*close+forward*(travel>30?1.1:.48);
        const dx = x*28 + forward*w*.15;
        const dy = y*lift - forward*h*.2;
        station.style.transform = move(dx,dy)+' rotate('+(-12+12*fly+1.55*x-7*forward)+'deg) scale('+size+')';
        earth.style.transform = move(9*x+forward*w*.035, 6*y + (1-close)*.11*h+forward*h*.09)+' scale('+(1-.045*(1-close)+.19*forward)+')';
        night.style.opacity = .96*(1-ramp(.16,1.85,t));
        sun.style.transform = move(0,(1-dawn)*(small?10:21))+' scale('+(.49+.34*dawn+.6*flash)+')';
        sun.style.opacity = Math.min(1,.92*dawn+.25*flash);
        const sweep = ramp(1.97,3.31,t);
        glint.style.transform = 'translateX('+((t<3.31?.84-1.68*sweep:-.84+.52*(x+1))*100)+'%)';
        glint.style.opacity = t<3.31 ? Math.sin(Math.PI*sweep)*.85 : Math.abs(x)*.29;
        const depth = 1.7*(1-(1-limit(t/1.53))**2.25);
        rush(depth+.96*forward, .003+.15*brake+.115*boost, Math.max(brake**.6,boost*.86));
        if (t>=3.55 && !settled) {
            settled=true; intro=false;
            hero.classList.add('in-orbit');
        }
        if (!settled || px!==mx || py!==my) request();
    }
    function resetPointer() {mx=my=0; request()}
    hero.addEventListener('pointermove', e => {
        if (reduce.matches || !pointer.matches || e.pointerType==='touch' || station.classList.contains('held')) return;
        mx=limit(e.clientX/w)*2-1;my=limit(e.clientY/h)*2-1;
        request();
    },{passive:true});
    hero.addEventListener('pointerleave',resetPointer);
    addEventListener('scroll',request,{passive:true});
    addEventListener('resize',layout);
    reduce.addEventListener?.('change',()=>{intro=false;resetPointer();layout();hullLoaded()});
    function resume() {
        hero.classList.toggle('resting',!active || document.hidden);
        if (!active || document.hidden) {cancelAnimationFrame(raf);raf=0;intro=false}
        else request();
    }
    document.addEventListener('visibilitychange',resume);
    if ('IntersectionObserver' in window) {
        new IntersectionObserver(([entry])=>{active=entry.isIntersecting;resume()}).observe(hero);
    }
    layout();
    if (hull.complete) hullLoaded();
})();

/* Direct manipulation. No renderer, GPU buffers or extra frames before input. */
(() => {
    const rig=document.querySelector('.station-rig');
    if (!rig || !window.PointerEvent) return;
    const art=rig.querySelector('.ship-art'), img=art.querySelector('img');
    const pane=rig.querySelector('.ship-volume'), hint=rig.querySelector('.turn-hint span');
    const reduced=matchMedia('(prefers-reduced-motion: reduce)');
    const clamp=(n,lo,hi)=>Math.max(lo,Math.min(hi,n));
    const degrees=angle=>((angle%360)+360)%360;
    let yaw=0, tilt=0, velocity=0, raf=0, stopTime=0, prev=0, reset=null;
    let grab=null, touch=null, render, lastSource, active=false, angleNow=0;
    // Measure the rotation actually drawn, including the glide after release.
    // A signed, damped wake shrinks through zero on a direction change.
    let power=0, wake=0, lastYaw=0, sampled=0, phase=0;
    function coast(ms) {
        const dt=clamp(ms-sampled,5,80);
        const rate=(yaw-lastYaw)/dt;
        lastYaw=yaw;sampled=ms;
        if(reduced.matches || reset || render===null){power=wake=0;return}
        const target=Math.min(1,Math.sqrt(Math.abs(rate)*3.1));
        power+=(target-power)*(1-Math.exp(-dt/(target>power?40:112)));
        wake+=(Math.sign(rate)*target-wake)*(1-Math.exp(-dt/(target?53:146)));
        phase=(phase+dt*(.00085+.0012*power))%1;
        if(power<.012 && !target)power=wake=0;
    }
    const name=()=>{
        const fr=document.documentElement.lang!=='en';
        rig.setAttribute('aria-label',fr?'Rotation de la station spatiale':'Space station rotation');
        rig.setAttribute('aria-description',fr?'Glissez ou utilisez les flèches. Double-clic ou touche Début pour réinitialiser.':'Drag or use the arrow keys. Double-click or press Home to reset.');
        hint.textContent=fr?'Glisser pour tourner':'Drag to rotate';
    };
    rig.setAttribute('role','slider');
    rig.setAttribute('aria-valuemin','0');
    rig.setAttribute('aria-valuemax','360');
    rig.setAttribute('aria-valuenow','0');
    rig.setAttribute('aria-valuetext','0°');
    rig.tabIndex=0;
    name();
    document.addEventListener('portfolio:languagechange',name);
    function size() {
        const w=Math.min(1550,Math.ceil(rig.clientWidth*Math.min(devicePixelRatio,2.4)*1.28));
        if(w && pane.width!==w){
            pane.width=w;
            pane.height=Math.round(w*809/1944);
        }
    }
    function prepare() {
        if (render!==undefined || !img.naturalWidth) return;
        size();
        try {render=makeShip(pane,img)} catch {render=null}
        lastSource=img.currentSrc;
    }
    function paint() {
        const value=Math.round(degrees(yaw))%360;
        if(value!==angleNow){
            rig.setAttribute('aria-valuenow',String(value));
            rig.setAttribute('aria-valuetext',value+'°');
            angleNow=value;
        }
        active=Math.abs(yaw)>.0001 || Math.abs(tilt)>.0001 || power>0;
        if(active) prepare();
        if(render && active) {
            render(yaw,tilt,power,wake,phase);
            rig.classList.add('in-volume');
        } else {
            rig.classList.remove('in-volume');
        }
        if(!render && active){
            const r=yaw*Math.PI/180;
            const size=1/Math.sqrt(Math.cos(r)**2+4*Math.sin(r)**2);
            art.style.transform='rotate('+yaw+'deg) scale('+size+')';
        } else if(art.style.transform) art.style.removeProperty('transform');
    }
    function request() {
        if(!raf)raf=requestAnimationFrame(frame);
    }
    function frame(ms) {
        raf=0;
        if (reset) {
            const t=clamp((ms-reset.t)/365,0,1);
            yaw=reset.angle*(1-t)**3;tilt=reset.tilt*(1-t)**3;
            if(t===1){reset=null;yaw=tilt=0}
        } else if(!grab && Math.abs(velocity)>.004) {
            const dt=clamp(ms-prev,0,70);
            const decay=Math.exp(-dt/168);
            yaw+=velocity*168*(1-decay);
            velocity*=decay;
            if(ms>stopTime || Math.abs(velocity)<=.004)velocity=0;
        }
        prev=ms;
        coast(ms);
        paint();
        if(reset || (!grab && velocity) || (render && power))request();
    }
    function stop() {
        if(raf)cancelAnimationFrame(raf);
        raf=0;velocity=0;reset=null;
        lastYaw=yaw;sampled=performance.now();power=wake=0;
    }
    function home() {
        stop();
        const angle=degrees(yaw+180)-180;
        if(reduced.matches || (Math.abs(angle)<1 && Math.abs(tilt)<.15)) {
            yaw=tilt=lastYaw=0; paint();
        } else {
            reset={angle,tilt,t:performance.now()};
            request();
        }
    }
    function finish(cancel,e) {
        if(!grab || (e && grab.id!==e.pointerId))return;
        const g=grab;
        grab=null;
        rig.classList.remove('held');
        if(rig.hasPointerCapture(g.id))rig.releasePointerCapture(g.id);
        const now=performance.now();
        if(!cancel && g.moved && !reduced.matches && now-g.when<110) {
            velocity=clamp(g.speed,-.62,.62)*Math.exp(-Math.max(0,now-g.when-28)/34);
            if(Math.abs(velocity)<.005)velocity=0;
            prev=now;stopTime=now+1000;
        }
        if(!cancel && !g.moved && g.finger) {
            if(touch && now-touch.t<380 && Math.hypot(g.x-touch.x,g.y-touch.y)<24){
                touch=null;home();return;
            }
            touch={x:g.x,y:g.y,t:now};
        }else touch=null;
        if(g.moved)request();
    }
    rig.addEventListener('dragstart',e=>e.preventDefault());
    rig.addEventListener('blur',()=>rig.classList.remove('via-pointer'));
    rig.addEventListener('pointerdown', e=>{
        if(e.button!==0 || !e.isPrimary || grab)return;
        const glowing=power>0;
        stop();
        if(glowing)paint();
        rig.classList.add('via-pointer');
        if(e.pointerType==='mouse') {
            e.preventDefault();
            rig.focus({preventScroll:true});
        }
        const finger=e.pointerType==='touch';
        const width=rig.getBoundingClientRect().width;
        grab={id:e.pointerId,x:e.clientX,y:e.clientY,last:e.clientX,from:yaw,tilt,
              rate:clamp(235/width,.19,.88),speed:0,when:e.timeStamp,moved:false,finger};
        rig.setPointerCapture(e.pointerId);
        rig.classList.add('held');
        if(!finger)prepare();
    });
    rig.addEventListener('pointermove',e=>{
        if(!grab || e.pointerId!==grab.id)return;
        const g=grab;
        const dx=e.clientX-g.x,dy=e.clientY-g.y;
        if(!g.moved) {
            if(Math.hypot(dx,dy)<(g.finger?6:2))return;
            if(g.finger && Math.abs(dy)>=Math.abs(dx))return;
            g.moved=true;
        }
        const dt=Math.max(5,e.timeStamp-g.when);
        const speed=(e.clientX-g.last)*g.rate/dt;
        g.speed=dt>80?speed:.55*g.speed+.45*speed;
        g.last=e.clientX;g.when=e.timeStamp;
        yaw=g.from+dx*g.rate;
        if(!g.finger)tilt=clamp(g.tilt+dy*.044,-8,5.6);
        request();
    });
    rig.addEventListener('pointerup',e=>finish(false,e));
    for (const event of ['pointercancel','lostpointercapture'])rig.addEventListener(event,e=>finish(true,e));
    rig.addEventListener('dblclick',e=>{e.preventDefault();home()});
    rig.addEventListener('keydown',e=>{
        if(grab || e.altKey || e.ctrlKey || e.metaKey)return;
        rig.classList.remove('via-pointer');
        if(e.key==='Home' || e.key==='Escape' || e.key==='0') {
            e.preventDefault();home();return;
        }
        const sign={ArrowLeft:-1,ArrowRight:1,ArrowDown:-1,ArrowUp:1}[e.key];
        if(!sign && e.key!=='End')return;
        e.preventDefault();stop();
        yaw=e.key==='End'?359:yaw+sign*(e.shiftKey?45:15);
        if(sign && !reduced.matches) {
            power=e.shiftKey?.85:.5;
            wake=sign*power;
            request();
        }
        lastYaw=yaw;
        paint();
    });
    function interrupt() {
        finish(true);
        stop();
        if(active)paint();
    }
    addEventListener('blur',interrupt);
    document.addEventListener('visibilitychange',()=>{if(document.hidden)interrupt()});
    reduced.addEventListener?.('change',interrupt);
    addEventListener('resize',()=>{if(render){size();if(active)request()}});
    img.addEventListener('load',()=>{
        if(render && img.currentSrc!==lastSource) {
            lastSource=img.currentSrc;
            render.update(img);
            if(active)request();
        }else if(active && render===undefined) request();
    });
    pane.addEventListener('webglcontextlost',e=>{
        e.preventDefault();render=null;interrupt();rig.classList.remove('in-volume');
    });
    pane.addEventListener('webglcontextrestored',()=>{
        render=undefined;if(active)request();
    });
    // Share the renderer with the small station when Projects enters view.
    const dock=document.querySelector('.dock-window');
    if(dock)dock.makeShip=makeShip;
    /* Build the rotating station only after an interaction. All dimensions below
   are in a local coordinate system calibrated to the 1200 px station artwork. */
function makeShip(pane, image) {
    const gl=pane.getContext('webgl',{alpha:true,antialias:true,depth:true,powerPreference:'low-power'});
    if (!gl) return null;
    const program=gl.createProgram();
    function shader(type,source) {
        const sh=gl.createShader(type);
        gl.shaderSource(sh,source);
        gl.compileShader(sh);
        gl.attachShader(program,sh);
        gl.deleteShader(sh);
    }
    // Both passes use the hull projection and its depth buffer. The lights on
    // the far rim are hidden by the tower and trusses as the station turns.
    shader(gl.VERTEX_SHADER,`
        attribute vec3 p,n,uv;
        uniform vec2 angle,view;
        uniform mediump vec3 drive;
        varying vec3 tex,normal,at;
        vec3 spin(vec3 v){return vec3(angle.x*v.x+angle.y*v.z,v.y,angle.x*v.z-angle.y*v.x);}
        void main(){
            vec3 pos=p;
            vec2 shift=vec2(0.);
            tex=uv;
            normal=spin(n);
            if(uv.z<0.){
                float k=-uv.z;
                float speed=drive.x;
                float t=p.y;
                float band=n.y;
                float a=p.x, r=n.x, elevation=n.z;
                if(k>4.975){
                    // Soft billboards anchored to the rim and the inside collars.
                    shift=p.yz*band*(.68+.32*speed);
                    tex.xy=p.yz;
                    if(k>6.5){
                        r=74.+drive.z*328.;
                        tex.z=-7.-.98*drive.z;
                    }
                }else{
                    float width=32.;
                    if(k>3.5){
                        // The flecks accelerate away from each nozzle.
                        t=fract(drive.z+band);
                        r+=t*(band-.5)*53.;
                        elevation+=t*(fract(band*9.7)-.58)*119.;
                        shift=p.yz*(1.4+3.1*fract(band*3.5));
                        tex.xy=p.yz;
                        tex.z=-4.-.95*t;
                    }else{
                        if(k>1.5){
                            r+=t*band*.75;
                            elevation+=t*band*1.35;
                            width=7.;
                        }
                        tex.xy=p.yz;
                    }
                    a-=drive.y*t*(1.55+.012*band);
                    r+=t*(38.+19.*t)*speed;
                    if(k<3.5){
                        vec3 dir=spin(vec3(cos(a),0.,-sin(a)));
                        shift=normalize(vec2(-dir.z*view.x,dir.x))*p.z*width*(1.-.55*t);
                    }
                }
                pos=vec3(r*sin(a),elevation,r*cos(a));
            }
            vec3 s=spin(pos);
            at=s;
            float depth=dot(s.zy,view.yx);
            vec2 xy=vec2(s.x,s.z*view.x-s.y*view.y)+shift;
            xy=mat2(.9985,-.054,.054,.9985)*xy;
            float q=1.-depth/3540.;
            gl_Position=vec4((xy+vec2(0.,-13.)*q)/vec2(600.,-249.7),-depth/850.,q);
        }`);
    shader(gl.FRAGMENT_SHADER,
        `precision mediump float;
        varying vec3 tex,normal,at;
        uniform sampler2D skin;
        uniform vec3 drive;
        void main(){
            float power=drive.x;
            vec3 ice=vec3(.1,.76,1.);
            if(tex.z<0.){
                float k=-tex.z;
                float d=length(tex.xy);
                float light=0.;
                if(k>4.975){
                    float flare=max(0.,1.-abs(tex.x))*exp2(-abs(tex.y)*70.);
                    light=exp2(-d*7.)*1.6+exp2(-d*21.)*3.+flare*.82;
                    if(k>6.5)light*=power*.58*sin((k-7.)*3.2057);
                    else if(k>5.5)light*=.6;
                }else if(k>3.5){
                    light=max(0.,1.-d)*3.2*(5.-k)*power;
                }else{
                    float t=tex.x, y=abs(tex.y);
                    float core=exp2(-y*y*199.);
                    float haze=exp2(-y*5.5);
                    light=(1.-t)*(1.-.56*t)*(.68*haze+1.8*core);
                    if(k>1.5)light*=.5;
                    light*=smoothstep(.0,.13,abs(drive.y));
                }
                light*=power;
                vec3 rgb=ice*light+vec3(.7,.47,.3)*max(0.,light-.62);
                gl_FragColor=vec4(rgb,min(1.,light*.63));
                return;
            }`+
        ' vec3 N=normalize(normal); float x=at.x/520.; float z=at.z/520.;'+
        ' vec3 c=texture2D(skin,tex.xy).rgb;'+
        ' float b=dot(c,vec3(.30,.58,.12));'+
        ' float key=max(0.,dot(N,vec3(.83,.45,-.33)));'+
        ' float spec=pow(max(0.,dot(N,vec3(.78,.51,.36))),10.);'+
        ' float limb=smoothstep(.55,1.,x);'+
        ' float rim=smoothstep(.78,.97,x)*smoothstep(-.86,-.12,-z);'+
        ' float sun=limb*.84+rim*1.13+spec*.32;'+
        ' float lit=smoothstep(.28,.92,b);'+
        ' vec3 light=vec3(.66,.72,.84)+vec3(.53,.43,.27)*key+vec3(.13)*max(N.y,0.);'+
        ' light+=vec3(1.,.79,.52)*sun+vec3(.3,.31,.32)*lit;'+
        ' float metal=clamp(N.y,0.,1.);'+
        ' light*=1.-metal*.4*lit*(1.-limb);'+
        ' vec3 outColor=c*tex.z*light+vec3(1.,.67,.32)*(.025*key+sun*.075);'+
        ' outColor+=vec3(.85,.65,.38)*pow(max(0.,x),12.)*(.6+.4*metal);'+
        ` if(power>0.){
            // Cool reflected light on the metal beside the thrusters.
            float radius=length(at.xz/520.);
            float seam=1.-smoothstep(1.,6.,abs(at.y+11.));
            float edge=smoothstep(.94,.99,radius)*seam;
            float hub=(1.-smoothstep(.14,.18,radius))*(1.-smoothstep(2.,11.,abs(at.y-16.)));
            float beam=1.-smoothstep(.0,.125,abs(radius-(.14+.63*drive.z)));
            beam*=smoothstep(.14,.28,radius)*(1.-smoothstep(.68,.785,radius));
            outColor+=ice*power*(.44*edge+.61*hub+.11*radius*max(0.,N.y)+
                .46*power*beam*max(0.,N.y));
        }`+
        ' gl_FragColor=vec4(outColor,1.);'+
        '}');
    gl.linkProgram(program);
    if(!gl.getProgramParameter(program,gl.LINK_STATUS)) return null;
    gl.useProgram(program);
    const geo=[], ids=[], tau=2*Math.PI;
    const s=Math.sin,c=Math.cos;
    function pt(x,y,z,nx,ny,nz,u,v,k=1) {
        geo.push(x,y,z,nx,ny,nz,u/1200,v/499,k);
    }
    function join() {
        const i=geo.length/9-4;
        ids.push(i,i+1,i+2,i+1,i+3,i+2);
    }
    // A profile consists of radius, elevation, artwork row and local reflectance.
    // Revolve the profile. Separate normals give the bevels a sharp highlight.
    function lathe(rows,segments,tiles,material,X=0,Z=0) {
        for (let j=0;j<segments;j++) {
            const a=tau*j/segments, b=tau*(j+1)/segments;
            const face=Math.floor((j+.5)*tiles/segments+.5);
            for(let i=1;i<rows.length;i++) {
                const f=rows[i-1], t=rows[i], nx=f[1]-t[1], ny=t[0]-f[0];
                const length=Math.hypot(nx,ny)||1;
                for(let l=0;l<2;l++) {
                    const d=l?b:a;
                    const u=(d/tau*tiles-face)*2;
                    for(const r of [f,t]) {
                        const [tx,ty]=material(u,r,face);
                        pt(X+r[0]*s(d),r[1],Z+r[0]*c(d),nx*s(d)/length,ny/length,nx*c(d)/length,tx,ty,r[3]);
                    }
                }
                join();
            }
        }
    }
    lathe([[406,26,155],[413,29,334],[438,30,338],[443,26,341,.66],[453,26,345],
        [461,31,348],[498,30,358],[510,26,362],[514,21,366],[514,16,371],
        [513,15,373],[513,-10,395],[515,-11,397],[512,-20,406],[502,-27,413],
        [481,-30,414,.68],[414,-28,411,.65],[406,-24,405,.7]],216,6,(u,r,id)=>{
            const dx=u*(id%2?282:301)+(id%3-1)*12;
            const v=r[2]===155?332:r[2];
            return [600+dx,v-.055*dx-.00032*dx*dx];
        });
    lathe([[406,-24,154],[402,-19,151],[402,-8,144],[405,-6,141],
        [405,15,120],[402,18,117],[406,26,112]],216,9,(u,r)=>{
        const x=775+117*u;
        return [x,r[2]+.00035*(x-720)**2];
    });
    // Six truss corridors, each assembled from closed, chamfered sections.
    function brace(a,start,end,width,height,Y,k) {
        const edge=[[-.78,1,234],[.78,1,241],[1,.74,243],[1,-.8,255],[.72,-1,257],
            [-.72,-1,257],[-1,-.8,255],[-1,.74,243],[-.78,1,234]];
        for(let i=1;i<edge.length;i++) {
            const A=edge[i-1],B=edge[i];
            const nx=A[1]-B[1], ny=B[0]-A[0];
            for (const z of [start,end]) for (const e of [A,B]) {
                const x=width*e[0], dx=(z-66)*.566;
                pt(c(a)*x+s(a)*z,Y+height*e[1],c(a)*z-s(a)*x,nx*c(a),ny,-nx*s(a),
                   691+dx,e[2]+dx*.128,k);
            }
            join();
        }
    }
    for (let i=0;i<6;i++) {
        const a=tau*i/6;
        brace(a,64,420,18,10,0,1.1);
        brace(a,71,100,21,12,0,.68);
        brace(a,367,396,20,12,0,.78);
        brace(a,395,428,23,17,0,.94);
        brace(a,80,411,6,2,11,.58);
    }
    // Central docking hub, observation decks, antennae and keel.
    const tube=(u,r)=>[600+u*Math.min(r[0]*.78,50),r[2]];
    lathe([[4,236,36],[6,194,44],[12,191,51],[13,173,68],[19,164,76],[19,151,87],
        [24,146,97],[24,131,109],[38,125,120],[40,122,124],[38,117,127],[34,116,132],
        [34,67,179],[39,65,182],[39,59,188],[33,57,191],[34,45,199],[61,44,201],
        [69,38,207],[69,18,227],[75,16,230],[85,11,237],[85,-13,271],[80,-18,277],
        [66,-20,283],[65,-26,286],[57,-31,291],[57,-39,298],[46,-42,304],[42,-61,313],
        [38,-68,318],[40,-83,311],[32,-89,315],[30,-146,303],[43,-149,305],[43,-170,316],
        [40,-175,423],[35,-195,436],[23,-206,444],[13,-208,445],[10,-248,469],[3,-253,473]],
        54,3,tube);
    for(let i=0;i<4;i++){
        const a=i*tau/4+.37;
        lathe([[1,205,44],[3,182,54],[3,154,88],[4,149,93],[4,114,130]],
            8,2,(u,r)=>[594+4*u,r[2]],38*s(a),38*c(a));
    }
    const trim=(u,r)=>[685+12*u,r[2]];
    for(let i=0;i<24;i++) {
        const a=i*tau/24;
        if(i%3===0)lathe([[1,43,123],[5,34,136],[5,24,142]],6,1,trim,481*s(a),481*c(a));
        lathe([[4,-25,142],[5,-38,129],[3,-41,120]],6,1,trim,483*s(a),483*c(a));
    }
    const count=ids.length;
    // The ribbons, sparks and lens glows share one static mesh. The GPU
    // bends it with the signed angular speed, without uploading new buffers.
    function strip(a,kind,radius,band,y,steps=1){
        const i=geo.length/9;
        for(let j=0;j<=steps;j++){
            const t=steps===1?2*j-1:j/steps;
            for(const side of [-1,1])geo.push(a,t,side,radius,band,y,0,0,-kind);
            if(j){
                const v=i+2*j;
                ids.push(v-2,v-1,v,v,v-1,v+1);
            }
        }
    }
    for(let i=0;i<6;i++){
        const a=i*tau/6;
        strip(a,6,400,31,31);
        strip(a,7,0,26,15);
        if(i%2)continue;
        strip(a,5,519,72,32);
        strip(a,1,519,0,32,48);
        strip(a,2,519,-18,31,36);
        strip(a,3,519,18,33,36);
        for(let j=0;j<19;j++)strip(a,4,520,(j*.618+i*.27)%1,32);
    }
    const attrib=gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER,attrib);
    gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(geo),gl.STATIC_DRAW);
    ['p','n','uv'].forEach((name,i)=>{
        const loc=gl.getAttribLocation(program,name);
        gl.enableVertexAttribArray(loc);
        gl.vertexAttribPointer(loc,3,gl.FLOAT,false,36,i*12);
    });
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(ids),gl.STATIC_DRAW);
    gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
    gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,image);
    gl.enable(gl.DEPTH_TEST);
    const orbit=gl.getUniformLocation(program,'angle'),view=gl.getUniformLocation(program,'view');
    const drive=gl.getUniformLocation(program,'drive');
    function draw(degrees,tilt,power=0,wake=0,phase=0) {
        if(gl.isContextLost())return;
        const yaw=degrees*Math.PI/180, pitch=.269+tilt*Math.PI/180;
        gl.viewport(0,0,pane.width,pane.height);
        gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
        gl.uniform2f(orbit,c(yaw),s(yaw));
        gl.uniform2f(view,s(pitch),c(pitch));
        gl.uniform3f(drive,power,wake,phase);
        gl.drawElements(gl.TRIANGLES,count,gl.UNSIGNED_SHORT,0);
        if(power>0){
            gl.depthMask(false);
            gl.enable(gl.BLEND);
            gl.blendFuncSeparate(gl.ONE,gl.ONE,gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
            gl.drawElements(gl.TRIANGLES,ids.length-count,gl.UNSIGNED_SHORT,count*2);
            gl.disable(gl.BLEND);
            gl.depthMask(true);
        }
    }
    draw.update=img=>gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,img);
    return draw;
}

})();

(() => {
    const logo=document.querySelector('.nav .logo');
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

;(()=>{
  // Keep the first render focused on the visible hero. Deep links and
  // early scrolling initialize the route immediately.
  let started=false;
  function startJourney(){
  if(started)return;
  started=true;
  removeEventListener('scroll',startJourney);
  const main=document.querySelector('main#top'), $=q=>main.querySelector(q);
  const skills=$('#expertise'), career=$('#parcours'), projects=$('#projets-personnels'), contact=$('#contact');
  const sections=[skills,career,projects,contact],reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const original=$('.ship-art img');
  // Leave the opening image and the no-motion version free of extra requests.
  function panorama(){
    if(reduced.matches || !(scrollY>0 || location.hash && location.hash!=='#top'))return;
    removeEventListener('scroll',panorama);
    reduced.removeEventListener?.('change',panorama);
    const css=document.createElement('link'), effects=document.createElement('script');
    css.rel='stylesheet';css.href='orbital/panorama.css?v=2';
    effects.src='orbital/panorama.js?v=4';
    document.head.append(css,effects);
  }
  addEventListener('scroll',panorama,{passive:true});
  reduced.addEventListener?.('change',panorama);
  panorama();

/* Activated only as the visitor approaches the illustrated sections. */
;(() => {
  const sky=document.querySelector('.sky-map');
  const world=document.querySelector('.atlas-stage');
  if(!sky||!world||!('IntersectionObserver' in window)||!Element.prototype.animate)return;
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const ns='http://www.w3.org/2000/svg';
  function make(parent,type,attrs){
    const e=document.createElementNS(ns,type);
    for(const k in attrs)e.setAttribute(k,attrs[k]);
    parent.append(e);
    return e;
  }
  function stars(){
    const links=sky.firstElementChild, dots=sky.querySelector('.nodes');
    const points=Array.from(dots.children,c=>[+c.getAttribute('cx'),+c.getAttribute('cy')]);
    const edges=[];
    for(const path of links.children){
      const ids=path.getAttribute('d').split(/[ML]/).slice(1).map(pair=>{
        const [x,y]=pair.split(' ').map(Number);
        return points.findIndex(p=>p[0]===x&&p[1]===y);
      });
      for(let j=1;j<ids.length;j++){
        const a=ids[j-1],b=ids[j];
        const d=Math.hypot(points[a][0]-points[b][0],points[a][1]-points[b][1]);
        edges.push([a,b,d]);
      }
    }
    // Light branches at each connection, taking the shortest route to a star.
    const arrival=points.map(()=>Infinity);arrival[0]=0;
    for(let i=1;i<points.length;i++){
      for(const [a,b,d] of edges){
        arrival[b]=Math.min(arrival[b],arrival[a]+d);
        arrival[a]=Math.min(arrival[a],arrival[b]+d);
      }
    }
    const speed=2.38/Math.max(...arrival);
    const defs=make(sky,'defs',{});
    const halo=make(defs,'radialGradient',{id:'stellar-halo'});
    for(const [offset,c] of [[0,'#ffffff'],['10%','#d2ffffe5'],['32%','#54ecffa0'],['100%','#29c2ff00']])
      make(halo,'stop',{offset,'stop-color':c});
    const rays=make(sky,'g',{class:'tracing'});
    sky.insertBefore(rays,dots);
    for(let [a,b,d] of edges){
      if(arrival[a]>arrival[b])[a,b]=[b,a];
      const p=make(rays,'path',{d:'M'+points[a]+'L'+points[b],pathLength:1});
      p.style.setProperty('--when',(.12+arrival[a]*speed).toFixed(3)+'s');
      p.style.setProperty('--span',(d*speed).toFixed(3)+'s');
    }
    for(const [i,[x,y]] of points.entries()){
      const star=dots.children[i],at=(.12+arrival[i]*speed).toFixed(3)+'s';
      const size=+star.getAttribute('r');
      star.style.setProperty('--when',at);
      const group=make(sky,'g',{transform:'translate('+x+' '+y+')'});
      const glint=make(group,'g',{class:'nova'});
      glint.style.setProperty('--when',at);
      make(glint,'circle',{r:size*6.9,style:'fill:url(#stellar-halo)'});
      if(size>=2.4){
        make(glint,'path',{d:'M0 -19 Q1 -1 16 0 Q1 1 0 19 Q-1 1 -16 0 Q-1 -1 0 -19',class:'ray-star'});
        glint.style.setProperty('--pause',(.68+size*.22).toFixed(3)+'s');
        glint.classList.add('bright');
      }
    }
    for(const i of [0,1,2]){
      const ray=make(sky,'path',{d:links.children[i].getAttribute('d'),class:'starlight',pathLength:100});
      ray.style.setProperty('--delay',[3.5,4.24,5.08][i]+'s');
    }
    sky.classList.add('mapped');
    return [];
  }
  function satellites(){
    // Circular Kepler orbits tilted to the line of sight. Units are
    // planet radii. One light source stays fixed in the upper right.
    const moons=world.querySelectorAll('.small-world');
    const paths=[[2.41,.335,-.145,3.985,.34],[2.57,.304,.019,.88,.225],[2.76,.239,-.248,2.4,.162]];
    return paths.map(([r,slope,angle,phase,diam],i)=>{
      const frames=[],n=112;
      const c=Math.cos(angle),s=Math.sin(angle);
      for(let j=0;j<=n;j++){
        const t=phase+j*2*Math.PI/n;
        const x=r*Math.cos(t),y=r*slope*Math.sin(t);
        const z=r*Math.sqrt(1-slope*slope)*Math.sin(t);
        const scale=1/(1-z*.046);
        const dx=(c*x-s*y)*scale,dy=(s*x+c*y)*scale;
        // A body's own diameter is the translation unit, so a resize
        // does not change the phase of a moon in mid-transit.
        frames.push({
          transform:'translate3d('+(100*dx/diam-50).toFixed(3)+'%,'+(100*dy/diam-50).toFixed(3)+'%,0) scale('+scale.toFixed(5)+')',
          opacity:Math.max(0,Math.min(1,(2.50-Math.abs(dx))/.26)),
          zIndex:z>0?7+i:i
        });
      }
      const m=moons[i];
      m.style.width=100*diam/5.05+'%';
      m.style.transform=frames[0].transform;
      m.style.zIndex=frames[0].zIndex;
      return m.animate(frames,{duration:23100*(r/2.41)**1.5,iterations:Infinity,easing:'linear'});
    });
  }
  const scenes=new Map([[sky,{init:stars}],[world,{init:satellites}]]);
  function update(){
    for(const [target,slot] of scenes){
      const play=slot.inView&&!document.hidden&&!reduced.matches;
      if(play&&!slot.animations)slot.animations=slot.init();
      if(play===slot.active)continue;
      slot.active=play;
      target.closest('section').classList.toggle('passage-active',!!play);
      for(const a of slot.animations||[]){
        if(play)a.play();
        else {a.pause();if(reduced.matches)a.currentTime=0}
      }
    }
  }
  const observer=new IntersectionObserver(events=>{
    for(const event of events){
      const state=scenes.get(event.target);
      state.inView=event.isIntersecting&&event.intersectionRatio>=(state.inView ? .01 : .23);
    }
    update();
  },{threshold:[0,.01,.23]});
  sky.classList.add('survey');
  for(const target of scenes.keys())observer.observe(target);
  reduced.addEventListener?.('change',update);
  document.addEventListener('visibilitychange',update);
})();

  function show(el){
    for(const im of el.querySelectorAll('img[data-scene]')){
      im.src=im.dataset.scene==='station'?original.currentSrc||original.src:im.dataset.scene;
      im.removeAttribute('data-scene');
    }
    if(el===projects){
      const imgs=[$('.veil'),original,$('.dawn'),$('.atlas')];
      const set=()=>el.querySelectorAll('.personal-project-tiles i').forEach((tile,i)=>{
        const src=imgs[i]===original?original.currentSrc||original.src:imgs[i].dataset.scene||imgs[i].src;
        if(src)tile.style.backgroundImage='url("'+src+'")';
      });
      set();
    }
  }
  // Request the new scenery only as it approaches the viewport.
  if('IntersectionObserver' in window){
    const lazy=new IntersectionObserver(entries=>{
      for(const entry of entries)if(entry.isIntersecting){
        show(entry.target);lazy.unobserve(entry.target);
      }
    },{rootMargin:'320px 0px'});
    const watch=()=>{sections.forEach(s=>lazy.observe(s));removeEventListener('scroll',watch)};
    if(scrollY>0 || location.hash && location.hash!=='#top' || skills.offsetTop<innerHeight)watch();
    else addEventListener('scroll',watch,{passive:true});
  }else sections.forEach(show);

  const ns='http://www.w3.org/2000/svg';
  function svg(parent,type,attrs){
    const elem=document.createElementNS(ns,type);
    for(const key in attrs)elem.setAttribute(key,attrs[key]);
    parent.append(elem);
    return elem;
  }
  const rail=svg(main,'svg',{class:'thread','aria-hidden':true,focusable:false});
  const defs=svg(rail,'defs',{}),clip=svg(defs,'clipPath',{id:'journey-cut'});
  const windowRect=svg(clip,'rect',{x:0,y:0,width:'100%'});
  const dots=svg(defs,'radialGradient',{id:'journey-light'});
  for(const [p,c] of [[0,'#efffff'],[.15,'#99f7ff'],[.38,'#4cdefc6b'],[1,'#00c7ff00']])svg(dots,'stop',{offset:p,'stop-color':c});
  const route=svg(defs,'path',{id:'journey-line'});
  svg(rail,'use',{href:'#journey-line',class:'track'});
  const luminous=svg(rail,'g',{'clip-path':'url(#journey-cut)'});
  for(const cls of ['wake bloom','wake'])svg(luminous,'use',{href:'#journey-line',class:cls});
  const icons=svg(rail,'g',{}),pin=svg(rail,'g',{});
  svg(pin,'circle',{r:16,fill:'url(#journey-light)'});
  svg(pin,'circle',{r:2.9,class:'ping'});
  const beacons=[];
  const planets=['#65ceef','#db9067','#cebd8b','#99c3da','#a48df9'];
  planets.forEach((color,i)=>{
    const g=svg(defs,'radialGradient',{id:'jp-world-'+i,cx:'.78',cy:'.21',r:'.8'});
    [ [0,'#fff5db'],[.23,color],[.52,color+'dc'],[.67,'#213448'],[1,'#091625'] ].forEach(([p,c])=>svg(g,'stop',{offset:p,'stop-color':c}));
  });
  const point=(el)=>{
    let x=0,y=0;
    for(let n=el;n&&n!==main;n=n.offsetParent){x+=n.offsetLeft;y+=n.offsetTop}
    return {x,y,w:el.offsetWidth,h:el.offsetHeight};
  };
  const charts=[...skills.querySelectorAll('.item-art')];
  const bars=[...skills.querySelectorAll('.data-art>i')];
  let frame=0,dirty=true,first,end,height,screen,table,anchor,previous=-1,chartPos;
  // Continue the cyan route around the contact details and into the sun.
  const scene=$('.dawn-scene'),source=$('.dawn-source');
  const pulse=svg(contact,'svg',{class:'dawn-pulse','aria-hidden':true,focusable:false});
  const spectrum=svg(svg(pulse,'defs',{}),'linearGradient',{id:'sun-spectrum',x2:0,y2:'100%'});
  for(const [offset,c] of [[0,'#83ecff'],[.56,'#ecffff'],[1,'#ffb666']]){
    svg(spectrum,'stop',{offset,'stop-color':c});
  }
  const beams=['trail','ray'].map(cls=>svg(pulse,'path',{class:cls,pathLength:100}));
  let arrival=0,sunlit=false;
  function aimLight(a,width){
    // Offset coordinates ignore the animated translation of the scene.
    const from=a.x+a.w, y=a.y+a.h/2-anchor;
    const sun=point(source), sx=sun.x,sy=sun.y-anchor;
    const edge=Math.min(width-10,Math.max(sx+22,width/2+228));
    const turn=Math.round(y+(sy-y)*.51);
    const path='M'+from+' '+y+' C'+edge+' '+y+' '+edge+' '+(y+12)+' '+edge+' '+turn+
      ' S'+sx+' '+(sy-30)+' '+sx+' '+sy;
    for(const beam of beams)beam.setAttribute('d',path);
    arrival=Math.min(scene.offsetHeight*.345,screen*.24);
  }
  function illuminate(remaining){
    const still=reduced.matches;
    const next=!still && remaining<=arrival+(sunlit?24:0);
    if(next!==sunlit){
      sunlit=next;
      contact.classList.toggle('sun-up',sunlit);
    }
    const distance=still?0:Math.max(0,remaining-arrival-24);
    scene.style.setProperty('--sun-lift',Math.min(96,distance*.25).toFixed(1)+'px');
    scene.style.setProperty('--twilight',(.23*Math.max(0,1-distance/156)).toFixed(3));
  }
  function geometry(){
    const width=main.clientWidth,small=width<=800, left=point($('.expertise .section-inner')).x;
    first=skills.offsetTop-38;
    screen=innerHeight;anchor=contact.offsetTop;
    chartPos=charts.map(point);
    const lane=Math.max(9,Math.round(left*.47)), side=Math.max(6,Math.round(left*.31));
    const a=point($('.closing-copy .button.primary'));
    end=a.y+a.h/2-first;
    aimLight(a,width);
    height=Math.ceil(end+20);
    const planetTop=point($('.journey-heading .section-lead'));
    const mapTop=point($('.section-top .section-lead'));
    skills.style.setProperty('--map-top',(mapTop.y+mapTop.h-skills.offsetTop+8)+'px');
    career.style.setProperty('--planet-top',(planetTop.y+planetTop.h-career.offsetTop+2)+'px');
    rail.style.top=first+'px';rail.setAttribute('width',width);rail.setAttribute('height',height);
    icons.replaceChildren();beacons.length=0;
    let x=width*.47,y=0,d='M'+x+' 0';
    table=[{x,y}];
    svg(icons,'circle',{cx:x,cy:y,r:3,class:'stop'});
    // Sample the cubic directly. Repeated SVG length queries can force
    // a full path calculation for each point on small devices.
    function cubic(ax,ay,bx,by,to,at){
      d+=' C'+ax+' '+ay+' '+bx+' '+by+' '+to+' '+at;
      for(let j=1;j<=32;j++){
        const t=j/32,s=1-t,p=s*s*s,q=3*s*s*t,r=3*s*t*t,k=t*t*t;
        table.push({x:p*x+q*ax+r*bx+k*to,y:p*y+q*ay+r*by+k*at});
      }
      x=to;y=at;
    }
    function bend(to,at){
      const dy=Math.max(0,at-y);
      cubic(x,y+dy*.48,to,at-dy*.48,to,at);
    }
    function stop(section){
      const k=point(section.querySelector('.eyebrow'));
      bend(lane,k.y-first+k.h*.5);
      svg(icons,'circle',{cx:x,cy:y,r:small?3.5:5,class:'stop'});
      svg(icons,'circle',{cx:x,cy:y,r:small?1.35:2,fill:'#b7f4ff'});
    }
    bend(lane,small?96:116);stop(skills);
    bend(side,point($('.expertise-grid')).y-first+25);
    bend(lane,skills.offsetTop+skills.offsetHeight-first-24);
    stop(career);
    const line=point($('.timeline')),px=line.x+(small?13:line.w*.28);
    bend(side,line.y-first-(small?116:84));
    [...career.querySelectorAll('.timeline article')].forEach((el,i)=>{
      const row=point(el);
      const target=px+(small?0:[0,-12,9,-7,0][i]);
      bend(target,row.y-first+(small?31:52));
      const size=(small?10:17)*[1.09,.77,1.04,.7,.95][i];
      const group=svg(icons,'g',{transform:'translate('+x+','+y+')'});
      beacons.push({group,y});
      group.style.setProperty('--tone',planets[i]);
      svg(group,'circle',{class:'beacon-halo',r:size*2.35,opacity:0,fill:'url(#journey-light)'});
      svg(group,'circle',{class:'beacon-wave',r:size+2,opacity:0,fill:'none'});
      svg(group,'circle',{r:size+4,class:'orbit',opacity:'.36'});
      svg(group,'circle',{class:'planet',r:size,fill:'url(#jp-world-'+i+')'});
      if(i===2 || i===4)svg(group,'ellipse',{class:'orbit',rx:size*1.6,ry:size*.34,transform:'rotate(-19)'});
    });
    bend(px,line.y+line.h-first+6);
    stop(projects);
    bend(side,point($('.personal-project-card')).y-first+67);
    bend(lane,anchor-first-18);
    bend(side,end-(small?43:91));
    cubic(side,end,a.x*.66,end,a.x-2,end);
    route.setAttribute('d',d);
    previous=-1;
  }
  function draw(){
    frame=0;
    if(dirty){geometry();dirty=false}
    const bottom=Math.max(1,document.documentElement.scrollHeight-screen);
    const remaining=Math.max(0,bottom-scrollY);
    // Finish the last bend while the horizon is in view. Keep the sky
    // responsive even when the path has reached its endpoint.
    const gap=Math.max(0,remaining-arrival);
    const desired=Math.min(end-gap*.62,scrollY+.68*screen-first);
    const final=1-Math.min(1,gap/(.32*screen));
    const q=reduced.matches||gap===0?end:Math.max(0,desired+(end-desired)*final);
    if(scrollY+screen>anchor-100 || sunlit || reduced.matches)illuminate(remaining);
    if(previous===q)return;
    // Pulse on contact with a marker. Skip long jumps and layout changes.
    for(const mark of beacons){
      if(previous<0 || Math.abs(q-previous)>screen*.6 || reduced.matches){
        mark.group.classList.remove('lit');
      }else if(previous<mark.y && q>=mark.y){
        mark.group.classList.add('lit');
      }else if(q<mark.y-12){
        mark.group.classList.remove('lit');
      }
    }
    previous=q;
    if(scrollY<=career.offsetTop || reduced.matches){
      const progress=chartPos.map(p=>reduced.matches?1:Math.max(0,Math.min(1,(scrollY+.93*screen-p.y)/(.36*screen+p.h))));
      bars.forEach((bar,i)=>bar.style.setProperty('--sm-bar',Math.max(.15,Math.min(1,progress[0]*1.55-i*.11)).toFixed(3)));
      charts[1].style.setProperty('--sm-ai',progress[1]);
      charts[1].style.setProperty('--orbit-angle',(progress[1]*44-15).toFixed(2)+'deg');
      charts[2].style.setProperty('--sm-signal',progress[2]);
    }
    windowRect.setAttribute('height',q>=end?height:q+1);
    pin.style.display=q>0 && !reduced.matches?'':'none';
    let lo=0,hi=table.length-1;
    while(hi-lo>1){let i=(hi+lo)>>1;if(table[i].y<q)lo=i;else hi=i}
    const a=table[lo],b=table[hi],t=(q-a.y)/Math.max(.00001,b.y-a.y);
    const x=q>=end?table.at(-1).x:a.x+(b.x-a.x)*t;
    pin.setAttribute('transform','translate('+x+','+q+')');

  }
  function schedule(){if(!frame)frame=requestAnimationFrame(draw)}
  function measure(){dirty=true;schedule()}
  if('ResizeObserver'in window){
    const ro=new ResizeObserver(measure);
    for(const el of [main,...sections,$('.hero')])ro.observe(el);
  }
  addEventListener('resize',measure);
  addEventListener('pageshow',measure);
  addEventListener('scroll',schedule,{passive:true});
  document.addEventListener('portfolio:languagechange',measure);
  reduced.addEventListener?.('change',measure);
  measure();
  }
  if(scrollY>0 || location.hash && location.hash!=='#top')startJourney();
  else {
    addEventListener('scroll',startJourney,{passive:true});
    const later=()=>setTimeout(startJourney,480);
    if(document.readyState==='complete')later();
    else addEventListener('load',later,{once:true});
  }
})();

;(() => {
    const bar=document.querySelector('.nav');
    const menu=bar?.querySelector('nav:not(.mobile-site-menu)');
    if(!menu || bar.querySelector('.voy-progress'))return;
    const items=[...menu.querySelectorAll('a[href^="#"]')].map(link=>({
        link,section:document.getElementById(link.hash.slice(1)),
        mobile:bar.querySelector('.mobile-site-menu a[href="'+link.hash+'"]')
    })).filter(item=>item.section);
    if(!items.length)return;
    function ornament(host,name){
        const el=document.createElement('i');
        el.className=name;
        el.setAttribute('aria-hidden','true');
        host.append(el);
        return el;
    }
    const marker=ornament(menu,'voy-point');
    const progress=ornament(bar,'voy-progress');
    let active=-1,frame=0,dirty=true,end=0,threshold=0;
    function update(){
        frame=0;
        const y=scrollY;
        if(dirty){
            threshold=Math.max(100,innerHeight*.38);
            end=document.documentElement.scrollHeight-innerHeight;
            for(const item of items){
                item.top=item.section.getBoundingClientRect().top+y;
                item.center=item.link.offsetLeft+item.link.offsetWidth/2;
            }
        }
        let next=0;
        for(let i=1;i<items.length;i++)if(items[i].top<=y+threshold)next=i;
        if(end>0 && y>=end-1)next=items.length-1;
        if(active!==next || dirty){
            marker.style.transform='translateX('+items[next].center+'px)';
            if(active!==next){
                items.forEach(({link,mobile},i)=>{
                    for(const a of [link,mobile])if(a){
                        if(i===next)a.setAttribute('aria-current','location');
                        else a.removeAttribute('aria-current');
                    }
                });
                active=next;
            }
            dirty=false;
        }
        progress.style.transform='scaleX('+(end>0?Math.max(0,Math.min(1,y/end)):0)+')';
    }
    function schedule(){if(!frame)frame=requestAnimationFrame(update)}
    function measure(){dirty=true;schedule()}
    addEventListener('scroll',schedule,{passive:true});
    addEventListener('resize',measure);
    addEventListener('pageshow',measure);
    document.addEventListener('portfolio:languagechange',measure);
    if('ResizeObserver' in window){
        const sizes=new ResizeObserver(measure);
        sizes.observe(menu);
        items.forEach(({section})=>sizes.observe(section));
    }
    schedule();

    // Offset only the visual position. Native links keep focus and activation.
    const fine=matchMedia('(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)');
    for(const a of document.querySelectorAll('.button.primary,.nav-contact,.personal-project-link')){
        let rect;
        function reset(){
            if(!rect)return;
            rect=null;
            a.style.removeProperty('--mx');
            a.style.removeProperty('--my');
        }
        function pull(e){
            if(!fine.matches || e.pointerType==='touch' || e.buttons)return;
            if(!rect)rect=a.getBoundingClientRect();
            const amount=(p,size,max)=>Math.max(-1,Math.min(1,p*2/size-1))*max;
            a.style.setProperty('--mx',amount(e.clientX-rect.left,rect.width,4).toFixed(1)+'px');
            a.style.setProperty('--my',amount(e.clientY-rect.top,rect.height,2).toFixed(1)+'px');
        }
        a.classList.add('voy-magnet');
        a.addEventListener('pointermove',pull,{passive:true});
        a.addEventListener('pointerleave',reset);
        a.addEventListener('pointercancel',reset);
        a.addEventListener('pointerdown',reset);
        fine.addEventListener?.('change',reset);
        addEventListener('blur',reset);
    }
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
