import { existsSync, readFileSync } from 'node:fs';

import { TEST_USERS_FILE } from './config';
import { log } from './lib';

function main(): void {
  if (!existsSync(TEST_USERS_FILE)) {
    log.warn(`No existe ${TEST_USERS_FILE}. Ejecuta "pnpm local:seed" o "pnpm local:up" primero.`);
    process.exit(1);
  }
  console.log(readFileSync(TEST_USERS_FILE, 'utf8'));
}

main();
