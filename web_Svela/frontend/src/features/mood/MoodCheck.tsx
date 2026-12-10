'use client';

import { MOODS } from '@/config';

import { MoodAnswer } from './MoodAnswer';
import { MoodChip } from './MoodChip';
import { useMood } from './useMood';

import type { Service } from '@sandravela/contracts';
import type { ReactElement } from 'react';

export interface MoodCheckProps {
  services: Service[];
  whatsapp: string;
}

function hrefFor(keyword: string | undefined, services: Service[]): string {
  const match = keyword ? services.find((s) => s.slug.includes(keyword)) : undefined;
  return match ? `/servicios/${match.slug}` : '/#servicios';
}

export function MoodCheck({ services, whatsapp }: MoodCheckProps): ReactElement {
  const { selected, select } = useMood();

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      <div className="grid auto-rows-fr grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-5">
        {MOODS.map((mood) => (
          <MoodChip
            key={mood.id}
            id={mood.id}
            label={mood.label}
            active={selected?.id === mood.id}
            onSelect={() => select(mood.id)}
          />
        ))}
      </div>
      <div className="lg:col-span-7">
        <MoodAnswer
          mood={selected}
          serviceHref={hrefFor(selected?.serviceKeyword, services)}
          whatsapp={whatsapp}
        />
      </div>
    </div>
  );
}
