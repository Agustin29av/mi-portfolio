// src/components/motion/Marquee.tsx
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from 'motion/react';
import { useRef } from 'react';
import type { ReactNode } from 'react';

const wrap = (min: number, max: number, v: number) => {
  const range = max - min;
  return ((((v - min) % range) + range) % range) + min;
};

interface MarqueeProps {
  children: ReactNode;
  /** Porcentaje del ancho de la cinta que avanza por segundo. Negativo va hacia la derecha. */
  speed?: number;
  className?: string;
}

/** Cinta sin fin. Se acelera con el scroll y cambia de sentido según hacia dónde se baja. */
export function Marquee({ children, speed = 1.6, className = '' }: MarqueeProps) {
  const reduce = useReducedMotion();
  const offset = useMotionValue(0);
  const { scrollY } = useScroll();
  const velocity = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 });
  const boost = useTransform(velocity, [0, 1200], [0, 4], { clamp: false });
  const x = useTransform(offset, (v) => `${wrap(-50, 0, v)}%`);
  const direction = useRef(1);

  useAnimationFrame((_, delta) => {
    if (reduce) return;
    const extra = boost.get();
    if (extra < 0) direction.current = -1;
    else if (extra > 0) direction.current = 1;
    const step = speed * (Math.min(delta, 64) / 1000);
    offset.set(offset.get() - direction.current * step * (1 + Math.abs(extra)));
  });

  // El contenido va dos veces: cuando la primera copia sale, la segunda ocupa su lugar.
  return (
    <div className={`overflow-clip ${className}`}>
      <motion.div className="flex w-max will-change-transform" style={{ x }}>
        <div className="flex shrink-0 items-center">{children}</div>
        <div aria-hidden className="flex shrink-0 items-center">
          {children}
        </div>
      </motion.div>
    </div>
  );
}
