// src/components/sections/Experience.tsx
import { portfolioData } from '../../data/portfolioData';
import { DrawLine, Reveal } from '../motion/Reveal';
import { RevealText } from '../motion/RevealText';

export function Experience() {
  return (
    <section id="experiencia" className="wrap py-[clamp(80px,9vw,152px)]">
      <div className="grid gap-x-10 gap-y-6 pb-[clamp(36px,5vw,80px)] lg:grid-cols-[minmax(160px,1fr)_minmax(0,4.2fr)]">
        <Reveal>
          <p className="label pt-3 text-smoke">(Trayectoria)</p>
        </Reveal>
        <h2 className="section-title">
          <RevealText text="Experiencia y *formación*" />
        </h2>
      </div>

      <ol>
        {portfolioData.experiences.map((item) => (
          <li key={item.title} className="group relative">
            <DrawLine className="text-ink/20" />
            <Reveal
              y={24}
              className="grid gap-x-10 gap-y-4 py-[clamp(24px,3vw,44px)] transition-[padding] duration-700 ease-expo lg:grid-cols-[minmax(160px,1fr)_minmax(0,4.2fr)] fine:group-hover:pl-4"
            >
              <p className="label pt-2 text-smoke tabular-nums">{item.period}</p>
              <div className="grid gap-x-10 gap-y-4 md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
              <div>
                <h3 className="display text-[clamp(26px,2.9vw,46px)] leading-none tracking-[-0.03em]">
                  {item.title}
                </h3>
                <p className="em-serif mt-2 text-[clamp(20px,1.8vw,28px)] leading-tight text-smoke">
                  {item.place}
                </p>
              </div>
              <div className="max-w-[56ch] text-[17px] leading-[1.55] text-ink/80">
                {item.summary && <p>{item.summary}</p>}
                {item.bullets && (
                  <ul className="flex flex-col gap-2.5">
                    {item.bullets.map((bullet) => (
                      <li key={bullet} className="relative pl-5">
                        <span
                          aria-hidden
                          className="absolute top-[0.62em] left-0 size-1.5 rounded-full bg-accent-deep"
                        />
                        {bullet}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
      <DrawLine className="text-ink/20" />
    </section>
  );
}
