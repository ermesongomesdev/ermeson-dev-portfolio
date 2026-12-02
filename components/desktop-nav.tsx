import React from 'react';

import AvailableForWorkBtn from './available-for-work-btn';
import LocalTime from './local-time';
import { SearchTrigger } from './search-dialog';

export default function DesktopNav({ onOpenSearch }: { onOpenSearch: () => void }) {
  return (
    <div className='hidden w-full items-center justify-between lg:flex'>
      <AvailableForWorkBtn />
      <div className='flex items-center gap-4'>
        <SearchTrigger onClick={onOpenSearch} variant='desktop' />
        <LocalTime />
      </div>
    </div>
  );
}
