// src/components/ui/CvLink.tsx
import { useRef, useState } from 'react';
import type { MouseEvent, ReactNode } from 'react';
import { portfolioData } from '../../data/portfolioData';
import { lockScroll } from '../../lib/scroll';
import { CloseIcon, DownloadIcon, ExternalLinkIcon } from './Icons';

const actionCls =
  'inline-flex min-h-11 items-center gap-2 rounded-full px-4 text-[15px] font-semibold transition-colors';

/** Link al CV que lo muestra en una ventana; en celulares abre el PDF directamente. */
export function CvLink({ className, children }: { className: string; children: ReactNode }) {
  const { cvUrl, name } = portfolioData.personal;
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [loaded, setLoaded] = useState(false);

  const onClick = (e: MouseEvent) => {
    // Los navegadores de celular no muestran bien un PDF embebido.
    if (!navigator.pdfViewerEnabled || !window.matchMedia('(min-width: 768px)').matches) return;
    if (e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    setLoaded(true);
    lockScroll(true);
    dialogRef.current?.showModal();
  };

  return (
    <>
      <a href={cvUrl} target="_blank" rel="noopener" onClick={onClick} className={className}>
        {children}
      </a>
      <dialog
        ref={dialogRef}
        aria-label={`CV de ${name}`}
        data-lenis-prevent
        onClose={() => lockScroll(false)}
        onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
        className="m-auto w-[min(960px,92vw)] max-w-none overflow-clip rounded-3xl bg-bone text-ink opacity-0 shadow-2xl transition-[opacity,translate,display,overlay] transition-discrete duration-300 backdrop:bg-black/70 backdrop:backdrop-blur-sm open:opacity-100 motion-safe:translate-y-6 motion-safe:open:translate-y-0 starting:open:opacity-0 motion-safe:starting:open:translate-y-6"
      >
        <div className="flex h-[88vh] flex-col">
          <div className="flex items-center justify-between gap-4 border-b border-ink/12 py-3 pr-3 pl-6">
            <p className="font-display text-xl font-semibold tracking-[-0.02em]">CV de {name}</p>
            <div className="flex items-center gap-1">
              <a
                href={cvUrl}
                target="_blank"
                rel="noopener"
                className={`${actionCls} text-smoke hover:bg-ink/8 hover:text-ink`}
              >
                <ExternalLinkIcon width={18} height={18} />
                Abrir aparte
              </a>
              <a
                href={cvUrl}
                download
                className={`${actionCls} bg-ink text-bone hover:bg-accent hover:text-ink`}
              >
                <DownloadIcon width={18} height={18} />
                Descargar
              </a>
              <button
                type="button"
                aria-label="Cerrar"
                onClick={() => dialogRef.current?.close()}
                className="ml-1 grid size-11 cursor-pointer place-items-center rounded-full text-smoke transition-colors hover:bg-ink/8 hover:text-ink"
              >
                <CloseIcon />
              </button>
            </div>
          </div>
          {loaded && (
            <iframe
              src={`${cvUrl}#toolbar=0&view=FitH`}
              title={`CV de ${name}`}
              className="w-full flex-1 bg-bone-2"
            />
          )}
        </div>
      </dialog>
    </>
  );
}
