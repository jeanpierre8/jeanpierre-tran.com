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
