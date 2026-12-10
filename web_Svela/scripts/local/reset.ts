import { createInterface } from 'node:readline/promises';

import { DOCKER_COMPOSE_FILE } from './config';
import { log, runCommand } from './lib';
import { run as migrateDb } from './steps/migrate-db';
import { run as seedData } from './steps/seed-data';
import { run as startDocker } from './steps/start-docker';
import { run as waitHealthy } from './steps/wait-healthy';

async function confirmReset(): Promise<boolean> {
  const rl = createInterface({ input: process.stdin, output: process.stdout });
  const answer = await rl.question('Esto borrará todos los datos locales. Escribe RESET: ');
  rl.close();
  return answer.trim() === 'RESET';
}

async function main(): Promise<void> {
  if (!(await confirmReset())) {
    log.warn('Operación cancelada');
    return;
  }
  runCommand(`docker compose -f ${DOCKER_COMPOSE_FILE} down -v`);
  await startDocker();
  await waitHealthy();
  await migrateDb();
  await seedData(true);
  log.success('Entorno local reiniciado y sembrado');
}

main().catch((error: unknown) => {
  log.error(error instanceof Error ? error.message : String(error));
  process.exit(1);
});
