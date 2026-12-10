'use client';

import {
  FileText,
  HeartHandshake,
  HelpCircle,
  Image as ImageIcon,
  Layers,
  LayoutDashboard,
  LogOut,
  MessageSquareQuote,
  Settings,
  Tag,
  UserCog,
  Users,
} from 'lucide-react';
import { motion } from 'motion/react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useState } from 'react';

import { Wordmark } from '@/components/brand';
import { TransitionCurtain } from '@/components/motion';
import { ADMIN_NAV_ITEMS, MOTION_EASING } from '@/config';
import { apiFetch, setAccessToken } from '@/lib/api-client';
import { cn } from '@/lib/cn';

import type { LucideIcon } from 'lucide-react';
import type { ReactElement } from 'react';

const NAV_ICONS: Record<string, LucideIcon> = {
  '/admin': LayoutDashboard,
  '/admin/promociones': Tag,
  '/admin/servicios': HeartHandshake,
  '/admin/planes': Layers,
  '/admin/testimonios': MessageSquareQuote,
  '/admin/blog': FileText,
  '/admin/preguntas': HelpCircle,
  '/admin/medios': ImageIcon,
  '/admin/contactos': Users,
  '/admin/usuarios': UserCog,
  '/admin/ajustes': Settings,
};

export function Sidebar(): ReactElement {
  const pathname = usePathname();
  const router = useRouter();
  const [hoveredHref, setHoveredHref] = useState<string | null>(null);
  const [loggingOut, setLoggingOut] = useState(false);
  const handleLogout = async (): Promise<void> => {
    setLoggingOut(true);
    await apiFetch({ path: '/auth/logout', method: 'POST', auth: true }).catch(() => undefined);
    setAccessToken(null);
    document.cookie = 'sv_admin_session=; path=/admin; max-age=0';
    window.setTimeout(() => { router.push('/admin/login'); }, 750);
  };
  return (
    <>
      <TransitionCurtain visible={loggingOut} message="Cerrando tu sesión de forma segura..." />
      <aside className="sidebar-sage-gradient sticky top-4 m-4 hidden h-[calc(100vh-2rem)] w-64 shrink-0 flex-col justify-between rounded-[32px] p-6 text-white lg:flex">
        <div className="flex min-h-0 flex-col gap-6">
          <Wordmark inverted />
          <nav aria-label="Menú administrador" onMouseLeave={() => { setHoveredHref(null); }} className="flex flex-col gap-1 overflow-y-auto pr-1">
            {ADMIN_NAV_ITEMS.map((item) => {
              const Icon = NAV_ICONS[item.href] ?? LayoutDashboard;
              const highlighted = (hoveredHref ?? pathname) === item.href;
              return (
                <Link key={item.href} href={item.href} onMouseEnter={() => { setHoveredHref(item.href); }} className={cn('relative flex items-center gap-2.5 rounded-2xl px-3.5 py-2.5 text-sm', highlighted ? 'font-semibold text-white' : 'text-white/75')}>
                  {highlighted ? <motion.span layoutId="admin-nav-active" transition={{ type: 'spring', stiffness: 380, damping: 32, ease: MOTION_EASING.smooth }} className="absolute inset-0 rounded-2xl bg-white/18" /> : null}
                  <Icon size={16} strokeWidth={1.5} className="relative z-10" />
                  <span className="relative z-10">{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>
        <button type="button" onClick={() => { void handleLogout(); }} className="flex items-center gap-2.5 rounded-2xl px-3.5 py-2.5 text-sm text-white/75 hover:bg-white/10"><LogOut size={16} strokeWidth={1.5} /> Cerrar sesión</button>
      </aside>
    </>
  );
}
