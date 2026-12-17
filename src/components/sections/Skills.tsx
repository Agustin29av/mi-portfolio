// src/components/sections/Skills.tsx
import { portfolioData } from '../../data/portfolioData';

export function Skills() {
  return (
    <section
      id="tecnologias"
      className="wrap flex flex-wrap gap-x-[clamp(32px,6vw,88px)] gap-y-8 py-[clamp(64px,6vw,88px)]"
    >
      <h2 className="section-title flex-[1_1_300px]">Tecnologías</h2>
      <div className="min-w-0 flex-[2_1_520px] divide-y divide-line">
        {portfolioData.skills.map((group) => (
          <div
            key={group.title}
            className="flex flex-wrap items-baseline gap-x-6 gap-y-3 py-5 first:pt-0 last:pb-0"
          >
            <h3 className="reveal w-[150px] text-lg leading-[1.3] font-semibold">{group.title}</h3>
            <ul className="reveal flex min-w-0 flex-[1_1_320px] flex-wrap gap-2">
              {group.items.map((item) => (
                <li
                  key={item}
                  className="rounded-lg border border-line bg-white px-3.5 py-1.5 text-base leading-normal"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
