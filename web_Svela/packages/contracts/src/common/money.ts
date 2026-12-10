import { z } from 'zod';

export const CURRENCY_COP = 'COP' as const;

export const MoneySchema = z.object({
  amount: z.number().int().nonnegative(),
  currency: z.literal(CURRENCY_COP).default(CURRENCY_COP),
});

export type Money = z.infer<typeof MoneySchema>;
