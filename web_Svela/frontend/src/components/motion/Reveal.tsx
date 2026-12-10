'use client';

import { motion } from 'motion/react';

import { MOTION_DURATION, MOTION_EASING, REVEAL_OFFSET_Y } from '@/config';
import { useReducedMotion } from '@/hooks';

import type { ReactElement, ReactNode } from 'react';

export interface RevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

export function Reveal({
  children,
  delay = MOTION_DURATION.revealDelay,
  className,
}: RevealProps): ReactElement {
  const reduced = useReducedMotion();

  if (reduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className ? `will-change-[transform,opacity] ${className}` : 'will-change-[transform,opacity]'}
      initial={{ opacity: 0, y: REVEAL_OFFSET_Y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: MOTION_DURATION.reveal, delay, ease: MOTION_EASING.smooth }}
    >
      {children}
    </motion.div>
  );
}
