import { BadRequestException, Injectable, UnauthorizedException } from '@nestjs/common';

import { hashPayload } from './payments.mapper';
import { PaymentsRepository } from './payments.repository';
import { PayPalGateway } from './paypal.gateway';
import { WompiGateway, WompiWebhookPayload } from './wompi.gateway';

import type { PaymentStatus } from '@sandravela/contracts';

@Injectable()
export class PaymentsWebhookService {
  public constructor(
    private readonly repo: PaymentsRepository,
    private readonly wompi: WompiGateway,
    private readonly paypal: PayPalGateway,
  ) {}

  public async handleWompiWebhook(
    rawBody: Buffer | undefined,
    checksumHeader: string | undefined,
    payload: WompiWebhookPayload,
  ): Promise<{ received: true; duplicate?: boolean }> {
    const txData = payload.data?.transaction;
    const eventId = `wompi-${txData?.id ?? 'unknown'}-${String(payload.timestamp ?? Date.now())}`;
    if (await this.repo.findWebhookEvent(eventId)) {
      return { received: true, duplicate: true };
    }
    const signatureValid = this.wompi.verifyWebhookChecksum(payload, checksumHeader);
    const eventRecord = await this.repo.recordWebhookEvent({
      provider: 'wompi',
      eventId,
      eventType: payload.event ?? 'transaction.updated',
      signatureValid,
      payloadHash: hashPayload(rawBody),
    });
    if (!signatureValid) {
      throw new UnauthorizedException('Firma Wompi inválida');
    }
    await this.applyWompiTransaction(txData);
    await this.repo.markWebhookProcessed(eventRecord.id);
    return { received: true };
  }

  public async handlePayPalWebhook(
    rawBody: Buffer | undefined,
    headers: Record<string, string | undefined>,
    payload: Record<string, unknown>,
  ): Promise<{ received: true; duplicate?: boolean }> {
    const eventId = typeof payload.id === 'string' ? payload.id : `paypal-${String(Date.now())}`;
    if (await this.repo.findWebhookEvent(eventId)) {
      return { received: true, duplicate: true };
    }
    const signatureValid = await this.paypal.verifyWebhookSignature(headers, payload);
    const eventRecord = await this.repo.recordWebhookEvent({
      provider: 'paypal',
      eventId,
      eventType: typeof payload.event_type === 'string' ? payload.event_type : 'UNKNOWN',
      signatureValid,
      payloadHash: hashPayload(rawBody),
    });
    if (!signatureValid) {
      throw new UnauthorizedException('Firma PayPal inválida');
    }
    await this.applyPayPalEvent(payload);
    await this.repo.markWebhookProcessed(eventRecord.id);
    return { received: true };
  }

  private async applyWompiTransaction(
    txData?: NonNullable<WompiWebhookPayload['data']>['transaction'],
  ): Promise<void> {
    if (!txData?.reference || !txData.status) {
      return;
    }
    const tx = await this.repo.findByReference(txData.reference);
    if (tx && txData.amount_in_cents !== undefined && txData.amount_in_cents !== tx.depositAmount * 100) {
      throw new BadRequestException('Monto reportado no coincide con el anticipo del 50%');
    }
    await this.repo.applyPaymentOutcome({
      reference: txData.reference,
      status: this.mapWompiStatus(txData.status),
      providerTxId: txData.id,
    });
  }

  private async applyPayPalEvent(payload: Record<string, unknown>): Promise<void> {
    if (payload.event_type !== 'PAYMENT.CAPTURE.COMPLETED') {
      return;
    }
    const resource = (payload.resource ?? {}) as Record<string, unknown>;
    const refCandidate = resource.custom_id ?? resource.invoice_id;
    if (typeof refCandidate !== 'string') {
      return;
    }
    const providerTxId = typeof resource.id === 'string' ? resource.id : undefined;
    await this.repo.applyPaymentOutcome({ reference: refCandidate, status: 'approved', providerTxId });
  }

  private mapWompiStatus(status: string): PaymentStatus {
    const map: Record<string, PaymentStatus> = {
      APPROVED: 'approved',
      DECLINED: 'declined',
      VOIDED: 'voided',
      ERROR: 'error',
    };
    return map[status.toUpperCase()] ?? 'pending';
  }
}
