'use client';

import { cn } from '@/lib/cn';

import { WEEK_DAYS } from './calendar.data';

import type { CalendarCell } from './calendar.data';
import type { ReactElement } from 'react';

export interface CalendarGridProps {
  cells: CalendarCell[];
  selectedDay: number;
  onSelectDay: (day: number) => void;
}

function getDayStyle(cell: CalendarCell, isSelected: boolean): string {
  if (isSelected) {
    return 'bg-terracota-cta text-white font-semibold shadow-sm';
  }
  if (!cell.available) {
    return 'text-muted/60 cursor-default';
  }
  return cell.tone === 'ocre'
    ? 'bg-blob-ocre/45 text-ink hover:bg-blob-ocre/70'
    : 'bg-blob-oliva/45 text-oliva-text hover:bg-blob-oliva/70';
}

export function CalendarGrid({ cells, selectedDay, onSelectDay }: CalendarGridProps): ReactElement {
  return (
    <div className="grid grid-cols-7 gap-y-2 text-center text-sm">
      {WEEK_DAYS.map((label, idx) => (
        <span key={`${label}-${String(idx)}`} className="py-1 text-xs font-semibold text-muted">
          {label}
        </span>
      ))}
      {cells.map((cell, idx) =>
        cell.day === null ? (
          <span key={`empty-${String(idx)}`} />
        ) : (
          <button
            key={cell.day}
            type="button"
            disabled={!cell.available}
            onClick={() => { onSelectDay(cell.day as number); }}
            className={cn(
              'mx-auto flex h-10 w-10 items-center justify-center rounded-full transition-colors',
              getDayStyle(cell, cell.day === selectedDay),
            )}
          >
            {cell.day}
          </button>
        ),
      )}
    </div>
  );
}
