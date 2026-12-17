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
