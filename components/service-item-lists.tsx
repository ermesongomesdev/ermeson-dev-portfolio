'use client';

import { motion, useReducedMotion } from 'motion/react';
import Link from 'next/link';
import { SERVICES } from '@/config/site-config';
import { ADDITIONAL_SERVICES } from '@/config/services-additions';
import { ICONS } from './icons';

const ALL_SERVICES = [...SERVICES, ...ADDITIONAL_SERVICES];

export default function ServiceItemLists() {
  const reduceMotion = useReducedMotion();

  return (
    <div className='w-full'>
      <motion.ul
        aria-label='Lista de serviços'
        initial={reduceMotion ? false : { opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
        viewport={{ once: true, amount: 0.15 }}
        className='relative grid h-min w-full auto-rows-min grid-cols-1 justify-center gap-3 overflow-visible p-0 lg:grid-cols-2'
      >
        {ALL_SERVICES.map((service, index) => {
          const Icon = service.icon;

          return (
            <motion.li
              key={service.id}
              initial={reduceMotion ? false : { opacity: 0, y: 24, scale: 0.985 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              whileHover={
                reduceMotion
                  ? undefined
                  : {
                      y: -6,
                      scale: 1.012,
                      transition: {
                        type: 'spring',
                        stiffness: 320,
                        damping: 24,
                      },
                    }
              }
              whileTap={reduceMotion ? undefined : { scale: 0.985 }}
              transition={{ duration: 0.55, delay: index * 0.1, ease: 'easeOut' }}
              viewport={{ once: true, amount: 0.2 }}
              className='w-full'
            >
              <Link
                href='/services'
                aria-label={`Saiba mais sobre ${service.title}`}
                className='group relative isolate flex min-h-[154px] w-full cursor-pointer flex-col items-start justify-start gap-3.5 overflow-hidden rounded-2xl border border-dark-gray-3 bg-very-dark-gray p-5 shadow-[0_8px_24px_rgba(31,41,55,0.055)] transition-[border-color,box-shadow,background-color] duration-500 hover:border-slate-400/50 hover:shadow-[0_18px_38px_rgba(31,41,55,0.13)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-500/50 focus-visible:ring-offset-2 focus-visible:ring-offset-darkest-gray dark:hover:border-white/20 dark:hover:shadow-[0_18px_40px_rgba(0,0,0,0.42)] sm:p-6'
              >
                {/* Reflexo automático no mobile: como não existe hover em telas touch,
                    o brilho atravessa o card uma vez quando ele entra na tela. */}
                <motion.span
                  aria-hidden='true'
                  initial={reduceMotion ? false : { x: '-155%', opacity: 0 }}
                  whileInView={
                    reduceMotion
                      ? undefined
                      : { x: '470%', opacity: [0, 0.78, 0] }
                  }
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.9,
                    delay: 0.12 + index * 0.1,
                    ease: [0.22, 0.8, 0.2, 1],
                  }}
                  className='pointer-events-none absolute inset-y-0 -left-1/2 z-0 hidden w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-black/35 to-transparent mix-blend-multiply dark:via-white/45 dark:mix-blend-screen md:hidden'
                />

                {/* No desktop, o reflexo repete ao passar o mouse. */}
                <span
                  aria-hidden='true'
                  className='pointer-events-none absolute inset-y-0 -left-1/2 z-0 hidden w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-black/35 to-transparent opacity-0 mix-blend-multiply transition-all duration-650 group-hover:left-[120%] group-hover:opacity-100 group-active:left-[120%] group-active:opacity-100 dark:via-white/45 dark:mix-blend-screen md:block'
                />
                <span
                  aria-hidden='true'
                  className='pointer-events-none absolute -top-20 -right-16 z-0 size-48 rounded-full bg-black/10 opacity-0 blur-3xl transition-opacity duration-700 group-hover:opacity-100 dark:bg-white/10'
                />

                {/* Cabeçalho do card */}
                <div className='relative z-10 flex h-min w-full flex-nowrap items-center justify-start gap-2.5'>
                  <div className='grid size-12 shrink-0 place-items-center rounded-xl border border-border-color bg-dark-gray-3/80 transition-all duration-500 ease-out group-hover:rotate-[-4deg] group-hover:scale-110 group-hover:border-slate-400/50 group-hover:shadow-lg group-hover:shadow-slate-500/10'>
                    <Icon
                      width={28}
                      height={28}
                      className='block size-7 text-very-light-gray'
                    />
                  </div>

                  <div className='flex min-w-0 flex-1 flex-col justify-start wrap-break-word whitespace-pre-wrap'>
                    <p className='text-[19px] leading-[1.2] font-bold text-very-light-gray sm:text-[20px]'>
                      {service.title}
                    </p>
                  </div>

                  <div className='grid size-8 shrink-0 translate-x-1 place-items-center rounded-full opacity-0 transition-all duration-500 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100'>
                    <ICONS.rightArrow
                      width={20}
                      height={20}
                      className='block size-5 text-very-light-gray transition-transform duration-500 group-hover:-rotate-45'
                    />
                  </div>
                </div>

                {/* Descrição */}
                <div className='relative z-10 flex h-auto w-full flex-col justify-start wrap-break-word whitespace-pre-wrap'>
                  <p className='text-light-gray-2 text-[15px] leading-relaxed font-medium'>
                    {service.description}
                  </p>
                </div>
              </Link>
            </motion.li>
          );
        })}
      </motion.ul>
    </div>
  );
}
