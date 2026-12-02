'use client';

import { Monitor, Moon, Sun } from 'lucide-react';
import React, { useEffect, useState } from 'react';
import { useTheme } from './theme-provider';

type Theme = 'light' | 'system' | 'dark';

const themes: { value: Theme; label: string; icon: React.ReactNode }[] = [
  { value: 'light', label: 'Tema claro', icon: <Sun size={18} /> },
  { value: 'system', label: 'Tema do sistema', icon: <Monitor size={18} /> },
  { value: 'dark', label: 'Tema escuro', icon: <Moon size={18} /> },
];

const INDICATOR_STEP = 50;

export default function ThemeSwitcher() {
  const { theme, setTheme } = useTheme();
  const [selectedTheme, setSelectedTheme] = useState<Theme>('system');

  useEffect(() => {
    if (theme) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setSelectedTheme(theme as Theme);
    }
  }, [theme]);

  const selectedIndex = Math.max(
    0,
    themes.findIndex(({ value }) => value === selectedTheme),
  );

  const handleThemeChange = (value: Theme) => {
    setSelectedTheme(value);
    setTheme(value);
  };

  return (
    <div
      className="dark:border-dark-gray-4 relative isolate flex w-fit gap-[6px] rounded-full border bg-transparent px-1 py-1"
      role="radiogroup"
      aria-label="Seletor de tema"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-1 top-1/2 z-0 h-11 w-11 rounded-full border border-very-light-gray/70 bg-dark-gray-3 shadow-sm transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] dark:border-white/90 dark:bg-white/10"
        style={{
          transform: `translate(${selectedIndex * INDICATOR_STEP}px, -50%)`,
        }}
      />

      {themes.map(({ value, icon, label }) => {
        const isSelected = selectedTheme === value;

        return (
          <button
            key={value}
            type="button"
            className={`relative z-10 flex h-12 w-11 items-center justify-center rounded-full transition-colors duration-200 ${
              isSelected
                ? 'text-very-light-gray dark:text-near-white'
                : 'text-light-gray-1 hover:text-very-light-gray dark:hover:text-near-white'
            }`}
            aria-checked={isSelected}
            aria-label={label}
            role="radio"
            onClick={() => handleThemeChange(value)}
          >
            {icon}
          </button>
        );
      })}
    </div>
  );
}
