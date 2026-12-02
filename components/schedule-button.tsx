
'use client';

import { getCalApi } from '@calcom/embed-react';
import { useEffect } from 'react';

import { ICONS } from './icons';
import { SITE_CONFIG } from '@/config/site-config';
import buttonEffects from './portfolio-button-effects.module.css';

interface ScheduleButtonProps {
  label: string;
  className?: string;
}

export default function ScheduleButton({
  label,
  className,
}: ScheduleButtonProps) {
  const { calUsername, namespace, defaultLayout } = SITE_CONFIG.booking;

  useEffect(() => {
    let isActive = true;

    const initializeCal = async () => {
      try {
        const cal = await getCalApi({ namespace });

        if (!isActive) return;

        cal('ui', {
          hideEventTypeDetails: false,
          layout: defaultLayout,
        });
      } catch (error) {
        console.error(
          'Não foi possível inicializar o agendamento do Cal.com:',
          error
        );
      }
    };

    void initializeCal();

    return () => {
      isActive = false;
    };
  }, [namespace, defaultLayout]);

  const defaultClassName =
    'portfolio-reflect-button bg-almost-black hover:bg-dark-gray-4 border-dark-gray-4 group relative isolate flex w-full cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-[10px] border p-[14px_18px] transition-all duration-300';

  return (
    <button
      type='button'
      data-cal-namespace={namespace}
      data-cal-link={`${calUsername}/${namespace}`}
      data-cal-config={JSON.stringify({ layout: defaultLayout })}
      aria-label={label}
      aria-haspopup='dialog'
      className={`${className ?? defaultClassName} ${buttonEffects.reflectiveButton}`}
    >
      <div className='flex items-center justify-center gap-2'>
        <div className='relative aspect-square h-5 w-5 overflow-hidden opacity-70 transition-all duration-500 group-hover:opacity-100'>
          <ICONS.calendar size={20} />
        </div>

        <div className='h-auto w-auto flex-none shrink-0 flex-col justify-start whitespace-pre opacity-70 group-hover:opacity-100'>
          <p className='text-very-light-gray font-IBM_Plex_Mono text-[15px] leading-[100%] font-medium uppercase'>
            {label}
          </p>
        </div>
      </div>
    </button>
  );
}
