// src/components/sections/Projects.tsx
import { motion, useMotionValue, useScroll, useSpring, useTransform } from 'motion/react';
import type { MotionValue } from 'motion/react';
import { createRef, useEffect, useMemo, useRef } from 'react';
import type { CSSProperties, FocusEvent, PointerEvent, RefObject } from 'react';
import { portfolioData } from '../../data/portfolioData';
import { EASE } from '../../lib/motion';
import { scrollToTarget } from '../../lib/scroll';
import type { CaseStudy, Fact, Project, ProjectStatus, Screenshot } from '../../types';
import { Reveal } from '../motion/Reveal';
import { RevealText } from '../motion/RevealText';
import { ArrowIcon } from '../ui/Icons';

const pad = (n: number) => String(n).padStart(2, '0');
const host = (url: string) => new URL(url).host;

function Status({ value, className = '' }: { value: ProjectStatus; className?: string }) {
  const live = value === 'En producción';
  return (
    <span className={`label inline-flex items-center gap-2 ${className}`}>
      <span aria-hidden className="relative flex size-2">
        {live && (
          <span className="absolute size-full rounded-full bg-[#3fcf8e] opacity-70 motion-safe:animate-ping" />
        )}
        <span className={`size-full rounded-full ${live ? 'bg-[#3fcf8e]' : 'bg-[#f0b429]'}`} />
      </span>
      {value}
    </span>
  );
}

/** Captura dentro de una ventana de navegador. */
function BrowserShot({ src, alt, url }: Screenshot & { url?: string }) {
  return (
    <div className="overflow-clip rounded-[clamp(8px,0.9vw,14px)] bg-[#17171b] shadow-[0_30px_70px_-18px_rgb(0_0_0/0.55)] ring-1 ring-black/10">
      <div className="flex h-[clamp(18px,1.9vw,28px)] items-center gap-[5px] px-[clamp(8px,0.9vw,14px)]">
        {[0, 1, 2].map((dot) => (
          <span key={dot} className="size-[clamp(5px,0.55vw,8px)] rounded-full bg-white/20" />
        ))}
        {url && (
          <span className="mx-auto translate-x-[-12px] rounded-full bg-white/8 px-3 py-[2px] font-mono text-[clamp(7px,0.7vw,10px)] text-white/55 max-sm:hidden">
            {host(url)}
          </span>
        )}
      </div>
      <img src={src} alt={alt} loading="lazy" className="block aspect-[16/10] w-full object-cover object-top" />
    </div>
  );
}

function PhoneShot({ src, alt }: Screenshot) {
  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      className="block aspect-[390/844] w-full rounded-[13%/6%] border-[clamp(3px,0.4vw,6px)] border-[#0c0e14] bg-[#0c0e14] object-cover object-top shadow-[0_30px_60px_-14px_rgb(0_0_0/0.6)]"
    />
  );
}

/** Dónde va cada captura según cuántas hay. */
const LAYOUTS = {
  frontPhone: {
    front: 'left-[5%] top-[13%] w-[80%]',
    back: '',
    phone: 'right-[5%] top-[25%] w-[21%]',
  },
  frontBack: {
    front: 'left-[5%] top-[29%] w-[74%]',
    back: 'right-[4%] top-[8%] w-[66%]',
    phone: '',
  },
  all: {
    front: 'left-[4%] top-[25%] w-[72%]',
    back: 'right-[3%] top-[7%] w-[62%]',
    phone: 'right-[6%] top-[31%] w-[19%]',
  },
};

/** Capturas en capas: se desplazan a distinta velocidad con el scroll y con el puntero. */
function Visual({ project, progress }: { project: CaseStudy; progress: MotionValue<number> }) {
  const { front, back, phone } = project.shots;
  const layout = back && phone ? LAYOUTS.all : back ? LAYOUTS.frontBack : LAYOUTS.frontPhone;

  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 90, damping: 18 });
  const sy = useSpring(py, { stiffness: 90, damping: 18 });

  const frontY = useTransform(progress, [0, 1], ['9%', '-9%']);
  const backY = useTransform(progress, [0, 1], ['-5%', '5%']);
  const phoneY = useTransform(progress, [0, 1], ['24%', '-24%']);

  const frontX = useTransform(sx, (v) => v * 10);
  const frontTilt = useTransform(sy, (v) => v * 8);
  const backX = useTransform(sx, (v) => v * -14);
  const backTilt = useTransform(sy, (v) => v * -10);
  const phoneX = useTransform(sx, (v) => v * 26);
  const phoneTilt = useTransform(sy, (v) => v * 20);

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return;
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - left) / width - 0.5);
    py.set((e.clientY - top) / height - 0.5);
  };

  return (
    <div
      onPointerMove={onPointerMove}
      onPointerLeave={() => {
        px.set(0);
        py.set(0);
      }}
      className="relative min-h-0 overflow-clip max-lg:aspect-[4/3]"
    >
      {back && (
        <motion.div style={{ y: backY }} className={`absolute ${layout.back}`}>
          <motion.div style={{ x: backX, y: backTilt }} className="opacity-90">
            <BrowserShot {...back} />
          </motion.div>
        </motion.div>
      )}
      <motion.div style={{ y: frontY }} className={`absolute ${layout.front}`}>
        <motion.div style={{ x: frontX, y: frontTilt }}>
          <BrowserShot {...front} url={project.url} />
        </motion.div>
      </motion.div>
      {phone && (
        <motion.div style={{ y: phoneY }} className={`absolute ${layout.phone}`}>
          <motion.div style={{ x: phoneX, y: phoneTilt }}>
            <PhoneShot {...phone} />
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}

/** Cuánto asoma cada tarjeta apilada por encima de la siguiente. */
const PEEK = 14;

function CaseCard({
  project,
  index,
  total,
  stackProgress,
  slotRef,
  nextRef,
}: {
  project: CaseStudy;
  index: number;
  total: number;
  /** Avance del scroll por toda la pila, de 0 a 1. */
  stackProgress: MotionValue<number>;
  slotRef: RefObject<HTMLDivElement | null>;
  /** La tarjeta que viene después, que es la que tapa a esta. */
  nextRef?: RefObject<HTMLDivElement | null>;
}) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });

  // Una tarjeta más alta que la pantalla se fija cuando ya se vio entera: para eso el CSS necesita su alto.
  useEffect(() => {
    const slot = slotRef.current;
    if (!slot) return;
    const observer = new ResizeObserver(() => slot.style.setProperty('--card-h', `${slot.offsetHeight}px`));
    observer.observe(slot);
    return () => observer.disconnect();
  }, [slotRef]);

  // En pantallas chicas cada tarjeta se oscurece y se aleja mientras la siguiente le pasa por encima.
  const { scrollYProgress: cover } = useScroll({ target: nextRef ?? slotRef, offset: ['start end', 'start 96px'] });
  const coverScale = useTransform(cover, [0, 1], [1, nextRef ? 0.93 : 1]);
  const coverShade = useTransform(cover, [0, 1], [0, nextRef ? 0.45 : 0]);

  // Cada tarjeta se achica un poco cuando las siguientes se le apilan encima.
  const behind = total - 1 - index;
  const scale = useTransform(stackProgress, [index / Math.max(1, total - 1), 1], [1, 1 - behind * 0.045]);
  const shade = useTransform(stackProgress, [index / Math.max(1, total - 1), 1], [0, behind * 0.22]);

  const facts: Fact[] = [['Rol', project.role], ...project.stack];
  const dark = project.tone === 'dark';

  return (
    <div
      ref={slotRef}
      style={{ '--slot-top': `${84 + index * PEEK}px` } as CSSProperties}
      className="sticky top-[min(var(--slot-top),calc(100svh-var(--card-h,0px)-16px))] stack:top-(--slot-top)"
      onFocus={revealCard}
    >
      <motion.article
        ref={ref}
        data-hideout
        style={{ '--card-scale': scale, '--cover-scale': coverScale, backgroundColor: project.color } as CSSProperties}
        className={`group relative grid h-full origin-bottom scale-(--cover-scale) overflow-clip max-lg:grid-cols-[minmax(0,1fr)] max-lg:grid-rows-[auto_1fr_auto] rounded-[clamp(20px,2.2vw,32px)] text-(--fg) stack:h-[calc(100svh-var(--stack-pad))] stack:max-h-[840px] stack:origin-top stack:scale-(--card-scale) lg:grid-cols-[minmax(0,0.78fr)_minmax(0,1fr)] lg:grid-rows-[minmax(0,1fr)_auto] ${dark ? 'tone-dark' : 'tone-light'}`}
      >
        <div aria-hidden className="sheen pointer-events-none absolute inset-0" />

        <div className="relative flex flex-col gap-[clamp(20px,2.4vw,36px)] p-[clamp(22px,3vw,44px)] max-lg:order-2">
          <div className="flex items-center justify-between gap-4">
            <p className="label text-(--fg-soft)">
              {pad(index + 1)} <span className="opacity-50">/ {pad(total)}</span>
            </p>
            <Status value={project.status} className="rounded-full bg-(--chip) px-3 py-1.5" />
          </div>

          <div className="lg:my-auto">
            <p className="label text-(--fg-soft)">{project.kind}</p>
            <h3 className="display mt-3 text-[clamp(38px,min(4.7vw,8.6vh),80px)]">{project.title}</h3>
            <p className="mt-[clamp(14px,1.6vw,22px)] max-w-[50ch] text-[clamp(16px,1.25vw,19px)] leading-[1.5] text-pretty text-(--fg-soft)">
              {project.description}
            </p>
          </div>

          {project.url && (
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="Visitar"
              className={`btn group/btn self-start ${dark ? 'btn-on-dark' : 'btn-on-light'}`}
            >
              {host(project.url)}
              <ArrowIcon />
            </a>
          )}
        </div>

        <Visual project={project} progress={scrollYProgress} />

        <dl className="relative grid gap-x-8 border-t border-(--fg-line) px-[clamp(22px,3vw,44px)] max-lg:order-3 sm:grid-cols-2 lg:col-span-2 lg:grid-cols-4">
          {facts.map(([label, value]) => (
            <div key={label} className="flex flex-col gap-1 py-[clamp(12px,1.4vw,20px)] max-sm:not-last:border-b max-sm:not-last:border-(--fg-line)">
              <dt className="label text-(--fg-soft)">{label}</dt>
              <dd className="text-[14.5px] leading-[1.4] text-pretty">{value}</dd>
            </div>
          ))}
        </dl>

        <motion.div
          aria-hidden
          style={{ opacity: shade }}
          className="pointer-events-none absolute inset-0 hidden bg-ink stack:block"
        />
        <motion.div
          aria-hidden
          style={{ opacity: coverShade }}
          className="pointer-events-none absolute inset-0 bg-ink stack:hidden"
        />
      </motion.article>
    </div>
  );
}

/**
 * Con las tarjetas apiladas, un link puede recibir el foco del teclado estando tapado por otra.
 * En ese caso se lleva la página a la posición donde esa tarjeta queda arriba de todo.
 */
function revealCard(e: FocusEvent<HTMLDivElement>) {
  const slot = e.currentTarget;
  const stack = slot.parentElement;
  if (!stack || !e.target.matches(':focus-visible')) return;
  const gap = parseFloat(getComputedStyle(stack).rowGap) || 0;
  let offset = stack.getBoundingClientRect().top + window.scrollY;
  for (const sibling of stack.children) {
    if (sibling === slot) break;
    offset += (sibling as HTMLElement).offsetHeight + gap;
  }
  // Una tarjeta más alta que la pantalla se muestra desde arriba, debajo del menú.
  scrollToTarget(offset - Math.max(parseFloat(getComputedStyle(slot).top) || 0, 84));
}

/** Proyectos destacados: se apilan uno sobre otro al bajar. */
function CaseStack({ projects }: { projects: CaseStudy[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 84px', 'end end'] });
  const slots = useMemo(() => projects.map(() => createRef<HTMLDivElement>()), [projects]);

  return (
    <div
      ref={ref}
      // Lo que no ocupa la tarjeta: el menú, lo que asoman las de atrás y un margen abajo.
      style={{ '--stack-pad': `${84 + (projects.length - 1) * PEEK + 16}px` } as CSSProperties}
      className="grid auto-rows-fr grid-cols-[minmax(0,1fr)] gap-6 stack:gap-[28svh]"
    >
      {projects.map((project, i) => (
        <CaseCard
          key={project.title}
          project={project}
          index={i}
          total={projects.length}
          stackProgress={scrollYProgress}
          slotRef={slots[i]}
          nextRef={slots[i + 1]}
        />
      ))}
    </div>
  );
}

function ProjectItem({ project, index }: { project: Project; index: number }) {
  return (
    <article className="group relative flex flex-col gap-5 md:even:mt-[clamp(48px,7vw,112px)]">
      <motion.div
        data-hideout
        className="sheen relative aspect-[16/11] overflow-clip rounded-[clamp(16px,1.6vw,24px)]"
        style={{ backgroundColor: project.color }}
        initial={{ clipPath: 'inset(100% 0 0 0 round 24px)' }}
        whileInView={{ clipPath: 'inset(0% 0 0 0 round 24px)' }}
        viewport={{ once: true, margin: '0px 0px -10% 0px' }}
        transition={{ duration: 1.3, ease: EASE, delay: (index % 2) * 0.12 }}
      >
        <img
          src={project.shot.src}
          alt={project.shot.alt}
          loading="lazy"
          className="absolute top-[13%] left-[8%] aspect-[16/10] w-[104%] max-w-none rounded-[10px] object-cover object-top shadow-[0_24px_60px_rgb(8_10_18/0.3)] transition-transform duration-[1200ms] ease-expo fine:group-hover:-translate-x-[2%] fine:group-hover:-translate-y-[3%] fine:group-hover:scale-[1.03]"
        />
      </motion.div>

      <Reveal y={20} delay={0.1 + (index % 2) * 0.12} className="flex flex-col gap-3">
        <div className="flex items-start justify-between gap-6">
          <h3 className="display text-[clamp(28px,2.9vw,46px)] tracking-[-0.03em]">
            {project.url ? (
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="Visitar"
                className="after:absolute after:inset-0"
              >
                {project.title}
              </a>
            ) : (
              project.title
            )}
          </h3>
          {project.url && (
            <span
              aria-hidden
              className="mt-1 grid size-11 shrink-0 place-items-center rounded-full border border-bone/20 transition-colors duration-500 ease-expo group-hover:border-accent group-hover:bg-accent group-hover:text-ink"
            >
              <ArrowIcon />
            </span>
          )}
        </div>
        <p className="max-w-[52ch] text-pretty text-ash">{project.description}</p>
        <div className="mt-1 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-bone/12 pt-4 text-ash">
          <Status value={project.status} className="text-bone" />
          {project.role && <span className="label">{project.role}</span>}
          <span className="label">{project.stack}</span>
        </div>
      </Reveal>
    </article>
  );
}

export function Projects() {
  const { caseStudies, projects } = portfolioData;

  return (
    <section id="proyectos" className="wrap pb-[clamp(88px,10vw,168px)]">
      <div className="flex items-end justify-between gap-6 pb-[clamp(32px,4vw,64px)]">
        <h2 className="section-title">
          <RevealText text="Proyectos *destacados*" />
        </h2>
        <Reveal>
          <p className="label pb-3 text-ash">({pad(caseStudies.length)})</p>
        </Reveal>
      </div>

      <CaseStack projects={caseStudies} />

      <div className="flex items-end justify-between gap-6 pt-[clamp(88px,10vw,168px)] pb-[clamp(32px,4vw,64px)]">
        <h3 className="display text-[clamp(34px,4.6vw,76px)]">
          <RevealText text="Más *proyectos*" />
        </h3>
        <Reveal>
          <p className="label pb-2 text-ash">({pad(projects.length)})</p>
        </Reveal>
      </div>

      <div className="grid gap-x-[clamp(20px,3vw,48px)] gap-y-14 md:grid-cols-2">
        {projects.map((project, i) => (
          <ProjectItem key={project.title} project={project} index={i} />
        ))}
      </div>
    </section>
  );
}
