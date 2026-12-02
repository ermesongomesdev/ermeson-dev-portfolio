
import React from 'react';
import {
  Marquee,
  MarqueeContent,
  MarqueeFade,
  MarqueeItem,
} from './kibo-ui/marquee';
import { LOGOS_CAROUSEL } from '@/config/site-config';

export default function LogosCarousel() {
  return (
    <section className="relative h-min w-full flex-none overflow-hidden pb-[10px]">
      <div className="maskImage w-full max-w-full overflow-hidden p-2.5">
        <Marquee className="w-full">
          <MarqueeFade side="left" />
          <MarqueeFade side="right" />

          {/* autoFill preenche o espaço com cópias dos logotipos */}
          <MarqueeContent autoFill pauseOnHover>
            {LOGOS_CAROUSEL.map((brand) => {
              const Icon = brand.icon;

              return (
                <MarqueeItem
                  key={brand.name}
                  className="!mx-3 h-10 shrink-0"
                >
                  <a
                    className="relative flex h-10 w-25 shrink-0 items-center justify-center overflow-hidden"
                    href={brand.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={brand.name}
                  >
                    <Icon
                      fill="#777777"
                      height={35}
                      width={100}
                    />
                  </a>
                </MarqueeItem>
              );
            })}
          </MarqueeContent>
        </Marquee>
      </div>
    </section>
  );
}
