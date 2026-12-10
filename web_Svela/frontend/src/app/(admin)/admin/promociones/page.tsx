import { AdminShell } from '@/components/admin';
import { PromotionsManager } from '@/features/promotions/components/PromotionsManager';

import type { ReactElement } from 'react';

export default function AdminPromotionsPage(): ReactElement {
  return (
    <AdminShell>
      <PromotionsManager />
    </AdminShell>
  );
}
