
'use client';

import { useEffect, useState } from 'react';
import {
  FileCode,
  X,
  Download,
  ExternalLink,
  ZoomIn,
  ZoomOut,
  RotateCcw,
} from 'lucide-react';

type CVPreviewButtonProps = {
  variant?: 'desktop' | 'mobile';
};

const PDF_URL = '/documentos/curriculo-ermeson-gomes.pdf';
const DOCX_URL = '/documentos/curriculo-ermeson-gomes.docx';

const PDF_NAME = 'Curriculo_Ermeson_Correia_Gomes.pdf';
const DOCX_NAME = 'Curriculo_Ermeson_Correia_Gomes.docx';

function downloadFile(url: string, filename: string) {
  const link = document.createElement('a');

  link.href = url;
  link.download = filename;
  link.style.display = 'none';

  document.body.appendChild(link);
  link.click();
  link.remove();
}

export default function CVPreviewButton({
  variant = 'desktop',
}: CVPreviewButtonProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [zoom, setZoom] = useState(100);

  const openViewer = () => {
    setIsOpen(true);
    setZoom(100);

    // Inicia o download do PDF ao abrir o visualizador.
    downloadFile(PDF_URL, PDF_NAME);
  };

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  return (
    <>
      {/* BOTÃO DE ABERTURA */}
      <button
        type='button'
        onClick={openViewer}
        aria-label='Visualizar e baixar currículo'
        className={
          variant === 'desktop'
            ? 'group relative flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-[#383838] bg-[#171719] text-white transition-all duration-300 hover:-translate-y-1 hover:border-white/30 hover:bg-[#222222]'
            : 'group relative flex h-12 w-full items-center justify-center gap-2 overflow-hidden rounded-xl border border-[#383838] bg-[#171719] px-4 text-white transition-all duration-300 hover:bg-[#222222]'
        }
      >
        <FileCode
          size={23}
          className='relative z-10 shrink-0 transition-transform duration-300 group-hover:scale-110'
        />

        {variant === 'mobile' && (
          <span className='relative z-10 font-IBM_Plex_Mono text-sm font-semibold uppercase'>
            Visualizar currículo
          </span>
        )}

        <span
          aria-hidden='true'
          className='pointer-events-none absolute inset-y-[-60%] left-[-55%] z-0 w-1/3 -rotate-[22deg] bg-gradient-to-r from-transparent via-white/35 to-transparent transition-transform duration-700 group-hover:translate-x-[450%]'
        />
      </button>

      {/* VISUALIZADOR */}
      {isOpen && (
        <div
          className='fixed inset-0 z-[10000] flex items-center justify-center bg-black/75 p-2 backdrop-blur-md sm:p-5'
          role='presentation'
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setIsOpen(false);
            }
          }}
        >
          <section
            role='dialog'
            aria-modal='true'
            aria-label='Visualizador do currículo de Ermeson Correia Gomes'
            className='flex h-[96dvh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl border border-black/10 bg-white text-[#111111] shadow-2xl dark:border-white/10 dark:bg-[#111014] dark:text-white'
          >
            {/* CABEÇALHO */}
            <header className='flex shrink-0 flex-col gap-3 border-b border-black/10 p-3 dark:border-white/10 sm:p-4'>
              <div className='flex items-center justify-between gap-3'>
                <div className='flex min-w-0 items-center gap-2'>
                  <FileCode size={22} className='shrink-0' />

                  <div className='min-w-0'>
                    <h2 className='truncate text-sm font-bold sm:text-base'>
                      Ermeson Correia Gomes
                    </h2>
                    <p className='text-xs text-black/50 dark:text-white/50'>
                      Currículo profissional
                    </p>
                  </div>
                </div>

                <button
                  type='button'
                  onClick={() => setIsOpen(false)}
                  aria-label='Fechar visualizador'
                  className='flex size-9 shrink-0 items-center justify-center rounded-lg border border-black/10 transition-colors hover:bg-black/5 dark:border-white/10 dark:hover:bg-white/10'
                >
                  <X size={19} />
                </button>
              </div>

              {/* FERRAMENTAS */}
              <div className='flex flex-wrap items-center justify-between gap-2'>
                <div className='flex items-center gap-1'>
                  <button
                    type='button'
                    onClick={() => setZoom((value) => Math.max(50, value - 10))}
                    disabled={zoom <= 50}
                    aria-label='Diminuir zoom'
                    className='flex size-9 items-center justify-center rounded-lg border border-black/10 transition-colors hover:bg-black/5 disabled:opacity-30 dark:border-white/10 dark:hover:bg-white/10'
                  >
                    <ZoomOut size={17} />
                  </button>

                  <span className='min-w-12 text-center text-xs font-semibold tabular-nums'>
                    {zoom}%
                  </span>

                  <button
                    type='button'
                    onClick={() => setZoom((value) => Math.min(200, value + 10))}
                    disabled={zoom >= 200}
                    aria-label='Aumentar zoom'
                    className='flex size-9 items-center justify-center rounded-lg border border-black/10 transition-colors hover:bg-black/5 disabled:opacity-30 dark:border-white/10 dark:hover:bg-white/10'
                  >
                    <ZoomIn size={17} />
                  </button>

                  <button
                    type='button'
                    onClick={() => setZoom(100)}
                    aria-label='Restaurar zoom'
                    title='Restaurar zoom'
                    className='ml-1 flex size-9 items-center justify-center rounded-lg border border-black/10 transition-colors hover:bg-black/5 dark:border-white/10 dark:hover:bg-white/10'
                  >
                    <RotateCcw size={15} />
                  </button>
                </div>

                <div className='flex flex-wrap items-center gap-2'>
                  <a
                    href={PDF_URL}
                    download={PDF_NAME}
                    className='flex h-9 items-center gap-1.5 rounded-lg bg-[#111111] px-3 text-xs font-semibold text-white transition-colors hover:bg-[#303030] dark:bg-white dark:text-black dark:hover:bg-white/80'
                  >
                    <Download size={15} />
                    PDF
                  </a>

                  <a
                    href={DOCX_URL}
                    download={DOCX_NAME}
                    className='flex h-9 items-center gap-1.5 rounded-lg border border-black/15 px-3 text-xs font-semibold transition-colors hover:bg-black/5 dark:border-white/15 dark:hover:bg-white/10'
                  >
                    <Download size={15} />
                    DOCX
                  </a>

                  <a
                    href={PDF_URL}
                    target='_blank'
                    rel='noopener noreferrer'
                    aria-label='Abrir PDF em nova aba'
                    title='Abrir em nova aba'
                    className='flex size-9 items-center justify-center rounded-lg border border-black/10 transition-colors hover:bg-black/5 dark:border-white/10 dark:hover:bg-white/10'
                  >
                    <ExternalLink size={16} />
                  </a>
                </div>
              </div>
            </header>

            {/* DOCUMENTO PDF */}
            <div className='min-h-0 flex-1 overflow-hidden bg-[#e5e5e5] dark:bg-[#242229]'>
              <iframe
                key={zoom}
                src={`${PDF_URL}#toolbar=1&navpanes=0&scrollbar=1&zoom=${zoom}`}
                title='Currículo de Ermeson Correia Gomes'
                className='h-full w-full border-0'
              />
            </div>

            {/* RODAPÉ */}
            <footer className='flex shrink-0 items-center justify-between gap-2 border-t border-black/10 px-3 py-2 text-[11px] text-black/50 dark:border-white/10 dark:text-white/50 sm:px-4'>
              <span>Ermeson Dev · Currículo profissional</span>
              <span>PDF · Visualização interativa</span>
            </footer>
          </section>
        </div>
      )}
    </>
  );
}
