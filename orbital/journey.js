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
    css.rel='stylesheet';css.href='orbital/panorama.css?v=1';
    effects.src='orbital/panorama.js?v=1';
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
  document.querySelector('#language').addEventListener('click',measure);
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
    bar.querySelector('#language')?.addEventListener('click',measure);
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
