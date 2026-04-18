/* ══════════════════════════════════
   LOADER
══════════════════════════════════ */
window.addEventListener('load',()=>{
  setTimeout(()=>{document.getElementById('loader').classList.add('hidden');},2200);
});

/* ══════════════════════════════════
   CURSOR
══════════════════════════════════ */
const dot=document.getElementById('cur-dot'),ring=document.getElementById('cur-ring');
document.addEventListener('mousemove',e=>{
  dot.style.left=e.clientX+'px';dot.style.top=e.clientY+'px';
  setTimeout(()=>{ring.style.left=e.clientX+'px';ring.style.top=e.clientY+'px';},60);
});
document.querySelectorAll('a,button,.svc-card,.port-item,.test-card,.test-card-sm,.pillar,.why-item,.mat-swatch,.team-card,.quiz-opt,.ba-divider').forEach(el=>{
  el.addEventListener('mouseenter',()=>document.body.classList.add('hovering'));
  el.addEventListener('mouseleave',()=>document.body.classList.remove('hovering'));
});

/* ══════════════════════════════════
   NAV SCROLL
══════════════════════════════════ */
window.addEventListener('scroll',()=>{
  const nav=document.getElementById('nav');
  nav.classList.toggle('solid',scrollY>60);
  const bt=document.getElementById('back-top');
  bt.classList.toggle('visible',scrollY>400);
  // Reveal
  document.querySelectorAll('.reveal,.reveal-left,.reveal-right').forEach(el=>{
    if(el.getBoundingClientRect().top<window.innerHeight*.88)el.classList.add('on');
  });
});
window.dispatchEvent(new Event('scroll'));

/* ══════════════════════════════════
   MOBILE MENU
══════════════════════════════════ */
function openMobileMenu(){document.getElementById('mobile-menu').classList.add('open');}
function closeMobileMenu(){document.getElementById('mobile-menu').classList.remove('open');}

/* ══════════════════════════════════
   HERO SLIDESHOW
══════════════════════════════════ */
(function(){
  const slides=document.querySelectorAll('.hero-slide');
  const dotsWrap=document.getElementById('heroDotsWrap');
  let cur=0,timer;
  slides.forEach((_,i)=>{
    const d=document.createElement('button');
    d.className='hsd'+(i===0?' active':'');
    d.onclick=()=>goSlide(i);
    dotsWrap.appendChild(d);
  });
  function goSlide(n){
    slides[cur].classList.remove('active');
    dotsWrap.children[cur].classList.remove('active');
    cur=n;
    slides[cur].classList.add('active');
    dotsWrap.children[cur].classList.add('active');
  }
  function next(){goSlide((cur+1)%slides.length);}
  timer=setInterval(next,5200);
})();

/* ══════════════════════════════════
   ANIMATED COUNTERS
══════════════════════════════════ */
function animateCounters(){
  document.querySelectorAll('.ac-n[data-target]').forEach(el=>{
    const target=+el.dataset.target;
    let n=0;
    const step=target/60;
    const t=setInterval(()=>{
      n=Math.min(n+step,target);
      el.textContent=Math.round(n)+(el.nextElementSibling?.textContent.includes('%')?'':'');
      if(n>=target)clearInterval(t);
    },24);
  });
}
let countersDone=false;
const counterObserver=new IntersectionObserver(entries=>{
  if(entries[0].isIntersecting&&!countersDone){countersDone=true;animateCounters();}
},{threshold:.3});
const counterSection=document.querySelector('.about-counter');
if(counterSection)counterObserver.observe(counterSection);

/* ══════════════════════════════════
   BEFORE / AFTER SLIDER
══════════════════════════════════ */
(function(){
  const cont=document.getElementById('baContainer');
  const after=document.getElementById('baAfter');
  const divider=document.getElementById('baDivider');
  if(!cont)return;
  let dragging=false;
  function setPos(x){
    const rect=cont.getBoundingClientRect();
    let pct=Math.max(5,Math.min(95,(x-rect.left)/rect.width*100));
    after.style.width=pct+'%';
    divider.style.left=pct+'%';
  }
  divider.addEventListener('mousedown',e=>{dragging=true;e.preventDefault();});
  document.addEventListener('mousemove',e=>{if(dragging)setPos(e.clientX);});
  document.addEventListener('mouseup',()=>{dragging=false;});
  divider.addEventListener('touchstart',e=>{dragging=true;},{passive:true});
  document.addEventListener('touchmove',e=>{if(dragging)setPos(e.touches[0].clientX);},{passive:true});
  document.addEventListener('touchend',()=>{dragging=false;});
})();

/* ══════════════════════════════════
   SERVICES FILTER
══════════════════════════════════ */
function filterSvc(btn,cat){
  document.querySelectorAll('.svc-filter').forEach(b=>b.classList.remove('active'));
  btn.classList.add('active');
  document.querySelectorAll('.svc-card').forEach(card=>{
    card.style.display=(cat==='all'||card.dataset.cat===cat)?'block':'none';
  });
  document.querySelectorAll('.svc-cat-block').forEach(block=>{
    const vis=[...block.querySelectorAll('.svc-card')].filter(c=>c.style.display!=='none').length;
    block.style.display=vis?'block':'none';
  });
}

/* ══════════════════════════════════
   PORTFOLIO FILTER
══════════════════════════════════ */
function filterPort(btn,cat){
  document.querySelectorAll('.pf-btn').forEach(b=>b.classList.remove('active'));
  btn.classList.add('active');
  document.querySelectorAll('.port-item').forEach(item=>{
    const show=cat==='all'||item.dataset.pcat===cat;
    item.style.display=show?'block':'none';
  });
}

/* ══════════════════════════════════
   STYLE QUIZ
══════════════════════════════════ */
let quizAnswers=[];
const styleResults=[
  {name:'The Quiet Luxurian',desc:'You crave spaces that feel hotel-like but personal — rich textures, layered warmth, and considered detail. Our Master Bedroom and Spa Bathroom services are a perfect match.'},
  {name:'The Refined Modernist',desc:'You value precision, calm and quality above all. Clean-lined contemporary spaces with exceptional materials. Our Living Room and Home Office packages are ideal for you.'},
  {name:'The Social Host',desc:'Your home is a stage for life and entertaining. Open layouts, statement kitchens and dramatic living spaces define your ideal environment.'},
  {name:'The Natural Soul',desc:'You want your home to feel like a breath of fresh air — organic materials, indoor-outdoor flow, and spaces that calm the mind. Our Outdoor and Wellness services call your name.'}
];
function quizSelect(el,step){
  const container=el.parentElement;
  container.querySelectorAll('.quiz-opt').forEach(o=>o.classList.remove('selected'));
  el.classList.add('selected');
  quizAnswers[step-1]=el.querySelector('.quiz-opt-label').textContent;
  setTimeout(()=>goNextStep(step),420);
}
function goNextStep(step){
  if(step<3){
    document.getElementById('qs'+step).classList.remove('active');
    document.getElementById('qs'+(step+1)).classList.add('active');
  } else {
    document.getElementById('qs3').classList.remove('active');
    const res=styleResults[Math.floor(Math.random()*styleResults.length)];
    document.getElementById('qrStyle').textContent=res.name;
    document.getElementById('qrDesc').textContent=res.desc;
    document.getElementById('qs-result').classList.add('active');
  }
}
function restartQuiz(){
  quizAnswers=[];
  document.querySelectorAll('.quiz-step').forEach(s=>s.classList.remove('active'));
  document.querySelectorAll('.quiz-opt').forEach(o=>o.classList.remove('selected'));
  document.getElementById('qs1').classList.add('active');
}

/* ══════════════════════════════════
   CTA SUBMIT
══════════════════════════════════ */
function submitCta(btn){
  btn.textContent='Sent ✓';
  btn.style.background='var(--sage)';
  btn.style.color='var(--white)';
}