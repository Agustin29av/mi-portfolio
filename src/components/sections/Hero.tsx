// src/components/sections/Hero.tsx
import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { portfolioData } from '../../data/portfolioData';
import { EASE, goToAnchor } from '../../lib/motion';
import { useLocalTime } from '../../lib/useLocalTime';
import { Magnetic } from '../motion/Magnetic';
import { RevealText } from '../motion/RevealText';
import { CvLink } from '../ui/CvLink';
import { FitText } from '../ui/FitText';
import { ArrowDownIcon, EyeIcon } from '../ui/Icons';
import { trackPointer } from '../ui/trackPointer';

const BADGE_TEXT = 'Ver proyectos ✳ Ver proyectos ✳ Ver proyectos ✳ ';

/** Sello con texto en círculo que gira despacio. Lleva a los proyectos. */
function ScrollBadge({ className = '' }: { className?: string }) {
  return (
    <Magnetic className={className} strength={0.25}>
      <a
        href="#proyectos"
        onClick={goToAnchor}
        aria-label="Ver proyectos"
        className="group relative grid size-[clamp(100px,8.6vw,124px)] place-items-center rounded-full bg-accent text-ink"
      >
        <svg aria-hidden viewBox="0 0 120 120" className="absolute inset-0 animate-spin-slow">
          <defs>
            <path id="badge-circle" d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0" />
          </defs>
          <text className="label fill-current text-[10.5px] font-medium">
            <textPath href="#badge-circle" textLength="286">
              {BADGE_TEXT}
            </textPath>
          </text>
        </svg>
        <ArrowDownIcon
          width={26}
          height={26}
          className="transition-transform duration-500 ease-expo group-hover:translate-y-1"
        />
      </a>
    </Magnetic>
  );
}

export function Hero({ ready }: { ready: boolean }) {
  const { personal, facts } = portfolioData;
  const time = useLocalTime();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const photoY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const nameY = useTransform(scrollYProgress, [0, 1], ['0%', '-14%']);

  const fade = (delay: number) => ({
    initial: { opacity: 0, y: 20 },
    animate: ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 },
    transition: { duration: 1, ease: EASE, delay },
  });

  return (
    <header
      ref={ref}
      onPointerMove={trackPointer}
      className="spotlight relative flex min-h-svh flex-col overflow-clip"
    >
      <div className="wrap flex flex-1 flex-col gap-y-6 pt-[clamp(92px,12vh,124px)] pb-6">
        <motion.div {...fade(0.5)} className="label flex justify-between gap-6 text-ash max-lg:order-1">
          <p className="flex items-center gap-2.5">
            <span aria-hidden className="relative flex size-2">
              <span className="absolute size-full rounded-full bg-[#5fd39a] opacity-70 motion-safe:animate-ping" />
              <span className="size-full rounded-full bg-[#5fd39a]" />
            </span>
            {personal.availability}
          </p>
          <p className="text-right tabular-nums max-sm:hidden">
            Entre Ríos, AR · {time} GMT-3
          </p>
        </motion.div>

        <div className="grid items-end gap-x-12 gap-y-9 max-lg:order-3 lg:mt-auto lg:grid-cols-[minmax(0,1fr)_auto]">
          <div className="flex flex-col gap-7 max-lg:order-2">
            <motion.p {...fade(0.25)} className="label text-accent">
              {personal.role}
            </motion.p>
            <p className="display max-w-[19ch] text-[clamp(30px,3.9vw,62px)] leading-[1.03] font-medium tracking-[-0.028em]">
              <RevealText text={personal.headline} show={ready} delay={0.15} stagger={0.045} />
            </p>
            <motion.div {...fade(0.75)} className="flex flex-wrap gap-3 pt-1">
              <Magnetic>
                <a href="#proyectos" onClick={goToAnchor} className="btn btn-accent group">
                  Ver proyectos
                  <ArrowDownIcon width={16} height={16} strokeWidth={2.25} />
                </a>
              </Magnetic>
              <Magnetic>
                <CvLink className="btn btn-ghost">
                  <EyeIcon width={18} height={18} />
                  Ver CV
                </CvLink>
              </Magnetic>
            </motion.div>
          </div>

          <motion.div
            style={{ y: photoY }}
            className="relative w-[clamp(190px,min(24vw,33svh),350px)] justify-self-end max-lg:order-1 max-lg:w-[min(64%,280px)]"
          >
            <motion.div
              data-hideout
              className="aspect-[4/5] overflow-clip rounded-[clamp(18px,2vw,28px)]"
              initial={{ clipPath: 'inset(100% 0 0 0 round 28px)' }}
              animate={{ clipPath: ready ? 'inset(0% 0 0 0 round 28px)' : 'inset(100% 0 0 0 round 28px)' }}
              transition={{ duration: 1.3, ease: EASE, delay: 0.1 }}
            >
              <motion.img
                src={personal.photo}
                alt={`Retrato de ${personal.name}`}
                fetchPriority="high"
                className="size-full object-cover object-[50%_30%] grayscale-[85%] transition-[filter] duration-700 hover:grayscale-0"
                initial={{ scale: 1.35 }}
                animate={{ scale: ready ? 1 : 1.35 }}
                transition={{ duration: 1.6, ease: EASE, delay: 0.1 }}
              />
            </motion.div>
            <motion.div
              className="absolute -bottom-7 -left-9 sm:-bottom-9 sm:-left-14 lg:bottom-[13%] lg:-left-16"
              initial={{ scale: 0, rotate: -90 }}
              animate={ready ? { scale: 1, rotate: 0 } : { scale: 0, rotate: -90 }}
              transition={{ duration: 1.1, ease: EASE, delay: 0.7 }}
            >
              <ScrollBadge />
            </motion.div>
          </motion.div>
        </div>

        <motion.div style={{ y: nameY }} className="max-lg:order-2">
          <FitText
            as="h1"
            aria-label={personal.name}
            className="display leading-[0.8] tracking-[-0.045em] select-none"
          >
            {personal.name.split(' ').map((word, i) => (
              <span
                key={word}
                aria-hidden
                className="-mt-[0.1em] -mb-[0.16em] overflow-y-clip pt-[0.1em] pb-[0.16em] max-lg:block lg:inline-block lg:not-first:ml-[0.2em]"
              >
                <motion.span
                  className="inline-block will-change-transform"
                  initial={{ y: '115%' }}
                  animate={{ y: ready ? '0%' : '115%' }}
                  transition={{ duration: 1.4, ease: EASE, delay: i * 0.1 }}
                >
                  {word}
                </motion.span>
              </span>
            ))}
          </FitText>
        </motion.div>

        <motion.dl
          {...fade(0.9)}
          className="grid gap-x-10 gap-y-4 border-t border-bone/14 pt-5 max-lg:order-4 sm:grid-cols-3"
        >
          {facts.map(([label, value]) => (
            <div key={label} className="flex flex-col gap-1 max-sm:flex-row max-sm:justify-between max-sm:gap-6">
              <dt className="label shrink-0 text-ash">{label}</dt>
              <dd className="text-[16px] font-medium max-sm:text-right">{value}</dd>
            </div>
          ))}
        </motion.dl>
      </div>
    </header>
  );
}
