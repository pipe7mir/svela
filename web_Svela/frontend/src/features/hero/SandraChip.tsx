import Image from 'next/image';

import { PORTRAITS } from '@/config';

import type { ReactElement } from 'react';

export interface SandraChipProps {
  schedule: string;
  className?: string;
}

/** Presencia humana de Sandra sin que su foto sea la imagen principal. */
export function SandraChip({ schedule, className }: SandraChipProps): ReactElement {
  return (
    <div className={`glass-strong flex items-center gap-3 rounded-full py-2 pl-2 pr-5 ${className ?? ''}`}>
      <span className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full ring-2 ring-white">
        <Image src={PORTRAITS.hero} alt="Sandra Vela" fill sizes="48px" className="object-cover object-[50%_22%]" />
      </span>
      <span className="flex flex-col leading-tight">
        <span className="text-sm font-semibold text-ink">Sandra Vela · psicóloga clínica</span>
        <span className="text-xs text-ink-soft">Te respondo yo misma · {schedule}</span>
      </span>
    </div>
  );
}
