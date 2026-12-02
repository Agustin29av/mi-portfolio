// src/components/sections/Stack.tsx
import { portfolioData } from '../../data/portfolioData';
import { SectionHeading } from '../ui/SectionHeading';

export function Stack() {
  return (
    <section id="stack" className="gutter pt-6 pb-[72px]">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-8">
        <SectionHeading number="03" title="Stack" />
        <ul className="cells">
          {portfolioData.skills.map((group) => (
            <li key={group.title} className="border-t border-rule pt-[18px] pb-[26px]">
              <h3 className="display text-[22px] font-semibold">{group.title}</h3>
              <p className="mt-2 text-[15px] leading-[1.55] text-body">
                {group.items.join(', ')}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
