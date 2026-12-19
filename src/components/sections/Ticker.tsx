// src/components/sections/Ticker.tsx
import { portfolioData } from '../../data/portfolioData';
import { Marquee } from '../motion/Marquee';
import { StarIcon } from '../ui/Icons';

function Row({ items, outlined }: { items: string[]; outlined?: boolean }) {
  return (
    <>
      {items.map((item) => (
        <span key={item} className="flex items-center">
          <span
            className={
              outlined ? 'text-transparent [-webkit-text-stroke:1px_rgb(236_231_221/0.45)]' : ''
            }
          >
            {item}
          </span>
          <StarIcon className="mx-[0.32em] size-[0.36em] text-accent" />
        </span>
      ))}
    </>
  );
}

/** Dos cintas con las tecnologías, una para cada lado. Es decorativa: la lista real está en Tecnologías. */
export function Ticker() {
  const items = portfolioData.skills.flatMap((group) => group.items);
  const half = Math.ceil(items.length / 2);

  return (
    <div
      aria-hidden
      className="display flex flex-col gap-[0.12em] border-y border-bone/12 py-[0.32em] text-[clamp(44px,7vw,112px)] leading-none font-medium tracking-[-0.03em]"
    >
      <Marquee speed={1.5}>
        <Row items={items.slice(0, half)} />
      </Marquee>
      <Marquee speed={-1.5}>
        <Row items={items.slice(half)} outlined />
      </Marquee>
    </div>
  );
}
