// src/components/sections/Contact.tsx
import { useState } from 'react';
import type { ChangeEvent, FormEvent } from 'react';
import { portfolioData } from '../../data/portfolioData';
import { useContactForm } from '../../hooks/useContactForm';
import type { ContactFormData } from '../../types/contact';
import { CvLink } from '../ui/CvLink';
import {
  ArrowIcon,
  CheckIcon,
  CopyIcon,
  EyeIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
} from '../ui/Icons';
import { trackPointer } from '../ui/trackPointer';

const rowCls =
  'group flex min-h-16 min-w-0 flex-1 items-center gap-4 font-medium sm:text-lg transition-colors hover:text-[#c9d5ff]';
const inputCls =
  'peer mt-6 block w-full resize-none bg-transparent px-4 pb-2.5 text-base outline-none';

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
    <ul className="divide-y divide-night-line border-y border-night-line">
      <li className="flex items-center gap-4">
        <a href={`mailto:${personal.email}`} className={rowCls}>
          <MailIcon className="shrink-0 text-[#7d9bff]" />
          <span className="min-w-0 break-words">{personal.email}</span>
        </a>
        <button
          type="button"
          onClick={() => void copyEmail()}
          className="inline-flex min-h-11 shrink-0 cursor-pointer items-center gap-2 rounded-lg px-3 text-base text-night-muted transition-colors hover:bg-white/5 hover:text-white"
        >
          {copied ? (
            <CheckIcon width={18} height={18} className="draw-check text-[#7fe0b0]" />
          ) : (
            <CopyIcon width={18} height={18} />
          )}
          <span aria-live="polite" className="max-sm:sr-only">{copied ? 'Copiado' : 'Copiar'}</span>
        </button>
      </li>
      <li className="flex">
        <a href={personal.linkedin} target="_blank" rel="noopener noreferrer" className={rowCls}>
          <LinkedInIcon className="shrink-0 text-[#7d9bff]" />
          <span className="flex-1">LinkedIn</span>
          <ArrowIcon />
        </a>
      </li>
      <li className="flex">
        <a href={personal.github} target="_blank" rel="noopener noreferrer" className={rowCls}>
          <GitHubIcon className="shrink-0 text-[#7d9bff]" />
          <span className="flex-1">GitHub</span>
          <ArrowIcon />
        </a>
      </li>
      <li className="flex">
        <CvLink className={rowCls}>
          <EyeIcon className="shrink-0 text-[#7d9bff]" />
          <span className="flex-1">Ver CV</span>
          <ArrowIcon />
        </CvLink>
      </li>
    </ul>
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
        <div className="relative rounded-xl border border-night-border bg-night/50 transition duration-200 focus-within:border-[#7d9bff] focus-within:ring-4 focus-within:ring-[#7d9bff]/20 has-aria-[invalid=true]:border-[#ff9b9b]">
          {key === 'message' ? (
            <textarea rows={5} {...props} />
          ) : (
            <input type={key === 'email' ? 'email' : 'text'} autoComplete={key} {...props} />
          )}
          <label
            htmlFor={key}
            className="absolute inset-x-4 top-2 cursor-text text-sm text-night-muted transition-all duration-200 peer-placeholder-shown:top-[15px] peer-placeholder-shown:text-base peer-focus:top-2 peer-focus:text-sm peer-focus:text-[#a9bcff]"
          >
            {label}
          </label>
        </div>
        {errors[key] && (
          <p id={`${key}-error`} className="rise mt-1.5 text-[15px] text-[#ff9b9b]">
            {errors[key]}
          </p>
        )}
      </div>
    );
  };

  return (
    <div
      onPointerMove={trackPointer}
      className="reveal glow-border min-w-0 flex-[1_1_480px] rounded-[20px] p-px"
    >
      <form
        onSubmit={onSubmit}
        noValidate
        className="flex flex-col gap-4 rounded-[19px] bg-night-2/90 p-[clamp(20px,2.6vw,36px)] scheme-dark"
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
        <h3 className="mb-2 text-2xl leading-tight font-semibold tracking-[-0.018em]">
          Escribime un mensaje
        </h3>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(200px,100%),1fr))] gap-4">
          {field('name', 'Nombre')}
          {field('email', 'Email')}
        </div>
        {field('message', 'Mensaje')}
        <button
          type="submit"
          disabled={status === 'sending'}
          className={`btn group mt-2 cursor-pointer justify-center gap-2.5 text-white disabled:cursor-not-allowed ${
            status === 'success' ? 'bg-[#1a7f51]' : 'btn-primary'
          }`}
        >
          {status === 'sending' && (
            <span
              aria-hidden
              className="size-4 rounded-full border-2 border-white/40 border-t-white motion-safe:animate-spin"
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
          <p role="status" className="rise text-base text-[#7fe0b0]">
            Gracias por escribirme. Te respondo pronto por email.
          </p>
        )}
        {status === 'error' && (
          <p role="alert" className="rise text-base text-[#ff9b9b]">
            Algo falló. Probá de nuevo o escribime por email.
          </p>
        )}
      </form>
    </div>
  );
}

export function Contact() {
  return (
    <footer id="contacto" onPointerMove={trackPointer} className="glow text-white">
      <div className="wrap flex min-h-[80svh] flex-wrap content-center items-center gap-x-[clamp(32px,6vw,88px)] gap-y-12 py-[clamp(64px,6vw,88px)]">
        <div className="reveal flex min-w-0 flex-[1_1_400px] flex-col gap-5">
          <h2 className="section-title">Contacto</h2>
          <p className="mb-3 max-w-[440px] text-lg leading-[1.6] text-pretty text-night-muted">
            ¿Tenés un proyecto o una búsqueda abierta? Contame de qué se trata.
          </p>
          <ContactLinks />
        </div>
        <ContactForm />
      </div>
    </footer>
  );
}
