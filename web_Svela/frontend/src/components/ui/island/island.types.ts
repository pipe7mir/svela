import type { islandVariants } from './island.variants';
import type { VariantProps } from 'class-variance-authority';
import type { ElementType, ReactNode } from 'react';

export interface IslandProps extends VariantProps<typeof islandVariants> {
  children: ReactNode;
  className?: string | undefined;
  as?: ElementType;
}
