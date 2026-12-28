/* Home page for the visitor: hotels see hotel work first, and so on.
   Order: ?for= in the link we sent, then the visitor's own pick, then the kind of page they looked at before. */
(function(){var d=document,hero=d.querySelector('.hero2');if(!hero)return;
var K={restaurants:{w:'restaurants.',cta:'See restaurant work',href:'services/restaurant-food-video-photography.html',first:'le-specialita',reel:'restaurants'},
hotels:{w:'hotels.',cta:'See hotel work',href:'services/hotel-resort-video-production.html',first:'le-meridien',reel:'hotels',v:['hotels-1','hotels-2','hotels-3'],c:'Le Méridien, DC and Arlington'},
homes:{w:'homes.',cta:'See homes',href:'remodeling.html',first:'woodbridge',reel:'homes',v:['homes'],c:'Kitchen renovation, Woodbridge'},
testimonials:{w:'testimonials.',cta:'See testimonials',href:'services/testimonial-video-production.html',first:'woodbridge',reel:'homes',v:['testimonials'],c:'Client story, Woodbridge',proof:1,pos:innerWidth<=980?'86% 50%':'72% 50%'}};
var rot=hero.querySelector('.hx-rot'),sr=hero.querySelector('.hx-h .sr'),cta=hero.querySelectorAll('.hx-cta a')[1],cr=hero.querySelector('.hx-credit'),
 main=hero.querySelector('.hero-src'),proj=d.querySelector('.projects'),proof=d.querySelector('.proof'),st=d.querySelector('.statement'),
 r0=rot.innerHTML,c0=cr.innerHTML,home=proof&&proof.closest('section'),mark=d.createComment('proof');if(home)home.before(mark);
var rows=proj?[].slice.call(proj.querySelectorAll('.pj')):[];
var pick=d.createElement('div');pick.className='hf';pick.setAttribute('role','group');pick.setAttribute('aria-label','Show work for');
Object.keys(K).forEach(function(k){var b=d.createElement('button');b.type='button';b.dataset.k=k;b.textContent=k[0].toUpperCase()+k.slice(1);b.setAttribute('aria-pressed','false');b.onclick=function(){set(k);save(k)};pick.append(b)});
hero.querySelector('.hx-cta').after(pick);
function save(k){try{localStorage.setItem('th-for',k)}catch(e){}}
function set(k){var o=K[k];if(!o)return;
 rot.classList.add('still');rot.innerHTML='<span>'+o.w+'</span>';if(sr)sr.textContent=o.w;
 cta.textContent=o.cta;cta.href=o.href;
 pick.querySelectorAll('button').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.k===k)});
 var old=hero.querySelector('.hf-v');if(old)old.remove();
 if(o.v){var w=d.createElement('div');w.className='hf-v n'+o.v.length;w.setAttribute('aria-hidden','true');
  (innerWidth<=980&&o.v.length>1?[o.v[1]]:o.v).forEach(function(f){var v=d.createElement('video');v.muted=v.loop=v.playsInline=v.autoplay=true;v.style.background='url(media/hero-for/'+f+'.jpg) '+(o.pos||'50% 50%')+'/cover';if(o.pos)v.style.objectPosition=o.pos;v.poster='media/hero-for/'+f+'.jpg';v.src='media/hero-for/'+f+'.mp4';w.append(v);v.play().catch(function(){})});
  main.after(w);main.pause();cr.innerHTML='<span>On screen</span>';cr.append(o.c)}
 else{main.play().catch(function(){});cr.innerHTML=c0}
 rows.slice().sort(function(a,b){return f(b)-f(a)}).forEach(function(r){proj.append(r)});
 function f(r){return r.querySelector('a').getAttribute('href').indexOf(o.first)>-1?1:0}
 var rb=d.querySelector('.rfil button[data-f="'+o.reel+'"]');if(rb)rb.click();
 if(home){if(o.proof)st.after(home);else mark.after(home)}
 if(window.ScrollTrigger)ScrollTrigger.refresh()}
var q=new URLSearchParams(location.search).get('for'),s='';try{s=localStorage.getItem('th-for')||localStorage.getItem('th-seen')||''}catch(e){}
if(K[q]){save(q);set(q)}else if(K[s])set(s)})();
