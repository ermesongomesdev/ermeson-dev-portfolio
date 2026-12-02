
'use client';

import { motion } from 'motion/react';

import { ICONS } from './icons';
import SectionHeading from './section-heading';
import { TESTINOMIALS } from '@/config/site-config';

export default function Testimonials() {
  return (
    <section
      aria-label='Depoimentos de clientes'
      className='relative flex h-min w-full flex-none flex-col flex-nowrap items-start justify-start gap-11 sm:gap-7.5 overflow-visible'
    >
      <div className='relative h-auto w-full flex-none'>
        <SectionHeading
          title='O que dizem sobre meu trabalho'
          description='Depoimentos de pessoas que compartilharam experiências de trabalho comigo.'
          icon={
            <ICONS.starlig
              width={30}
              height={30}
            />
          }
        />
      </div>

      <div className='relative grid h-min w-full flex-none grid-cols-1 justify-center gap-2.5 overflow-visible p-0 lg:grid-cols-[repeat(2,minmax(50px,1fr))] lg:grid-rows-[repeat(2,min-content)]'>
        {TESTINOMIALS?.map((testimonial, index) => (
          <motion.div
            key={testimonial.id}
            initial={{
              opacity: 0,
              y: 28,
              scale: 0.97,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
              scale: 1,
            }}
            whileHover={{
              y: -7,
              scale: 1.015,
            }}
            whileTap={{
              scale: 0.985,
            }}
            transition={{
              opacity: {
                duration: 0.5,
                delay: index * 0.12,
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
            className='relative h-auto w-full justify-self-start'
          >
            <div className='testimonial-card bg-very-dark-gray border-dark-gray-3 relative flex h-min flex-col flex-nowrap items-start justify-start gap-5 overflow-hidden rounded-2xl border p-5'>

              {/* CABEÇALHO DO CARD: nome e localização, sem foto ou rede social */}
              <div className='relative flex h-min w-full flex-none flex-col items-start justify-center gap-1 overflow-visible p-0'>
                <p className='wrap-break-word text-base font-bold text-light-gray-4 sm:text-[18px]'>
                  {testimonial.name}
                </p>

                <div className='relative flex h-min w-full flex-nowrap items-center justify-start gap-1 overflow-visible p-0'>
                  <ICONS.location fill='var(--light-gray-2)' />
                  <p className='wrap-break-word text-[12px] font-medium text-light-gray-2'>
                    {testimonial.location}
                  </p>
                </div>
              </div>

              {/* DEPOIMENTO */}
              <div className='relative flex h-auto w-full flex-none shrink-0 justify-start whitespace-pre-wrap'>
                <blockquote className='text-light-gray-2 text-[15px] leading-relaxed font-medium whitespace-pre-wrap'>
                  {testimonial.description}
                </blockquote>
              </div>

            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
