// src/components/layout/Navbar.tsx
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react';
import { useCallback, useEffect, useState } from 'react';
import { navLinks, portfolioData } from '../../data/portfolioData';
import { EASE, goToAnchor } from '../../lib/motion';
import { lockScroll } from '../../lib/scroll';
import { ArrowIcon } from '../ui/Icons';

/** Devuelve el ancla de la sección que cruza el 40% de la pantalla, o '' en la portada. */
function useActiveSection() {
  const [active, setActive] = useState('');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries) {
          const href = `#${target.id}`;
          setActive((current) => (isIntersecting ? href : current === href ? '' : current));
        }
      },
      { rootMargin: '-40% 0px -60% 0px' },
    );
    navLinks.forEach(({ href }) => {
      const section = document.querySelector(href);
      if (section) observer.observe(section);
    });
    return () => observer.disconnect();
  }, []);

  return active;
}

function MobileMenu({ onClose }: { onClose: () => void }) {
  const { email, linkedin, github, instagram, whatsapp } = portfolioData.personal;

  useEffect(() => {
    lockScroll(true);
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => {
      lockScroll(false);
      window.removeEventListener('keydown', onKey);
    };
  }, [onClose]);

  return (
    <motion.div
      id="menu"
      data-menu-open
      data-lenis-prevent
      className="fixed inset-0 z-30 flex flex-col justify-between overflow-y-auto bg-ink px-5 pt-28 pb-8 md:hidden"
      initial={{ clipPath: 'inset(0 0 100% 0)' }}
      animate={{ clipPath: 'inset(0 0 0% 0)' }}
      exit={{ clipPath: 'inset(0 0 100% 0)' }}
      transition={{ duration: 0.7, ease: EASE }}
    >
      <ul className="flex flex-col">
        {navLinks.map(({ href, label }, i) => (
          <li key={href} className="overflow-clip border-b border-bone/12">
            <motion.a
              href={href}
              onClick={(e) => {
                onClose();
                goToAnchor(e);
              }}
              className="display flex items-baseline justify-between py-4 text-[clamp(40px,13vw,64px)]"
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              transition={{ duration: 0.8, ease: EASE, delay: 0.15 + i * 0.06 }}
            >
              {label}
              <span className="label text-ash">0{i + 1}</span>
            </motion.a>
          </li>
        ))}
      </ul>
      <motion.div
        className="label flex flex-col gap-3 pt-10 text-ash"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.6 }}
      >
        <a href={`mailto:${email}`} className="text-bone normal-case">
          {email}
        </a>
        <div className="flex flex-wrap gap-x-6 gap-y-3">
          <a href={whatsapp} target="_blank" rel="noopener noreferrer">
            WhatsApp
          </a>
          <a href={linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
          <a href={github} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          <a href={instagram} target="_blank" rel="noopener noreferrer">
            Instagram
          </a>
        </div>
      </motion.div>
    </motion.div>
  );
}

export function Navbar({ ready }: { ready: boolean }) {
  const { name } = portfolioData.personal;
  const active = useActiveSection();
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);

  // Se esconde al bajar y vuelve al subir, para no tapar lo que se está leyendo.
  useMotionValueEvent(scrollY, 'change', (y) => {
    const delta = y - (scrollY.getPrevious() ?? 0);
    setScrolled(y > 40);
    if (Math.abs(delta) > 3) setHidden(y > 500 && delta > 0);
  });

  return (
    <>
    <motion.header
      className="pointer-events-none fixed inset-x-0 top-0 z-40"
      initial={{ y: '-130%' }}
      animate={{ y: !ready || (hidden && !open) ? '-130%' : '0%' }}
      transition={{ duration: 0.7, ease: EASE }}
    >
      <div className="wrap pt-3 sm:pt-4">
        <nav
          aria-label="Navegación principal"
          className={`pointer-events-auto mx-auto flex items-center justify-between gap-4 rounded-full border py-1.5 pr-1.5 pl-5 transition-[max-width,background-color,border-color] duration-700 ease-expo ${
            scrolled && !open
              ? 'max-w-[780px] border-bone/12 bg-ink-2/80 backdrop-blur-xl'
              : 'max-w-[1408px] border-transparent bg-transparent'
          }`}
        >
          <a
            href="#"
            onClick={(e) => {
              setOpen(false);
              goToAnchor(e);
            }}
            className="flex min-h-11 items-center gap-2.5 font-display text-[17px] font-semibold tracking-[-0.02em] whitespace-nowrap"
          >
            <span aria-hidden className="size-2 rounded-full bg-accent" />
            {name}
          </a>

          <ul className="flex items-center max-md:hidden">
            {navLinks.slice(0, -1).map(({ href, label }) => (
              <li key={href}>
                <a
                  href={href}
                  onClick={goToAnchor}
                  aria-current={active === href ? 'location' : undefined}
                  className="relative flex min-h-11 items-center px-4 text-[15px] font-medium text-bone/70 transition-colors duration-300 hover:text-bone aria-[current]:text-bone"
                >
                  {active === href && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-x-1 inset-y-1.5 rounded-full bg-bone/10"
                      transition={{ duration: 0.5, ease: EASE }}
                    />
                  )}
                  <span className="relative">{label}</span>
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-1.5">
            <a
              href="#contacto"
              onClick={(e) => {
                setOpen(false);
                goToAnchor(e);
              }}
              className="btn btn-accent group min-h-11 px-5 text-[15px] max-md:hidden"
            >
              Hablemos
              <ArrowIcon />
            </a>
            <button
              type="button"
              aria-expanded={open}
              aria-controls="menu"
              onClick={() => setOpen((value) => !value)}
              className="flex min-h-11 cursor-pointer items-center gap-2.5 rounded-full border border-bone/20 px-4 text-[15px] font-medium md:hidden"
            >
              <span aria-hidden className="relative block h-2.5 w-4">
                <span
                  className={`absolute inset-x-0 top-0 h-px bg-current transition-transform duration-500 ease-expo ${open ? 'translate-y-[5px] rotate-45' : ''}`}
                />
                <span
                  className={`absolute inset-x-0 bottom-0 h-px bg-current transition-transform duration-500 ease-expo ${open ? '-translate-y-[4px] -rotate-45' : ''}`}
                />
              </span>
              {open ? 'Cerrar' : 'Menú'}
            </button>
          </div>
        </nav>
      </div>
    </motion.header>
    <AnimatePresence>{open && <MobileMenu onClose={close} />}</AnimatePresence>
    </>
  );
}
