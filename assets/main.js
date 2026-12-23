(function(){
  var d=document,root=d.documentElement,RM=matchMedia('(prefers-reduced-motion: reduce)').matches,FINE=matchMedia('(pointer: fine)').matches;
  var hasG=window.gsap&&window.ScrollTrigger;
  if(!hasG){root.classList.remove('js');return}
  gsap.registerPlugin(ScrollTrigger);
  var EASE='expo.out';

  /* smooth scroll (Lenis) */
  if(window.Lenis&&!RM){var lenis=window.lenis=new Lenis({lerp:.09});lenis.on('scroll',ScrollTrigger.update);gsap.ticker.add(function(t){lenis.raf(t*1000)});gsap.ticker.lagSmoothing(0)}

  /* nav hide/show */
  var nav=d.querySelector('.nav'),lastY=0;
  addEventListener('scroll',function(){var y=scrollY;nav.classList.toggle('scrolled',y>40);nav.classList.toggle('hide',y>lastY&&y>400&&!d.body.classList.contains('menu-open'));lastY=y},{passive:true});
  var bg=d.querySelector('.burger');if(bg)bg.addEventListener('click',function(){var o=d.body.classList.toggle('menu-open');d.querySelector('.menu').classList.toggle('open',o);bg.setAttribute('aria-expanded',o)});

  /* hero: film title card — lines in sequence */
  var D=.15,intro=d.querySelector('.intro');
  if(intro){if(RM){intro.remove()}else{D=1.75;var n=intro.querySelector('.intro-n'),o={v:0};
    gsap.to(o,{v:100,duration:1.2,ease:'power2.inOut',onUpdate:function(){n.textContent=(o.v<10?'0':'')+Math.round(o.v)}});
    gsap.from(intro.querySelector('.intro-t'),{yPercent:120,duration:.9,ease:EASE});
    gsap.to(intro,{clipPath:'inset(0% 0% 100% 0%)',duration:1.1,ease:'expo.inOut',delay:1.3,onComplete:function(){intro.remove()}})}}
  var lines=d.querySelectorAll('.hero2 h1 .ln>span, .page-hero h1 .ln>span');
  if(lines.length&&!RM){gsap.from(lines,{yPercent:110,duration:1.3,stagger:.09,ease:EASE,delay:D});
    gsap.from('.hx-k span, .hx-p, .hx-cta, .hx-credit, .page-hero .lead, .page-hero .cta-row, .crumbs',{y:24,opacity:0,duration:1.1,stagger:.08,ease:EASE,delay:D+.4});
    }

  /* viewfinder timecode */
  var tc=d.querySelector('[data-tc]');
  if(tc){var t0=performance.now();(function tick(){var s=(performance.now()-t0)/1000,f=Math.floor((s%1)*24),p=function(n){return(n<10?'0':'')+n};tc.textContent='00:'+p(Math.floor(s/60)%60)+':'+p(Math.floor(s)%60)+':'+p(f);requestAnimationFrame(tick)})()}

  /* depth: pointer tilt + glow on viewfinder (desktop only) */
  var vf=d.querySelector('.vf');
  if(vf&&FINE&&!RM){var st=vf.parentElement;st.addEventListener('pointermove',function(e){var r=st.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;vf.style.setProperty('--rx',(x*10)+'deg');vf.style.setProperty('--ry',(-y*8)+'deg');vf.style.setProperty('--gx',((x+.5)*100)+'%');vf.style.setProperty('--gy',((y+.5)*100)+'%')});
    st.addEventListener('pointerleave',function(){vf.style.setProperty('--rx','0deg');vf.style.setProperty('--ry','0deg')})}

  /* statement: words light up with scroll */
  d.querySelectorAll('.statement p').forEach(function(p){
    p.innerHTML=p.innerHTML.split(/(\s+|<em>.*?<\/em>)/).map(function(w){return /^\s*$/.test(w)?w:'<span class="w">'+w+'</span>'}).join('');
    if(RM)return;gsap.to(p.querySelectorAll('.w'),{opacity:1,stagger:.1,ease:'none',scrollTrigger:{trigger:p,start:'top 80%',end:'bottom 45%',scrub:true}})});

  /* expanding film window */
  var ff=d.querySelector('.film-frame');
  if(ff&&!RM){var tl=gsap.timeline({scrollTrigger:{trigger:'.film',start:'top top',end:'bottom bottom',scrub:true}});
    var C0=innerWidth<=980?'inset(10% 6% 10% 6% round 18px)':'inset(18% 22% 18% 22% round 10px)';tl.fromTo(ff,{clipPath:C0},{clipPath:'inset(0% 0% 0% 0% round 0px)',ease:'none'},0).fromTo(ff.querySelector('video'),{scale:1.15},{scale:1,ease:'none'},0)}

  /* reveals */
  gsap.utils.toArray('.rv').forEach(function(el){gsap.to(el,{opacity:1,y:0,duration:1.2,ease:EASE,scrollTrigger:{trigger:el,start:'top 88%'}})});

  /* parallax image layers */
  if(!RM)gsap.utils.toArray('[data-par]').forEach(function(el){gsap.fromTo(el,{yPercent:-8},{yPercent:8,ease:'none',scrollTrigger:{trigger:el.parentElement,start:'top bottom',end:'bottom top',scrub:true}})});

  /* horizontal reel (desktop) */
  var tr=d.querySelector('.reel-track');
  if(tr&&innerWidth>980&&!RM){gsap.to(tr,{x:function(){return-(tr.scrollWidth-innerWidth)},ease:'none',scrollTrigger:{trigger:'.reel',start:'top top',end:function(){return'+='+(tr.scrollWidth-innerWidth)},pin:true,scrub:1,invalidateOnRefresh:true}})}

  /* service peek follows cursor */
  var pk=d.querySelector('.peek');
  if(pk&&FINE){var img=pk.querySelector('img'),xTo=gsap.quickTo(pk,'x',{duration:.6,ease:'power3'}),yTo=gsap.quickTo(pk,'y',{duration:.6,ease:'power3'});
    d.querySelectorAll('.svc-list a').forEach(function(a){a.addEventListener('mouseenter',function(){img.src=a.dataset.img;pk.classList.add('on')});a.addEventListener('mouseleave',function(){pk.classList.remove('on')})});
    addEventListener('pointermove',function(e){xTo(e.clientX+40);yTo(e.clientY)})}

  /* cursor */
  var cu=d.querySelector('.cursor');
  if(cu&&FINE&&!RM){var cx=gsap.quickTo(cu,'x',{duration:.25}),cy=gsap.quickTo(cu,'y',{duration:.25});addEventListener('pointermove',function(e){cu.style.opacity=1;cx(e.clientX);cy(e.clientY)});
    d.querySelectorAll('a,button,summary').forEach(function(a){a.addEventListener('mouseenter',function(){cu.classList.add('big')});a.addEventListener('mouseleave',function(){cu.classList.remove('big')})})}

  /* work filter */
  d.querySelectorAll('.filter button').forEach(function(b){b.addEventListener('click',function(){d.querySelectorAll('.filter button').forEach(function(x){x.classList.toggle('on',x===b)});var c=b.dataset.f;d.querySelectorAll('.masonry figure').forEach(function(f){f.style.display=(c==='all'||f.dataset.c===c)?'':'none'});ScrollTrigger.refresh()})});

  /* rack focus: frames pull into focus as they enter */
  if(!RM)gsap.utils.toArray('main img, main video').forEach(function(m){if(m.closest('.vf'))return;gsap.fromTo(m,{'--fb':'10px'},{'--fb':'0px',duration:1.4,ease:'power2.out',scrollTrigger:{trigger:m,start:'top 92%'}})});

  /* lens cursor over media */
  if(cu&&FINE&&!RM)d.querySelectorAll('[data-group]>*, .strip .m').forEach(function(m){m.addEventListener('mouseenter',function(){cu.classList.add('lens')});m.addEventListener('mouseleave',function(){cu.classList.remove('lens')})});

  /* reels: play only what's visible; on mobile the centered phone is active */
  var ph=d.querySelectorAll('.phone');
  if(ph.length){var io=new IntersectionObserver(function(es){es.forEach(function(e){var v=e.target.querySelector('video');if(e.isIntersecting&&e.intersectionRatio>.55){if(!v.src)v.src=v.dataset.src;v.play().catch(function(){});e.target.classList.add('act')}else{v.pause();e.target.classList.remove('act')}})},{threshold:[0,.55,.9]});ph.forEach(function(p){io.observe(p)});
}

  /* photo stack: earlier cards sink back as the next one lands */
  if(!RM)gsap.utils.toArray('.card').forEach(function(c,i,a){if(i===a.length-1)return;gsap.to(c,{scale:.9,opacity:.5,ease:'none',scrollTrigger:{trigger:a[i+1],start:'top bottom',end:'top '+(96+(i+1)*18)+'px',scrub:true}})});

  /* mobile quick-contact bar appears after the hero */
  var mb=d.querySelector('.mbar');if(mb){var hz=d.querySelector('.hero2,.page-hero');addEventListener('scroll',function(){mb.classList.toggle('on',scrollY>(hz?hz.offsetHeight*.6:300)&&!d.body.classList.contains('menu-open'))},{passive:true})}

  /* reels carousel: drag + arrows */
  var rail=d.querySelector('.phones');
  if(rail){var down=false,sx=0,sl=0,moved=0;
    rail.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse')return;down=true;moved=0;sx=e.clientX;sl=rail.scrollLeft;rail.classList.add('drag')});
    addEventListener('pointermove',function(e){if(!down)return;var dx=e.clientX-sx;moved=Math.max(moved,Math.abs(dx));rail.scrollLeft=sl-dx});
    addEventListener('pointerup',function(){if(!down)return;down=false;rail.classList.remove('drag')});
    rail.addEventListener('click',function(e){if(moved>6){e.stopPropagation();e.preventDefault();moved=0}},true);
    d.querySelectorAll('.rbtn').forEach(function(b){b.addEventListener('click',function(){var w=rail.querySelector('.phone').offsetWidth+22;rail.scrollBy({left:w*2*b.dataset.dir,behavior:'smooth'})})})}

  /* reel filter */
  d.querySelectorAll('.rfil button').forEach(function(b){b.addEventListener('click',function(){var f=b.dataset.f;d.querySelectorAll('.rfil button').forEach(function(x){x.classList.toggle('on',x===b)});d.querySelectorAll('.phone').forEach(function(p){p.style.display=(f==='all'||p.dataset.cat===f)?'':'none'});var r=d.querySelector('.phones');if(r)r.scrollLeft=0;if(window.ScrollTrigger)ScrollTrigger.refresh()})});

  /* lightbox with a camera shutter */
  var lb=d.querySelector('.lb'),stage=lb&&lb.querySelector('.lb-stage'),cap=lb&&lb.querySelector('.lb-cap'),items=[],idx=0;
  function srcOf(el){var v=el.querySelector('video');if(v)return{t:'v',s:v.dataset.src||v.currentSrc||v.src,p:v.poster};var im=el.querySelector('img')||(el.tagName==='IMG'?el:null);return im?{t:'i',s:im.currentSrc||im.src,a:im.alt}:null}
  function shutter(fn){var sh=d.querySelectorAll('.shutter i');if(RM){fn();return}gsap.timeline().to(sh,{scaleY:1,duration:.16,ease:'power2.in'}).add(fn).to(sh,{scaleY:0,duration:.32,ease:'power3.out'},'+=.05')}
  function show(i){idx=(i+items.length)%items.length;var m=srcOf(items[idx]);if(!m)return;stage.innerHTML=m.t==='v'?'<video src="'+m.s+'" poster="'+(m.p||'')+'" autoplay loop muted playsinline controls></video>':'<img src="'+m.s+'" alt="">';cap.textContent=(idx+1)+' / '+items.length}
  function openLb(list,i){items=list;shutter(function(){show(i);lb.hidden=false;if(window.lenis)window.lenis.stop()})}
  function closeLb(){shutter(function(){lb.hidden=true;stage.innerHTML='';if(window.lenis)window.lenis.start()})}
  if(lb){d.querySelectorAll('[data-group]').forEach(function(g){var list=[].slice.call(g.children);list.forEach(function(el,i){el.addEventListener('click',function(){openLb(list.filter(function(x){return x.offsetParent!==null}),list.filter(function(x){return x.offsetParent!==null}).indexOf(el))})})});
    d.querySelectorAll('.strip').forEach(function(g){var list=[].slice.call(g.children);list.forEach(function(el,i){el.addEventListener('click',function(){openLb(list,i)})})});
    lb.querySelector('.lb-x').onclick=closeLb;lb.querySelector('.lb-p').onclick=function(){show(idx-1)};lb.querySelector('.lb-n').onclick=function(){show(idx+1)};
    lb.addEventListener('click',function(e){if(e.target===lb)closeLb()});
    addEventListener('keydown',function(e){if(lb.hidden)return;if(e.key==='Escape')closeLb();if(e.key==='ArrowRight')show(idx+1);if(e.key==='ArrowLeft')show(idx-1)});
    var tx=0;lb.addEventListener('touchstart',function(e){tx=e.touches[0].clientX},{passive:true});lb.addEventListener('touchend',function(e){var dx=e.changedTouches[0].clientX-tx;if(Math.abs(dx)>50)show(idx+(dx<0?1:-1))})}

  addEventListener('load',function(){ScrollTrigger.refresh()});

  /* HERO video: plain, full-bleed, no effects */
  (function(){var hero=d.querySelector('.hero2');if(!hero)return;var vid=hero.querySelector('.hero-src');
    vid.src=innerWidth<=980?vid.dataset.m:vid.dataset.d;vid.play().catch(function(){})})();
})();
/* contact form: send in place, fall back to email/phone if anything fails */
(function(){var f=document.querySelector('form[data-ajax]');if(!f)return;var m=f.querySelector('.cf-msg');
var born=performance.now(),touched=0;['pointerdown','keydown','touchstart'].forEach(function(e){f.addEventListener(e,function(){touched=1},{passive:true})});
f.addEventListener('submit',function(e){e.preventDefault();m.textContent='';m.className='cf-msg';
  var em=f.email.value.trim(),ok=/.+@.+\..+/.test(em),fn=f.first_name.value.trim();
  f.querySelectorAll('.cf').forEach(function(l){l.classList.remove('bad')});
  if(!fn){f.first_name.closest('.cf').classList.add('bad')}if(!ok){f.email.closest('.cf').classList.add('bad')}
  if(!fn||!ok){m.textContent='Please add your name and a valid email.';m.classList.add('err');return}
  f.classList.add('busy');
  var fd=new FormData(f);fd.set('_t',Math.round((performance.now()-born)/1000));fd.set('_h',touched?'1':'0');
  fetch(f.action,{method:'POST',body:fd,headers:{Accept:'application/json'}}).then(function(r){if(!r.ok)throw 0;location.href='thanks.html'})
  .catch(function(){f.classList.remove('busy');m.innerHTML='Sorry, the message could not be sent. Please email us at <a href="mailto:hi@turtlehouseproductions.com">hi@turtlehouseproductions.com</a> or call 407 470 9303.';m.classList.add('err')})})})();


/* project films: load and play only while on screen; one film with sound at a time; drag to scroll on desktop */
(function(){var d=document,vs=d.querySelectorAll('.pj-run video[data-src],.cf-v video[data-src]');
if(vs.length&&'IntersectionObserver' in window){var still=matchMedia('(prefers-reduced-motion: reduce)').matches;
  var io=new IntersectionObserver(function(es){es.forEach(function(e){var v=e.target;if(e.isIntersecting&&e.intersectionRatio>.35){if(still&&v.closest('.pj-run'))return;if(!v.src)v.src=v.dataset.src;v.play().catch(function(){})}else if(v.src){v.pause()}})},{threshold:[0,.35,.7]});
  vs.forEach(function(v){io.observe(v)})}
d.querySelectorAll('.cf-snd').forEach(function(b){b.addEventListener('click',function(){var v=b.parentElement.querySelector('video'),on=v.muted;
  d.querySelectorAll('.cf-v').forEach(function(x){x.querySelector('video').muted=true;var y=x.querySelector('.cf-snd');y.setAttribute('aria-pressed','false');y.textContent='Sound on'});
  if(on){if(!v.src)v.src=v.dataset.src;v.muted=false;v.play().catch(function(){});b.setAttribute('aria-pressed','true');b.textContent='Sound off'}})});
d.querySelectorAll('[data-run]').forEach(function(r){var down=false,sx=0,sl=0,mv=0;
  r.addEventListener('dragstart',function(e){e.preventDefault()});
  r.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse')return;down=true;mv=0;sx=e.clientX;sl=r.scrollLeft});
  addEventListener('pointermove',function(e){if(!down)return;mv=Math.max(mv,Math.abs(e.clientX-sx));r.scrollLeft=sl-(e.clientX-sx)});
  addEventListener('pointerup',function(){down=false});
  r.addEventListener('click',function(e){if(mv>6){e.stopPropagation();e.preventDefault();mv=0}},true)});
})();
