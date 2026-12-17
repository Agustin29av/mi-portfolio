// src/components/sections/Hero.tsx
import { portfolioData } from '../../data/portfolioData';

export function Hero() {
  const { personal, facts } = portfolioData;

  return (
    <header className="wrap flex flex-col gap-[clamp(40px,5vw,72px)] pt-[clamp(32px,4vw,56px)] pb-[clamp(48px,5vw,72px)] text-white">
      <div className="flex flex-wrap items-center gap-x-[clamp(40px,6vw,88px)] gap-y-10">
        <div className="flex min-w-0 flex-[1_1_480px] flex-col gap-6">
          <h1 className="rise text-[clamp(46px,6vw,84px)] leading-none font-semibold tracking-[-0.04em]">
            {personal.name}
          </h1>
          <p className="rise [animation-delay:100ms] text-[clamp(22px,2.1vw,28px)] leading-[1.3] font-medium tracking-[-0.015em]">
            {personal.role}
          </p>
          <p className="rise max-w-[540px] [animation-delay:200ms] text-[19px] leading-[1.6] text-pretty text-night-muted">
            {personal.bio}
          </p>
          <div className="rise flex flex-wrap gap-3 pt-2 [animation-delay:300ms]">
            <a href="#proyectos" className="btn btn-primary">
              Ver proyectos
            </a>
            <a
              href={personal.cvUrl}
              download
              className="btn border border-night-border hover:text-[#c9d5ff]"
            >
              Descargar CV
            </a>
          </div>
        </div>
        <img
          src={personal.photo}
          alt={`Retrato de ${personal.name}`}
          className="rise aspect-[1/1.08] [animation-delay:150ms] w-full max-w-[440px] min-w-0 flex-[0_1_440px] rounded-2xl object-cover object-[50%_30%]"
        />
      </div>

      <dl className="rise grid [animation-delay:450ms] grid-cols-[repeat(auto-fit,minmax(min(250px,100%),1fr))] gap-x-10 gap-y-5 border-t border-night-line pt-7 text-[17px] leading-[1.45]">
        {facts.map(([label, value]) => (
          <div key={label}>
            <dt className="text-[15px] text-night-muted">{label}</dt>
            <dd className="mt-1 font-medium">{value}</dd>
          </div>
        ))}
      </dl>
    </header>
  );
}
