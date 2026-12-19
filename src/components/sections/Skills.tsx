// src/components/sections/Skills.tsx
import { portfolioData } from '../../data/portfolioData';
import { DrawLine, Reveal } from '../motion/Reveal';
import { RevealText } from '../motion/RevealText';

export function Skills() {
  return (
    <section id="tecnologias" className="wrap pb-[clamp(88px,10vw,168px)]">
      <div className="grid gap-x-10 gap-y-6 pb-[clamp(36px,5vw,80px)] lg:grid-cols-[minmax(160px,1fr)_minmax(0,4.2fr)]">
        <Reveal>
          <p className="label pt-3 text-smoke">(Stack)</p>
        </Reveal>
        <h2 className="section-title">
          <RevealText text="Tecnologías" />
        </h2>
      </div>

      {portfolioData.skills.map((group) => (
        <div key={group.title}>
          <DrawLine className="text-ink/20" />
          <Reveal
            y={24}
            className="grid items-baseline gap-x-10 gap-y-3 py-[clamp(18px,2.2vw,32px)] lg:grid-cols-[minmax(160px,1fr)_minmax(0,4.2fr)]"
          >
            <h3 className="label flex gap-3 text-smoke">
              {group.title}
              <span className="opacity-60">({String(group.items.length).padStart(2, '0')})</span>
            </h3>
            <ul className="display flex flex-wrap gap-x-[0.38em] gap-y-1 text-[clamp(26px,3.6vw,58px)] leading-[1.1] font-medium tracking-[-0.028em]">
              {group.items.map((item, i) => (
                <li key={item} className="flex gap-[0.38em]">
                  <span className="transition-colors duration-300 hover:text-accent-deep">{item}</span>
                  {i < group.items.length - 1 && (
                    <span aria-hidden className="em-serif text-ink/25">
                      /
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      ))}
      <DrawLine className="text-ink/20" />
    </section>
  );
}
