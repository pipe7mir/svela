import { join } from 'node:path';

import { LOCAL_URLS, TEST_USERS_FILE, TIMEOUTS } from '../config';
import { log, spawnBackground, waitForHttp } from '../lib';
import { loadEnvFile } from './migrate-db';

function printSummary(): void {
  console.log('\n============================================================');
  console.log('  sandravela.co · Entorno local listo');
  console.log('============================================================');
  console.table([
    { Servicio: 'Sitio público', URL: LOCAL_URLS.web },
    { Servicio: 'Panel admin', URL: LOCAL_URLS.admin },
    { Servicio: 'API NestJS', URL: LOCAL_URLS.api },
    { Servicio: 'Swagger', URL: LOCAL_URLS.swagger },
    { Servicio: 'Mailpit UI', URL: LOCAL_URLS.mailpit },
    { Servicio: 'MinIO Console', URL: LOCAL_URLS.minio },
    { Servicio: 'Adminer', URL: LOCAL_URLS.adminer },
  ]);
  console.log('Usuarios de prueba (contraseñas en ' + TEST_USERS_FILE + '):');
  console.table([
    { Rol: 'ADMIN', Correo: 'admin@sandravela.test' },
    { Rol: 'EDITOR', Correo: 'editor@sandravela.test' },
    { Rol: 'EDITOR', Correo: 'marketing@sandravela.test' },
    { Rol: 'INACTIVO', Correo: 'inactivo@sandravela.test' },
  ]);
  console.log('Comandos: pnpm local:down | pnpm local:reset | pnpm local:users\n');
}

export async function run(): Promise<void> {
  const apiEnv = loadEnvFile(join('backend', '.env.local'));
  Object.assign(process.env, apiEnv);

  const child = spawnBackground('pnpm', ['turbo', 'dev']);
  const shutdown = (): void => {
    child.kill('SIGINT');
  };
  process.on('SIGINT', shutdown);
  process.on('SIGTERM', shutdown);

  await Promise.all([
    waitForHttp({
      url: `${LOCAL_URLS.api}/health`,
      timeoutMs: TIMEOUTS.appsReadyMs,
      baseDelayMs: TIMEOUTS.pollBaseMs,
      maxDelayMs: TIMEOUTS.pollMaxMs,
    }),
    waitForHttp({
      url: LOCAL_URLS.web,
      timeoutMs: TIMEOUTS.appsReadyMs,
      baseDelayMs: TIMEOUTS.pollBaseMs,
      maxDelayMs: TIMEOUTS.pollMaxMs,
    }),
  ]);

  log.success('API y Web respondiendo');
  printSummary();
}
