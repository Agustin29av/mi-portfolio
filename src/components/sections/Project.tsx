// src/components/sections/Project.tsx
import { portfolioData } from '../../data/portfolioData';
import { Captures } from '../ui/Captures';
import { Highlights, StackLine } from '../ui/Highlights';
import { SectionHeading } from '../ui/SectionHeading';

/** Proyecto propio destacado. */
export function Project() {
  const project = portfolioData.featured;

  return (
    <section id="proyecto" className="gutter py-[72px]">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-10">
        <SectionHeading number="01" title="Proyecto propio" />

        <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-4">
          <div className="min-w-0 flex-[999_1_520px]">
            <h3 className="display text-[clamp(2.5rem,5.4vw,4.75rem)] leading-none font-semibold">
              {project.name}
            </h3>
            <p className="mt-[18px] max-w-[680px] text-[19px] leading-normal text-body">
              {project.summary}
            </p>
          </div>
          <div className="label-mono flex flex-[1_1_240px] flex-col gap-1.5">
            <span className="text-muted">{project.period}</span>
            {project.link && (
              <a
                href={project.link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center self-start text-[15px] underline underline-offset-4 hover:text-accent"
              >
                {project.link.label} ↗
              </a>
            )}
          </div>
        </div>

        <Captures
          folder={project.id}
          workName={project.name}
          captions={project.captions}
          visible={2}
        />

        <Highlights items={project.highlights} />
        <StackLine items={project.stack} />
      </div>
    </section>
  );
}
