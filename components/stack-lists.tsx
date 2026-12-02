'use client';

import { useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';

import { STACK_LISTS } from '@/config/technology-config';
import { ICONS } from './icons';

const INITIAL_ITEMS_PER_CATEGORY = 4;

export default function StackLists() {
  const reduceMotion = useReducedMotion();
  const [expandedCategories, setExpandedCategories] = useState<string[]>([]);

  const toggleCategory = (categoryId: string) => {
    setExpandedCategories((current) =>
      current.includes(categoryId)
        ? current.filter((id) => id !== categoryId)
        : [...current, categoryId],
    );
  };

  return (
    <div className='w-full space-y-8'>
      {STACK_LISTS.map((category, categoryIndex) => {
        const isExpanded = expandedCategories.includes(category.id);
        const visibleItems = isExpanded
          ? category.items
          : category.items.slice(0, INITIAL_ITEMS_PER_CATEGORY);
        const hiddenCount = Math.max(0, category.items.length - INITIAL_ITEMS_PER_CATEGORY);

        return (
          <motion.section
            key={category.id}
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.38, delay: categoryIndex * 0.04, ease: 'easeOut' }}
            viewport={{ once: true, amount: 0.08 }}
            aria-labelledby={`technology-${category.id}`}
            className='w-full'
          >
            <div className='mb-3 flex flex-wrap items-end justify-between gap-2'>
              <div className='min-w-0'>
                <h3
                  id={`technology-${category.id}`}
                  className='text-lg font-bold text-very-light-gray sm:text-xl'
                >
                  {category.title}
                </h3>
                <p className='mt-1 text-sm font-medium text-light-gray-2 sm:text-[15px]'>
                  {category.description}
                </p>
              </div>
              <span className='shrink-0 text-xs font-semibold tabular-nums text-light-gray-2'>
                {String(category.items.length).padStart(2, '0')} itens
              </span>
            </div>

            <ul
              id={`technology-items-${category.id}`}
              className='grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-4'
            >
              <AnimatePresence initial={false}>
                {visibleItems.map((item, index) => (
                  <motion.li
                    key={item.id}
                    layout={!reduceMotion}
                    initial={reduceMotion ? false : { opacity: 0, y: 14, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -8, scale: 0.97 }}
                    transition={{
                      duration: reduceMotion ? 0 : 0.28,
                      delay: reduceMotion || index < INITIAL_ITEMS_PER_CATEGORY
                        ? 0
                        : Math.min((index - INITIAL_ITEMS_PER_CATEGORY) * 0.035, 0.28),
                      ease: 'easeOut',
                    }}
                    className='min-w-0'
                  >
                    <a
                      href={item.link}
                      target='_blank'
                      rel='noopener noreferrer'
                      aria-label={`Conhecer ${item.title}`}
                      className='group relative isolate flex min-h-[70px] w-full min-w-0 items-center gap-2.5 overflow-hidden rounded-xl border border-dark-gray-3 bg-very-dark-gray p-2.5 transition-[transform,border-color,box-shadow,background-color] duration-300 hover:-translate-y-1 hover:border-slate-400/50 hover:shadow-[0_12px_26px_rgba(0,0,0,0.12)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-500/50 dark:hover:border-white/20 dark:hover:shadow-[0_12px_26px_rgba(0,0,0,0.35)] sm:gap-3 sm:p-3'
                    >
                      <span
                        aria-hidden='true'
                        className='pointer-events-none absolute inset-y-0 -left-1/2 z-0 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-black/20 to-transparent opacity-0 transition-[left,opacity] duration-500 group-hover:left-[125%] group-hover:opacity-100 dark:via-white/25'
                      />

                      <span className='relative z-10 grid size-10 shrink-0 place-items-center overflow-hidden rounded-lg border border-black/5 bg-white p-1.5 shadow-sm sm:size-11'>
                        <Image
                          src={item.logo}
                          alt=''
                          width={44}
                          height={44}
                          sizes='44px'
                          loading='lazy'
                          className='h-full w-full object-contain'
                        />
                      </span>

                      <span className='relative z-10 min-w-0 flex-1 break-words text-[13px] leading-snug font-semibold text-light-gray-4 sm:text-sm'>
                        {item.title}
                      </span>

                      <span className='relative z-10 hidden shrink-0 text-light-gray-2 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:text-light-gray-4 sm:block'>
                        <ICONS.rightArrow width={17} height={17} />
                      </span>
                    </a>
                  </motion.li>
                ))}
              </AnimatePresence>
            </ul>

            {hiddenCount > 0 && (
              <div className='mt-3 flex justify-center'>
                <button
                  type='button'
                  aria-expanded={isExpanded}
                  aria-controls={`technology-items-${category.id}`}
                  onClick={() => toggleCategory(category.id)}
                  className="portfolio-reflect-button group relative isolate inline-flex min-h-10 items-center justify-center gap-2 overflow-hidden rounded-lg border border-dark-gray-3 bg-very-dark-gray px-4 py-2 text-sm font-semibold text-light-gray-4 transition-[transform,border-color,background-color] duration-200 before:content-[''] before:pointer-events-none before:absolute before:inset-y-[-55%] before:left-[-58%] before:z-0 before:w-1/3 before:-skew-x-12 before:bg-gradient-to-r before:from-transparent before:via-white/45 before:to-transparent before:opacity-0 before:transition-[left,opacity] before:duration-700 hover:-translate-y-0.5 hover:border-slate-400/60 hover:bg-dark-gray-2 hover:before:left-[135%] hover:before:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-500/50 active:translate-y-0 active:before:left-[135%] active:before:opacity-100 [&>*]:relative [&>*]:z-10"
                >
                  <span>{isExpanded ? 'Ver menos' : 'Ver mais'}</span>
                  <span
                    aria-hidden='true'
                    className='text-base leading-none transition-transform duration-200 group-hover:translate-y-0.5'
                  >
                    {isExpanded ? '−' : '+'}
                  </span>
                </button>
              </div>
            )}
          </motion.section>
        );
      })}
    </div>
  );
}
