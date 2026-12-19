// src/components/motion/Cursor.tsx
import { motion, useMotionValue, useSpring } from 'motion/react';
import { useEffect, useState } from 'react';
import { EASE } from '../../lib/motion';
import { useMediaQuery } from '../../lib/useMediaQuery';
import { ArrowIcon } from '../ui/Icons';

const spring = { stiffness: 420, damping: 36, mass: 0.5 };

interface CursorState {
  /** Texto de `data-cursor` del elemento bajo el puntero. */
  label: string | null;
  /** El puntero está sobre un link o un botón. */
  active: boolean;
  visible: boolean;
}

function Follower() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, spring);
  const sy = useSpring(y, spring);
  const [state, setState] = useState<CursorState>({ label: null, active: false, visible: false });

  useEffect(() => {
    const update = (next: Partial<CursorState>) =>
      setState((prev) =>
        (Object.keys(next) as (keyof CursorState)[]).every((key) => prev[key] === next[key])
          ? prev
          : { ...prev, ...next },
      );

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      x.set(e.clientX);
      y.set(e.clientY);
      update({ visible: true });
    };
    const onOver = (e: PointerEvent) => {
      const target = e.target instanceof Element ? e.target : null;
      update({
        label: target?.closest<HTMLElement>('[data-cursor]')?.dataset.cursor ?? null,
        active: !!target?.closest('a, button, label, input, textarea'),
      });
    };
    const onLeave = () => update({ visible: false });

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerover', onOver, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerover', onOver);
      document.documentElement.removeEventListener('pointerleave', onLeave);
    };
  }, [x, y]);

  const { label, active, visible } = state;
  const size = label ? 108 : active ? 44 : 12;

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed top-0 left-0 z-[70]"
      style={{ x: sx, y: sy, mixBlendMode: label ? 'normal' : 'difference' }}
    >
      <motion.div
        className="absolute grid -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-bone"
        initial={false}
        animate={{
          width: size,
          height: size,
          opacity: visible ? 1 : 0,
          backgroundColor: label ? '#ff5a2b' : active ? 'rgba(236, 231, 221, 0)' : '#ece7dd',
        }}
        transition={{ duration: 0.45, ease: EASE }}
      >
        {label && (
          <motion.span
            key={label}
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.35, ease: EASE, delay: 0.08 }}
            className="label flex items-center gap-1.5 font-medium whitespace-nowrap text-ink"
          >
            {label}
            <ArrowIcon width={12} height={12} />
          </motion.span>
        )}
      </motion.div>
    </motion.div>
  );
}

/** Punto que sigue al puntero: se abre en un aro sobre los links y muestra un texto sobre los proyectos. */
export function Cursor() {
  const fine = useMediaQuery('(hover: hover) and (pointer: fine)');
  return fine ? <Follower /> : null;
}
