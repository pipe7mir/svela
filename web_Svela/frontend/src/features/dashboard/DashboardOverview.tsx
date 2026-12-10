'use client';

import { useQuery } from '@tanstack/react-query';
import { Eye, Mail, MousePointerClick, TrendingUp, Users } from 'lucide-react';

import { StatIsland } from '@/components/patterns';
import { Button, Heading, Island, Text } from '@/components/ui';
import { apiFetch } from '@/lib/api-client';

import { DashboardInsights } from './DashboardInsights';

import type { DashboardStats } from '@sandravela/contracts';
import type { ReactElement } from 'react';

export function DashboardOverview(): ReactElement {
  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ['admin', 'dashboard'],
    queryFn: () => apiFetch<DashboardStats>({ path: '/admin/dashboard', auth: true }),
    refetchInterval: 15_000,
  });

  if (isError) {
    return (
      <Island size="md" tone="glass-strong" className="flex flex-col gap-3 rounded-[32px]">
        <Text tone="ink">No se pudieron cargar las métricas. Verifica tu sesión.</Text>
        <div className="flex gap-3">
          <Button onClick={() => { void refetch(); }}>Reintentar</Button>
          <Button href="/admin/login" variant="glass">Iniciar sesión</Button>
        </div>
      </Island>
    );
  }
  if (isLoading || !data) {
    return <Island size="md" tone="glass"><Text tone="muted">Cargando métricas en tiempo real...</Text></Island>;
  }
  const ctr = data.promotionViews > 0 ? (data.promotionClicks / data.promotionViews) * 100 : 0;

  return (
    <div className="flex flex-col gap-6">
      <Heading as="h1" size="section">Panel general</Heading>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        <StatIsland icon={<Users size={18} strokeWidth={1.5} />} value={String(data.totalVisits)} label="Visitas totales" />
        <StatIsland icon={<Eye size={18} strokeWidth={1.5} />} value={String(data.promotionViews)} label="Vistas promo" />
        <StatIsland icon={<MousePointerClick size={18} strokeWidth={1.5} />} value={String(data.promotionClicks)} label="Clics promo" />
        <StatIsland icon={<TrendingUp size={18} strokeWidth={1.5} />} value={`${ctr.toFixed(1)}%`} label="Conversión (CTR)" />
        <StatIsland icon={<Mail size={18} strokeWidth={1.5} />} value={String(data.leadsThisMonth)} label="Contactos mes" />
      </div>
      <DashboardInsights stats={data} />
    </div>
  );
}
