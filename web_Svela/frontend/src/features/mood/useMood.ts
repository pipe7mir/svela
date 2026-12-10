'use client';

import { useState } from 'react';

import { MOODS } from '@/config';
import { trackGaEvent } from '@/lib/analytics';

import type { Mood } from '@/config';

export function useMood(): { selected: Mood | null; select: (id: string) => void } {
  const [selected, setSelected] = useState<Mood | null>(null);

  const select = (id: string): void => {
    const mood = MOODS.find((item) => item.id === id) ?? null;
    setSelected(mood);
    if (mood) trackGaEvent('mood_select', { mood: mood.id });
  };

  return { selected, select };
}
