// src/components/sections/Projects.tsx
import { portfolioData } from '../../data/portfolioData';
import { ArrowIcon } from '../ui/Icons';
import type { CaseStudy, Project, Screenshot } from '../../types';

/** En pantallas chicas los proyectos van apilados: cada uno es una tarjeta, para que no se mezclen. */
const cardCls =
  'reveal max-lg:gap-0 max-lg:overflow-clip max-lg:rounded-2xl max-lg:border max-lg:border-line max-lg:bg-white max-lg:shadow-[0_12px_32px_-16px_rgba(21,24,34,0.25)]';

function Shot({ src, alt, className }: Screenshot & { className: string }) {
  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      className={`drift absolute max-w-none object-cover object-top transition-[scale] duration-500 motion-safe:group-hover:scale-[1.02] shadow-[0_24px_60px_rgba(8,10,18,0.28)] ${className}`}
    />
  );
}

function Status({ value }: { value: string }) {
  if (value !== 'En producción') return value;
  return (
    <span className="inline-flex items-center gap-2.5">
      <span aria-hidden className="relative flex size-2">
        <span className="absolute size-full rounded-full bg-[#1f9d63] opacity-60 motion-safe:animate-ping" />
        <span className="size-full rounded-full bg-[#1f9d63]" />
      </span>
      {value}
    </span>
  );
}

/** El link se estira sobre el <article>, así toda la tarjeta es clickeable con un solo link. */
function VisitLink({ url }: { url: string }) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex min-h-11 items-center gap-2 self-start text-[17px] font-semibold text-accent transition-colors group-hover:text-accent-dark after:absolute after:inset-0"
    >
      {new URL(url).host}
      <ArrowIcon />
    </a>
  );
}

function CaseStudyItem({ project }: { project: CaseStudy }) {
  return (
    <article className={`${cardCls} group relative flex flex-col gap-8`}>
      <div
        className="sheen relative aspect-[2/1] overflow-clip rounded-2xl max-lg:rounded-none"
        style={{ backgroundColor: project.background }}
      >
        <span
          aria-hidden
          className="absolute top-4 right-4 z-1 inline-flex min-h-10 translate-y-1 items-center gap-2 rounded-full bg-white px-4 text-[15px] font-semibold opacity-0 shadow-lg transition duration-300 group-hover:translate-y-0 group-hover:opacity-100 max-md:hidden"
        >
          Visitar sitio
          <ArrowIcon />
        </span>
        {project.shots.map((shot) => (
          <Shot key={shot.src} {...shot} />
        ))}
      </div>
      <div className="flex flex-wrap items-start max-lg:p-5 max-lg:pb-3 gap-x-[clamp(32px,6vw,88px)] gap-y-6">
        <div className="flex min-w-0 flex-[1_1_400px] flex-col gap-3">
          <h3 className="text-[clamp(26px,2.4vw,32px)] leading-[1.2] font-semibold tracking-[-0.022em]">
            {project.title}
          </h3>
          <p className="text-lg leading-[1.6] text-pretty text-muted">{project.description}</p>
          <VisitLink url={project.url} />
        </div>
        <dl className="relative min-w-0 flex-[1_1_400px] divide-y divide-line text-base leading-normal">
          {project.facts.map(([label, value]) => (
            <div key={label} className="flex gap-5 py-3 first:pt-0">
              <dt className="w-[76px] shrink-0 text-muted">{label}</dt>
              <dd>
                <Status value={value} />
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </article>
  );
}

function ProjectItem({ project }: { project: Project }) {
  return (
    <article
      className={`${cardCls} flex min-w-0 flex-col gap-6 ${project.url ? 'group relative' : ''}`}
    >
      <div
        className="sheen relative aspect-[3/2] overflow-clip rounded-2xl max-lg:rounded-none"
        style={{ backgroundColor: project.background }}
      >
        <Shot
          {...project.shot}
          className="top-[13%] left-[8%] aspect-[16/10] w-[104%] rounded-[10px]"
        />
      </div>
      <div className="flex flex-col gap-2.5 max-lg:p-5 max-lg:pb-3">
        <h3 className="text-2xl leading-tight font-semibold tracking-[-0.018em]">
          {project.title}
        </h3>
        <p className="text-[17px] leading-[1.55] text-pretty text-muted">{project.description}</p>
        <p className="text-base leading-normal">{project.stack}</p>
        {project.url ? (
          <VisitLink url={project.url} />
        ) : (
          <p className="flex min-h-11 items-center text-base text-muted">
            <Status value={project.status ?? ''} />
          </p>
        )}
      </div>
    </article>
  );
}

export function Projects() {
  const { caseStudies, projects } = portfolioData;

  return (
    <section id="proyectos" className="wrap py-[clamp(64px,7vw,104px)]">
      <h2 className="section-title">Proyectos</h2>
      <div className="mt-[clamp(32px,3vw,40px)] flex flex-col gap-10 lg:gap-[clamp(56px,6vw,88px)]">
        {caseStudies.map((project) => (
          <CaseStudyItem key={project.title} project={project} />
        ))}
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(420px,100%),1fr))] gap-x-8 gap-y-10 lg:gap-y-[clamp(48px,5vw,72px)]">
          {projects.map((project) => (
            <ProjectItem key={project.title} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
