import { z } from 'zod';

export const PaymentProviderSchema = z.enum(['wompi', 'paypal']);
export const PaymentStatusSchema = z.enum([
  'pending',
  'approved',
  'declined',
  'voided',
  'error',
  'refunded',
]);
export const BookingStatusSchema = z.enum(['pending_deposit', 'confirmed', 'cancelled']);

export const CreatePaymentCheckoutSchema = z
  .object({
    provider: PaymentProviderSchema,
    leadId: z.string().uuid().optional(),
    serviceId: z.string().uuid().optional(),
    planId: z.string().uuid().optional(),
    customerName: z.string().min(2).max(120),
    customerEmail: z.string().email().max(160),
    appointmentSlot: z.string().min(4).max(120).optional(),
    promotionCode: z.string().min(2).max(40).optional(),
    idempotencyKey: z.string().min(8).max(120).optional(),
    redirectUrl: z.string().url().optional(),
  })
  .refine((data) => Boolean(data.serviceId ?? data.planId), {
    message: 'Debes seleccionar un servicio o un plan para calcular el anticipo del 50%',
  });

export const CapturePayPalOrderSchema = z.object({
  orderId: z.string().min(4).max(100),
  reference: z.string().min(6).max(100),
});

export const PaymentCheckoutResponseSchema = z.object({
  transactionId: z.string().uuid(),
  reference: z.string(),
  provider: PaymentProviderSchema,
  status: PaymentStatusSchema,
  currency: z.string(),
  totalAmount: z.number().int().positive(),
  depositAmount: z.number().int().positive(),
  depositPercentage: z.literal(50),
  checkoutUrl: z.string().nullable(),
  wompiParams: z
    .object({
      publicKey: z.string(),
      currency: z.string(),
      amountInCents: z.number().int().positive(),
      reference: z.string(),
      integritySignature: z.string(),
      redirectUrl: z.string(),
    })
    .optional(),
  paypalOrderId: z.string().optional(),
});

export const PaymentTransactionItemSchema = z.object({
  id: z.string().uuid(),
  reference: z.string(),
  provider: PaymentProviderSchema,
  providerTxId: z.string().nullable(),
  leadId: z.string().uuid().nullable(),
  serviceId: z.string().uuid().nullable(),
  planId: z.string().uuid().nullable(),
  currency: z.string(),
  totalAmount: z.number().int(),
  depositAmount: z.number().int(),
  depositPercentage: z.number().int(),
  status: PaymentStatusSchema,
  customerName: z.string(),
  customerEmail: z.string(),
  paidAt: z.string().datetime().nullable(),
  createdAt: z.string().datetime(),
});

export const PaymentsConfigStatusSchema = z.object({
  depositPercentage: z.literal(50),
  wompiReady: z.boolean(),
  wompiEnv: z.enum(['sandbox', 'production']),
  paypalReady: z.boolean(),
  paypalEnv: z.enum(['sandbox', 'live']),
});

export type PaymentProvider = z.infer<typeof PaymentProviderSchema>;
export type PaymentStatus = z.infer<typeof PaymentStatusSchema>;
export type BookingStatus = z.infer<typeof BookingStatusSchema>;
export type CreatePaymentCheckout = z.infer<typeof CreatePaymentCheckoutSchema>;
export type CapturePayPalOrder = z.infer<typeof CapturePayPalOrderSchema>;
export type PaymentCheckoutResponse = z.infer<typeof PaymentCheckoutResponseSchema>;
export type PaymentTransactionItem = z.infer<typeof PaymentTransactionItemSchema>;
export type PaymentsConfigStatus = z.infer<typeof PaymentsConfigStatusSchema>;
