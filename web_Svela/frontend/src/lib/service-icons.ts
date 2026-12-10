import { Compass, HeartHandshake, Leaf, Sprout, Wind } from 'lucide-react';

import type { LucideIcon } from 'lucide-react';

const ICONS: readonly (readonly [string, LucideIcon])[] = [
  ['ansiedad', Wind],
  ['pareja', HeartHandshake],
  ['individual', Sprout],
  ['evaluacion', Compass],
];

export function serviceIcon(slug: string): LucideIcon {
  return ICONS.find(([key]) => slug.includes(key))?.[1] ?? Leaf;
}
