import { Island, Text } from '@/components/ui';

import type { ReactElement, ReactNode } from 'react';

export interface StatIslandProps {
  value: string;
  label: string;
  icon?: ReactNode;
}

export function StatIsland({ value, label, icon }: StatIslandProps): ReactElement {
  return (
    <Island size="sm" tone="soft" className="flex flex-col justify-center gap-1.5 rounded-[28px]">
      {icon ? (
        <span className="mb-1 flex h-9 w-9 items-center justify-center rounded-full bg-blob-oliva/35 text-oliva-text">
          {icon}
        </span>
      ) : null}
      <span className="font-serif text-3xl text-ink">{value}</span>
      <Text size="sm" tone="muted">
        {label}
      </Text>
    </Island>
  );
}
