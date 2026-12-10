import { VisitTracker } from '@/components/analytics/VisitTracker';
import {
  BackgroundBlobs,
  Footer,
  MobileActionBar,
  NavBar,
  WhatsAppFab,
} from '@/components/layout';
import { CurtainIntro } from '@/components/motion';
import { PromoPill } from '@/components/patterns';
import { getActivePromotions, getPublicSettings } from '@/features/public-data';

import type { ReactElement, ReactNode } from 'react';

export const revalidate = 60;

export default async function SiteLayout({
  children,
}: Readonly<{ children: ReactNode }>): Promise<ReactElement> {
  const [settings, topbarPromos] = await Promise.all([
    getPublicSettings(),
    getActivePromotions('topbar'),
  ]);

  return (
    <>
      <VisitTracker />
      <BackgroundBlobs />
      <CurtainIntro enabled={settings.curtainEnabled} />
      <NavBar />
      <PromoPill promo={topbarPromos[0] ?? null} />
      <main>{children}</main>
      <Footer settings={settings} />
      <WhatsAppFab whatsapp={settings.whatsapp} />
      <MobileActionBar whatsapp={settings.whatsapp} />
    </>
  );
}
