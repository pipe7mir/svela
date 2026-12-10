'use client';

import { motion, useScroll, useTransform } from 'motion/react';
import Image from 'next/image';
import { useRef } from 'react';

import { useReducedMotion } from '@/hooks';
import { cn } from '@/lib/cn';

import type { ReactElement } from 'react';

export interface ParallaxImageProps {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
}

/** Foto que se desplaza un poco más lento que la página al hacer scroll. */
export function ParallaxImage({ src, alt, className, priority = false }: ParallaxImageProps): ReactElement {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], reduced ? ['0%', '0%'] : ['-6%', '6%']);

  return (
    <div ref={ref} className={cn('relative overflow-hidden', className)}>
      <motion.div style={{ y }} className="absolute inset-[-8%]">
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes="(max-width: 1024px) 100vw, 45vw"
          className="object-cover object-[50%_22%]"
        />
      </motion.div>
    </div>
  );
}
