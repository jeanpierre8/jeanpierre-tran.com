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
    document.getElementById('language')?.addEventListener('click',name);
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
