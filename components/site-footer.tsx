import React from 'react';
import Link from 'next/link';

import CookiePreferencesTrigger from '@/components/cookie-preferences-trigger';
import ThemeSwitcher from './theme-switcher';
import { SITE_CONFIG } from '@/config/site-config';

export default function SiteFooter() {
  return (
    <footer
      className='bg-darkest-gray border-border-color relative flex h-min w-full flex-col flex-nowrap items-center justify-center gap-2.5 overflow-visible border-t px-0 py-10'
      aria-label='Rodapé principal do site'
    >
      <div className='relative flex h-min w-full flex-none flex-col flex-nowrap items-center justify-center gap-2.5 overflow-hidden p-0'>
        <div className='relative flex h-min w-full flex-none flex-col-reverse flex-nowrap items-center justify-center gap-5 overflow-hidden px-2 sm:w-[80%] sm:flex-row sm:items-start sm:gap-0'>
          <CopyrightText />
          <ThemeSwitcher />
        </div>
      </div>
    </footer>
  );
}

const CopyrightText = () => {
  return (
    <div className='site-footer-copyright relative flex h-auto w-full flex-1 shrink-0 justify-center text-center wrap-break-word whitespace-pre-wrap sm:w-auto sm:justify-start sm:text-left'>
      <div className='flex flex-col items-center justify-center gap-2 sm:flex-row sm:flex-wrap sm:justify-start sm:gap-x-4 sm:gap-y-2'>
        <small
          className='text-light-gray-2 text-base font-medium sm:text-lg'
          aria-label={`Direitos autorais de ${new Date().getFullYear()} Ermeson Dev. Todos os direitos reservados.`}
        >
          &copy; {new Date().getFullYear()} {SITE_CONFIG.profile.name}. Todos os direitos reservados.
        </small>

        <nav
          className='flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-sm font-medium sm:justify-start'
          aria-label='Links legais e privacidade'
        >
          <Link
            href='/politica-de-privacidade'
            className='text-light-gray-2 underline-offset-4 transition-opacity hover:opacity-80 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4'
          >
            Política de Privacidade
          </Link>

          <Link
            href='/termos-de-servico'
            className='text-light-gray-2 underline-offset-4 transition-opacity hover:opacity-80 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4'
          >
            Termos de Serviço
          </Link>

          <CookiePreferencesTrigger />
        </nav>
      </div>
    </div>
  );
};
