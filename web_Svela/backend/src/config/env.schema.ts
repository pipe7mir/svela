import { z } from 'zod';

const DEFAULT_PORT = 3001;
const MIN_SECRET_LENGTH = 16;

export const EnvSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  PORT: z.coerce.number().int().positive().default(DEFAULT_PORT),
  DATABASE_URL: z.string().min(1),
  JWT_ACCESS_SECRET: z.string().min(MIN_SECRET_LENGTH),
  JWT_REFRESH_SECRET: z.string().min(MIN_SECRET_LENGTH),
  API_URL: z.string().url().default('http://localhost:3001'),
  WEB_URL: z.string().url().default('http://localhost:3000'),
  REVALIDATE_SECRET: z.string().min(8).default('dev-revalidate-secret'),
  STORAGE_ENDPOINT: z.string().optional(),
  STORAGE_REGION: z.string().default('auto'),
  STORAGE_BUCKET: z.string().default('sandravela-media'),
  STORAGE_ACCESS_KEY_ID: z.string().optional(),
  STORAGE_SECRET_ACCESS_KEY: z.string().optional(),
  STORAGE_PUBLIC_URL: z.string().default('https://cdn.sandravela.co'),
  // WhatsApp Cloud API & AI Bot
  WHATSAPP_PHONE_NUMBER_ID: z.string().optional(),
  WHATSAPP_ACCESS_TOKEN: z.string().optional(),
  WHATSAPP_VERIFY_TOKEN: z.string().min(8).default('sv-whatsapp-verify-token'),
  WHATSAPP_APP_SECRET: z.string().optional(),
  WHATSAPP_AI_ENABLED: z.coerce.boolean().default(true),
  AI_BOT_API_URL: z.string().url().optional(),
  AI_BOT_API_KEY: z.string().optional(),
  AI_BOT_MODEL: z.string().default('gpt-4o-mini'),
  // Wompi Colombia
  WOMPI_PUBLIC_KEY: z.string().optional(),
  WOMPI_PRIVATE_KEY: z.string().optional(),
  WOMPI_INTEGRITY_SECRET: z.string().optional(),
  WOMPI_EVENTS_SECRET: z.string().optional(),
  WOMPI_ENV: z.enum(['sandbox', 'production']).default('sandbox'),
  // PayPal
  PAYPAL_CLIENT_ID: z.string().optional(),
  PAYPAL_CLIENT_SECRET: z.string().optional(),
  PAYPAL_WEBHOOK_ID: z.string().optional(),
  PAYPAL_ENV: z.enum(['sandbox', 'live']).default('sandbox'),
  PAYPAL_CURRENCY: z.enum(['USD', 'COP']).default('USD'),
  PAYPAL_COP_TO_USD_RATE: z.coerce.number().positive().default(4200),
});

export type EnvConfig = z.infer<typeof EnvSchema>;

export function validateEnv(config: Record<string, unknown>): EnvConfig {
  return EnvSchema.parse(config);
}
