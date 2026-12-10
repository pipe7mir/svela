import { log } from './lib';
import { run as buildPackages } from './steps/build-packages';
import { run as checkPrerequisites } from './steps/check-prerequisites';
import { run as ensureEnv } from './steps/ensure-env';
import { run as migrateDb } from './steps/migrate-db';
import { run as seedData } from './steps/seed-data';
import { run as startApps } from './steps/start-apps';
import { run as startDocker } from './steps/start-docker';
import { run as waitHealthy } from './steps/wait-healthy';

async function main(): Promise<void> {
  log.step(1, 'Verificando requisitos y puertos');
  await checkPrerequisites();
  log.step(2, 'Verificando archivos .env.local');
  await ensureEnv();
  log.step(3, 'Iniciando infraestructura Docker');
  await startDocker();
  log.step(4, 'Esperando servicios saludables');
  await waitHealthy();
  log.step(5, 'Compilando contratos y aplicando migraciones');
  await buildPackages();
  await migrateDb();
  log.step(6, 'Sembrando datos de prueba');
  await seedData(false);
  log.step(7, 'Iniciando aplicaciones (api + web)');
  await startApps();
}

main().catch((error: unknown) => {
  log.error(error instanceof Error ? error.message : String(error));
  process.exit(1);
});
