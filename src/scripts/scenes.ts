// Shared by every page. Any element marked data-scene gets .is-in when it reaches the
// middle of the screen; its [data-in] children then rise in (CSS in base.css).
// 1. Entrances start as a scene comes into view; the home page's dots follow the scene
//    in the middle of the screen. (Separate, so a short last section still appears.)
const dots = document.querySelectorAll<HTMLElement>('[data-dot]');
const enter = new IntersectionObserver(
  (entries) => {
    for (const e of entries) if (e.isIntersecting) e.target.classList.add('is-in');
  },
  { rootMargin: '0px 0px -15% 0px' },
);
const middle = new IntersectionObserver(
  (entries) => {
    for (const e of entries) {
      if (e.isIntersecting) dots.forEach((d) => d.toggleAttribute('aria-current', d.dataset.dot === e.target.id));
    }
  },
  { rootMargin: '-45% 0px -45% 0px' },
);
document.querySelectorAll('[data-scene]').forEach((s) => {
  enter.observe(s);
  if (dots.length) middle.observe(s);
});

// 2. Pinned scenes: --p is how far through the scene we are (0 to 1), data-step the
//    nearest stop. Children marked data-at="n" get .is-on at stop n.
const pins = [...document.querySelectorAll<HTMLElement>('[data-pin]')];
let queued = false;
const update = () => {
  queued = false;
  for (const el of pins) {
    const r = el.getBoundingClientRect();
    const room = r.height - innerHeight;
    const p = room > 0 ? Math.min(1, Math.max(0, -r.top / room)) : 0;
    el.style.setProperty('--p', p.toFixed(4));
    const step = String(Math.round(p * (Number(el.dataset.pin) - 1)));
    if (el.dataset.step === step) continue;
    el.dataset.step = step;
    el.querySelectorAll<HTMLElement>('[data-at]').forEach((c) => c.classList.toggle('is-on', c.dataset.at === step));
  }
};
addEventListener(
  'scroll',
  () => {
    if (!queued) requestAnimationFrame(update);
    queued = true;
  },
  { passive: true },
);
addEventListener('resize', update);
update();

