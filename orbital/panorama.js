;(()=>{
  // Avoid injecting unstyled canvases if the script wins the network race.
  const sheet=document.querySelector('link[href^="orbital/panorama.css"]');
  if(sheet&&!sheet.sheet)sheet.addEventListener('load',activate,{once:true});
  else activate();
  function activate(){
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

// The berths and shuttles share the same camera pitch and perspective
// as the station mesh. Advance time only when the dock is visible.
;(()=>{
  const dock=document.querySelector('.dock-window');
  if(!dock||!window.IntersectionObserver)return;
  const still=matchMedia('(prefers-reduced-motion: reduce)');
  const stage=document.createElement('div'),image=dock.querySelector('img');
  const canvas=document.createElement('canvas');
  stage.className='harbor';
  stage.append(canvas);dock.append(stage);
  const el=(host,name,cls,attrs={})=>{
    const node=document.createElementNS('http://www.w3.org/2000/svg',name);
    node.setAttribute('class',cls);
    for(const k in attrs)node.setAttribute(k,attrs[k]);
    host.append(node);return node;
  };
  const layer=el(stage,'svg','berths',{viewBox:'0 0 1200 499',focusable:false});
  const defs=el(layer,'defs','');
  function ramp(type,id,stops){
    const g=el(defs,type,'',{id});
    stops.forEach(([offset,color])=>el(g,'stop','',{offset,'stop-color':color}));
  }
  ramp('radialGradient','port-star',[[0,'white'],[.09,'#f3ffff'],[.2,'#90eeffcf'],[.5,'#00b3fc59'],[1,'#059bff00']]);
  ramp('linearGradient','blue-tail',[[0,'#1c89ff00'],[.69,'#40dfff88'],[.96,'#efffff']]);
  const lights=Array.from({length:6},()=>el(layer,'circle','',{r:30,fill:'url(#port-star)'}));
  const flights=[0,1].map(()=>{
    const obj=el(layer,'g','');
    const jet=el(obj,'path','',{d:'M-119 -9L-17 -12V-5ZM-116 9L-17 12V5Z',fill:'url(#blue-tail)'});
    el(obj,'path','',{d:'M-27 -17L11 -6L34 0L11 6L-27 17L-18 5V-5Z',fill:'#445a76',stroke:'#040b19','stroke-width':2});
    el(obj,'path','',{d:'M-26 -16L12 -5L33 0L-16 0L-20 -5L-9 -6ZM-20 15L12 5L-13 9Z',fill:'#f0f4eb'});
    el(obj,'path','',{d:'M-4 -5L14 -2L23 0L10 3L-2 2L5 0Z',fill:'#0c2443'});
    el(obj,'path','',{d:'M-7 -4L10 -3L5 0L-8 0Z',fill:'#87f3ff'});
    el(obj,'path','',{d:'M-19 -10V-5M-19 6V10',stroke:'#dcffff','stroke-width':5});
    el(obj,'circle','',{cx:-19,r:25,fill:'url(#port-star)',opacity:.79});
    return {obj,jet};
  });
  const {sin,cos,min,max}=Math;
  const clamp=x=>max(0,min(1,x));
  let draw, visible=false, frame=0, time=0, last=-1, step=33;
  function size(){
    const w=min(960,Math.round(dock.clientWidth*.93*min(1.65,devicePixelRatio)));
    if(canvas.width!==w){canvas.width=w;canvas.height=Math.round(w*499/1200)}
    step=w<550?41:32;
  }
  function berth(theta){
    const x=516*sin(theta),z=516*cos(theta),y=z*.266-26;
    const q=1-(z*.964+7)/3540;
    return [600+(.9985*x+.054*y)/q,236.7+(.9985*y-.054*x)/q];
  }
  function paint(now){
    frame=0;
    if(document.hidden||!visible||still.matches){
      stop();
      return;
    }
    if(last<0 || now-last>=step){
      if(last>=0)time+=min(100,now-last)*.001;
      last=now;
      const t=time%18,yaw=t*(360/54)-35;
      const light=clamp(t*1.18+.08)*clamp((18-t)*2);
      if(draw)draw(time*(360/54)-35,0,light*(.48+.165*sin(time*1.88)),0,(time*.23)%1);
      const positions=lights.map((node,k)=>{
        const theta=(yaw+60*k)*Math.PI/180;
        const [x,y]=berth(theta);
        node.setAttribute('cx',x);node.setAttribute('cy',y);
        node.setAttribute('opacity',clamp((t-.18*k)*2)*(.51+.2*sin(time*2.9-k*1.8))*(.8+.2*cos(theta))*clamp(18-t));
        return [x,y];
      });
      flights.forEach(({obj,jet},i)=>{
        const p=clamp((t-(i?3.9:.12))/(i?4.4:3.85));
        if(!p||p===1){obj.setAttribute('opacity',0);lights[i].setAttribute('r',30);return}
        const [x,y]=positions[i];
        // Slow the closing speed to zero while matching the moving port.
        const s=1-p;
        const dx=(i?1330:-125)-x,dy=(i?-12:471)-y;
        const vx=i?52:-44,vy=i?-126:185;
        const X=x+s*s*dx+2*s*p*vx,Y=y+s*s*dy+2*s*p*vy;
        const angle=Math.atan2(-s*dy-p*vy,-s*dx-p*vx)*180/Math.PI;
        const scale=(i?.86:1.04)*(.45+.63*s);
        obj.setAttribute('transform','translate('+X+' '+Y+') rotate('+angle+') scale('+scale+')');
        obj.setAttribute('opacity',clamp(p*6)*clamp((1-p)*9));
        jet.setAttribute('opacity',clamp(s*2.6));
        lights[i].setAttribute('r',30+39*Math.exp(-((p-.92)**2)*490));
        lights[i].setAttribute('opacity',.65+.35*p);
      });
    }
    frame=requestAnimationFrame(paint);
  }
  function stop(){
    if(frame)cancelAnimationFrame(frame);
    frame=0;last=-1;
    stage.classList.remove('flying');
    dock.classList.remove('rendering');
  }
  function refresh(){
    if(!visible||still.matches||document.hidden){stop();return}
    size();
    if(draw===undefined&&image.naturalWidth>1){
      try{draw=dock.makeShip?.(canvas,image)||null}catch{draw=null}
    }
    stage.classList.add('flying');
    dock.classList.toggle('rendering',!!draw);
    if(!frame)paint(performance.now());
  }
  image.addEventListener('load',refresh);
  canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();draw=null;refresh()});
  canvas.addEventListener('webglcontextrestored',()=>{draw=undefined;refresh()});
  new IntersectionObserver(([entry])=>{
    visible=entry.isIntersecting&&entry.intersectionRatio>=.02;
    refresh();
  },{threshold:[0,.02]}).observe(dock);
  document.addEventListener('visibilitychange',refresh);
  still.addEventListener?.('change',refresh);
  addEventListener('resize',()=>{if(visible)size()});
})();

/* Play a single search when the monitor comes into view. */
;(()=>{
  const art=document.querySelector('.personal-project-art');
  const panel=art?.querySelector('.personal-project-visual');
  if(!panel||!('IntersectionObserver' in window))return;
  const still=matchMedia('(prefers-reduced-motion: reduce)');
  let visible=false;
  art.classList.add('mi-ready');
  function refresh(){
    art.classList.toggle('indexing',visible&&!document.hidden&&!still.matches);
  }
  new IntersectionObserver(entries=>{
    for(const entry of entries){
      visible=entry.isIntersecting&&entry.intersectionRatio>=(visible ? .01 : .5);
    }
    refresh();
  },{threshold:[0,.01,.5]}).observe(panel);
  document.addEventListener('visibilitychange',refresh);
  still.addEventListener?.('change',refresh);
})();

;(()=>{
  // Project folded curtains in front of the same horizon as the sunrise.
  const contact=document.getElementById('contact'),reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const scene=contact?.querySelector('.dawn-scene');
  if(!scene||!window.IntersectionObserver)return;
  const canvas=document.createElement('canvas'), ctx=canvas.getContext('2d');
  if(!ctx)return;
  canvas.className='polar';
  canvas.width=820;canvas.height=192;
  scene.insertBefore(canvas,scene.querySelector('.dawn-source'));
  let visible=false,frame=0,last=-100,until=0,beam;
  function paint(time){
    if(!beam){
      beam=document.createElement('canvas');
      beam.width=8;beam.height=128;
      const b=beam.getContext('2d'),g=b.createLinearGradient(0,0,0,128);
      for(const [p,c] of [[0,'#2d43fc00'],[.25,'#366cf433'],[.54,'#2fbbea76'],[.77,'#25ffd6aa'],[.86,'#72ffda'],[.9,'#28efb757'],[1,'#23fdce00']])g.addColorStop(p,c);
      b.fillStyle=g;b.fillRect(0,0,8,128);
      ctx.globalCompositeOperation='lighter';
    }
    const t=time*.00044,{sin,cos}=Math;
    ctx.resetTransform();ctx.clearRect(0,0,820,192);
    // The mobile layout crops the 1150px horizon around the rising sun.
    const crop=innerWidth<=800?(1150-innerWidth)/1150*820:0;
    const end=828-.27*crop;
    for(let i=Math.floor(.73*crop)-8;i<end;i++){
      const x=i/820;
      const q=22*x+sin(15*x-t*.65)+.8*sin(30*x-t*.9)+t;
      const a=q+1.23*sin(q)+.26*sin(4*q+t);
      const y=109+51*(2*x-1)**2+13*sin(a)+7*sin(q*1.88);
      const h=93+24*sin(2*q+t)+21*cos(q*.58)+5*cos(150*x+t);
      const gain=.56+.25*cos(2*q+t)+.07*sin(16*q)+.09*sin(782*x+2*sin(137*x)-t);
      const lean=.34*(.43-x)+.03*cos(7*x+t);
      ctx.setTransform(1,0,lean,1,i,y);
      ctx.globalAlpha=.18*gain;
      ctx.drawImage(beam,0,-h*.86,3,h);
      ctx.globalAlpha=.047*(1.15-gain);
      ctx.drawImage(beam,0,-h*.5-7*sin(2.4*a-t),5,h*.68);
    }
  }
  function draw(now){
    frame=0;
    if(document.hidden||!visible||reduced.matches||now>=until)return;
    if(now-last>47){paint(now);last=now}
    frame=requestAnimationFrame(draw);
  }
  function refresh(){
    if(!frame)draw(performance.now());
  }
  function sunlight(){
    until=contact.classList.contains('sun-up')?performance.now()+1610:Infinity;
    refresh();
  }
  new IntersectionObserver(([e])=>{
    visible=e.isIntersecting&&e.intersectionRatio>=.13;
    refresh();
  },{threshold:[0,.13]}).observe(canvas);
  new MutationObserver(sunlight).observe(contact,{attributes:true,attributeFilter:['class']});
  reduced.addEventListener?.('change',refresh);
  document.addEventListener('visibilitychange',refresh);
  sunlight();
})();

// A brief, user-triggered flight. Allocate the star field only for this trip.
;(()=>{
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const link=document.querySelector('.footer-line a[href="#top"][data-fr]');
  let active=false;
  link?.addEventListener('click',event=>{
    if(event.defaultPrevented||event.button||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey||
       reduced.matches||document.hidden||active||scrollY<innerHeight)return;
    const field=document.createElement('canvas'),ctx=field.getContext('2d');
    if(!ctx)return;
    const root=document.documentElement;
    const w=innerWidth,h=innerHeight,ratio=Math.min(devicePixelRatio,1.6,Math.sqrt(1760000/(w*h)));
    field.width=Math.round(w*ratio);field.height=Math.round(h*ratio);
    field.className='jp-jump';field.setAttribute('aria-hidden','true');
    ctx.imageSmoothingQuality='medium';
    const span=Math.hypot(w,h)*.68;
    // One small illuminated trail texture per colour, shared by every star.
    const trails=['72,167,255','152,238,255','204,224,255','255,227,185'].map(rgb=>{
      const strip=document.createElement('canvas'),ink=strip.getContext('2d');
      strip.width=192;strip.height=16;
      const grad=ink.createLinearGradient(0,0,192,0);
      for(const [x,a] of [[0,0],[.5,.21],[.92,.94],[.976,1],[1,0]])grad.addColorStop(x,'rgba('+rgb+','+a+')');
      ink.fillStyle=grad;
      for(const [pad,a] of [[0,.09],[3,.22],[6,.98]]){
        ink.globalAlpha=a;ink.fillRect(0,pad,192,16-2*pad);
      }
      ink.fillStyle='#f8ffff';ink.fillRect(168,7,21,2);
      return strip;
    });
    let seed=9769;
    const random=()=>(seed=seed*16807%2147483647)/2147483647;
    const stars=Array.from({length:w<690?545:1090},(_,i)=>{
      const a=random()*Math.PI*2;
      return [Math.cos(a),Math.sin(a),(.006+random()**1.7)*span,random(),.4+random()**3*1.52,trails[i%19?i%3:3]];
    });
    let frame,landed=false;
    const start=performance.now();
    const ease=x=>{x=Math.max(0,Math.min(x,1));return x*x*(3-2*x)};
    function home(){
      landed=true;
      location.hash='top';
      window.scrollTo({top:0,behavior:'instant'});
      // Reusing the same fragment may leave keyboard focus in the footer.
      if(document.activeElement===link)document.querySelector('.nav .logo')?.focus({preventScroll:true});
    }
    function finish(e){
      if(!landed&&e?.type!=='pagehide')home();
      cancelAnimationFrame(frame);
      field.remove();active=false;root.classList.remove('jp-in-transit');
      document.removeEventListener('visibilitychange',finish);
      window.removeEventListener('pagehide',finish);
      window.removeEventListener('keydown',finish);
      reduced.removeEventListener?.('change',finish);
    }
    function draw(now){
      const t=Math.max(0,(now-start)/1180);
      if(t>=1||document.hidden||reduced.matches){finish();return}
      if(!landed&&t>=.32)home();
      field.style.opacity=ease(t/.28)*ease((1-t)/.41);
      // Integrate a bell-shaped velocity curve. Project both ends of the
      // exposure at their own depth to stretch nearby stars first.
      const speed=Math.sin(Math.PI*t)**2;
      const distance=2*(t-Math.sin(2*Math.PI*t)/(2*Math.PI));
      ctx.resetTransform();ctx.clearRect(0,0,field.width,field.height);
      ctx.globalCompositeOperation='lighter';
      for(const [x,y,r,p,size,trail] of stars){
        const z=1.04-(p+distance)%1;
        const end=r/z,back=r/(z+.235*speed);
        if(back>span)continue;
        const width=size*(.52+.22/Math.max(.11,z))*Math.min(1,.27+end/(.24*span));
        ctx.globalAlpha=Math.min(1,(1.04-z)*5,(z-.04)*16)*Math.min(.95,.35+.19/z);
        ctx.setTransform(x*ratio,y*ratio,-y*ratio,x*ratio,field.width*.5,field.height*.46);
        ctx.drawImage(trail,back,-width*2,end-back+width*2,width*4);
      }
      frame=requestAnimationFrame(draw);
    }
    event.preventDefault();
    active=true;
    root.classList.add('jp-in-transit');
    document.body.append(field);
    document.addEventListener('visibilitychange',finish);
    window.addEventListener('pagehide',finish);
    window.addEventListener('keydown',finish);
    reduced.addEventListener?.('change',finish);
    draw(start);
  });
})();

  }
})();
