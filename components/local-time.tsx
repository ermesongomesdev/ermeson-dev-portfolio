'use client';

import React, { useEffect, useState } from 'react';
import { Clock3 } from 'lucide-react';

type LocalTimeProps = {
  variant?: 'desktop' | 'mobile';
};

function getLocalTime() {
  const now = new Date();
  const format = (value: number) => String(value).padStart(2, '0');
  return `${format(now.getHours())}:${format(now.getMinutes())}:${format(now.getSeconds())}`;
}

export default function LocalTime({ variant = 'desktop' }: LocalTimeProps) {
  const [time, setTime] = useState('');

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setTime(getLocalTime());
    const intervalId = window.setInterval(() => setTime(getLocalTime()), 1000);
    return () => window.clearInterval(intervalId);
  }, []);

  const accessibleTime = time || 'Carregando horário';

  if (variant === 'mobile') {
    return (
      <div
        title='Horário local'
        aria-label={`Horário local: ${accessibleTime}`}
        className='border-border-color bg-dark-gray-2 dark:bg-dark-gray-1 dark:border-dark-gray-3 flex h-10 w-[70px] shrink-0 items-center justify-center gap-1 rounded-xl border px-1.5'
      >
        <Clock3 size={11} className='text-light-gray-3 shrink-0' aria-hidden='true' />
        <span className='text-light-gray-4 text-[10px] leading-none font-semibold tracking-[-0.035em] tabular-nums' aria-hidden='true'>
          {time || '--:--:--'}
        </span>
      </div>
    );
  }

  return (
    <div className='hidden items-center gap-3 sm:flex' aria-label={`Horário local: ${accessibleTime}`}>
      <p className='text-light-gray-2 font-medium'>Horário local</p>
      <div className='bg-dark-gray-2 border-dark-gray-3 dark:bg-dark-gray-1 dark:border-dark-gray-3 flex w-27.5 items-center justify-center rounded-xl border p-[14px_18px]'>
        <p className='text-light-gray-4 text-base leading-[1em] font-semibold tracking-[0.07em] tabular-nums' aria-hidden='true'>
          {time}
        </p>
      </div>
    </div>
  );
}
