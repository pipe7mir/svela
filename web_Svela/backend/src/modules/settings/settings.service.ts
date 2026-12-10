import { Injectable, NotFoundException } from '@nestjs/common';

import { toSettingsContract } from './settings.mapper';
import { SettingsRepository } from './settings.repository';

import type { Settings, UpdateSettings } from '@sandravela/contracts';

@Injectable()
export class SettingsService {
  public constructor(private readonly settingsRepository: SettingsRepository) {}

  public async get(): Promise<Settings> {
    const found = await this.settingsRepository.getSingleton();
    if (!found) {
      throw new NotFoundException('Settings not initialized');
    }
    return toSettingsContract(found);
  }

  public async update(dto: UpdateSettings): Promise<Settings> {
    await this.get();
    const updated = await this.settingsRepository.upsertSingleton({
      ...(dto.whatsapp !== undefined ? { whatsapp: dto.whatsapp } : {}),
      ...(dto.city !== undefined ? { city: dto.city } : {}),
      ...(dto.modality !== undefined ? { modality: dto.modality } : {}),
      ...(dto.schedule !== undefined ? { schedule: dto.schedule } : {}),
      ...(dto.socials !== undefined ? { socials: dto.socials } : {}),
      ...(dto.curtainEnabled !== undefined ? { curtainEnabled: dto.curtainEnabled } : {}),
      ...(dto.seo !== undefined ? { seo: dto.seo } : {}),
    });
    return toSettingsContract(updated);
  }
}
