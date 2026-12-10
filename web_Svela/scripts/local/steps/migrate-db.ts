import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { log, runCommand } from '../lib';

export function loadEnvFile(filePath: string): NodeJS.ProcessEnv {
  const raw = readFileSync(filePath, 'utf8');
  const parsed: Record<string, string> = {};
  for (const line of raw.split('\n')) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) {
      continue;
    }
    const eqIndex = trimmed.indexOf('=');
    if (eqIndex > 0) {
      const key = trimmed.slice(0, eqIndex).trim();
      const val = trimmed.slice(eqIndex + 1).trim().replace(/^"|"$/g, '');
      parsed[key] = val;
    }
  }
  return { ...process.env, ...parsed };
}

export async function run(): Promise<void> {
  const env = loadEnvFile(join('backend', '.env.local'));
  runCommand('pnpm --filter @sandravela/api exec prisma generate', env);
  runCommand('pnpm --filter @sandravela/api exec prisma migrate deploy', env);
  log.success('Migraciones de base de datos aplicadas');
}
