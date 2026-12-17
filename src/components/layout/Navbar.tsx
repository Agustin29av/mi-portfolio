// src/components/layout/Navbar.tsx
import { navLinks, portfolioData } from '../../data/portfolioData';

export function Navbar() {
  const { email } = portfolioData.personal;

  return (
    <nav
      aria-label="Navegación principal"
      className="sticky top-0 z-10 bg-night/90 text-white backdrop-blur-md"
    >
      <div className="wrap flex items-center justify-between gap-x-8 py-2 text-[15px] font-medium sm:text-base">
        <a href={`mailto:${email}`} className="night-link max-sm:hidden">
          {email}
        </a>
        <div className="flex flex-wrap gap-x-[clamp(12px,2.4vw,32px)] max-sm:w-full max-sm:justify-between">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="night-link">
              {link.label}
            </a>
          ))}
        </div>
      </div>
      <div aria-hidden className="progress h-0.5 origin-left bg-accent-light" />
    </nav>
  );
}
