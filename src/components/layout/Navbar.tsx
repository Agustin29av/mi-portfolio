// src/components/layout/Navbar.tsx
import { usePortfolioStore } from '../../store/usePortfolioStore';
import { navLinks, portfolioData } from '../../data/portfolioData';
import { CloseIcon, MenuIcon } from '../ui/Icons';

export function Navbar() {
  const isMenuOpen = usePortfolioStore((s) => s.isMenuOpen);
  const toggleMenu = usePortfolioStore((s) => s.toggleMenu);
  const closeMenu = usePortfolioStore((s) => s.closeMenu);
  const activeSection = usePortfolioStore((s) => s.activeSection);
  const { name, cvUrl } = portfolioData.personal;

  const linkCls = (active: boolean) =>
    `inline-flex min-h-11 items-center underline-offset-[6px] hover:text-accent ${
      active ? 'underline decoration-accent decoration-2' : ''
    }`;

  return (
    <header className="gutter sticky top-0 z-40 border-b border-ink bg-paper">
      <nav
        className="mx-auto flex max-w-[1200px] items-center justify-between gap-8 py-3"
        aria-label="Navegación principal"
      >
        <a
          href="#inicio"
          onClick={closeMenu}
          className="display inline-flex min-h-11 items-center text-xl font-bold hover:text-accent"
        >
          {name}
        </a>

        <ul className="label-mono hidden items-center gap-7 md:flex">
          {navLinks.map((link) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                className={linkCls(activeSection === link.id)}
                aria-current={activeSection === link.id ? 'true' : undefined}
              >
                {link.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href={cvUrl}
              download="Agustin_Aviles_CV.pdf"
              className="inline-flex min-h-11 items-center border border-ink px-[18px] hover:bg-ink hover:text-paper"
            >
              Descargar CV
            </a>
          </li>
        </ul>

        <button
          type="button"
          onClick={toggleMenu}
          aria-label={isMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={isMenuOpen}
          aria-controls="menu-movil"
          className="grid h-11 w-11 cursor-pointer place-items-center border border-ink md:hidden"
        >
          {isMenuOpen ? <CloseIcon /> : <MenuIcon />}
        </button>
      </nav>

      {isMenuOpen && (
        <ul
          id="menu-movil"
          className="label-mono mx-auto flex max-w-[1200px] flex-col border-t border-rule py-2 text-[15px] md:hidden"
        >
          {navLinks.map((link) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                onClick={closeMenu}
                className={`w-full ${linkCls(activeSection === link.id)}`}
              >
                {link.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href={cvUrl}
              download="Agustin_Aviles_CV.pdf"
              onClick={closeMenu}
              className={`w-full ${linkCls(false)}`}
            >
              Descargar CV
            </a>
          </li>
        </ul>
      )}
    </header>
  );
}
