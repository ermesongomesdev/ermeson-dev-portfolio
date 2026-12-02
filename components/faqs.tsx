
'use client';

import { FAQs } from '@/config/site-config';
import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';

export default function FAQsSection() {
  const [openIndices, setOpenIndices] = useState<number[]>([]);

  const handleToggle = (index: number) => {
    setOpenIndices((prevIndices) =>
      prevIndices.includes(index)
        ? prevIndices.filter((i) => i !== index)
        : [...prevIndices, index]
    );
  };

  return (
    <div className='w-full'>
      <div className='grid w-full grid-cols-1 gap-5 lg:grid-cols-2'>
        {FAQs.map((faq, index) => {
          const isOpen = openIndices.includes(index);

          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 25, scale: 0.98 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              whileHover={{ y: -5, scale: 1.008 }}
              whileTap={{ scale: 0.99 }}
              transition={{
                duration: 0.35,
                delay: index * 0.07,
                type: 'spring',
                stiffness: 260,
                damping: 22,
              }}
              viewport={{
                once: true,
                amount: 0.15,
              }}
              className='flex w-full select-none'
            >
              <motion.div
                onClick={() => handleToggle(index)}
                role='button'
                tabIndex={0}
                aria-expanded={isOpen}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    handleToggle(index);
                  }
                }}
                className='contact-reflect-card contact-faq-card group relative w-full cursor-pointer overflow-hidden rounded-[14px] border border-white/10 bg-[#171719] p-4 text-white shadow-[0_5px_18px_rgba(0,0,0,0.18)] transition-all duration-300 sm:p-6 hover:border-white/30 hover:bg-[#222225] hover:shadow-[0_14px_32px_rgba(0,0,0,0.32)]'
              >
                {/* PERGUNTA */}
                <div className='flex items-center justify-between gap-3'>
                  <div className='flex min-w-0 flex-1 flex-col'>
                    <p
                      className='text-[16px] font-semibold leading-relaxed text-white transition-colors duration-300 sm:text-[17px]'
                    >
                      {faq.question}
                    </p>
                  </div>

                  {/* BOTÃO DE EXPANDIR */}
                  <motion.div
                    animate={{
                      rotate: isOpen ? 45 : 0,
                      scale: isOpen ? 1.05 : 1,
                    }}
                    transition={{
                      duration: 0.3,
                      type: 'spring',
                      stiffness: 250,
                    }}
                    className='flex shrink-0 items-center justify-center rounded-[10px] border border-white/10 bg-[#27272a] p-2 transition-colors duration-300 group-hover:border-white/20 group-hover:bg-[#333337]'
                  >
                    <svg
                      width='20'
                      height='20'
                      viewBox='0 0 24 24'
                      fill='none'
                      xmlns='http://www.w3.org/2000/svg'
                    >
                      <path
                        d='M12 5V19M5 12H19'
                        stroke='#ffffff'
                        strokeWidth='2'
                        strokeLinecap='round'
                        style={{
                          opacity: isOpen ? 1 : 0.75,
                        }}
                      />
                    </svg>
                  </motion.div>
                </div>

                {/* RESPOSTA ANIMADA */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{
                        opacity: 0,
                        height: 0,
                      }}
                      animate={{
                        opacity: 1,
                        height: 'auto',
                      }}
                      exit={{
                        opacity: 0,
                        height: 0,
                      }}
                      transition={{
                        duration: 0.35,
                        ease: 'easeInOut',
                      }}
                      className='overflow-hidden'
                    >
                      <div className='my-4 h-px w-full bg-white/10' />

                      <motion.p
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        transition={{ duration: 0.25 }}
                        className='text-[15px] leading-relaxed font-medium text-white/75 sm:text-[16px]'
                      >
                        {faq.answer}
                      </motion.p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
