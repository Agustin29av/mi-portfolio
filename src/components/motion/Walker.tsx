// src/components/motion/Walker.tsx
import { animate, motion, useMotionValue } from 'motion/react';
import type { MotionValue } from 'motion/react';
import { useEffect, useRef } from 'react';

/** Alto de cada pata, en píxeles del dibujo, en los dos pasos de la caminata. */
const LEGS = [
  { x: 2, a: 2, b: 1 },
  { x: 4, a: 1, b: 2 },
  { x: 7, a: 2, b: 1 },
  { x: 9, a: 1, b: 2 },
];

/** Píxeles por segundo al caminar. */
const SPEED = 70;

const rand = (min: number, max: number) => min + Math.random() * (max - min);
const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), max);

/**
 * Bichito pixelado que anda suelto por el fondo: aparece en cualquier lugar, da unas vueltas,
 * se va y al rato vuelve en otro lado. Va detrás del contenido, así que pasa por atrás de las
 * tarjetas y los textos. Es decorativo y con movimiento reducido no aparece.
 */
export function Walker() {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let alive = true;
    let timer: number | undefined;
    let walk: { stop: () => void } | undefined;

    const wait = (ms: number) =>
      new Promise<void>((resolve) => {
        timer = window.setTimeout(resolve, ms);
      });

    const walkTo = async (axis: MotionValue<number>, to: number) => {
      el.dataset.walking = 'true';
      const controls = animate(axis, to, { duration: Math.abs(to - axis.get()) / SPEED, ease: 'linear' });
      walk = controls;
      await controls;
      delete el.dataset.walking;
    };

    const live = async () => {
      await wait(rand(3000, 5000));
      while (alive) {
        // Con la pestaña en segundo plano no hace nada.
        if (document.hidden) {
          await wait(1500);
          continue;
        }
        const maxX = window.innerWidth - el.offsetWidth - 12;
        const maxY = window.innerHeight - el.offsetHeight - 24;
        x.set(rand(12, maxX));
        y.set(rand(96, maxY));
        el.dataset.state = 'in';

        const strolls = Math.round(rand(2, 4));
        for (let i = 0; i < strolls && alive; i++) {
          await wait(rand(500, 1500));
          const distance = rand(110, 380) * (Math.random() < 0.5 ? -1 : 1);
          if (Math.random() < 0.7) await walkTo(x, clamp(x.get() + distance, 12, maxX));
          else await walkTo(y, clamp(y.get() + distance * 0.6, 96, maxY));
        }

        await wait(rand(700, 1600));
        el.dataset.state = 'out';
        await wait(rand(3000, 8000));
      }
    };
    void live();

    return () => {
      alive = false;
      window.clearTimeout(timer);
      walk?.stop();
    };
  }, [x, y]);

  return (
    <motion.div
      ref={ref}
      aria-hidden
      style={{ x, y }}
      className="walker pointer-events-none fixed top-0 left-0 -z-10 text-accent"
    >
      <svg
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
          {LEGS.map(({ x: legX, a }) => (
            <rect key={legX} x={legX} y="6" width="1" height={a} />
          ))}
        </g>
        <g className="walker-step-b">
          {LEGS.map(({ x: legX, b }) => (
            <rect key={legX} x={legX} y="6" width="1" height={b} />
          ))}
        </g>
      </svg>
    </motion.div>
  );
}
