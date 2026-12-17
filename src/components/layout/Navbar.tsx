// src/components/layout/Navbar.tsx
import { useEffect, useState } from 'react';
import { navLinks, portfolioData } from '../../data/portfolioData';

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

export function Navbar() {
  const { email } = portfolioData.personal;
  const active = useActiveSection();

  return (
    <nav
      aria-label="Navegación principal"
      className="nav-fade sticky top-0 z-10 bg-night/90 text-white backdrop-blur-md"
    >
      <div className="wrap flex items-center justify-between gap-x-8 py-2 text-[clamp(12.5px,3.9vw,15px)] font-medium sm:text-base">
        <a href={`mailto:${email}`} className="night-link max-sm:hidden">
          {email}
        </a>
        <div className="flex gap-x-2 sm:gap-x-[clamp(12px,2.4vw,32px)] max-sm:w-full max-sm:justify-between">
          {navLinks.map(({ href, label }) => (
            <a
              key={href}
              href={href}
              aria-current={active === href ? 'location' : undefined}
              className="night-link relative after:absolute after:inset-x-0 after:bottom-2 after:h-0.5 after:origin-left after:scale-x-0 after:rounded-full after:bg-[#7d9bff] after:transition-transform after:duration-300 hover:after:scale-x-100 aria-[current]:after:scale-x-100"
            >
              {label}
            </a>
          ))}
        </div>
      </div>
      <div aria-hidden className="progress h-0.5 origin-left bg-accent-light" />
    </nav>
  );
}
