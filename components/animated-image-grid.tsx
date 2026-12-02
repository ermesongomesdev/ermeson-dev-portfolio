'use client';

import type { CSSProperties } from 'react';
import type { StaticImageData } from 'next/image';
import Image from 'next/image';
import { useCallback, useEffect, useRef, useState } from 'react';

interface AnimatedImageGridProps {
  image: string | StaticImageData;
}

const GRID_CELLS = Array.from({ length: 25 }, (_, index) => index);

const AnimatedImageGrid = ({ image }: AnimatedImageGridProps) => {
  const [imageLoaded, setImageLoaded] = useState(false);
  const imageRef = useRef<HTMLImageElement>(null);
  const firstFrameRef = useRef<number | null>(null);
  const secondFrameRef = useRef<number | null>(null);

  const revealPixels = useCallback(() => {
    // Wait two frames so the 5x5 mask is painted before its reveal starts.
    if (firstFrameRef.current !== null) {
      window.cancelAnimationFrame(firstFrameRef.current);
    }

    if (secondFrameRef.current !== null) {
      window.cancelAnimationFrame(secondFrameRef.current);
    }

    firstFrameRef.current = window.requestAnimationFrame(() => {
      firstFrameRef.current = null;

      secondFrameRef.current = window.requestAnimationFrame(() => {
        secondFrameRef.current = null;
        setImageLoaded(true);
      });
    });
  }, []);

  useEffect(() => {
    setImageLoaded(false);

    // A preloaded or cached image may have completed before hydration.
    const imageElement = imageRef.current;
    if (imageElement?.complete && imageElement.naturalWidth > 0) {
      revealPixels();
    }

    // Safety fallback: never leave the pixel mask over the photo.
    const fallbackTimer = window.setTimeout(revealPixels, 2500);

    return () => {
      window.clearTimeout(fallbackTimer);

      if (firstFrameRef.current !== null) {
        window.cancelAnimationFrame(firstFrameRef.current);
        firstFrameRef.current = null;
      }

      if (secondFrameRef.current !== null) {
        window.cancelAnimationFrame(secondFrameRef.current);
        secondFrameRef.current = null;
      }
    };
  }, [image, revealPixels]);

  return (
    <div
      className='bg-image-bg border-border-color/20 relative mx-auto aspect-square h-auto w-36 flex-none overflow-hidden rounded-xl border min-[380px]:w-40 sm:w-48 lg:w-60'
      data-image-loaded={imageLoaded}
    >
      <Image
        ref={imageRef}
        src={image}
        alt='Foto de perfil de Ermeson Dev'
        fill
        preload
        sizes='(max-width: 380px) 144px, (max-width: 640px) 160px, (max-width: 1024px) 192px, 240px'
        className='object-cover object-center'
        onLoad={revealPixels}
        onError={revealPixels}
      />

      <div
        aria-hidden='true'
        className={`profile-image-grid pointer-events-none absolute inset-0 z-10 grid grid-cols-5 grid-rows-5${imageLoaded ? ' profile-image-grid--revealed' : ''}`}
      >
        {GRID_CELLS.map((index) => (
          <div
            key={index}
            className='profile-image-pixel bg-image-bg rounded-[10px]'
            style={{ '--pixel-index': index } as CSSProperties}
          />
        ))}
      </div>
    </div>
  );
};

export default AnimatedImageGrid;
