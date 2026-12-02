
import React from 'react';

interface TooltipProps {
  content: string;
  position?: 'top' | 'bottom' | 'left' | 'right';
}

export default function Tooltip({
  content,
  position = 'right',
}: TooltipProps) {
  return (
    <div
      className={`
        pointer-events-none invisible absolute z-50
        flex items-center whitespace-nowrap
        rounded-lg border border-white/15
        bg-[#080808] px-3 py-1.5
        text-xs font-semibold text-white
        opacity-0 scale-95
        shadow-[0_8px_24px_rgba(0,0,0,0.4)]
        transition-all duration-250 ease-out
        group-hover:visible group-hover:opacity-100 group-hover:scale-100
        group-focus-visible:visible group-focus-visible:opacity-100 group-focus-visible:scale-100

        ${
          position === 'top'
            ? '-top-12 left-1/2 mb-2 -translate-x-1/2 translate-y-2 group-hover:translate-y-0'
            : position === 'bottom'
              ? 'top-full left-1/2 mt-2 -translate-x-1/2 -translate-y-2 group-hover:translate-y-0'
              : position === 'left'
                ? 'top-1/2 right-full mr-2 -translate-y-1/2 translate-x-2 group-hover:translate-x-0'
                : 'top-1/2 left-full ml-6 -translate-y-1/2 -translate-x-2 group-hover:translate-x-0'
        }
      `}
      data-title='tooltip'
      role='tooltip'
    >
      {content}

      {/* SETA DO TOOLTIP */}
      <span
        className={`
          absolute -z-10 h-3 w-3 rotate-45
          border-white/15 bg-[#080808]

          ${
            position === 'bottom'
              ? 'bottom-[75%] left-1/2 -translate-x-1/2 border-t border-l'
              : position === 'top'
                ? 'top-[65%] left-1/2 -translate-x-1/2 border-r border-b'
                : position === 'right'
                  ? 'top-1/2 right-full -left-1.5 -translate-y-1/2 border-b border-l'
                  : 'top-1/2 left-[90%] -translate-y-1/2 border-t border-r'
          }
        `}
      />
    </div>
  );
}
