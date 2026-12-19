// src/lib/motion.ts
import type { MouseEvent } from 'react';
import { scrollToTarget } from './scroll';

/** Curva de salida larga: arranca rápido y frena despacio. Es la de casi todas las entradas. */
export const EASE = [0.16, 1, 0.3, 1] as const;

/** Lleva a la sección con scroll suave y deja el ancla en la dirección. */
export function goToAnchor(e: MouseEvent<HTMLAnchorElement>) {
  const href = e.currentTarget.getAttribute('href');
  if (!href?.startsWith('#') || e.ctrlKey || e.metaKey || e.shiftKey) return;
  e.preventDefault();
  scrollToTarget(href === '#' ? 0 : href);
  history.replaceState(null, '', href === '#' ? location.pathname : href);
}

/** Separa un texto en palabras; lo que va entre *asteriscos* queda marcado como énfasis. */
export function splitWords(text: string) {
  return text
    .split('*')
    .flatMap((chunk, i) =>
      chunk
        .split(/\s+/)
        .filter(Boolean)
        .map((word) => ({ word, em: i % 2 === 1 })),
    );
}
