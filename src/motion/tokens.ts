// Mirrors the motion tokens in global.css.
export const ease = {
  out: 'expo.out',
  soft: 'power3.out',
  inOut: 'power4.inOut',
};

export const dur = { fast: 0.2, base: 0.6, slow: 1.1 };

export const media = {
  motion: '(prefers-reduced-motion: no-preference)',
  reduce: '(prefers-reduced-motion: reduce)',
  desktop: '(min-width: 64rem)',
  finePointer: '(hover: hover) and (pointer: fine)',
};
