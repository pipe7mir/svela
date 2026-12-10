'use client';

import Link from 'next/link';
import { useEffect } from 'react';

import { trackGaEvent, trackPromoBackend } from '@/lib/analytics';
import { getApiUrl } from '@/lib/api-client';

import type { Promotion } from '@sandravela/contracts';
import type { ReactElement } from 'react';

export interface PromoPillProps {
  promo: Promotion | null;
}

export function PromoPill({ promo }: PromoPillProps): ReactElement | null {
  useEffect(() => {
    if (!promo) {
      return;
    }
    trackGaEvent('promo_view', { id: promo.id, placement: 'topbar' });
    trackPromoBackend(getApiUrl(), promo.id, 'view');
  }, [promo]);

  if (!promo) {
    return null;
  }

  const cleanTitle = promo.title.replace(/\s*\[PRUEBA\]/gi, '');
  const handleClick = (): void => {
    trackGaEvent('promo_click', { id: promo.id, placement: 'topbar' });
    trackPromoBackend(getApiUrl(), promo.id, 'click');
  };

  return (
    <div className="mx-auto mt-2.5 flex max-w-6xl justify-center px-4">
      <Link
        href="/promociones"
        onClick={handleClick}
        className="liquid-glass inline-flex items-center gap-2 rounded-full px-5 py-1.5 text-xs text-ink"
      >
        <span className="font-medium text-terracota-cta">Este mes</span>
        <span aria-hidden="true">•</span>
        <span className="font-medium">{cleanTitle}</span>
        <span aria-hidden="true">•</span>
        <span className="font-semibold text-terracota-cta underline">{promo.ctaLabel}</span>
      </Link>
    </div>
  );
}
