import { cn } from '@/lib/cn';

import { headingVariants } from './heading.variants';

import type { VariantProps } from 'class-variance-authority';
import type { ReactElement, ReactNode } from 'react';

export interface HeadingProps extends VariantProps<typeof headingVariants> {
  as?: 'h1' | 'h2' | 'h3' | 'h4';
  children: ReactNode;
  className?: string;
}

export function Heading({
  as: Tag = 'h2',
  size,
  inverted,
  children,
  className,
}: HeadingProps): ReactElement {
  return <Tag className={cn(headingVariants({ size, inverted }), className)}>{children}</Tag>;
}
