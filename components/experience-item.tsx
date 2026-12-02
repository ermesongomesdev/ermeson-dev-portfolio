'use client';

import { motion, useReducedMotion } from 'motion/react';

import { EXPERIENCE_LISTS } from '@/config/site-config';

export default function ExperienceItem() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className='w-full'>
      <motion.ul className='relative flex h-min w-full flex-none flex-col flex-nowrap items-start justify-start gap-2.5 overflow-visible p-0'>
        {EXPERIENCE_LISTS?.map((exp, index) => {
          const Logo = exp.logo;

          return (
            <motion.li
              key={exp.id}
              initial={
                shouldReduceMotion
                  ? false
                  : { opacity: 0, y: 30, scale: 0.985 }
              }
              whileInView={
                shouldReduceMotion
                  ? undefined
                  : { opacity: 1, y: 0, scale: 1 }
              }
              whileHover={shouldReduceMotion ? undefined : 'cardHover'}
              variants={{
                cardHover: {
                  y: -7,
                  scale: 1.008,
                  boxShadow: '0 18px 42px rgba(0, 0, 0, 0.14)',
                  transition: { duration: 0.22, ease: 'easeOut' },
                },
              }}
              whileTap={shouldReduceMotion ? undefined : { scale: 0.995 }}
              transition={{
                duration: 0.65,
                delay: shouldReduceMotion ? 0 : index * 0.12,
                ease: [0.22, 1, 0.36, 1],
              }}
              viewport={{ once: true, amount: 0.18 }}
              className='bg-very-dark-gray border-dark-gray-3 group relative flex h-min w-full flex-col flex-nowrap justify-start gap-5 overflow-visible rounded-xl border p-4 transition-[border-color,box-shadow] duration-300 ease-out hover:border-black/20 hover:shadow-[0_18px_42px_rgba(0,0,0,0.12)] dark:hover:border-white/15 dark:hover:shadow-[0_18px_42px_rgba(0,0,0,0.35)]'
            >
              {/* Reflexo que atravessa o card quando ele recebe hover. */}
              {!shouldReduceMotion && (
                <motion.div
                  aria-hidden='true'
                  className='pointer-events-none absolute inset-0 z-0 overflow-hidden rounded-xl'
                >
                  <motion.div
                    initial={{ x: '-180%', opacity: 0 }}
                    variants={{
                      cardHover: {
                        x: '430%',
                        opacity: [0, 0.82, 0],
                        transition: { duration: 0.95, ease: 'easeInOut' },
                      },
                    }}
                    className='absolute inset-y-[-35%] left-[-45%] w-[34%] -skew-x-[18deg] bg-gradient-to-r from-transparent via-black/25 to-transparent shadow-[0_0_30px_rgba(0,0,0,0.16)] dark:via-white/75 dark:shadow-[0_0_30px_rgba(255,255,255,0.28)]'
                  />
                </motion.div>
              )}

              <div className='relative z-10 flex h-min w-full flex-none flex-wrap items-start justify-between gap-2 overflow-visible p-0'>
                <div className='relative flex h-min flex-1 items-center justify-start gap-2 overflow-visible p-0'>
                  <div className='bg-dark-gray-4 border-border-color relative float-none flex h-min w-min items-center justify-center gap-2.5 overflow-visible rounded-lg border p-2.5 transition-transform duration-300 ease-out group-hover:rotate-[-4deg] group-hover:scale-105 group-hover:shadow-md'>
                    <div className='relative aspect-square h-auto w-7.5 flex-none overflow-visible'>
                      <div className='absolute inset-0 block'>
                        <Logo
                          width={30}
                          height={30}
                          aria-label={`Logotipo de ${exp.company}`}
                          className='block h-full w-full rounded-[inherit] object-cover object-center'
                        />
                      </div>
                    </div>
                  </div>

                  <div className='relative float-none flex h-min min-w-0 flex-1 flex-wrap items-start justify-start gap-1.5 overflow-visible p-0'>
                    <div className='flex h-min min-w-0 max-w-full flex-col flex-nowrap items-start justify-start gap-0 overflow-hidden'>
                      <div className='relative flex h-auto min-w-0 max-w-full flex-col justify-start'>
                        <p className='wrap-break-word text-[18px] font-bold text-light-gray-4 sm:text-[20px]'>
                          {exp.company}
                        </p>
                      </div>

                      <div className='relative flex h-auto min-w-0 max-w-full flex-col justify-start'>
                        <a
                          href={exp.link}
                          className='block max-w-full break-all text-xs font-medium text-light-gray-2 transition-colors duration-200 hover:text-light-gray-4 sm:text-[15px]'
                          aria-label={`Acessar o site de ${exp.company}`}
                          target='_blank'
                          rel='noopener noreferrer'
                        >
                          {exp.link}
                        </a>
                      </div>
                    </div>

                    <div className='relative flex h-min w-max flex-none flex-nowrap items-center justify-start gap-2.5 overflow-visible rounded-3xl border border-black bg-black p-[4px_10px] transition-transform duration-300 ease-out group-hover:translate-x-1 dark:border-dark-gray-3 dark:bg-dark-gray-2'>
                      <div className='relative flex h-auto w-max flex-none flex-col justify-start'>
                        <p className='whitespace-nowrap text-xs font-medium text-white sm:text-[14px] dark:text-light-gray-2'>
                          {exp.label}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className='hidden h-min w-min flex-none flex-nowrap items-center gap-2.5 overflow-visible p-0 whitespace-pre sm:flex'>
                  <h3 className='text-light-gray-2 text-lg leading-[1.2em] font-bold transition-transform duration-300 ease-out group-hover:-translate-x-1'>
                    {exp.year}
                  </h3>
                </div>
              </div>

              <div className='border-dark-gray-3 bg-darkest-gray relative z-10 flex h-min w-full flex-none flex-col flex-nowrap justify-start gap-1 overflow-visible rounded-xl border p-4 transition-[transform,border-color,box-shadow] duration-300 ease-out group-hover:-translate-y-0.5 group-hover:border-black/10 group-hover:shadow-sm dark:group-hover:border-white/10'>
                <div className='relative flex w-full flex-none shrink-0 flex-col justify-start wrap-break-word whitespace-pre-wrap'>
                  <p className='text-light-gray-4 text-base font-bold'>
                    {exp.title}
                  </p>
                </div>

                <div className='relative flex w-full flex-none shrink-0 flex-col justify-start wrap-break-word whitespace-pre-wrap'>
                  <p className='text-light-gray-2 text-base text-[15px] font-medium'>
                    {exp.description}
                  </p>
                </div>
              </div>
            </motion.li>
          );
        })}
      </motion.ul>
    </div>
  );
}
