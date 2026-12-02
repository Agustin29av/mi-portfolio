// src/components/ui/Captures.tsx
import { useRef, useState } from 'react';
import type { KeyboardEvent, MouseEvent } from 'react';
import { getCaptures } from '../../lib/captures';
import { ArrowLeftIcon, ArrowRightIcon, CloseIcon } from './Icons';

interface Props {
  /** Carpeta dentro de src/assets/capturas/ (el `id` del trabajo). */
  folder: string;
  /** Nombre del trabajo, para el texto alternativo. */
  workName: string;
  captions?: Record<string, string>;
  /** Cuántas miniaturas se muestran; el resto se ve en el visor. */
  visible?: number;
}

/**
 * Miniaturas de las capturas de un trabajo, con visor a pantalla completa.
 * Si la carpeta está vacía no renderiza nada (en desarrollo deja un aviso).
 */
export function Captures({ folder, workName, captions = {}, visible = 2 }: Props) {
  const captures = getCaptures(folder);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);

  if (captures.length === 0) {
    if (!import.meta.env.DEV) return null;
    return (
      <p className="label-mono border border-dashed border-muted p-4 text-muted">
        Sin capturas todavía. Soltá imágenes en src/assets/capturas/{folder}/ y
        aparecen acá. Este aviso solo se ve en desarrollo.
      </p>
    );
  }

  const total = captures.length;
  const altFor = (i: number) =>
    captions[captures[i].name] ?? `Captura ${i + 1} de ${workName}`;

  const open = (i: number) => {
    setIndex(i);
    dialogRef.current?.showModal();
  };
  const close = () => dialogRef.current?.close();
  const step = (delta: number) => setIndex((i) => (i + delta + total) % total);

  const onKeyDown = (e: KeyboardEvent<HTMLDialogElement>) => {
    if (e.key === 'ArrowRight') step(1);
    if (e.key === 'ArrowLeft') step(-1);
  };
  // Un clic en el fondo (el propio <dialog>) cierra el visor.
  const onDialogClick = (e: MouseEvent<HTMLDialogElement>) => {
    if (e.target === e.currentTarget) close();
  };

  const current = captures[index];
  const currentCaption = captions[current.name];
  const navBtn =
    'grid h-11 w-11 place-items-center border border-ink-rule text-paper hover:border-accent-bright hover:text-accent-bright cursor-pointer';

  return (
    <div className="flex flex-col gap-4">
      <ul className="grid grid-cols-[repeat(auto-fit,minmax(min(280px,100%),1fr))] gap-6">
        {captures.slice(0, visible).map((capture, i) => (
          <li key={capture.name}>
            <figure>
              <button
                type="button"
                onClick={() => open(i)}
                className="group block w-full cursor-zoom-in border border-ink"
                aria-label={`Ampliar: ${altFor(i)}`}
              >
                <img
                  src={capture.src}
                  alt={altFor(i)}
                  loading="lazy"
                  className="block aspect-[2/1] w-full object-cover object-top transition-opacity group-hover:opacity-85"
                />
              </button>
              {captions[capture.name] && (
                <figcaption className="label-mono mt-2.5 text-muted">
                  {captions[capture.name]}
                </figcaption>
              )}
            </figure>
          </li>
        ))}
      </ul>

      {total > visible && (
        <button
          type="button"
          onClick={() => open(visible)}
          className="label-mono inline-flex min-h-11 cursor-pointer items-center self-start underline underline-offset-4 hover:text-accent"
        >
          Ver las {total} capturas
        </button>
      )}

      <dialog
        ref={dialogRef}
        onKeyDown={onKeyDown}
        onClick={onDialogClick}
        aria-label={`Capturas de ${workName}`}
        className="on-ink m-auto h-dvh max-h-none w-screen max-w-none bg-ink/95 p-0 text-paper backdrop:bg-ink"
      >
        <div className="mx-auto flex h-full max-w-[1400px] flex-col gap-4 p-4 sm:p-6">
          <div className="flex items-center justify-between gap-4">
            <span className="label-mono text-rule">
              {index + 1} / {total}
            </span>
            <button type="button" onClick={close} aria-label="Cerrar" className={navBtn}>
              <CloseIcon />
            </button>
          </div>
          <div className="flex min-h-0 flex-1 items-center justify-center">
            <img
              src={current.src}
              alt={altFor(index)}
              loading="lazy"
              className="max-h-full max-w-full object-contain"
            />
          </div>
          <div className="flex items-center justify-between gap-4">
            <p className="label-mono min-w-0 text-rule">{currentCaption ?? ''}</p>
            {total > 1 && (
              <div className="flex shrink-0 gap-2">
                <button type="button" onClick={() => step(-1)} aria-label="Anterior" className={navBtn}>
                  <ArrowLeftIcon />
                </button>
                <button type="button" onClick={() => step(1)} aria-label="Siguiente" className={navBtn}>
                  <ArrowRightIcon />
                </button>
              </div>
            )}
          </div>
        </div>
      </dialog>
    </div>
  );
}
