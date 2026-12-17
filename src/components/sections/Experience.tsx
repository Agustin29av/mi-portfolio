// src/components/sections/Experience.tsx
import { portfolioData } from '../../data/portfolioData';

export function Experience() {
  return (
    <section id="experiencia" className="bg-white">
      <div className="wrap flex flex-wrap gap-x-[clamp(32px,6vw,88px)] gap-y-10 py-[clamp(64px,6vw,88px)]">
        <h2 className="section-title flex-[1_1_300px]">Experiencia y formación</h2>
        <div className="relative flex min-w-0 flex-[2_1_520px] flex-col gap-14 pl-9">
          {/* Línea de tiempo: el tramo azul se dibuja al bajar */}
          <div aria-hidden className="absolute top-3 bottom-3 left-[7px] w-0.5 bg-line">
            <div className="draw-line size-full origin-top bg-accent" />
          </div>
          {portfolioData.experiences.map((item) => (
            <article key={item.title} className="relative">
              <span
                aria-hidden
                className="absolute top-[7px] -left-9 size-4 rounded-full border-[3px] border-accent bg-white"
              />
              <div className="reveal flex flex-col gap-3.5">
                <div>
                  <h3 className="text-[22px] leading-[1.3] font-semibold tracking-[-0.015em]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-base leading-normal text-muted">{item.period}</p>
                </div>
                {item.summary && <p className="text-[17px] leading-[1.55]">{item.summary}</p>}
                {item.bullets && (
                  <ul className="flex list-disc flex-col gap-2 pl-5 text-[17px] leading-[1.55] marker:text-accent">
                    {item.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
