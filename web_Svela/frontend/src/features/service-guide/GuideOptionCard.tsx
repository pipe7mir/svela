'use client';

import { motion } from 'motion/react';

import { cn } from '@/lib/cn';

import type { LucideIcon } from 'lucide-react';
import type { ReactElement, ReactNode } from 'react';

export interface GuideOptionCardProps {
  title: string;
  hint: string;
  selected: boolean;
  index: number;
  onSelect: () => void;
  icon?: LucideIcon;
  footer?: ReactNode;
}

/** Opción grande y tocable de la guía. Entra en cascada y se marca al elegirla. */
export function GuideOptionCard(props: GuideOptionCardProps): ReactElement {
  const { title, hint, selected, index, onSelect, icon: Icon, footer } = props;
  return (
    <motion.button
      type="button"
      onClick={onSelect}
      aria-pressed={selected}
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.07, duration: 0.4 }}
      whileHover={{ y: -4 }}
      whileTap={{ scale: 0.98 }}
      className={cn(
        'flex h-full flex-col gap-3 rounded-[26px] border p-6 text-left transition-colors',
        selected ? 'border-terracota-cta bg-blob-terracota/30' : 'border-ink/5 bg-white/90 hover:border-terracota/40',
      )}
    >
      {Icon ? (
        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-blob-terracota/30 text-terracota-cta">
          <Icon size={20} strokeWidth={1.5} />
        </span>
      ) : null}
      <span className="font-serif text-xl text-ink">{title}</span>
      <span className="text-sm text-ink-soft">{hint}</span>
      {footer}
    </motion.button>
  );
}
