import { Leaf, Sparkles, Sprout, TreePine } from 'lucide-react';

import { Button } from '@/components/ui';
import { cn } from '@/lib/cn';
import { formatCopPrice } from '@/lib/format';

import type { Plan, Promotion } from '@sandravela/contracts';
import type { ReactElement } from 'react';

export type PlanTone = 'terracota' | 'ocre' | 'oliva';

export interface PlanCardProps {
  plan: Plan;
  tone: PlanTone;
  promo?: Promotion | undefined;
}

const ICONS = { terracota: Sprout, ocre: Leaf, oliva: TreePine } as const;
const ICON_BG = { terracota: 'bg-terracota-cta', ocre: 'bg-[#B9832A]', oliva: 'bg-oliva-dark' } as const;

/** Plan con el mismo lenguaje que el resto: degradado de su color, sin bordes, ícono y elevación al pasar el cursor. */
export function PlanCard({ plan, tone, promo }: PlanCardProps): ReactElement {
  const featured = plan.isFeatured;
  const Icon = ICONS[tone];

  return (
    <article
      className={cn(
        'card-base card-lift relative flex h-full flex-col gap-6 rounded-[32px] p-7',
        `card-${tone}`,
        featured && 'md:-translate-y-4 md:scale-[1.03]',
      )}
    >
      {featured ? (
        <span className="absolute right-5 top-5 flex items-center gap-1 rounded-full bg-white/85 px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-ink">
          <Sparkles size={12} className="text-terracota-cta" /> {promo ? promo.title : 'La más elegida'}
        </span>
      ) : null}
      <span className={cn('flex h-12 w-12 items-center justify-center rounded-2xl text-white shadow-md', ICON_BG[tone])}>
        <Icon size={22} strokeWidth={1.5} />
      </span>
      <div className="flex flex-col gap-2">
        <h3 className="font-serif text-2xl text-ink">{plan.name}</h3>
        <p className="text-sm text-ink-soft">{plan.description}</p>
      </div>
      <p className="font-serif text-4xl text-ink">{formatCopPrice(plan.price.amount)}</p>
      <ul className="flex flex-col gap-2.5 text-sm text-ink-soft">
        {plan.features.map((feat) => (
          <li key={feat} className="flex items-center gap-3">
            <span aria-hidden="true" className={cn('h-1.5 w-1.5 shrink-0 rounded-full', ICON_BG[tone])} />
            {feat}
          </li>
        ))}
      </ul>
      <Button href="/#agenda" variant={featured ? 'primary' : 'light'} className="mt-auto">
        Quiero empezar así
      </Button>
    </article>
  );
}
