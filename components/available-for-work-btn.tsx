import React from 'react';

type AvailableForWorkBtnProps = {
  compact?: boolean;
};

const greenColor = '#6dd33d';

export default function AvailableForWorkBtn({ compact = false }: AvailableForWorkBtnProps) {
  return (
    <button
      type='button'
      className={
        compact
          ? 'bg-dark-gray-3 border-dark-gray-4 dark:border-border-color h-10 shrink-0 rounded-3xl border px-2.5'
          : 'bg-dark-gray-3 border-dark-gray-4 dark:border-border-color h-10 rounded-3xl border px-3 sm:h-11 sm:px-4'
      }
    >
      <div className={`flex items-center justify-center ${compact ? 'gap-1.5' : 'gap-3'}`}>
        <div
          className='relative flex h-2 w-2 shrink-0 items-center justify-center rounded-full'
          style={{ backgroundColor: greenColor }}
        >
          <div className='pointer-events-none absolute h-3 w-3 animate-ping rounded-full bg-green-400/30' />
        </div>

       <span className='shrink-0 text-xs text-[#000000] dark:text-white sm:text-sm'>
  Disponível<span className='hidden lg:inline'> para projetos</span>
</span>
      </div>
    </button>
  );
}
