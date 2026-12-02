
import type { ComponentPropsWithRef } from 'react';
import React from 'react';
import { cn } from '@/lib/utils';
import LeftSidebarInternal from '../left-sidebar';
import RightSidebarInternal from '../right-sidebar';
import SiteFooter from '../site-footer';
import SiteHeader from '../site-header';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className='relative flex min-h-screen w-full min-w-0 items-start gap-0 px-4 sm:px-5 lg:gap-0 lg:px-0'>
      <LeftSidebar />
      <MainContent>{children}</MainContent>
      <RightSidebar />
    </div>
  );
}

export const LeftSidebar = () => {
  return (
    <>
      <LeftSidebarInternal />
    </>
  );
};

export const MainContent = ({ children, className, ...props }: ComponentPropsWithRef<'div'>) => {
  return (
    <div className='flex min-w-0 flex-1 flex-col'>
      <SiteHeader />
      <main
        className={cn(
          'relative mx-auto flex h-min w-full min-w-0 flex-col flex-wrap items-center justify-start gap-(--gap) overflow-x-clip px-0 pt-26 pb-14 [--gap:3.5rem] sm:gap-16 sm:pt-20 sm:pb-16 sm:px-0 lg:w-full lg:max-w-187.5 lg:flex-1 lg:flex-nowrap lg:gap[100px] lg:px-0 lg:py-20',
          className
        )}
        {...props}
      >
        {children}
      </main>
      <SiteFooter />
    </div>
  );
};

export const RightSidebar = ({ className, ...props }: ComponentPropsWithRef<'aside'>) => {
  return (
    <aside
      className={cn(
        'sticky top-0 z-10 hidden h-screen w-[13%] max-w-[13%] flex-none lg:block',
        className
      )}
      {...props}
    >
      <RightSidebarInternal />
    </aside>
  );
};
