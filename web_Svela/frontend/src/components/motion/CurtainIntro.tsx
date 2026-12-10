'use client';

import { motion } from 'motion/react';

import { Isotipo, Wordmark } from '@/components/brand';
import { CURTAIN_LOGO_SCALE, MOTION_DURATION, MOTION_EASING } from '@/config';
import { useCurtainState } from '@/hooks/useCurtainState';

import { CurtainDoors } from './CurtainDoors';

import type { ReactElement } from 'react';

const BRAND_ENTER = { opacity: 1, scale: 1, filter: 'blur(0px)' };
const BRAND_EXIT = { opacity: 0, scale: CURTAIN_LOGO_SCALE, filter: 'blur(8px)' };

export interface CurtainIntroProps {
  enabled: boolean;
}

export function CurtainIntro({ enabled }: CurtainIntroProps): ReactElement | null {
  const { visible, opening } = useCurtainState(enabled);
  if (!visible) {
    return null;
  }

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-50 overflow-hidden">
      <CurtainDoors open={opening} duration={MOTION_DURATION.curtainOpen} withVeil />
      <motion.div
        className="fixed inset-0 flex flex-col items-center justify-center gap-3.5 text-center"
        initial={{ opacity: 0, scale: 0.94, filter: 'blur(6px)' }}
        animate={opening ? BRAND_EXIT : BRAND_ENTER}
        transition={{ duration: 0.55, ease: MOTION_EASING.curtain }}
      >
        <Isotipo size={96} />
        <Wordmark inverted />
        <span className="h-px w-32 bg-gradient-to-r from-transparent via-[#D9A441]/75 to-transparent" />
        <p className="text-[11px] font-medium uppercase tracking-[0.38em] text-white/70">Bienvenida</p>
      </motion.div>
    </div>
  );
}
