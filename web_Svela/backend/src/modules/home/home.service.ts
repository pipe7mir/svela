import { Injectable, NotFoundException } from '@nestjs/common';

import { toHomeContentContract } from './home.mapper';
import { HomeRepository } from './home.repository';

import type { HomeContent, UpdateHomeContent } from '@sandravela/contracts';

@Injectable()
export class HomeService {
  public constructor(private readonly homeRepository: HomeRepository) {}

  public async get(): Promise<HomeContent> {
    const found = await this.homeRepository.getSingleton();
    if (!found) {
      throw new NotFoundException('Home content not initialized');
    }
    return toHomeContentContract(found);
  }

  public async update(dto: UpdateHomeContent): Promise<HomeContent> {
    await this.get();
    const updated = await this.homeRepository.updateSingleton({
      ...(dto.heroTitle !== undefined ? { heroTitle: dto.heroTitle } : {}),
      ...(dto.heroSubtitle !== undefined ? { heroSubtitle: dto.heroSubtitle } : {}),
      ...(dto.heroCtaLabel !== undefined ? { heroCtaLabel: dto.heroCtaLabel } : {}),
      ...(dto.heroImage !== undefined
        ? { heroImage: dto.heroImage }
        : {}),
      ...(dto.bioTitle !== undefined ? { bioTitle: dto.bioTitle } : {}),
      ...(dto.bioContent !== undefined ? { bioContent: dto.bioContent } : {}),
    });
    return toHomeContentContract(updated);
  }
}
