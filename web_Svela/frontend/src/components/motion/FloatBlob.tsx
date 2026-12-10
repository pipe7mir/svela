import { cn } from '@/lib/cn';

import type { ReactElement } from 'react';

export interface FloatBlobProps {
  className: string;
}

export function FloatBlob({ className }: FloatBlobProps): ReactElement {
  return (
    <div
      aria-hidden="true"
      className={cn(
        'animate-blob pointer-events-none fixed rounded-full opacity-50 blur-[70px]',
        className,
      )}
    />
  );
}
