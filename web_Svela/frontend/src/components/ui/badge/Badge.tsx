import { cn } from '@/lib/cn';

import { badgeVariants } from './badge.variants';

import type { VariantProps } from 'class-variance-authority';
import type { ReactElement, ReactNode } from 'react';

export interface BadgeProps extends VariantProps<typeof badgeVariants> {
  children: ReactNode;
  className?: string;
}

export function Badge({ children, tone, className }: BadgeProps): ReactElement {
  return <span className={cn(badgeVariants({ tone }), className)}>{children}</span>;
}
