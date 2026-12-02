// src/components/sections/Education.tsx
import { portfolioData } from '../../data/portfolioData';
import { SectionHeading } from '../ui/SectionHeading';

export function Education() {
  return (
    <section id="formacion" className="gutter pt-6 pb-[72px]">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-8">
        <SectionHeading number="04" title="Formación" />
        <ul>
          {portfolioData.education.map((item) => (
            <li
              key={item.title}
              className="flex flex-wrap gap-x-12 gap-y-1 border-b border-rule py-4"
            >
              <span className="label-mono flex-[1_1_220px] text-muted">
                {item.period}
              </span>
              <div className="min-w-0 flex-[999_1_560px]">
                <p className="font-semibold">{item.title}</p>
                <p className="text-body">{item.place}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
