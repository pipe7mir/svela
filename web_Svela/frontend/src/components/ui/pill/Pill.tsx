import { cn } from '@/lib/cn';

import { pillVariants } from './pill.variants';

import type { VariantProps } from 'class-variance-authority';
import type { ReactElement, ReactNode } from 'react';

export interface PillProps extends VariantProps<typeof pillVariants> {
  children: ReactNode;
  className?: string;
}

export function Pill({ children, tone, className }: PillProps): ReactElement {
  return <span className={cn(pillVariants({ tone }), className)}>{children}</span>;
}
