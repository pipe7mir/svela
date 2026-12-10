import { randomBytes } from 'node:crypto';

const DEFAULT_SECRET_BYTES = 32;

export function generateHexSecret(bytes = DEFAULT_SECRET_BYTES): string {
  return randomBytes(bytes).toString('hex');
}
