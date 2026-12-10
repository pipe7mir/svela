import { cn } from '@/lib/cn';

import { moodIcon } from './moodIcons';

import type { ReactElement } from 'react';

export interface MoodChipProps {
  id: string;
  label: string;
  active: boolean;
  onSelect: () => void;
}

/** Opción de ánimo: tarjeta del mismo tamaño que las demás, con ícono. */
export function MoodChip({ id, label, active, onSelect }: MoodChipProps): ReactElement {
  const Icon = moodIcon(id);
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onSelect}
      className={cn(
        'flex h-full items-center gap-3 rounded-2xl px-4 py-4 text-left transition-all duration-300',
        active
          ? 'satin bg-terracota-cta text-white shadow-[0_18px_36px_-14px_rgba(169,84,58,0.55)] scale-[1.02]'
          : 'card-base card-neutral text-ink hover:-translate-y-1',
      )}
    >
      <span
        className={cn(
          'flex h-10 w-10 shrink-0 items-center justify-center rounded-full',
          active ? 'bg-white/20' : 'bg-blob-terracota/30 text-terracota-cta',
        )}
      >
        <Icon size={18} strokeWidth={1.5} />
      </span>
      <span className="text-[15px] font-medium leading-snug">{label}</span>
    </button>
  );
}
