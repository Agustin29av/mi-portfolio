// src/components/motion/Walker.tsx
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from "motion/react";
import { useEffect, useRef } from "react";
import { scrollToTarget } from "../../lib/scroll";

/** Alto de cada pata, en píxeles del dibujo, en los dos pasos de la caminata. */
const LEGS = [
  { x: 2, a: 2, b: 1 },
  { x: 4, a: 1, b: 2 },
  { x: 7, a: 2, b: 1 },
  { x: 9, a: 1, b: 2 },
];

/**
 * Bichito pixelado que anda por el margen derecho: baja cuando se baja por la página y sube
 * cuando se sube. Marca por dónde va la lectura y, con un clic, vuelve arriba.
 */
export function Walker() {
  const ref = useRef<HTMLButtonElement>(null);
  const stop = useRef<number | undefined>(undefined);
  const { scrollY, scrollYProgress } = useScroll();
  const top = useTransform(scrollYProgress, [0, 1], ["14svh", "88svh"]);
  const opacity = useTransform(scrollYProgress, [0, 0.03], [0, 1]);

  // Mueve las patas solo mientras la página se mueve. Va por atributo para no volver a dibujar en cada cuadro.
  useMotionValueEvent(scrollY, "change", () => {
    const el = ref.current;
    if (!el) return;
    el.dataset.walking = "true";
    window.clearTimeout(stop.current);
    stop.current = window.setTimeout(() => delete el.dataset.walking, 140);
  });
  useEffect(() => () => window.clearTimeout(stop.current), []);

  return (
    <motion.button
      ref={ref}
      type="button"
      aria-label="Volver arriba"
      data-cursor="Arriba"
      onClick={() => scrollToTarget(0)}
      style={{ top, opacity }}
      className="walker pointer-events-none fixed right-0 z-20 text-accent lg:right-[calc((min(4vw,56px)-36px)/2)] fine:pointer-events-auto"
    >
      <svg
        aria-hidden
        viewBox="0 0 12 8"
        shapeRendering="crispEdges"
        className="walker-body block h-[16px] w-[24px] fill-current lg:h-[24px] lg:w-[36px]"
      >
        <rect x="2" y="0" width="8" height="6" />
        <rect x="0" y="2" width="2" height="2" />
        <rect x="10" y="2" width="2" height="2" />
        <g className="walker-eyes fill-ink">
          <rect x="4" y="2" width="1" height="2" />
          <rect x="7" y="2" width="1" height="2" />
        </g>
        <g className="walker-step-a">
          {LEGS.map(({ x, a }) => (
            <rect key={x} x={x} y="6" width="1" height={a} />
          ))}
        </g>
        <g className="walker-step-b">
          {LEGS.map(({ x, b }) => (
            <rect key={x} x={x} y="6" width="1" height={b} />
          ))}
        </g>
      </svg>
    </motion.button>
  );
}
