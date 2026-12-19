// src/components/layout/Preloader.tsx
import { animate, AnimatePresence, motion } from 'motion/react';
import { useEffect, useState } from 'react';
import { portfolioData } from '../../data/portfolioData';
import { EASE } from '../../lib/motion';

/** Telón de entrada: cuenta hasta 100 y se levanta. `onDone` avisa cuando empieza a irse. */
export function Preloader({ onDone }: { onDone: () => void }) {
  const [count, setCount] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const controls = animate(0, 100, {
      duration: 1.25,
      ease: [0.65, 0, 0.35, 1],
      onUpdate: (value) => setCount(Math.round(value)),
      onComplete: () => {
        setDone(true);
        onDone();
      },
    });
    return () => controls.stop();
  }, [onDone]);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          aria-hidden
          className="fixed inset-0 z-[80] flex flex-col justify-between bg-ink p-[clamp(20px,4vw,56px)] text-bone"
          exit={{ clipPath: 'inset(0 0 100% 0)' }}
          initial={{ clipPath: 'inset(0 0 0% 0)' }}
          transition={{ duration: 0.9, ease: EASE }}
        >
          <div className="label flex justify-between text-ash">
            <span>{portfolioData.personal.name}</span>
            <span>Portfolio</span>
          </div>
          <div>
            <p className="display text-right text-[clamp(96px,22vw,320px)] leading-[0.8] tabular-nums">
              {String(count).padStart(2, '0')}
            </p>
            <div className="mt-6 h-px bg-bone/15">
              <div
                className="h-full origin-left bg-accent"
                style={{ transform: `scaleX(${count / 100})` }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
