import { cn } from '@/lib/cn';

import type { ReactElement } from 'react';

export interface DayButtonProps {
  date: Date;
  available: boolean;
  selected: boolean;
  muted?: boolean | undefined;
  label?: string | undefined;
  onSelect: (date: Date) => void;
}

/** Día del calendario: disponible (anillo oliva), elegido (terracota sólido) o atenuado. */
export function DayButton({ date, available, selected, muted, label, onSelect }: DayButtonProps): ReactElement {
  return (
    <button
      type="button"
      disabled={!available}
      aria-pressed={selected}
      aria-label={date.toLocaleDateString('es-CO', { weekday: 'long', day: 'numeric', month: 'long' })}
      onClick={() => onSelect(date)}
      className={cn(
        'liquid-transition flex flex-col items-center justify-center gap-1 rounded-2xl py-2',
        !available && 'opacity-40',
        muted && 'opacity-25',
        available && !selected && 'hover:bg-white/70',
      )}
    >
      {label ? <span className="text-xs text-muted">{label}</span> : null}
      <span
        className={cn(
          'liquid-transition flex h-11 w-11 items-center justify-center rounded-full text-sm font-medium',
          selected && 'satin bg-terracota-cta text-white',
          available && !selected && 'text-ink ring-1 ring-oliva/60',
        )}
      >
        {date.getDate()}
      </span>
      {available && !selected ? <span className="h-1 w-1 rounded-full bg-ocre" /> : <span className="h-1 w-1" />}
    </button>
  );
}
