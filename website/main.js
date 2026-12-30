const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('#navigation');
if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const opened = toggle.getAttribute('aria-expanded') !== 'true';
    toggle.setAttribute('aria-expanded', String(opened));
    nav.classList.toggle('open', opened);
  });
  nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    toggle.setAttribute('aria-expanded', 'false'); nav.classList.remove('open');
  }));
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {toggle.setAttribute('aria-expanded', 'false');nav.classList.remove('open');toggle.focus();}
  });
  window.addEventListener('resize',()=>{if(innerWidth>1000){toggle.setAttribute('aria-expanded','false');nav.classList.remove('open');}});
}

// Only project imagery responds to scroll. Content stays readable without JS.
const motion = matchMedia('(prefers-reduced-motion: reduce)');
const images = [...document.querySelectorAll('.wipe-media')];
let pending = false;
function renderWipes(){
  pending=false;
  document.documentElement.classList.toggle('motion-ready',!motion.matches);
  for(const image of images){
    const r=image.getBoundingClientRect();
    const progress=motion.matches?1:Math.max(0,Math.min(1,(innerHeight-r.top)/(innerHeight*.65)));
    image.style.setProperty('--wipe',String(progress));
  }
}
function queueWipes(){if(!pending){pending=true;requestAnimationFrame(renderWipes);}}
if(images.length){addEventListener('scroll',queueWipes,{passive:true});addEventListener('resize',queueWipes,{passive:true});motion.addEventListener('change',queueWipes);queueWipes();}

const demo=document.querySelector('#project-demo');
if(demo){document.querySelectorAll('[data-device]').forEach(button=>button.addEventListener('click',()=>{
  const mobile=button.dataset.device==='mobile';demo.classList.toggle('mobile',mobile);
  document.querySelectorAll('[data-device]').forEach(other=>other.setAttribute('aria-pressed',String(other===button)));
}));}

