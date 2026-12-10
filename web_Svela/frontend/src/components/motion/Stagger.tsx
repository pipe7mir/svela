'use client';

import { motion } from 'motion/react';

import { useReducedMotion } from '@/hooks';

import type { Variants } from 'motion/react';
import type { ReactElement, ReactNode } from 'react';

const container: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.12 } } };
const item: Variants = {
  hidden: { opacity: 0, y: 30, scale: 0.98 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.6, ease: [0.2, 0.8, 0.2, 1] as const } },
};

export interface StaggerProps {
  children: ReactNode;
  className?: string;
}

/** Contenedor que hace aparecer a sus hijos uno tras otro al entrar en pantalla. */
export function Stagger({ children, className }: StaggerProps): ReactElement {
  const reduced = useReducedMotion();
  if (reduced) return <div className={className}>{children}</div>;
  return (
    <motion.div
      className={className}
      variants={container}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({ children, className }: StaggerProps): ReactElement {
  return (
    <motion.div className={className} variants={item}>
      {children}
    </motion.div>
  );
}
