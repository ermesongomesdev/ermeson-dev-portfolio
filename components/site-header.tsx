'use client';

import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';

import { useCloseOnResize } from '@/hooks/use-close-on-resize';

import MobileNav from './mobile-nav';
import DesktopNav from './desktop-nav';
import LeftSidebar from './left-sidebar';
import { AnimatePresence, motion } from 'motion/react';
import SearchDialog from './search-dialog';

export default function SiteHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen((prev) => !prev);
  };

  // Fecha o menu sem alternar novamente seu estado
  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  useCloseOnResize(closeMenu, 1024);

  useEffect(() => {
    const handleSearchShortcut = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setIsSearchOpen(true);
      }
    };

    window.addEventListener('keydown', handleSearchShortcut);
    return () => window.removeEventListener('keydown', handleSearchShortcut);
  }, []);

  useEffect(() => {
    document.body.classList.toggle('overflow-hidden', isMenuOpen || isSearchOpen);

    return () => {
      document.body.classList.remove('overflow-hidden');
    };
  }, [isMenuOpen, isSearchOpen]);

  return (
    <>
      <nav className='border-border-color bg-darkest-gray fixed top-0 left-0 z-20 w-full border-b px-4 py-3 shadow-[0_10px_40px_var(--darkest-gray)] lg:static lg:border-0 lg:bg-transparent lg:px-6 lg:py-6 lg:shadow-none'>
        <MobileNav
          isMenuOpen={isMenuOpen}
          toggleMenu={toggleMenu}
          onOpenSearch={() => setIsSearchOpen(true)}
        />

        <DesktopNav onOpenSearch={() => setIsSearchOpen(true)} />
      </nav>

      <SearchDialog isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />

      <AnimatePresence>
  {isMenuOpen && (
    <LeftMobileSidebar
      key="mobile-sidebar"
      closeMenu={closeMenu}
      isMenuOpen={isMenuOpen}
    />
  )}
</AnimatePresence>
    </>
  );
}

const LeftMobileSidebar = ({
  closeMenu,
  isMenuOpen,
}: {
  closeMenu: () => void;
  isMenuOpen: boolean;
}) => {
  return createPortal(
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    transition={{ duration: 0.3 }}
    className='fixed inset-0 z-30 bg-black/25 backdrop-blur-[4px]'
    onClick={closeMenu}
    role='presentation'
  >
    <LeftSidebar
      isMenuOpen={isMenuOpen}
      onClose={closeMenu}
    />
  </motion.div>,
  document.body
);
};
