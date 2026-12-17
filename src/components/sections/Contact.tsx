// src/components/sections/Contact.tsx
import type { ChangeEvent, FormEvent } from 'react';
import { portfolioData } from '../../data/portfolioData';
import { useContactForm } from '../../hooks/useContactForm';
import type { ContactFormData } from '../../types/contact';

export function Contact() {
  const { personal } = portfolioData;
  const { form, errors, status, botcheck, setBotcheck, updateField, submit } = useContactForm();

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    void submit();
  };

  const field = (key: keyof ContactFormData) => ({
    id: key,
    value: form[key],
    onChange: (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      updateField(key, e.target.value),
    'aria-invalid': !!errors[key],
    'aria-describedby': errors[key] ? `${key}-error` : undefined,
    className:
      'w-full rounded-lg border border-night-border bg-night-2 px-4 py-3 text-base aria-invalid:border-[#ff9b9b]',
  });

  const label = (key: keyof ContactFormData, text: string) => (
    <label htmlFor={key} className="mb-2 block text-base font-medium">
      {text}
    </label>
  );

  const error = (key: keyof ContactFormData) =>
    errors[key] && (
      <p id={`${key}-error`} className="mt-1.5 text-[15px] text-[#ff9b9b]">
        {errors[key]}
      </p>
    );

  return (
    <footer
      id="contacto"
      className="wrap flex flex-wrap gap-x-[clamp(32px,6vw,88px)] gap-y-12 pt-[clamp(64px,6vw,88px)] pb-[clamp(56px,5vw,72px)] text-white"
    >
      <div className="reveal flex min-w-0 flex-[1_1_400px] flex-col gap-4">
        <h2 className="section-title">Contacto</h2>
        <a
          href={`mailto:${personal.email}`}
          className="night-link self-start text-[clamp(20px,2.2vw,30px)] font-medium tracking-[-0.015em] underline decoration-1 underline-offset-[6px]"
        >
          {personal.email}
        </a>
        <div className="flex flex-wrap gap-x-8 gap-y-1 text-[17px] font-medium">
          <a href={personal.linkedin} target="_blank" rel="noopener noreferrer" className="night-link">
            LinkedIn
          </a>
          <a href={personal.github} target="_blank" rel="noopener noreferrer" className="night-link">
            GitHub
          </a>
          <a href={personal.cvUrl} download className="night-link">
            Descargar CV
          </a>
        </div>
      </div>

      <form onSubmit={onSubmit} noValidate className="reveal flex min-w-0 flex-[1_1_480px] flex-col gap-5">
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
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(200px,100%),1fr))] gap-5">
          <div>
            {label('name', 'Nombre')}
            <input type="text" autoComplete="name" {...field('name')} />
            {error('name')}
          </div>
          <div>
            {label('email', 'Email')}
            <input type="email" autoComplete="email" {...field('email')} />
            {error('email')}
          </div>
        </div>
        <div>
          {label('message', 'Mensaje')}
          <textarea rows={5} {...field('message')} />
          {error('message')}
        </div>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
          <button
            type="submit"
            disabled={status === 'sending'}
            className="btn btn-primary cursor-pointer disabled:cursor-not-allowed disabled:opacity-60"
          >
            {status === 'sending' ? 'Enviando...' : 'Enviar mensaje'}
          </button>
          {status === 'success' && (
            <p role="status" className="text-base font-medium text-[#7fe0b0]">
              Mensaje enviado. Te respondo pronto.
            </p>
          )}
          {status === 'error' && (
            <p role="alert" className="text-base font-medium text-[#ff9b9b]">
              Algo falló. Probá de nuevo o escribime por email.
            </p>
          )}
        </div>
      </form>
    </footer>
  );
}
