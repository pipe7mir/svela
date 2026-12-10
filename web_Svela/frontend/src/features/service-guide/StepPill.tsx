import { Check } from 'lucide-react';

import { cn } from '@/lib/cn';

import type { ReactElement } from 'react';

export interface StepPillProps {
  index: number;
  label: string;
  current: number;
  onGoTo: (step: number) => void;
}

export function StepPill({ index, label, current, onGoTo }: StepPillProps): ReactElement {
  const done = index < current;
  return (
    <button
      type="button"
      disabled={!done}
      onClick={() => onGoTo(index)}
      className={cn(
        'flex items-center gap-2 rounded-full px-4 py-2 text-sm transition-colors',
        index === current && 'bg-ink text-white',
        done && 'bg-blob-oliva/40 text-ink hover:bg-blob-oliva/60',
        index > current && 'bg-white/70 text-muted',
      )}
    >
      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white/30 text-xs">
        {done ? <Check size={12} /> : index + 1}
      </span>
      {label}
    </button>
  );
}
