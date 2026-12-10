import { Isotipo } from '@/components/brand';
import { cn } from '@/lib/cn';

import type { ReactElement } from 'react';

export interface SpinningBadgeProps {
  text: string;
  className?: string;
}

/** Sello circular con texto que gira lento, con el isotipo al centro. */
export function SpinningBadge({ text, className }: SpinningBadgeProps): ReactElement {
  return (
    <div className={cn('relative h-32 w-32 rounded-full bg-white/90 shadow-lg', className)}>
      <svg viewBox="0 0 120 120" className="spin-slow absolute inset-0 h-full w-full" aria-hidden="true">
        <defs>
          <path id="badge-circle" d="M60 60m-44 0a44 44 0 1 1 88 0a44 44 0 1 1-88 0" />
        </defs>
        <text className="fill-ink-soft text-[10.5px] uppercase tracking-[0.22em]">
          <textPath href="#badge-circle">{text}</textPath>
        </text>
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <Isotipo size={40} />
      </div>
    </div>
  );
}
