import { SITE_CONFIG } from '@/config';
import { cn } from '@/lib/cn';

import type { ReactElement } from 'react';

export interface WordmarkProps {
  inverted?: boolean;
  /** stacked: nombre sobre profesión. inline: "SANDRA VELA | PSICÓLOGA" en una línea. */
  layout?: 'stacked' | 'inline';
  className?: string;
}

export function Wordmark({ inverted = false, layout = 'stacked', className }: WordmarkProps): ReactElement {
  const titleTone = inverted ? 'text-white' : 'text-ink';
  const subTone = inverted ? 'text-white/75' : 'text-muted';
  const inline = layout === 'inline';

  return (
    <span className={cn('flex leading-none', inline ? 'items-center gap-3' : 'flex-col', className)}>
      <span className={`font-brand text-lg tracking-[0.14em] ${titleTone}`}>{SITE_CONFIG.brandName}</span>
      {inline ? <span aria-hidden="true" className="h-4 w-px bg-ink/20" /> : null}
      <span className={cn('text-[10.5px] font-medium tracking-[0.32em]', subTone, !inline && 'mt-1')}>
        {SITE_CONFIG.brandSubtitle}
      </span>
    </span>
  );
}
