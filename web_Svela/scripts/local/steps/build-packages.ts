import { existsSync } from 'node:fs';

import { log, runCommand } from '../lib';

export async function run(): Promise<void> {
  if (!existsSync('node_modules')) {
    log.info('Instalando dependencias con pnpm...');
    runCommand('pnpm install');
  }
  runCommand('pnpm --filter @sandravela/contracts build');
  log.success('Paquetes compartidos compilados');
}
