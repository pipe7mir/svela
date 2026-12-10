import type { HomeContent as PrismaHomeContent } from '@prisma/client';
import type { HomeContent, Image } from '@sandravela/contracts';

export function toHomeContentContract(entity: PrismaHomeContent): HomeContent {
  return {
    heroTitle: entity.heroTitle,
    heroSubtitle: entity.heroSubtitle,
    heroCtaLabel: entity.heroCtaLabel,
    ...(entity.heroImage !== null ? { heroImage: entity.heroImage as unknown as Image } : {}),
    bioTitle: entity.bioTitle,
    bioContent: entity.bioContent,
  };
}
