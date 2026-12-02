// src/components/ui/Highlights.tsx
import type { Highlight } from '../../types';

/** Grilla de celdas "etiqueta + texto" para lo destacado de un trabajo. */
export function Highlights({ items }: { items: Highlight[] }) {
  if (items.length === 0) return null;
  return (
    <ul className="cells">
      {items.map((item) => (
        <li key={item.title} className="border-t border-rule pt-[18px] pb-[26px]">
          <h4 className="label-mono text-accent">{item.title}</h4>
          <p className="mt-2 text-[15px] leading-[1.55] text-body">{item.text}</p>
        </li>
      ))}
    </ul>
  );
}

/** Línea de stack en mono, separada por puntos medios. */
export function StackLine({ items }: { items: string[] }) {
  if (items.length === 0) return null;
  return (
    <p className="label-mono leading-[1.9] text-muted">{items.join(' · ')}</p>
  );
}
