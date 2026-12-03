(function(){var d=document,RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
/* story player */
var m=d.querySelector('.rm-modal');if(m){var v=m.querySelector('video'),t=m.querySelector('b'),yt=m.querySelector('.rm-yt');
 function close(){v.pause();v.removeAttribute('src');v.load();m.hidden=true;if(window.lenis)window.lenis.start()}
 d.querySelectorAll('.rm-card').forEach(function(c){c.addEventListener('click',function(){v.src=c.dataset.video;v.poster=c.querySelector('img').src;t.textContent=c.dataset.title;
  if(c.dataset.yt){yt.href=c.dataset.yt;yt.hidden=false}else yt.hidden=true;m.hidden=false;if(window.lenis)window.lenis.stop();v.muted=false;v.play().catch(function(){});
  if(window.gtag)gtag('event','play_testimonial',{video_title:c.dataset.title})})});
 m.querySelector('.rm-x').onclick=close;m.addEventListener('click',function(e){if(e.target===m)close()});addEventListener('keydown',function(e){if(e.key==='Escape'&&!m.hidden)close()})}
/* before/after */
d.querySelectorAll('.rm-ba').forEach(function(b){var r=b.querySelector('input');function set(x){b.style.setProperty('--pos',x+'%')}
 r.addEventListener('input',function(){b.dataset.touched=1;set(r.value)});
 if(!RM&&'IntersectionObserver'in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;io.disconnect();var o={p:50};
  if(window.gsap)gsap.timeline().to(o,{p:18,duration:1.1,ease:'power2.inOut',onUpdate:function(){if(!b.dataset.touched){set(o.p);r.value=o.p}}}).to(o,{p:82,duration:1.6,ease:'power2.inOut',onUpdate:function(){if(!b.dataset.touched){set(o.p);r.value=o.p}}}).to(o,{p:50,duration:1.1,ease:'power2.inOut',onUpdate:function(){if(!b.dataset.touched){set(o.p);r.value=o.p}}})})},{threshold:.5});io.observe(b)}});
/* reels: load + play only while visible */
var rs=d.querySelectorAll('.rm-reel video');if('IntersectionObserver'in window){var ro=new IntersectionObserver(function(es){es.forEach(function(e){var x=e.target;if(e.isIntersecting){if(!x.src)x.src=x.dataset.src;x.play().catch(function(){})}else x.pause()})},{threshold:.6});rs.forEach(function(x){ro.observe(x)})}
d.querySelectorAll('.rm-snd').forEach(function(s){s.addEventListener('click',function(){var x=s.parentNode.querySelector('video');if(!x.src)x.src=x.dataset.src;
 rs.forEach(function(o){if(o!==x){o.muted=true;o.parentNode.querySelector('.rm-snd').textContent='Sound off'}});x.muted=!x.muted;s.textContent=x.muted?'Sound off':'Sound on';x.play().catch(function(){})})});
})();
