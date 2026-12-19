// src/lib/scroll.ts
import Lenis from 'lenis';

let lenis: Lenis | null = null;

/** Activa el scroll con inercia. Con movimiento reducido no hace nada y queda el scroll nativo. */
export function startSmoothScroll() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  lenis = new Lenis({ autoRaf: true, lerp: 0.1, wheelMultiplier: 0.9 });
  return () => {
    lenis?.destroy();
    lenis = null;
  };
}

/** Va a una sección (`#id`) o a una posición en píxeles. */
export function scrollToTarget(target: string | number) {
  if (lenis) {
    lenis.scrollTo(target, { duration: 1.4 });
    return;
  }
  if (typeof target === 'number') window.scrollTo({ top: target });
  else document.querySelector(target)?.scrollIntoView();
}

/** Frena el scroll de la página mientras hay algo abierto encima (menú, ventana del CV). */
export function lockScroll(locked: boolean) {
  if (locked) lenis?.stop();
  else lenis?.start();
}
