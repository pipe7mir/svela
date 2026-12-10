import { AdminShell } from '@/components/admin';
import { UsersManager } from '@/features/users/UsersManager';

import type { ReactElement } from 'react';

export default function AdminUsersPage(): ReactElement {
  return (
    <AdminShell>
      <UsersManager />
    </AdminShell>
  );
}
