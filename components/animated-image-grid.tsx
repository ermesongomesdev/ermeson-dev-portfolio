'use client';

import { motion, useReducedMotion } from 'motion/react';
import type { StaticImageData } from 'next/image';
import Image from 'next/image';
import type React from 'react';
import { useEffect, useState } from 'react';

interface AnimatedImageGridProps {
  image: string | StaticImageData;
}

const GRID_CELLS = Array.from({ length: 25 }, (_, index) => ({
  index,
  row: Math.floor(index / 5),
  column: index % 5,
}));

const AnimatedImageGrid: React.FC<AnimatedImageGridProps> = ({ image }) => {
  const [imageLoaded, setImageLoaded] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    // Safety fallback: the reveal layer must never remain over the photo forever.
    const timeout = window.setTimeout(() => setImageLoaded(true), 2500);
    return () => window.clearTimeout(timeout);
  }, [image]);

  const finishLoading = () => setImageLoaded(true);

  return (
    <div className='bg-image-bg border-border-color/20 relative aspect-square h-auto w-36 flex-none overflow-hidden rounded-xl border min-[380px]:w-40 sm:w-48 lg:w-60'>
      <Image
        src={image}
        alt='Foto de perfil de Ermeson Dev'
        fill
        preload
        sizes='(max-width: 380px) 144px, (max-width: 640px) 160px, (max-width: 1024px) 192px, 240px'
        className='object-cover object-center'
        onLoad={finishLoading}
        onError={finishLoading}
      />

      {!reduceMotion && (
        <div
          aria-hidden='true'
          className='pointer-events-none absolute inset-0 z-10 grid grid-cols-5 grid-rows-5'
        >
          {GRID_CELLS.map(({ index, row, column }) => (
            <motion.div
              key={index}
              className='bg-image-bg rounded-[10px]'
              initial={{ opacity: 1, scale: 1 }}
              animate={imageLoaded ? { opacity: 0, scale: 0.78 } : { opacity: 1, scale: 1 }}
              transition={{
                duration: 0.38,
                delay: (row + column) * 0.035,
                ease: [0.22, 1, 0.36, 1],
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default AnimatedImageGrid;
