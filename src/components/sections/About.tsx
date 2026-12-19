// src/components/sections/About.tsx
import { animate, motion, useInView, useScroll, useTransform } from 'motion/react';
import type { MotionValue } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { portfolioData } from '../../data/portfolioData';
import { Reveal } from '../motion/Reveal';

function Word({
  children,
  progress,
  range,
}: {
  children: string;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.16, 1]);
  return <motion.span style={{ opacity }}>{children} </motion.span>;
}

/** Párrafo que se va iluminando palabra por palabra a medida que se baja. */
function ScrollWords({ text, className }: { text: string; className: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.9', 'end 0.55'] });
  const words = text.split(' ');

  return (
    <p ref={ref} className={className}>
      {words.map((word, i) => (
        <Word
          key={i}
          progress={scrollYProgress}
          range={[i / words.length, Math.min(1, (i + 1.5) / words.length)]}
        >
          {word}
        </Word>
      ))}
    </p>
  );
}

/** Número que cuenta desde cero la primera vez que aparece. */
function CountUp({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '0px 0px -10% 0px' });
  const [shown, setShown] = useState(value);

  useEffect(() => {
    if (!inView || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const controls = animate(0, value, {
      duration: 1.4,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (current) => setShown(Math.round(current)),
    });
    return () => controls.stop();
  }, [inView, value]);

  return (
    <span ref={ref} className="tabular-nums">
      {String(shown).padStart(2, '0')}
    </span>
  );
}

export function About() {
  const { personal, caseStudies, projects } = portfolioData;
  const all = [...caseStudies, ...projects];
  // Los números salen de los datos, así no quedan viejos cuando se suma un proyecto.
  const stats: [number, string][] = [
    [all.length, 'Proyectos'],
    [all.filter((project) => project.status === 'En producción').length, 'En producción'],
    [all.filter((project) => project.role?.startsWith('Proyecto propio')).length, 'Productos propios'],
  ];

  return (
    <section
      aria-label="Sobre mí"
      className="wrap grid gap-x-10 gap-y-8 py-[clamp(88px,12vw,200px)] lg:grid-cols-[minmax(160px,1fr)_minmax(0,4.2fr)]"
    >
      <Reveal>
        <p className="label text-ash">(Sobre mí)</p>
      </Reveal>
      <div>
        <ScrollWords
          text={personal.about}
          className="display text-[clamp(27px,3.7vw,60px)] leading-[1.12] font-medium tracking-[-0.025em]"
        />
        <dl className="mt-[clamp(48px,6vw,96px)] grid grid-cols-3 gap-x-[clamp(12px,3vw,40px)] border-t border-bone/14">
          {stats.map(([value, label], i) => (
            <Reveal key={label} delay={i * 0.1} className="flex flex-col-reverse justify-end gap-2 pt-6">
              <dt className="label text-ash">{label}</dt>
              <dd className="display text-[clamp(52px,8vw,136px)] leading-[0.85]">
                <CountUp value={value} />
              </dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
}
