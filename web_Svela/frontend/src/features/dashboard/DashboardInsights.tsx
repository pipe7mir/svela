import { ArrowUpRight } from 'lucide-react';
import Link from 'next/link';

import { Heading, Island, Text } from '@/components/ui';

import { BreakdownCard } from './BreakdownCard';
import { TrafficChartCard } from './TrafficChartCard';

import type { DashboardStats } from '@sandravela/contracts';
import type { ReactElement } from 'react';

const DEFAULT_DEVICES = ['desktop', 'mobile', 'tablet'] as const;
const DEFAULT_COUNTRIES = ['CO', 'Local / Directo'] as const;

const QUICK_ACTIONS = [
  { label: 'Crear o probar promoción', href: '/admin/promociones' },
  { label: 'Revisar contactos nuevos', href: '/admin/contactos' },
  { label: 'Actualizar servicios y precios', href: '/admin/servicios' },
  { label: 'Configurar WhatsApp y cortina', href: '/admin/ajustes' },
] as const;

export function DashboardInsights({ stats }: { stats: DashboardStats }): ReactElement {
  const topLabel = stats.topPromotion
    ? `${stats.topPromotion.title} (${String(stats.topPromotion.usesCount)} interacciones)`
    : 'Sin interacciones registradas aún.';

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <TrafficChartCard stats={stats} />
      <BreakdownCard title="Visitas por dispositivo" items={stats.visitsByDevice} defaultKeys={DEFAULT_DEVICES} total={stats.totalVisits} barToneClass="bg-oliva" />
      <BreakdownCard title="Visitas por país / origen" items={stats.visitsByCountry} defaultKeys={DEFAULT_COUNTRIES} total={stats.totalVisits} barToneClass="bg-terracota-cta" />
      <Island size="md" tone="glass-strong" className="flex flex-col justify-between gap-4 rounded-[32px]">
        <div>
          <Heading as="h2" size="sub">Promoción destacada</Heading>
          <Text size="sm" tone="muted" className="mt-1">{topLabel}</Text>
        </div>
        <div className="flex flex-col gap-2">
          {QUICK_ACTIONS.map((action) => (
            <Link key={action.href} href={action.href} className="flex items-center justify-between rounded-2xl bg-white/55 px-4 py-2 text-sm font-medium text-ink hover:bg-white/85">
              {action.label}
              <ArrowUpRight size={15} strokeWidth={1.5} className="text-terracota-cta" />
            </Link>
          ))}
        </div>
      </Island>
    </div>
  );
}
