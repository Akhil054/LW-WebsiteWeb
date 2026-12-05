import Image from 'next/image';
import type { CSSProperties } from 'react';
import { cn } from '@/utils/cn';
import { DeskIllustration } from './DeskIllustration';

export interface OrbitLogo {
  id: string;
  name: string;
  logo: string;
}

interface OrbitRingProps {
  logos: readonly OrbitLogo[];
  direction: 'cw' | 'ccw';
  durationSeconds: number;
  className?: string;
}

const OrbitRing = ({ logos, direction, durationSeconds, className }: OrbitRingProps) => {
  const step = 360 / logos.length;
  return (
    <ul
      className={cn(
        'absolute rounded-full border border-white/15',
        direction === 'cw' ? 'orbit-cw' : 'orbit-ccw',
        className
      )}
      style={{ '--orbit-duration': `${durationSeconds}s` } as CSSProperties}
    >
      {logos.map((logo, index) => {
        const angle = index * step + step / 2;
        return (
          <li
            key={logo.id}
            className="absolute inset-0"
            style={{ transform: `rotate(${angle}deg)` }}
          >
            <span className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
              <span className="block" style={{ transform: `rotate(${-angle}deg)` }}>
                <span
                  className={cn(
                    'flex size-10 items-center justify-center rounded-full bg-white shadow-[0_8px_20px_-6px_rgb(11_17_32/0.55)] md:size-12',
                    direction === 'cw' ? 'orbit-ccw' : 'orbit-cw'
                  )}
                >
                  <Image
                    src={logo.logo}
                    alt={logo.name}
                    width={28}
                    height={28}
                    className="size-6 md:size-7"
                  />
                </span>
              </span>
            </span>
          </li>
        );
      })}
    </ul>
  );
};

interface HeroOrbitProps {
  inner: readonly OrbitLogo[];
  outer: readonly OrbitLogo[];
  illustrationLabel: string;
  orbitLabel: string;
}

export const HeroOrbit = ({ inner, outer, illustrationLabel, orbitLabel }: HeroOrbitProps) => (
  <div className="orbit relative mx-auto aspect-square w-full max-w-[18.5rem] md:max-w-[29rem] lg:max-w-[30rem]">
    <div role="group" aria-label={orbitLabel} className="absolute inset-0">
      <OrbitRing
        logos={outer}
        direction="ccw"
        durationSeconds={60}
        className="inset-0 hidden border-white/10 md:block"
      />
      <OrbitRing
        logos={inner}
        direction="cw"
        durationSeconds={40}
        className="inset-0 md:inset-[17%]"
      />
    </div>
    <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
      <DeskIllustration label={illustrationLabel} className="h-auto w-[64%] md:w-[52%]" />
    </div>
  </div>
);
