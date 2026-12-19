// src/components/ui/FitText.tsx
import { useLayoutEffect, useRef } from 'react';
import type { ReactNode } from 'react';

/**
 * Titular que ocupa justo el ancho de su contenedor: mide el texto y ajusta el tamaño de letra.
 * Vuelve a medir cuando cambia el ancho y cuando terminan de cargar las tipografías.
 */
export function FitText({
  as: Tag = 'p',
  children,
  className = '',
  ...rest
}: {
  as?: 'h1' | 'p';
  children: ReactNode;
  className?: string;
  'aria-hidden'?: boolean;
  'aria-label'?: string;
}) {
  const ref = useRef<HTMLHeadingElement & HTMLParagraphElement>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    const parent = el?.parentElement;
    if (!el || !parent) return;

    const fit = () => {
      el.style.fontSize = '100px';
      el.style.fontSize = `${(parent.clientWidth / el.offsetWidth) * 100}px`;
    };

    fit();
    const observer = new ResizeObserver(fit);
    observer.observe(parent);
    void document.fonts.ready.then(fit);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="w-full min-w-0">
      <Tag ref={ref} className={`w-max whitespace-nowrap ${className}`} {...rest}>
        {children}
      </Tag>
    </div>
  );
}
