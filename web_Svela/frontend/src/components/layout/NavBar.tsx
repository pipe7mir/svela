import { Settings } from 'lucide-react';
import Link from 'next/link';

import { Logo } from '@/components/brand';
import { Button } from '@/components/ui';
import { ADMIN_HREF, BOOKING_ANCHOR, PUBLIC_NAV_ITEMS } from '@/config';

import { MobileMenu } from './MobileMenu';
import { ServicesMenu } from './ServicesMenu';

import type { ReactElement } from 'react';

/** Navbar flotante tipo cápsula con efecto Liquid Glass. */
export function NavBar(): ReactElement {
  const rest = PUBLIC_NAV_ITEMS.filter((item) => item.label !== 'Servicios');

  return (
    <header className="sticky top-4 z-30 mx-auto max-w-6xl px-4">
      <div className="glass flex items-center justify-between gap-4 rounded-full px-4 py-2 md:px-5">
        <Logo />
        <nav aria-label="Navegación principal" className="hidden items-center gap-1 md:flex">
          <ServicesMenu />
          {rest.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="liquid-transition rounded-full px-4 py-2 text-sm font-medium text-ink-soft hover:bg-white/50 hover:text-ink"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="hidden items-center gap-2 md:flex">
          <Button href={ADMIN_HREF} variant="glass" className="px-4 text-ink-soft">
            <Settings size={16} strokeWidth={1.5} /> Admin
          </Button>
          <Button href={BOOKING_ANCHOR}>Agenda tu cita</Button>
        </div>
        <MobileMenu />
      </div>
    </header>
  );
}
