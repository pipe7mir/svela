import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

import { LOCAL_URLS } from '../config';
import { generateHexSecret, log } from '../lib';

function buildApiEnv(revalidateSecret: string): string {
  const template = existsSync('.env.example') ? readFileSync('.env.example', 'utf8') : '';
  const overrides = [
    'NODE_ENV=development',
    'PORT=4000',
    'DATABASE_URL="postgresql://sandravela:sandravela_dev@localhost:5432/sandravela?schema=public"',
    `JWT_ACCESS_SECRET=${generateHexSecret()}`,
    `JWT_REFRESH_SECRET=${generateHexSecret()}`,
    `API_URL=${LOCAL_URLS.api}`,
    `WEB_URL=${LOCAL_URLS.web}`,
    `REVALIDATE_SECRET=${revalidateSecret}`,
    'STORAGE_ENDPOINT=http://localhost:9000',
    'STORAGE_REGION=us-east-1',
    'STORAGE_BUCKET=sandravela-media',
    'STORAGE_ACCESS_KEY_ID=minioadmin',
    'STORAGE_SECRET_ACCESS_KEY=minioadmin',
    'STORAGE_PUBLIC_URL=http://localhost:9000/sandravela-media',
    'SMTP_HOST=localhost',
    'SMTP_PORT=1025',
  ];
  return `# Generado desde .env.example\n# Base template lines: ${String(template.split('\n').length)}\n${overrides.join('\n')}\n`;
}

function buildWebEnv(revalidateSecret: string): string {
  return [
    `NEXT_PUBLIC_API_URL=${LOCAL_URLS.api}`,
    `API_URL=${LOCAL_URLS.api}`,
    `REVALIDATE_SECRET=${revalidateSecret}`,
  ].join('\n') + '\n';
}

export async function run(): Promise<void> {
  const apiEnvPath = join('backend', '.env.local');
  const webEnvPath = join('frontend', '.env.local');
  const sharedRevalidateSecret = generateHexSecret(16);

  if (!existsSync(apiEnvPath)) {
    writeFileSync(apiEnvPath, buildApiEnv(sharedRevalidateSecret), 'utf8');
    log.success('Creado backend/.env.local');
  } else {
    log.info('backend/.env.local ya existe (no se sobrescribe)');
  }

  if (!existsSync(webEnvPath)) {
    writeFileSync(webEnvPath, buildWebEnv(sharedRevalidateSecret), 'utf8');
    log.success('Creado frontend/.env.local');
  } else {
    log.info('frontend/.env.local ya existe (no se sobrescribe)');
  }
}
