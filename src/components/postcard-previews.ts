/**
 * Silent video previews on hover (mouse/trackpad only, and only when motion is allowed).
 * Videos use preload="none", so nothing downloads until someone actually points at a card.
 */
export function hoverPreviews(root: Document | HTMLElement) {
  if (!matchMedia('(hover: hover) and (pointer: fine)').matches || matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {};
  const offs: (() => void)[] = [];
  root.querySelectorAll<HTMLVideoElement>('video[data-preview]').forEach((video) => {
    const card = video.closest<HTMLElement>('button, a, .postcard') ?? video.parentElement!;
    const start = () => video.play().then(() => video.classList.add('is-playing')).catch(() => {});
    const stop = () => { video.pause(); video.classList.remove('is-playing'); };
    card.addEventListener('pointerenter', start);
    card.addEventListener('pointerleave', stop);
    offs.push(() => { card.removeEventListener('pointerenter', start); card.removeEventListener('pointerleave', stop); stop(); });
  });
  return () => offs.forEach((off) => off());
}
