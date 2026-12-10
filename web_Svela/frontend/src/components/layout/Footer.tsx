import Link from 'next/link';

import { Wordmark } from '@/components/brand';
import { CrisisNote } from '@/components/patterns';
import { Island, Text } from '@/components/ui';
import { LEGAL_NAV_ITEMS, SITE_CONFIG } from '@/config';
import { buildWhatsappUrl } from '@/lib/whatsapp';

import type { Settings } from '@sandravela/contracts';
import type { ReactElement } from 'react';

export interface FooterProps {
  settings: Settings;
}

export function Footer({ settings }: FooterProps): ReactElement {
  const whatsappHref = buildWhatsappUrl(settings.whatsapp);

  return (
    <Island as="footer" size="lg" tone="soft" className="mx-auto mb-24 mt-16 max-w-6xl px-6 md:mb-12">
      <div className="grid gap-8 md:grid-cols-3">
        <div className="flex flex-col gap-3">
          <Wordmark />
          <Text size="sm" tone="muted">
            Psicóloga clínica · {settings.modality}
          </Text>
        </div>
        <div className="flex flex-col gap-2 text-sm">
          <a href={`mailto:${SITE_CONFIG.email}`} className="text-ink hover:underline">
            {SITE_CONFIG.email}
          </a>
          <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="text-ink">
            WhatsApp: {settings.whatsapp}
          </a>
          <span className="text-ink-soft">{settings.schedule}</span>
        </div>
        <nav aria-label="Enlaces legales" className="flex flex-col gap-2 text-sm">
          {LEGAL_NAV_ITEMS.map((item) => (
            <Link key={item.href} href={item.href} className="text-ink-soft hover:text-ink">
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
      <CrisisNote className="mt-8" />
    </Island>
  );
}
