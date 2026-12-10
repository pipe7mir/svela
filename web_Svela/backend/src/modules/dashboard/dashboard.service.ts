import { Injectable } from '@nestjs/common';

import { DashboardRepository } from './dashboard.repository';

import type { DashboardStats, VisitDevice } from '@sandravela/contracts';

@Injectable()
export class DashboardService {
  public constructor(private readonly dashboardRepository: DashboardRepository) {}

  public async recordVisit(params: {
    path: string;
    userAgent: string;
    countryHeader?: string | undefined;
  }): Promise<void> {
    const device = this.detectDevice(params.userAgent);
    const country = this.detectCountry(params.countryHeader);
    await this.dashboardRepository.recordVisit({ path: params.path, device, country });
  }

  public async getStats(): Promise<DashboardStats> {
    const now = new Date();
    const monthStart = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), 1));
    return this.dashboardRepository.getStats(monthStart);
  }

  private detectDevice(userAgent: string): VisitDevice {
    const ua = userAgent.toLowerCase();
    if (/ipad|tablet|playbook|silk/.test(ua)) {
      return 'tablet';
    }
    if (/mobi|android|iphone|ipod/.test(ua)) {
      return 'mobile';
    }
    return 'desktop';
  }

  private detectCountry(countryHeader?: string): string {
    const trimmed = countryHeader?.trim().toUpperCase();
    if (trimmed && /^[A-Z]{2}$/.test(trimmed)) {
      return trimmed;
    }
    return 'Local / Directo';
  }
}
