'use client';

import { LayoutGrid, ListOrdered } from 'lucide-react';

import { cn } from '@/lib/cn';

import type { ReactElement } from 'react';

export type AdminViewMode = 'cards' | 'list';

export interface ViewModeToggleProps {
  mode: AdminViewMode;
  onChange: (mode: AdminViewMode) => void;
}

export function ViewModeToggle({ mode, onChange }: ViewModeToggleProps): ReactElement {
  return (
    <div className="liquid-glass inline-flex items-center gap-1 rounded-full p-1">
      <button
        type="button"
        onClick={() => { onChange('cards'); }}
        className={cn(
          'inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors',
          mode === 'cards' ? 'bg-terracota-cta text-white' : 'text-ink-soft hover:text-ink',
        )}
      >
        <LayoutGrid size={14} strokeWidth={1.5} />
        Tarjetas
      </button>
      <button
        type="button"
        onClick={() => { onChange('list'); }}
        className={cn(
          'inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors',
          mode === 'list' ? 'bg-terracota-cta text-white' : 'text-ink-soft hover:text-ink',
        )}
      >
        <ListOrdered size={14} strokeWidth={1.5} />
        Lista ordenada
      </button>
    </div>
  );
}
