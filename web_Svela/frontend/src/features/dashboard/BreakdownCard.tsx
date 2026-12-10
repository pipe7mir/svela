import { Heading, Island, Text } from '@/components/ui';

import type { BreakdownItem } from '@sandravela/contracts';
import type { ReactElement } from 'react';

export interface BreakdownCardProps {
  title: string;
  items: BreakdownItem[];
  defaultKeys: readonly string[];
  total: number;
  barToneClass: string;
}

const LABELS: Record<string, string> = {
  desktop: 'Computador',
  mobile: 'Móvil',
  tablet: 'Tablet',
};

function mergeWithDefaults(items: BreakdownItem[], defaultKeys: readonly string[]): BreakdownItem[] {
  const map = new Map<string, number>();
  for (const key of defaultKeys) {
    map.set(key, 0);
  }
  for (const item of items) {
    map.set(item.label, item.count);
  }
  return Array.from(map.entries()).map(([label, count]) => ({ label, count }));
}

export function BreakdownCard({
  title,
  items,
  defaultKeys,
  total,
  barToneClass,
}: BreakdownCardProps): ReactElement {
  const rows = mergeWithDefaults(items, defaultKeys);

  return (
    <Island size="md" tone="glass-strong" className="flex flex-col gap-4 rounded-[32px]">
      <Heading as="h2" size="sub">
        {title}
      </Heading>
      {rows.map((item) => {
        const pct = total > 0 ? Math.round((item.count / total) * 100) : 0;
        const label = LABELS[item.label] ?? item.label;
        return (
          <div key={item.label} className="flex flex-col gap-1.5 text-sm">
            <div className="flex justify-between">
              <span className="font-medium text-ink">{label}</span>
              <Text as="span" size="sm" tone="muted">
                {String(item.count)} ({String(pct)}%)
              </Text>
            </div>
            <div className="h-2.5 w-full overflow-hidden rounded-full bg-ink/10">
              <div className={`h-full rounded-full transition-all ${barToneClass}`} style={{ width: `${String(pct)}%` }} />
            </div>
          </div>
        );
      })}
    </Island>
  );
}
