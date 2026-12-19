// src/components/sections/Ai.tsx
import { motion } from 'motion/react';
import { portfolioData } from '../../data/portfolioData';
import { EASE } from '../../lib/motion';
import type { AiCase } from '../../types';
import { DrawLine, Reveal } from '../motion/Reveal';
import { RevealText } from '../motion/RevealText';
import { ArrowDownIcon, CheckIcon } from '../ui/Icons';

const pad = (n: number) => String(n).padStart(2, '0');

/** Pieza de las ilustraciones: aparece cuando la tarjeta entra en pantalla. */
const appear = (delay: number) => ({
  initial: { opacity: 0, y: 12 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '0px 0px -14% 0px' },
  transition: { duration: 0.8, ease: EASE, delay },
});

/** Renglones de la planilla: el ancho de cada nombre, o null si no se llegó a leer. */
const SHEET_ROWS = [72, 54, null, 80, 62];

/** La planilla en papel de un lado, los mismos renglones como datos del otro. */
function ScanVisual() {
  return (
    <div className="grid h-full grid-cols-[minmax(0,0.78fr)_auto_minmax(0,1fr)] items-center gap-[clamp(8px,1.5vw,22px)]">
      <motion.div
        {...appear(0.1)}
        className="relative -rotate-3 overflow-clip rounded-[10px] bg-[#fbfaf6] p-[clamp(10px,1.1vw,16px)] shadow-[0_22px_44px_-18px_rgb(0_0_0/0.5)]"
      >
        <p className="label text-[9px] text-smoke">Turnos del mes</p>
        <div className="mt-3 flex flex-col gap-[clamp(7px,0.75vw,11px)]">
          {[70, 52, 84, 60, 76, 48].map((width, i) => (
            <div key={i} className="flex items-center gap-2">
              <span className="size-2.5 shrink-0 rounded-[3px] bg-ink/25" />
              <span className="h-[5px] rounded-full bg-ink/18" style={{ width: `${width}%` }} />
            </div>
          ))}
        </div>
        <span className="absolute inset-x-0 top-0 h-[32%] border-b-2 border-accent bg-linear-to-b from-transparent to-accent/25 motion-safe:animate-scan motion-reduce:hidden" />
      </motion.div>

      <ArrowDownIcon width={20} height={20} strokeWidth={2} className="-rotate-90 opacity-60" />

      <div className="rounded-[12px] bg-ink p-[clamp(10px,1.1vw,16px)] text-bone shadow-[0_22px_44px_-18px_rgb(0_0_0/0.5)]">
        <p className="label flex gap-3 text-[9px] text-ash">
          <span className="w-6">Día</span>
          <span>Farmacia</span>
        </p>
        <ul className="mt-2 flex flex-col">
          {SHEET_ROWS.map((width, i) => (
            <motion.li
              key={i}
              {...appear(0.35 + i * 0.16)}
              className="flex h-[clamp(24px,2.2vw,30px)] items-center gap-3 border-t border-bone/10"
            >
              <span className="label w-6 text-[10px] text-ash tabular-nums">{pad(i + 1)}</span>
              {width === null ? (
                <>
                  <span className="label text-[10px] text-bone/50">…</span>
                  <span className="label ml-auto rounded-full bg-[#f0b429]/18 px-2 py-0.5 text-[9px] text-[#f0b429]">
                    Revisar
                  </span>
                </>
              ) : (
                <>
                  <span className="h-[5px] rounded-full bg-bone/30" style={{ width: `${width * 0.62}%` }} />
                  <CheckIcon width={12} height={12} strokeWidth={2.5} className="ml-auto text-[#3fcf8e]" />
                </>
              )}
            </motion.li>
          ))}
        </ul>
      </div>
    </div>
  );
}

const BUBBLE = 'rounded-[18px] px-3.5 py-2 text-[clamp(13px,1.05vw,15px)] leading-snug shadow-[0_10px_24px_-14px_rgb(0_0_0/0.45)]';
const CHIP = 'label rounded-full px-2.5 py-1.5 text-[9px]';

const CHAT: { bot?: boolean; text: string }[] = [
  { text: 'Hola, ¿venden por mayor?' },
  { bot: true, text: '¡Sí! ¿Desde qué ciudad nos escribís?' },
  { text: 'Santa Fe' },
];

/** Una conversación corta que termina con el caso derivado a su sede. */
function ChatVisual() {
  return (
    <div className="mx-auto flex h-full max-w-[420px] flex-col justify-center gap-2">
      {CHAT.map(({ bot, text }, i) => (
        <motion.p
          key={text}
          {...appear(0.15 + i * 0.3)}
          className={`${BUBBLE} max-w-[80%] ${
            bot ? 'self-end rounded-br-[6px] bg-ink text-bone' : 'self-start rounded-bl-[6px] bg-white'
          }`}
        >
          {text}
        </motion.p>
      ))}
      <motion.p
        {...appear(0.15 + CHAT.length * 0.3)}
        className="label mt-2 flex items-center gap-2 self-center rounded-full bg-ink/10 px-3 py-1.5 text-[10px]"
      >
        <span className="size-1.5 rounded-full bg-accent-deep" />
        Derivado a la sede Santa Fe
      </motion.p>
    </div>
  );
}

/** Los dos asistentes de la concesionaria: el del equipo, con su borrador, y el que atiende en la vitrina. */
function AssistantVisual() {
  return (
    <div className="grid w-full items-start gap-[clamp(18px,2.4vw,36px)] text-white sm:grid-cols-2">
      <div className="flex flex-col gap-2">
        <p className="label mb-1 text-[10px] text-white/75">En el panel</p>
        <motion.p {...appear(0.1)} className={`${BUBBLE} max-w-[85%] self-end rounded-br-[6px] bg-bone text-ink`}>
          ¿Qué tengo para hoy?
        </motion.p>
        <motion.div {...appear(0.4)} className={`${BUBBLE} max-w-[92%] self-start rounded-bl-[6px] bg-ink text-bone`}>
          <p>Hoy tenés 3 turnos y 4 tareas.</p>
          <ul className="label mt-1.5 flex flex-col gap-0.5 text-[10px] text-bone/65">
            <li>11:00 · Test drive</li>
            <li>16:30 · Visita</li>
            <li>18:00 · Llamada</li>
          </ul>
        </motion.div>
        <motion.div
          {...appear(0.7)}
          className="mt-1 flex items-center gap-3 rounded-[14px] border border-dashed border-white/60 bg-white/12 px-3 py-2"
        >
          <div className="min-w-0">
            <p className="label text-[9px] text-white/75">Borrador · Tarea</p>
            <p className="truncate text-[13px] font-medium">Llamar al cliente · mañana 10:00</p>
          </div>
          <span className={`${CHIP} ml-auto shrink-0 bg-bone text-ink`}>Confirmar</span>
        </motion.div>
      </div>

      <div className="flex flex-col gap-2 max-sm:hidden">
        <p className="label mb-1 text-[10px] text-white/75">En la vitrina</p>
        <motion.p {...appear(0.9)} className={`${BUBBLE} max-w-[85%] self-start rounded-bl-[6px] bg-white text-ink`}>
          Hola, ¿tienen alguna camioneta 4x4?
        </motion.p>
        <motion.p {...appear(1.2)} className={`${BUBBLE} max-w-[92%] self-end rounded-br-[6px] bg-ink text-bone`}>
          Sí, hay una publicada con 38.000 km. ¿Querés coordinar un test drive?
        </motion.p>
        <motion.div {...appear(1.5)} className="mt-1 flex flex-wrap justify-end gap-1.5">
          <span className={`${CHIP} border border-white/60`}>Pedir test drive</span>
          <span className={`${CHIP} bg-[#3fcf8e] text-ink`}>Seguir por WhatsApp</span>
        </motion.div>
      </div>
    </div>
  );
}

const VISUALS = { assistant: AssistantVisual, scan: ScanVisual, chat: ChatVisual };

function CaseCard({ item, color, index }: { item: AiCase; color: string; index: number }) {
  const Visual = VISUALS[item.visual];
  return (
    <Reveal delay={item.featured ? 0 : (index % 2) * 0.12} className={`h-full ${item.featured ? 'md:col-span-2' : ''}`}>
      <article
        data-hideout
        className={`flex h-full flex-col overflow-clip rounded-[clamp(20px,2.2vw,32px)] bg-ink-2 ring-1 ring-bone/10 ${
          item.featured ? 'lg:grid lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]' : ''
        }`}
      >
        <div
          aria-hidden
          className={`px-[clamp(16px,2.6vw,40px)] py-[clamp(18px,2vw,30px)] text-ink ${
            item.featured ? 'flex items-center lg:py-[clamp(28px,3vw,48px)]' : 'h-[clamp(232px,21vw,300px)]'
          }`}
          style={{ backgroundColor: color }}
        >
          <Visual />
        </div>
        <div className="flex flex-1 flex-col gap-4 p-[clamp(20px,2.4vw,36px)]">
          <p className="label flex justify-between gap-4 text-ash">
            <span>{item.kind}</span>
            <span className="text-right">{item.project}</span>
          </p>
          <h3 className="display text-[clamp(26px,2.6vw,42px)] leading-none">{item.title}</h3>
          <p className="max-w-[54ch] text-[17px] leading-[1.55] text-bone/75">{item.body}</p>
          <ul className="mt-auto flex flex-wrap gap-2 pt-3">
            {item.tags.map((tag) => (
              <li key={tag} className="label rounded-full border border-bone/18 px-3 py-1.5 text-[11px] text-bone/85">
                {tag}
              </li>
            ))}
          </ul>
        </div>
      </article>
    </Reveal>
  );
}

export function Ai() {
  const { ai, caseStudies, projects } = portfolioData;
  const colorOf = (title: string) =>
    [...caseStudies, ...projects].find((project) => project.title === title)?.color ?? '#ece7dd';

  return (
    <section id="ia" className="wrap pb-[clamp(88px,10vw,168px)]">
      <div className="grid gap-x-10 gap-y-6 pb-[clamp(36px,5vw,80px)] lg:grid-cols-[minmax(160px,1fr)_minmax(0,4.2fr)]">
        <Reveal>
          <p className="label pt-3 text-ash">(Inteligencia artificial)</p>
        </Reveal>
        <div>
          <h2 className="section-title">
            <RevealText text="IA con *criterio*" />
          </h2>
          <Reveal delay={0.15}>
            <p className="display mt-[clamp(24px,3vw,44px)] max-w-[34ch] text-[clamp(22px,2.3vw,36px)] leading-[1.18] font-medium tracking-[-0.02em] text-bone/85">
              {ai.intro}
            </p>
          </Reveal>
        </div>
      </div>

      <div className="grid gap-[clamp(16px,2vw,28px)] md:grid-cols-2">
        {ai.cases.map((item, i) => (
          <CaseCard key={item.title} item={item} color={colorOf(item.project)} index={i} />
        ))}
      </div>

      <ol className="grid gap-x-[clamp(20px,3vw,48px)] pt-[clamp(48px,6vw,96px)] sm:grid-cols-2 xl:grid-cols-4">
        {ai.principles.map((principle, i) => (
          <li key={principle.title}>
            <DrawLine className="text-bone/20" delay={i * 0.08} />
            <Reveal y={24} delay={i * 0.08} className="flex flex-col gap-3 pt-5 pb-10">
              <p className="label text-accent tabular-nums">{pad(i + 1)}</p>
              <h3 className="display text-[clamp(22px,1.9vw,30px)] leading-[1.05]">{principle.title}</h3>
              <p className="max-w-[40ch] text-[16px] leading-[1.55] text-ash">{principle.body}</p>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}
