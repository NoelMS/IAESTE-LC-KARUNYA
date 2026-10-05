import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { media } from './tokens';
import { reveal, maskedImages, parallax, counters } from './reveal';
import { intro } from './intro';
import { missionStory, splitStory } from './scroll';
import { cursorLabel, magnetic } from './hover';

gsap.registerPlugin(ScrollTrigger, SplitText);

let mm: gsap.MatchMedia | undefined;
const html = document.documentElement;

function boot() {
  (window as any).__motion = true;
  mm = gsap.matchMedia();
  mm.add({ motion: media.motion, desktop: media.desktop, fine: media.finePointer }, (ctx) => {
    const { motion, desktop, fine } = ctx.conditions as Record<string, boolean>;
    html.classList.toggle('motion', motion);
    if (desktop) splitStory(motion);
    if (!motion) return; // reduced motion: static, fully readable page

    intro();
    reveal();
    maskedImages();
    counters();
    missionStory(desktop);
    if (desktop) parallax();
    const offs = fine ? [cursorLabel(), magnetic()] : [];
    return () => offs.forEach((f) => f());
  });
  // Fonts shift line breaks; re-measure once they're in.
  document.fonts.ready.then(() => ScrollTrigger.refresh());
}

document.addEventListener('astro:page-load', boot);
document.addEventListener('astro:before-swap', () => mm?.revert());
// The swap replaces <html> attributes; restore the pre-paint motion class before the new page shows.
document.addEventListener('astro:after-swap', () => html.classList.toggle('motion', matchMedia(media.motion).matches));
