// src/components/sections/Contact.tsx
import { motion, useScroll, useTransform } from 'motion/react';
import { useRef, useState } from 'react';
import type { ChangeEvent, FormEvent } from 'react';
import { portfolioData } from '../../data/portfolioData';
import { useContactForm } from '../../hooks/useContactForm';
import { goToAnchor } from '../../lib/motion';
import { useLocalTime } from '../../lib/useLocalTime';
import type { ContactFormData } from '../../types/contact';
import { Magnetic } from '../motion/Magnetic';
import { Reveal } from '../motion/Reveal';
import { RevealText } from '../motion/RevealText';
import { CvLink } from '../ui/CvLink';
import { FitText } from '../ui/FitText';
import { ArrowIcon, CheckIcon, CopyIcon } from '../ui/Icons';
import { trackPointer } from '../ui/trackPointer';

const rowCls =
  'group flex min-h-16 w-full items-center justify-between gap-4 text-[clamp(18px,1.5vw,22px)] font-medium transition-[padding,color] duration-500 ease-expo hover:text-accent fine:hover:pl-3';
const inputCls =
  'peer block w-full resize-none border-b border-bone/25 bg-transparent pt-7 pb-3 text-[17px] outline-none transition-colors duration-300 focus:border-accent aria-[invalid=true]:border-[#ff9b9b]';

function ContactLinks() {
  const { personal } = portfolioData;
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personal.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('No se pudo copiar el email:', err);
    }
  };

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
        <a
          href={`mailto:${personal.email}`}
          className="link-line display text-[clamp(22px,2.5vw,40px)] leading-[1.2] font-medium tracking-[-0.025em] break-all"
        >
          {personal.email}
        </a>
        <button
          type="button"
          onClick={() => void copyEmail()}
          className="label inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-bone/20 px-4 text-ash transition-colors duration-300 hover:border-bone hover:text-bone"
        >
          {copied ? (
            <CheckIcon width={15} height={15} className="draw-check text-[#7fe0b0]" />
          ) : (
            <CopyIcon width={15} height={15} />
          )}
          <span aria-live="polite">{copied ? 'Copiado' : 'Copiar'}</span>
        </button>
      </div>

      <ul className="divide-y divide-bone/14 border-y border-bone/14">
        <li>
          <a href={personal.whatsapp} target="_blank" rel="noopener noreferrer" className={rowCls}>
            WhatsApp
            <ArrowIcon />
          </a>
        </li>
        <li>
          <a href={personal.linkedin} target="_blank" rel="noopener noreferrer" className={rowCls}>
            LinkedIn
            <ArrowIcon />
          </a>
        </li>
        <li>
          <a href={personal.github} target="_blank" rel="noopener noreferrer" className={rowCls}>
            GitHub
            <ArrowIcon />
          </a>
        </li>
        <li>
          <a href={personal.instagram} target="_blank" rel="noopener noreferrer" className={rowCls}>
            Instagram
            <ArrowIcon />
          </a>
        </li>
        <li>
          <CvLink className={rowCls}>
            Currículum
            <ArrowIcon />
          </CvLink>
        </li>
      </ul>
    </div>
  );
}

function ContactForm() {
  const { form, errors, status, botcheck, setBotcheck, updateField, submit } = useContactForm();

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    void submit();
  };

  const field = (key: keyof ContactFormData, label: string) => {
    const props = {
      id: key,
      value: form[key],
      onChange: (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
        updateField(key, e.target.value),
      'aria-invalid': !!errors[key],
      'aria-describedby': errors[key] ? `${key}-error` : undefined,
      // El espacio permite saber por CSS si el campo está vacío y mover la etiqueta.
      placeholder: ' ',
      className: inputCls,
    };

    return (
      <div>
        <div className="relative">
          {key === 'message' ? (
            <textarea rows={4} {...props} />
          ) : (
            <input type={key === 'email' ? 'email' : 'text'} autoComplete={key} {...props} />
          )}
          <label
            htmlFor={key}
            className="label pointer-events-none absolute top-1 left-0 text-ash transition-all duration-300 ease-expo peer-placeholder-shown:top-7 peer-placeholder-shown:text-[15px] peer-focus:top-1 peer-focus:text-[12px] peer-focus:text-accent"
          >
            {label}
          </label>
        </div>
        {errors[key] && (
          <p id={`${key}-error`} className="pop-in mt-2 text-[15px] text-[#ff9b9b]">
            {errors[key]}
          </p>
        )}
      </div>
    );
  };

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="flex flex-col gap-6 rounded-[clamp(20px,2vw,28px)] border border-bone/12 bg-ink-2/80 p-[clamp(22px,3vw,44px)] backdrop-blur-sm scheme-dark"
    >
      {/* Honeypot: invisible para humanos, los bots lo rellenan y Web3Forms descarta */}
      <input
        type="checkbox"
        name="botcheck"
        tabIndex={-1}
        autoComplete="off"
        checked={!!botcheck}
        onChange={(e) => setBotcheck(e.target.checked ? 'true' : '')}
        className="hidden"
        aria-hidden="true"
      />
      <h3 className="display text-[clamp(24px,2.2vw,34px)] tracking-[-0.035em]">
        Escribime un mensaje
      </h3>
      <div className="grid gap-6 sm:grid-cols-2">
        {field('name', 'Nombre')}
        {field('email', 'Email')}
      </div>
      {field('message', 'Mensaje')}
      <button
        type="submit"
        disabled={status === 'sending'}
        className={`btn group mt-2 ${status === 'success' ? 'btn-ok' : 'btn-accent'}`}
      >
        {status === 'sending' && (
          <span
            aria-hidden
            className="size-4 rounded-full border-2 border-ink/30 border-t-ink motion-safe:animate-spin"
          />
        )}
        {status === 'success' && <CheckIcon className="draw-check" />}
        {status === 'sending'
          ? 'Enviando...'
          : status === 'success'
            ? 'Mensaje enviado'
            : 'Enviar mensaje'}
        {(status === 'idle' || status === 'error') && <ArrowIcon />}
      </button>
      {status === 'success' && (
        <p role="status" className="pop-in text-base text-[#7fe0b0]">
          Gracias por escribirme. Te respondo pronto por email.
        </p>
      )}
      {status === 'error' && (
        <p role="alert" className="pop-in text-base text-[#ff9b9b]">
          Algo falló. Probá de nuevo o escribime por email.
        </p>
      )}
    </form>
  );
}

export function Contact() {
  const { name } = portfolioData.personal;
  const time = useLocalTime();
  const ref = useRef<HTMLDivElement>(null);
  // El nombre gigante del pie sube a su lugar a medida que se llega al final.
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end end'] });
  const nameY = useTransform(scrollYProgress, [0, 1], ['45%', '0%']);

  return (
    <footer
      id="contacto"
      onPointerMove={trackPointer}
      className="spotlight relative overflow-clip"
    >
      <div className="wrap pt-[clamp(88px,10vw,168px)]">
        <Reveal>
          <p className="label text-ash">(Contacto)</p>
        </Reveal>
        <h2 className="display mt-6 max-w-[15ch] text-[clamp(42px,7vw,124px)] leading-[0.96] tracking-[-0.03em]">
          <RevealText text="¿Tenés un proyecto o una búsqueda abierta? *Hablemos.*" />
        </h2>

        <div className="mt-[clamp(48px,6vw,104px)] grid items-start gap-x-[clamp(32px,6vw,104px)] gap-y-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
          <Reveal>
            <ContactLinks />
          </Reveal>
          <Reveal delay={0.12}>
            <ContactForm />
          </Reveal>
        </div>

        <div className="label mt-[clamp(72px,9vw,144px)] flex flex-wrap items-center justify-between gap-x-8 gap-y-3 border-t border-bone/14 pt-5 text-ash">
          <p>
            © {new Date().getFullYear()} {name}
          </p>
          <p className="tabular-nums max-sm:hidden">Entre Ríos, AR · {time} GMT-3</p>
          <Magnetic strength={0.2}>
            <a
              href="#"
              onClick={goToAnchor}
              className="group flex min-h-11 items-center gap-2 text-bone transition-colors hover:text-accent"
            >
              Volver arriba
              <ArrowIcon className="-rotate-45 transition-transform duration-500 ease-expo group-hover:-translate-y-1" />
            </a>
          </Magnetic>
        </div>
      </div>

      <div ref={ref} aria-hidden className="wrap overflow-clip pt-4">
        <motion.div style={{ y: nameY }}>
          <FitText className="display -mb-[0.1em] leading-[0.8] tracking-[-0.045em] text-bone/[0.07] select-none">
            {name}
          </FitText>
        </motion.div>
      </div>
    </footer>
  );
}
