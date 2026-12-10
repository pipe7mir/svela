'use client';

import { motion } from 'motion/react';

import { MOTION_EASING } from '@/config';

import type { ReactElement } from 'react';

const VEIL_DELAY = 0.07;

export interface CurtainDoorsProps {
  open: boolean;
  initialOpen?: boolean;
  duration: number;
  withVeil?: boolean;
}

function pair(isOpen: boolean): [string, string] {
  return isOpen ? ['-100%', '100%'] : ['0%', '0%'];
}

export function CurtainDoors({ open, initialOpen = false, duration, withVeil = false }: CurtainDoorsProps): ReactElement {
  const ease = MOTION_EASING.curtain;
  const [initLeft, initRight] = pair(initialOpen);
  const [targetLeft, targetRight] = pair(open);
  const veilTransition = { duration, ease, delay: open ? VEIL_DELAY : 0 };
  const glow = open ? { opacity: 0, scale: 1.25 } : { opacity: 1, scale: 1 };

  return (
    <>
      {withVeil ? (
        <>
          <motion.div aria-hidden="true" className="fixed inset-y-0 left-0 w-1/2 bg-[#233329]/85" initial={{ x: initLeft }} animate={{ x: targetLeft }} transition={veilTransition} />
          <motion.div aria-hidden="true" className="fixed inset-y-0 right-0 w-1/2 bg-[#233329]/85" initial={{ x: initRight }} animate={{ x: targetRight }} transition={veilTransition} />
        </>
      ) : null}
      <motion.div aria-hidden="true" className="fixed inset-y-0 left-0 w-1/2 border-r border-[#D9A441]/25 bg-gradient-to-br from-[#141d18] to-[#1c2921] shadow-[20px_0_60px_rgba(0,0,0,0.48)]" initial={{ x: initLeft }} animate={{ x: targetLeft }} transition={{ duration, ease }} />
      <motion.div aria-hidden="true" className="fixed inset-y-0 right-0 w-1/2 border-l border-[#D9A441]/25 bg-gradient-to-bl from-[#141d18] to-[#1c2921] shadow-[-20px_0_60px_rgba(0,0,0,0.48)]" initial={{ x: initRight }} animate={{ x: targetRight }} transition={{ duration, ease }} />
      <motion.div aria-hidden="true" className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_center,rgba(217,164,65,0.16)_0%,rgba(127,143,90,0.08)_38%,transparent_68%)]" initial={{ opacity: 0, scale: 0.85 }} animate={glow} transition={{ duration: 0.5, ease: MOTION_EASING.smooth }} />
    </>
  );
}
