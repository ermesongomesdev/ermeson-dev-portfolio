
/* eslint-disable @typescript-eslint/no-explicit-any */

import { ICONS } from '@/components/icons';
import { FOLLOWERS_DATA } from '@/config/site-config';
import { itemVariants, listVariants } from '@/lib/animations/varients';
import { motion } from 'motion/react';
import Link from 'next/link';

export default function FollowerLists() {
  return (
    <motion.div
      initial='hidden'
      animate='visible'
      variants={listVariants as any}
      viewport={{ once: true }}
      className='flex flex-col gap-4'
    >
      <ul className='flex flex-col gap-4'>
        {FOLLOWERS_DATA.map((data, index) => {
          const Icon = data.icon;

          return (
            <motion.li
              key={index}
              variants={itemVariants as any}
              whileHover={{
                y: -5,
                scale: 1.012,
              }}
              whileTap={{
                scale: 0.985,
              }}
              transition={{
                type: 'spring',
                stiffness: 280,
                damping: 22,
              }}
              className='w-full'
            >
              <Link
                href={data.url}
                className='contact-reflect-card contact-social-card group flex w-full items-center gap-4 overflow-hidden rounded-xl border !border-white/10 !bg-[#171719] p-4 !text-white shadow-[0_4px_15px_rgba(0,0,0,0.18)] transition-all duration-200 hover:!border-white/25 hover:!bg-[#242427] hover:shadow-[0_12px_28px_rgba(0,0,0,0.32)]'
              >
                {/* ÍCONE */}
                <div className='flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border !border-white/10 !bg-[#242427] transition-transform duration-300 group-hover:scale-105'>
                  <Icon
                    width={30}
                    height={30}
                    className='object-contain'
                  />
                </div>

                {/* INFORMAÇÕES */}
                <div className='flex min-w-0 flex-col'>
                  {data.followers && (
                    <p className='text-lg font-semibold !text-white'>
                      {data.followers}
                    </p>
                  )}

                  <p className='text-sm font-medium capitalize !text-white/75 transition-colors duration-300 group-hover:!text-white'>
                    {data.platform}
                  </p>
                </div>

                {/* SETA */}
                <div className='ml-auto flex h-6 w-6 shrink-0 items-center justify-center opacity-60 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100'>
                  <ICONS.rightArrow
                    width={24}
                    height={24}
                    className='text-white! transition-transform duration-300 group-hover:-rotate-45'
                  />
                </div>
              </Link>
            </motion.li>
          );
        })}
      </ul>
    </motion.div>
  );
}
