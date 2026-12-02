
'use client';

import { ArrowUp, X } from 'lucide-react';
import { motion } from 'motion/react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { cn } from '@/lib/utils';
import { MAIN_MENU, SITE_CONFIG, SOCIAL_LINKS } from '@/config/site-config';
import Tooltip from './ui/tooltip';

interface LeftSidebarProps {
  isMenuOpen?: boolean;
  onClose?: () => void;
}

const whiteIconStyle = {
  color: '#ffffff',
  filter: 'brightness(0) invert(1)',
  opacity: 1,
};

const controlClass =
  'sidebar-reflect relative isolate flex items-center justify-center rounded-xl border border-white/15 bg-[#080808] text-white shadow-[0_4px_14px_rgba(0,0,0,0.20)] transition-all duration-300 hover:border-white/35 hover:bg-[#191919] hover:shadow-[0_10px_24px_rgba(0,0,0,0.35)]';

export default function LeftSidebar({
  isMenuOpen = false,
  onClose,
}: LeftSidebarProps) {
  return (
    <motion.div
      initial={isMenuOpen ? { x: '-100%' } : false}
      animate={{ x: 0 }}
      exit={{ x: '-100%' }}
      transition={{
        duration: 0.35,
        type: 'spring',
        stiffness: 240,
        damping: 28,
      }}
      onClick={(event) => event.stopPropagation()}
      className={cn(
        'border-border-color z-40 flex-none border-r',
        isMenuOpen
          ? 'fixed inset-y-0 left-0 flex h-dvh w-[min(82vw,260px)] max-w-[260px] border-r border-white/10 bg-[#090909]/65 shadow-[10px_0_50px_rgba(0,0,0,0.45),inset_-1px_0_0_rgba(255,255,255,0.04)] backdrop-blur-2xl backdrop-saturate-150'
          : 'hidden h-screen w-[13%] max-w-[13%] !bg-white dark:!bg-[#080808] lg:sticky lg:top-0 lg:flex'
      )}
    >
      {isMenuOpen ? (
        <div className='relative z-10 flex h-full w-full flex-col p-4'>
          {/* FOTO E BOTÃO FECHAR */}
          <div className='flex w-full items-center justify-between'>
            <Logo />

            <motion.button
              type='button'
              onClick={(event) => {
                event.stopPropagation();
                onClose?.();
              }}
              whileHover={{ y: -3, scale: 1.05 }}
              whileTap={{ scale: 0.94 }}
              aria-label='Fechar menu'
              className={`h-11 w-11 ${controlClass}`}
            >
              <span className='sidebar-reflection' aria-hidden='true' />
              <span className='relative z-10'><X size={23} color='#ffffff' /></span>
            </motion.button>
          </div>

          {/* NAVEGAÇÃO */}
          <div className='mt-10 flex w-full items-start'>
            <NavigationListsItem />
          </div>

          {/* REDES SOCIAIS MOBILE */}
          <div className='flex flex-1 items-center justify-center'>
            <MobileSocialLinks />
          </div>

          {/* SETA INFERIOR */}
          <div className='flex w-full items-center justify-center pb-2'>
            <BackToTop mobile />
          </div>
        </div>
      ) : (
        <div className='relative flex h-full w-full flex-none flex-col items-end justify-between bg-white p-[20px_22px_40px_0px] dark:bg-[#080808] lg:p-[20px_30px_40px_0px]'>
          <Logo />
          <NavigationListsItem />
          <BackToTop />
        </div>
      )}
    </motion.div>
  );
}

// FOTO DE PERFIL
const Logo = () => {
  return (
    <Link
      href='/'
      aria-label='Ir para a página inicial'
      className='border-border-color relative flex aspect-square h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-full border p-0.5 transition-all duration-300 hover:scale-95'
    >
      <div className='absolute inset-0 overflow-hidden rounded-full'>
        <Image
          src={SITE_CONFIG.profile.avatar}
          alt={`Foto de ${SITE_CONFIG.profile.name}`}
          width={50}
          height={50}
          quality={100}
          className='h-full w-full rounded-full object-cover object-center'
        />
      </div>
    </Link>
  );
};

// MENU DE NAVEGAÇÃO
const NavigationListsItem = () => {
  const pathname = usePathname();

  return (
    <motion.ul
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className='relative z-10 flex h-min w-min flex-col items-start justify-start gap-4 p-0'
    >
      {MAIN_MENU.map((page, index) => {
        const isActive = pathname === page.href;

        return (
          <motion.li
            key={page.title}
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            whileHover={{ y: -4, scale: 1.06 }}
            whileTap={{ scale: 0.94 }}
            transition={{
              duration: 0.35,
              delay: index * 0.08,
              type: 'spring',
              stiffness: 280,
              damping: 20,
            }}
            className='group'
          >
            <Link
              href={page.href}
              aria-label={page.title}
              className={cn(
                controlClass,
                'group relative p-3.5',
                isActive &&
                  'border-white/35 bg-[#191919] shadow-[0_0_18px_rgba(255,255,255,0.09)]'
              )}
            >
              <span className='sidebar-reflection' aria-hidden='true' />
              <span
                className='relative z-10 flex items-center justify-center'
                style={whiteIconStyle}
              >
                {page.icon}
              </span>

              <Tooltip content={page.title} position='right' />
            </Link>
          </motion.li>
        );
      })}
    </motion.ul>
  );
};

// REDES SOCIAIS MOBILE
const MobileSocialLinks = () => {
  return (
    <ul className='flex w-full items-center justify-center gap-3'>
      {SOCIAL_LINKS.map((item, index) => (
        <motion.li
          key={item.label}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          whileHover={{ y: -5, scale: 1.08 }}
          whileTap={{ scale: 0.93 }}
          transition={{
            duration: 0.3,
            delay: index * 0.08,
            type: 'spring',
            stiffness: 280,
            damping: 20,
          }}
        >
          <Link
            href={item.link}
            target='_blank'
            rel='noopener noreferrer'
            aria-label={`Acessar ${item.label}`}
            className={`h-11 w-11 ${controlClass}`}
          >
            <span className='sidebar-reflection' aria-hidden='true' />
            <span className='relative z-10' style={whiteIconStyle}>{item.icon}</span>
          </Link>
        </motion.li>
      ))}
    </ul>
  );
};

// SETA PARA O TOPO
const BackToTop = ({ mobile = false }: { mobile?: boolean }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4, scale: 1.06 }}
      whileTap={{ scale: 0.94 }}
      transition={{
        duration: 0.3,
        type: 'spring',
        stiffness: 280,
        damping: 20,
      }}
      className={cn(
        'group relative flex items-center',
        mobile ? 'w-full justify-center' : 'w-full max-w-max justify-end'
      )}
    >
      <Link
        href='#top'
        aria-label='Voltar ao topo'
        className={`p-3.5 ${controlClass}`}
      >
        <span className='sidebar-reflection' aria-hidden='true' />
        <span className='relative z-10' style={whiteIconStyle}>
          <ArrowUp size={24} />
        </span>
      </Link>

      <Tooltip content='Voltar ao topo' position='top' />
    </motion.div>
  );
};
