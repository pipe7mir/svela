import { Badge } from '@/components/ui';

import type { ReactElement } from 'react';

const STATUS_TONE: Record<string, 'ocre' | 'oliva' | 'terracota' | 'muted' | 'ink'> = {
  active: 'oliva',
  published: 'oliva',
  scheduled: 'ocre',
  paused: 'muted',
  draft: 'muted',
  expired: 'terracota',
  archived: 'muted',
  new: 'ocre',
  contacted: 'oliva',
};

export function StatusBadge({ status }: { status: string }): ReactElement {
  return <Badge tone={STATUS_TONE[status] ?? 'muted'}>{status}</Badge>;
}
