import type { PointerEvent } from 'react';

/** Guarda la posición del puntero en --mx y --my; el CSS la usa para mover la luz. */
export function trackPointer(e: PointerEvent<HTMLElement>) {
  if (e.pointerType !== 'mouse') return;
  const el = e.currentTarget;
  const { left, top } = el.getBoundingClientRect();
  el.style.setProperty('--mx', `${e.clientX - left}px`);
  el.style.setProperty('--my', `${e.clientY - top}px`);
}
