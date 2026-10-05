import { gsap } from 'gsap';
import { SplitText } from 'gsap/SplitText';
import { ease, dur } from './tokens';

const enter = (trigger: Element) => ({ trigger, start: 'top 88%', once: true });

/** [data-reveal] = fade up · "stagger" = children in sequence · "lines" = masked line reveal */
export function reveal(root: ParentNode = document) {
  root.querySelectorAll<HTMLElement>('[data-reveal]').forEach((el) => {
    const kind = el.dataset.reveal;
    if (kind === 'lines') {
      SplitText.create(el, {
        type: 'lines',
        mask: 'lines',
        autoSplit: true,
        onSplit(self) {
          gsap.set(el, { opacity: 1 });
          return gsap.from(self.lines, { yPercent: 110, duration: dur.slow, ease: ease.out, stagger: 0.08, scrollTrigger: enter(el) });
        },
      });
      return;
    }
    const targets = kind === 'stagger' ? el.children : el;
    if (kind === 'stagger') gsap.set(el, { opacity: 1 });
    gsap.fromTo(
      targets,
      { opacity: 0, y: 28 },
      { opacity: 1, y: 0, duration: dur.slow, ease: ease.out, stagger: 0.08, scrollTrigger: enter(el) },
    );
  });
}

/** [data-mask] = clip-path wipe while the inner image counter-moves */
export function maskedImages(root: ParentNode = document) {
  root.querySelectorAll<HTMLElement>('[data-mask]').forEach((el) => {
    const inner = el.firstElementChild; // not the <img>, so parallax can own it
    const tl = gsap.timeline({ scrollTrigger: enter(el) });
    tl.fromTo(el, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.3, ease: ease.inOut });
    if (inner) tl.fromTo(inner, { scale: 1.25, yPercent: 8 }, { scale: 1, yPercent: 0, duration: 1.6, ease: ease.out }, 0);
  });
}

/** [data-parallax] = inner image drifts against scroll (desktop only) */
export function parallax(root: ParentNode = document) {
  root.querySelectorAll<HTMLElement>('[data-parallax]').forEach((el) => {
    const img = el.querySelector('img');
    if (!img) return;
    gsap.fromTo(
      img,
      { yPercent: -7, scale: 1.16 },
      { yPercent: 7, scale: 1.16, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } },
    );
  });
}

/** [data-count] = number counts up once when it enters */
export function counters(root: ParentNode = document) {
  root.querySelectorAll<HTMLElement>('[data-count]').forEach((el) => {
    const target = Number(el.dataset.count);
    const from = target > 1000 ? target - 60 : 0; // years shouldn't count from zero
    const state = { v: from };
    el.textContent = String(from);
    gsap.to(state, {
      v: target,
      duration: 1.8,
      ease: ease.soft,
      scrollTrigger: enter(el),
      onUpdate: () => { el.textContent = String(Math.round(state.v)); },
    });
  });
}
