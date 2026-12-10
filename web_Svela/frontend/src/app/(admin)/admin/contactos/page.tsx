import { AdminShell } from '@/components/admin';
import { LeadsManager } from '@/features/leads/components/LeadsManager';

import type { ReactElement } from 'react';

export default function AdminLeadsPage(): ReactElement {
  return (
    <AdminShell>
      <LeadsManager />
    </AdminShell>
  );
}
