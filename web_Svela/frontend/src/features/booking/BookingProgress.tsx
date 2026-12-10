'use client';

import { motion } from 'motion/react';

import type { ReactElement } from 'react';

export interface BookingProgressProps {
  /** 0: sin servicio · 1: servicio elegido · 2: fecha y hora elegidas */
  step: number;
}

const WIDTHS = ['12%', '55%', '100%'] as const;
const LABELS = ['Paso 1 de 3', 'Paso 2 de 3', 'Listo para confirmar'] as const;

/** Barra de progreso con el degradado de la marca: terracota → ocre → oliva. */
export function BookingProgress({ step }: BookingProgressProps): ReactElement {
  const index = Math.min(Math.max(step, 0), 2);

  return (
    <div className="flex items-center gap-4">
      <div
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={3}
        aria-valuenow={index + 1}
        className="h-2 flex-1 overflow-hidden rounded-full bg-white/70 shadow-inner"
      >
        <motion.div
          className="relative h-full rounded-full bg-gradient-to-r from-terracota via-ocre to-oliva"
          initial={false}
          animate={{ width: WIDTHS.at(index) ?? '12%' }}
          transition={{ duration: 0.7, ease: [0.25, 0.8, 0.25, 1] }}
        >
          <span className="absolute inset-0 rounded-full bg-gradient-to-b from-white/35 to-transparent" />
        </motion.div>
      </div>
      <span className="shrink-0 text-xs font-semibold uppercase tracking-widest text-ink-soft">
        {LABELS[index]}
      </span>
    </div>
  );
}
