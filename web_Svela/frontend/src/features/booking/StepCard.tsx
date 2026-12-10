'use client';

import { Check } from 'lucide-react';
import { motion } from 'motion/react';

import { cn } from '@/lib/cn';

import type { ReactElement, ReactNode } from 'react';

const TONES = { terracota: 'card-terracota', ocre: 'card-ocre', oliva: 'card-oliva' } as const;
const BADGES = { terracota: 'bg-terracota-cta', ocre: 'bg-[#B9832A]', oliva: 'bg-oliva-dark' } as const;
const GLOWS = {
  terracota: '0 30px 60px -20px rgba(169,84,58,0.45)',
  ocre: '0 30px 60px -20px rgba(185,131,42,0.45)',
  oliva: '0 30px 60px -20px rgba(79,92,53,0.45)',
} as const;

export interface BookingStepCardProps {
  index: number;
  title: string;
  tone: keyof typeof TONES;
  state: 'active' | 'done' | 'locked';
  children: ReactNode;
}

/** Tarjeta de paso. La activa crece, brilla en su color y muestra "Estás aquí". */
export function BookingStepCard({ index, title, tone, state, children }: BookingStepCardProps): ReactElement {
  const active = state === 'active';
  return (
    <motion.article
      aria-current={active ? 'step' : undefined}
      animate={{ scale: active ? 1.03 : 1, opacity: state === 'locked' ? 0.55 : 1, y: active ? -6 : 0 }}
      transition={{ duration: 0.45, ease: [0.25, 0.8, 0.25, 1] }}
      style={{ boxShadow: active ? GLOWS[tone] : undefined }}
      className={cn('card-base relative flex h-full flex-col justify-between gap-5 rounded-[30px] p-6', TONES[tone], state === 'locked' && 'saturate-50')}
    >
      {active ? (
        <span className="absolute right-5 top-5 flex items-center gap-1.5 rounded-full bg-white/85 px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-ink">
          <span className="relative flex h-2 w-2">
            <span className={cn('absolute inset-0 animate-ping rounded-full opacity-70 motion-reduce:hidden', BADGES[tone])} />
            <span className={cn('relative h-2 w-2 rounded-full', BADGES[tone])} />
          </span>
          Estás aquí
        </span>
      ) : null}
      <header className="flex items-center gap-3 pr-24">
        <span className={cn('flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-semibold text-white shadow-md', BADGES[tone])}>
          {state === 'done' ? <Check size={16} /> : index}
        </span>
        <h3 className={cn('font-serif text-xl text-ink', active && 'text-2xl')}>{title}</h3>
      </header>
      <div className="flex flex-1 flex-col justify-end">{children}</div>
    </motion.article>
  );
}
