import { gsap } from 'gsap';

type Cleanup = () => void;

/** Cursor label for [data-cursor="View"] targets. The native cursor is never hidden. */
export function cursorLabel(): Cleanup {
  const el = document.getElementById('cursor');
  if (!el) return () => {};
  const text = el.querySelector('span')!;
  const x = gsap.quickTo(el, 'x', { duration: 0.45, ease: 'power3.out' });
  const y = gsap.quickTo(el, 'y', { duration: 0.45, ease: 'power3.out' });

  const move = (e: PointerEvent) => { x(e.clientX); y(e.clientY); };
  const over = (e: PointerEvent) => {
    const t = (e.target as Element).closest<HTMLElement>('[data-cursor]');
    if (t) text.textContent = t.dataset.cursor!;
    el.classList.toggle('is-on', !!t);
  };
  addEventListener('pointermove', move, { passive: true });
  addEventListener('pointerover', over, { passive: true });
  return () => {
    removeEventListener('pointermove', move);
    removeEventListener('pointerover', over);
    el.classList.remove('is-on');
  };
}

/** [data-magnetic] leans a few pixels toward the pointer. */
export function magnetic(): Cleanup {
  const offs: Cleanup[] = [];
  document.querySelectorAll<HTMLElement>('[data-magnetic]').forEach((el) => {
    const x = gsap.quickTo(el, 'x', { duration: 0.5, ease: 'power3.out' });
    const y = gsap.quickTo(el, 'y', { duration: 0.5, ease: 'power3.out' });
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      x((e.clientX - r.left - r.width / 2) * 0.22);
      y((e.clientY - r.top - r.height / 2) * 0.3);
    };
    const leave = () => { x(0); y(0); };
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerleave', leave);
    offs.push(() => { el.removeEventListener('pointermove', move); el.removeEventListener('pointerleave', leave); });
  });
  return () => offs.forEach((f) => f());
}