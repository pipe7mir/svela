'use client';

import { AnimatePresence, motion } from 'motion/react';
import { usePathname } from 'next/navigation';

import { MOTION_EASING } from '@/config';

import type { ReactElement, ReactNode } from 'react';

export function AdminPageTransition({ children }: { children: ReactNode }): ReactElement {
  const pathname = usePathname();

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={pathname}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        transition={{ duration: 0.25, ease: MOTION_EASING.smooth }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}
