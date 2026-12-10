import { PrismaClient } from '@prisma/client';

import { seedContent } from './content.seed';
import { seedMediaFixtures } from './fixtures.seed';
import { assertLocalSeedSafe } from './guard';
import { seedLeads } from './leads.seed';
import { seedPromotions } from './promotions.seed';
import { seedServicesAndPlans } from './services.seed';
import { seedSettingsAndHome } from './settings.seed';
import { seedUsers } from './users.seed';

const prisma = new PrismaClient();

async function main(): Promise<void> {
  assertLocalSeedSafe();

  if (process.env.SEED_ONLY_IF_EMPTY === '1' && (await prisma.user.count()) > 0) {
    console.log('[seed] Base de datos ya contiene usuarios; omitiendo siembra automática.');
    return;
  }

  await seedUsers(prisma);
  await seedSettingsAndHome(prisma);
  await seedServicesAndPlans(prisma);
  await seedPromotions(prisma);
  await seedContent(prisma);
  await seedLeads(prisma);
  await seedMediaFixtures(prisma);
  console.log('[seed] Datos y usuarios de prueba sembrados correctamente.');
}

main()
  .catch((error: unknown) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
