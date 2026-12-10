'use client';

import { Menu, X } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';

import { Button, Island } from '@/components/ui';
import { BOOKING_ANCHOR, PUBLIC_NAV_ITEMS, SERVICE_SUBMENU } from '@/config';

import type { ReactElement } from 'react';

export function MobileMenu(): ReactElement {
  const [open, setOpen] = useState(false);
  const toggle = (): void => {
    setOpen((prev) => !prev);
  };
  const close = (): void => {
    setOpen(false);
  };

  return (
    <div className="md:hidden">
      <button
        type="button"
        aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
        aria-expanded={open}
        onClick={toggle}
        className="flex h-11 w-11 items-center justify-center rounded-full bg-ink text-white"
      >
        {open ? <X size={18} strokeWidth={1.5} /> : <Menu size={18} strokeWidth={1.5} />}
      </button>
      {open ? (
        <Island size="sm" tone="glass-strong" className="fixed inset-x-4 top-24 z-40">
          <nav aria-label="Menú móvil" className="flex flex-col gap-3">
            {PUBLIC_NAV_ITEMS.map((item) => (
              <Link key={item.href} href={item.href} onClick={close} className="px-3 py-2 font-serif text-xl">
                {item.label}
              </Link>
            ))}
            <div className="flex flex-wrap gap-2 px-3">
              {SERVICE_SUBMENU.map((item) => (
                <Link key={item.href} href={item.href} onClick={close} className="glass rounded-full px-3 py-1.5 text-xs">
                  {item.label}
                </Link>
              ))}
            </div>
            <Button href={BOOKING_ANCHOR} onClick={close}>
              Agenda tu cita
            </Button>
          </nav>
        </Island>
      ) : null}
    </div>
  );
}
