import { join } from 'node:path';

import { log, runCommand } from '../lib';
import { loadEnvFile } from './migrate-db';

export async function run(force = false): Promise<void> {
  const apiEnv = loadEnvFile(join('backend', '.env.local'));
  const env: NodeJS.ProcessEnv = {
    ...apiEnv,
    SEED_ONLY_IF_EMPTY: force ? '0' : '1',
  };
  runCommand('pnpm --filter @sandravela/api exec tsx prisma/seed/index.ts', env);
  log.success('Datos de prueba listos');
}
