const ruhig=matchMedia('(prefers-reduced-motion: reduce)').matches;
const $$=s=>[...document.querySelectorAll(s)];
if(!ruhig&&window.gsap&&window.ScrollTrigger){
  gsap.registerPlugin(ScrollTrigger);
  // Der Strich zieht von links nach rechts durch
  const zu='inset(-60% 104% -60% -4%)',auf='inset(-60% -4% -60% -4%)';
  gsap.set('.strich svg,.weg svg',{clipPath:zu});
  if(document.querySelector('.auftakt'))gsap.timeline({defaults:{ease:'expo.out'}})
    .from('.bild',{yPercent:14,duration:1.3},0)
    .from('.wort h1>span',{yPercent:40,clipPath:'inset(0 0 100% 0)',duration:1,stagger:.09,clearProps:'clipPath'},.1)
    .to('.strich svg',{clipPath:auf,duration:.75,ease:'power2.inOut'},1.15);
  else gsap.to('.strich svg',{clipPath:auf,duration:.75,ease:'power2.inOut',delay:.8});
  if(document.querySelector('.auftakt'))gsap.to('.bild',{yPercent:9,ease:'none',scrollTrigger:{trigger:'.auftakt',start:'top top',end:'bottom top',scrub:true},immediateRender:false});
  if(document.querySelector('.probe')){const t=gsap.timeline({scrollTrigger:{trigger:'.probe',start:'top 62%',end:'bottom 45%',scrub:.5}});
  $$('.probe .weg').forEach((w,i)=>{t.to(w.querySelector('svg'),{clipPath:auf,ease:'none',duration:1},i).from($$('.rand>p')[i],{opacity:.12,duration:.5},i+.5)});
  gsap.from('.neu .laut',{clipPath:'inset(0 100% 0 0)',ease:'none',scrollTrigger:{trigger:'.neu',start:'top 80%',end:'top 35%',scrub:.5}});}
  $$('.weg').filter(w=>!w.closest('.probe')).forEach((w,i)=>gsap.to(w.querySelector('svg'),{clipPath:auf,duration:.6,ease:'power2.inOut',delay:w.closest('.p2')?.15*(i%5):0,scrollTrigger:{trigger:w,start:'top 72%'}}));
  $$('.dafuer').forEach(d=>gsap.from(d,{clipPath:'inset(0 100% 0 0)',ease:'none',scrollTrigger:{trigger:d,start:'top 82%',end:'top 48%',scrub:.5}}));
  if(document.querySelector('.titel'))gsap.fromTo('.titel h1>span',{yPercent:30,clipPath:'inset(-20% -10% 100% -10%)'},{yPercent:0,clipPath:'inset(-20% -10% -20% -10%)',duration:.9,stagger:.08,ease:'expo.out',clearProps:'clipPath'});
  if(document.querySelector('.zeig img'))gsap.from('.zeig img',{yPercent:12,ease:'none',scrollTrigger:{trigger:'.zeig',start:'top bottom',end:'center center',scrub:.5}});
  if(document.querySelector('.los:not(.zeig)'))gsap.from('.los:not(.zeig) h2',{xPercent:-6,ease:'none',scrollTrigger:{trigger:'.los:not(.zeig)',start:'top bottom',end:'top 20%',scrub:.5}});
}

// Menue: mit Escape, Klick daneben oder Linkklick schliessen
const menues=$$('.kopf details');
menues.forEach(d=>d.addEventListener('click',e=>{if(e.target.closest('a'))d.open=false}));
document.addEventListener('click',e=>menues.forEach(d=>{if(!d.contains(e.target))d.open=false}));
document.addEventListener('keydown',e=>{if(e.key==='Escape')menues.forEach(d=>{if(d.open){d.open=false;d.querySelector('summary').focus()}})});
const demo=document.querySelector('#project-demo');
if(demo)$$('[data-device]').forEach(b=>b.addEventListener('click',()=>{demo.classList.toggle('mobile',b.dataset.device==='mobile');$$('[data-device]').forEach(o=>o.setAttribute('aria-pressed',String(o===b)))}));
