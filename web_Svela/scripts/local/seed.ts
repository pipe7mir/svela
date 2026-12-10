import { log } from './lib';
import { run as seedData } from './steps/seed-data';

async function main(): Promise<void> {
  await seedData(true);
}

main().catch((error: unknown) => {
  log.error(error instanceof Error ? error.message : String(error));
  process.exit(1);
});
