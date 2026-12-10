import { AdminShell } from '@/components/admin';
import { DashboardOverview } from '@/features/dashboard/DashboardOverview';

import type { ReactElement } from 'react';

export default function AdminDashboardPage(): ReactElement {
  return (
    <AdminShell>
      <DashboardOverview />
    </AdminShell>
  );
}
