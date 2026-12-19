// src/components/motion/Reveal.tsx
import { motion } from 'motion/react';
import type { ReactNode } from 'react';
import { EASE } from '../../lib/motion';

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  /** Cuántos píxeles sube al entrar. */
  y?: number;
}

/** Bloque que aparece subiendo la primera vez que entra en pantalla. */
export function Reveal({ children, className, delay = 0, y = 36 }: RevealProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -8% 0px' }}
      transition={{ duration: 1, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  );
}

/** Línea divisoria que se dibuja de izquierda a derecha. */
export function DrawLine({ className = '', delay = 0 }: { className?: string; delay?: number }) {
  return (
    <motion.div
      aria-hidden
      className={`h-px origin-left bg-current ${className}`}
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, margin: '0px 0px -6% 0px' }}
      transition={{ duration: 1.4, ease: EASE, delay }}
    />
  );
}
