import { cn } from '@/lib/cn';

import { islandVariants } from './island.variants';

import type { IslandProps } from './island.types';
import type { ReactElement } from 'react';

export function Island({
  children,
  size,
  tone,
  interactive,
  className,
  as: Component = 'div',
}: IslandProps): ReactElement {
  return (
    <Component className={cn(islandVariants({ size, tone, interactive }), className)}>
      {children}
    </Component>
  );
}
