'use client';

import { ExternalLink } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { ADMIN_NAV_ITEMS } from '@/config';
import { cn } from '@/lib/cn';

import type { ReactElement } from 'react';

export function AdminTopBar(): ReactElement {
  const pathname = usePathname();

  return (
    <header className="liquid-glass mb-6 flex flex-wrap items-center justify-between gap-3 rounded-full px-5 py-2.5">
      <div className="flex items-center gap-2 overflow-x-auto lg:hidden">
        {ADMIN_NAV_ITEMS.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              'whitespace-nowrap rounded-full px-3 py-1 text-xs font-medium',
              pathname === item.href ? 'bg-terracota-cta text-white' : 'text-ink-soft',
            )}
          >
            {item.label}
          </Link>
        ))}
      </div>
      <span className="hidden text-xs font-medium text-muted lg:inline">
        Panel de gestión · sandravela.co
      </span>
      <Link
        href="/"
        target="_blank"
        className="inline-flex items-center gap-1.5 rounded-full bg-white/70 px-3.5 py-1.5 text-xs font-semibold text-terracota-cta hover:bg-white"
      >
        Ver sitio en vivo
        <ExternalLink size={13} strokeWidth={1.5} />
      </Link>
    </header>
  );
}
