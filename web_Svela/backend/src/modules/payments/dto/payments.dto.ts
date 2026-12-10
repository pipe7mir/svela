import {
  CapturePayPalOrderSchema,
  CreatePaymentCheckoutSchema,
  PaymentProviderSchema,
  PaymentStatusSchema,
} from '@sandravela/contracts';
import { createZodDto } from 'nestjs-zod';
import { z } from 'zod';

const PaymentFilterQuerySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(20),
  provider: PaymentProviderSchema.optional(),
  status: PaymentStatusSchema.optional(),
});

export class CreatePaymentCheckoutDto extends createZodDto(CreatePaymentCheckoutSchema) {}
export class CapturePayPalOrderDto extends createZodDto(CapturePayPalOrderSchema) {}
export class PaymentFilterQueryDto extends createZodDto(PaymentFilterQuerySchema) {}
