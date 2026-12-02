// src/components/ui/SectionHeading.tsx

interface Props {
  number: string;
  title: string;
}

/** Encabezado de sección: filete, número en acento y título en mono. */
export function SectionHeading({ number, title }: Props) {
  return (
    <div className="flex items-baseline gap-4 border-t border-ink pt-4">
      <span className="label-mono text-accent" aria-hidden="true">
        {number}
      </span>
      <h2 className="label-mono font-medium uppercase">{title}</h2>
    </div>
  );
}
