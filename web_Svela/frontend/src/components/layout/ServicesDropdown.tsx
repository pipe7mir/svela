'use client';

import { ChevronDown } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import Link from 'next/link';
import { useState } from 'react';

import { MOTION_EASING, SERVICES_DROPDOWN_ITEMS } from '@/config';
import { cn } from '@/lib/cn';

import type { ReactElement } from 'react';

const DROPDOWN_MOTION = {
  initial: { opacity: 0, y: 6, scale: 0.97 },
  animate: { opacity: 1, y: 0, scale: 1 },
  exit: { opacity: 0, y: 6, scale: 0.97 },
  transition: { duration: 0.2, ease: MOTION_EASING.smooth },
} as const;

export function ServicesDropdown(): ReactElement {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative" onMouseEnter={() => { setOpen(true); }} onMouseLeave={() => { setOpen(false); }}>
      <button
        type="button"
        aria-expanded={open}
        onClick={() => { setOpen((prev) => !prev); }}
        className={cn(
          'inline-flex items-center gap-1 rounded-full px-3.5 py-1.5 text-sm font-medium',
          open ? 'bg-white/65 text-ink shadow-sm' : 'text-ink-soft hover:text-ink',
        )}
      >
        Servicios
        <ChevronDown size={14} strokeWidth={1.5} />
      </button>
      <AnimatePresence>
        {open ? (
          <motion.div
            {...DROPDOWN_MOTION}
            className="liquid-glass absolute left-0 top-full mt-2 flex w-52 flex-col gap-1 rounded-3xl p-2"
          >
            {SERVICES_DROPDOWN_ITEMS.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => { setOpen(false); }}
                className="rounded-2xl px-3.5 py-2 text-sm text-ink hover:bg-white/60"
              >
                {item.label}
              </Link>
            ))}
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
