// src/components/ui/trackPointer.ts
import type { PointerEvent } from 'react';

/** Guarda la posición del puntero en --x y --y; el CSS la usa para mover la luz. */
export function trackPointer(e: PointerEvent<HTMLElement>) {
  const el = e.currentTarget;
  const { left, top } = el.getBoundingClientRect();
  el.style.setProperty('--x', `${e.clientX - left}px`);
  el.style.setProperty('--y', `${e.clientY - top}px`);
}
