import { mountScrollReveals } from './scroll-reveal.js';

mountScrollReveals();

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
    if (e.key === 'Escape') {toggle.setAttribute('aria-expanded', 'false');nav.classList.remove('open');}
  });
}

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const desktopStory = window.matchMedia('(min-width: 761px)');

document.querySelectorAll('[data-scroll-story]').forEach(story => {
  const steps = [...story.querySelectorAll('[data-story-step]')];
  const current = story.querySelector('[data-story-current]');
  if (!steps.length || !current) return;

  let frame = 0;
  let activeIndex = 0;

  const setActive = index => {
    activeIndex = index;
    steps.forEach((step, stepIndex) => {
      const active = stepIndex === index;
      step.classList.toggle('is-active', active);
      if (active) step.setAttribute('aria-current', 'step');
      else step.removeAttribute('aria-current');
    });
    current.textContent = String(index + 1).padStart(2, '0');
  };

  const updateStory = () => {
    frame = 0;
    if (!desktopStory.matches || reduceMotion.matches) {
      story.style.setProperty('--story-progress', '1');
      setActive(0);
      return;
    }

    const viewportFocus = window.innerHeight * .48;
    let closest = 0;
    let closestDistance = Infinity;
    steps.forEach((step, index) => {
      const rect = step.getBoundingClientRect();
      const distance = Math.abs(rect.top + rect.height / 2 - viewportFocus);
      if (distance < closestDistance) {
        closestDistance = distance;
        closest = index;
      }
    });
    setActive(closest);

    const rect = story.getBoundingClientRect();
    const travel = Math.max(1, story.offsetHeight - window.innerHeight);
    const progress = Math.min(1, Math.max(0, -rect.top / travel));
    story.style.setProperty('--story-progress', progress.toFixed(3));
  };

  const requestUpdate = () => {
    if (!frame) frame = requestAnimationFrame(updateStory);
  };

  window.addEventListener('scroll', requestUpdate, { passive: true });
  window.addEventListener('resize', requestUpdate, { passive: true });
  reduceMotion.addEventListener('change', requestUpdate);
  desktopStory.addEventListener('change', requestUpdate);
  updateStory();
});
