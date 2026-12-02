
'use client';

import { motion } from 'motion/react';
import Image from 'next/image';
import Link from 'next/link';
import React from 'react';

import { SHOW_CASE_PROJECTS } from '@/config/site-config';
import SectionHeading from './section-heading';
import { ICONS } from './icons';

export default function ShowCaseProjects({
  isMore = false,
  showData = SHOW_CASE_PROJECTS.length,
}: {
  isMore?: boolean;
  showData?: number;
}) {
  return (
    <section
      id='projetos'
      aria-labelledby='showcase-heading'
      className='relative flex h-min w-full scroll-mt-28 flex-none flex-col flex-nowrap items-start justify-start gap-7.5 overflow-visible'
    >
      <div className='relative h-auto w-full flex-none'>
        <SectionHeading
          title='Projetos em destaque'
          description='Conheça alguns dos projetos e soluções que desenvolvi.'
          icon={
            <ICONS.fly
              width={30}
              height={30}
            />
          }
        />
      </div>

      <div className='relative flex h-min w-full flex-none flex-wrap items-start justify-start gap-2.5 overflow-visible p-0'>
        {SHOW_CASE_PROJECTS?.slice(0, showData).map((item, index) => (
          <motion.div
            key={item.id}
            initial={{
              opacity: 0,
              y: 25,
              scale: 0.98,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
              scale: 1,
            }}
            whileHover={{
              y: -7,
              scale: 1.012,
            }}
            whileTap={{
              scale: 0.985,
            }}
            transition={{
              opacity: {
                duration: 0.5,
                delay: index * 0.1,
              },
              y: {
                type: 'spring',
                stiffness: 240,
                damping: 20,
              },
              scale: {
                type: 'spring',
                stiffness: 280,
                damping: 22,
              },
            }}
            viewport={{
              once: true,
              amount: 0.2,
            }}
            className='relative h-auto w-full flex-none'
          >
            <div className='project-showcase-card group bg-very-dark-gray border-dark-gray-3 relative flex h-min w-full flex-col flex-nowrap items-center justify-start gap-5 overflow-hidden rounded-xl border p-4 transition-all duration-300 hover:border-dark-gray-4 hover:shadow-[0_16px_35px_rgba(0,0,0,0.20)] lg:flex-row lg:p-[8px_24px_8px_8px]'>

              {/* IMAGEM DO PROJETO */}
              <div className='ring-border-color/30 relative h-44 min-h-44 w-full overflow-hidden rounded-xl ring-1 sm:h-52 lg:h-full lg:min-h-45 lg:flex-1'>
                <figure className='relative inset-0 h-full w-full rounded-xl lg:absolute'>
                  <Image
                    src={item.image}
                    className='block h-full w-full rounded-[inherit] object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105'
                    height={180}
                    width={180}
                    alt={item.title}
                  />
                </figure>
              </div>

              {/* INFORMAÇÕES DO PROJETO */}
              <div className='relative flex h-min min-w-0 w-full flex-1 flex-col flex-nowrap items-start justify-start gap-5 overflow-visible p-0 lg:w-0'>
                <div className='relative flex h-min w-full flex-1 flex-col flex-nowrap items-start justify-start gap-4 overflow-visible p-0'>

                  {/* TÍTULO E LINK */}
<div className='relative grid h-min w-full min-w-0 grid-cols-1 items-start gap-3 lg:grid-cols-[minmax(0,1fr)_auto]'>

  {/* TÍTULO */}
  <div className='relative min-w-0 w-full'>
    <h3 className='text-[22px] leading-[1.2em] font-bold text-[#000000] dark:text-[#ffffff]'>
  {item.title}
</h3>
  </div>

  {/* LINK DO PROJETO */}
  <div className='relative min-w-0 w-full lg:w-auto lg:max-w-[270px]'>

    <Link
      href={
        /^https?:\/\//i.test(item.link)
          ? item.link
          : `https://${item.link}`
      }
      target='_blank'
      rel='noopener noreferrer'
      aria-label={`Acessar o site do projeto ${item.title}`}
      title={item.link}
      className='project-showcase-link group relative flex h-min w-fit max-w-full min-w-0 cursor-pointer flex-nowrap items-center justify-center gap-1.5 overflow-hidden rounded-lg border border-[#171717] bg-[#171717] p-3 text-[#ffffff] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#303030] hover:bg-[#303030] hover:shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171717] dark:border-[#303030] dark:bg-[#171717] dark:hover:border-[#505050] dark:hover:bg-[#292929]'
    >

      <span className='relative size-5 flex-none text-white opacity-85 transition-opacity duration-300 group-hover:opacity-100'>
        <svg
          className='block size-5'
          viewBox='0 0 24 24'
          fill='none'
          xmlns='http://www.w3.org/2000/svg'
        >
          <path
            className='stroke-current'
            strokeLinecap='round'
            strokeLinejoin='round'
            strokeWidth='2'
            d='M10 8H7a4 4 0 0 0-4 4v0a4 4 0 0 0 4 4h3m4-8h3a4 4 0 0 1 4 4v0a4 4 0 0 1-4 4h-3m-5-4h6'
          />
        </svg>
      </span>

      <span className='block min-w-0 truncate whitespace-nowrap text-xs leading-none font-semibold text-white sm:text-sm'>
        {item.link.replace(/^https?:\/\//i, '').replace(/\/$/, '')}
      </span>

    </Link>
  </div>
</div>

                  {/* CATEGORIA E INFORMAÇÕES */}
                  <div className='border-dark-gray-3 relative flex h-min w-full flex-none flex-wrap items-center justify-start gap-x-2 gap-y-1 overflow-visible border-y px-0 py-3'>
                    <div className='project-showcase-type relative flex h-auto w-max max-w-full flex-none shrink-0 items-center rounded-full border border-[#171717] bg-[#171717] px-3 py-1.5'>
                      <p className='whitespace-nowrap text-[13px] leading-none font-semibold text-[#ffffff]'>
                        {item.type}
                      </p>
                    </div>

                    <div className='bg-medium-gray relative aspect-square size-1.25 flex-none rounded-full'></div>

                    <div className='relative flex h-auto w-auto flex-none shrink-0 flex-col'>
                      <p className='text-light-gray-2 text-[15px] font-medium'>
                        {item.pages} páginas
                      </p>
                    </div>

                    <div className='bg-medium-gray relative aspect-square size-1.25 flex-none rounded-full'></div>

                    <div className='relative flex h-auto w-auto flex-none shrink-0 flex-col'>
                      <p className='text-light-gray-2 text-[15px] font-medium'>
                        Tema {item.theme}
                      </p>
                    </div>
                  </div>
                </div>

                {/* DESCRIÇÃO */}
                <div className='relative flex h-auto w-full flex-none flex-col justify-start wrap-break-word whitespace-pre-wrap'>
                  <p className='text-light-gray-2 text-[15px] font-medium'>
                    {item.description}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* VER TODOS OS PROJETOS */}
      {isMore && (
        <div className='relative block h-auto w-full flex-1'>
          <Link
            href='/services'
            className='portfolio-action-button group relative flex h-min w-full cursor-pointer flex-nowrap items-center justify-center gap-1.5 rounded-[14px] border p-[14px_18px] transition-all duration-300'
          >
            <div className='relative flex h-auto min-w-0 max-w-full flex-none shrink-0 justify-start text-center opacity-70 transition-all duration-500 group-hover:opacity-100'>
              <p className='font-IBM_Plex_Mono text-very-light-gray text-[15px] font-medium uppercase'>
                Ver todos os projetos
              </p>
            </div>

            <span className='relative aspect-square h-auto w-5 flex-none overflow-hidden opacity-70 transition-all duration-500 group-hover:opacity-100'>
              <ICONS.rightArrow
                height={10}
                width={10}
                className='block h-full w-full -rotate-45 rounded-[inherit] object-cover object-center'
              />
            </span>
          </Link>
        </div>
      )}
    </section>
  );
}
