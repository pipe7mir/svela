import { ExternalLink } from 'lucide-react';

import type { ExternalReading } from '@/config';
import type { ReactElement } from 'react';

export interface ExternalCardProps {
  reading: ExternalReading;
}

export function ExternalCard({ reading }: ExternalCardProps): ReactElement {
  return (
    <a
      href={reading.url}
      target="_blank"
      rel="noopener noreferrer"
      className="card-base card-lift card-oliva flex w-[300px] shrink-0 snap-start flex-col gap-4 rounded-[28px] p-6 md:w-[340px]"
    >
      <span className="w-fit rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-oliva-text">
        Sandra recomienda
      </span>
      <h3 className="font-serif text-2xl leading-tight text-ink">{reading.title}</h3>
      <p className="text-sm italic text-ink-soft">{reading.note}</p>
      <span className="mt-auto flex items-center gap-2 text-sm font-semibold text-ink">
        {reading.source} <ExternalLink size={15} strokeWidth={1.5} />
      </span>
    </a>
  );
}
