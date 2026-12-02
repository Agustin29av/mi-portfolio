// src/components/sections/Experience.tsx
import { Fragment } from 'react';
import { portfolioData } from '../../data/portfolioData';
import type { Flow, Work } from '../../types';
import { Captures } from '../ui/Captures';
import { Highlights, StackLine } from '../ui/Highlights';
import { ArrowRightIcon } from '../ui/Icons';
import { SectionHeading } from '../ui/SectionHeading';

/** Diagrama de pasos: quién hace qué en el recorrido de un mensaje. */
function FlowDiagram({ flow }: { flow: Flow }) {
  return (
    <div className="flex flex-col gap-3.5">
      <p className="display text-[clamp(1.375rem,2.4vw,1.875rem)] leading-[1.15] font-medium tracking-[-0.02em]">
        {flow.claim.lead}{' '}
        <span className="text-accent">{flow.claim.accent}</span>
      </p>
      <ol className="flex flex-col items-stretch gap-2.5 md:flex-row">
        {flow.steps.map((step, i) => (
          <Fragment key={step.label}>
            {i > 0 && (
              <li aria-hidden="true" className="self-center">
                <ArrowRightIcon width={18} height={18} className="rotate-90 md:rotate-0" />
              </li>
            )}
            <li
              className={`px-4 py-3.5 md:flex-1 ${
                step.emphasis ? 'bg-ink text-paper' : 'border border-ink'
              }`}
            >
              <p className={`label-mono ${step.emphasis ? 'text-rule' : 'text-muted'}`}>
                {step.label}
              </p>
              <p className="mt-1.5 text-[15px] font-semibold">{step.text}</p>
            </li>
          </Fragment>
        ))}
      </ol>
    </div>
  );
}

function ExperienceItem({ work, first }: { work: Work; first: boolean }) {
  return (
    <article
      className={`flex flex-wrap gap-x-12 gap-y-5 ${
        first ? '' : 'border-t border-rule pt-10'
      }`}
    >
      <div className="label-mono flex flex-[1_1_220px] flex-col gap-1.5 text-muted">
        <span>{work.period}</span>
        {work.context && <span>{work.context}</span>}
      </div>

      <div className="flex min-w-0 flex-[999_1_560px] flex-col gap-6">
        <div>
          <h3 className="display text-[clamp(1.875rem,3.4vw,2.75rem)] leading-[1.05] font-semibold">
            {work.name}
          </h3>
          {work.role && <p className="mt-2 font-semibold">{work.role}</p>}
          <p className="mt-3 max-w-[700px] text-[17px] text-body">{work.summary}</p>
        </div>

        {work.flow && <FlowDiagram flow={work.flow} />}
        <Captures
          folder={work.id}
          workName={work.name}
          captions={work.captions}
          visible={2}
        />
        <Highlights items={work.highlights} />
        <StackLine items={work.stack} />
      </div>
    </article>
  );
}

export function Experience() {
  return (
    <section id="experiencia" className="gutter pt-6 pb-[72px]">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-10">
        <SectionHeading number="02" title="Experiencia" />
        {portfolioData.experiences.map((work, i) => (
          <ExperienceItem key={work.id} work={work} first={i === 0} />
        ))}
      </div>
    </section>
  );
}
