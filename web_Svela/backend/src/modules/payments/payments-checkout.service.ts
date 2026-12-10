import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';

import { calculateDepositAmounts, generatePaymentReference } from './payments.mapper';
import { PaymentsRepository } from './payments.repository';
import { PayPalGateway } from './paypal.gateway';
import { WompiGateway } from './wompi.gateway';

import type { CreatePaymentCheckout, PaymentCheckoutResponse } from '@sandravela/contracts';

@Injectable()
export class PaymentsCheckoutService {
  public constructor(
    private readonly repo: PaymentsRepository,
    private readonly wompi: WompiGateway,
    private readonly paypal: PayPalGateway,
  ) {}

  public async createCheckout(
    dto: CreatePaymentCheckout,
    webUrl: string,
  ): Promise<PaymentCheckoutResponse> {
    if (dto.idempotencyKey) {
      const existing = await this.repo.findByIdempotencyKey(dto.idempotencyKey);
      if (existing) {
        return this.toCheckoutResponse(existing, webUrl, dto.redirectUrl);
      }
    }
    const item = await this.resolveItemPrice(dto.serviceId, dto.planId);
    const promo = dto.promotionCode ? await this.repo.findActivePromotion(dto.promotionCode) : null;
    const amounts = calculateDepositAmounts(item.basePrice, promo?.type, promo?.value);
    const reference = generatePaymentReference();
    const redirectUrl = dto.redirectUrl ?? `${webUrl}/agenda?pago=${reference}`;

    return dto.provider === 'wompi'
      ? this.createWompiCheckout(dto, { reference, currency: item.currency, redirectUrl, webUrl, ...amounts })
      : this.createPayPalCheckout(dto, { reference, currency: item.currency, redirectUrl, webUrl, label: item.label, ...amounts });
  }

  public toCheckoutResponse(
    tx: Awaited<ReturnType<PaymentsRepository['createTransaction']>>,
    webUrl: string,
    redirectUrl?: string,
  ): PaymentCheckoutResponse {
    const fallbackUrl = `${webUrl}/agenda?pago=${tx.reference}`;
    return {
      transactionId: tx.id,
      reference: tx.reference,
      provider: tx.provider,
      status: tx.status,
      currency: tx.currency,
      totalAmount: tx.totalAmount,
      depositAmount: tx.depositAmount,
      depositPercentage: 50,
      checkoutUrl: tx.checkoutUrl ?? fallbackUrl,
      ...(tx.provider === 'wompi'
        ? {
            wompiParams: this.wompi.buildCheckoutParams({
              reference: tx.reference,
              depositAmount: tx.depositAmount,
              currency: tx.currency,
              redirectUrl: redirectUrl ?? fallbackUrl,
            }),
          }
        : { paypalOrderId: tx.providerTxId ?? undefined }),
    };
  }

  private async createWompiCheckout(
    dto: CreatePaymentCheckout,
    ctx: { reference: string; currency: string; redirectUrl: string; webUrl: string; totalAmount: number; depositAmount: number },
  ): Promise<PaymentCheckoutResponse> {
    const wompiParams = this.wompi.buildCheckoutParams(ctx);
    const tx = await this.repo.createTransaction({
      reference: ctx.reference,
      idempotencyKey: dto.idempotencyKey ?? ctx.reference,
      provider: 'wompi',
      currency: ctx.currency,
      totalAmount: ctx.totalAmount,
      depositAmount: ctx.depositAmount,
      depositPercentage: 50,
      customerEmail: dto.customerEmail,
      customerName: dto.customerName,
      checkoutUrl: wompiParams.checkoutUrl,
      ...(dto.leadId ? { lead: { connect: { id: dto.leadId } } } : {}),
      ...(dto.serviceId ? { service: { connect: { id: dto.serviceId } } } : {}),
      ...(dto.planId ? { plan: { connect: { id: dto.planId } } } : {}),
    });
    return { ...this.toCheckoutResponse(tx, ctx.webUrl, ctx.redirectUrl), wompiParams };
  }

  private async createPayPalCheckout(
    dto: CreatePaymentCheckout,
    ctx: { reference: string; currency: string; redirectUrl: string; webUrl: string; label: string; totalAmount: number; depositAmount: number },
  ): Promise<PaymentCheckoutResponse> {
    const order = await this.paypal.createOrder({
      reference: ctx.reference,
      depositCop: ctx.depositAmount,
      description: `Anticipo 50% - ${ctx.label}`,
      returnUrl: ctx.redirectUrl,
      cancelUrl: `${ctx.webUrl}/agenda?pago=cancelado`,
    });
    const tx = await this.repo.createTransaction({
      reference: ctx.reference,
      idempotencyKey: dto.idempotencyKey ?? ctx.reference,
      provider: 'paypal',
      providerTxId: order.orderId,
      currency: ctx.currency,
      totalAmount: ctx.totalAmount,
      depositAmount: ctx.depositAmount,
      depositPercentage: 50,
      customerEmail: dto.customerEmail,
      customerName: dto.customerName,
      checkoutUrl: order.approveUrl,
      ...(dto.leadId ? { lead: { connect: { id: dto.leadId } } } : {}),
      ...(dto.serviceId ? { service: { connect: { id: dto.serviceId } } } : {}),
      ...(dto.planId ? { plan: { connect: { id: dto.planId } } } : {}),
    });
    return { ...this.toCheckoutResponse(tx, ctx.webUrl, ctx.redirectUrl), paypalOrderId: order.orderId };
  }

  private async resolveItemPrice(
    serviceId?: string,
    planId?: string,
  ): Promise<{ basePrice: number; currency: string; label: string }> {
    if (serviceId) {
      const s = await this.repo.findServicePrice(serviceId);
      if (!s) throw new NotFoundException('Servicio no encontrado');
      return { basePrice: s.priceAmount, currency: s.priceCurrency, label: s.title };
    }
    if (planId) {
      const p = await this.repo.findPlanPrice(planId);
      if (!p) throw new NotFoundException('Plan no encontrado');
      return { basePrice: p.priceAmount, currency: p.priceCurrency, label: p.name };
    }
    throw new BadRequestException('Servicio o plan requerido');
  }
}
