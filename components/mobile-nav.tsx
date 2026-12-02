
'use client';

import { Equal, X, Clock3 } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState } from 'react';

import { SITE_CONFIG } from '@/config/site-config';
import AvailableForWorkBtn from './available-for-work-btn';
import { SearchTrigger } from './search-dialog';

interface MobileNavProps {
  isMenuOpen: boolean;
  toggleMenu: () => void;
  onOpenSearch: () => void;
}

export default function MobileNav({
  isMenuOpen,
  toggleMenu,
  onOpenSearch,
}: MobileNavProps) {
  return (
    <div className='flex w-full items-center justify-between gap-2 lg:hidden'>
      <MobileLogo />

      <div className='flex min-w-0 items-center gap-1.5'>
        {/* DISPONIBILIDADE */}
        <div className='[&_span]:!text-[#111111] dark:[&_span]:!text-white'>
          <AvailableForWorkBtn />
        </div>

        {/* RELÓGIO */}
        <MobileLocalTime />

        {/* PESQUISA */}
        <SearchTrigger
          onClick={onOpenSearch}
          variant='mobile'
        />

        {/* MENU */}
        <ToogleMenuButton
          isMenuOpen={isMenuOpen}
          toggleMenu={toggleMenu}
        />
      </div>
    </div>
  );
}

/* LOGO MOBILE */
const MobileLogo = () => {
  return (
    <Link
      href='/'
      aria-label='Ir para a página inicial'
      className='dark:bg-border-color! border-border-color! relative flex aspect-square h-auto w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl border bg-transparent! p-1 transition-all duration-300 hover:scale-95 lg:hidden dark:border-zinc-800!'
    >
      <div className='absolute inset-0 rounded-full'>
        <Image
          src={SITE_CONFIG.profile.avatar}
          fill
          quality={100}
          alt='Foto de perfil'
          className='block h-full w-full object-fill object-center opacity-80'
          sizes='48px'
        />
      </div>
    </Link>
  );
};

/* RELÓGIO MOBILE */
const MobileLocalTime = () => {
  const [time, setTime] = useState('--:--:--');

  useEffect(() => {
    const formatter = new Intl.DateTimeFormat('pt-BR', {
      timeZone: 'America/Fortaleza',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hourCycle: 'h23',
    });

    const updateTime = () => {
      setTime(formatter.format(new Date()));
    };

    updateTime();

    const interval = window.setInterval(updateTime, 1000);

    return () => window.clearInterval(interval);
  }, []);

  return (
    <div
      title='Horário local de Fortaleza'
      aria-label={`Horário local: ${time}`}
      className='flex h-9 shrink-0 items-center justify-center gap-1 rounded-full border border-border-color bg-very-dark-gray px-2'
    >
      <Clock3
        size={11}
        className='shrink-0 text-[#000000] dark:text-white'
      />

      <time className='text-[9px] font-semibold tabular-nums tracking-tight text-[#000000] dark:text-white sm:text-[10px]'>
        {time}
      </time>
    </div>
  );
};

/* BOTÃO DO MENU */
const ToogleMenuButton = ({
  toggleMenu,
  isMenuOpen,
}: {
  toggleMenu: () => void;
  isMenuOpen: boolean;
}) => {
  return (
    <button
      onClick={toggleMenu}
      className='bg-almost-black hover:bg-dark-gray-4 border-dark-gray-4 relative z-2000 flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full transition-all duration-500 lg:hidden'
      aria-label={isMenuOpen ? 'Fechar menu' : 'Abrir menu'}
      aria-expanded={isMenuOpen}
      aria-controls='mobile-menu'
    >
      {isMenuOpen ? (
  <X
    size={24}
    className='text-[#000000] dark:text-white'
  />
) : (
  <Equal
    size={24}
    className='text-[#000000] dark:text-white'
  />
)}
    </button>
  );
};
