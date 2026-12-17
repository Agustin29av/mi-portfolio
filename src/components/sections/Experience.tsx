// src/components/sections/Experience.tsx
import { portfolioData } from '../../data/portfolioData';

export function Experience() {
  return (
    <section id="experiencia" className="bg-white">
      <div className="wrap flex flex-wrap gap-x-[clamp(32px,6vw,88px)] gap-y-8 py-[clamp(64px,6vw,88px)]">
        <h2 className="section-title flex-[1_1_300px]">Experiencia y formación</h2>
        <div className="flex min-w-0 flex-[2_1_520px] flex-col gap-10 divide-y divide-line">
          {portfolioData.experiences.map((item) => (
            <article key={item.title} className="reveal flex flex-col gap-3.5 not-last:pb-10">
              <div>
                <h3 className="text-[22px] leading-[1.3] font-semibold tracking-[-0.015em]">
                  {item.title}
                </h3>
                <p className="mt-1 text-base leading-normal text-muted">{item.period}</p>
              </div>
              {item.summary && <p className="text-[17px] leading-[1.55]">{item.summary}</p>}
              {item.bullets && (
                <ul className="flex list-disc flex-col gap-2 pl-5 text-[17px] leading-[1.55]">
                  {item.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
