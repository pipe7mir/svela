import { createHash, randomBytes } from 'node:crypto';

import type { PaymentTransaction, PromotionType } from '@prisma/client';
import type { PaymentTransactionItem } from '@sandravela/contracts';

const DEPOSIT_RATIO = 0.5;
const MIN_TOTAL_AMOUNT = 2000;

export function generatePaymentReference(): string {
  const token = randomBytes(6).toString('hex').toUpperCase();
  return `SV-${String(Date.now())}-${token}`;
}

export function hashPayload(raw: Buffer | string | undefined): string {
  return createHash('sha256').update(raw ?? '').digest('hex');
}

export function calculateDepositAmounts(
  basePrice: number,
  discountType?: PromotionType,
  discountValue?: number,
): { totalAmount: number; depositAmount: number; depositPercentage: 50 } {
  let discounted = basePrice;
  if (discountType === 'percentage' && discountValue !== undefined) {
    discounted = Math.round(basePrice * (1 - Math.min(Math.max(discountValue, 0), 90) / 100));
  } else if (discountType === 'fixed' && discountValue !== undefined) {
    discounted = Math.round(basePrice - Math.max(discountValue, 0));
  }
  const totalAmount = Math.max(discounted, MIN_TOTAL_AMOUNT);
  const depositAmount = Math.ceil(totalAmount * DEPOSIT_RATIO);
  return { totalAmount, depositAmount, depositPercentage: 50 };
}

export function toPaymentTransactionContract(row: PaymentTransaction): PaymentTransactionItem {
  return {
    id: row.id,
    reference: row.reference,
    provider: row.provider,
    providerTxId: row.providerTxId,
    leadId: row.leadId,
    serviceId: row.serviceId,
    planId: row.planId,
    currency: row.currency,
    totalAmount: row.totalAmount,
    depositAmount: row.depositAmount,
    depositPercentage: row.depositPercentage,
    status: row.status,
    customerName: row.customerName,
    customerEmail: row.customerEmail,
    paidAt: row.paidAt?.toISOString() ?? null,
    createdAt: row.createdAt.toISOString(),
  };
}
