import { Injectable, NotFoundException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

import { PaymentsCheckoutService } from './payments-checkout.service';
import { toPaymentTransactionContract } from './payments.mapper';
import { PaymentsRepository } from './payments.repository';
import { PayPalGateway } from './paypal.gateway';
import { WompiGateway } from './wompi.gateway';

import type { EnvConfig } from '../../config';
import type { PaginatedResult } from '../../prisma';
import type {
  CapturePayPalOrder,
  CreatePaymentCheckout,
  PaymentCheckoutResponse,
  PaymentProvider,
  PaymentsConfigStatus,
  PaymentStatus,
  PaymentTransactionItem,
} from '@sandravela/contracts';

@Injectable()
export class PaymentsService {
  public constructor(
    private readonly config: ConfigService<EnvConfig, true>,
    private readonly repo: PaymentsRepository,
    private readonly checkout: PaymentsCheckoutService,
  ) {}

  public getConfigStatus(wompi: WompiGateway, paypal: PayPalGateway): PaymentsConfigStatus {
    return {
      depositPercentage: 50,
      wompiReady: wompi.isConfigured(),
      wompiEnv: wompi.getEnv(),
      paypalReady: paypal.isConfigured(),
      paypalEnv: paypal.getEnv(),
    };
  }

  public async createCheckout(dto: CreatePaymentCheckout): Promise<PaymentCheckoutResponse> {
    const webUrl = this.config.get('WEB_URL', { infer: true });
    return this.checkout.createCheckout(dto, webUrl);
  }

  public async capturePayPal(
    dto: CapturePayPalOrder,
    paypal: PayPalGateway,
  ): Promise<{ reference: string; status: PaymentStatus; bookingConfirmed: boolean }> {
    const tx = await this.repo.findByReference(dto.reference);
    if (!tx || tx.provider !== 'paypal') {
      throw new NotFoundException('Transacción PayPal no encontrada');
    }
    const capture = await paypal.captureOrder(dto.orderId);
    const nextStatus: PaymentStatus = capture.completed ? 'approved' : 'declined';
    const updated = await this.repo.applyPaymentOutcome({
      reference: tx.reference,
      status: nextStatus,
      providerTxId: capture.captureId || dto.orderId,
    });
    return {
      reference: tx.reference,
      status: updated?.status ?? nextStatus,
      bookingConfirmed: updated?.status === 'approved',
    };
  }

  public async getPublicStatus(reference: string): Promise<{
    reference: string;
    status: PaymentStatus;
    depositAmount: number;
    depositPercentage: number;
    currency: string;
    paidAt: string | null;
  }> {
    const tx = await this.repo.findByReference(reference);
    if (!tx) {
      throw new NotFoundException('Pago no encontrado');
    }
    return {
      reference: tx.reference,
      status: tx.status,
      depositAmount: tx.depositAmount,
      depositPercentage: tx.depositPercentage,
      currency: tx.currency,
      paidAt: tx.paidAt?.toISOString() ?? null,
    };
  }

  public async listAdmin(query: {
    page: number;
    limit: number;
    provider?: PaymentProvider | undefined;
    status?: PaymentStatus | undefined;
  }): Promise<PaginatedResult<PaymentTransactionItem>> {
    const res = await this.repo.listPaginated(query);
    return { items: res.items.map(toPaymentTransactionContract), meta: res.meta };
  }

  public async getAdminSummary(): Promise<{
    approvedCount: number;
    pendingCount: number;
    confirmedDepositsTotal: number;
  }> {
    return this.repo.getSummary();
  }
}
