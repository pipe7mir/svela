import { QueryProvider } from '@/components/admin';

import type { ReactElement, ReactNode } from 'react';

export default function AdminRootLayout({
  children,
}: Readonly<{ children: ReactNode }>): ReactElement {
  return <QueryProvider>{children}</QueryProvider>;
}
