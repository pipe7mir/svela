import type { Settings as PrismaSettings } from '@prisma/client';
import type { Seo, Settings, SocialLinks } from '@sandravela/contracts';

export function toSettingsContract(entity: PrismaSettings): Settings {
  return {
    whatsapp: entity.whatsapp,
    city: entity.city,
    modality: entity.modality,
    schedule: entity.schedule,
    socials: entity.socials as unknown as SocialLinks,
    curtainEnabled: entity.curtainEnabled,
    seo: entity.seo as unknown as Seo,
  };
}
