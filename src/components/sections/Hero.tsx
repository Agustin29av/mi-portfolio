// src/components/sections/Hero.tsx
import { portfolioData } from '../../data/portfolioData';

export function Hero() {
  const { personal, facts, stats } = portfolioData;

  return (
    <section id="inicio">
      <div className="gutter pt-16 pb-16 sm:pt-24">
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-end gap-x-16 gap-y-12">
          <div className="flex min-w-0 flex-[999_1_560px] flex-col gap-7">
            <p className="label-mono text-accent">{personal.roleLine}</p>
            <h1 className="display text-[clamp(2.625rem,6.4vw,5.75rem)] leading-[0.98] font-semibold">
              {personal.headline.lead}{' '}
              <span className="text-accent">{personal.headline.accent}</span>
            </h1>
            <p className="max-w-[620px] text-[19px] leading-normal text-body">
              {personal.bio}
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href="#proyecto"
                className="inline-flex min-h-[52px] items-center bg-ink px-[26px] font-semibold text-paper hover:bg-accent"
              >
                Ver el trabajo
              </a>
              <a
                href="#contacto"
                className="inline-flex min-h-[52px] items-center border border-ink px-[26px] font-semibold hover:bg-ink hover:text-paper"
              >
                Escribime
              </a>
            </div>
          </div>

          <dl className="label-mono grid flex-[1_1_320px] grid-cols-[96px_minmax(0,1fr)] border-t border-ink">
            {facts.map((fact) => (
              <div key={fact.label} className="col-span-2 grid grid-cols-subgrid border-b border-rule py-3">
                <dt className="text-muted">{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <div className="gutter">
        <ul className="mx-auto grid max-w-[1200px] grid-cols-[repeat(auto-fit,minmax(min(230px,100%),1fr))] gap-x-10 border-t border-ink">
          {stats.map((stat) => (
            <li key={stat.value} className="pt-[22px] pb-7">
              <p className="display text-[56px] leading-none font-semibold">
                {stat.value}
              </p>
              <p className="mt-2.5 text-[15px] text-body">{stat.label}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
