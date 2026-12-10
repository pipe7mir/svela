import { Marquee } from '@/components/motion';
import { JsonLd } from '@/components/seo/JsonLd';
import { buildPageMetadata, MARQUEE_WORDS, SITE_CONFIG } from '@/config';
import {
  getActivePromotions,
  getPublicFaqs,
  getPublicHome,
  getPublicPlans,
  getPublicPosts,
  getPublicServices,
  getPublicSettings,
  getPublicTestimonials,
} from '@/features/public-data';
import {
  AboutSplit,
  BentoFinal,
  BookingSection,
  CtaFinal,
  HeroBento,
  IdentifySection,
  PlansGrid,
  ReadingsSection,
} from '@/sections';

import type { Metadata } from 'next';
import type { ReactElement } from 'react';

export const metadata: Metadata = buildPageMetadata({
  title: 'Psicóloga clínica, presencial y online',
  description:
    'Un espacio seguro para hablar de lo que sientes. Terapia individual, de pareja y para la ansiedad, presencial y online.',
  path: '/',
});

export default async function HomePage(): Promise<ReactElement> {
  const [home, settings, services, plans, promos, faqs, posts, testimonials] = await Promise.all([
    getPublicHome(),
    getPublicSettings(),
    getPublicServices(),
    getPublicPlans(),
    getActivePromotions('plans'),
    getPublicFaqs(),
    getPublicPosts(1, 6),
    getPublicTestimonials(),
  ]);

  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Psychologist',
          name: SITE_CONFIG.fullTitle,
          url: SITE_CONFIG.domain,
          email: SITE_CONFIG.email,
          address: { '@type': 'PostalAddress', addressLocality: settings.city, addressCountry: 'CO' },
        }}
      />
      <HeroBento home={home} settings={settings} />
      <Marquee words={MARQUEE_WORDS} />
      <IdentifySection services={services} whatsapp={settings.whatsapp} />
      <BookingSection services={services} />
      <AboutSplit home={home} />
      <PlansGrid plans={plans} promo={promos[0]} />
      <ReadingsSection posts={posts.items} />
      <BentoFinal faqs={faqs} testimonials={testimonials} />
      <CtaFinal whatsapp={settings.whatsapp} />
    </>
  );
}
