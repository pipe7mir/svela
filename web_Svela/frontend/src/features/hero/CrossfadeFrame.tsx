'use client';

import { AnimatePresence, motion } from 'motion/react';
import Image from 'next/image';

import { cn } from '@/lib/cn';

import { useCycle } from './useCycle';

import type { GalleryImage } from '@/config';
import type { ReactElement } from 'react';

export interface CrossfadeFrameProps {
  images: readonly GalleryImage[];
  className?: string;
}

/** Marco principal: las imágenes se funden entre sí con un zoom lento y una leyenda. */
export function CrossfadeFrame({ images, className }: CrossfadeFrameProps): ReactElement {
  const [index, setIndex] = useCycle(images.length);
  const current = images[index] ?? images[0];

  return (
    <div className={cn('relative overflow-hidden bg-blob-terracota/30', className)}>
      <AnimatePresence initial={false}>
        <motion.div
          key={current?.src}
          className="absolute inset-0"
          initial={{ opacity: 0, scale: 1.08 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ opacity: { duration: 1.1 }, scale: { duration: 6, ease: 'easeOut' } }}
        >
          {current ? (
            <Image src={current.src} alt={current.alt} fill priority={index === 0} sizes="(max-width: 1024px) 100vw, 45vw" className="object-cover" />
          ) : null}
        </motion.div>
      </AnimatePresence>
      <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-ink/60 to-transparent" />
      <div className="absolute inset-x-6 bottom-12 flex items-end justify-between gap-4">
        <p key={current?.caption} className="font-serif text-2xl leading-tight text-white drop-shadow">
          {current?.caption}
        </p>
        <div className="flex gap-1.5 pb-2">
          {images.map((img, i) => (
            <button
              key={img.src}
              type="button"
              aria-label={`Ver imagen ${String(i + 1)}`}
              onClick={() => setIndex(i)}
              className={cn('h-2 rounded-full bg-white transition-all', i === index ? 'w-6' : 'w-2 opacity-60')}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
