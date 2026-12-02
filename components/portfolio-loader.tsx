
'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';

const MIN_VISIBLE_MS = 950;
const MAX_WAIT_MS = 2200;
const EXIT_DURATION_MS = 320;
const TICK_MS = 32;

export default function PortfolioLoader() {
  const [progress, setProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(true);
  const [isLeaving, setIsLeaving] = useState(false);

  const progressRef = useRef(0);

  useEffect(() => {
    const startedAt = performance.now();
    let pageIsReady = document.readyState === 'complete';
    let exitStarted = false;

    let intervalId: number | undefined;
    let removeId: number | undefined;

    const finishLoading = () => {
      pageIsReady = true;
    };

    const beginExit = () => {
      if (exitStarted) return;

      exitStarted = true;
      progressRef.current = 100;

      setProgress(100);
      setIsLeaving(true);

      removeId = window.setTimeout(() => {
        setIsVisible(false);
      }, EXIT_DURATION_MS);
    };

    window.addEventListener('load', finishLoading, { once: true });

    intervalId = window.setInterval(() => {
      const elapsed = performance.now() - startedAt;

      if (elapsed >= MAX_WAIT_MS) {
        pageIsReady = true;
      }

      let target: number;

      if (pageIsReady) {
        target = 100;
      } else if (elapsed <= 520) {
        target = (elapsed / 520) * 68;
      } else {
        target = Math.min(94, 68 + (elapsed - 520) * 0.018);
      }

      const current = progressRef.current;

      const increment = pageIsReady
        ? Math.max(2.4, (target - current) * 0.2)
        : Math.max(0.45, (target - current) * 0.15);

      const next = Math.min(target, current + increment);

      const rounded = Math.min(100, Math.floor(next + 0.5));
      const previousRounded = Math.min(
        100,
        Math.floor(current + 0.5)
      );

      progressRef.current = next;

      if (rounded !== previousRounded) {
        setProgress(rounded);
      }

      const visibleLongEnough = elapsed >= MIN_VISIBLE_MS;

      if (
        pageIsReady &&
        progressRef.current >= 100 &&
        visibleLongEnough
      ) {
        if (intervalId !== undefined) {
          window.clearInterval(intervalId);
        }

        beginExit();
      }
    }, TICK_MS);

    return () => {
      window.removeEventListener('load', finishLoading);

      if (intervalId !== undefined) {
        window.clearInterval(intervalId);
      }

      if (removeId !== undefined) {
        window.clearTimeout(removeId);
      }
    };
  }, []);

  if (!isVisible) return null;

  return (
    <div
      className={`portfolio-loader${isLeaving ? ' portfolio-loader--leaving' : ''}`}
      role='status'
      aria-label={`Carregando portfólio: ${progress}%`}
      aria-live='off'
    >
      <div className='portfolio-loader__frame'>
        <header className='portfolio-loader__top'>
          <div className='portfolio-loader__brand'>
            <span
              className='portfolio-loader__brand-dot'
              aria-hidden='true'
            />
            <span>ERMESON DEV</span>
          </div>
        </header>

        <main className='portfolio-loader__main'>
          <Image
            className='portfolio-loader__photo'
            src='/images/meson.jpg'
            alt=''
            width={112}
            height={112}
            priority
            unoptimized
            draggable={false}
          />

          <div className='portfolio-loader__intro'>
            <h1 className='portfolio-loader__title'>
              Desenvolvedor
              <br />
              <span>Full-stack.</span>
            </h1>

            <p className='portfolio-loader__subtitle'>
              Ermeson Dev
            </p>
          </div>
        </main>

        <footer className='portfolio-loader__bottom'>
          <div className='portfolio-loader__status'>
            <span>Carregando portfólio</span>

            <strong
              className='portfolio-loader__percentage'
              aria-hidden='true'
            >
              {progress}%
            </strong>
          </div>

          <div
            className='portfolio-loader__progress'
            role='progressbar'
            aria-label='Progresso de carregamento'
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={progress}
          >
            <span style={{ width: `${progress}%` }} />
          </div>
        </footer>
      </div>
    </div>
  );
}
