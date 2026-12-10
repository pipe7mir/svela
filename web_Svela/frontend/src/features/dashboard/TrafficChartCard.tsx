import { Heading, Island, Text } from '@/components/ui';

import type { DashboardStats } from '@sandravela/contracts';
import type { ReactElement } from 'react';

const CHART_HEIGHT = 120;
const BAR_WIDTH = 44;

function buildSeries(stats: DashboardStats): Array<{ label: string; value: number; fill: string }> {
  return [
    { label: 'Visitas', value: stats.totalVisits, fill: '#7f8f5a' },
    { label: 'Vistas Promo', value: stats.promotionViews, fill: '#d9a441' },
    { label: 'Clics Promo', value: stats.promotionClicks, fill: '#c97b5e' },
    { label: 'Contactos', value: stats.leadsThisMonth, fill: '#a9543a' },
  ];
}

export function TrafficChartCard({ stats }: { stats: DashboardStats }): ReactElement {
  const series = buildSeries(stats);
  const maxVal = Math.max(1, ...series.map((s) => s.value));

  return (
    <Island size="md" tone="glass-strong" className="flex flex-col gap-4 rounded-[32px]">
      <div className="flex items-baseline justify-between">
        <Heading as="h2" size="sub">Actividad general</Heading>
        <Text as="span" size="sm" tone="muted">Datos en tiempo real</Text>
      </div>
      <svg viewBox="0 0 360 155" className="w-full" role="img" aria-label="Gráfico de actividad">
        <line x1="20" y1="125" x2="340" y2="125" stroke="rgba(35,32,29,0.15)" strokeWidth="1" />
        <line x1="20" y1="70" x2="340" y2="70" stroke="rgba(35,32,29,0.08)" strokeDasharray="4 4" />
        {series.map((bar, idx) => {
          const x = 42 + idx * 78;
          const h = Math.max(4, Math.round((bar.value / maxVal) * (CHART_HEIGHT - 16)));
          const y = 125 - h;
          return (
            <g key={bar.label}>
              <rect x={x} y={y} width={BAR_WIDTH} height={h} rx="10" fill={bar.fill} opacity="0.9" />
              <text x={x + BAR_WIDTH / 2} y={y - 6} textAnchor="middle" fontSize="11" fill="#23201d">{String(bar.value)}</text>
              <text x={x + BAR_WIDTH / 2} y={144} textAnchor="middle" fontSize="10" fill="#625c55">{bar.label}</text>
            </g>
          );
        })}
      </svg>
    </Island>
  );
}
