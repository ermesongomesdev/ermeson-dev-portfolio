
'use client';

import { SOCIAL_LINKS } from '@/config/site-config';
import { motion } from 'motion/react';
import Link from 'next/link';
import Tooltip from './ui/tooltip';

const socialIconStyle = {
  color: '#ffffff',
  filter: 'brightness(0) invert(1)',
  opacity: 1,
};

export default function RightSidebar() {
  return (
    <div className='relative flex h-full w-full flex-col items-start justify-center gap-2 overflow-visible bg-white p-0 dark:bg-[#080808]'>
      <div className='relative flex h-full w-full flex-1 flex-col items-start justify-center overflow-visible border-l border-[#e5e5e5] bg-white p-[20px_0px_40px_30px] dark:border-[#262626] dark:bg-[#080808]'>
        <motion.ul
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className='flex flex-col items-center gap-5 overflow-visible'
        >
          {SOCIAL_LINKS.map((item, index) => (
            <motion.li
              key={item.label}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              whileHover={{
                y: -5,
                scale: 1.07,
              }}
              whileTap={{
                scale: 0.94,
              }}
              transition={{
                duration: 0.35,
                delay: index * 0.12,
                type: 'spring',
                stiffness: 280,
                damping: 20,
              }}
              className='group relative flex items-center'
            >
              <Link
                href={item.link}
                target='_blank'
                rel='noopener noreferrer'
                aria-label={`Acessar perfil no ${item.label}`}
                className='right-sidebar-social sidebar-reflect group relative isolate flex h-12 w-12 items-center justify-center rounded-xl border border-white/15 bg-[#080808] p-3 text-white shadow-[0_4px_14px_rgba(0,0,0,0.25)] transition-all duration-300 hover:border-white/35 hover:bg-[#191919] hover:shadow-[0_12px_26px_rgba(0,0,0,0.35)]'
              >
                <span className='sidebar-reflection' aria-hidden='true' />
                <span
                  className='relative z-10 flex items-center justify-center'
                  style={socialIconStyle}
                >
                  {item.icon}
                </span>

                <Tooltip
                  content={item.label}
                  position='left'
                />
              </Link>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </div>
  );
}
