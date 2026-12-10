import { Heading, Island, Text } from '@/components/ui';
import { buildPageMetadata } from '@/config';
import { getPublicHome, getPublicSettings } from '@/features/public-data';
import { AboutSplit, CtaFinal } from '@/sections';

import type { Metadata } from 'next';
import type { ReactElement } from 'react';

export const metadata: Metadata = buildPageMetadata({
  title: 'Sobre mí',
  description: 'Formación, enfoque clínico y experiencia de Sandra Vela.',
  path: '/sobre-mi',
});

export default async function AboutPage(): Promise<ReactElement> {
  const [home, settings] = await Promise.all([getPublicHome(), getPublicSettings()]);

  return (
    <div className="mx-auto mt-10 max-w-6xl px-4">
      <Island size="lg" tone="glass-strong">
        <Heading as="h1" size="section">
          {home.bioTitle}
        </Heading>
        <Text className="mt-4">{home.bioContent}</Text>
      </Island>
      <AboutSplit home={home} />
      <CtaFinal whatsapp={settings.whatsapp} />
    </div>
  );
}
