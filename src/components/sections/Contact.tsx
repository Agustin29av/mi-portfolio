// src/components/sections/Contact.tsx
import type { FormEvent } from 'react';
import { portfolioData } from '../../data/portfolioData';
import { useContactForm } from '../../hooks/useContactForm';
import { CheckIcon } from '../ui/Icons';

export function Contact() {
  const { personal } = portfolioData;
  const { form, errors, status, botcheck, setBotcheck, updateField, submit } =
    useContactForm();

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    void submit();
  };

  const inputCls =
    'w-full border border-ink-rule bg-transparent px-4 py-3 text-paper placeholder:text-rule/70 focus:border-accent-bright focus:outline-none';
  const labelCls = 'label-mono mb-2 block text-rule';
  const errorCls = 'mt-1.5 text-sm text-accent-bright';
  const linkCls =
    'inline-flex min-h-11 items-center underline underline-offset-4 hover:text-accent-bright';

  return (
    <section id="contacto" className="on-ink gutter bg-ink pt-24 pb-10 text-paper">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-12">
        <div className="flex flex-col gap-8">
          <p className="label-mono text-accent-bright">05 — Contacto</p>
          <h2 className="display text-[clamp(2.625rem,6.4vw,5.75rem)] leading-[0.98] font-semibold">
            ¿Tenés un proyecto? Hablemos.
          </h2>
        </div>

        <div className="flex flex-wrap gap-x-16 gap-y-12">
          <div className="flex min-w-0 flex-[1_1_360px] flex-col gap-6">
            <a
              href={`mailto:${personal.email}`}
              className="display self-start text-[clamp(1.375rem,2.6vw,2.25rem)] font-medium break-all underline-offset-[6px] hover:text-accent-bright hover:underline"
            >
              {personal.email}
            </a>
            <ul className="label-mono flex flex-wrap gap-x-9 gap-y-1 text-[15px]">
              <li>
                <a href={personal.linkedin} target="_blank" rel="noopener noreferrer" className={linkCls}>
                  LinkedIn ↗
                </a>
              </li>
              <li>
                <a href={personal.github} target="_blank" rel="noopener noreferrer" className={linkCls}>
                  GitHub ↗
                </a>
              </li>
              <li>
                <a href={personal.cvUrl} download="Agustin_Aviles_CV.pdf" className={linkCls}>
                  Descargar CV (PDF)
                </a>
              </li>
            </ul>
          </div>

          <form onSubmit={onSubmit} noValidate className="flex min-w-0 flex-[1_1_420px] flex-col gap-5">
            {/* Honeypot: invisible para humanos, los bots lo rellenan y Web3Forms descarta */}
            <input
              type="checkbox"
              name="botcheck"
              tabIndex={-1}
              autoComplete="off"
              checked={!!botcheck}
              onChange={(e) => setBotcheck(e.target.checked ? 'true' : '')}
              style={{ display: 'none' }}
              aria-hidden="true"
            />
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className={labelCls}>
                  Nombre
                </label>
                <input
                  id="name"
                  type="text"
                  autoComplete="name"
                  value={form.name}
                  onChange={(e) => updateField('name', e.target.value)}
                  className={inputCls}
                  aria-invalid={!!errors.name}
                  aria-describedby={errors.name ? 'name-error' : undefined}
                />
                {errors.name && (
                  <p id="name-error" className={errorCls}>
                    {errors.name}
                  </p>
                )}
              </div>
              <div>
                <label htmlFor="email" className={labelCls}>
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  autoComplete="email"
                  value={form.email}
                  onChange={(e) => updateField('email', e.target.value)}
                  className={inputCls}
                  aria-invalid={!!errors.email}
                  aria-describedby={errors.email ? 'email-error' : undefined}
                />
                {errors.email && (
                  <p id="email-error" className={errorCls}>
                    {errors.email}
                  </p>
                )}
              </div>
            </div>

            <div>
              <label htmlFor="message" className={labelCls}>
                Mensaje
              </label>
              <textarea
                id="message"
                rows={5}
                value={form.message}
                onChange={(e) => updateField('message', e.target.value)}
                className={`${inputCls} resize-none`}
                placeholder="Contame en qué estás pensando"
                aria-invalid={!!errors.message}
                aria-describedby={errors.message ? 'message-error' : undefined}
              />
              {errors.message && (
                <p id="message-error" className={errorCls}>
                  {errors.message}
                </p>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
              <button
                type="submit"
                disabled={status === 'sending'}
                className="inline-flex min-h-[52px] cursor-pointer items-center bg-accent-bright px-[26px] font-semibold text-ink hover:bg-paper disabled:cursor-wait disabled:opacity-60"
              >
                {status === 'sending' ? 'Enviando…' : 'Enviar mensaje'}
              </button>
              {status === 'success' && (
                <span role="status" className="inline-flex items-center gap-2 text-[15px]">
                  <CheckIcon width={18} height={18} />
                  Mensaje enviado. Te respondo pronto.
                </span>
              )}
              {status === 'error' && (
                <span role="alert" className="text-[15px] text-accent-bright">
                  No se pudo enviar. Probá de nuevo o escribime por email.
                </span>
              )}
            </div>
          </form>
        </div>

        <footer className="label-mono mt-6 flex flex-wrap justify-between gap-x-8 gap-y-2 border-t border-ink-rule pt-5 text-rule">
          <span>
            © {new Date().getFullYear()} {personal.name}
          </span>
          <span>{personal.location}</span>
        </footer>
      </div>
    </section>
  );
}
