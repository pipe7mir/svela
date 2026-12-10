import { Injectable, NotFoundException } from '@nestjs/common';
import { Prisma, PromotionStatus } from '@prisma/client';

import { toPromotionContract } from './promotions.mapper';
import { PromotionsRepository } from './promotions.repository';
import { pickDefined } from '../../common';
import { isVisible } from './rules/is-visible.rule';

import type {
  CreatePromotion,
  Promotion,
  PromotionPlacement,
  TrackPromotion,
  UpdatePromotion,
} from '@sandravela/contracts';

const DEFAULT_DRAFT_WINDOW_DAYS = 7;
const MS_PER_DAY = 86_400_000;

@Injectable()
export class PromotionsService {
  public constructor(private readonly promotionsRepository: PromotionsRepository) {}

  public async findAll(): Promise<Promotion[]> {
    const items = await this.promotionsRepository.findAllWithRelations();
    const now = new Date();
    return items.map((item) => toPromotionContract(item, now));
  }

  public async findActive(placement?: PromotionPlacement): Promise<Promotion[]> {
    const now = new Date();
    const items = await this.promotionsRepository.findActiveCandidates(placement);
    return items
      .filter((item) =>
        isVisible(
          {
            status: item.status,
            startsAt: item.startsAt,
            endsAt: item.endsAt,
            maxUses: item.maxUses,
            currentUses: item._count?.uses ?? 0,
            placements: item.placements,
          },
          now,
          placement,
        ),
      )
      .map((item) => toPromotionContract(item, now));
  }

  public async findById(id: string): Promise<Promotion> {
    const found = await this.promotionsRepository.findByIdWithRelations(id);
    if (!found) {
      throw new NotFoundException('Promotion not found');
    }
    return toPromotionContract(found);
  }

  public async create(dto: CreatePromotion): Promise<Promotion> {
    const created = await this.promotionsRepository.create(this.toCreateInput(dto));
    if (dto.serviceIds.length > 0) {
      await this.promotionsRepository.syncServices(created.id, dto.serviceIds);
    }
    return this.findById(created.id);
  }

  public async update(id: string, dto: UpdatePromotion): Promise<Promotion> {
    await this.findById(id);
    await this.promotionsRepository.update(id, this.toUpdateInput(dto));
    if (dto.serviceIds !== undefined) {
      await this.promotionsRepository.syncServices(id, dto.serviceIds);
    }
    return this.findById(id);
  }

  public async pause(id: string): Promise<Promotion> {
    await this.findById(id);
    await this.promotionsRepository.update(id, { status: PromotionStatus.paused });
    return this.findById(id);
  }

  public async activate(id: string): Promise<Promotion> {
    await this.findById(id);
    await this.promotionsRepository.update(id, { status: PromotionStatus.active });
    return this.findById(id);
  }

  public async duplicate(id: string): Promise<Promotion> {
    const source = await this.promotionsRepository.findByIdWithRelations(id);
    if (!source) {
      throw new NotFoundException('Promotion not found');
    }
    const now = new Date();
    const draftEnd = new Date(now.getTime() + DEFAULT_DRAFT_WINDOW_DAYS * MS_PER_DAY);
    const created = await this.promotionsRepository.create({
      title: `${source.title} (copia)`,
      description: source.description,
      type: source.type,
      value: source.value,
      startsAt: now,
      endsAt: draftEnd,
      maxUses: source.maxUses,
      code: source.code,
      placements: source.placements,
      ...(source.image !== null ? { image: source.image } : {}),
      ctaLabel: source.ctaLabel,
      ctaTarget: source.ctaTarget,
      status: PromotionStatus.draft,
    });
    const serviceIds = source.services?.map((item) => item.serviceId) ?? [];
    if (serviceIds.length > 0) {
      await this.promotionsRepository.syncServices(created.id, serviceIds);
    }
    return this.findById(created.id);
  }

  public async remove(id: string): Promise<void> {
    await this.findById(id);
    await this.promotionsRepository.softDelete(id);
  }

  public async track(id: string, dto: TrackPromotion): Promise<void> {
    await this.findById(id);
    await this.promotionsRepository.recordTrackEvent(id, dto);
  }

  private toCreateInput(dto: CreatePromotion): Prisma.PromotionCreateInput {
    return {
      title: dto.title,
      description: dto.description,
      type: dto.type,
      value: dto.value,
      startsAt: dto.startsAt,
      endsAt: dto.endsAt,
      maxUses: dto.maxUses ?? null,
      code: dto.code ?? null,
      placements: dto.placements,
      ...(dto.image !== undefined ? { image: dto.image } : {}),
      ctaLabel: dto.ctaLabel,
      ctaTarget: dto.ctaTarget,
      status: dto.status,
    };
  }

  private toUpdateInput(dto: UpdatePromotion): Prisma.PromotionUpdateInput {
    const rest = { ...dto };
    delete rest.serviceIds;
    return pickDefined(rest) as Prisma.PromotionUpdateInput;
  }
}
