'use client';

import { AnimatePresence, motion } from 'motion/react';

import { Isotipo, Wordmark } from '@/components/brand';
import { MOTION_EASING } from '@/config';

import { CurtainDoors } from './CurtainDoors';

import type { ReactElement } from 'react';

const DOOR_DURATION = 0.42;
const CONTENT_TRANSITION = { duration: 0.38, delay: 0.14, ease: MOTION_EASING.smooth };

export interface TransitionCurtainProps {
  visible: boolean;
  message: string;
}

export function TransitionCurtain({ visible, message }: TransitionCurtainProps): ReactElement {
  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          role="status"
          aria-live="polite"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3, ease: MOTION_EASING.smooth }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-3.5 overflow-hidden px-6 text-center"
        >
          <CurtainDoors initialOpen open={false} duration={DOOR_DURATION} />
          <motion.div
            initial={{ opacity: 0, scale: 0.92, filter: 'blur(6px)' }}
            animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
            transition={CONTENT_TRANSITION}
            className="relative z-10 flex flex-col items-center gap-3.5"
          >
            <Isotipo size={76} />
            <Wordmark inverted />
            <span aria-hidden="true" className="h-px w-28 bg-gradient-to-r from-transparent via-[#D9A441]/75 to-transparent" />
            <p className="font-serif text-xl italic text-white/85">{message}</p>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
