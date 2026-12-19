// src/components/motion/RevealText.tsx
import { motion } from 'motion/react';
import { EASE, splitWords } from '../../lib/motion';

interface RevealTextProps {
  /** Lo que va entre *asteriscos* se muestra en serif itálica. */
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
  /** Con un booleano se controla desde afuera. Sin él, entra cuando aparece en pantalla. */
  show?: boolean;
}

const word = {
  hidden: { y: '112%' },
  show: { y: '0%', transition: { duration: 1.1, ease: EASE } },
};

/** Texto que entra palabra por palabra, cada una subiendo desde atrás de su renglón. */
export function RevealText({ text, className, delay = 0, stagger = 0.06, show }: RevealTextProps) {
  const trigger =
    show === undefined
      ? { whileInView: 'show', viewport: { once: true, margin: '0px 0px -8% 0px' } }
      : { animate: show ? 'show' : 'hidden' };

  return (
    <motion.span
      className={className}
      initial="hidden"
      variants={{ show: { transition: { staggerChildren: stagger, delayChildren: delay } } }}
      {...trigger}
    >
      <span className="sr-only">{text.replaceAll('*', '')}</span>
      {splitWords(text).map(({ word: content, em }, i) => (
        <span key={i} aria-hidden>
          {i > 0 && ' '}
          {/* El relleno deja lugar a tildes y descendentes sin mover el renglón. */}
          <span className="-mt-[0.12em] -mb-[0.2em] inline-block overflow-y-clip pt-[0.12em] pb-[0.2em]">
            <motion.span
              variants={word}
              className={`inline-block will-change-transform ${em ? 'em-serif pr-[0.06em] text-[1.06em]' : ''}`}
            >
              {content}
            </motion.span>
          </span>
        </span>
      ))}
    </motion.span>
  );
}
