// src/components/motion/Walker.tsx
import { animate, motion, motionValue, useMotionValue } from 'motion/react';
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
/** A qué distancia del puntero se asusta. */
const SCARE_RADIUS = 90;
/** Alto de la franja de arriba donde no se asoma, para no quedar debajo del menú. */
const TOP_SAFE = 120;
/** Cuánto se aleja de las esquinas redondeadas al asomarse por un costado. */
const CORNER = 40;
/** Las cosas detrás de las que se esconde llevan este atributo. */
const HIDEOUT = '[data-hideout]';

type Edge = 'top' | 'left' | 'right';

/** Un lugar para asomarse: el borde de un elemento y a qué altura de ese borde. */
interface Perch {
  el: Element;
  edge: Edge;
  along: number;
}

const rand = (min: number, max: number) => min + Math.random() * (max - min);
const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), max);

/** Entre qué valores puede moverse a lo largo de un borde sin salirse de la pantalla ni del elemento. */
function alongRange(rect: DOMRect, edge: Edge, w: number, h: number): [number, number] {
  const inset = Math.min(64, rect.width * 0.12);
  if (edge === 'top') {
    return [
      Math.max(rect.left + inset, 8) - rect.left,
      Math.min(rect.right - inset, window.innerWidth - 8) - w - rect.left,
    ];
  }
  return [
    Math.max(rect.top + CORNER, TOP_SAFE) - rect.top,
    Math.min(rect.bottom - CORNER, window.innerHeight - 40) - h - rect.top,
  ];
}

/** Dónde queda el bichito en un borde. `out` va de 0 (escondido atrás) a 1 (asomado). */
function perchPosition({ el, edge, along }: Perch, out: number, w: number, h: number) {
  const rect = el.getBoundingClientRect();
  if (edge === 'top') return { x: rect.left + along, y: rect.top + 4 - out * (h * 0.62 + 4) };
  if (edge === 'left') return { x: rect.left + 4 - out * (w * 0.6 + 4), y: rect.top + along };
  return { x: rect.right - w - 4 + out * (w * 0.6 + 4), y: rect.top + along };
}

/** Si al asomarse por ahí se lo ve: en pantalla, fuera del menú y sin otra cosa que lo tape. */
function perchIsOpen(perch: Perch, w: number, h: number) {
  const { x, y } = perchPosition(perch, 1, w, h);
  const cx = x + w / 2;
  const cy = y + h * 0.3;
  if (cx < 4 || cx > window.innerWidth - 4 || cy < TOP_SAFE - 20 || cy > window.innerHeight - 24)
    return false;
  return !isCovered(cx, cy);
}

/** Si en ese punto de la pantalla hay algo que lo taparía. */
function isCovered(x: number, y: number) {
  return document.elementsFromPoint(x, y).some((node) => node.closest(HIDEOUT) || node.tagName === 'IMG');
}

/** Elige al azar un borde a la vista desde donde asomarse, o nada si no hay ninguno. */
function findPerch(w: number, h: number): Perch | null {
  const options: Perch[] = [];
  for (const el of document.querySelectorAll(HIDEOUT)) {
    const rect = el.getBoundingClientRect();
    if (rect.bottom < 0 || rect.top > window.innerHeight || rect.width < w * 3) continue;
    const edges: Edge[] = ['top'];
    if (rect.left > w * 0.6 + 4) edges.push('left');
    if (window.innerWidth - rect.right > w * 0.6 + 4) edges.push('right');
    for (const edge of edges) {
      const [min, max] = alongRange(rect, edge, w, h);
      if (max > min) options.push({ el, edge, along: rand(min, max) });
    }
  }
  const open = options.filter((option) => perchIsOpen(option, w, h));
  return open.length ? open[Math.floor(Math.random() * open.length)] : null;
}

/**
 * Bichito pixelado que anda suelto por el fondo, detrás del contenido. Se esconde atrás de las
 * tarjetas y las fotos y se asoma por sus bordes, o cruza caminando por las zonas vacías. Sigue
 * al puntero con la mirada y, si se le acerca, se asusta y se esconde. Es decorativo y con
 * movimiento reducido no aparece.
 */
export function Walker() {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let alive = true;
    let scared = false;
    let perch: Perch | null = null;
    let frame = 0;
    let napTimer: number | undefined;
    let waitTimer: number | undefined;
    let wake: (() => void) | undefined;
    let moving: { stop: () => void } | undefined;
    const out = motionValue(0);

    /** Pausa que nada interrumpe. */
    const nap = (ms: number) =>
      new Promise<void>((resolve) => {
        napTimer = window.setTimeout(resolve, ms);
      });

    /** Pausa que se corta si se asusta. */
    const wait = (ms: number) =>
      new Promise<void>((resolve) => {
        wake = resolve;
        waitTimer = window.setTimeout(resolve, ms);
      });

    /** Mueve un valor y termina también si lo frenan a mitad de camino. */
    const run = (
      value: MotionValue<number>,
      to: number,
      duration: number,
      ease: 'linear' | 'easeOut' = 'easeOut',
    ) =>
      new Promise<void>((resolve) => {
        const controls = animate(value, to, {
          duration,
          ease,
          onComplete: resolve,
        });
        moving = {
          stop: () => {
            controls.stop();
            resolve();
          },
        };
      });

    const scare = (alert: boolean) => {
      if (scared) return;
      scared = true;
      if (alert) el.dataset.alert = 'true';
      window.clearTimeout(waitTimer);
      moving?.stop();
      wake?.();
    };

    /** Mientras está asomado sigue al elemento, que se mueve con el scroll. */
    const follow = () => {
      if (!perch) return;
      if (!perch.el.isConnected) scare(false);
      else {
        const position = perchPosition(perch, out.get(), el.offsetWidth, el.offsetHeight);
        x.set(position.x);
        y.set(position.y);
        const head = perch.edge === 'top' ? position.y : position.y + el.offsetHeight / 2;
        if (head < TOP_SAFE - 30 || head > window.innerHeight - 10) scare(false);
      }
      frame = requestAnimationFrame(follow);
    };

    /** Se asoma por el borde de algo, espía un rato y se vuelve a esconder. */
    const peek = async (spot: Perch) => {
      perch = spot;
      out.set(0);
      follow();
      el.dataset.state = 'in';
      await run(out, 1, 0.45);

      let looks = Math.round(rand(1, 3));
      while (alive && !scared && looks-- > 0) {
        await wait(rand(900, 2200));
        if (scared) break;
        const mood = Math.random();
        if (mood < 0.4) {
          // Se agacha un poco y vuelve a mirar.
          await run(out, 0.3, 0.16);
          await wait(rand(250, 600));
          if (!scared) await run(out, 1, 0.28);
        } else if (mood < 0.75) {
          // Se corre por atrás y se asoma en otro punto del mismo borde.
          await run(out, 0, 0.2);
          const [min, max] = alongRange(
            spot.el.getBoundingClientRect(),
            spot.edge,
            el.offsetWidth,
            el.offsetHeight,
          );
          spot.along = clamp(
            spot.along + rand(70, 190) * (Math.random() < 0.5 ? -1 : 1),
            min,
            Math.max(min, max),
          );
          await wait(rand(300, 700));
          if (!scared) await run(out, 1, 0.4);
        }
      }

      // Si lo vieron, se queda duro un instante y se esconde de golpe.
      if (scared && el.dataset.alert) await nap(340);
      await run(out, 0, scared ? 0.1 : 0.3);
      el.dataset.state = 'out';
      cancelAnimationFrame(frame);
      perch = null;
    };

    /** Aparece en una zona vacía y da unas vueltas caminando. */
    const stroll = async () => {
      const maxX = window.innerWidth - el.offsetWidth - 12;
      const maxY = window.innerHeight - el.offsetHeight - 24;
      // Arranca en un lugar despejado; si no encuentra ninguno, esta vez no sale.
      let tries = 12;
      do {
        x.set(rand(12, maxX));
        y.set(rand(TOP_SAFE, maxY));
      } while (--tries > 0 && isCovered(x.get() + el.offsetWidth / 2, y.get() + el.offsetHeight / 2));
      if (tries === 0) return;
      el.dataset.state = 'in';

      let laps = Math.round(rand(2, 4));
      while (alive && !scared && laps-- > 0) {
        await wait(rand(500, 1500));
        if (scared) break;
        const distance = rand(110, 380) * (Math.random() < 0.5 ? -1 : 1);
        const sideways = Math.random() < 0.7;
        const axis = sideways ? x : y;
        const to = sideways
          ? clamp(x.get() + distance, 12, maxX)
          : clamp(y.get() + distance * 0.6, TOP_SAFE, maxY);
        el.dataset.walking = 'true';
        await run(axis, to, Math.abs(to - axis.get()) / SPEED, 'linear');
        delete el.dataset.walking;
      }

      if (!scared) await wait(rand(700, 1600));
      if (scared && el.dataset.alert) await nap(340);
      el.dataset.state = 'out';
    };

    const live = async () => {
      await nap(rand(2500, 4000));
      while (alive) {
        // Con la pestaña en segundo plano no hace nada.
        if (document.hidden) {
          await nap(1500);
          continue;
        }
        scared = false;
        delete el.dataset.alert;
        const spot = Math.random() < 0.7 ? findPerch(el.offsetWidth, el.offsetHeight) : null;
        if (spot) await peek(spot);
        else await stroll();
        // Después de un susto vuelve enseguida: juega a las escondidas.
        await nap(scared ? rand(900, 1800) : rand(2500, 6000));
      }
    };
    void live();

    /** Con el mouse lo sigue con la mirada; si el puntero o un toque le caen cerca, se asusta. */
    const onPointer = (e: PointerEvent) => {
      if (el.dataset.state !== 'in') return;
      const rect = el.getBoundingClientRect();
      const dx = e.clientX - (rect.left + rect.width / 2);
      const dy = e.clientY - (rect.top + rect.height / 2);
      if (e.pointerType === 'mouse') {
        el.style.setProperty('--look', String(Math.abs(dx) < 24 ? 0 : Math.sign(dx)));
      }
      if (Math.hypot(dx, dy) < SCARE_RADIUS) scare(true);
    };
    window.addEventListener('pointermove', onPointer, { passive: true });
    window.addEventListener('pointerdown', onPointer, { passive: true });

    return () => {
      alive = false;
      scared = true;
      window.removeEventListener('pointermove', onPointer);
      window.removeEventListener('pointerdown', onPointer);
      window.clearTimeout(napTimer);
      window.clearTimeout(waitTimer);
      cancelAnimationFrame(frame);
      moving?.stop();
      wake?.();
    };
  }, [x, y]);

  return (
    <motion.div
      ref={ref}
      aria-hidden
      style={{ x, y }}
      className="walker pointer-events-none fixed top-0 left-0 -z-10 text-accent"
    >
      <div className="walker-pop relative">
        <svg
          viewBox="0 0 1 4"
          shapeRendering="crispEdges"
          className="walker-alert absolute bottom-full left-1/2 mb-[2px] h-[8px] w-[2px] -translate-x-1/2 fill-current lg:mb-[3px] lg:h-[12px] lg:w-[3px]"
        >
          <rect x="0" y="0" width="1" height="2" />
          <rect x="0" y="3" width="1" height="1" />
        </svg>
        <svg
          viewBox="0 0 12 8"
          shapeRendering="crispEdges"
          className="walker-body block h-[16px] w-[24px] fill-current lg:h-[24px] lg:w-[36px]"
        >
          <rect x="2" y="0" width="8" height="6" />
          <rect x="0" y="2" width="2" height="2" />
          <rect x="10" y="2" width="2" height="2" />
          <g className="walker-look">
            <g className="walker-eyes fill-ink">
              <rect x="4" y="2" width="1" height="2" />
              <rect x="7" y="2" width="1" height="2" />
            </g>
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
      </div>
    </motion.div>
  );
}
