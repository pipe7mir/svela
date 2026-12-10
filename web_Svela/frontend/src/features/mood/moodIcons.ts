import { BatteryLow, CloudRain, HeartCrack, Leaf, Shuffle, Sprout, Wind } from 'lucide-react';

import type { LucideIcon } from 'lucide-react';

const MOOD_ICONS: Record<string, LucideIcon> = {
  ansiedad: Wind,
  cansancio: BatteryLow,
  tristeza: CloudRain,
  pareja: HeartCrack,
  confusion: Shuffle,
  cambio: Sprout,
};

export function moodIcon(id: string): LucideIcon {
  return MOOD_ICONS[id] ?? Leaf;
}
