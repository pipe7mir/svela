import { Injectable, Logger } from '@nestjs/common';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { Cron, CronExpression } from '@nestjs/schedule';

import { REVALIDATE_EVENT } from '../revalidation';
import { PromotionsRepository } from './promotions.repository';

@Injectable()
export class PromotionsScheduler {
  private readonly logger = new Logger(PromotionsScheduler.name);

  public constructor(
    private readonly promotionsRepository: PromotionsRepository,
    private readonly eventEmitter: EventEmitter2,
  ) {}

  @Cron(CronExpression.EVERY_5_MINUTES)
  public async handleExpiration(): Promise<void> {
    const expiredCount = await this.promotionsRepository.expireOverdue(new Date());
    if (expiredCount > 0) {
      this.logger.log(`Expired ${String(expiredCount)} overdue promotions`);
      this.eventEmitter.emit(REVALIDATE_EVENT, { tag: 'promotions' });
    }
  }
}
