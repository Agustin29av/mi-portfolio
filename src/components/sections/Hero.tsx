// src/components/sections/Hero.tsx
import { portfolioData } from '../../data/portfolioData';
import { CvLink } from '../ui/CvLink';
import { EyeIcon } from '../ui/Icons';
import { trackPointer } from '../ui/trackPointer';

export function Hero() {
  const { personal, facts } = portfolioData;

  // El margen negativo mete la portada debajo del menú fijo, que mide 62px.
  return (
    <header onPointerMove={trackPointer} className="glow -mt-[62px] text-white">
      <div className="wrap flex flex-col gap-[clamp(40px,5vw,72px)] pt-[calc(62px+clamp(32px,4vw,56px))] pb-[clamp(48px,5vw,72px)]">
        <div className="flex flex-wrap items-center gap-x-[clamp(40px,6vw,88px)] gap-y-10">
          <div className="flex min-w-0 flex-[1_1_480px] flex-col gap-6">
            <h1 className="text-[clamp(46px,6vw,84px)] leading-none font-semibold tracking-[-0.04em]">
              {personal.name.split(' ').map((word, i) => (
                <span key={word}>
                  {i > 0 && ' '}
                  <span className="-mb-[0.2em] inline-block overflow-y-clip pb-[0.2em]">
                    <span
                      className="rise-word inline-block"
                      style={{ animationDelay: `${i * 120}ms` }}
                    >
                      {word}
                    </span>
                  </span>
                </span>
              ))}
            </h1>
            <p className="rise text-[clamp(22px,2.1vw,28px)] leading-[1.3] font-medium tracking-[-0.015em] [animation-delay:300ms]">
              {personal.role}
            </p>
            <p className="rise max-w-[540px] text-[19px] leading-[1.6] text-pretty text-night-muted [animation-delay:400ms]">
              {personal.bio}
            </p>
            <div className="rise flex flex-wrap gap-3 pt-2 [animation-delay:500ms]">
              <a href="#proyectos" className="btn btn-primary">
                Ver proyectos
              </a>
              <CvLink className="btn gap-2.5 border border-night-border hover:border-white hover:bg-white/5">
                <EyeIcon />
                Ver CV
              </CvLink>
            </div>
          </div>
          <img
            src={personal.photo}
            alt={`Retrato de ${personal.name}`}
            className="unveil aspect-[1/1.08] w-full max-w-[440px] min-w-0 flex-[0_1_440px] rounded-2xl object-cover object-[50%_30%] shadow-[0_32px_90px_-24px_rgba(70,108,240,0.55)] [animation-delay:150ms]"
          />
        </div>

        <dl className="rise grid grid-cols-[repeat(auto-fit,minmax(min(250px,100%),1fr))] gap-x-10 gap-y-5 border-t border-white/12 pt-7 text-[17px] leading-[1.45] [animation-delay:650ms]">
          {facts.map(([label, value]) => (
            <div key={label}>
              <dt className="text-[15px] text-night-muted">{label}</dt>
              <dd className="mt-1 font-medium">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </header>
  );
}
