import { cn } from '@/lib/cn';

import { textVariants } from './text.variants';

import type { VariantProps } from 'class-variance-authority';
import type { ReactElement, ReactNode } from 'react';

export interface TextProps extends VariantProps<typeof textVariants> {
  as?: 'p' | 'span' | 'div';
  children: ReactNode;
  className?: string;
}

export function Text({
  as: Tag = 'p',
  size,
  tone,
  children,
  className,
}: TextProps): ReactElement {
  return <Tag className={cn(textVariants({ size, tone }), className)}>{children}</Tag>;
}
