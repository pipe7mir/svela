import Image from 'next/image';

import { cn } from '@/lib/cn';

import type { GalleryImage } from '@/config';
import type { ReactElement } from 'react';

export interface SatelliteProps {
  image: GalleryImage;
  className?: string;
}

/** Foto pequeña que flota junto al marco principal. */
export function Satellite({ image, className }: SatelliteProps): ReactElement {
  return (
    <figure className={cn('overflow-hidden rounded-[28px] border-4 border-white shadow-xl', className)}>
      <div className="relative h-full w-full">
        <Image src={image.src} alt={image.alt} fill sizes="200px" className="object-cover" />
      </div>
    </figure>
  );
}
