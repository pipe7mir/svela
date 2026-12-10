import { Injectable } from '@nestjs/common';

import { PrismaService } from '../../prisma';

import type { PaginatedResult } from '../../prisma';
import type {
  PaymentProvider,
  PaymentStatus,
  PaymentTransaction,
  PaymentWebhookEvent,
  Prisma,
  Promotion,
} from '@prisma/client';

@Injectable()
export class PaymentsRepository {
  public constructor(private readonly prisma: PrismaService) {}

  public async findByIdempotencyKey(idempotencyKey: string): Promise<PaymentTransaction | null> {
    return this.prisma.paymentTransaction.findUnique({ where: { idempotencyKey } });
  }

  public async findByReference(reference: string): Promise<PaymentTransaction | null> {
    return this.prisma.paymentTransaction.findFirst({ where: { reference, deletedAt: null } });
  }

  public async createTransaction(data: Prisma.PaymentTransactionCreateInput): Promise<PaymentTransaction> {
    return this.prisma.paymentTransaction.create({ data });
  }

  public async findServicePrice(id: string): Promise<{ priceAmount: number; priceCurrency: string; title: string } | null> {
    return this.prisma.service.findFirst({
      where: { id, isActive: true, deletedAt: null },
      select: { priceAmount: true, priceCurrency: true, title: true },
    });
  }

  public async findPlanPrice(id: string): Promise<{ priceAmount: number; priceCurrency: string; name: string } | null> {
    return this.prisma.plan.findFirst({
      where: { id, isActive: true, deletedAt: null },
      select: { priceAmount: true, priceCurrency: true, name: true },
    });
  }

  public async findActivePromotion(code: string): Promise<Promotion | null> {
    const now = new Date();
    return this.prisma.promotion.findFirst({
      where: { code: code.trim(), status: 'active', startsAt: { lte: now }, endsAt: { gte: now }, deletedAt: null },
    });
  }

  public async findWebhookEvent(eventId: string): Promise<PaymentWebhookEvent | null> {
    return this.prisma.paymentWebhookEvent.findUnique({ where: { eventId } });
  }

  public async recordWebhookEvent(input: {
    provider: PaymentProvider;
    eventId: string;
    eventType: string;
    signatureValid: boolean;
    payloadHash: string;
  }): Promise<PaymentWebhookEvent> {
    return this.prisma.paymentWebhookEvent.create({ data: input });
  }

  public async markWebhookProcessed(id: string): Promise<void> {
    await this.prisma.paymentWebhookEvent.update({ where: { id }, data: { processedAt: new Date() } });
  }

  public async applyPaymentOutcome(input: {
    reference: string;
    status: PaymentStatus;
    providerTxId?: string | undefined;
  }): Promise<PaymentTransaction | null> {
    return this.prisma.$transaction(async (tx) => {
      const current = await tx.paymentTransaction.findFirst({ where: { reference: input.reference, deletedAt: null } });
      if (!current) {
        return null;
      }
      if (current.status === 'approved' && input.status !== 'refunded') {
        return current;
      }
      const updated = await tx.paymentTransaction.update({
        where: { id: current.id },
        data: {
          status: input.status,
          ...(input.providerTxId ? { providerTxId: input.providerTxId } : {}),
          ...(input.status === 'approved' ? { paidAt: new Date() } : {}),
        },
      });
      if (input.status === 'approved' && updated.leadId) {
        await tx.lead.update({ where: { id: updated.leadId }, data: { bookingStatus: 'confirmed', confirmedAt: new Date() } });
      }
      return updated;
    });
  }

  public async listPaginated(input: {
    page: number;
    limit: number;
    provider?: PaymentProvider | undefined;
    status?: PaymentStatus | undefined;
  }): Promise<PaginatedResult<PaymentTransaction>> {
    const where: Prisma.PaymentTransactionWhereInput = {
      deletedAt: null,
      ...(input.provider ? { provider: input.provider } : {}),
      ...(input.status ? { status: input.status } : {}),
    };
    const [items, total] = await Promise.all([
      this.prisma.paymentTransaction.findMany({
        where,
        orderBy: { createdAt: 'desc' },
        skip: (input.page - 1) * input.limit,
        take: input.limit,
      }),
      this.prisma.paymentTransaction.count({ where }),
    ]);
    return {
      items,
      meta: { page: input.page, limit: input.limit, total, totalPages: Math.max(Math.ceil(total / input.limit), 1) },
    };
  }

  public async getSummary(): Promise<{ approvedCount: number; pendingCount: number; confirmedDepositsTotal: number }> {
    const [approvedAgg, pendingCount] = await Promise.all([
      this.prisma.paymentTransaction.aggregate({
        where: { deletedAt: null, status: 'approved' },
        _count: { _all: true },
        _sum: { depositAmount: true },
      }),
      this.prisma.paymentTransaction.count({ where: { deletedAt: null, status: 'pending' } }),
    ]);
    return { approvedCount: approvedAgg._count._all, pendingCount, confirmedDepositsTotal: approvedAgg._sum.depositAmount ?? 0 };
  }
}
