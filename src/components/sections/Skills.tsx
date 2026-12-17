// src/components/sections/Skills.tsx
import { portfolioData } from '../../data/portfolioData';

export function Skills() {
  return (
    <section
      id="tecnologias"
      className="wrap flex flex-wrap gap-x-[clamp(32px,6vw,88px)] gap-y-8 py-[clamp(64px,6vw,88px)]"
    >
      <h2 className="section-title flex-[1_1_300px]">Tecnologías</h2>
      <div className="grid min-w-0 flex-[2_1_520px] grid-cols-[repeat(auto-fit,minmax(150px,1fr))] gap-x-6 gap-y-9">
        {portfolioData.skills.map((group) => (
          <div key={group.title} className="reveal">
            <h3 className="mb-3.5 text-lg leading-[1.3] font-semibold">{group.title}</h3>
            <ul className="flex flex-col gap-2 text-[17px] leading-[1.45] text-muted">
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
